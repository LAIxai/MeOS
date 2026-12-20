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
const TMP = path.join(require('os').tmpdir(), 'meos_check_melink_' + process.pid + '.js');
fs.writeFileSync(TMP, fs.readFileSync(SRC, 'utf8') + '\nmodule.exports.__t = { meosMemOuterAt, meosMembraneLayerAtLine, meosMewLayAt, meosMewSignVisible, meosMewLayerCursor, meosMembraneLayerEdits, meosMembraneLayer, meosShelfHeadAt, meosShelfHeads, meosNoShelfLine, meosSigOutsideWall, meosNoteMembraneNameEdit, meosNameWatchShift, getNameWatch: () => _meosNameWatch, setNameWatch: (v) => { _meosNameWatch = v; }, meosSigInLocked, meosAccessRename, meosApplyMembraneNameEdit, getMeAccessMap, meosApplyMeLinkDecorations, meosWeightAtStop, meosWeightSvgUrl, meosAccessToBadgeNP, meosBadgeExpTokens, parseMstatBadgeFromText, formatMstatBadge, meosAccessBadgeEdits, bumpMeAccess, desiredMstatForFoldState, meosMeLinkTableAt, MEOS_TBL_BTN_LINE, setDbg: (f) => { meosDbg = f; }, meosMeLinkPasteFix, setCopied: (v) => { _meosMeLinkCopied = v; }, meosMeLinkPasteLines, meosLineEndLinks, _fcLinksFor, meosStopLinkSpot, MEOS_LINK_STOP_COL, meosStopLinkName, meosMeLinkText, meosFileMeParse, meosLinkTargetIsFile, meosStopBtnSpots, buildMembraneOpenLine, meosNewMembraneCloseBlock, setLit: (v) => { _meosStopLit = v; }, meosOrganAutoInsert, meosTimerDbMovePlan, meosTimerDbLineOf, meosNewMdAddTimerDb, createNewMdFile, meosNewMdDiarySample, meosNewMdBand, meosDiaryRange, meosOrganRRange, meosOrganHeads, meosDiaTodayRange, meosSigLabels, MEOS_TIMER_DB_PREFIX, meosSigPut, meosSigLabels, meosSigParse, meosSigOwn, meosSigList, meosPzSigWatch, meosPuzzleFSet, meosSigDelete, cycleCurrentMembrane, meosApplyTimerLineDecorations, meosStopBtnSpots, collectPairs, meosRule3Heads, meosFofChipClick, meosDiaTodayRange, makeDecorations, applyPrettyLabels, meosPuzzleFSet, meosSigBoomCol, setCtx: (c) => { extensionContext = c; } };\n', 'utf8');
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

Object.assign(stub, { TextEditorSelectionChangeKind: { Keyboard: 1, Mouse: 2, Command: 3 }, TextEditorRevealType: { Default: 0, InCenter: 2 },
  Selection: class { constructor(a, b, c, d) { if (typeof a === 'number') { a = new Position(a, b); b = new Position(c, d); } this.anchor = this.start = a; this.active = this.end = b; this.isEmpty = a.line === b.line && a.character === b.character; } } });
