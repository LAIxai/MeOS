// 開発用ツール(vsix除外): v5.1.1284 畳みの一覧・囲いの差分読みが、全文読みと同じ答えか(無作為の書き換え)と速さ。
// 使い方:  node src/check_fcinc.js
const fs = require('fs'); const path = require('path'); const Module = require('module');
const stub = {
  Position: class { constructor(l, c) { this.line = l; this.character = c; } },
  Range: class { constructor(a, b, c, d) { if (typeof a === 'object') { this.start = a; this.end = b; } else { this.start = { line: a, character: b }; this.end = { line: c, character: d }; } } },
  Selection: class { constructor(a, b) { this.anchor = a; this.active = b; this.start = a; this.end = b; this.isEmpty = true; } },
  MarkdownString: class { constructor(v) { this.value = v; } }, ThemeColor: class { }, Diagnostic: class { },
  EventEmitter: class { constructor() { this.event = () => ({ dispose() { } }); } fire() { } dispose() { } },
  DecorationRangeBehavior: { ClosedClosed: 1, OpenOpen: 0, ClosedOpen: 2, OpenClosed: 3 },
  OverviewRulerLane: { Left: 1 }, EndOfLine: { LF: 1, CRLF: 2 }, DocumentLink: class { constructor(r) { this.range = r; } },
  DiagnosticSeverity: { Hint: 3 }, CodeActionKind: { QuickFix: 'quickfix' },
  Uri: { file: (p) => ({ toString: () => 'file://' + p, fsPath: p }), parse: (s) => ({ toString: () => s }) },
  window: {
    createTextEditorDecorationType: (o) => ({ __opts: o, dispose() { } }), activeTextEditor: null, visibleTextEditors: [],
    showInformationMessage() { }, showWarningMessage() { }, setStatusBarMessage() { },
    createStatusBarItem: () => ({ show() { }, hide() { }, dispose() { } }),
    onDidChangeActiveTextEditor: () => ({ dispose() { } }), onDidChangeTextEditorSelection: () => ({ dispose() { } }),
    onDidChangeTextEditorVisibleRanges: () => ({ dispose() { } }), registerWebviewViewProvider: () => ({ dispose() { } }),
  },
  workspace: {
    getConfiguration: () => ({ get: (k, d) => d, update() { } }), textDocuments: [], workspaceFolders: [],
    onDidChangeTextDocument: () => ({ dispose() { } }), onDidSaveTextDocument: () => ({ dispose() { } }),
    onWillSaveTextDocument: () => ({ dispose() { } }),   // v4.1.61: 変わっていない保存で更新日を動かさない口
    onDidOpenTextDocument: () => ({ dispose() { } }), onDidChangeConfiguration: () => ({ dispose() { } }),
  },
  languages: {
    createDiagnosticCollection: () => ({ set() { }, clear() { }, delete() { }, dispose() { } }),
    registerDocumentLinkProvider: () => ({ dispose() { } }), registerCodeActionsProvider: () => ({ dispose() { } }),
    registerHoverProvider: () => ({ dispose() { } }),
  },
  commands: { registerCommand: () => ({ dispose() { } }), executeCommand: () => Promise.resolve() },
  env: { clipboard: { writeText: () => Promise.resolve() } },
  ExtensionMode: { Test: 3 }, TextEditorRevealType: { InCenter: 2, InCenterIfOutsideViewport: 2, AtTop: 3 }, TextEditorSelectionChangeKind: { Mouse: 2 },
  StatusBarAlignment: { Left: 1, Right: 2 }, ViewColumn: { One: 1 },
};
const origLoad = Module._load;
Module._load = function (r) { if (r === 'vscode') return stub; return origLoad.apply(this, arguments); };
const TMP = path.join(require('os').tmpdir(), 'meos_check_fcinc_' + process.pid + '.js');
fs.writeFileSync(TMP, fs.readFileSync(path.join(__dirname, 'extension.js'), 'utf8') + '\nmodule.exports.__t = { meosDefBlocks, meosDefBlocksScan, meosFenceBlocks, meosFcFoldShape, meosPatchDocLines, collectMembraneStructure, meosShelfHeads, meosRule3Heads, meosCandLines };\n');
let T; try { T = require(TMP).__t; } finally { try { fs.unlinkSync(TMP); } catch (_) { } }
let seed = Number(process.argv[2]) || 12345; const rnd = () => { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed / 0x7fffffff; }, ri = n => Math.floor(rnd() * n);
let uid = 0, ng = 0;
function mk(L) { const u = 'file:///inc' + (++uid) + '.md'; const d = { L, version: 1, uri: { toString: () => u, fsPath: u, scheme: 'file' }, languageId: 'markdown', fileName: u, isClosed: false, eol: 1 }; Object.defineProperty(d, 'lineCount', { get: () => d.L.length }); d.lineAt = n => ({ text: d.L[n] }); d.getText = () => d.L.join('\n'); return d; }
const R3 = (d) => { const s = T.meosRule3Heads(d); return [Array.from(s), Array.from(s.role || [])]; }, ALL = (d) => JSON.stringify([T.meosDefBlocks(d), T.collectMembraneStructure(d), T.meosShelfHeads(d), R3(d), T.meosCandLines(d, 'arrow'), T.meosCandLines(d, 'ufc')]);
const FC = '<!-- Mew!FC == (赤/白)//tip -->', UFC = '<!-- Mew!UFC --- ⚪ -->', CK = '<!-- Mew!UFC ⏰ 2026-12-31 10:00 -->', IC = '<!-- Mew!FC-ic a -->';
const pool = () => { const r = ri(100); return r < 25 ? '本文' + ri(9) : r < 33 ? '' : r < 45 ? FC : r < 50 ? UFC : r < 53 ? CK : r < 56 ? IC : r < 64 ? '| a | b' + ri(9) + ' |' : r < 72 ? '- 項目' + ri(9) : r < 76 ? '[a]: https://x.y/' + ri(9) : r < 82 ? '// {▼mCN=m' + ri(5) + ' // x}' : r < 88 ? '// {▲mCN=m' + ri(5) + '}' : r < 91 ? '```' : r < 92 ? '```js' : r < 93 ? '````' : r < 94 ? '~~~' : r < 97 ? '~~語~~' : '　'; }, pool2 = () => rnd() < 0.5 ? pool() : ['<!-- Mew!UFC === -->', '<!-- Mew!UFC -.- -->', '<!-- Mew!UFC 〜〜〜 -->', '<!-- Mew!UFC -.- // Hippocampus_x -->', '<!-- Mew!UFC -.- // CerebralCortexR_x -->', '<!-- Mew!UFC ≈≈≈ -->', '<!-- Mew!UFC ... -->'][ri(7)];
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
const N = Number(process.argv[3]) || 3000; let cmp = 0;
for (let t = 0; t < N && ng < 3; t++) {
  const long = t % 10 === 0, d = mk(Array.from({ length: long ? 900 : 5 + ri(60) }, () => (long && rnd() < 0.9) ? '字' : pool2())); ALL(d); const log = [];
  for (let k = 0; k < 8; k++) { const at = ri(d.L.length + 1), del = Math.min(ri(3), d.L.length - at), ins = Array.from({ length: ri(3) }, pool2); if (rnd() < 0.3 && at < d.L.length) d.L.splice(at, 1, d.L[at] + 'x'); else d.L.splice(at, del, ...ins); if (!d.L.length) d.L.push(''); d.version++;
    log.push([d.L.slice(), ALL(d), JSON.stringify(T.meosFenceBlocks(d))]); }
  for (const [L, b, f] of log) { const q = mk(L.slice()), b2 = ALL(q), f2 = JSON.stringify(T.meosFenceBlocks(q)); cmp++; if (b !== b2 || f !== f2) { ng++; console.log(' NG   ' + (b !== b2 ? '塊' : '囲い') + '\n' + JSON.stringify(L) + '\n' + (b !== b2 ? b + '\n' + b2 : f + '\n' + f2)); break; } }
}
// 囲いの300行の境目= 長さ 294〜305 の囲い・迷子の ``` ・囲いの中/外で Enter と削除
for (let t = 0; t < 6000 && ng < 3; t++) { const L = Array.from({ length: 900 }, (_, i) => i % 50 === 7 ? FC : '字'), o = 50 + ri(60), len = 294 + ri(12); L[o] = '```'; if (rnd() < 0.8) L[o + len] = '```'; if (rnd() < 0.5) L[o + 310 + ri(60)] = '```'; if (rnd() < 0.5) L[o + 400 + ri(20)] = '```'; if (rnd() < 0.5) L[o + 5 + ri(280)] = '```';
  const d = mk(L); T.meosDefBlocks(d); const log = []; for (let k = 0; k < 5; k++) { const at = o + ri(500); if (rnd() < 0.5) d.L.splice(at, 0, '新'); else if (d.L[at] === '字') d.L.splice(at, 1); d.version++; log.push([d.L.slice(), ALL(d), JSON.stringify(T.meosFenceBlocks(d))]); }
  const [l, b, f] = log[ri(5)], q = mk(l), b2 = ALL(q), f2 = JSON.stringify(T.meosFenceBlocks(q)); cmp++; if (b !== b2 || f !== f2) { ng++; console.log(' NG   囲いの境目 ' + f + ' / ' + f2); } }
