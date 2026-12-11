#!/usr/bin/env node
/**
 * 将小程序核心逻辑（data/breads.js, data/failures.js, utils/evaluator.js, utils/renderer.js）
 * 以及离线素材（音效 + 写实食材图）打包同步到 docs/ 目录，供 GitHub Pages H5 版零构建直接运行。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const DOCS = path.join(ROOT, 'docs');

function ensureDir(dir) {
  fs.mkdirSync(dir, { recursive: true });
}

function copyDir(src, dst) {
  ensureDir(dst);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

const modules = [
  { id: 'data/failures.js', file: path.join(ROOT, 'data/failures.js') },
  { id: 'data/breads_extra.js', file: path.join(ROOT, 'data/breads_extra.js') },
  { id: 'data/cakes.js', file: path.join(ROOT, 'data/cakes.js') },
  { id: 'data/breads.js', file: path.join(ROOT, 'data/breads.js') },
  { id: 'utils/creative.js', file: path.join(ROOT, 'utils/creative.js') },
  { id: 'utils/evaluator.js', file: path.join(ROOT, 'utils/evaluator.js') },
  { id: 'utils/renderer.js', file: path.join(ROOT, 'utils/renderer.js') }
];

const wrapped = modules
  .map((m) => {
    const code = fs.readFileSync(m.file, 'utf8');
    return `  ${JSON.stringify(m.id)}: function(require, module, exports) {\n${code}\n  }`;
  })
  .join(',\n');

const bundle = `/* Auto-generated from Mini Program shared core via scripts/build_web.js */
(function (global) {
  const __defs = {
${wrapped}
  };
  const __cache = {};
  function __resolve(from, req) {
    const base = from.split('/').slice(0, -1);
    const parts = req.split('/');
    for (const p of parts) {
      if (!p || p === '.') continue;
      if (p === '..') base.pop();
      else base.push(p);
    }
    let key = base.join('/');
    if (!key.endsWith('.js')) key += '.js';
    return key;
  }
  function __require(id) {
    if (__cache[id]) return __cache[id].exports;
    if (!__defs[id]) throw new Error('Module not found: ' + id);
    const mod = { exports: {} };
    __cache[id] = mod;
    __defs[id]((req) => __require(__resolve(id, req)), mod, mod.exports);
    return mod.exports;
  }
  global.BakeryCore = {
    breads: __require('data/breads.js'),
    failures: __require('data/failures.js'),
    creative: __require('utils/creative.js'),
    evaluator: __require('utils/evaluator.js'),
    renderer: __require('utils/renderer.js')
  };
})(window);
`;

function copyMissingOrLarger(src, dst) {
  ensureDir(dst);
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) {
      copyMissingOrLarger(s, d);
    } else if (!fs.existsSync(d) || fs.statSync(s).size > fs.statSync(d).size) {
      fs.copyFileSync(s, d);
    }
  }
}

ensureDir(DOCS);
fs.writeFileSync(path.join(DOCS, 'core.js'), bundle, 'utf8');
copyDir(path.join(ROOT, 'assets/audio'), path.join(DOCS, 'assets/audio'));
copyDir(path.join(ROOT, 'assets/images/ingredients'), path.join(DOCS, 'assets/images/ingredients'));
// 保留 docs/ 中无 2MB 包体积限制的高清 1152x720 封面原图，不让小程序压缩版覆盖高清版
copyMissingOrLarger(path.join(ROOT, 'assets/images/breads'), path.join(DOCS, 'assets/images/breads'));
// Ensure GitHub Pages serves cleanly without Jekyll interference
fs.writeFileSync(path.join(DOCS, '.nojekyll'), '', 'utf8');

console.log('✓ Synced shared core & assets to docs/');
