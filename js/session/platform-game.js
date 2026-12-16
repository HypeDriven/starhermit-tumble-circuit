import { matchMessage, matchTick, showTickRate, startMatch } from './authority.js';

// BOARDS:BEGIN — tooling reads the same declarations from the bundled script.
const BOARDS = {
  "high-score": { "name": "High score", "scoreType": "integer", "sortDirection": "desc", "minScore": 0, "maxScore": 20000 },
  "show-rank": { "name": "Show rank", "scoreType": "integer", "sortDirection": "desc", "minScore": 0, "maxScore": 1000 },
  "time-trial": { "name": "Time trial", "scoreType": "time-ms", "sortDirection": "asc", "minScore": 0, "maxScore": 50000 }
};
// BOARDS:END

globalThis.game = {
  tickRateHz: showTickRate,
  createSession(ctx) {
    const match = startMatch(ctx);
    return match ?? { ok: true, sessionState: { startedAt: ctx.now, summary: { status: 'active' } } };
  },
  onPlayerMessage(ctx) {
    if (ctx.sessionState?.mode) return matchMessage(ctx);
    const data = ctx.message.data ?? {};
    const score = data.scores?.['high-score'];
    if (data.type !== 'result' || !Number.isInteger(score) || score < 0 || score > BOARDS['high-score'].maxScore) {
      return { ok: false, error: 'Unknown command' };
    }
    const from = ctx.message.from;
    return {
      ok: true, sessionState: { ...ctx.sessionState, summary: { status: 'finished' } },
      scores: { 'high-score': { [from]: score } },
      broadcast: [{ to: [from], data: { type: 'result-ack', accepted: ['high-score'] } }],
      result: { kind: 'finished', reason: 'result' },
    };
  },
  onTick(ctx) {
    return ctx.sessionState?.mode ? matchTick(ctx) : { ok: true };
  },
};
