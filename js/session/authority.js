import { courseById } from '../content/stages.js';
import { DRAFT_PIECES, draftCourse } from '../content/workshop.js';
import { roundResults } from '../rules/scoring.js';
import { createState, deserializeState, serializeState, applyCommand, step, TICK_RATE } from '../rules/sim.js';

export const TRIAL_COURSE_ID = 'show-ridge';
const NET_RATE = 20;
const TICKS_PER_FRAME = TICK_RATE / NET_RATE;
const COLORS = [0xff8fab, 0xffd166, 0x06d6a0, 0x59bdff, 0xc997ff, 0xff824d, 0xa9d18b, 0x56d9d8];

export function houseRules(value) {
  return {
    noDive: value?.noDive === true,
    seconds: value?.seconds === 45 || value?.seconds === 60 || value?.seconds === 90 ? value.seconds : 60,
    cut: value?.cut === 75 ? 75 : 50,
  };
}

export function startMatch(ctx) {
  const room = ctx.room?.metadata;
  const mode = room?.kind;
  if (mode !== 'knockout' && mode !== 'trial') return null;
  const trial = mode === 'trial';
  const privateParty = room.privateParty === true;
  const roster = ctx.players.filter((p) => !p.ai).slice(0, privateParty ? 4 : 8)
    .map((p, i) => ({ id: p.id, name: (p.displayName || p.name || 'Racer').slice(0, 40), color: COLORS[i], isBot: false }));
  if (trial ? roster.length !== 1 : roster.length < 2) return { ok: false, error: trial ? 'trial needs one racer' : 'a show needs two racers' };
  const courseId = trial ? TRIAL_COURSE_ID : 'show-partner-gate';
  const course = courseById(courseId);
  const s = {
    mode, privateParty, rules: trial ? houseRules(null) : houseRules(room.rules),
    roster, alive: roster.map((p) => p.id), out: [],
    heat: 0, phase: 'countdown', deadline: ctx.now + 3000,
    def: trial ? { ...course, soloTrial: true } : course, round: null, last: null, picks: {}, inputs: {},
  };
  setRound(s, ctx.now);
  return { ok: true, sessionState: s };
}

function setRound(s, now) {
  const roster = s.roster.filter((p) => s.alive.includes(p.id));
  const quota = s.mode === 'trial' || s.heat === 2 || s.heat === 1 && roster.length === 2
    ? 1 : s.heat === 0 ? roster.length : Math.min(roster.length - 1, Math.max(2, Math.ceil(roster.length * s.rules.cut / 100)));
  const timeLimit = s.mode === 'trial' ? TICK_RATE * 50 : s.rules.seconds * TICK_RATE;
  const state = createState(s.def, roster, { quota, timeLimit, noDive: s.rules.noDive });
  s.phase = 'countdown';
  s.deadline = now + 3000;
  s.round = serializeState(state);
  s.inputs = {};
}

function view(s, now, events = []) {
  const round = s.round;
  return {
    type: 'race', mode: s.mode, heat: s.heat, phase: s.phase,
    left: Math.max(0, Math.ceil((s.deadline - now) / 1000)),
    def: s.def, roster: s.roster, alive: s.alive, picks: s.picks,
    last: s.last, standings: s.standings ?? null, events,
    state: {
      tick: round.tick, phase: round.phase, terminal: round.terminal, quota: round.quota, timeLimit: round.timeLimit,
      kind: round.kind, finishOrder: round.finishOrder, gate: round.gate, bomb: round.bomb, noDive: round.noDive, par: round.par,
      players: round.players.map((p) => ({
        id: p.id, name: p.name, color: p.color, isBot: p.isBot, x: p.x, y: p.y, z: p.z,
        vx: p.vx, vy: p.vy, vz: p.vz, st: p.st, invulnT: p.invulnT, dashCd: p.dashCd, shoveCd: p.shoveCd,
        cp: p.cp, progress: p.progress, aliveTicks: p.aliveTicks, finishTick: p.finishTick, falls: p.falls, jumps: p.jumps, eliminated: p.eliminated,
      })),
    },
  };
}

function deliver(s, now, events = [], to = 'all') {
  return { ok: true, sessionState: s, broadcast: [{ to, data: view(s, now, events) }] };
}

export function matchMessage(ctx) {
  const s = ctx.sessionState;
  const id = ctx.message.from;
  if (!s.roster.some((p) => p.id === id)) return { ok: false, error: 'not a racer' };
  const data = ctx.message.data || {};
  if (data.type === 'sync') return deliver(s, ctx.now, [], [id]);
  if (data.type === 'draft' && s.phase === 'draft' && s.alive.includes(id) && !s.picks[id] && DRAFT_PIECES.includes(data.piece)) {
    s.picks[id] = data.piece;
    return deliver(s, ctx.now);
  }
  return { ok: false, error: 'command unavailable' };
}

