import { clipboard, type JsonValue } from "starhermit:engine";
import { connectGame, leaderboards, player, rooms, type GameSocket, type Room, type RoomSocket } from "starhermit:platform";
import { houseRules } from "../js/session/authority.js";
import { Course, type Any, type Def, type Ev, type LocalRound, type RoundResult, type State } from "./game.ts";

type Rules = ReturnType<typeof houseRules>;
type HostedPhase = "countdown" | "racing" | "draft" | "between" | "finished";
export type RaceView = {
  type: "race"; mode: "knockout" | "trial"; heat: number; phase: HostedPhase; left: number;
  def: Def; roster: { id: string; name: string }[]; alive: string[];
  picks: Record<string, string>; last: RoundResult | null; standings: string[] | null; events: Ev[];
  state: Omit<State, "course" | "events">;
};

export const online = {
  room: null as Room | null,
  pending: false,
  error: false,
  lost: false,
  code: "",
  rules: houseRules(null) as Rules,
  view: null as RaceView | null,
  board: null as "show-rank" | "time-trial" | null,
  boardRows: null as { displayName: string; rank: number; score: number }[] | null,
};

let roomSocket: RoomSocket | null = null;
let game: GameSocket | null = null;
let sessionId: string | null = null;
let generation = 0;
let notify: ((view: RaceView) => void) | null = null;
let inputSeq = 0;

export const localId = (): string => player()?.userId ?? "";
export const isHost = (): boolean => !!online.room && online.room.hostUserId === localId();

export function setViewListener(listener: (view: RaceView) => void): void {
  notify = listener;
}

function adopt(room: Room): void {
  online.room = room;
  online.lost = false;
  if (roomSocket) roomSocket.close();
  roomSocket = rooms.connect(room.id);
  const accepted = roomSocket;
  roomSocket.on("roster", (updated) => {
    if (roomSocket !== accepted) return;
    online.room = updated;
    if (updated.gameSessionId) connect(updated.gameSessionId);
  });
  roomSocket.on("stopped", () => { if (roomSocket === accepted && !game) online.lost = true; });
  if (room.gameSessionId) connect(room.gameSessionId);
}

function connect(id: string): void {
  if (id === sessionId) return;
  game?.close();
  sessionId = id;
  const socket = connectGame(id);
  game = socket;
  socket.on("open", () => {
    if (game !== socket) return;
    online.lost = false;
    socket.sendCommand({ type: "sync" });
  });
  socket.on("game", (payload) => {
    if (game !== socket || !payload || typeof payload !== "object" || Array.isArray(payload) || payload.type !== "race") return;
    online.view = payload as unknown as RaceView;
    notify?.(online.view);
  });
  socket.on("disconnected", () => { if (game === socket && online.view?.phase !== "finished") online.lost = true; });
  socket.on("stopped", () => { if (game === socket && online.view?.phase !== "finished") online.lost = true; });
}

async function run(action: (tag: number) => Promise<void>): Promise<void> {
  if (online.pending || !localId()) return;
  const tag = generation;
  online.pending = true;
  online.error = false;
  try { await action(tag); }
  catch { if (tag === generation) online.error = true; }
  finally { if (tag === generation) online.pending = false; }
}

export function openRoom(kind: "public" | "private" | "trial"): void {
  void run(async (tag) => {
    const seats = kind === "trial" ? 1 : kind === "private" ? 4 : 8;
    const found = kind === "public" ? await rooms.quickJoin({ teamCount: 1, seatsPerTeam: seats, includeInProgress: false }) : null;
    const room = found ?? await rooms.create({
      teamCount: 1, seatsPerTeam: seats, name: kind === "trial" ? "Time Trial" : "Tumble Circuit",
      isVisible: kind === "public", joinInProgress: false, backfillAiPlayers: false,
      metadata: { kind: kind === "trial" ? "trial" : "knockout", privateParty: kind !== "public", rules: online.rules },
    });
    if (tag !== generation) { await rooms.leave(room.id); return; }
    adopt(room);
    if (kind === "trial") await start(room, tag);
    else if (!found && room.status === "lobby") {
      const opened = await rooms.open(room.id);
      if (generation === tag) {
        online.room = opened;
        if (opened.gameSessionId) connect(opened.gameSessionId);
      }
    }
  });
}

export function joinCode(): void {
  const code = online.code.trim();
  if (!code) return;
  void run(async (tag) => {
    const room = await rooms.joinByCode(code);
    if (tag !== generation) await rooms.leave(room.id);
    else adopt(room);
  });
}