(async () => {
  const L = ['# t', '', '<!-- {* ▼mCN=Memo_20261214M150000JST // test *} -->', '<!-- Mew!UFC --- -->', 'body', '<!-- Mew!UFC --- -->', '<!-- {* ▲mCN=Memo_20261214M150000JST *} -->', '<!-- Mew!FC mCN (📊⊕0+0D0B) -->', ''];
  const ed = makeEditor(L), D = ed.document;
  ok(T.meosStopLinkName(D, 3) === 'Memo_20261214M150000JST', '★v5.1.1340 開始膜の下の線= 膜名', T.meosStopLinkName(D, 3));
  ok(T.meosStopLinkName(D, 5) === '', '★v5.1.1340 中の線(開始膜の下でない)= 無し', T.meosStopLinkName(D, 5));
  const tx = T.meosMeLinkText(D, 'Memo_20261214M150000JST');
  ok(tx === '[Memo_20261214M150000JST](\u{1F47B})\n<!-- Mew!FC [](/check' + D.uri.fsPath.replace(/\D/g, '') + '.md#Memo_20261214M150000JST)(0)(/)//[]tip= -->', '★v5.1.1341 リンクの形= 本文 [膜名](👻)・行先は真下の FC [](場所#膜名)', tx);
  const fm = T.meosFileMeParse('~/Diary/My diary ①.md#New note_20261214M144405JST');
  ok(fm && fm.file === '~/Diary/My diary ①.md' && fm.name === 'New note_20261214M144405JST', '★v5.1.1340 読む= ファイルと膜名に分ける', fm);
  ok(!T.meosLinkTargetIsFile(D, '~/a/b.md#X_1') && T.meosLinkTargetIsFile(D, '~/a/b.md'), '★v5.1.1340 ファイル#膜名は MeOS が飛ぶ・素のファイルは VS Code', 0);
  const sp = T.meosStopLinkSpot(D, 3, null); ok(sp && sp.col === 9 && T.MEOS_LINK_STOP_COL === 9 && sp.name === 'Memo_20261214M150000JST', '★v5.1.1341 開始膜の下の線= 常時の🔗(押す桁9)', sp);
  ok(!T.meosStopLinkSpot(D, 5, null), '★v5.1.1341 中の線には🔗なし', 0);
  T.setLit({ key: D.uri.toString() + ' 3' }); const sb = T.meosStopBtnSpots(D, 3, null);
  ok(sb && sb.del === 4 && !(sb.lk > 0) && sb.gap === 5, '★v5.1.1341 濃い間の×の右の🔗はやめた(札は今まで通り)', sb);
  T.setLit(null); const sp2 = T.meosStopLinkSpot(D, 3, null); ok(!!sp2, '★v5.1.1341 濃く出ていなくても🔗', sp2);
  { const ed3 = makeEditor(['x', '[Memo_1](\u{1F47B})', '<!-- Mew!FC [](~/My Docs/a b.md#Memo_1)(0)(/)//[]tip= -->', '']); const bs = T.meosLineEndLinks(ed3.document.lineAt(1).text, T._fcLinksFor(ed3.document, 1));
    ok(bs.length === 1 && bs[0].target === '~/My Docs/a b.md#Memo_1' && bs[0].label === 'Memo_1' && T.meosFileMeParse(bs[0].target).name === 'Memo_1', '★v5.1.1341 貼った2行= 行先(空白入りの場所でも)を FC から引ける', bs); }
  const ed2 = makeEditor(L); T.meosApplyTimerLineDecorations(ed2); const pics = ed2.__calls.filter(c => c.items.some(it => it.renderOptions && it.renderOptions.before && /left: 49ch/.test(it.renderOptions.before.textDecoration || '')));
  ok(pics.length === 1 && pics[0].items.length === 1 && pics[0].items[0].range.start.line === 3 && pics[0].items[0].range.start.character === 9, '★v5.1.1341 描く= 線(4行目)の桁9に🔗の絵', pics.map(c => c.items.map(i => i.range)));
  { const B = '[M_1](\u{1F47B})', F = '<!-- Mew!FC [](/a b.md#M_1)(2)(/)//[]tip= -->';
    const r1 = T.meosMeLinkPasteLines(['前の文' + B, F + 'こうなる。', 'next'], 0, 3, B, F);
    ok(r1 && r1.lines.join('|') === '前の文' + B + 'こうなる。|' + F && r1.to === 1 && r1.caret === 3 + B.length, '★v5.1.1342 文の途中に貼った= 残りを本文へ戻し FC は次の行', r1);
    ok(T.meosMeLinkPasteLines([B, F, 'next'], 0, 0, B, F) === null, '★v5.1.1342 空行に貼った= そのまま', 0);
    const H = '<!-- Mew!FC == (白/黄) -->', K = '<!-- Mew!FC [](X_9)(0)(/)//[]tip= -->';
    const r2 = T.meosMeLinkPasteLines(['==a== [x](\u{1F47B}) と' + B, F + ' 後', H, K, 'next'], 0, ('==a== [x](\u{1F47B}) と').length, B, F);
    ok(r2 && r2.lines.join('|') === ['==a== [x](\u{1F47B}) と' + B + ' 後', H, K, F].join('|') && r2.to === 3, '★v5.1.1342 前にリンクが在る= その箱の後ろへ', r2);
    const r3 = T.meosMeLinkPasteLines(['前' + B, F + ' [y](\u{1F47B}) 後', K, 'next'], 0, 1, B, F);
    ok(r3 && r3.lines.join('|') === ['前' + B + ' [y](\u{1F47B}) 後', F, K].join('|'), '★v5.1.1342 後ろにリンクが在る= その箱の前へ', r3); }
  { // ★v5.1.1344 表のセルに貼った= 箱は表の後ろの FC 群へ(v5.1.918 と同じ口)
    const B = '[M_1](\u{1F47B})', F = '<!-- Mew!FC [](/a b.md#M_1)(2)(/)//[]tip= -->', CP = B + '\n' + F;
    const H = '<!-- Mew!FC [](X_9)(0)(/)//[]tip= -->';
  for (const tbl of [0, 1, 2]) {
    const cur = tbl === 2 ? ['x', '| <!--🤝→2--> |  |  |', '|-|-|-|', '|  |  | <!--🤝↓2--> |', '|  | 2 |  |', T.MEOS_TBL_BTN_LINE, '', 'end'] : tbl ? ['x', '| <!--🤝→2--> | b |', '|-|-|', '| [p](\u{1F47B}) | <!--🤝↓2--> |', '| 2 | 3 |', H, T.MEOS_TBL_BTN_LINE, '', 'end'] : ['x', '| a | b |', '| --- | --- |', '| [p](\u{1F47B}) | 1 |', '| 2 | 3 |', H, '', 'end'];
    const ed = makeEditor(cur), doc = ed.document;
    const apply = (edits) => { edits.sort((a, b) => (b.s.line - a.s.line) || (b.s.character - a.s.character));
      for (const e of edits) { const m = cur[e.s.line].slice(0, e.s.character) + e.t + (cur[e.e.line] || '').slice(e.e.character); cur.splice(e.s.line, e.e.line - e.s.line + 1, ...m.split('\n')); }
      doc.lineCount = cur.length; doc.version++; };
    ed.edit = (fn) => { const E = []; fn({ insert: (p, t) => E.push({ s: p, e: p, t }), delete: (r) => E.push({ s: r.start, e: r.end, t: '' }), replace: (r, t) => E.push({ s: r.start, e: r.end, t }) }); apply(E); return Promise.resolve(true); };
    stub.WorkspaceEdit = class { constructor() { this.E = []; } insert(u, p, t) { this.E.push({ s: p, e: p, t }); } delete(u, r) { this.E.push({ s: r.start, e: r.end, t: '' }); } replace(u, r, t) { this.E.push({ s: r.start, e: r.end, t }); } };
    stub.workspace.applyEdit = (we) => { apply(we.E); return Promise.resolve(true); };
    stub.window.visibleTextEditors = [ed];
    // 4行目(| 2 | 3 |)の「2」の後ろに貼った
    const before = cur.slice(); const c0 = 3; const row = cur[4]; cur.splice(4, 1, row.slice(0, c0) + B, F + row.slice(c0)); doc.lineCount = cur.length; doc.version++;
    T.setCopied(tbl === 2 ? '' : CP);   /* v5.1.1347: 3つ目は控え無し(起動し直した後)でも形で見分ける */ if (process.env.DBG) T.setDbg((m) => console.log('DBG', m));
    await T.meosMeLinkPasteFix({ document: doc, contentChanges: [{ text: CP, range: new Range(4, c0, 4, c0) }] });
    const want = cur.slice(0, 4).concat([row.slice(0, c0) + B + row.slice(c0)]);
    ok(cur.slice(0, 5).join('|') === want.join('|'), '★v5.1.1344 表に貼った= 行は1行に戻る(表は割れない)', cur);
    const fcs = cur.slice(5).filter(t => /Mew!FC/.test(t)).join('');
    { const exp = before.slice(); exp[4] = row.slice(0, c0) + B + row.slice(c0); let at = 5; while (/^<!-- Mew!FC/.test(exp[at] || '') && !/\[\]\(/.test('')) { if (/\[\]\(/.test(exp[at])) { at++; continue; } at++; } exp.splice(at, 0, F);
      ok(cur.join('|') === exp.join('|') && !cur.some(t => / not /.test(t)), '★v5.1.1348 切り取って1行足すだけ(not を作らない・ほかの行は触らない)' + (tbl === 2 ? '(▦の手前)' : ''), cur); }
    ok((tbl === 2 ? cur.slice(5).some(t => t === F) && cur.indexOf(T.MEOS_TBL_BTN_LINE) > cur.indexOf(F) : fcs.indexOf('X_9') >= 0 && fcs.indexOf('#M_1') > fcs.indexOf('X_9')) && !cur.slice(0, 5).some(t => /Mew!FC/.test(t)) && (!tbl || cur.indexOf(T.MEOS_TBL_BTN_LINE) >= 0), '★v5.1.1344 箱は表の後ろの FC 群の2番目' + (tbl === 2 ? '(🤝の表＋▦の線= 箱は自分の行・▦は別の行で残る)' : tbl ? '(▦の線と🤝のある表)' : ''), cur.slice(5));
  } }
  { const g = '\u{1F47B}', ls = ['x', '| a | b |', '|-|-|', '| [p](' + g + ') | [M](' + g + ') [q](' + g + ') |', '<!-- Mew!FC [](P_1)(0)(/)//[]tip= -->', '<!-- Mew!FC == (白/黄) -->', '<!-- Mew!FC [](Q_1)(0)(/)//[]tip= -->', '<!-- Mew!UFC ... 🚫 -->', 'end'];
    const c0 = ls[3].indexOf('[M]');
    ok(T.meosMeLinkTableAt(ls, 3, c0) === 6, '★v5.1.1348 前のリンク(p)の箱の後ろ・後ろのリンク(q)の箱の前へ', T.meosMeLinkTableAt(ls, 3, c0));
    ok(T.meosMeLinkTableAt(ls, 3, ls[3].length) === 7, '★v5.1.1348 一番後ろ= FC 行の最後の後ろ(▦の手前)', T.meosMeLinkTableAt(ls, 3, ls[3].length)); }
  { // ★v5.1.1350: 控えが空('')で字を消した(貼った字 '')= 何もしない(行の残りを消して次の行を繋いでいた)
    const cur = ['<!-- 頭 -->', 'abc▼def', 'ghi', '<!-- Mew!FC == (白/黄) -->', 'end'], ed = makeEditor(cur), doc = ed.document, before = cur.join('|');
    let n = 0; stub.workspace.applyEdit = () => { n++; return Promise.resolve(true); }; stub.window.visibleTextEditors = [ed];
    T.setCopied(''); await T.meosMeLinkPasteFix({ document: doc, contentChanges: [{ text: '', range: new Range(1, 3, 1, 4) }] });
    T.setCopied(''); await T.meosMeLinkPasteFix({ document: doc, contentChanges: [{ text: 'x', range: new Range(1, 3, 1, 3) }] });
    ok(n === 0 && cur.join('|') === before, '★v5.1.1350 控えが空で字を消した/打った= 何もしない', n); }
  { // ★v5.1.1352: アクセス回数→バッジ(Cmd+S の時)・開いても数えない
    const cur = ['x', '<!-- {* ▼mCN=name_20261212s132056JST // comment1 *} -->', '<!-- Mew!UFC --- ⚪ -->', 'a', '<!-- Mew!UFC --- -->', '<!-- {* ▲mCN=name_20261212s132056JST // comment2 *} -->', '<!-- Mew!FC mCN (📊⊕0+0D-3Y) -->', 'end'];
    const ed = makeEditor(cur), doc = ed.document;
    ok(T.meosAccessBadgeEdits(doc).length === 0, '★v5.1.1352 数えていない膜のバッジは触らない', 0);
    for (let i = 0; i < 3; i++) T.bumpMeAccess(doc, 'name_20261212s132056JST');
    const E = T.meosAccessBadgeEdits(doc);
    ok(E.length === 1 && E[0].range.start.line === 6 && E[0].newText === '(📊⊕3+0D-3Y)', '★v5.1.1352 数えた膜= ▲の下のバッジに 3 を書く', E.map(e => [e.range.start.line, e.newText]));
    ok(T.meosAccessBadgeEdits(doc).length === 0, '★v5.1.1352 書いたら控えは空(2度書かない)', 0);
    const d = T.desiredMstatForFoldState('<!-- Mew!FC mCN (📊⊖4+0D-3Y) -->', false);
    ok(d && d.formatted === '(📊⊕4+0D-3Y)', '★v5.1.1352 開いても数は増えない(⊖→⊕だけ)', d && d.formatted); }
  { // ★v5.1.1353: 100以上は 10↑k(丸めた値)・D の前に空白・開閉で形が崩れない・↑の後ろの k だけ上付き
    const f = (a) => { const np = T.meosAccessToBadgeNP(a); return T.formatMstatBadge({ symbol: '⊕', hasIcon: true, n: np.n, pow: np.pow, exp: np.exp, depthText: 'D-3', colorCode: 'Y' }); };
    ok(f(99) === '(📊⊕99+0D-3Y)' && f(100) === '(📊⊕10↑2 D-3Y)' && f(2600) === '(📊⊕10↑3 D-3Y)' && f(99999) === '(📊⊕10↑4 D-3Y)', '★v5.1.1353 99=そのまま/100=10↑2/2600=10↑3/99999=10↑4', [f(99), f(100), f(2600), f(99999)]);
    const b = T.parseMstatBadgeFromText('<!-- Mew!FC mCN (📊⊕10↑3 D-3Y) -->');
    ok(b && b.exp === 3 && b.n === 1000 && b.depth === -3 && b.colorCode && T.formatMstatBadge(b) === '(📊⊕10↑3 D-3Y)', '★v5.1.1353 読んで書き戻すと同じ形', b && T.formatMstatBadge(b));
    const d = T.desiredMstatForFoldState('<!-- Mew!FC mCN (📊⊖10↑3 D-3Y) -->', false);
    ok(d && d.formatted === '(📊⊕10↑3 D-3Y)', '★v5.1.1353 開閉で 10↑3 が崩れない', d && d.formatted);
    const L = '<!-- Mew!FC mCN (📊⊕10↑3 D-3Y) -->', tk = T.meosBadgeExpTokens(L);
    ok(tk.length === 1 && L.slice(tk[0].hides[0][0], tk[0].hides[0][1]) === '↑' && L.slice(tk[0].opStart, tk[0].opEnd) === '3', '★v5.1.1353 コメントの中でも ↑ を隠し 3 だけ上付き', tk);
    ok(T.meosBadgeExpTokens('<!-- Mew!FC mCN (📊⊕3+0D-3Y) -->').length === 0, '★v5.1.1353 小さい数のバッジは触らない', 0); }
  { // ★v5.1.1354: 分銅= ▼の真下・▲の真上の線にアクセス回数(どちらも同じ膜の数)
    const cur = ['x', '<!-- {* ▼mCN=wt_20261215t000552JST // c1 *} -->', '<!-- Mew!UFC --- ⚪ -->', 'a', '<!-- Mew!UFC --- -->', '<!-- {* ▲mCN=wt_20261215t000552JST // c2 *} -->', '<!-- Mew!FC mCN (📊⊕0+0D-3Y) -->', '<!-- Mew!UFC --- -->', 'end'];
    const ed = makeEditor(cur), doc = ed.document, W = (i) => T.meosWeightAtStop(doc, i, cur[i]);
    ok(W(2) === null && W(4) === null, '★v5.1.1354 数えていない膜は分銅を出さない', [W(2), W(4)]);
    for (let i = 0; i < 150; i++) T.bumpMeAccess(doc, 'wt_20261215t000552JST');
    const a = W(2), b = W(7);
    ok(a && b && a.base === '10' && a.sup === '2' && b.base === '10' && b.sup === '2', '★v5.1.1354/1488 ▼の下(外側の線が無い)と、▲の外側の線に 10↑2', [a, b]);
    ok(W(4) === null && W(3) === null, '★v5.1.1354 膜の境でない線/本文には出ない', [W(4), W(3)]);
    ok(/^data:image\/svg\+xml;base64,/.test(T.meosWeightSvgUrl(a)), '★v5.1.1354 分銅の絵', 0);
    T.meosApplyTimerLineDecorations(ed); const u = T.meosWeightSvgUrl(a), at = []; for (const c of ed.__calls) for (const it of c.items) { const td = it.renderOptions && it.renderOptions.before && it.renderOptions.before.textDecoration || ''; if (td.indexOf(u) >= 0) at.push(it.range.start.line); }
    ok(at.join() === '2,7', '★v5.1.1354/1488 描く口= 行2と外側の行7に分銅', at); }
  { // ★v5.1.1488: 分銅と🔗は外側の線・棚はさらに外側に点線2本
    const id = 'ot_20261220S170300JST', O = '<!-- {* ▼mCN=' + id + ' // c1 *} -->', C = '<!-- {* ▲mCN=' + id + ' // c2 *} -->', H = '<!-- Mew!UFC --- -->', I = '<!-- Mew!UFC -..- -->', D2 = '<!-- Mew!UFC ... \u26aa -->', mk = (l) => makeEditor(l).document, hd = (d) => d.getText().split('\n').map((_, i) => i).filter(i => T.meosShelfHeadAt(d, i));
    const d = mk(['x', H, O, I, 'a', I, C, '<!-- Mew!FC mCN (⊕0+0) -->', H, 'y']); for (let i = 0; i < 12; i++) T.bumpMeAccess(d, id); const W = (q, i) => !!T.meosWeightAtStop(q, i, '');
    ok([1, 3, 5, 8].map(i => W(d, i)).join() === 'true,false,false,true', '★1488 分銅= 外側の2本だけ', [1, 3, 5, 8].map(i => W(d, i)));
    ok(T.meosStopLinkName(d, 1) === id && T.meosStopLinkName(d, 3) === '' && T.meosStopLinkSpot(d, 1, null), '★1488 🔗= 外側の線');
    const e = mk(['x', D2, D2, H, O, I, 'a', I, C, H, D2, D2, 'y']); for (let i = 0; i < 12; i++) T.bumpMeAccess(e, id); ok(hd(e).join() === '1,10' && T.meosShelfHeads(e).join() === '1,10', '★1488 棚= 外側の線のさらに外の点線2本', [hd(e), T.meosShelfHeads(e)]);
    ok(T.meosStopLinkName(e, 3) === id && T.meosStopLinkSpot(e, 3, null) && W(e, 3) && W(e, 9), '★1488 棚が出ていても外側の線に🔗と分銅');
    const f = mk(['x', H, H, O, I, 'a', I, C, 'y']); for (let i = 0; i < 12; i++) T.bumpMeAccess(f, id); ok(hd(f).join() === '1' && W(f, 4) && !W(f, 2), '★1488 常設の棚(2本線)のすぐ下の膜= 今まで通り内側', [hd(f), W(f, 4), W(f, 2)]);
    const id2 = id.replace('ot', 'ou'), g = mk([H, O, I, 'a', I, C, H, O.replace(id, id2), I, 'b', I, C.replace(id, id2), H]); for (let i = 0; i < 12; i++) T.bumpMeAccess(g, id); for (let i = 0; i < 3; i++) T.bumpMeAccess(g, id2); ok(T.meosWeightAtStop(g, 6, '').base === '3' && W(g, 4) && !W(g, 8), '★1488 2つの膜の間の1本= 次の膜の物・前の膜の分銅は内側に残る', [T.meosWeightAtStop(g, 6, ''), W(g, 4)]);
    ok(T.meosMemOuterAt(mk(['===', '<!-- Mew!UFC === -->', O, 'x', C]), 1) === 1 && !T.meosMemOuterAt(mk(['a', D2, O, 'x', C]), 1), '★1488 外側= 二重実線も・点線は違う'); }
  { // ★v5.1.1355: 膜リンクの後ろに小さな分銅(表の外だけ・数えた膜だけ・URL には出さない)
    const id = 'lk_20261215t001216JST', cur = ['x', '<!-- {* ▼mCN=' + id + ' // c1 *} -->', 'a', '<!-- {* ▲mCN=' + id + ' // c2 *} -->',
      '行く[重い]()と[軽い]()', '<!-- Mew!FC [](' + id + ')(0)(/)//[]tip= -->', '<!-- Mew!FC [](nobody_20261215t000000JST)(0)(/)//[]tip= -->',
      '素の[行く](' + id + ') と [外](https://example.com/a.md)', '| [表](' + id + ') | b |', '|-|-|', 'end'];
    const ed = makeEditor(cur), doc = ed.document; ed.selections = [new stub.Selection(0, 0, 0, 0)]; ed.selection = ed.selections[0];
    for (let i = 0; i < 2600; i++) T.bumpMeAccess(doc, id);
    cur.push('[幽霊](\u{1F47B})', '<!-- Mew!FC [](' + doc.fileName + '#' + id + ')(2)(/)//[]tip= -->', '[他](\u{1F47B})', '<!-- Mew!FC [](/nowhere/z.md#' + id + ')(2)(/)//[]tip= -->'); doc.lineCount = cur.length;
    T.meosApplyMeLinkDecorations(ed); const got = []; for (const c of ed.__calls) for (const it of c.items) { const bf = it.renderOptions && it.renderOptions.before; if (bf && /svg\+xml/.test(bf.textDecoration || '') && it.range.isEmpty !== false) got.push(it.range.start.line + ':' + cur[it.range.start.line].slice(0, it.range.start.character).replace(/^.*\[/, '[')); }
    ok(got.join() === '4:[重い](),7:[行く](' + id + '),11:[幽霊](\u{1F47B})', '★v5.1.1355/1356 分銅= リンクの右端(👻の後ろ)・行末形/素/ファイル#膜名(👻)・軽い/URL/表/別ファイルは出さない', got); }
  { // ★v5.1.1357: 膜名を変えたら回数を新しい名前へ(打ち替えの写しの口も)
    const o = 'DL_2020711s024025JST', n = 'DL_20260711s024025JST', cur = ['x', '<!-- {* ▼mCN=' + n + ' // c1 *} -->', 'a', '<!-- {* ▲mCN=' + o + ' // c2 *} -->', 'end'];
    const ed = makeEditor(cur), doc = ed.document; for (let i = 0; i < 30; i++) T.bumpMeAccess(doc, o);
    ed.edit = async (f) => { const R = []; f({ replace: (r, t) => R.push([r, t]) }); for (const [r, t] of R) { const L = cur[r.start.line]; cur[r.start.line] = L.slice(0, r.start.character) + t + L.slice(r.end.character); } return true; };
    stub.window.visibleTextEditors = [ed];
    await T.meosApplyMembraneNameEdit({ uri: String(doc.uri), openLine: 1, closeLine: 3, oldName: o, side: 'open' });
    const m = T.getMeAccessMap(doc);
    ok(cur[3].indexOf(n) >= 0 && m[n] === 30 && !(o in m), '★v5.1.1357 開始行で名前を打ち替え→ 閉じ行も揃い、回数 30 が新しい名前へ', [cur[3], m[n], m[o]]);
    ok(T.meosAccessRename(doc, 'nobody', 'x') === false && T.meosAccessRename(doc, n, n) === false, '★v5.1.1357 数えていない名前/同じ名前は何もしない', 0); }
  { // ★v5.1.1359: 鍵の掛かった膜の中には🚦を書かない(書くと保存の守りが止める)
    const id = 'eb_20261030F005459JST', cur = ['x', '<!-- {* ▼mCN=' + id + ' // c1 *} -->', '🛡️🔒MeOS-enc:v1 abc', '<!-- {* ▲mCN=' + id + ' // c2 *} -->', 'y', '<!-- {* ▼mCN=pl_20261030F005459JST // c1 *} -->', 'plain', '<!-- {* ▲mCN=pl_20261030F005459JST // c2 *} -->', 'end'];
    const ed = makeEditor(cur), doc = ed.document; let n = 0; stub.workspace.applyEdit = () => { n++; return Promise.resolve(true); };
    ok(T.meosSigInLocked(doc, 1) && T.meosSigInLocked(doc, 2) && !T.meosSigInLocked(doc, 3) && !T.meosSigInLocked(doc, 5) && !T.meosSigInLocked(doc, 6), '★v5.1.1359 鍵の膜の▼と暗号の行=中・▲と素の膜=外', 0);
    await T.meosSigPut(doc, 'C', '', 1, ed); ok(n === 0, '★v5.1.1359 鍵の膜の中へは🚦を書かない', n);
    await T.meosSigPut(doc, 'C', '', 6, ed); ok(n > 0, '★v5.1.1359 素の膜の中へは今まで通り書く(対照)', n); }
  { // ★v5.1.1360: 名前を揃える控えの行番号が、MeOS の足した/消した行でずれない・隣の膜の名前を写さない
    const R = '(伝達)楽天_20261030F005459JST', E = '伝達 eBANK_20261030F005459JST';
    const cur = ['x', '<!-- {* ▼mCN=' + R + ' // c1 *} -->', 'a', '<!-- {* ▼mCN=' + E + ' // c1 *} -->', '🔒MeOS-enc:v1 abc', '<!-- {* ▲mCN=' + E + ' // c2 *} -->', 'b', '<!-- {* ▲mCN=' + R + ' // c2 *} -->', 'end'];
    const ed = makeEditor(cur), doc = ed.document; doc.lineCount = cur.length;
    const before = cur.join('|');
    ed.edit = async (f) => { const Q = []; f({ replace: (r, t) => Q.push([r, t]) }); for (const [r, t] of Q) { const L = cur[r.start.line]; cur[r.start.line] = L.slice(0, r.start.character) + t + L.slice(r.end.character); } return true; };
    stub.window.visibleTextEditors = [ed];
    const at = (l) => { const p = new Position(l, 0); ed.selection = { active: p, anchor: p, start: p, end: p, isEmpty: true }; ed.selections = [ed.selection]; };
    at(3); T.setNameWatch(null); T.meosNoteMembraneNameEdit(ed); const w0 = T.getNameWatch();
    ok(w0 && w0.openLine === 3 && w0.closeLine === 5, '★v5.1.1360 eBANK の開始行で控える', w0);
    // MeOS が閉じ膜の上(行5の頭)に点線を2本足す→ 消す
    cur.splice(5, 0, '<!-- Mew!UFC ... -->', '<!-- Mew!UFC ... -->'); doc.lineCount = cur.length; T.meosNameWatchShift({ document: doc, contentChanges: [{ range: new Range(5, 0, 5, 0), text: 'p\nq\n' }] });
    ok(T.getNameWatch().closeLine === 7, '★v5.1.1360 上(行頭)に2行足した→ 控えの閉じ行も 5→7', T.getNameWatch());
    cur.splice(5, 2); doc.lineCount = cur.length; T.meosNameWatchShift({ document: doc, contentChanges: [{ range: new Range(5, 0, 7, 0), text: '' }] });
    ok(T.getNameWatch().closeLine === 5, '★v5.1.1360 消した→ 7→5', T.getNameWatch());
    await T.meosApplyMembraneNameEdit(T.getNameWatch());
    ok(cur.join('|') === before, '★v5.1.1360 名前を打ち替えていない= 何も書かない', cur);
    // 古い控え(ずれたまま)でも、隣の膜の名前は写さない
    await T.meosApplyMembraneNameEdit({ uri: String(doc.uri), openLine: 3, closeLine: 7, oldName: E, side: 'close', line: 7 });   /* 今夜の形= 閉じ行の控えが2行ずれて ▲楽天 を指す */
    await T.meosApplyMembraneNameEdit({ uri: String(doc.uri), openLine: 1, closeLine: 5, oldName: E });
    ok(cur.join('|') === before, '★v5.1.1360 ずれた控えでも、対で在る(伝達)楽天の名前を eBANK へ写さない', cur);
    // 本物の打ち替えは今まで通り揃う
    at(3); T.setNameWatch(null); T.meosNoteMembraneNameEdit(ed); cur[3] = cur[3].replace(E, '伝達 eBANK2_20261030F005459JST'); await T.meosApplyMembraneNameEdit(T.getNameWatch());
    ok(cur[5].indexOf('伝達 eBANK2_') >= 0, '★v5.1.1360 本物の打ち替えは閉じ行も揃う', cur[5]); }
  { // ★v5.1.1361: 膜=停止線の層
    const O = '<!-- {* ▼mCN=A_1 // c1 *} -->', C = '<!-- {* ▲mCN=A_1 // c2 *} -->';
    const cur = ['x', O, 'body', 'b2', C, 'y'];
    const ed = makeEditor(cur), doc = ed.document; doc.lineCount = cur.length;
    ed.edit = async (f) => { const Q = []; f({ insert: (pos, t) => Q.push([pos, t]), replace: () => { } }); Q.sort((a, b) => b[0].line - a[0].line); for (const [pos, t] of Q) { const L = cur[pos.line] === undefined ? '' : cur[pos.line]; const parts = (L.slice(0, pos.character) + t + L.slice(pos.character)).split('\n'); cur.splice(pos.line, 1, ...parts); } doc.lineCount = cur.length; doc.version = (doc.version || 0) + 1; return true; };
    const at = (l) => { const p = new Position(l, 0); ed.selection = { active: p, anchor: p, start: p, end: p, isEmpty: true }; ed.selections = [ed.selection]; };
    at(2); await T.meosMembraneLayer(ed);
    /* v5.1.1432: 外側= --- */ ok(cur.join('|') === ['x', '<!-- Mew!UFC --- -->', O, '<!-- Mew!UFC -..- -->', 'body', 'b2', '<!-- Mew!UFC -..- -->', C, '<!-- Mew!UFC --- -->', 'y'].join('|'), '★v5.1.1361 ふつうの膜= -.- ▼ -..- 中身 -..- ▲ -.-', cur);
    const n0 = cur.length; at(4); await T.meosMembraneLayer(ed); ok(cur.length === n0, '★v5.1.1361 2度目は何も足さない', cur.length);
    // 二点鎖線は棚にならない・月の境(-..- 2本)は今まで通り
    cur.splice(4, 0, '<!-- Mew!UFC ... ⚪ -->'); doc.lineCount = cur.length; doc.version++;   // 内側の -..-(行3)の下に点線
    ok(!T.meosShelfHeadAt(doc, 3) && T.meosNoShelfLine(doc, 3), '★v5.1.1361 内側の二点鎖線+点線= 棚にしない', cur.slice(2, 6));
    ok(T.meosSigOutsideWall(doc, 2) === 0, '★v5.1.1361 🚦を▼の下(壁)に書く時= -.- の上(膜の外)へ', T.meosSigOutsideWall(doc, 2));
    cur.splice(4, 1); doc.lineCount = cur.length; doc.version++;
    ok(T.meosSigOutsideWall(doc, 3) === 3, '★v5.1.1361 内側の線の下= 中身の頭= そのまま', T.meosSigOutsideWall(doc, 3));
    ok(T.meosSigOutsideWall(doc, 7) === 8 && T.meosSigOutsideWall(doc, 6) === 8, '★v5.1.1361 ▲の側(▲・▲の上の -..-)= ▲の下の -.- のさらに下へ', [T.meosSigOutsideWall(doc, 7), T.meosSigOutsideWall(doc, 6)]);
    const m = makeEditor(['<!-- Mew!UFC -..- -->', '<!-- Mew!UFC -..- -->', 'z']); m.document.lineCount = 3;
    ok(T.meosShelfHeadAt(m.document, 0), '★v5.1.1361 月の境(二点鎖線2本)は今まで通り棚', 0);
    const q = makeEditor(['x', O, 'a', C]); q.document.lineCount = 4;
    ok(T.meosSigOutsideWall(q.document, 1) === 1, '★v5.1.1361 層の無い古い膜は今まで通り', 0);
    // 暗号の膜= === だけ・間は触らない
    const E = ['x', O, '🔒MeOS-enc:v1 abc', C, 'y']; const ee = makeEditor(E); ee.document.lineCount = E.length;
    const r = T.meosMembraneLayerEdits(ee.document, 2, null);
    ok(r && r.sealed && r.ins.length === 2 && r.ins.every(x => x.text.indexOf('===') >= 0) && r.ins[0].at === 1 && r.ins[1].at === 4, '★v5.1.1361 暗号の膜= ▼の上と▲の下に === だけ', r && r.ins); }
  { // ★v5.1.1362: 🐱 でカーソルの旧膜を層の形へ
    const O = '<!-- {* ▼mCN=B_1 // c1 *} -->', C = '<!-- {* ▲mCN=B_1 // c2 *} -->';
    const cur = ['x', O, 'body', C, 'y'];
    const ed = makeEditor(cur), doc = ed.document; doc.lineCount = cur.length; doc.languageId = 'markdown';
    ed.edit = async (f) => { const Q = []; f({ insert: (pos, t) => Q.push([pos, t]), replace: () => { } }); Q.sort((a, b) => b[0].line - a[0].line); for (const [pos, t] of Q) { const L = cur[pos.line] === undefined ? '' : cur[pos.line]; const parts = (L.slice(0, pos.character) + t + L.slice(pos.character)).split('\n'); cur.splice(pos.line, 1, ...parts); } doc.lineCount = cur.length; doc.version = (doc.version || 0) + 1; return true; };
    const p = new Position(2, 0); ed.selection = { active: p, anchor: p, start: p, end: p, isEmpty: true }; ed.selections = [ed.selection]; ed.visibleRanges = [new Range(0, 0, 4, 0)];
    stub.window.activeTextEditor = ed; stub.window.visibleTextEditors = [ed];
    try { await T.meosMewSignVisible(); } catch (e) { console.log('mew err', e && e.message); }
    /* v5.1.1432: 外側= --- */ ok(cur.join('|') === ['x', '<!-- Mew!UFC --- -->', O, '<!-- Mew!UFC -..- -->', 'body', '<!-- Mew!UFC -..- -->', C, '<!-- Mew!UFC --- -->', 'y'].join('|'), '★v5.1.1362 🐱 を押す= カーソルの旧膜が層の形に', cur);
    ok(!T.meosMewLayAt(ed), '★v5.1.1363 層の膜の中= 🐱はふつうの顔', 0);
    { const q = makeEditor(['x', O.replace('B_1', 'Z_1'), 'a', C.replace('B_1', 'Z_1')]); q.document.lineCount = 4; q.document.languageId = 'markdown'; const pp = new Position(2, 0); q.selection = { active: pp, anchor: pp, start: pp, end: pp, isEmpty: true }; ok(T.meosMewLayAt(q), '★v5.1.1363 旧膜の中= 🐱は緑の😸', 0); }
    const n0 = cur.length; ok(!(await T.meosMewLayerCursor(ed)) && cur.length === n0, '★v5.1.1362 もう層がある膜は何もしない', cur.length); }
  { // ★v5.1.1364: Create の形(内側の実線)= 実線を二点鎖線に置き換える
    const O = '<!-- {* ▼mCN=N_1 // comment1 *} -->', C = '<!-- {* ▲mCN=N_1 // comment2 *} -->', B = '<!-- Mew!FC mCN (📊⊕0+0D-4Y) -->';
    const cur = ['x', O, '<!-- Mew!UFC --- ⚪ -->', '', '', '<!-- Mew!UFC --- -->', C, B, 'y'];
    const ed = makeEditor(cur), doc = ed.document; doc.lineCount = cur.length; doc.languageId = 'markdown';
    ed.edit = async (f) => { const Q = []; f({ insert: (pos, t) => Q.push([pos, t, false]), replace: (r, t) => Q.push([r.start, t, true]) }); Q.sort((a, b) => b[0].line - a[0].line); for (const [pos, t, rp] of Q) { if (rp) { cur[pos.line] = t; continue; } const L = cur[pos.line] === undefined ? '' : cur[pos.line]; const parts = (L.slice(0, pos.character) + t + L.slice(pos.character)).split('\n'); cur.splice(pos.line, 1, ...parts); } doc.lineCount = cur.length; doc.version = (doc.version || 0) + 1; return true; };
    await T.meosMembraneLayerAtLine(ed, 1);
    /* v5.1.1432: 外側= --- */ ok(cur.join('|') === ['x', '<!-- Mew!UFC --- -->', O, '<!-- Mew!UFC -..- -->', '', '', '<!-- Mew!UFC -..- -->', C, B, '<!-- Mew!UFC --- -->', 'y'].join('|'), '★v5.1.1364 Create の形= 内側の実線2本が二点鎖線に・-.- はバッジ行の外', cur); }
  console.log(ng ? 'NG ' + ng : '全項目 PASS'); process.exit(ng ? 1 : 0);
})();
