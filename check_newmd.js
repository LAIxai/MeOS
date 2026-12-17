// 開発用ツール(vsix除外): v5.1.1289 🚦の札 P/Ⓣ/C/CL(居場所の判定・巡回・Cの🚦が付いてくる)。台= check_sigboom.js
//
// v4.0.215(俊克 8/15「①表の整形が凸凹に見える」): 表の整形は「画面に見えている幅」でセルを詰める(v4.0.74)。
// so **描く側(装飾)と幅を測る側(整形)that同じ形を見ていない**と、隠れる字の数が食い違い、`|` thatセルごとに
// 前後して**凸凹**に見える。ここは、その2つを実データで突き合わせて食い違いを出す。
//
// ★やり方= **写経しない**。VS Codeのスタブを噛ませて extension.js を**そのまま読み込み**、
//   ①装飾の関数を実際に呼んで「画面で隠れる範囲」を受け取る ②整形that使う meosStrWidth と比べる。
//   → 正規表現をテスト側に書き写すと「本体と食い違っても気づけない」= [[reference_headless_vscode_stub_harness]]
//
// 使い方:  node src/check_rulers.js <測るmdファイル>            (既定=同梱のサンプル行)
//   食い違いthat在れば一覧を出して exit 1。
//
// ★注意= ここthat見るのは**幅**だけ。実際の見た目(色/太さ/折り返し)は実機で見ること。
const fs = require('fs');
const path = require('path');
const Module = require('module');

// ---- vscode スタブ(装飾の型と範囲thatあれば足りる) ---------------------------------------------
class Position { constructor(line, character) { this.line = line; this.character = character; } }
class Range {
  constructor(a, b, c, d) {
    if (a instanceof Position) { this.start = a; this.end = b; } else { this.start = new Position(a, b); this.end = new Position(c, d); }
  }
}
const stub = {
  Position, Range,
  MarkdownString: class { constructor(v) { this.value = v; } },
  ThemeColor: class { constructor(id) { this.id = id; } },
  Diagnostic: class { constructor(r, m, s) { this.range = r; this.message = m; this.severity = s; } },
  EventEmitter: class { constructor() { this.event = () => ({ dispose() { } }); } fire() { } dispose() { } },
  DecorationRangeBehavior: { ClosedClosed: 1, OpenOpen: 0, ClosedOpen: 2, OpenClosed: 3 },
  OverviewRulerLane: { Left: 1, Center: 2, Right: 4, Full: 7 },
  EndOfLine: { LF: 1, CRLF: 2 },
  DiagnosticSeverity: { Hint: 3, Information: 2, Warning: 1, Error: 0 },
  CodeActionKind: { QuickFix: 'quickfix' },
  Uri: { file: (p) => ({ toString: () => 'file://' + p, fsPath: p }) },
  window: {
    createTextEditorDecorationType: (o) => ({ __opts: o, dispose() { } }), activeTextEditor: null,
    showInformationMessage() { }, showWarningMessage() { }, setStatusBarMessage() { },
    createStatusBarItem: () => ({ show() { }, hide() { }, dispose() { } }),
    onDidChangeActiveTextEditor: () => ({ dispose() { } }), onDidChangeTextEditorSelection: () => ({ dispose() { } }),
    onDidChangeTextEditorVisibleRanges: () => ({ dispose() { } }), registerWebviewViewProvider: () => ({ dispose() { } }),
  },
  workspace: {
    getConfiguration: () => ({ get: (k, d) => d, update() { } }), textDocuments: [], workspaceFolders: [],
    onDidChangeTextDocument: () => ({ dispose() { } }), onDidSaveTextDocument: () => ({ dispose() { } }),
    onDidOpenTextDocument: () => ({ dispose() { } }), onDidChangeConfiguration: () => ({ dispose() { } }),
  },
  languages: {
    createDiagnosticCollection: () => ({ set() { }, clear() { }, delete() { }, dispose() { } }),
    registerDocumentLinkProvider: () => ({ dispose() { } }), registerCodeActionsProvider: () => ({ dispose() { } }),
    registerHoverProvider: () => ({ dispose() { } }),
  },
  commands: { registerCommand: () => ({ dispose() { } }), executeCommand: () => Promise.resolve() },
  env: { clipboard: { writeText: () => Promise.resolve() } },
  ExtensionMode: { Test: 3 }, TextEditorRevealType: { InCenter: 2 },
  StatusBarAlignment: { Left: 1, Right: 2 }, ViewColumn: { One: 1 },
};
const origLoad = Module._load;
Module._load = function (request) { if (request === 'vscode') return stub; return origLoad.apply(this, arguments); };