console.log((ng ? ' NG   ' : '  ok  ') + '無作為の書き換え ' + cmp + ' 回= 全文読みと同じ');
// 速さ(41万行・塊1万)
{ const big = []; for (let i = 0; i < 410000; i++) big.push(i % 40 === 1 ? FC : i % 5000 === 100 || i % 5000 === 104 ? '```' : '日記の本文 その' + i); const d = mk(big); const ms = (f) => { const a = process.hrtime.bigint(); f(); return Number(process.hrtime.bigint() - a) / 1e6; };
  const full = ms(() => T.meosDefBlocks(d)); const again = ms(() => T.meosDefBlocks(d)); 
  const pos = (l, ch) => ({ line: l, character: ch }), edit = (l, text) => { const at = d.L[l].length; const seg = (d.L[l] + text).split('\n'); d.L.splice(l, 1, ...seg); d.version++; T.meosPatchDocLines({ document: d, contentChanges: [{ range: { start: pos(l, at), end: pos(l, at) }, text }] }); };
  const run = (text) => { const v = []; for (let k = 0; k < 15; k++) { edit(200010, text); v.push(ms(() => T.meosDefBlocks(d))); } v.sort((x, y) => x - y); return v[7]; };
  const ty = run('あ'), en = run('\n'), sh = []; for (let k = 0; k < 5; k++) { edit(200010, 'い'); sh.push(ms(() => T.meosFcFoldShape(d, 200010))); }
  const q = mk(d.L.slice()); if (!same(T.meosDefBlocks(d), T.meosDefBlocks(q))) { ng++; console.log(' NG   41万行の答えが違う'); }
  console.log('   (参考) 41万行・塊' + T.meosDefBlocks(d).length + ': 全文 ' + full.toFixed(1) + 'ms → 1打鍵 ' + ty.toFixed(1) + 'ms / Enter ' + en.toFixed(1) + 'ms / 同じ版 ' + again.toFixed(2) + 'ms・畳みの形 ' + sh.map(x => x.toFixed(0)).join(' '));
  if (ty > full * 0.6) { ng++; console.log(' NG   打鍵が速くなっていない'); } }
console.log(ng ? 'NG ' + ng : 'ALL OK'); process.exit(ng ? 1 : 0);