export function matchTick(ctx) {
  const s = ctx.sessionState;
  if (s.phase === 'finished') {
    if (ctx.now < s.deadline) return { ok: true };
    return { ok: true, result: { kind: 'finished', reason: s.mode } };
  }
  if (s.phase === 'draft') {
    if (ctx.now < s.deadline && !s.alive.every((id) => s.picks[id])) return deliver(s, ctx.now);
    s.heat = 1;
    s.def = draftCourse(s.alive.map((id, i) => s.picks[id] || DRAFT_PIECES[i % DRAFT_PIECES.length]));
    setRound(s, ctx.now);
    return deliver(s, ctx.now);
  }
  if (s.phase === 'between') {
    if (ctx.now < s.deadline) return deliver(s, ctx.now);
    s.heat = 2;
    s.def = courseById('arena-projectile');
    setRound(s, ctx.now);
    return deliver(s, ctx.now);
  }
  if (s.phase === 'countdown') {
    if (ctx.now < s.deadline) return deliver(s, ctx.now);
    s.phase = 'racing';
    return deliver(s, ctx.now, [{ t: 'go' }]);
  }

  const state = deserializeState(s.round, s.def);
  readInputs(ctx, s);
  const evs = [];
  for (let i = 0; i < TICKS_PER_FRAME && state.phase === 'active'; i++) {
    const tick = state.tick + 1;
    for (const p of state.players) {
      if (p.st === 'out' || p.st === 'finish' || p.eliminated) continue;
      const input = s.inputs[p.id];
      const recent = input && ctx.now - input.at < 380 && !ctx.presence?.[p.id]?.left;
      applyCommand(state, {
        id: `${p.id}:${tick}`, playerId: p.id, tick, mx: recent ? input.mx : 0, mz: recent ? input.mz : 0,
        jump: recent && i === 0 && input.jump, dive: recent && i === 0 && input.dive,
        dash: recent && i === 0 && input.dash, shove: recent && i === 0 && input.shove,
      });
      if (input) input.jump = input.dive = input.dash = input.shove = false;
    }
    step(state);
    evs.push(...state.events);
  }
  state.seenCmds.length = 0;
  s.round = serializeState(state);
  if (state.phase === 'active') return deliver(s, ctx.now, evs);
  return completeHeat(s, state, ctx.now, evs);
}

function readInputs(ctx, s) {
  for (const { from, data } of ctx.inputs || []) {
    if (!s.alive.includes(from) || !data || !Number.isSafeInteger(data.seq)) continue;
    if (!Number.isInteger(data.mx) || !Number.isInteger(data.mz) || Math.abs(data.mx) > 127 || Math.abs(data.mz) > 127) continue;
    const previous = s.inputs[from];
    if (previous && previous.seq >= data.seq) continue;
    s.inputs[from] = {
      seq: data.seq, at: ctx.now, mx: data.mx, mz: data.mz,
      jump: data.jump === true || !!previous?.jump, dive: data.dive === true || !!previous?.dive,
      dash: data.dash === true || !!previous?.dash, shove: data.shove === true || !!previous?.shove,
    };
  }
}

function completeHeat(s, state, now, events) {
  s.last = roundResults(state);
  if (s.mode === 'knockout' && s.heat === 0) {
    s.phase = 'draft';
    s.deadline = now + 10000;
    return deliver(s, now, events);
  }
  if (s.mode === 'knockout' && s.heat === 1 && s.alive.length > 2) {
    const places = s.last.places;
    s.alive = places.slice(0, state.quota);
    s.out.unshift(...places.slice(state.quota));
    s.phase = 'between';
    s.deadline = now + 4500;
    return deliver(s, now, events);
  }
  s.phase = 'finished';
  s.deadline = now + 20000;
  s.standings = [...s.last.places, ...s.out];
  const result = deliver(s, now, events);
  if (s.mode === 'trial') {
    const id = s.standings[0];
    const finisher = s.last.results[id];
    if (finisher.finished) result.scores = { 'time-trial': { [id]: Math.round(finisher.finishTick * 1000 / TICK_RATE) } };
  } else if (!s.privateParty) {
    const scores = {};
    s.standings.forEach((id, i) => { scores[id] = Math.round(1000 * (1 - i / (s.standings.length - 1))); });
    result.scores = { 'show-rank': scores };
  }
  return result;
}

export const showTickRate = NET_RATE;