const SRC = path.join(__dirname, 'extension.js');
const TMP = path.join(require('os').tmpdir(), 'meos_check_newmd_' + process.pid + '.js');
fs.writeFileSync(TMP, fs.readFileSync(SRC, 'utf8') + '\nmodule.exports.__t = { meosBandDropTempShelf, meosBandOuterNoShelf, meosShelfHeads, meosShelfFollow0, meosShelfHeadAt, MEOS_SHELF_ADD_LINE, meosRule3Member, meosRule3Heads, meosOrganBandMember, meosShelfAboveOpen, meosMembraneLayer, meosOrganAutoInsert, meosTimerDbMovePlan, meosTimerDbLineOf, meosNewMdAddTimerDb, createNewMdFile, meosNewMdDiarySample, meosNewMdBand, meosDiaryRange, meosOrganRRange, meosOrganHeads, meosDiaTodayRange, meosSigLabels, MEOS_TIMER_DB_PREFIX, meosSigPut, meosSigLabels, meosSigParse, meosSigOwn, meosSigList, meosPzSigWatch, meosPuzzleFSet, meosSigDelete, cycleCurrentMembrane, meosApplyTimerLineDecorations, meosStopBtnSpots, collectPairs, meosRule3Heads, meosFofChipClick, meosDiaTodayRange, makeDecorations, applyPrettyLabels, meosPuzzleFSet, meosSigBoomCol, setCtx: (c) => { extensionContext = c; } };\n', 'utf8');
let T; try { T = require(TMP).__t; } finally { try { fs.unlinkSync(TMP); } catch (_) { } }
const gs = new Map(); T.setCtx({ globalState: { get: (k, d) => gs.has(k) ? gs.get(k) : d, update: (k, v) => { gs.set(k, v); return Promise.resolve(); } }, globalStorageUri: { fsPath: '/tmp/x/y' } });
// ---- 偽エディタ(範囲を無視しない=v4.0.214の教訓「試験装置that嘘をつく」) -------------------------
let seq = 0;
function makeEditor(lines) {
  const id = ++seq; // 版ごとに別のURI=本体のキャッシュを跨がせない(同じURIだと2つ目以降thatキャッシュで素通りする)
  const doc = {
    languageId: 'markdown', lineCount: lines.length, version: 1, eol: 1,
    uri: { toString: () => 'file:///check' + id + '.md', fsPath: '/check' + id + '.md', scheme: 'file' }, fileName: '/check' + id + '.md',
    lineAt: (i) => { const n = (typeof i === 'number') ? i : i.line; const text = lines[n] == null ? '' : lines[n];
      return { text, lineNumber: n, range: new Range(n, 0, n, text.length), rangeIncludingLineBreak: new Range(n, 0, n, text.length),
        firstNonWhitespaceCharacterIndex: text.length - text.replace(/^\s+/, '').length, isEmptyOrWhitespace: text.trim() === '' }; },
    getText: (r) => { if (!r) return lines.join('\n'); const a = r.start, b = r.end;
      if (a.line === b.line) return (lines[a.line] || '').slice(a.character, b.character);
      const out = [(lines[a.line] || '').slice(a.character)];
      for (let i = a.line + 1; i < b.line; i++) out.push(lines[i] || '');
      out.push((lines[b.line] || '').slice(0, b.character)); return out.join('\n'); },
    offsetAt: (p) => { let o = 0; for (let i = 0; i < p.line; i++) o += (lines[i] || '').length + 1; return o + p.character; },
    positionAt: (off) => { let o = 0; for (let i = 0; i < lines.length; i++) { const L = (lines[i] || '').length + 1; if (off < o + L) return new Position(i, off - o); o += L; } return new Position(Math.max(0, lines.length - 1), 0); },
    validateRange: (r) => r, validatePosition: (p) => p, save: () => Promise.resolve(true),
  };
  const last = Math.max(0, lines.length - 1), pos = new Position(last, 0);
  const sel = { active: pos, anchor: pos, start: pos, end: pos, isEmpty: true }; // カーソルは測る表の外に置く(カーソル行は生表示)
  const calls = [];
  return { document: doc, selection: sel, selections: [sel], visibleRanges: [new Range(0, 0, last, 0)], options: {},
    setDecorations: (deco, items) => calls.push({ deco, items: items || [] }), __calls: calls };
}

