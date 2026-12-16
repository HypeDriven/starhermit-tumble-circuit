import { makeCourse } from './stages.js';
import { hashString } from '../rules/rng.js';

// A short code is enough to preserve the exact course and share it by any
// transport. The alphabet names a small palette of complete obstacle sections.
const PALETTE = {
  r: { t: 'run' },
  g: { t: 'gaps', gaps: [[5.5, 2.8]] },
  s: { t: 'spinner', count: 1, arms: 1, omega: 0.025 },
  p: { t: 'pendulum', count: 1, omega: 0.027 },
  b: { t: 'bumpers', count: 3 },
  c: { t: 'conveyor', vx: 2.0 },
  j: { t: 'bounce', count: 1, x: 0 },
};

export const WORKSHOP_PIECES = Object.freeze(Object.keys(PALETTE));
export const DRAFT_PIECES = Object.freeze(['s', 'p', 'b', 'c', 'j']);
export const DEFAULT_WORKSHOP = 'rgrsbr';

export function workshopSlots(text) {
  if (typeof text !== 'string') return null;
  const clean = text.trim().toLowerCase().replace(/^tc1-/, '');
  return /^[rgspbcj]{6}$/.test(clean) ? clean : null;
}

export function workshopCode(slots) {
  const clean = workshopSlots(slots);
  return clean ? `TC1-${clean.toUpperCase()}` : null;
}

export function workshopCourse(slots) {
  const clean = workshopSlots(slots);
  if (clean === null) return null;
  return courseFromSlots(clean, false);
}

function courseFromSlots(clean, draft) {
  const sections = [...clean].map((piece, i) => ({
    ...PALETTE[piece], len: 11, ...(i === 2 || i === 4 ? { checkpoint: true } : {}),
  }));
  const id = `${draft ? 'draft' : 'workshop'}-${clean}`;
  return makeCourse(id, draft ? 'dawn' : 'nimbus', hashString(id), [...new Set(sections.map((s) => s.t))],
    [{ t: 'run', len: 8 }, ...sections, { t: 'run', len: 6 }], {
      timeLimit: 60 * 90,
      extra: { type: draft ? 'draft' : 'workshop', name: draft ? 'Trap Draft' : 'Workshop Course' },
    });
}

export function draftCourse(picks) {
  const slots = 'rgrcrrrr'.slice(0, Math.max(6, picks.length)).split('');
  picks.slice(0, slots.length).forEach((pick, i) => {
    if (DRAFT_PIECES.includes(pick)) slots[i] = pick;
  });
  return courseFromSlots(slots.join(''), true);
}
