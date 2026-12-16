import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { runInNewContext } from 'node:vm';
import { validateSolvable } from '../js/content/validate.js';
import { courseById, weeklyShow } from '../js/content/stages.js';
import { draftCourse, workshopCode, workshopCourse, workshopSlots } from '../js/content/workshop.js';
import { houseRules, startMatch, matchMessage, matchTick } from '../js/session/authority.js';
import { applyCommand, createState, makeCommand, step } from '../js/rules/sim.js';
import { arenaSafeRadius, hazardHit, projectileTransform } from '../js/rules/course.js';
import { roundResults } from '../js/rules/scoring.js';

const racers = ['alpha', 'beta', 'gamma'].map((id) => ({ id, name: id }));
const room = (metadata) => ({ metadata });

test('the bundled platform script loads and opens two human slots', () => {
  const vm = { Date: undefined };
  runInNewContext(readFileSync(new URL('../score-script.js', import.meta.url), 'utf8'), vm);
  assert.equal(vm.game.tickRateHz, 20);
  assert.equal(vm.BOARDS['time-trial'].scoreType, 'time-ms');
  assert.equal(vm.BOARDS['time-trial'].sortDirection, 'asc');
  assert.equal(vm.BOARDS['show-rank'].sortDirection, 'desc');
  const result = vm.game.createSession({ now: 0, players: racers.slice(0, 2), room: room({ kind: 'knockout', privateParty: true }) });
  assert.equal(result.ok, true);
  assert.deepEqual([...result.sessionState.alive], ['alpha', 'beta']);
  assert.equal(result.sessionState.def.id, 'show-partner-gate');
});

test('co-op requires separate racers and the hosted house settings govern the draft heat', () => {
  const rules = { seconds: 45, cut: 75, noDive: true };
  const entry = startMatch({ now: 0, players: racers, room: room({ kind: 'knockout', rules }) });
  assert.deepEqual(entry.sessionState.rules, rules);
  const s = entry.sessionState;
  const advance = (now, inputs = []) => matchTick({ now, inputs, sessionState: s });
  const [a, b] = s.round.players;
  a.x = -2.8; a.z = 13;
  advance(3000);
  for (let i = 1; i <= 9; i++) advance(3000 + i * 50);
  assert.equal(s.round.gate.open, false);
  assert.deepEqual(s.round.gate.plates, [true, false]);
  b.x = 2.8; b.z = 13;
  // Snapshots are replaced each server frame. Keep the second racer standing
  // on the right plate in the current snapshot.
  Object.assign(s.round.players[1], { x: b.x, z: b.z });
  for (let i = 10; i <= 19; i++) advance(3000 + i * 50);
  assert.equal(s.round.gate.open, true);
  s.round.players.forEach((p) => { p.z = 52; });
  advance(4100);
  assert.equal(s.phase, 'draft');
  const choice = (from, piece) => matchMessage({ now: 4100, sessionState: s, message: { from, data: { type: 'draft', piece } } });
  assert.equal(choice('alpha', 's').ok, true);
  assert.equal(choice('alpha', 'b').ok, false);
  choice('beta', 'b'); choice('gamma', 'j');
  advance(4150);
  assert.equal(s.phase, 'countdown');
  assert.equal(s.round.quota, 2);
  assert.equal(s.round.timeLimit, 45 * 60);
  assert.equal(s.round.noDive, true);
  assert.deepEqual(s.def.segments.slice(1, 4).map((part) => part.t), ['spinner', 'bumpers', 'bounce']);
  advance(7200);
  s.round.players.find((p) => p.id === 'alpha').z = 100;
  advance(7250);
  s.round.players.find((p) => p.id === 'beta').z = 100;
  advance(7300);
  assert.equal(s.phase, 'between');
  assert.deepEqual(s.alive, ['alpha', 'beta']);
  advance(12000);
  assert.equal(s.def.id, 'arena-projectile');
  advance(15100);
  s.round.players.find((p) => p.id === 'beta').y = -20;
  const final = advance(15150);
  assert.equal(s.phase, 'finished');
  assert.deepEqual(s.standings, ['alpha', 'beta', 'gamma']);
  assert.deepEqual(final.scores['show-rank'], { alpha: 1000, beta: 500, gamma: 0 });
});