let ng = 0; const ok = (c, l, g) => { console.log((c ? '  ok  ' : ' NG   ') + l + (c ? '' : '   ← ' + JSON.stringify(g))); if (!c) ng++; };
// ---- v5.1.1286: Ⓣ= 今日の▼ → 🚦 → ▲ → ▼。今の位置(🚦)は、巡回の着地では動かない・自分で動いた所から押せば動く
Object.assign(stub, { TextEditorSelectionChangeKind: { Keyboard: 1, Mouse: 2, Command: 3 }, TextEditorRevealType: { Default: 0, InCenter: 2, InCenterIfOutsideViewport: 1, AtTop: 3 },
  Selection: class { constructor(a, b) { this.anchor = this.start = a; this.active = this.end = b; this.isEmpty = a.line === b.line && a.character === b.character; } },
  WorkspaceEdit: class { constructor() { this.ops = []; } delete(u, r) { this.ops.push(['d', r]); } insert(u, p, t) { this.ops.push(['i', p, t]); } } });

const n0 = new Date();
(async () => {
  const mk = () => { const lines = ['']; const ed = makeEditor(lines); Object.defineProperty(ed.document, 'lineCount', { get: () => lines.length });
    ed.edit = async (fn) => { const ops = []; fn({ insert: (p, t) => ops.push([p, t]), replace: (r, t) => ops.push([r.start, t, r.end]), delete: () => { } }); ops.sort((x, y) => y[0].line - x[0].line || y[0].character - x[0].character); for (const [p, t, e] of ops) { const L = lines[p.line] || '', a = L.slice(0, p.character) + t + (e ? L.slice(e.character) : L.slice(p.character)); lines.splice(p.line, 1, ...a.split('\n')); } ed.document.version++; return true; };
    return { ed, lines }; };
  let cur = null;
  stub.workspace.applyEdit = async (we) => { const lines = cur.lines; for (const o of we.ops) { if (o[0] === 'i') { const p = o[1], L = lines[p.line] || '', a = L.slice(0, p.character) + o[2] + L.slice(p.character); lines.splice(p.line, 1, ...a.split('\n')); } else if (o[0] === 'd' && o[1].start.character === 0 && o[1].end.character === 0) lines.splice(o[1].start.line, o[1].end.line - o[1].start.line); } cur.ed.document.version++; return true; };
  stub.window.activeTextEditor = null;
  for (const lv of [1, 2, 3]) { cur = mk(); const { ed, lines } = cur; stub.window.activeTextEditor = ed; await T.meosNewMdDiarySample(ed, lv); const D = ed.document;
    const dr = T.meosDiaryRange(D), hr = T.meosOrganRRange(D, 'hipR'), tr = T.meosDiaTodayRange(D), db = lines.findIndex(t => t.indexOf(T.MEOS_TIMER_DB_PREFIX) >= 0), td = lines.findIndex(t => t.indexOf('Today: ') === 0);
    ok(dr && hr && dr.e < hr.head && db > hr.head && db < hr.e + 1 && tr && td > dr.s && td < dr.e, '★v5.1.1338 New.md ' + lv + '= 日記線膜(今日あり)＋右の海馬に⏰DB', { dr, hr, db, td, tr: !!tr, n: lines.length });
    ok(T.meosSigLabels(D, td, null).map(q => q.t).join(' ') === 'D1 Ⓣ', '★v5.1.1338 New.md ' + lv + ' 今日の行の札= D1 Ⓣ', T.meosSigLabels(D, td, null).map(q => q.t));
    ok(ed.selection.active.line === td, '★v5.1.1338 New.md ' + lv + ' カーソルは Today: の後ろ', [ed.selection.active.line, td]);
    { const n0 = lines.length; await T.meosOrganAutoInsert(ed); ok(lines.length === n0 && !T.meosOrganHeads(D, 11).length && !T.meosOrganHeads(D, 13).length, '★v5.1.1339 New.md ' + lv + ' 開いた後の自動の組み込みで左脳/左海馬を足さない', { n0, n: lines.length }); }
    if (lv === 1) require('fs').writeFileSync(require('path').join(process.env.SCR || '/tmp', 'newmd1.md'), lines.join('\n')); }
  const S0 = stub.Selection; stub.Selection = class extends S0 { constructor(a, b, c, d) { if (typeof a === 'number') super(new Position(a, b), new Position(c, d)); else super(a, b); } };
  { cur = mk(); const { ed, lines } = cur; const errs = []; ed.document.getWordRangeAtPosition = () => undefined; stub.window.showErrorMessage = (m) => errs.push(m); stub.window.setStatusBarMessage = () => { };
    stub.workspace.openTextDocument = async () => ed.document; stub.window.showTextDocument = async () => { stub.window.activeTextEditor = ed; return ed; }; stub.languages = stub.languages || {}; stub.languages.setTextDocumentLanguage = async (d) => d;
    await T.createNewMdFile(9); await new Promise(r => setTimeout(r, 300)); errs.length = 0; /* 台は H-TOC 登録(本物の仕組み)まで動かせない= ⏰DB はその後の口を直に呼ぶ */ await T.meosNewMdAddTimerDb(ed); const D = ed.document, txt = lines.join('\n');
    const has = (k) => T.meosOrganRRange(D, k), dr = T.meosDiaryRange(D), cl = T.meosOrganHeads(D, 13), hl = T.meosOrganHeads(D, 11), nn = lines.findIndex(t => /▼mCN=New note_/.test(t)), db = lines.findIndex(t => t.indexOf(T.MEOS_TIMER_DB_PREFIX) >= 0), hr = has('hipR');
    ok(!errs.length && dr && cl.length === 1 && has('ctxR') && hl.length === 1 && hr && dr.e < cl[0] && cl[0] < nn && nn < has('ctxR').head && has('ctxR').head < hl[0] && hl[0] < hr.head && db > hr.head, '★v5.1.1338 New.md ⑨= 日記・左脳(見本の膜)・右脳・左海馬・右海馬(⏰DB)の順', { errs, dr, cl, nn, db, hl, hr: hr && hr.head });
    { const dl = T.meosTimerDbLineOf(D); ok(dl > hr.head && T.meosTimerDbMovePlan(D, dl) === null, '★v5.1.1339 New.md ⑨ 右の海馬の⏰DBを左の海馬へ移さない', { dl, mv: T.meosTimerDbMovePlan(D, dl) }); const n0 = lines.length; await T.meosOrganAutoInsert(ed); ok(lines.length === n0, '★v5.1.1339 New.md ⑨ 自動の組み込みで帯を足さない', { n0, n: lines.length }); }
    { const o = lines.findIndex(t => /▼mCN=New note_/.test(t)), up = lines[o - 1], c = lines.findIndex(t => /▲mCN=New note_/.test(t)); ok(/UFC --- /.test(up) && /UFC -\.\.- /.test(lines[o + 1]) && /UFC --- /.test(lines[c + 2]), '★v5.1.1432 New.md ⑨ 見本の膜= 外側 --- / 内側 -..-', [up, lines[o + 1], lines[c + 2]]);
      lines[o - 1] = lines[o - 1].replace('---', '-.-'); lines[c + 2] = lines[c + 2].replace('---', '-.-'); ed.document.version++; const n0 = lines.length; ed.selection = new stub.Selection(o, 0, o, 0); await T.meosMembraneLayer(ed, true);
      ok(lines.length === n0 && /UFC --- /.test(lines[o - 1]) && /UFC --- /.test(lines[c + 2]) && /CerebralCortex_/.test(lines[o - 3]), '★v5.1.1432 前の形(外側 -.-)の膜= --- に替える(足さない・帯の -.- は触らない)', { n0, n: lines.length, a: lines[o - 1], b: lines[c + 2], band: lines[o - 3] }); }
    { const R0 = T.meosRule3Heads(D), heads0 = Array.from(R0).map(h => h + ':' + R0.role.get(h)).sort().join(','); const outs = []; for (const h of R0) { const r = R0.role.get(h); outs.push(r % 2 === 1 ? h : h + 2); }
      ok(outs.every(o => !T.meosRule3Member(D, o) && !T.meosOrganBandMember(D, o)) && outs.filter(o => R0.role.get(o) % 2 === 1).every(o => T.meosShelfAboveOpen(D, o)), '★v5.1.1433 帯の外側の線= 帯の仲間でない(中立地帯)・開始の外側では棚の2本目は上へ', outs);
      for (const kd of ['---', '-.-', '~~~'.replace(/~/g, '\u301c')]) { const keep = outs.map(o => lines[o]); outs.forEach(o => { lines[o] = lines[o].replace(/(Mew!UFC )\S+/, '$1' + kd); }); ed.document.version++; const R1 = T.meosRule3Heads(D), h1 = Array.from(R1).map(h => h + ':' + R1.role.get(h)).sort().join(',');
        ok(h1 === heads0, '★v5.1.1433 外側の線を ' + kd + ' に替えても帯のまま', { heads0, h1 }); outs.forEach((o, k) => { lines[o] = keep[k]; }); ed.document.version++; } }
    { const R0 = T.meosRule3Heads(D), h = Array.from(R0).filter(x => R0.role.get(x) === 9)[0]; ok(!T.meosShelfHeads(D).some(x => x === h || x === h + 1), '★v5.1.1434 帯の外側＋2本目は棚に数えない', { h, hs: T.meosShelfHeads(D) });
      const nos0 = T.meosBandOuterNoShelf(D, h); const n0 = lines.length; ed.selection = new stub.Selection(h, 0, h, 0); ed.visibleRanges = [{ start: { line: 0 }, end: { line: lines.length - 1 } }]; await T.meosShelfFollow0(ed); const R1 = T.meosRule3Heads(D), h1 = Array.from(R1).filter(x => R1.role.get(x) === 9)[0];
      ok(lines.length === n0 + 1 && lines[h] === T.MEOS_SHELF_ADD_LINE && h1 === h + 1 && T.meosShelfHeadAt(D, h), '★v5.1.1434 日記の開始の外側の線に着地= 上に点線を足して棚(帯はそのまま)', { n0, n: lines.length, l: lines.slice(h, h + 4), h1 });
      ok(nos0 === (h !== 0) && T.meosBandOuterNoShelf(D, h + 1) === false, '★v5.1.1435/1437 外側の線= ツールバーが無い時だけ「Raw にせずツールバー」(ファイルの1行目の帯は出さない= ふつうに Raw)', { nos0, after: T.meosBandOuterNoShelf(D, h + 1) });
      ed.selection = new stub.Selection(h + 1, 0, h + 1, 0); const dr = await T.meosBandDropTempShelf(ed, h + 1); const R2 = T.meosRule3Heads(D), h2 = Array.from(R2).filter(x => R2.role.get(x) === 9)[0];
      ok(dr === true && lines.length === n0 && h2 === h, '★v5.1.1439 ツールバーが在る外側の線を押した= 一時の点線を消す(帯は元の行)', { dr, n: lines.length, n0, h2 }); }
    require('fs').writeFileSync(require('path').join(process.env.SCR || '/tmp', 'newmd9.md'), txt); }
  console.log(ng ? 'NG ' + ng : '全項目 PASS'); process.exit(ng ? 1 : 0);
})();