async function start(room: Room, tag: number): Promise<void> {
  for (let i = 0; i < 9 && tag === generation; i++) {
    try {
      const started = await rooms.start(room.id);
      if (tag !== generation) return;
      online.room = started;
      if (started.gameSessionId) connect(started.gameSessionId);
      return;
    } catch (e) {
      const failure = e as { code?: string; retryAfter?: number };
      if (failure.code !== "server_starting" || i === 8) throw e;
      await new Promise<void>((resolve) => setTimeout(() => resolve(), (failure.retryAfter ?? 2) * 1000));
    }
  }
}

export function startRoom(): void {
  if (!online.room || !isHost()) return;
  const room = online.room;
  void run((tag) => start(room, tag));
}

export function copyCode(): boolean {
  if (!online.room?.joinCode) return false;
  try { clipboard.writeText(online.room.joinCode); return true; } catch { return false; }
}

export function leaveOnline(): void {
  generation++;
  const id = online.room?.id;
  const socket = game;
  online.room = null;
  online.pending = false;
  online.lost = false;
  online.error = false;
  online.view = null;
  sessionId = null;
  game = null;
  const waiting = roomSocket;
  roomSocket = null;
  socket?.close();
  waiting?.close();
  if (id) void rooms.leave(id).catch(() => undefined);
}

export function chooseTrap(piece: string): void {
  if (online.view?.phase !== "draft") return;
  game?.sendCommand({ type: "draft", piece });
}

export function openBoard(key: "show-rank" | "time-trial"): void {
  online.board = key;
  online.boardRows = null;
  void leaderboards.list().then(async (list) => {
    const board = list.find((entry) => entry.key === key);
    const rows = board ? (await leaderboards.entries(board.id, { pageSize: 20 })).items : [];
    if (online.board === key) online.boardRows = rows;
  }).catch(() => { if (online.board === key) online.boardRows = []; });
}

// The server owns the simulation. The local adapter only samples the player's
// controls and blends successive snapshots for the camera and render meshes.
export class HostedRound implements LocalRound {
  state: State;
  phase = "countdown";
  cdLeft = 0;
  paused = false;
  lesson = null;
  accum = 0;
  result: RoundResult | null = null;
  finished = false;
  invalidFlash = null;
  localId = localId();
  private tickIn = 0;
  private previous = new Set<string>();
  private outgoing: Record<string, JsonValue> = {};
  private events: Ev[] = [];
  private old: State["players"] = [];
  private blend = 1;

  constructor(public def: Def, view: RaceView) {
    this.state = { ...view.state, course: Course.buildCourse(def), events: [] } as State;
    this.receive(view);
  }

  receive(view: RaceView): void {
    const changed = this.state.tick !== view.state.tick;
    if (changed) { this.old = this.state.players; this.blend = 0; }
    this.state = { ...view.state, course: this.state.course, events: [] } as State;
    this.phase = view.phase === "racing" ? "active" : view.phase;
    this.cdLeft = view.left * 60;
    this.result = view.last;
    this.events.push(...view.events);
  }

  visual(dt: number): State {
    if (this.blend >= 1 || !this.old.length) return this.state;
    this.blend = Math.min(1, this.blend + dt * 20);
    const players = this.state.players.map((p) => {
      const prior = this.old.find((before) => before.id === p.id);
      if (!prior || prior.st === "respawn" || p.st === "respawn") return p;
      return { ...p, x: prior.x + (p.x - prior.x) * this.blend, y: prior.y + (p.y - prior.y) * this.blend, z: prior.z + (p.z - prior.z) * this.blend };
    });
    return { ...this.state, players };
  }

  setInput(input: Any): void {
    if (!online.view?.alive.includes(this.localId)) return;
    this.outgoing.mx = Math.round(input.mx * 127);
    this.outgoing.mz = Math.round(input.mz * 127);
    for (const button of ["jump", "dive", "dash", "shove"]) {
      if (input[button] && !this.previous.has(button)) this.outgoing[button] = true;
      if (input[button]) this.previous.add(button);
      else this.previous.delete(button);
    }
  }

  update(): Ev[] {
    if (this.phase === "active" && !this.paused && ++this.tickIn >= 3) {
      this.tickIn = 0;
      if (game?.sendInput({ mx: 0, mz: 0, ...this.outgoing, seq: ++inputSeq })) this.outgoing = {};
    }
    return this.events.splice(0);
  }

  pause(): void {
    this.paused = true;
    this.previous.clear();
    this.outgoing = {};
    game?.sendInput({ mx: 0, mz: 0, seq: ++inputSeq });
  }
  resume(): void { this.paused = false; }
  legal(): Any { return { dive: { reason: this.state.noDive ? "disabled by challenge" : null } }; }
  pollLessonInput(): null { return null; }
  lessonDone(): boolean { return false; }
  currentLessonStep(): null { return null; }
  challengeOutcome(): null { return null; }
  exportReplay(): null { return null; }
}