test('the time trial posts authoritative elapsed milliseconds on its own board', () => {
  const entry = startMatch({ now: 0, players: racers.slice(0, 1), room: room({ kind: 'trial' }) });
  const state = entry.sessionState;
  matchTick({ sessionState: state, now: 3000 });
  state.round.tick = 603;
  state.round.players[0].z = 100;
  const result = matchTick({ sessionState: state, now: 3050 });
  assert.equal(state.phase, 'finished');
  assert.deepEqual(result.scores, { 'time-trial': { alpha: 10067 } });
  assert.deepEqual(houseRules({ seconds: 5, cut: 0, noDive: 'yes' }), { seconds: 60, cut: 50, noDive: false });
});

test('a timed-out solo course does not award qualification', () => {
  for (const course of [workshopCourse('rrrrrr'), { ...courseById('show-ridge'), soloTrial: true }]) {
    const state = createState(course, racers.slice(0, 1), { timeLimit: 1 });
    step(state);
    assert.equal(state.terminal.reason, 'time');
    assert.equal(roundResults(state).results.alpha.qualified, false);
  }
});

test('weekly selection, frozen workshop codes and representative builds', () => {
  const weekly = weeklyShow(new Date('2026-11-30T00:00:00Z'));
  assert.deepEqual(weekly, weeklyShow(new Date('2026-12-06T23:59:59Z')));
  assert.notDeepEqual(weekly.rounds, weeklyShow(new Date('2026-12-07T00:00:00Z')).rounds);
  assert.equal(workshopCode('RRRPCJ'), 'TC1-RRRPCJ');
  assert.equal(workshopSlots('TC1-RRRPCX'), null);
  assert.deepEqual(workshopCourse('TC1-RRRPCJ'), workshopCourse('rrrpcj'));
  assert.equal(validateSolvable(workshopCourse('rrrpcj')).finished, true);
  assert.equal(validateSolvable(draftCourse(['s','j','b'])).finished, true);
  assert.equal(draftCourse(Array(8).fill('b')).segments.filter((segment) => segment.t === 'bumpers').length, 8);
  assert.equal(validateSolvable(courseById('show-partner-gate')).finished, true);
});

test('dash recharges and shove pushes a nearby rival in facing direction', () => {
  const state = createState(courseById('show-partner-gate'), racers.slice(0, 2), { quota: 2, noDive: true });
  Object.assign(state.players[0], { x: 0, z: 4 });
  Object.assign(state.players[1], { x: 0.5, z: 5.7 });
  applyCommand(state, makeCommand('alpha', 1, { mz: 1, shove: true, dash: true, dive: true }));
  step(state);
  assert.equal(state.events.some((event) => event.t === 'dash'), true);
  assert.equal(state.events.some((event) => event.t === 'dive'), false);
  assert.equal(state.events.find((event) => event.t === 'shove').target, 'beta');
  const old = state.players[0].dashCd;
  applyCommand(state, makeCommand('alpha', 2, { dash: true }));
  step(state);
  assert.equal(state.players[0].dashCd, old - 1);
  assert.equal(state.events.some((event) => event.t === 'dash'), false);
});

test('projectile calls use the same telegraph as collision and lava removes the rim', () => {
  const arena = createState(courseById('arena-projectile'), racers).course;
  const ob = arena.obstacles[0];
  const entry = projectileTransform(ob, ob.phase);
  assert.equal(entry.warning, true);
  assert.equal(hazardHit(arena, ob, ob.phase, entry.x, ob.h, entry.z, 0.5), null);
  const live = projectileTransform(ob, ob.phase + 50);
  assert.equal(live.warning, false);
  assert.ok(hazardHit(arena, ob, ob.phase + 50, live.x, ob.h, live.z, 0.5));
  const lava = createState(courseById('arena-lava'), racers).course;
  assert.equal(arenaSafeRadius(lava.arena, 599), lava.arena.r);
  assert.ok(arenaSafeRadius(lava.arena, 600) < lava.arena.r);
});
