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
const TMP = path.join(require('os').tmpdir(), 'meos_check_sigcyc_' + process.pid + '.js');
fs.writeFileSync(TMP, fs.readFileSync(SRC, 'utf8') + '\nmodule.exports.__t = { meosSigPut, meosSigLabels, meosSigParse, meosSigOwn, meosSigList, meosPzSigWatch, meosPuzzleFSet, meosSigDelete, cycleCurrentMembrane, meosApplyTimerLineDecorations, meosStopBtnSpots, collectPairs, meosRule3Heads, meosFofChipClick, meosDiaTodayRange, makeDecorations, applyPrettyLabels, meosPuzzleFSet, meosSigBoomCol, setCtx: (c) => { extensionContext = c; } };\n', 'utf8');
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
const n = new Date(), id = '12/11F 2026'.replace('12/11F 2026', (n.getMonth() + 1) + '/' + n.getDate() + 'F ' + n.getFullYear());
const U = (k) => '<!-- Mew!UFC ' + k + ' -->', ST = '<!-- {* 🚦mT=T_20261211S100000JST // Last place in today’s diary *} -->';
const M = (x, n) => '<!-- {* ' + x + 'mCN=' + n + ' // *} -->', PM = (x, n) => '<!-- {* ' + x + 'mP5=c_2026121' + n + 'F100000JST // 章 *} -->';
const lines = ['頭', U('==='), U('==='), U('-.-'), M('▼', id), U('---'), '今日1', M('▼', '子A'), U('---'), '子1', '子2', '', U('---'), M('▲', '子A'), '今日2', '', U('---'), M('▲', id), '外', U('-.-'), U('==='), U('==='),
  U('〜〜〜'), U('-.- // CerebralCortex_20261211F'), U('-.-'), '', '脳1', M('▼', '子B'), U('---'), 'B1', 'B2', '', U('---'), M('▲', '子B'), '脳2', '', U('-.-'), U('-.- // CerebralCortex_20261211F'), U('〜〜〜'),
  PM('▼', 1), U('---'), 'P1行', M('▼', '子C'), U('---'), 'C1', '', U('---'), M('▲', '子C'), 'P2行', '', U('---'), PM('▲', 2), '終'];
