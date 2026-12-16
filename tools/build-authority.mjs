// Compile the game's shared rule modules to the platform's classic script.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, posix } from 'node:path';
import { homedir } from 'node:os';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../', import.meta.url));
const require = createRequire(import.meta.url);
let ts;
if (process.env.TUMBLE_TYPESCRIPT) ts = require(process.env.TUMBLE_TYPESCRIPT);
else {
  try { ts = require('typescript'); }
  catch { ts = require(join(homedir(), 'sh/runtime/ts/node_modules/typescript')); }
}

const entry = 'js/session/platform-game.js';
const modules = new Map();
function compile(id) {
  if (modules.has(id)) return;
  const source = readFileSync(join(root, id), 'utf8');
  const compiled = ts.transpileModule(source, {
    fileName: id,
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2019, removeComments: true },
  }).outputText;
  const dependencies = new Set();
  const body = compiled.replace(/\brequire\(["'](\.[^"']+)["']\)/g, (_, relative) => {
    const path = posix.normalize(posix.join(posix.dirname(id), relative));
    dependencies.add(path);
    return `require(${JSON.stringify(path)})`;
  });
  modules.set(id, body);
  dependencies.forEach(compile);
}
compile(entry);
const source = readFileSync(join(root, entry), 'utf8');
const boards = source.match(/\/\/ BOARDS:BEGIN[^\n]*\nconst BOARDS = (\{[\s\S]*?\});\n\/\/ BOARDS:END/)[1];
const content = [
  '// Generated from js/session/platform-game.js. Run npm run authority.',
  '// BOARDS:BEGIN', `var BOARDS = ${boards};`, '// BOARDS:END',
  '(function () {', '"use strict";',
  'var factories = {',
  ...[...modules].sort(([a], [b]) => a.localeCompare(b, 'en')).map(([id, body]) =>
    `${JSON.stringify(id)}: function (module, exports, require) {\n${body}},`),
  '};',
  'var cache = {};',
  'function load(id) {',
  '  if (cache[id]) return cache[id].exports;',
  '  var module = { exports: {} };',
  '  cache[id] = module;',
  '  factories[id](module, module.exports, load);',
  '  return module.exports;',
  '}',
  `load(${JSON.stringify(entry)});`,
  '})();', '',
].join('\n');
const path = join(root, 'score-script.js');
if (process.argv.includes('--check')) {
  if (content !== readFileSync(path, 'utf8')) throw new Error('stale score-script.js (run npm run authority)');
} else writeFileSync(path, content);
