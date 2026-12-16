// Generated from js/session/platform-game.js. Run npm run authority.
// BOARDS:BEGIN
var BOARDS = {
  "high-score": { "name": "High score", "scoreType": "integer", "sortDirection": "desc", "minScore": 0, "maxScore": 20000 },
  "show-rank": { "name": "Show rank", "scoreType": "integer", "sortDirection": "desc", "minScore": 0, "maxScore": 1000 },
  "time-trial": { "name": "Time trial", "scoreType": "time-ms", "sortDirection": "asc", "minScore": 0, "maxScore": 50000 }
};
// BOARDS:END
(function () {
"use strict";
var factories = {
"js/content/stages.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CHALLENGES = exports.SHOWS = exports.SHOW_COURSES = exports.ARENAS = exports.LESSONS = exports.JOURNEY = void 0;
exports.makeCourse = makeCourse;
exports.weeklyShow = weeklyShow;
exports.challengeCourse = challengeCourse;
exports.courseById = courseById;
exports.showById = showById;
exports.challengeById = challengeById;
exports.lessonById = lessonById;
const course_js_1 = require("js/rules/course.js");
function makeCourse(id, theme, seed, mechanics, segments, opts = {}) {
    const length = segments.reduce((a, s) => a + s.len, 0) + 10;
    const par = opts.par != null ? opts.par : Math.ceil((length / 7.2) * 60);
    return {
        id, version: 1, kind: 'race', theme, seed: seed >>> 0,
        width: opts.width || 12, mechanics, segments,
        par, timeLimit: opts.timeLimit != null ? opts.timeLimit : par * 2 + 900,
        ...opts.extra,
    };
}
function stage(n, theme, name, seed, mechanics, segments, opts = {}) {
    return {
        type: 'stage', stage: n, name,
        passPlace: opts.passPlace || 4,
        bots: { count: opts.bots != null ? opts.bots : 7, skill: opts.skill != null ? opts.skill : Math.min(0.95, 0.3 + n * 0.017) },
        mastery: !!opts.mastery,
        ...makeCourse('j' + String(n).padStart(2, '0'), theme, seed, mechanics, segments, opts),
    };
}
const T1 = [
    stage(1, 'cumulus', 'Warm-Up Walk', 101, ['run', 'gap'], [
        (0, course_js_1.seg)('run', 16), (0, course_js_1.seg)('gap', 8, { gap: 2.6 }), (0, course_js_1.seg)('run', 12),
        (0, course_js_1.seg)('gap', 8, { gap: 3.0 }), (0, course_js_1.seg)('run', 14),
    ], { bots: 5, skill: 0.25, passPlace: 4 }),
    stage(2, 'cumulus', 'Hopscotch Heights', 102, ['gap'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('gaps', 16, { gaps: [[5, 2.6], [10, 2.8]] }),
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('gaps', 18, { gaps: [[6, 3.0], [12, 3.2]] }), (0, course_js_1.seg)('run', 10),
    ], { bots: 6, skill: 0.3 }),
    stage(3, 'cumulus', 'Spindle Alley', 103, ['spinner'], [
        (0, course_js_1.seg)('run', 12), (0, course_js_1.seg)('spinner', 14, { omega: 0.018, count: 1 }),
        (0, course_js_1.seg)('run', 8, { checkpoint: true }), (0, course_js_1.seg)('spinner', 16, { omega: 0.02, count: 2 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 6, skill: 0.32 }),
    stage(4, 'cumulus', 'Trampoline Trail', 104, ['bounce', 'gap'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('bounce', 10, { count: 1, power: 12 }),
        (0, course_js_1.seg)('gap', 8, { gap: 3.2 }), (0, course_js_1.seg)('bounce', 12, { count: 2, power: 12.5 }),
        (0, course_js_1.seg)('gaps', 14, { gaps: [[7, 3.2]] }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.35 }),
    stage(5, 'cumulus', 'Narrow Nerves', 105, ['narrow', 'spinner'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('narrow', 14, { w: 5 }), (0, course_js_1.seg)('spinner', 14, { omega: 0.02, count: 1, checkpoint: true }),
        (0, course_js_1.seg)('narrow', 12, { w: 4.5 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.38 }),
    stage(6, 'cumulus', 'Sweeper Sweep', 106, ['spinner', 'gap'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('spinner', 16, { omega: 0.023, arms: 2, count: 1 }),
        (0, course_js_1.seg)('gap', 8, { gap: 3.4, checkpoint: true }), (0, course_js_1.seg)('spinner', 18, { omega: 0.024, count: 2, reverse: true }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.4 }),
    stage(7, 'cumulus', 'Cloud Canyon', 107, ['gap', 'spinner', 'bounce'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('gaps', 18, { gaps: [[6, 3.2], [12, 3.4]] }),
        (0, course_js_1.seg)('spinner', 16, { omega: 0.024, count: 2, checkpoint: true }),
        (0, course_js_1.seg)('bounce', 10, { count: 1, power: 13 }), (0, course_js_1.seg)('narrow', 12, { w: 5 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.42 }),
    stage(8, 'cumulus', 'Cumulus Crown', 108, ['gap', 'spinner', 'bounce', 'narrow'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('spinner', 16, { omega: 0.024, arms: 2, count: 1 }),
        (0, course_js_1.seg)('gaps', 16, { gaps: [[5, 3.2], [10, 3.5]], checkpoint: true }),
        (0, course_js_1.seg)('bounce', 10, { count: 2, power: 13 }), (0, course_js_1.seg)('spinner', 18, { omega: 0.026, count: 2, reverse: true }),
        (0, course_js_1.seg)('narrow', 12, { w: 4.5, checkpoint: true }), (0, course_js_1.seg)('run', 10),
    ], { bots: 9, skill: 0.48, passPlace: 4, mastery: true }),
];
const T2 = [
    stage(9, 'dawn', 'Crosswind Crossing', 109, ['conveyor'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('conveyor', 14, { vx: 2.2 }), (0, course_js_1.seg)('run', 8, { checkpoint: true }),
        (0, course_js_1.seg)('conveyor', 14, { vx: -2.4 }), (0, course_js_1.seg)('gap', 8, { gap: 3.2 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.45 }),
    stage(10, 'dawn', 'Pendulum Promenade', 110, ['pendulum'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('pendulum', 14, { count: 1, omega: 0.026 }),
        (0, course_js_1.seg)('run', 8, { checkpoint: true }), (0, course_js_1.seg)('pendulum', 18, { count: 2, omega: 0.028 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.46 }),
    stage(11, 'dawn', 'Headwind Hustle', 111, ['conveyor', 'spinner'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('conveyor', 16, { vz: -2.4 }), (0, course_js_1.seg)('spinner', 14, { omega: 0.023, count: 1, checkpoint: true }),
        (0, course_js_1.seg)('conveyor', 14, { vz: -2.8 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.48 }),
    stage(12, 'dawn', 'Hammerfall', 112, ['pendulum', 'gap'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.029 }),
        (0, course_js_1.seg)('gaps', 14, { gaps: [[7, 3.4]], checkpoint: true }),
        (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.03, plane: 'z' }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.5 }),
    stage(13, 'dawn', 'Beltway', 113, ['conveyor', 'narrow'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('conveyor', 12, { vx: 2.6 }), (0, course_js_1.seg)('narrow', 12, { w: 5, checkpoint: true }),
        (0, course_js_1.seg)('conveyor', 14, { vx: -2.8 }), (0, course_js_1.seg)('narrow', 10, { w: 4.5 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.52 }),
    stage(14, 'dawn', 'Swing Shift', 114, ['pendulum', 'spinner'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('spinner', 14, { omega: 0.024, count: 1 }),
        (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.03, checkpoint: true }),
        (0, course_js_1.seg)('spinner', 14, { omega: 0.025, arms: 2, count: 1 }), (0, course_js_1.seg)('pendulum', 14, { count: 1, omega: 0.031 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.54 }),
    stage(15, 'dawn', 'Dusk Dash', 115, ['gap', 'conveyor', 'bounce'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('conveyor', 12, { vz: 2.5 }), (0, course_js_1.seg)('gaps', 16, { gaps: [[5, 3.2], [11, 3.4]], checkpoint: true }),
        (0, course_js_1.seg)('bounce', 10, { count: 2, power: 13 }), (0, course_js_1.seg)('conveyor', 12, { vz: 2.8 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.56 }),
    stage(16, 'dawn', 'Dawn Dominion', 116, ['pendulum', 'conveyor', 'spinner', 'gap'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.031 }),
        (0, course_js_1.seg)('conveyor', 14, { vx: 2.8, checkpoint: true }), (0, course_js_1.seg)('spinner', 16, { omega: 0.026, arms: 2, count: 1 }),
        (0, course_js_1.seg)('gaps', 14, { gaps: [[7, 3.5]], checkpoint: true }), (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.032, plane: 'z' }), (0, course_js_1.seg)('run', 10),
    ], { bots: 9, skill: 0.6, mastery: true }),
];
const T3 = [
    stage(17, 'nimbus', 'Piston Plaza', 117, ['pistons'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('pistons', 14, { count: 2, omega: 0.03 }),
        (0, course_js_1.seg)('run', 8, { checkpoint: true }), (0, course_js_1.seg)('pistons', 16, { count: 3, omega: 0.032, stagger: true }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.58 }),
    stage(18, 'nimbus', 'Weave Waves', 118, ['weave'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('weave', 14, { count: 1, omega: 0.026 }),
        (0, course_js_1.seg)('run', 8, { checkpoint: true }), (0, course_js_1.seg)('weave', 18, { count: 2, omega: 0.028 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.6 }),
    stage(19, 'nimbus', 'Ferry Crossing', 119, ['mover'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('mover', 10, { omega: 0.024 }), (0, course_js_1.seg)('run', 8, { checkpoint: true }),
        (0, course_js_1.seg)('mover', 12, { omega: 0.028, pw: 3.0 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.6 }),
    stage(20, 'nimbus', 'Shove Avenue', 120, ['pistons', 'conveyor'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('conveyor', 12, { vx: 2.4 }), (0, course_js_1.seg)('pistons', 16, { count: 3, omega: 0.033, checkpoint: true }),
        (0, course_js_1.seg)('conveyor', 12, { vx: -2.6 }), (0, course_js_1.seg)('pistons', 14, { count: 2, omega: 0.034, stagger: true }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.62 }),
    stage(21, 'nimbus', 'Midnight Movers', 121, ['mover', 'gap'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('mover', 10, { omega: 0.026 }), (0, course_js_1.seg)('gaps', 12, { gaps: [[6, 3.4]], checkpoint: true }),
        (0, course_js_1.seg)('mover', 12, { omega: 0.03, axis: 'z', A: 2.0 }), (0, course_js_1.seg)('mover', 8, { omega: 0.024, pw: 4.2 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.64 }),
    stage(22, 'nimbus', 'Gate Crasher', 122, ['weave', 'spinner'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('weave', 16, { count: 2, omega: 0.032 }),
        (0, course_js_1.seg)('spinner', 14, { omega: 0.026, count: 2, checkpoint: true }),
        (0, course_js_1.seg)('weave', 16, { count: 2, omega: 0.034, gapW: 3.0 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.66 }),
    stage(23, 'nimbus', 'Nimbus Knockout', 123, ['pistons', 'weave', 'mover'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('pistons', 14, { count: 2, omega: 0.034 }),
        (0, course_js_1.seg)('weave', 14, { count: 2, omega: 0.032, checkpoint: true }),
        (0, course_js_1.seg)('mover', 10, { omega: 0.03 }), (0, course_js_1.seg)('pistons', 14, { count: 3, omega: 0.035, stagger: true }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.68 }),
    stage(24, 'nimbus', 'Starlit Summit', 124, ['pistons', 'weave', 'mover', 'spinner'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('weave', 16, { count: 2, omega: 0.034 }),
        (0, course_js_1.seg)('pistons', 16, { count: 3, omega: 0.036, stagger: true, checkpoint: true }),
        (0, course_js_1.seg)('mover', 12, { omega: 0.032, pw: 3.0 }), (0, course_js_1.seg)('spinner', 16, { omega: 0.028, arms: 2, count: 1, checkpoint: true }),
        (0, course_js_1.seg)('weave', 14, { count: 2, omega: 0.036, gapW: 3.0 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 9, skill: 0.72, mastery: true }),
];
const T4 = [
    stage(25, 'storm', 'Gale Gardens', 125, ['fan', 'narrow'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('fan', 14, { vx: 2.6 }), (0, course_js_1.seg)('narrow', 12, { w: 5, checkpoint: true }),
        (0, course_js_1.seg)('fan', 14, { vx: -2.8 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.68 }),
    stage(26, 'storm', 'Bumper Bay', 126, ['bumpers'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('bumpers', 14, { count: 4 }),
        (0, course_js_1.seg)('run', 8, { checkpoint: true }), (0, course_js_1.seg)('bumpers', 18, { count: 6, r: 1.0 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 7, skill: 0.7 }),
    stage(27, 'storm', 'Thunder Road', 127, ['fan', 'spinner'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('fan', 14, { vz: -3.0 }), (0, course_js_1.seg)('spinner', 14, { omega: 0.027, count: 1, checkpoint: true }),
        (0, course_js_1.seg)('fan', 12, { vx: 3.0 }), (0, course_js_1.seg)('spinner', 14, { omega: 0.028, arms: 2, count: 1 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.72 }),
    stage(28, 'storm', 'Ricochet Ridge', 128, ['bumpers', 'gap'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('bumpers', 14, { count: 5 }), (0, course_js_1.seg)('gaps', 14, { gaps: [[7, 3.5]], checkpoint: true }),
        (0, course_js_1.seg)('bumpers', 16, { count: 6, r: 1.0 }), (0, course_js_1.seg)('gap', 8, { gap: 3.6 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.74 }),
    stage(29, 'storm', 'Cyclone Circuit', 129, ['fan', 'pendulum'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('fan', 12, { vx: -3.0 }), (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.032, checkpoint: true }),
        (0, course_js_1.seg)('fan', 12, { vz: -3.2 }), (0, course_js_1.seg)('pendulum', 14, { count: 2, omega: 0.033, plane: 'z' }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.76 }),
    stage(30, 'storm', 'Squall Line', 130, ['weave', 'pistons', 'fan'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('weave', 14, { count: 2, omega: 0.034 }), (0, course_js_1.seg)('fan', 10, { vx: 3.0, checkpoint: true }),
        (0, course_js_1.seg)('pistons', 16, { count: 3, omega: 0.037, stagger: true }), (0, course_js_1.seg)('weave', 14, { count: 2, omega: 0.036, gapW: 3.0 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.78 }),
    stage(31, 'storm', 'Tempest Trials', 131, ['bumpers', 'fan', 'spinner', 'mover'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('bumpers', 12, { count: 4 }), (0, course_js_1.seg)('fan', 12, { vz: -3.2, checkpoint: true }),
        (0, course_js_1.seg)('mover', 10, { omega: 0.032 }), (0, course_js_1.seg)('spinner', 16, { omega: 0.029, arms: 2, count: 1 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.8 }),
    stage(32, 'storm', 'Storm Sovereign', 132, ['fan', 'bumpers', 'pendulum', 'weave', 'pistons'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('fan', 12, { vx: 3.2 }), (0, course_js_1.seg)('bumpers', 14, { count: 5, checkpoint: true }),
        (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.034 }), (0, course_js_1.seg)('weave', 14, { count: 2, omega: 0.036, checkpoint: true }),
        (0, course_js_1.seg)('pistons', 16, { count: 3, omega: 0.038, stagger: true }), (0, course_js_1.seg)('run', 10),
    ], { bots: 9, skill: 0.84, mastery: true }),
];
const T5 = [
    stage(33, 'aurora', 'Aurora Approach', 133, ['gap', 'spinner', 'conveyor'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('gaps', 16, { gaps: [[5, 3.4], [11, 3.6]] }),
        (0, course_js_1.seg)('spinner', 16, { omega: 0.028, arms: 2, count: 1, checkpoint: true }),
        (0, course_js_1.seg)('conveyor', 14, { vz: -2.8 }), (0, course_js_1.seg)('spinner', 14, { omega: 0.029, count: 2, reverse: true }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.8 }),
    stage(34, 'aurora', 'Polaris Pass', 134, ['pendulum', 'weave', 'narrow'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.034 }),
        (0, course_js_1.seg)('narrow', 12, { w: 4.5, checkpoint: true }), (0, course_js_1.seg)('weave', 16, { count: 2, omega: 0.036 }),
        (0, course_js_1.seg)('pendulum', 14, { count: 2, omega: 0.035, plane: 'z' }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.82 }),
    stage(35, 'aurora', 'Skyfall Slalom', 135, ['bumpers', 'fan', 'gap'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('bumpers', 14, { count: 5 }), (0, course_js_1.seg)('fan', 12, { vx: -3.2, checkpoint: true }),
        (0, course_js_1.seg)('gaps', 16, { gaps: [[5, 3.5], [10, 3.7]] }), (0, course_js_1.seg)('bumpers', 14, { count: 6, r: 1.0 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.84 }),
    stage(36, 'aurora', 'Zenith Zigzag', 136, ['pistons', 'mover', 'weave'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('pistons', 16, { count: 3, omega: 0.038, stagger: true }),
        (0, course_js_1.seg)('mover', 12, { omega: 0.034, pw: 3.0, checkpoint: true }),
        (0, course_js_1.seg)('weave', 16, { count: 3, omega: 0.036, gapW: 3.0 }), (0, course_js_1.seg)('pistons', 14, { count: 2, omega: 0.04 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.86 }),
    stage(37, 'aurora', 'Celestial Circuit', 137, ['spinner', 'pendulum', 'conveyor', 'bounce'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('spinner', 16, { omega: 0.03, arms: 2, count: 2, reverse: true }),
        (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.035, checkpoint: true }),
        (0, course_js_1.seg)('conveyor', 12, { vz: -3.0 }), (0, course_js_1.seg)('bounce', 10, { count: 2, power: 13.5 }),
        (0, course_js_1.seg)('spinner', 14, { omega: 0.031, count: 2 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.88 }),
    stage(38, 'aurora', 'Eclipse Express', 138, ['fan', 'mover', 'pistons', 'weave'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('fan', 12, { vz: -3.4 }), (0, course_js_1.seg)('mover', 12, { omega: 0.034, axis: 'z', A: 2.5, checkpoint: true }),
        (0, course_js_1.seg)('pistons', 16, { count: 3, omega: 0.04, stagger: true }), (0, course_js_1.seg)('weave', 16, { count: 3, omega: 0.038, gapW: 2.8 }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.9 }),
    stage(39, 'aurora', 'Crown Gauntlet', 139, ['gap', 'spinner', 'pendulum', 'bumpers', 'weave'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('gaps', 14, { gaps: [[7, 3.6]] }), (0, course_js_1.seg)('spinner', 16, { omega: 0.03, arms: 2, count: 1, checkpoint: true }),
        (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.036 }), (0, course_js_1.seg)('bumpers', 12, { count: 5, checkpoint: true }),
        (0, course_js_1.seg)('weave', 16, { count: 3, omega: 0.038, gapW: 2.8 }), (0, course_js_1.seg)('spinner', 14, { omega: 0.032, count: 2, reverse: true }), (0, course_js_1.seg)('run', 8),
    ], { bots: 7, skill: 0.92 }),
    stage(40, 'aurora', 'Tumble Mastery', 140, ['gap', 'spinner', 'pendulum', 'pistons', 'weave', 'mover', 'fan', 'bumpers', 'conveyor'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('gaps', 16, { gaps: [[5, 3.5], [11, 3.7]] }),
        (0, course_js_1.seg)('spinner', 16, { omega: 0.031, arms: 2, count: 2, reverse: true, checkpoint: true }),
        (0, course_js_1.seg)('pendulum', 16, { count: 3, omega: 0.036 }), (0, course_js_1.seg)('conveyor', 12, { vx: 3.0, checkpoint: true }),
        (0, course_js_1.seg)('pistons', 16, { count: 3, omega: 0.04, stagger: true }), (0, course_js_1.seg)('mover', 12, { omega: 0.035, pw: 3.0, checkpoint: true }),
        (0, course_js_1.seg)('weave', 16, { count: 3, omega: 0.038, gapW: 2.8 }), (0, course_js_1.seg)('fan', 12, { vz: -3.4 }),
        (0, course_js_1.seg)('bumpers', 12, { count: 6, r: 1.0 }), (0, course_js_1.seg)('run', 10),
    ], { bots: 11, skill: 0.95, mastery: true }),
];
exports.JOURNEY = [...T1, ...T2, ...T3, ...T4, ...T5];
exports.LESSONS = [
    {
        type: 'lesson', id: 'lesson-1', title: 'Move Out', version: 1,
        intro: 'Welcome to the sky arena! Reach the finish gate at the far end of the course.',
        steps: [
            { id: 'move', text: 'Move forward — hold {move}', check: { type: 'input', what: 'forward', ticks: 24 } },
            { id: 'cp', text: 'Run through the green checkpoint ring', check: { type: 'event', event: 'checkpoint', count: 1 } },
            { id: 'finish', text: 'Cross the golden finish gate!', check: { type: 'event', event: 'finish', count: 1 } },
        ],
        ...makeCourse('lesson-1', 'cumulus', 11, ['run'], [(0, course_js_1.seg)('run', 12, { checkpoint: true }), (0, course_js_1.seg)('run', 12, { checkpoint: true }), (0, course_js_1.seg)('run', 8)]),
    },
    {
        type: 'lesson', id: 'lesson-2', title: 'Hop To It', version: 1,
        intro: 'Gaps in the track fall away into the sky. Jump them!',
        steps: [
            { id: 'jump1', text: 'Press {jump} to jump the gap', check: { type: 'event', event: 'jump', count: 1 } },
            { id: 'jump2', text: 'Jump both gaps and keep running', check: { type: 'event', event: 'jump', count: 2 } },
            { id: 'finish', text: 'Cross the finish gate!', check: { type: 'event', event: 'finish', count: 1 } },
        ],
        ...makeCourse('lesson-2', 'cumulus', 12, ['gap'], [(0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('gap', 7, { gap: 2.8 }), (0, course_js_1.seg)('run', 6, { checkpoint: true }), (0, course_js_1.seg)('gap', 7, { gap: 3.1 }), (0, course_js_1.seg)('run', 8)]),
    },
    {
        type: 'lesson', id: 'lesson-3', title: 'Dive Deep', version: 1,
        intro: 'Some gaps are too wide for a plain jump. Dive mid-air to lunge forward.',
        steps: [
            { id: 'dive', text: 'Press {dive} while airborne to dive', check: { type: 'event', event: 'dive', count: 1 } },
            { id: 'finish', text: 'Dive across the wide gap and finish!', check: { type: 'event', event: 'finish', count: 1 } },
        ],
        ...makeCourse('lesson-3', 'cumulus', 13, ['gap', 'dive'], [(0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('gap', 10, { gap: 5.6, at: 3 }), (0, course_js_1.seg)('run', 10)]),
    },
    {
        type: 'lesson', id: 'lesson-4', title: 'Roll With It', version: 1,
        intro: 'Spinning sweepers knock you flying. Falling costs time — checkpoints bring you back.',
        steps: [
            { id: 'cp1', text: 'Reach the checkpoint past the first sweeper', check: { type: 'event', event: 'checkpoint', count: 1 } },
            { id: 'finish', text: 'Dodge (or recover!) and reach the finish', check: { type: 'event', event: 'finish', count: 1 } },
        ],
        ...makeCourse('lesson-4', 'cumulus', 14, ['spinner'], [
            (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('spinner', 12, { omega: 0.02, count: 1 }), (0, course_js_1.seg)('narrow', 10, { w: 4.5, checkpoint: true }),
            (0, course_js_1.seg)('spinner', 12, { omega: 0.024, count: 1 }), (0, course_js_1.seg)('run', 8),
        ]),
    },
    {
        type: 'lesson', id: 'lesson-5', title: 'First Race', version: 1,
        intro: 'A real race! Three rivals, one course. Finish in the top 3 to pass.',
        passPlace: 3, bots: { count: 3, skill: 0.25 },
        steps: [
            { id: 'finish', text: 'Race to the finish — top 3 qualifies!', check: { type: 'event', event: 'finish', count: 1 } },
        ],
        ...makeCourse('lesson-5', 'cumulus', 15, ['gap', 'spinner'], [
            (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('gap', 8, { gap: 3.2 }), (0, course_js_1.seg)('spinner', 14, { omega: 0.02, count: 1, checkpoint: true }), (0, course_js_1.seg)('run', 10),
        ]),
    },
];
exports.ARENAS = [
    {
        type: 'arena', id: 'arena-carousel', version: 1, name: 'Crown Carousel',
        kind: 'survival', theme: 'cumulus', seed: 501, width: 20, mechanics: ['spinner'],
        par: 60 * 45, timeLimit: 60 * 75, segments: [],
        arena: { r: 9, arms: 1, omega: 0.017, accel: 0.0000024, second: true },
    },
    {
        type: 'arena', id: 'arena-whirlpool', version: 1, name: 'The Whirlpool',
        kind: 'survival', theme: 'storm', seed: 502, width: 20, mechanics: ['spinner'],
        par: 60 * 50, timeLimit: 60 * 80, segments: [],
        arena: { r: 10, arms: 2, omega: 0.015, accel: 0.000002, second: true },
    },
    ...[
        ['arena-bomb', 'Hot Potato', 'dawn', 571, 'bomb', 8.8, 42],
        ['arena-lava', 'Cinder Ring', 'storm', 572, 'lava', 10, 48],
        ['arena-projectile', 'Crossfire', 'aurora', 573, 'projectile', 10, 36],
    ].map(([id, name, theme, seed, mode, r, seconds]) => ({
        type: 'arena', id, version: 1, name, kind: 'survival', theme, seed,
        width: r * 2, mechanics: [mode], par: 60 * seconds, timeLimit: 60 * seconds,
        segments: [], arena: { r, mode, arms: 1, omega: 0.012, accel: 0.000001 },
    })),
];
exports.SHOW_COURSES = [
    makeCourse('show-ridge', 'cumulus', 601, ['gap', 'spinner'], [
        (0, course_js_1.seg)('run', 10), (0, course_js_1.seg)('gaps', 16, { gaps: [[5, 3.2], [11, 3.4]] }),
        (0, course_js_1.seg)('spinner', 16, { omega: 0.024, arms: 2, count: 1, checkpoint: true }), (0, course_js_1.seg)('run', 10),
    ]),
    makeCourse('show-hammers', 'dawn', 602, ['pendulum', 'conveyor'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.03 }),
        (0, course_js_1.seg)('conveyor', 14, { vx: 2.6, checkpoint: true }), (0, course_js_1.seg)('pendulum', 14, { count: 2, omega: 0.031, plane: 'z' }), (0, course_js_1.seg)('run', 8),
    ]),
    makeCourse('show-shunt', 'nimbus', 603, ['pistons', 'weave'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('pistons', 16, { count: 3, omega: 0.034, stagger: true }),
        (0, course_js_1.seg)('weave', 16, { count: 2, omega: 0.032, checkpoint: true }), (0, course_js_1.seg)('run', 10),
    ]),
    makeCourse('show-gale', 'storm', 604, ['fan', 'bumpers'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('fan', 12, { vx: 3.0 }), (0, course_js_1.seg)('bumpers', 14, { count: 5, checkpoint: true }),
        (0, course_js_1.seg)('fan', 12, { vz: -3.0 }), (0, course_js_1.seg)('run', 8),
    ]),
    makeCourse('show-ferry', 'aurora', 605, ['mover', 'spinner'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('mover', 12, { omega: 0.03 }), (0, course_js_1.seg)('spinner', 16, { omega: 0.027, arms: 2, count: 1, checkpoint: true }), (0, course_js_1.seg)('run', 10),
    ]),
    makeCourse('show-gauntlet', 'aurora', 606, ['gap', 'pendulum', 'weave', 'spinner'], [
        (0, course_js_1.seg)('run', 8), (0, course_js_1.seg)('gaps', 14, { gaps: [[7, 3.5]] }), (0, course_js_1.seg)('pendulum', 16, { count: 2, omega: 0.032, checkpoint: true }),
        (0, course_js_1.seg)('weave', 14, { count: 2, omega: 0.034 }), (0, course_js_1.seg)('spinner', 14, { omega: 0.028, count: 2, reverse: true }), (0, course_js_1.seg)('run', 8),
    ]),
    makeCourse('show-partner-gate', 'cumulus', 610, ['partner'], [
        (0, course_js_1.seg)('run', 20), (0, course_js_1.seg)('bounce', 10, { x: 0, power: 10.5 }), (0, course_js_1.seg)('run', 9),
    ], { timeLimit: 60 * 70, extra: { name: 'Partner Gate', partnerGate: { x: 2.8, plateZ: 13, doorZ: 15, radius: 1.23, holdTicks: 24 } } }),
];
exports.SHOWS = [
    {
        type: 'show', id: 'show-quick', version: 1, name: 'Quick Show', players: 12, botSkill: 0.5,
        rounds: [
            { courseId: 'show-ridge', quota: 8 },
            { courseId: 'show-hammers', quota: 4 },
            { courseId: 'arena-carousel', quota: 1 },
        ],
    },
    {
        type: 'show', id: 'show-grand', version: 1, name: 'Grand Circuit', players: 16, botSkill: 0.62,
        rounds: [
            { courseId: 'show-ridge', quota: 12 },
            { courseId: 'show-shunt', quota: 8 },
            { courseId: 'show-gauntlet', quota: 4 },
            { courseId: 'arena-whirlpool', quota: 1 },
        ],
    },
];
const WEEK_MS = 7 * 86400000;
const MONDAY_EPOCH = 4 * 86400000;
const WEEKLY_OPENERS = ['show-ridge', 'show-shunt', 'show-ferry', 'show-hammers'];
const WEEKLY_ARENAS = ['arena-bomb', 'arena-lava', 'arena-projectile'];
function weeklyShow(date) {
    const week = Math.floor((date.getTime() - MONDAY_EPOCH) / WEEK_MS);
    const start = new Date(MONDAY_EPOCH + week * WEEK_MS).toISOString().slice(0, 10);
    const order = WEEKLY_ARENAS.map((_, i) => WEEKLY_ARENAS[((week + i) % 3 + 3) % 3]);
    return {
        type: 'show', id: 'show-weekly', version: 1, name: 'Weekly Show', week: start,
        players: 10, botSkill: 0.58,
        rounds: [
            { courseId: WEEKLY_OPENERS[(week % 4 + 4) % 4], quota: 7 },
            ...order.map((courseId, i) => ({ courseId, quota: [5, 3, 1][i] })),
        ],
    };
}
exports.CHALLENGES = [
    {
        type: 'challenge', id: 'chal-nodive', version: 1, name: 'Feet on the Ground',
        desc: 'Finish Cloud Canyon — diving is disabled.', base: 'j07',
        mods: { noDive: true }, goal: { kind: 'finish' },
    },
    {
        type: 'challenge', id: 'chal-speed', version: 1, name: 'Speed Star',
        desc: 'Finish Dusk Dash at 125% of par pace or faster.', base: 'j15',
        mods: {}, goal: { kind: 'time', ticks: Math.ceil(Math.ceil((66 / 7.2) * 60) * 0.8) },
    },
    {
        type: 'challenge', id: 'chal-flawless', version: 1, name: 'Flawless Gates',
        desc: 'Finish Gate Crasher without falling once.', base: 'j22',
        mods: {}, goal: { kind: 'noFalls' },
    },
    {
        type: 'challenge', id: 'chal-tenjumps', version: 1, name: 'Ten Jumps Only',
        desc: 'Finish Sweeper Sweep using at most ten jumps.', base: 'j06',
        mods: { maxJumps: 10 }, goal: { kind: 'finish' },
    },
    {
        type: 'challenge', id: 'chal-turbo', version: 1, name: 'Turbo Sweepers',
        desc: 'Narrow Nerves, but every sweeper spins 60% faster.', base: 'j05',
        mods: { speedMul: 1.6 }, goal: { kind: 'finish' },
    },
    {
        type: 'challenge', id: 'chal-survive', version: 1, name: 'Last Tumbler',
        desc: 'Survive the Crown Carousel against 7 rivals.', base: 'arena-carousel',
        mods: {}, goal: { kind: 'win' }, bots: { count: 7, skill: 0.6 },
    },
];
function challengeCourse(ch) {
    const base = courseById(ch.base);
    if (!base)
        throw new Error('challenge base missing: ' + ch.base);
    const def = JSON.parse(JSON.stringify(base));
    def.id = ch.id;
    def.theme = base.theme;
    def.challenge = ch.id;
    def.name = ch.name;
    def.mods = ch.mods;
    def.goal = ch.goal;
    if (ch.mods.speedMul && def.segments) {
        for (const s of def.segments)
            if (s.omega)
                s.omega *= ch.mods.speedMul;
    }
    return def;
}
const ALL = [...exports.JOURNEY, ...exports.LESSONS, ...exports.ARENAS, ...exports.SHOW_COURSES];
function courseById(id) {
    return ALL.find(c => c.id === id) || null;
}
function showById(id) { return exports.SHOWS.find(s => s.id === id) || null; }
function challengeById(id) { return exports.CHALLENGES.find(c => c.id === id) || null; }
function lessonById(id) { return exports.LESSONS.find(l => l.id === id) || null; }
},
"js/content/workshop.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DEFAULT_WORKSHOP = exports.DRAFT_PIECES = exports.WORKSHOP_PIECES = void 0;
exports.workshopSlots = workshopSlots;
exports.workshopCode = workshopCode;
exports.workshopCourse = workshopCourse;
exports.draftCourse = draftCourse;
const stages_js_1 = require("js/content/stages.js");
const rng_js_1 = require("js/rules/rng.js");
const PALETTE = {
    r: { t: 'run' },
    g: { t: 'gaps', gaps: [[5.5, 2.8]] },
    s: { t: 'spinner', count: 1, arms: 1, omega: 0.025 },
    p: { t: 'pendulum', count: 1, omega: 0.027 },
    b: { t: 'bumpers', count: 3 },
    c: { t: 'conveyor', vx: 2.0 },
    j: { t: 'bounce', count: 1, x: 0 },
};
exports.WORKSHOP_PIECES = Object.freeze(Object.keys(PALETTE));
exports.DRAFT_PIECES = Object.freeze(['s', 'p', 'b', 'c', 'j']);
exports.DEFAULT_WORKSHOP = 'rgrsbr';
function workshopSlots(text) {
    if (typeof text !== 'string')
        return null;
    const clean = text.trim().toLowerCase().replace(/^tc1-/, '');
    return /^[rgspbcj]{6}$/.test(clean) ? clean : null;
}
function workshopCode(slots) {
    const clean = workshopSlots(slots);
    return clean ? `TC1-${clean.toUpperCase()}` : null;
}
function workshopCourse(slots) {
    const clean = workshopSlots(slots);
    if (clean === null)
        return null;
    return courseFromSlots(clean, false);
}
function courseFromSlots(clean, draft) {
    const sections = [...clean].map((piece, i) => ({
        ...PALETTE[piece], len: 11, ...(i === 2 || i === 4 ? { checkpoint: true } : {}),
    }));
    const id = `${draft ? 'draft' : 'workshop'}-${clean}`;
    return (0, stages_js_1.makeCourse)(id, draft ? 'dawn' : 'nimbus', (0, rng_js_1.hashString)(id), [...new Set(sections.map((s) => s.t))], [{ t: 'run', len: 8 }, ...sections, { t: 'run', len: 6 }], {
        timeLimit: 60 * 90,
        extra: { type: draft ? 'draft' : 'workshop', name: draft ? 'Trap Draft' : 'Workshop Course' },
    });
}
function draftCourse(picks) {
    const slots = 'rgrcrrrr'.slice(0, Math.max(6, picks.length)).split('');
    picks.slice(0, slots.length).forEach((pick, i) => {
        if (exports.DRAFT_PIECES.includes(pick))
            slots[i] = pick;
    });
    return courseFromSlots(slots.join(''), true);
}
},
"js/rules/bots.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.botThink = botThink;
const dmath_js_1 = require("js/rules/dmath.js");
const course_js_1 = require("js/rules/course.js");
const sim_js_1 = require("js/rules/sim.js");
function botThink(state, p) {
    const per = p.persona || { skill: 0.6, aggr: 0.6, lane: 0, wob: 0, orbit: 1 };
    const out = { mx: 0, mz: 0, jump: false, dive: false };
    if (p.st === sim_js_1.PSTATE.RESPAWN)
        return out;
    if (p.stunT > 0)
        return out;
    const course = state.course;
    if (state.gate && !state.gate.open) {
        const { x, plateZ } = course.partnerGate;
        const index = state.players.indexOf(p);
        const target = index === 0 ? -x : x;
        out.mx = (0, dmath_js_1.clamp)((target - p.x) * 0.65, -0.8, 0.8);
        out.mz = (0, dmath_js_1.clamp)((plateZ - p.z) * 0.64, -0.6, 0.88);
    }
    else if (state.kind === 'survival')
        survivalThink(state, p, per, out);
    else
        raceThink(state, p, per, out);
    return out;
}
function raceThink(state, p, per, out) {
    const course = state.course;
    const tick = state.tick;
    const half = course.width / 2;
    const skill = per.skill;
    let targetX = per.lane * (half - 1.6) + (0, dmath_js_1.dsin)(tick * 0.011 + per.wob) * 0.9;
    let speedMul = 0.82 + per.aggr * 0.18;
    {
        let lo = -half, hi = half;
        for (const dz of [0, 1.5, 3.0]) {
            const pl = staticPlatformNear(course, p.x, p.z + dz);
            if (pl) {
                lo = Math.max(lo, pl.x0);
                hi = Math.min(hi, pl.x1);
            }
        }
        if (hi - lo >= 1.8)
            targetX = (0, dmath_js_1.clamp)(targetX, lo + 0.9, hi - 0.9);
        else if (hi > lo)
            targetX = (lo + hi) / 2;
    }
    let weaveHandled = -1;
    let dodgeX = null;
    for (const ob of course.obstacles) {
        const oz = ob.cz != null ? ob.cz : (ob.pz != null ? ob.pz : (ob.wz != null ? ob.wz : (ob.z != null ? ob.z : (ob.z0 + ob.z1) / 2)));
        const dz = oz - p.z;
        if (dz < -3 || dz > 12)
            continue;
        if (ob.kind === 'spinner') {
            const w = (0, course_js_1.spinnerOmega)(ob, tick);
            const reach = Math.hypot(p.x - ob.cx, 0);
            if (dz > 0 && dz < 5 && reach < ob.L + 0.6) {
                const eta = dz / 8.2;
                let danger = false;
                for (let k = 0; k < ob.arms && !danger; k++) {
                    for (const dtOff of [-6, 0, 6]) {
                        const a = ob.phase + w * (tick + eta + dtOff) + (k * dmath_js_1.TAU) / ob.arms;
                        const bx = ob.cx + (0, dmath_js_1.dcos)(a) * ob.L, bz = ob.cz + (0, dmath_js_1.dsin)(a) * ob.L;
                        const q = (0, dmath_js_1.pointSegXZ)(p.x, ob.cz, ob.cx, ob.cz, bx, bz);
                        if (q.d < 1.7 && q.t * ob.L > 0.8) {
                            danger = true;
                            break;
                        }
                    }
                }
                if (danger) {
                    speedMul = Math.min(speedMul, dz > 1.2 ? 0.12 : 0.0);
                }
                else {
                    speedMul = Math.max(speedMul, 1.0);
                }
            }
        }
        else if (ob.kind === 'pendulum') {
            if (dz > -0.5 && dz < 2.6) {
                const th = ob.A * (0, dmath_js_1.dsin)(ob.omega * tick + ob.phase);
                const bobX = ob.plane === 'x' ? ob.px + ob.L * (0, dmath_js_1.dsin)(th) : ob.px;
                const bobZ = ob.plane === 'z' ? ob.pz + ob.L * (0, dmath_js_1.dsin)(th) : ob.pz;
                const d = Math.hypot(p.x - bobX, p.z - bobZ);
                if (d < 2.6 && skill > 0.35)
                    speedMul = Math.min(speedMul, 0.25 + skill * 0.3);
            }
        }
        else if (ob.kind === 'piston') {
            const ozm = (ob.z0 + ob.z1) / 2;
            if (ozm - p.z > -0.5 && ozm - p.z < 3.5) {
                const bx = ob.baseX + ob.A * (0, dmath_js_1.dsin)(ob.omega * tick + ob.phase);
                const bvx = ob.A * ob.omega * (0, dmath_js_1.dcos)(ob.omega * tick + ob.phase);
                targetX = (0, dmath_js_1.clamp)(bx - (bvx >= 0 ? 1 : -1) * 2.8, -(half - 1), half - 1);
                dodgeX = targetX;
                if (Math.abs(p.x - bx) < 1.9 && skill > 0.4)
                    speedMul = Math.min(speedMul, 0.55);
            }
        }
        else if (ob.kind === 'weave') {
            if (dz > -1 && dz < 8 && (weaveHandled < 0 || dz < weaveHandled)) {
                weaveHandled = dz;
                if (dz < 2.0) {
                    const gNow = ob.A * (0, dmath_js_1.dsin)(ob.omega * tick + ob.phase);
                    targetX = (0, dmath_js_1.clamp)(gNow, -(half - 1), half - 1);
                    if (Math.abs(p.x - gNow) < ob.gapW / 2 - 0.7)
                        speedMul = Math.max(speedMul, 1.0);
                    else
                        speedMul = Math.min(speedMul, 0.1);
                }
                else {
                    const eta = Math.min(35, Math.max(0, dz) / Math.max(2.5, p.vz));
                    const gx = ob.A * (0, dmath_js_1.dsin)(ob.omega * (tick + eta) + ob.phase);
                    targetX = (0, dmath_js_1.clamp)(gx, -(half - 1), half - 1);
                }
            }
        }
        else if (ob.kind === 'bumper') {
            if (dz > -1 && dz < 4) {
                const d = Math.hypot(p.x - ob.x, dz);
                if (d < ob.r + 1.3) {
                    targetX = p.x + (p.x >= ob.x ? 1.8 : -1.8);
                    dodgeX = targetX;
                }
            }
        }
    }
    targetX = (0, dmath_js_1.clamp)(targetX, -(half - 0.9), half - 0.9);
    const lookAhead = 1.9 + skill * 1.1 + Math.max(0, p.vz - 6) * 0.12;
    const desperate = p.falls >= 3;
    if (p.grounded) {
        const near = (0, course_js_1.groundAt)(course, p.x, p.z + 0.9, tick);
        const probe = (0, course_js_1.groundAt)(course, p.x, p.z + lookAhead, tick);
        const sideX = (!near || !probe) && !(near && near.mover) ? lateralFloorX(course, p.x, p.z, lookAhead, half, tick) : null;
        if (sideX != null) {
            targetX = sideX;
            dodgeX = null;
            speedMul = near ? Math.min(speedMul, 0.3) : 0;
        }
        else if (near && near.mover) {
            const mv = near.mover;
            const frontDist = mv.z1 - p.z;
            let landD = null;
            for (let d = 0.6; d <= 8.6; d += 0.4) {
                const gq = (0, course_js_1.groundAt)(course, mv.x, mv.z1 + d, tick + 40);
                if (gq) {
                    landD = d;
                    break;
                }
            }
            const receding = mv.vz < -0.005;
            if (frontDist < 1.5 && !receding && landD != null && landD <= 7.8) {
                out.jump = true;
                targetX = mv.x;
            }
            else {
                speedMul = frontDist > 2.2 ? 0.6 : 0.12;
                targetX = mv.x;
                if (mv.vz > 0.005)
                    speedMul = Math.max(speedMul, 0.5);
                if (receding)
                    speedMul = frontDist < 1.2 ? -0.6 : 0.05;
                if (mv.z1 < p.z - 0.2)
                    speedMul = -0.6;
                if ((landD == null || landD > 7.8) && frontDist < 1.6 && !receding)
                    speedMul = 0.05;
            }
        }
        else if (!near || !probe) {
            let lipZ = p.z + 0.9;
            for (let d = 0.9; d <= 3.6; d += 0.3) {
                if (!(0, course_js_1.groundAt)(course, p.x, p.z + d, tick)) {
                    lipZ = p.z + d;
                    break;
                }
            }
            let beyondStatic = false;
            for (const d of [lookAhead + 2.2, lookAhead + 3.6, lookAhead + 5.0]) {
                const g = (0, course_js_1.groundAt)(course, p.x, p.z + d, tick);
                if (g && !g.mover) {
                    beyondStatic = true;
                    break;
                }
            }
            const carry = (0, dmath_js_1.clamp)(3.2 + Math.max(0, p.vz) * 0.36, 4.0, 6.2);
            const landZ = lipZ - 0.5 + carry;
            let plan = null, firstMoverX = null;
            for (const m of course.movers) {
                if (firstMoverX == null)
                    firstMoverX = m.cx != null ? m.cx : 0;
                const tNow = (0, course_js_1.moverTransform)(m, tick);
                if (tNow.z1 < p.z - 1 || tNow.z0 > p.z + 12)
                    continue;
                for (let dt = 0; dt <= 240; dt += 3) {
                    const tL = (0, course_js_1.moverTransform)(m, tick + dt + 38);
                    if (tL.z0 > landZ + 0.8 || tL.z1 < landZ - 0.8)
                        continue;
                    if (m.axis === 'z' && tL.vz < -0.02)
                        continue;
                    if (Math.abs(tL.x - p.x) > m.w / 2 + 2.4)
                        continue;
                    plan = { dt, x: tL.x };
                    break;
                }
                if (plan)
                    break;
            }
            const lipNear = !near || !(0, course_js_1.groundAt)(course, p.x, p.z + 1.6, tick);
            if (!lipNear) {
                speedMul = 0.95;
                if (plan)
                    targetX = (0, dmath_js_1.clamp)(plan.x, -(half - 0.9), half - 0.9);
                else if (firstMoverX != null && !beyondStatic)
                    targetX = (0, dmath_js_1.clamp)(firstMoverX, -(half - 1.2), half - 1.2);
            }
            else if (beyondStatic)
                out.jump = true;
            else if (plan) {
                targetX = (0, dmath_js_1.clamp)(plan.x, -(half - 0.9), half - 0.9);
                if (plan.dt <= 5)
                    out.jump = true;
                else
                    speedMul = 0.05;
            }
            else {
                const far = (0, course_js_1.groundAt)(course, p.x, p.z + lookAhead + 6.5, tick);
                if (far && !far.mover && (skill > 0.55 || desperate)) {
                    out.jump = true;
                    out.dive = true;
                }
                else if (firstMoverX != null) {
                    speedMul = 0.05;
                    targetX = (0, dmath_js_1.clamp)(firstMoverX, -(half - 1.2), half - 1.2);
                }
                else
                    speedMul = near ? 0.2 : 0;
            }
        }
        else if (near && probe && probe.mover) {
            speedMul = Math.max(speedMul, 0.7);
        }
    }
    else if (!p.grounded) {
        const below = (0, course_js_1.groundAt)(course, p.x, p.z, tick);
        if (!below) {
            let best = null;
            const tSec = (p.vy + Math.sqrt(Math.max(0, p.vy * p.vy + 60 * Math.max(0, p.y)))) / 30;
            const tLand = Math.max(0, Math.min(70, tSec * 60));
            for (const m of course.movers) {
                const t = (0, course_js_1.moverTransform)(m, tick + Math.round(tLand));
                if (t.z1 > p.z - 0.5 && t.z0 < p.z + 7) {
                    best = t;
                    break;
                }
            }
            if (best)
                targetX = (0, dmath_js_1.clamp)(best.x, -(half - 0.9), half - 0.9);
            if (per.aggr > 0.45 && p.diveCd <= 0 && p.vy < 1.5) {
                const zLand = p.z + Math.max(2, p.vz) * tSec;
                const reachAnyway = (0, course_js_1.groundAt)(course, p.x, zLand, tick + Math.round(tLand)) ||
                    (0, course_js_1.groundAt)(course, p.x, zLand - 1.2, tick + Math.round(tLand));
                if (!reachAnyway) {
                    const tProbe = tick + Math.round(tLand * 0.6);
                    for (const d of [3.5, 4.5, 5.5, 7.0]) {
                        if ((0, course_js_1.groundAt)(course, p.x, p.z + d, tProbe)) {
                            out.dive = true;
                            break;
                        }
                    }
                }
            }
        }
        out.mx = (0, dmath_js_1.clamp)((targetX - p.x) * 0.9, -1, 1);
        out.mz = (0, dmath_js_1.clamp)(Math.max(speedMul, 0.75), -1, 1);
        return;
    }
    if (course.kind === 'race' && course.finishZ - p.z < 3.5 && course.finishZ - p.z > 1 &&
        p.grounded && per.aggr > 0.7 && p.diveCd <= 0) {
        out.dive = true;
    }
    if (dodgeX != null && p.grounded)
        targetX = (0, dmath_js_1.clamp)(dodgeX, -(half - 0.9), half - 0.9);
    out.mx = (0, dmath_js_1.clamp)((targetX - p.x) * 0.9, -1, 1);
    out.mz = (0, dmath_js_1.clamp)(speedMul, -1, 1);
}
function staticPlatformNear(course, x, z) {
    let best = null, bestD = Infinity;
    for (const pl of course.platforms) {
        if (pl.disc || z < pl.z0 || z > pl.z1)
            continue;
        const d = x < pl.x0 ? pl.x0 - x : (x > pl.x1 ? x - pl.x1 : 0);
        if (d < bestD) {
            bestD = d;
            best = pl;
        }
    }
    return best;
}
function lateralFloorX(course, x, z, lookAhead, half, tick) {
    const solid = (qx) => {
        const a = (0, course_js_1.groundAt)(course, qx, z + 0.9, tick), b = (0, course_js_1.groundAt)(course, qx, z + lookAhead, tick);
        return a && b && !a.mover && !b.mover;
    };
    for (let d = 0.3; d <= half * 2; d += 0.3) {
        for (const s of [-1, 1]) {
            const qx = x + s * d;
            if (qx < -half || qx > half)
                continue;
            if (solid(qx)) {
                const inX = (0, dmath_js_1.clamp)(qx + s * 0.9, -(half - 0.9), half - 0.9);
                return solid(inX) ? inX : qx;
            }
        }
    }
    return null;
}
function survivalThink(state, p, per, out) {
    const course = state.course;
    const tick = state.tick;
    const ar = course.arena;
    const ang = Math.atan2(p.z - ar.cz, p.x - ar.cx);
    const rad = (0, course_js_1.arenaSafeRadius)(ar, tick) * (0.52 + 0.22 * (0, dmath_js_1.dsin)(tick * 0.004 + per.wob));
    const targetAng = ang + 0.5 * per.orbit;
    const tx = ar.cx + (0, dmath_js_1.dcos)(targetAng) * rad;
    const tz = ar.cz + (0, dmath_js_1.dsin)(targetAng) * rad;
    let dodging = false;
    for (const ob of course.obstacles) {
        if ((ob.kind === 'beam' || ob.kind === 'projectile') && tick > 8) {
            const point = (0, course_js_1.projectileTransform)(ob, tick + 14);
            const gap = ob.kind === 'beam' ? Math.abs(ob.axis === 'x' ? p.x - point.x : p.z - point.z)
                : Math.hypot(p.x - point.x, p.z - point.z);
            if (point.visible && !point.warning && gap < 1.7 + per.skill && p.grounded)
                out.jump = true;
        }
        if (ob.kind !== 'spinner')
            continue;
        const w = (0, course_js_1.spinnerOmega)(ob, tick);
        for (let k = 0; k < ob.arms; k++) {
            const a = ob.phase + w * tick + (k * dmath_js_1.TAU) / ob.arms;
            let rel = (ang - a) % dmath_js_1.TAU;
            if (rel < 0)
                rel += dmath_js_1.TAU;
            if (w < 0)
                rel = dmath_js_1.TAU - rel;
            const tta = rel / Math.max(Math.abs(w), 1e-5);
            const radial = Math.hypot(p.x - ob.cx, p.z - ob.cz);
            if (ob.h > 1.5)
                continue;
            if (tta < 14 + per.skill * 10 && radial < ob.L + 0.5 && p.grounded) {
                out.jump = true;
            }
            if (tta < 30 && radial < ob.L + 0.3) {
                const dodge = ang + per.orbit * 0.9;
                out.mx = (0, dmath_js_1.clamp)((ar.cx + (0, dmath_js_1.dcos)(dodge) * rad - p.x) * 0.9, -1, 1);
                out.mz = (0, dmath_js_1.clamp)((ar.cz + (0, dmath_js_1.dsin)(dodge) * rad - p.z) * 0.9, -1, 1);
                dodging = true;
            }
        }
    }
    if (!dodging) {
        out.mx = (0, dmath_js_1.clamp)((tx - p.x) * 0.9, -1, 1);
        out.mz = (0, dmath_js_1.clamp)((tz - p.z) * 0.9, -1, 1);
    }
    if (ar.mode === 'bomb') {
        const holder = state.players.find((other) => { var _a; return other.id === ((_a = state.bomb) === null || _a === void 0 ? void 0 : _a.holder); });
        const carrying = holder === p;
        const rival = carrying
            ? state.players.filter((other) => other !== p && other.st !== sim_js_1.PSTATE.OUT)
                .sort((a, b) => (0, dmath_js_1.dist2)(a.x, a.z, p.x, p.z) - (0, dmath_js_1.dist2)(b.x, b.z, p.x, p.z))[0]
            : holder;
        if (rival) {
            const distance = Math.hypot(rival.x - p.x, rival.z - p.z);
            const dir = carrying ? 1 : -1;
            if (carrying || distance < 4.1 + per.skill) {
                const norm = Math.max(1, distance);
                const steer = carrying ? 0 : Math.max(0, Math.hypot(p.x, p.z) / ar.r - 0.52) * 0.55;
                out.mx = (0, dmath_js_1.clamp)(dir * (rival.x - p.x) / norm - p.x * steer, -1, 1);
                out.mz = (0, dmath_js_1.clamp)(dir * (rival.z - p.z) / norm - p.z * steer, -1, 1);
                if (carrying && distance > 2 && distance < 4.6)
                    out.dash = true;
                if (!carrying && distance < 1.9)
                    out.shove = true;
            }
        }
    }
    if (out.jump) {
        for (const ob of course.obstacles) {
            if (ob.kind !== 'spinner' || ob.h <= 1.5)
                continue;
            const w = (0, course_js_1.spinnerOmega)(ob, tick);
            for (let k = 0; k < ob.arms; k++) {
                const a = ob.phase + w * tick + (k * dmath_js_1.TAU) / ob.arms;
                let hd = Math.abs(((ang - a) % dmath_js_1.TAU + dmath_js_1.TAU) % dmath_js_1.TAU);
                if (hd > dmath_js_1.TAU / 2)
                    hd = dmath_js_1.TAU - hd;
                if (hd < 0.45) {
                    out.jump = false;
                    break;
                }
            }
        }
    }
}
},
"js/rules/course.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.CHECKPOINT_SPACING = exports.KILL_Y = exports.TRACK_W = void 0;
exports.seg = seg;
exports.buildCourse = buildCourse;
exports.moverTransform = moverTransform;
exports.spinnerOmega = spinnerOmega;
exports.arenaSafeRadius = arenaSafeRadius;
exports.lavaWarning = lavaWarning;
exports.projectileTransform = projectileTransform;
exports.groundAt = groundAt;
exports.zoneAt = zoneAt;
exports.hazardHit = hazardHit;
exports.spawnAt = spawnAt;
const dmath_js_1 = require("js/rules/dmath.js");
const rng_js_1 = require("js/rules/rng.js");
exports.TRACK_W = 12;
exports.KILL_Y = -7;
exports.CHECKPOINT_SPACING = 42;
let courseCounter = 0;
function seg(t, len, params = {}) { return { t, len, ...params }; }
function buildCourse(def) {
    var _a;
    const W = def.width || exports.TRACK_W;
    const course = {
        id: def.id, version: def.version || 1, seed: def.seed >>> 0,
        kind: def.kind || 'race', themeId: def.theme || 'cumulus',
        width: W, par: def.par || 60 * 60, timeLimit: def.timeLimit || 90 * 60,
        mechanics: def.mechanics ? def.mechanics.slice() : [],
        platforms: [], movers: [], obstacles: [], zones: [], checkpoints: [],
        finishZ: 0, length: 0, spawn: { x: 0, y: 0, z: 2 },
        arena: null, buildCounter: ++courseCounter,
        partnerGate: def.partnerGate ? { ...def.partnerGate } : null,
    };
    if (course.kind === 'survival') {
        const r = (def.arena && def.arena.r) || 9;
        course.arena = { r, cx: 0, cz: 0, mode: (_a = def.arena) === null || _a === void 0 ? void 0 : _a.mode };
        course.platforms.push({ x0: -r, x1: r, z0: -r, z1: r, y: 0, disc: true, r });
        const arms = (def.arena && def.arena.arms) || 1;
        if (course.arena.mode !== 'bomb' && course.arena.mode !== 'projectile')
            course.obstacles.push({
                kind: 'spinner', cx: 0, cz: 0, h: 0.55, L: r - 0.4, barR: 0.42,
                omega: (def.arena && def.arena.omega) || 0.016, phase: 0, arms,
                accel: (def.arena && def.arena.accel) || 0.0000022, omegaMax: 0.05,
            });
        if (course.arena.mode === 'projectile') {
            for (let i = 0; i < 7; i++) {
                course.obstacles.push({
                    kind: i >= 5 ? 'beam' : 'projectile',
                    axis: i % 2 ? 'x' : 'z', from: i % 3 === 0 ? -1 : 1, edge: r + 0.8,
                    lane: i >= 5 ? 0 : (i - 2) * 2.4, phase: i * 31, period: 190 - i * 5,
                    r: i >= 5 ? 0.53 : 0.59, h: i >= 5 ? 0.34 : 0.8,
                });
            }
        }
        if (def.arena && def.arena.second) {
            course.obstacles.push({
                kind: 'spinner', cx: 0, cz: 0, h: 2.2, hitH: 1.1, L: r - 0.4, barR: 0.34,
                omega: -0.011, phase: 1.9, arms: 1, accel: 0.0000016, omegaMax: -0.04,
            });
        }
        course.length = 0;
        course.finishZ = 0;
        course.checkpoints = [];
        return course;
    }
    const rng = new rng_js_1.Rng(course.seed, 'rules-course');
    let z = 0;
    const half = W / 2;
    const startPlat = { x0: -half, x1: half, z0: -6, z1: 0, y: 0 };
    course.platforms.push(startPlat);
    let sinceCp = 0;
    for (const s of def.segments) {
        const z0 = z, z1 = z + s.len;
        const w = s.w || W, sh = w / 2;
        const autoCp = sinceCp >= exports.CHECKPOINT_SPACING;
        if (s.checkpoint || autoCp) {
            course.checkpoints.push({ z: z0, x: 0 });
            sinceCp = 0;
        }
        sinceCp += s.len;
        switch (s.t) {
            case 'run':
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0 });
                break;
            case 'narrow':
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0, narrow: true });
                break;
            case 'bridge':
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0, bridge: true });
                break;
            case 'gap': {
                const g = s.gap || 3.4, at = s.at != null ? s.at : (s.len - g) / 2;
                course.platforms.push({ x0: -sh, x1: sh, z0, z1: z0 + at, y: 0 });
                course.platforms.push({ x0: -sh, x1: sh, z0: z0 + at + g, z1, y: 0 });
                break;
            }
            case 'gaps': {
                let cz = z0;
                for (const [at, gw] of s.gaps) {
                    course.platforms.push({ x0: -sh, x1: sh, z0: cz, z1: z0 + at, y: 0 });
                    cz = z0 + at + gw;
                }
                course.platforms.push({ x0: -sh, x1: sh, z0: cz, z1, y: 0 });
                break;
            }
            case 'spinner': {
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0 });
                const n = s.count || 1;
                for (let i = 0; i < n; i++) {
                    const oz = z0 + (s.len * (i + 1)) / (n + 1) + (s.dx || 0);
                    course.obstacles.push({
                        kind: 'spinner', cx: s.cx || 0, cz: oz, h: s.h || 0.62,
                        L: s.L || (sh + 0.6), barR: 0.42,
                        omega: (s.omega || 0.022) * (s.reverse && i % 2 ? -1 : 1) * rng.range(0.94, 1.06),
                        phase: rng.range(0, dmath_js_1.TAU), arms: s.arms || 1, omegaMax: 0, accel: 0,
                    });
                }
                break;
            }
            case 'pendulum': {
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0 });
                const n = s.count || 1;
                for (let i = 0; i < n; i++) {
                    const oz = z0 + (s.len * (i + 1)) / (n + 1);
                    course.obstacles.push({
                        kind: 'pendulum', px: s.px || 0, pz: oz, py: s.py || 7.2,
                        L: s.L || 5.6, A: s.A || 1.05, omega: (s.omega || 0.030) * rng.range(0.92, 1.08),
                        phase: rng.range(0, dmath_js_1.TAU), bobR: s.bobR || 1.05, plane: s.plane || 'x',
                    });
                }
                break;
            }
            case 'pistons': {
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0 });
                const n = s.count || 2;
                for (let i = 0; i < n; i++) {
                    const oz = z0 + (s.len * (i + 1)) / (n + 1);
                    course.obstacles.push({
                        kind: 'piston', z0: oz - 1.1, z1: oz + 1.1, h: s.h || 2.4,
                        A: s.A || (sh - 0.9), omega: (s.omega || 0.035) * rng.range(0.9, 1.1),
                        phase: rng.range(0, dmath_js_1.TAU) + (i * PI_HALF_OFFSET(s)), baseX: 0,
                    });
                }
                break;
            }
            case 'bumpers': {
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0 });
                const n = s.count || 4;
                for (let i = 0; i < n; i++) {
                    const oz = z0 + (s.len * (i + 1)) / (n + 1) + rng.range(-1.5, 1.5);
                    const ox = rng.range(-(sh - 1.4), sh - 1.4);
                    course.obstacles.push({ kind: 'bumper', x: ox, z: oz, r: s.r || 0.9, h: s.h || 1.7, power: s.power || 8.5 });
                }
                break;
            }
            case 'conveyor':
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0, belt: true });
                course.zones.push({ kind: 'conveyor', x0: -sh, x1: sh, z0, z1, vx: s.vx || 0, vz: s.vz || 0 });
                break;
            case 'fan':
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0 });
                course.zones.push({ kind: 'wind', x0: -sh, x1: sh, z0, z1, vx: s.vx || 0, vz: s.vz || 0 });
                break;
            case 'bounce': {
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0 });
                const n = s.count || 1;
                for (let i = 0; i < n; i++) {
                    const oz = z0 + (s.len * (i + 1)) / (n + 1);
                    course.zones.push({ kind: 'bounce', x: s.x != null ? s.x : rng.range(-(sh - 2), sh - 2), z: oz, r: s.r || 1.5, power: s.power || 13 });
                }
                break;
            }
            case 'mover': {
                const pw = s.pw || 3.4, pd = s.pd || 3.2;
                course.movers.push({
                    kind: 'mover', cx: 0, cz: z0 + s.len / 2, w: pw, d: pd, y: 0,
                    axis: s.axis || 'x', A: s.A != null ? s.A : (sh - pw / 2),
                    omega: s.omega || 0.028, phase: s.phase || 0,
                });
                break;
            }
            case 'weave': {
                course.platforms.push({ x0: -sh, x1: sh, z0, z1, y: 0 });
                const n = s.count || 2;
                for (let i = 0; i < n; i++) {
                    const oz = z0 + (s.len * (i + 1)) / (n + 1);
                    course.obstacles.push({
                        kind: 'weave', wz: oz, h: s.h || 3.2, gapW: s.gapW || 3.4,
                        A: s.A != null ? s.A : (sh - (s.gapW || 3.4) / 2),
                        omega: (s.omega || 0.030) * rng.range(0.9, 1.1),
                        phase: rng.range(0, dmath_js_1.TAU) + i * 1.7,
                    });
                }
                break;
            }
            default:
                throw new Error('unknown segment type: ' + s.t);
        }
        z = z1;
    }
    course.checkpoints.push({ z: z, x: 0 });
    const fz = z + 6;
    course.platforms.push({ x0: -half, x1: half, z0: z, z1: fz + 4, y: 0, finish: true });
    course.finishZ = fz;
    course.length = fz;
    return course;
}
function PI_HALF_OFFSET(s) { return s.stagger ? 1.5707963 : 0; }
function moverTransform(m, tick) {
    const off = m.A * (0, dmath_js_1.dsin)(m.omega * tick + m.phase);
    const vel = m.A * m.omega * (0, dmath_js_1.dcos)(m.omega * tick + m.phase);
    const x = m.axis === 'x' ? m.cx + off : m.cx;
    const z = m.axis === 'z' ? m.cz + off : m.cz;
    return {
        x, z,
        vx: m.axis === 'x' ? vel : 0,
        vz: m.axis === 'z' ? vel : 0,
        x0: x - m.w / 2, x1: x + m.w / 2, z0: z - m.d / 2, z1: z + m.d / 2, y: m.y,
    };
}
function spinnerOmega(ob, tick) {
    if (!ob.accel)
        return ob.omega;
    const w = ob.omega + ob.accel * tick;
    if (ob.omegaMax > 0)
        return Math.min(w, ob.omegaMax);
    return Math.max(w, ob.omegaMax);
}
function arenaSafeRadius(arena, tick) {
    if (arena.mode !== 'lava')
        return arena.r;
    const drops = Math.max(0, Math.min(6, Math.floor((tick - 300) / 300)));
    return arena.r * (1 - drops * 0.105);
}
function lavaWarning(tick) {
    const next = Math.floor(tick / 300 + 1) * 300;
    return next >= 600 && next <= 2100 && next - tick <= 100 ? next - tick : 0;
}
function projectileTransform(ob, tick) {
    const age = ((tick - ob.phase) % ob.period + ob.period) % ob.period;
    const visible = age < 112;
    const warning = age < 26;
    const travel = ob.from * ob.edge * (1 - 2 * (0, dmath_js_1.clamp)((age - 26) / 85, 0, 1));
    return ob.axis === 'x'
        ? { x: travel, z: ob.lane, visible, warning }
        : { x: ob.lane, z: travel, visible, warning };
}
function groundAt(course, x, z, tick) {
    let best = null;
    for (const p of course.platforms) {
        if (p.disc) {
            const radius = arenaSafeRadius(course.arena, tick);
            if ((0, dmath_js_1.dist2)(x, z, course.arena.cx, course.arena.cz) > radius * radius)
                continue;
        }
        else if (x < p.x0 || x > p.x1 || z < p.z0 || z > p.z1)
            continue;
        if (!best || p.y > best.y)
            best = { y: p.y, mover: null, belt: !!p.belt, finish: !!p.finish };
    }
    for (const m of course.movers) {
        const t = moverTransform(m, tick);
        if (x >= t.x0 && x <= t.x1 && z >= t.z0 && z <= t.z1) {
            if (!best || t.y > best.y)
                best = { y: t.y, mover: t, belt: false, finish: false };
        }
    }
    return best;
}
function zoneAt(course, kind, x, z) {
    for (const zn of course.zones) {
        if (zn.kind !== kind)
            continue;
        if (zn.kind === 'bounce') {
            if ((0, dmath_js_1.dist2)(x, z, zn.x, zn.z) <= zn.r * zn.r)
                return zn;
        }
        else if (x >= zn.x0 && x <= zn.x1 && z >= zn.z0 && z <= zn.z1)
            return zn;
    }
    return null;
}
function hazardHit(course, ob, tick, px, py, pz, pr) {
    switch (ob.kind) {
        case 'projectile':
        case 'beam': {
            const point = projectileTransform(ob, tick);
            if (!point.visible || point.warning || Math.abs(py - ob.h) > (ob.kind === 'beam' ? 0.75 : 0.95))
                return null;
            const x = px - point.x, z = pz - point.z, hitR = pr + ob.r;
            const hit = ob.kind === 'beam'
                ? Math.abs(ob.axis === 'x' ? x : z) < hitR
                : x * x + z * z < hitR * hitR;
            if (!hit)
                return null;
            return { ix: ob.axis === 'x' ? -ob.from * 10 : x * 2.5, iy: 3.3, iz: ob.axis === 'z' ? -ob.from * 10 : z * 2.5, stun: 0.33 };
        }
        case 'spinner': {
            const w = spinnerOmega(ob, tick);
            const th = ob.phase + w * tick;
            for (let k = 0; k < ob.arms; k++) {
                const a = th + (k * dmath_js_1.TAU) / ob.arms;
                const bx = ob.cx + (0, dmath_js_1.dcos)(a) * ob.L, bz = ob.cz + (0, dmath_js_1.dsin)(a) * ob.L;
                const q = (0, dmath_js_1.pointSegXZ)(px, pz, ob.cx, ob.cz, bx, bz);
                if (q.d < pr + ob.barR && Math.abs(py - ob.h) < (ob.hitH || 1.25)) {
                    const dir = w >= 0 ? 1 : -1;
                    const speed = Math.abs(w) * Math.max(1.6, q.t * ob.L);
                    let ix = -(0, dmath_js_1.dsin)(a) * speed * dir * 2.4;
                    let iz = (0, dmath_js_1.dcos)(a) * speed * dir * 2.4;
                    const away = q.d > 1e-4 ? (pr + ob.barR - q.d) : 0.3;
                    ix += ((px - q.cx) / Math.max(q.d, 1e-4)) * away * 3;
                    iz += ((pz - q.cz) / Math.max(q.d, 1e-4)) * away * 3;
                    return { ix: (0, dmath_js_1.clamp)(ix, -11, 11), iy: 6.2, iz: (0, dmath_js_1.clamp)(iz, -11, 11), stun: 0.6 };
                }
            }
            return null;
        }
        case 'pendulum': {
            const th = ob.A * (0, dmath_js_1.dsin)(ob.omega * tick + ob.phase);
            const thv = ob.A * ob.omega * (0, dmath_js_1.dcos)(ob.omega * tick + ob.phase);
            let bx = ob.px, bz = ob.pz, bvx = 0, bvz = 0;
            const by = ob.py - ob.L * (0, dmath_js_1.dcos)(th);
            if (ob.plane === 'x') {
                bx += ob.L * (0, dmath_js_1.dsin)(th);
                bvx = ob.L * (0, dmath_js_1.dcos)(th) * thv;
            }
            else {
                bz += ob.L * (0, dmath_js_1.dsin)(th);
                bvz = ob.L * (0, dmath_js_1.dcos)(th) * thv;
            }
            const dx = px - bx, dy = (py + 0.4) - by, dz = pz - bz;
            const d2 = dx * dx + dy * dy + dz * dz, rr = ob.bobR + pr;
            if (d2 < rr * rr) {
                const d = Math.max(Math.sqrt(d2), 1e-4);
                const k = 7.5 / d;
                return {
                    ix: (0, dmath_js_1.clamp)(dx * k + bvx * 30, -12, 12),
                    iy: 6.8,
                    iz: (0, dmath_js_1.clamp)(dz * k + bvz * 30, -12, 12),
                    stun: 0.7,
                };
            }
            return null;
        }
        case 'piston': {
            const bx = ob.baseX + ob.A * (0, dmath_js_1.dsin)(ob.omega * tick + ob.phase);
            const bvx = ob.A * ob.omega * (0, dmath_js_1.dcos)(ob.omega * tick + ob.phase);
            if (pz < ob.z0 - pr || pz > ob.z1 + pr)
                return null;
            if (Math.abs(px - bx) > pr + 1.0)
                return null;
            if (py > ob.h)
                return null;
            const pushDir = px >= bx ? 1 : -1;
            return {
                ix: (0, dmath_js_1.clamp)(pushDir * (4.5 + Math.abs(bvx) * 26), -8.5, 8.5),
                iy: 3.6, iz: 0, stun: 0.35,
            };
        }
        case 'bumper': {
            const d2v = (0, dmath_js_1.dist2)(px, pz, ob.x, ob.z);
            const rr = ob.r + pr;
            if (d2v < rr * rr && py < ob.h) {
                const d = Math.max(Math.sqrt(d2v), 1e-4);
                return {
                    ix: ((px - ob.x) / d) * ob.power, iy: 4.2,
                    iz: ((pz - ob.z) / d) * ob.power, stun: 0.18,
                };
            }
            return null;
        }
        case 'weave': {
            const gx = ob.A * (0, dmath_js_1.dsin)(ob.omega * tick + ob.phase);
            if (Math.abs(pz - ob.wz) > 0.55 + pr)
                return null;
            if (py > ob.h)
                return null;
            if (Math.abs(px - gx) < ob.gapW / 2 - pr * 0.4)
                return null;
            const dir = pz > ob.wz ? 1 : -1;
            return { ix: 0, iy: 2.5, iz: dir * 6.5, stun: 0.3 };
        }
        default:
            return null;
    }
}
function spawnAt(course, cpIndex) {
    if (cpIndex <= 0)
        return { x: course.spawn.x, y: course.spawn.y, z: course.spawn.z };
    const cp = course.checkpoints[Math.min(cpIndex - 1, course.checkpoints.length - 1)];
    return { x: cp.x, y: 0, z: cp.z + 1.5 };
}
},
"js/rules/dmath.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TAU = exports.PI = void 0;
exports.clamp = clamp;
exports.clamp01 = clamp01;
exports.lerp = lerp;
exports.sign = sign;
exports.approach = approach;
exports.dsin = dsin;
exports.dcos = dcos;
exports.dist2 = dist2;
exports.len2 = len2;
exports.pointSegXZ = pointSegXZ;
exports.PI = Math.PI;
exports.TAU = Math.PI * 2;
function clamp(v, a, b) { return v < a ? a : (v > b ? b : v); }
function clamp01(v) { return v < 0 ? 0 : (v > 1 ? 1 : v); }
function lerp(a, b, t) { return a + (b - a) * t; }
function sign(v) { return v < 0 ? -1 : 1; }
function approach(v, target, delta) {
    if (v < target)
        return Math.min(v + delta, target);
    if (v > target)
        return Math.max(v - delta, target);
    return v;
}
function dsin(x) {
    x = x - exports.TAU * Math.round(x / exports.TAU);
    if (x > exports.PI / 2)
        x = exports.PI - x;
    else if (x < -exports.PI / 2)
        x = -exports.PI - x;
    const x2 = x * x;
    let term = x, sum = x;
    term *= x2;
    sum -= term / 6;
    term *= x2;
    sum += term / 120;
    term *= x2;
    sum -= term / 5040;
    term *= x2;
    sum += term / 362880;
    term *= x2;
    sum -= term / 39916800;
    term *= x2;
    sum += term / 6227020800;
    return sum;
}
function dcos(x) { return dsin(x + exports.PI / 2); }
function dist2(ax, az, bx, bz) {
    const dx = ax - bx, dz = az - bz;
    return dx * dx + dz * dz;
}
function len2(x, z) { return Math.sqrt(x * x + z * z); }
function pointSegXZ(px, pz, ax, az, bx, bz) {
    const abx = bx - ax, abz = bz - az;
    const l2 = abx * abx + abz * abz;
    let t = 0;
    if (l2 > 1e-9)
        t = clamp(((px - ax) * abx + (pz - az) * abz) / l2, 0, 1);
    const cx = ax + abx * t, cz = az + abz * t;
    return { d: len2(px - cx, pz - cz), t, cx, cz };
}
},
"js/rules/rng.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Rng = void 0;
exports.mulberry32 = mulberry32;
exports.hashString = hashString;
exports.canonicalize = canonicalize;
exports.hashState = hashState;
exports.sessionId = sessionId;
function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
        a |= 0;
        a = (a + 0x6D2B79F5) | 0;
        let t = Math.imul(a ^ (a >>> 15), 1 | a);
        t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
        return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
}
class Rng {
    constructor(seed, stream = 'rules') {
        const salt = hashString(stream);
        this.next = mulberry32((seed ^ salt) >>> 0);
    }
    float() { return this.next(); }
    range(a, b) { return a + (b - a) * this.next(); }
    int(a, b) { return a + Math.floor(this.next() * (b - a + 1)); }
    pick(arr) { return arr[Math.floor(this.next() * arr.length)]; }
    chance(p) { return this.next() < p; }
    sign() { return this.next() < 0.5 ? -1 : 1; }
    fork(salt) { return new Rng((hashString(String(salt)) ^ Math.floor(this.next() * 0xffffffff)) >>> 0, 'fork'); }
}
exports.Rng = Rng;
function hashString(str) {
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
        h ^= str.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
    }
    return h >>> 0;
}
function canonicalize(v) {
    if (v === null || typeof v === 'boolean' || typeof v === 'string')
        return v;
    if (typeof v === 'number') {
        if (!Number.isFinite(v))
            return 'NUM:' + String(v);
        return Math.round(v * 1e6) / 1e6;
    }
    if (Array.isArray(v))
        return v.map(canonicalize);
    if (typeof v === 'object') {
        const out = {};
        for (const k of Object.keys(v).sort())
            out[k] = canonicalize(v[k]);
        return out;
    }
    return String(v);
}
function hashState(obj) {
    return hashString(JSON.stringify(canonicalize(obj))).toString(16).padStart(8, '0');
}
function sessionId(rng) {
    const chars = 'abcdefghijklmnopqrstuvwxyz0123456789';
    let s = '';
    for (let i = 0; i < 8; i++)
        s += chars[Math.floor(rng.next() * chars.length)];
    return s;
}
},
"js/rules/scoring.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.placePoints = placePoints;
exports.roundResults = roundResults;
exports.formatTicks = formatTicks;
const sim_js_1 = require("js/rules/sim.js");
function placePoints(place) {
    if (place <= 1)
        return 1000;
    const table = [1000, 820, 680, 570, 490, 430, 380, 340, 310];
    return place <= table.length ? table[place - 1] : Math.max(150, 310 - (place - 9) * 20);
}
function roundResults(state) {
    const ranked = (0, sim_js_1.rankPlayers)(state);
    const quota = state.quota;
    const results = {};
    const finishIdx = new Map(state.finishOrder.map((id, i) => [id, i]));
    ranked.forEach((p, i) => {
        const place = i + 1;
        const finished = p.st === sim_js_1.PSTATE.FINISH;
        let qualified = false;
        if (state.kind === 'race') {
            if (finished)
                qualified = (finishIdx.get(p.id) != null ? finishIdx.get(p.id) : 1e9) < quota;
            else
                qualified = !state.finishRequired && state.finishOrder.length + countUnfinishedAhead(ranked, p, state) < quota &&
                    state.terminal && state.terminal.reason === 'time';
        }
        else {
            qualified = place <= quota;
        }
        const cp = state.kind === 'race' ? p.cp * 50 : 0;
        const placement = placePoints(place);
        const qualify = qualified ? 250 : 0;
        const timeBonus = finished ? Math.max(0, Math.floor((state.par - p.finishTick) / 8)) : 0;
        const survival = state.kind === 'survival' ? Math.floor(p.aliveTicks / 6) : 0;
        const falls = -25 * p.falls;
        const total = cp + placement + qualify + timeBonus + survival + falls;
        results[p.id] = {
            playerId: p.id, place, qualified,
            finished, finishTick: p.finishTick, aliveTicks: p.aliveTicks,
            breakdown: { checkpoints: cp, placement, qualify, timeBonus, survival, falls },
            total,
            stats: { falls: p.falls, invalids: p.invalids, jumps: p.jumps, dives: p.dives, knocks: p.knocks },
        };
    });
    return { places: ranked.map(p => p.id), results, terminal: state.terminal };
}
function countUnfinishedAhead(ranked, p, state) {
    let n = 0;
    for (const q of ranked) {
        if (q.id === p.id)
            break;
        if (q.st !== sim_js_1.PSTATE.FINISH)
            n++;
    }
    return n;
}
function formatTicks(ticks) {
    const t = Math.max(0, ticks | 0);
    const m = Math.floor(t / 3600);
    const s = Math.floor((t % 3600) / 60);
    const cs = Math.floor(((t % 60) * 100) / 60);
    return (m > 0 ? m + ':' + String(s).padStart(2, '0') : String(s)) + '.' + String(cs).padStart(2, '0');
}
},
"js/rules/sim.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.PSTATE = exports.PHYS = exports.RULES_VERSION = exports.INPUT_BUFFER_TICKS = exports.MAX_PLAYERS = exports.TICK_RATE = exports.DT = void 0;
exports.createState = createState;
exports.legalActions = legalActions;
exports.makeCommand = makeCommand;
exports.applyCommand = applyCommand;
exports.step = step;
exports.rankPlayers = rankPlayers;
exports.comparePlayers = comparePlayers;
exports.serializeState = serializeState;
exports.hashGameState = hashGameState;
exports.deserializeState = deserializeState;
exports.migrateState = migrateState;
const dmath_js_1 = require("js/rules/dmath.js");
const rng_js_1 = require("js/rules/rng.js");
const course_js_1 = require("js/rules/course.js");
const bots_js_1 = require("js/rules/bots.js");
exports.DT = 1 / 60;
exports.TICK_RATE = 60;
exports.MAX_PLAYERS = 32;
exports.INPUT_BUFFER_TICKS = 45;
exports.RULES_VERSION = 1;
exports.PHYS = {
    runSpeed: 8.6,
    accelGround: 68,
    accelAir: 26,
    gravity: 30,
    terminal: 32,
    jumpV: 11.8,
    coyoteTicks: 7,
    jumpBufferTicks: 8,
    diveBoost: 5.6,
    diveUp: 3.4,
    diveCooldown: 46,
    dashSpeed: 17,
    dashTicks: 10,
    dashCooldown: 90,
    shoveCooldown: 66,
    recoverTicks: 22,
    respawnTicks: 66,
    invulnTicks: 50,
    playerR: 0.55,
    playerH: 1.6,
};
exports.PSTATE = {
    RUN: 'run', AIR: 'air', DIVE: 'dive', STUN: 'stun', RECOVER: 'recover',
    RESPAWN: 'respawn', FINISH: 'finish', OUT: 'out',
};
function createState(courseDef, roster, opts = {}) {
    var _a;
    if (roster.length > exports.MAX_PLAYERS) {
        throw new Error('roster size out of range: ' + roster.length);
    }
    const course = (0, course_js_1.buildCourse)(courseDef);
    const seed = (opts.seedOverride != null ? opts.seedOverride : courseDef.seed) >>> 0;
    const rng = new rng_js_1.Rng(seed, 'rules');
    const botSkill = opts.botSkill != null ? opts.botSkill : 0.6;
    const players = roster.map((r, i) => {
        const persona = r.isBot ? {
            skill: (0, dmath_js_1.clamp)(botSkill * rng.range(0.75, 1.3), 0.2, 1),
            aggr: botSkill >= 0.9 ? rng.range(0.6, 1) : rng.range(0.35, 1),
            lane: rng.range(-0.75, 0.75),
            wob: rng.range(0, dmath_js_1.TAU),
            orbit: rng.sign(),
        } : null;
        let sx, sz;
        if (course.kind === 'survival') {
            const ang = (i / Math.max(1, roster.length)) * dmath_js_1.TAU;
            const rr = course.arena.r * 0.62;
            sx = course.arena.cx + Math.cos(ang) * rr;
            sz = course.arena.cz + Math.sin(ang) * rr;
        }
        else {
            const laneCount = Math.min(roster.length, 8);
            const lane = (i % laneCount) - (laneCount - 1) / 2;
            const row = Math.floor(i / laneCount);
            const sp = (0, course_js_1.spawnAt)(course, 0);
            sx = sp.x + lane * 1.4;
            sz = sp.z - row * 1.6 - 1;
        }
        return {
            id: r.id, name: r.name, color: r.color | 0, isBot: !!r.isBot, persona,
            sid: r.sid || (0, rng_js_1.sessionId)(rng),
            x: sx, y: 0, z: sz,
            vx: 0, vy: 0, vz: 0, px: 0, py: 0, pz: 0,
            st: exports.PSTATE.RUN, grounded: true, coyote: 0,
            jumpBuf: 0, diveCd: 0, diveReq: false, dashCd: 0, dashT: 0,
            dashReq: false, shoveCd: 0, shoveReq: false, facing: { x: 0, z: 1 },
            stunT: 0, recoverT: 0,
            respawnT: 0, invulnT: 0, cp: 0,
            falls: 0, invalids: 0, jumps: 0, dives: 0, knocks: 0,
            finishTick: -1, progress: 0, aliveTicks: 0,
            qualified: false, eliminated: false,
            input: { mx: 0, mz: 0 },
            pending: {},
        };
    });
    return {
        version: exports.RULES_VERSION,
        courseRef: { id: courseDef.id, version: courseDef.version || 1, seed: courseDef.seed >>> 0 },
        course,
        kind: course.kind,
        quota: Math.max(1, Math.min(opts.quota != null ? opts.quota : 1, roster.length)),
        noDive: !!opts.noDive,
        finishRequired: courseDef.soloTrial === true || courseDef.type === 'workshop',
        timeLimit: opts.timeLimit != null ? opts.timeLimit : course.timeLimit,
        par: course.par,
        tick: 0,
        phase: 'active',
        terminal: null,
        finishOrder: [],
        players,
        bomb: ((_a = course.arena) === null || _a === void 0 ? void 0 : _a.mode) === 'bomb' && players.length > 0
            ? { holder: players[seed % players.length].id, endsAt: 420, passAfter: 45 } : null,
        gate: course.partnerGate ? { open: false, hold: 0, plates: [false, false] } : null,
        events: [],
        seenCmds: [],
        invalidLog: [],
        stats: { commands: 0, dropped: 0 },
    };
}
function legalActions(state, playerId) {
    const p = state.players.find(pl => pl.id === playerId);
    if (!p)
        return { exists: false, canInput: false };
    const active = state.phase === 'active' && !p.eliminated &&
        p.st !== exports.PSTATE.FINISH && p.st !== exports.PSTATE.OUT && p.st !== exports.PSTATE.RESPAWN;
    const stunned = p.stunT > 0 || p.st === exports.PSTATE.STUN;
    const jumpOk = active && !stunned && (p.grounded || p.coyote > 0);
    const diveOk = active && !stunned && !state.noDive && p.diveCd <= 0 && p.st !== exports.PSTATE.DIVE && p.dashT <= 0;
    const action = (cooldown, restricted) => ({
        ok: active && !stunned && cooldown <= 0 && !restricted,
        reason: !active ? 'inactive' : stunned ? 'stunned' : cooldown > 0 || restricted ? 'cooldown' : null,
    });
    return {
        exists: true,
        canInput: active,
        state: p.st,
        stunned,
        move: { ok: active && !stunned, reason: !active ? 'inactive' : (stunned ? 'stunned' : null) },
        jump: { ok: jumpOk, reason: !active ? 'inactive' : (stunned ? 'stunned' : (p.grounded || p.coyote > 0 ? null : 'airborne')) },
        dive: { ...action(p.diveCd, p.st === exports.PSTATE.DIVE || p.dashT > 0), ok: diveOk, ...(state.noDive ? { reason: 'disabled by challenge' } : {}) },
        dash: action(p.dashCd, p.st === exports.PSTATE.DIVE || p.st === exports.PSTATE.RECOVER),
        shove: action(p.shoveCd, false),
        finished: p.st === exports.PSTATE.FINISH,
        eliminated: p.eliminated || p.st === exports.PSTATE.OUT,
    };
}
let cmdSeq = 0;
function makeCommand(playerId, tick, input, playerKey = 'local') {
    cmdSeq += 1;
    return {
        id: playerKey + '-' + cmdSeq.toString(36) + '-' + tick.toString(36),
        playerId, tick,
        mx: (0, dmath_js_1.clamp)(Math.round((input.mx || 0) * 127), -127, 127),
        mz: (0, dmath_js_1.clamp)(Math.round((input.mz || 0) * 127), -127, 127),
        jump: !!input.jump, dive: !!input.dive, dash: !!input.dash, shove: !!input.shove,
    };
}
function applyCommand(state, cmd) {
    const fail = (reason) => {
        state.invalidLog.push({ tick: state.tick, playerId: cmd && cmd.playerId, reason });
        if (state.invalidLog.length > 120)
            state.invalidLog.shift();
        const p = state.players.find(pl => pl.id === (cmd && cmd.playerId));
        if (p)
            p.invalids += 1;
        return { ok: false, reason };
    };
    if (!cmd || typeof cmd !== 'object')
        return fail('malformed');
    if (typeof cmd.id !== 'string' || !cmd.id)
        return fail('malformed-id');
    if (state.seenCmds.includes(cmd.id))
        return { ok: true, dedup: true };
    if (state.phase !== 'active')
        return fail('round-over');
    const p = state.players.find(pl => pl.id === cmd.playerId);
    if (!p)
        return fail('no-player');
    if (p.eliminated || p.st === exports.PSTATE.OUT || p.st === exports.PSTATE.FINISH)
        return fail('player-inactive');
    if (!Number.isInteger(cmd.tick))
        return fail('bad-tick');
    if (cmd.tick <= state.tick) {
        state.stats.dropped++;
        return { ok: false, reason: 'stale-tick' };
    }
    if (cmd.tick > state.tick + exports.INPUT_BUFFER_TICKS)
        return { ok: false, reason: 'future-tick' };
    if (!Number.isInteger(cmd.mx) || !Number.isInteger(cmd.mz) ||
        Math.abs(cmd.mx) > 127 || Math.abs(cmd.mz) > 127)
        return fail('bad-move');
    state.seenCmds.push(cmd.id);
    if (state.seenCmds.length > 600)
        state.seenCmds.splice(0, 200);
    p.pending[cmd.tick] = { mx: cmd.mx / 127, mz: cmd.mz / 127, jump: !!cmd.jump, dive: !!cmd.dive, dash: !!cmd.dash, shove: !!cmd.shove };
    state.stats.commands++;
    return { ok: true };
}
function step(state) {
    if (state.phase !== 'active')
        return state;
    const course = state.course;
    state.tick += 1;
    const tick = state.tick;
    state.events.length = 0;
    for (const p of state.players) {
        p.px = p.x;
        p.py = p.y;
        p.pz = p.z;
        if (p.eliminated || p.st === exports.PSTATE.OUT || p.st === exports.PSTATE.FINISH)
            continue;
        if (p.isBot) {
            const b = (0, bots_js_1.botThink)(state, p);
            p.input.mx = b.mx;
            p.input.mz = b.mz;
            if (b.jump)
                p.jumpBuf = exports.PHYS.jumpBufferTicks;
            if (b.dive)
                p.diveReq = true;
            if (b.dash)
                p.dashReq = true;
            if (b.shove)
                p.shoveReq = true;
        }
        else {
            const cmd = p.pending[tick];
            if (cmd) {
                delete p.pending[tick];
                p.input.mx = cmd.mx;
                p.input.mz = cmd.mz;
                if (cmd.jump)
                    p.jumpBuf = exports.PHYS.jumpBufferTicks;
                if (cmd.dive)
                    p.diveReq = true;
                if (cmd.dash)
                    p.dashReq = true;
                if (cmd.shove)
                    p.shoveReq = true;
            }
            for (const k in p.pending)
                if ((k | 0) < tick)
                    delete p.pending[k];
        }
        stepPlayer(state, p, tick);
    }
    resolveShoves(state);
    if (state.bomb)
        advanceBomb(state);
    if (state.gate && !state.gate.open)
        advancePartnerGate(state);
    updateTerminal(state);
    return state;
}
function stepPlayer(state, p, tick) {
    var _a;
    const course = state.course;
    if (p.st === exports.PSTATE.RESPAWN) {
        p.respawnT -= 1;
        if (p.respawnT <= 0) {
            const sp = (0, course_js_1.spawnAt)(course, p.cp);
            p.x = sp.x;
            p.y = sp.y;
            p.z = sp.z;
            p.px = p.x;
            p.py = p.y;
            p.pz = p.z;
            p.vx = 0;
            p.vy = 0;
            p.vz = 0;
            p.st = exports.PSTATE.RUN;
            p.grounded = true;
            p.invulnT = exports.PHYS.invulnTicks;
            state.events.push({ t: 'respawn', p: p.id, x: p.x, y: p.y, z: p.z });
        }
        return;
    }
    if (p.invulnT > 0)
        p.invulnT -= 1;
    if (p.diveCd > 0)
        p.diveCd -= 1;
    if (p.dashCd > 0)
        p.dashCd -= 1;
    if (p.shoveCd > 0)
        p.shoveCd -= 1;
    if (p.jumpBuf > 0)
        p.jumpBuf -= 1;
    const stunned = p.stunT > 0;
    if (stunned) {
        p.stunT -= exports.DT;
        if (p.stunT <= 0 && p.st === exports.PSTATE.STUN)
            p.st = p.grounded ? exports.PSTATE.RUN : exports.PSTATE.AIR;
    }
    if (p.st === exports.PSTATE.RECOVER) {
        p.recoverT -= 1;
        if (p.recoverT <= 0)
            p.st = p.grounded ? exports.PSTATE.RUN : exports.PSTATE.AIR;
    }
    const ctl = stunned || p.dashT > 0 ? 0 : (p.st === exports.PSTATE.DIVE ? 0.25 : p.st === exports.PSTATE.RECOVER ? 0.3 : 1);
    const speed = exports.PHYS.runSpeed * (p.speedMul || 1);
    const tvx = (0, dmath_js_1.clamp)(p.input.mx, -1, 1) * speed;
    const tvz = (0, dmath_js_1.clamp)(p.input.mz, -1, 1) * speed;
    const acc = (p.grounded ? exports.PHYS.accelGround : exports.PHYS.accelAir) * exports.DT * ctl;
    p.vx = (0, dmath_js_1.approach)(p.vx, tvx, acc);
    p.vz = (0, dmath_js_1.approach)(p.vz, tvz, acc);
    const direction = Math.hypot(p.input.mx, p.input.mz);
    if (!stunned && p.dashT <= 0 && direction > 0.2) {
        p.facing.x = p.input.mx / direction;
        p.facing.z = p.input.mz / direction;
    }
    if (p.grounded)
        p.coyote = exports.PHYS.coyoteTicks;
    else if (p.coyote > 0)
        p.coyote -= 1;
    if (p.jumpBuf > 0 && p.coyote > 0 && !stunned) {
        p.vy = exports.PHYS.jumpV;
        p.grounded = false;
        p.coyote = 0;
        p.jumpBuf = 0;
        if (p.st !== exports.PSTATE.DIVE)
            p.st = exports.PSTATE.AIR;
        p.jumps += 1;
        state.events.push({ t: 'jump', p: p.id, x: p.x, y: p.y, z: p.z });
    }
    if (p.diveReq) {
        p.diveReq = false;
        if (p.diveCd <= 0 && !state.noDive && !stunned && p.st !== exports.PSTATE.DIVE && p.dashT <= 0) {
            let dx = p.input.mx, dz = p.input.mz;
            const m = Math.hypot(dx, dz);
            if (m < 0.2) {
                dx = 0;
                dz = 1;
            }
            else {
                dx /= m;
                dz /= m;
            }
            p.vx += dx * exports.PHYS.diveBoost;
            p.vz += dz * exports.PHYS.diveBoost;
            p.vy = Math.max(p.vy, exports.PHYS.diveUp);
            p.st = exports.PSTATE.DIVE;
            p.grounded = false;
            p.diveCd = exports.PHYS.diveCooldown;
            p.dives += 1;
            state.events.push({ t: 'dive', p: p.id, x: p.x, y: p.y, z: p.z });
        }
    }
    if (p.dashReq) {
        p.dashReq = false;
        if (p.dashCd <= 0 && !stunned && p.st !== exports.PSTATE.DIVE && p.st !== exports.PSTATE.RECOVER) {
            p.vx = p.facing.x * exports.PHYS.dashSpeed;
            p.vz = p.facing.z * exports.PHYS.dashSpeed;
            p.dashT = exports.PHYS.dashTicks;
            p.dashCd = exports.PHYS.dashCooldown;
            state.events.push({ t: 'dash', p: p.id, x: p.x, y: p.y, z: p.z });
        }
    }
    if (p.dashT > 0)
        p.dashT -= 1;
    p.vy = Math.max(p.vy - exports.PHYS.gravity * exports.DT, -exports.PHYS.terminal);
    p.x += p.vx * exports.DT;
    p.y += p.vy * exports.DT;
    p.z += p.vz * exports.DT;
    if (state.gate && !state.gate.open && p.pz <= course.partnerGate.doorZ && p.z >= course.partnerGate.doorZ - 0.6) {
        p.z = course.partnerGate.doorZ - 0.6;
        p.vz = Math.min(0, p.vz);
    }
    const g = (0, course_js_1.groundAt)(course, p.x, p.z, tick);
    const wasGrounded = p.grounded;
    p.grounded = false;
    if (g && p.vy <= 0.01 && p.y <= g.y + 0.35 && p.y >= g.y - 0.35) {
        p.y = g.y;
        if (!wasGrounded) {
            const impact = -p.vy;
            if (p.st === exports.PSTATE.DIVE) {
                p.st = exports.PSTATE.RECOVER;
                p.recoverT = exports.PHYS.recoverTicks;
            }
            else if (p.st === exports.PSTATE.AIR || p.st === exports.PSTATE.STUN)
                p.st = exports.PSTATE.RUN;
            state.events.push({ t: 'land', p: p.id, x: p.x, y: p.y, z: p.z, impact });
        }
        p.vy = 0;
        p.grounded = true;
        if (g.mover) {
            p.x += g.mover.vx;
            p.z += g.mover.vz;
        }
    }
    else if (wasGrounded && p.st === exports.PSTATE.RUN) {
        p.st = exports.PSTATE.AIR;
    }
    if (p.grounded) {
        const conv = (0, course_js_1.zoneAt)(course, 'conveyor', p.x, p.z);
        if (conv) {
            p.x += conv.vx * exports.DT;
            p.z += conv.vz * exports.DT;
        }
        const bounce = (0, course_js_1.zoneAt)(course, 'bounce', p.x, p.z);
        if (bounce && p.vy <= 0.01) {
            p.vy = bounce.power;
            p.grounded = false;
            p.st = exports.PSTATE.AIR;
            state.events.push({ t: 'bounce', p: p.id, x: p.x, y: p.y, z: p.z });
        }
    }
    const wind = (0, course_js_1.zoneAt)(course, 'wind', p.x, p.z);
    if (wind) {
        p.vx = (0, dmath_js_1.approach)(p.vx, p.vx + wind.vx, Math.abs(wind.vx) * 0.06 + 0.05);
        p.vz = (0, dmath_js_1.approach)(p.vz, p.vz + wind.vz, Math.abs(wind.vz) * 0.06 + 0.05);
    }
    p.vx = (0, dmath_js_1.clamp)(p.vx, -26, 26);
    p.vz = (0, dmath_js_1.clamp)(p.vz, -26, 26);
    if (p.invulnT <= 0 && p.st !== exports.PSTATE.RESPAWN) {
        for (const ob of course.obstacles) {
            const hit = (0, course_js_1.hazardHit)(course, ob, tick, p.x, p.y + 0.8, p.z, exports.PHYS.playerR);
            if (hit) {
                p.vx = hit.ix;
                p.vy = hit.iy;
                p.vz = hit.iz;
                p.stunT = hit.stun;
                p.st = exports.PSTATE.STUN;
                p.grounded = false;
                p.dashT = 0;
                p.invulnT = 42;
                p.knocks += 1;
                state.events.push({ t: 'knock', p: p.id, x: p.x, y: p.y, z: p.z, kind: ob.kind });
                break;
            }
        }
    }
    if (((_a = course.arena) === null || _a === void 0 ? void 0 : _a.mode) === 'lava' && p.y < -0.2 && Math.hypot(p.x - course.arena.cx, p.z - course.arena.cz) > (0, course_js_1.arenaSafeRadius)(course.arena, tick)) {
        p.falls += 1;
        eliminate(state, p, 'lava');
        return;
    }
    if (p.y < course_js_1.KILL_Y) {
        p.falls += 1;
        p.dashT = 0;
        state.events.push({ t: 'fall', p: p.id, x: p.x, y: p.y, z: p.z });
        if (state.kind === 'survival') {
            eliminate(state, p, 'fall');
        }
        else {
            p.st = exports.PSTATE.RESPAWN;
            p.respawnT = exports.PHYS.respawnTicks;
            p.vx = 0;
            p.vy = 0;
            p.vz = 0;
        }
        return;
    }
    if (state.kind === 'race') {
        while (p.cp < course.checkpoints.length && p.z >= course.checkpoints[p.cp].z) {
            if (p.pz < course.checkpoints[p.cp].z) {
                state.events.push({ t: 'checkpoint', p: p.id, cp: p.cp + 1, of: course.checkpoints.length });
            }
            p.cp += 1;
        }
        if (p.z >= course.finishZ && p.st !== exports.PSTATE.FINISH) {
            p.st = exports.PSTATE.FINISH;
            p.finishTick = tick;
            p.input.mx = 0;
            p.input.mz = 0;
            state.finishOrder.push(p.id);
            state.events.push({ t: 'finish', p: p.id, place: state.finishOrder.length });
        }
        p.progress = (0, dmath_js_1.clamp)(p.z, 0, course.finishZ);
    }
    else {
        p.aliveTicks += 1;
        p.progress = p.aliveTicks;
    }
}
function activeRacer(p) {
    return !p.eliminated && p.st !== exports.PSTATE.OUT && p.st !== exports.PSTATE.FINISH && p.st !== exports.PSTATE.RESPAWN;
}
function eliminate(state, p, kind) {
    p.st = exports.PSTATE.OUT;
    p.progress = p.aliveTicks;
    state.events.push({ t: 'out', p: p.id, x: p.x, y: p.y, z: p.z, kind });
}
function advanceBomb(state) {
    const bomb = state.bomb;
    let holder = state.players.find((p) => p.id === bomb.holder);
    if (holder && activeRacer(holder) && state.tick >= bomb.passAfter) {
        let gap = 1.27;
        let recipient = null;
        for (const p of state.players) {
            if (p === holder || !activeRacer(p) || Math.abs(p.y - holder.y) > 1.0)
                continue;
            const distance = Math.hypot(p.x - holder.x, p.z - holder.z);
            if (distance < gap) {
                gap = distance;
                recipient = p;
            }
        }
        if (recipient) {
            bomb.holder = recipient.id;
            bomb.passAfter = state.tick + 48;
            state.events.push({ t: 'bomb-pass', p: holder.id, target: recipient.id, x: recipient.x, y: recipient.y, z: recipient.z });
            holder = recipient;
        }
    }
    if (holder && activeRacer(holder) && state.tick < bomb.endsAt)
        return;
    if (holder && activeRacer(holder)) {
        state.events.push({ t: 'bomb-burst', p: holder.id, x: holder.x, y: holder.y, z: holder.z });
        eliminate(state, holder, 'bomb');
    }
    const start = Math.max(0, state.players.indexOf(holder));
    const next = state.players.slice(start + 1).concat(state.players.slice(0, start + 1)).find(activeRacer);
    if (!next) {
        state.bomb = null;
        return;
    }
    bomb.holder = next.id;
    bomb.endsAt = state.tick + 420;
    bomb.passAfter = state.tick + 45;
}
function advancePartnerGate(state) {
    const { gate, course } = state;
    const plate = course.partnerGate;
    const eligible = state.players.filter((p) => activeRacer(p) && p.grounded);
    gate.plates = [-plate.x, plate.x].map((x) => eligible.some((p) => Math.hypot(p.x - x, p.z - plate.plateZ) < plate.radius));
    gate.hold = gate.plates.every(Boolean) ? gate.hold + 1 : 0;
    if (gate.hold >= plate.holdTicks) {
        gate.open = true;
        state.events.push({ t: 'gate-open', x: 0, y: 1, z: plate.doorZ });
    }
}
function resolveShoves(state) {
    for (const p of state.players) {
        if (!p.shoveReq)
            continue;
        p.shoveReq = false;
        if (!activeRacer(p) || p.stunT > 0 || p.shoveCd > 0)
            continue;
        p.shoveCd = exports.PHYS.shoveCooldown;
        let target = null;
        let distance = 2.15;
        for (const other of state.players) {
            if (other === p || !activeRacer(other) || other.invulnT > 0 || Math.abs(other.y - p.y) > 1.2)
                continue;
            const x = other.x - p.x, z = other.z - p.z;
            const gap = Math.hypot(x, z);
            if (gap >= distance || x * p.facing.x + z * p.facing.z < gap * 0.53)
                continue;
            target = other;
            distance = gap;
        }
        state.events.push({ t: 'shove', p: p.id, target: target === null || target === void 0 ? void 0 : target.id, x: p.x, y: p.y, z: p.z });
        if (!target)
            continue;
        target.vx = p.facing.x * 12;
        target.vz = p.facing.z * 12;
        target.vy = 3.6;
        target.grounded = false;
        target.st = exports.PSTATE.STUN;
        target.stunT = 0.34;
        target.invulnT = 40;
        target.dashT = 0;
        target.knocks += 1;
        state.events.push({ t: 'knock', p: target.id, x: target.x, y: target.y, z: target.z, kind: 'shove' });
    }
}
function updateTerminal(state) {
    if (state.terminal) {
        state.phase = 'terminal';
        return;
    }
    const ps = state.players;
    if (state.kind === 'race') {
        const finished = ps.filter(p => p.st === exports.PSTATE.FINISH).length;
        if (finished >= state.quota) {
            state.terminal = { reason: 'quota', tick: state.tick };
        }
        else if (state.tick >= state.timeLimit) {
            state.terminal = { reason: 'time', tick: state.tick };
        }
        else if (finished === ps.length) {
            state.terminal = { reason: 'all-finished', tick: state.tick };
        }
        else if (ps.every(p => p.st === exports.PSTATE.FINISH || p.eliminated)) {
            state.terminal = { reason: 'all-finished', tick: state.tick };
        }
    }
    else {
        const alive = ps.filter(p => p.st !== exports.PSTATE.OUT && !p.eliminated);
        const survive = state.course.arena.mode ? state.quota : 1;
        if (ps.length > survive && alive.length <= survive) {
            state.terminal = { reason: 'last-standing', tick: state.tick };
        }
        else if (ps.length === 1 && alive.length === 0) {
            state.terminal = { reason: 'out', tick: state.tick };
        }
        else if (state.tick >= state.timeLimit) {
            state.terminal = { reason: 'time', tick: state.tick };
        }
    }
    if (state.terminal)
        state.phase = 'terminal';
}
function rankPlayers(state) {
    const arr = state.players.slice();
    arr.sort((a, b) => comparePlayers(state, a, b));
    return arr;
}
function comparePlayers(state, a, b) {
    var _a;
    if (state.kind === 'race') {
        const af = a.st === exports.PSTATE.FINISH, bf = b.st === exports.PSTATE.FINISH;
        if (af !== bf)
            return af ? -1 : 1;
        if (af && a.finishTick !== b.finishTick)
            return a.finishTick - b.finishTick;
        if (!af && a.progress !== b.progress)
            return b.progress - a.progress;
    }
    else {
        const ao = a.st === exports.PSTATE.OUT, bo = b.st === exports.PSTATE.OUT;
        if (ao !== bo)
            return ao ? 1 : -1;
        if (a.aliveTicks !== b.aliveTicks)
            return b.aliveTicks - a.aliveTicks;
        if (!ao && ((_a = state.terminal) === null || _a === void 0 ? void 0 : _a.reason) === 'time' && state.course.arena.mode) {
            const { cx, cz } = state.course.arena;
            const radial = (p) => Math.round(((p.x - cx) ** 2 + (p.z - cz) ** 2) * 100);
            const difference = radial(a) - radial(b);
            if (difference)
                return difference;
        }
    }
    if (a.invalids !== b.invalids)
        return a.invalids - b.invalids;
    if (a.falls !== b.falls)
        return a.falls - b.falls;
    if (a.sid < b.sid)
        return -1;
    if (a.sid > b.sid)
        return 1;
    return 0;
}
function serializeState(state) {
    return {
        version: state.version,
        courseRef: state.courseRef,
        kind: state.kind,
        quota: state.quota,
        noDive: state.noDive,
        bomb: state.bomb ? { ...state.bomb } : null,
        gate: state.gate ? { ...state.gate, plates: state.gate.plates.slice() } : null,
        timeLimit: state.timeLimit,
        par: state.par,
        tick: state.tick,
        phase: state.phase,
        terminal: state.terminal,
        finishOrder: state.finishOrder.slice(),
        players: state.players.map(p => ({
            id: p.id, name: p.name, color: p.color, isBot: p.isBot, persona: p.persona, sid: p.sid,
            x: p.x, y: p.y, z: p.z, vx: p.vx, vy: p.vy, vz: p.vz,
            st: p.st, grounded: p.grounded, coyote: p.coyote, jumpBuf: p.jumpBuf,
            diveCd: p.diveCd, stunT: p.stunT, recoverT: p.recoverT, respawnT: p.respawnT,
            dashCd: p.dashCd, dashT: p.dashT, shoveCd: p.shoveCd, facing: { ...p.facing },
            invulnT: p.invulnT, cp: p.cp, falls: p.falls, invalids: p.invalids,
            jumps: p.jumps, dives: p.dives, knocks: p.knocks,
            finishTick: p.finishTick, progress: p.progress, aliveTicks: p.aliveTicks,
            qualified: p.qualified, eliminated: p.eliminated,
            input: { mx: p.input.mx, mz: p.input.mz },
            pending: p.pending,
        })),
        seenCmds: state.seenCmds.slice(-200),
        stats: { ...state.stats },
    };
}
function hashGameState(state) {
    return (0, rng_js_1.hashState)({
        tick: state.tick, phase: state.phase, terminal: state.terminal,
        ...(state.bomb ? { bomb: state.bomb } : {}),
        ...(state.gate ? { gate: state.gate } : {}),
        players: state.players.map(p => ({
            id: p.id, x: p.x, y: p.y, z: p.z, vx: p.vx, vy: p.vy, vz: p.vz,
            st: p.st, g: p.grounded, cp: p.cp, falls: p.falls, inv: p.invalids,
            ft: p.finishTick, prog: p.progress, at: p.aliveTicks, el: p.eliminated,
            ...(p.dashCd || p.shoveCd ? { dash: p.dashCd, shove: p.shoveCd } : {}),
        })),
    });
}
function deserializeState(data, courseDef) {
    if (data.version > exports.RULES_VERSION)
        throw new Error('state from newer rules version');
    const migrated = migrateState(data);
    const state = createState(courseDef, [], { quota: migrated.quota, timeLimit: migrated.timeLimit });
    state.courseRef = migrated.courseRef;
    state.quota = migrated.quota;
    state.noDive = !!migrated.noDive;
    state.bomb = migrated.bomb ? { ...migrated.bomb } : null;
    state.gate = migrated.gate ? { ...migrated.gate, plates: migrated.gate.plates.slice() } : state.gate;
    state.kind = migrated.kind;
    state.tick = migrated.tick;
    state.phase = migrated.phase;
    state.terminal = migrated.terminal;
    state.finishOrder = migrated.finishOrder.slice();
    state.seenCmds = migrated.seenCmds.slice();
    state.stats = { ...migrated.stats };
    state.players = migrated.players.map(sp => ({
        dashCd: 0, dashT: 0, shoveCd: 0, facing: { x: 0, z: 1 },
        ...sp,
        px: sp.x, py: sp.y, pz: sp.z,
        diveReq: false, dashReq: false, shoveReq: false,
        pending: sp.pending || {},
        input: { mx: sp.input.mx, mz: sp.input.mz },
    }));
    state.events = [];
    state.invalidLog = [];
    return state;
}
function migrateState(data) {
    let d = data;
    if (d.version === 0) {
        d = {
            ...d, version: 1,
            players: d.players.map((p, i) => ({ invalids: 0, knocks: 0, sid: 'legacy' + i, ...p })),
        };
    }
    return d;
}
},
"js/session/authority.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.showTickRate = exports.TRIAL_COURSE_ID = void 0;
exports.houseRules = houseRules;
exports.startMatch = startMatch;
exports.matchMessage = matchMessage;
exports.matchTick = matchTick;
const stages_js_1 = require("js/content/stages.js");
const workshop_js_1 = require("js/content/workshop.js");
const scoring_js_1 = require("js/rules/scoring.js");
const sim_js_1 = require("js/rules/sim.js");
exports.TRIAL_COURSE_ID = 'show-ridge';
const NET_RATE = 20;
const TICKS_PER_FRAME = sim_js_1.TICK_RATE / NET_RATE;
const COLORS = [0xff8fab, 0xffd166, 0x06d6a0, 0x59bdff, 0xc997ff, 0xff824d, 0xa9d18b, 0x56d9d8];
function houseRules(value) {
    return {
        noDive: (value === null || value === void 0 ? void 0 : value.noDive) === true,
        seconds: (value === null || value === void 0 ? void 0 : value.seconds) === 45 || (value === null || value === void 0 ? void 0 : value.seconds) === 60 || (value === null || value === void 0 ? void 0 : value.seconds) === 90 ? value.seconds : 60,
        cut: (value === null || value === void 0 ? void 0 : value.cut) === 75 ? 75 : 50,
    };
}
function startMatch(ctx) {
    var _a;
    const room = (_a = ctx.room) === null || _a === void 0 ? void 0 : _a.metadata;
    const mode = room === null || room === void 0 ? void 0 : room.kind;
    if (mode !== 'knockout' && mode !== 'trial')
        return null;
    const trial = mode === 'trial';
    const privateParty = room.privateParty === true;
    const roster = ctx.players.filter((p) => !p.ai).slice(0, privateParty ? 4 : 8)
        .map((p, i) => ({ id: p.id, name: (p.displayName || p.name || 'Racer').slice(0, 40), color: COLORS[i], isBot: false }));
    if (trial ? roster.length !== 1 : roster.length < 2)
        return { ok: false, error: trial ? 'trial needs one racer' : 'a show needs two racers' };
    const courseId = trial ? exports.TRIAL_COURSE_ID : 'show-partner-gate';
    const course = (0, stages_js_1.courseById)(courseId);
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
    const timeLimit = s.mode === 'trial' ? sim_js_1.TICK_RATE * 50 : s.rules.seconds * sim_js_1.TICK_RATE;
    const state = (0, sim_js_1.createState)(s.def, roster, { quota, timeLimit, noDive: s.rules.noDive });
    s.phase = 'countdown';
    s.deadline = now + 3000;
    s.round = (0, sim_js_1.serializeState)(state);
    s.inputs = {};
}
function view(s, now, events = []) {
    var _a;
    const round = s.round;
    return {
        type: 'race', mode: s.mode, heat: s.heat, phase: s.phase,
        left: Math.max(0, Math.ceil((s.deadline - now) / 1000)),
        def: s.def, roster: s.roster, alive: s.alive, picks: s.picks,
        last: s.last, standings: (_a = s.standings) !== null && _a !== void 0 ? _a : null, events,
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
function matchMessage(ctx) {
    const s = ctx.sessionState;
    const id = ctx.message.from;
    if (!s.roster.some((p) => p.id === id))
        return { ok: false, error: 'not a racer' };
    const data = ctx.message.data || {};
    if (data.type === 'sync')
        return deliver(s, ctx.now, [], [id]);
    if (data.type === 'draft' && s.phase === 'draft' && s.alive.includes(id) && !s.picks[id] && workshop_js_1.DRAFT_PIECES.includes(data.piece)) {
        s.picks[id] = data.piece;
        return deliver(s, ctx.now);
    }
    return { ok: false, error: 'command unavailable' };
}
function matchTick(ctx) {
    var _a, _b;
    const s = ctx.sessionState;
    if (s.phase === 'finished') {
        if (ctx.now < s.deadline)
            return { ok: true };
        return { ok: true, result: { kind: 'finished', reason: s.mode } };
    }
    if (s.phase === 'draft') {
        if (ctx.now < s.deadline && !s.alive.every((id) => s.picks[id]))
            return deliver(s, ctx.now);
        s.heat = 1;
        s.def = (0, workshop_js_1.draftCourse)(s.alive.map((id, i) => s.picks[id] || workshop_js_1.DRAFT_PIECES[i % workshop_js_1.DRAFT_PIECES.length]));
        setRound(s, ctx.now);
        return deliver(s, ctx.now);
    }
    if (s.phase === 'between') {
        if (ctx.now < s.deadline)
            return deliver(s, ctx.now);
        s.heat = 2;
        s.def = (0, stages_js_1.courseById)('arena-projectile');
        setRound(s, ctx.now);
        return deliver(s, ctx.now);
    }
    if (s.phase === 'countdown') {
        if (ctx.now < s.deadline)
            return deliver(s, ctx.now);
        s.phase = 'racing';
        return deliver(s, ctx.now, [{ t: 'go' }]);
    }
    const state = (0, sim_js_1.deserializeState)(s.round, s.def);
    readInputs(ctx, s);
    const evs = [];
    for (let i = 0; i < TICKS_PER_FRAME && state.phase === 'active'; i++) {
        const tick = state.tick + 1;
        for (const p of state.players) {
            if (p.st === 'out' || p.st === 'finish' || p.eliminated)
                continue;
            const input = s.inputs[p.id];
            const recent = input && ctx.now - input.at < 380 && !((_b = (_a = ctx.presence) === null || _a === void 0 ? void 0 : _a[p.id]) === null || _b === void 0 ? void 0 : _b.left);
            (0, sim_js_1.applyCommand)(state, {
                id: `${p.id}:${tick}`, playerId: p.id, tick, mx: recent ? input.mx : 0, mz: recent ? input.mz : 0,
                jump: recent && i === 0 && input.jump, dive: recent && i === 0 && input.dive,
                dash: recent && i === 0 && input.dash, shove: recent && i === 0 && input.shove,
            });
            if (input)
                input.jump = input.dive = input.dash = input.shove = false;
        }
        (0, sim_js_1.step)(state);
        evs.push(...state.events);
    }
    state.seenCmds.length = 0;
    s.round = (0, sim_js_1.serializeState)(state);
    if (state.phase === 'active')
        return deliver(s, ctx.now, evs);
    return completeHeat(s, state, ctx.now, evs);
}
function readInputs(ctx, s) {
    for (const { from, data } of ctx.inputs || []) {
        if (!s.alive.includes(from) || !data || !Number.isSafeInteger(data.seq))
            continue;
        if (!Number.isInteger(data.mx) || !Number.isInteger(data.mz) || Math.abs(data.mx) > 127 || Math.abs(data.mz) > 127)
            continue;
        const previous = s.inputs[from];
        if (previous && previous.seq >= data.seq)
            continue;
        s.inputs[from] = {
            seq: data.seq, at: ctx.now, mx: data.mx, mz: data.mz,
            jump: data.jump === true || !!(previous === null || previous === void 0 ? void 0 : previous.jump), dive: data.dive === true || !!(previous === null || previous === void 0 ? void 0 : previous.dive),
            dash: data.dash === true || !!(previous === null || previous === void 0 ? void 0 : previous.dash), shove: data.shove === true || !!(previous === null || previous === void 0 ? void 0 : previous.shove),
        };
    }
}
function completeHeat(s, state, now, events) {
    s.last = (0, scoring_js_1.roundResults)(state);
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
        if (finisher.finished)
            result.scores = { 'time-trial': { [id]: Math.round(finisher.finishTick * 1000 / sim_js_1.TICK_RATE) } };
    }
    else if (!s.privateParty) {
        const scores = {};
        s.standings.forEach((id, i) => { scores[id] = Math.round(1000 * (1 - i / (s.standings.length - 1))); });
        result.scores = { 'show-rank': scores };
    }
    return result;
}
exports.showTickRate = NET_RATE;
},
"js/session/platform-game.js": function (module, exports, require) {
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const authority_js_1 = require("js/session/authority.js");
const BOARDS = {
    "high-score": { "name": "High score", "scoreType": "integer", "sortDirection": "desc", "minScore": 0, "maxScore": 20000 },
    "show-rank": { "name": "Show rank", "scoreType": "integer", "sortDirection": "desc", "minScore": 0, "maxScore": 1000 },
    "time-trial": { "name": "Time trial", "scoreType": "time-ms", "sortDirection": "asc", "minScore": 0, "maxScore": 50000 }
};
globalThis.game = {
    tickRateHz: authority_js_1.showTickRate,
    createSession(ctx) {
        const match = (0, authority_js_1.startMatch)(ctx);
        return match !== null && match !== void 0 ? match : { ok: true, sessionState: { startedAt: ctx.now, summary: { status: 'active' } } };
    },
    onPlayerMessage(ctx) {
        var _a, _b, _c;
        if ((_a = ctx.sessionState) === null || _a === void 0 ? void 0 : _a.mode)
            return (0, authority_js_1.matchMessage)(ctx);
        const data = (_b = ctx.message.data) !== null && _b !== void 0 ? _b : {};
        const score = (_c = data.scores) === null || _c === void 0 ? void 0 : _c['high-score'];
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
        var _a;
        return ((_a = ctx.sessionState) === null || _a === void 0 ? void 0 : _a.mode) ? (0, authority_js_1.matchTick)(ctx) : { ok: true };
    },
};
},
};
var cache = {};
function load(id) {
  if (cache[id]) return cache[id].exports;
  var module = { exports: {} };
  cache[id] = module;
  factories[id](module, module.exports, load);
  return module.exports;
}
load("js/session/platform-game.js");
})();