const ed = makeEditor(lines); Object.defineProperty(ed.document, 'lineCount', { get: () => lines.length }); ed.revealRange = () => { };
ed.edit = async (fn) => { const ops = []; fn({ delete: (r) => ops.push(r) }); for (const r of ops) lines.splice(r.start.line, r.end.line - r.start.line); ed.document.version++; return true; };
stub.workspace.applyEdit = async (we) => { for (const o of we.ops) { if (o[0] === 'd') lines.splice(o[1].start.line, 1); else lines.splice(o[1].line, 0, ...o[2].replace(/\n$/, '').split('\n')); } ed.document.version++; return true; };
const fire = (l, c, kind) => { const p = new Position(l, c), s = new stub.Selection(p, p); ed.selection = s; ed.selections = [s]; T.meosFofChipClick({ textEditor: ed, selections: [s], kind }); };
stub.window.activeTextEditor = ed; stub.window.showTextDocument = async (d, o) => { const p = o.selection.active; fire(p.line, p.character, 3); return ed; };
const W = () => new Promise(r => setTimeout(r, 450)), find = (x) => lines.findIndex(t => t.indexOf(x) >= 0), cur = () => lines[ed.selection.active.line], S = () => lines[find('🚦') - 1];
const press = async (w) => { if (w === 'sig') { const l = find('🚦'); fire(l, lines[l].indexOf('🚦') + 2, 2); } else { const b = find(w) + (w === '▼' ? 1 : -1); fire(b, 6, 2); } await W(); };
const D = ed.document, lab = (x) => { const l = find(x); return T.meosSigLabels(D, l, null).map(q => q.t).join(' '); };
(async () => {
  T.meosPuzzleFSet(D, 5, 'c_20261211F100000JST');
  ok(lab('今日1') === 'D1 Ⓣ' && lab('子1') === 'D1 Ⓣ C', '★v5.1.1321 今日の日記= D1 Ⓣ・その中の膜= D1 Ⓣ C', [lab('今日1'), lab('子1')]);
  ok(lab('脳1') === 'CL' && lab('B1') === 'CL C', '★左脳= CL・その中の膜= CL C', [lab('脳1'), lab('B1')]);
  ok(lab('P1行') === 'P5' && lab('C1') === 'P5 C' && lab('頭') === '', '★パズル= P5・その中の膜= P5 C・膜の外= 無し', [lab('P1行'), lab('C1')]);
  const jump = async (x) => { T.meosPzSigWatch({ textEditor: ed, selections: [ed.selection], kind: 2 }); const put = () => { const p = new Position(find(x), 0), s = new stub.Selection(p, p); ed.selection = s; ed.selections = [s]; }; put(); T.meosPzSigWatch({ textEditor: ed, selections: [ed.selection], kind: undefined }); await new Promise(r => setTimeout(r, 200)); put(); await new Promise(r => setTimeout(r, 1200)); };
  const sigs = () => T.meosSigList(D).map(q => q.k + (q.k === 'O' ? q.name.slice(0, 2) : '') + '@' + lines[q.line - 1]).join(' ');
  fire(0, 0, 1); await jump('頭'); await jump('B1'); ok(sigs() === 'C@B1', '★膜へ飛んで入る= C の🚦', sigs());
  const tap = async (l, c) => { fire(l, c, 2); await W(); }, sl = () => { const q = T.meosSigList(D).find(q => q.k === 'C'); return [q.line, q.c6]; };
  { const [l, c] = sl(); await tap(l, c + 4); ok(cur() === 'B1', '★v5.1.1296: 途中の C→ 先頭', [cur(), ed.selection.active.line]); }
  { ed.__calls.length = 0; T.meosApplyTimerLineDecorations(ed); const g = []; for (const c of ed.__calls) for (const it of c.items) { const b = it.renderOptions && it.renderOptions.before; if (b && b.contentText === 'C') g.push(it.range.start.line); } ok(g.length === 1 && g[0] === find('▼mCN=子B') + 1, '★v5.1.1290: 着いた頭にだけ札(尻尾は出さない)', g); }
  await tap(find('▼mCN=子B') + 1, 9); ok(cur() === '' && ed.selection.active.line === find('▲mCN=子B') - 2, '★v5.1.1296: 先頭の線の C(2つ目の札)→ 末尾', cur());
  { const [l, c] = sl(); await tap(l, c + 2); ok(ed.selection.active.line === find('⚪') + 1 && ed.selection.active.line < find('脳1') && lines.filter(t => /⚪/.test(t)).length === 2, '★v5.1.1296: 途中の CL→ 左脳の先頭(内側に線が2本入る)', [cur(), ed.selection.active.line, lines]); }
  await jump('C1'); ok(sigs() === 'OCL@脳2 C@C1' || /^OCL@.* C@C1$/.test(sigs()), '★別の膜へ飛ぶと C は付いてくる・左脳には CL が残る', sigs());
  { const sg = T.meosSigList(D).find(q => q.k === 'C'), w = find('▲mCN=子C') - 3; lines.splice(w + 1, 0, 'C2'); D.version++; const p = new Position(find('C2'), 1); ed.selection = new stub.Selection(p, p);
    await T.meosSigDelete(ed, T.meosSigList(D).find(q => q.k === 'C').line, { uri: D.uri.toString(), a: p, b: p }); await W();
    const n = T.meosSigList(D).filter(q => q.k === 'C'); ok(n.length === 1 && lines[n[0].line - 1] === 'C2', '★v5.1.1290: 途中の🚦を×= カーソルの行へ移る', sigs()); }
  { const p = new Position(find('C2'), 0); ed.selection = new stub.Selection(p, p); const seq = []; for (let k = 0; k < 3; k++) { await T.cycleCurrentMembrane(ed); await W(); seq.push(ed.selection.active.line); }
    const e1 = find('▲mCN=子C') - 2; ok(seq[0] === find('▼mCN=子C') + 2 && seq[1] === e1 && lines[seq[2] + 1].indexOf('🚦mC') >= 0, '★v5.1.1296: Current Me= 🚦と同じ巡回(途中→先頭→末尾→🚦)', [seq, e1, sigs()]); }
  await jump('頭'); ok(!/ C@/.test(sigs()), '★膜の外へ飛べば C は消える', sigs());
  { const pz = () => T.meosSigList(D).filter(q => q.k === 'P').map(q => lines[q.line - 1]).join(',');   // ★v5.1.1297: 🚦が既にあっても、ワープで出た場所へ移す
    await jump('P1行'); await jump('頭'); const a = pz(); await jump('P2行'); await jump('今日1'); const b = pz();
    ok(a === 'P1行' && b === 'P2行', '★v5.1.1297: P の膜をワープで出る= 出た場所へ🚦(既にあっても移す)', [a, b]);
    const sg = T.meosSigList(D).find(q => q.k === 'P'); fire(0, 0, 1); await jump('C1'); fire(sg.line, 0, 1); await tap(sg.line, sg.c6 + 2); const top = ed.selection.active.line; await jump('今日1');
    ok(pz() === lines[find('🚦mP') - 1] && pz() !== lines[top] && T.meosSigList(D).filter(q => q.k === 'P').length === 1, '★v5.1.1297: 巡回で先頭に着いただけの所から出ても🚦は動かない', [pz(), lines[top]]); }
  if (typeof T.meosSigPut === 'function') { const c1 = find('C1'); lines.splice(c1 + 1, 0, PM('🚦', 9).replace('mP5=c_20261219F100000JST // 章', 'mP5=c_20261219F100000JST //')); D.version++; const n0 = T.meosSigList(D).length;
    await T.meosSigPut(D, 'C', '', c1 + 2, ed); ok(T.meosSigList(D).length === n0, '★v5.1.1332 すぐ上の🚦(P5 C)が C も兼ねる= C の🚦をもう1本書かない', T.meosSigList(D).map(q => q.k + '@' + q.line)); }
  else ok(false, 'meosSigPut が試験から見えない', '');
  { for (const q of T.meosSigList(D).map(q => q.line).sort((x, y) => y - x)) lines.splice(q, 1); lines.push('', M('▼', '空'), 'X1', 'X2', 'X3', M('▲', '空'), '尾'); D.version++;
    fire(0, 0, 1); await jump('X2'); await new Promise(r => setTimeout(r, 1000)); const q0 = T.meosSigList(D).find(q => q.k === 'C'); fire(find('X2'), 0, 1);
    if (q0) { await tap(q0.line, q0.c6 + 2); await new Promise(r => setTimeout(r, 1500)); const tl = T.meosSigList(D).find(q => /^tmp/.test(q.name));
      ok(cur() === 'X1' && tl && tl.line === find('X1') + 1, '★v5.1.1333 線の無い膜の頭に着いた= すぐ下に仮の🚦', [cur(), sigs()]);
      if (tl) { await tap(tl.line, tl.c6 + 2); await new Promise(r => setTimeout(r, 1500)); ok(cur() === 'X3' && !T.meosSigList(D).some(q => /^tmptop/.test(q.name)), '★v5.1.1333 仮の🚦の C= 尻尾へ(頭の仮の🚦は消える)', [cur(), sigs()]);
        const t2 = T.meosSigList(D).find(q => /^tmp/.test(q.name)); if (t2) { await tap(t2.line, t2.c6 + 2); await new Promise(r => setTimeout(r, 1500)); ok(cur() === 'X2' && !T.meosSigList(D).some(q => /^tmp/.test(q.name)), '★v5.1.1333 尻尾の仮の🚦の C= 🚦へ戻る・仮は消える', [cur(), sigs()]); } else ok(false, '尻尾の仮の🚦が無い', sigs()); } }
    else ok(false, '空の膜に C の🚦が立たない', sigs()); }
  console.log(ng ? 'NG ' + ng : '全項目 PASS'); process.exit(ng ? 1 : 0);
})();
