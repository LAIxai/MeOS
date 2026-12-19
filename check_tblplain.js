// v5.1.1478/1480: 表を素の字に戻す(Uターン)・表膜(-t.- 〜 -.t-)。使い方: node check_tblplain.js
const fs = require('fs'), path = require('path'), Module = require('module'), SRC = __dirname;
const H = fs.readFileSync(path.join(SRC, 'check_fcpair.js'), 'utf8');
const stub = eval('(' + H.slice(H.indexOf('const stub = {'), H.indexOf('const origLoad')).replace(/^const stub = /, '').trim().replace(/;$/, '') + ')');
stub.workspace.getConfiguration = () => ({ get: (k, d) => d, inspect: () => undefined, update() { } });
stub.WorkspaceEdit = class { constructor() { this.e = []; } replace(u, r, t) { this.e.push({ r, t }); } insert(u, p, t) { this.e.push({ r: new stub.Range(p.line, p.character, p.line, p.character), t }); } delete(u, r) { this.e.push({ r, t: '' }); } };
stub.TextEditorSelectionChangeKind = { Keyboard: 1, Mouse: 2, Command: 3 };
stub.Position = class { constructor(l, c) { this.line = l; this.character = c; } };
stub.Range = class { constructor(a, b, c, d) { if (typeof a === 'object') { this.start = a; this.end = b; } else { this.start = new stub.Position(a, b); this.end = new stub.Position(c, d); } } };
stub.Selection = class extends stub.Range { constructor(a, b, c, d) { super(a, b, c, d); this.anchor = this.start; this.active = this.end; } get isEmpty() { return this.start.line === this.end.line && this.start.character === this.end.character; } };
const o = Module._load; Module._load = function (r) { return r === 'vscode' ? stub : o.apply(this, arguments); };
const T = path.join(require('os').tmpdir(), 'tp_' + process.pid + '.js');
fs.writeFileSync(T, fs.readFileSync(path.join(SRC, 'extension.js'), 'utf8') + '\nmodule.exports.__t={meosTablePlainLines,meosTblOrigKeep,meosPasteRowsFromText,meosTableMdFromRows,meosFormatTableLines,meosTableToPlain,meosShelfBtns,meosPasteToTableMaybe,meosShelfPic,meosShelfTip,meosTableRowsFromText,meosTblZone,meosTblZoneTable,meosTblZonePress,meosTblZoneMake,meosFormatTableAtCursor,meosIsRuleAny,meosStopBtnSpots,meosStopNextLines,meosIsBoundSpecLine,meosTblMark,meosTblBtnSync,MEOS_RULE_LINE_RE,meosShelfClick};');
const X = require(T).__t; fs.unlinkSync(T);
let ng = 0, n = 0; const ok = (c, m, x) => { n++; if (!c) { ng++; console.log('NG', m, x === undefined ? '' : JSON.stringify(x)); } };
const BTN = '<!-- Mew!UFC ... 🚫 -->', eq = (a, b) => JSON.stringify(a) === JSON.stringify(b);
function mk(lines) { let cur = lines.slice(); const d = { uri: { toString: () => 'file:///t.md', fsPath: '/t.md', scheme: 'file' }, fileName: '/t.md', languageId: 'markdown', version: 1, get lineCount() { return cur.length; }, lineAt: (i) => ({ text: cur[i], range: new stub.Range(i, 0, i, cur[i].length) }), getText: () => cur.join('\n'),
  offsetAt: (p) => cur.slice(0, p.line).reduce((a, l) => a + l.length + 1, 0) + p.character, positionAt: (o2) => { let l = 0; while (l < cur.length - 1 && o2 > cur[l].length) { o2 -= cur[l].length + 1; l++; } return new stub.Position(l, o2); },
  apply(we) { let t = d.getText(); const es = we.e.map(x => ({ a: d.offsetAt(x.r.start), b: d.offsetAt(x.r.end), t: x.t })).sort((p, q) => p.a - q.a); for (let k = 1; k < es.length; k++) ok(es[k].a >= es[k - 1].b, '編集の範囲が重ならない', es); for (const x of es.reverse()) t = t.slice(0, x.a) + x.t + t.slice(x.b); cur = t.split('\n'); d.version++; return true; } }; return d; }
(async () => {
  const raw = ['お問い合わせ番号：1234', '', '荷物受付 10月28日17:08', '配達中 10月29日 08:15', '担当店コード：080100'], rows = X.meosPasteRowsFromText(raw);
  ok(rows, '試験の字は貼ると表になる'); const md = X.meosTableMdFromRows(rows, '', null); X.meosTblOrigKeep(rows, raw);
  ok(eq(X.meosTablePlainLines(md).out, raw), '貼った時の字がそのまま戻る(空行も)', X.meosTablePlainLines(md));
  ok(eq(X.meosTablePlainLines(md.map(l => l.replace(/ {2,}/g, ' '))).out, raw), '▦ で詰め直した後でも戻る');
  const ed2 = md.slice(); ed2[2] = ed2[2].replace('荷物', '小包'); const r2 = X.meosTablePlainLines(ed2); ok(!r2.orig && r2.out.some(l => l.indexOf('小包') === 0) && !r2.out.some(l => /\|/.test(l)), '直した字は捨てない(タブ区切り)', r2);
  ok(eq(X.meosTablePlainLines(['| a | b \\| c | |', '|:-|-:|-|', '| <!--🤝→2-->x | y | 3 <!--Σ↑--> |', '| | - | |']).out, ['a\tb | c', 'x\ty\t3', '\t-']), '印と区切りの行を外す・\\| は | に', X.meosTablePlainLines(['| a | b \\| c | |', '|:-|-:|-|', '| <!--🤝→2-->x | y | 3 <!--Σ↑--> |', '| | - | |']).out);
  ok(X.meosTablePlainLines(['A | B のどちらか']) === null, '縦線を含むだけの文は触らない');
  ok(X.meosTableRowsFromText(['a\tb', 'x\ty']).length === 2, 'タブ区切り= 選んで▦でまた表になる');
  for (const where of ['上', '下', '下(文末)', 'FCの後']) {
    const fc = where === 'FCの後' ? ['<!-- Mew!FC == (白/黄) -->'] : [], L = where === '上' ? ['前', BTN, ...md, '後'] : where === '下(文末)' ? ['前', ...md, BTN] : ['前', ...md, ...fc, BTN, '後'];
    const d = mk(L), at = where === '上' ? 3 : 2; const E = { document: d, viewColumn: 1, selection: new stub.Selection(at, 0, at, 0), visibleRanges: [], revealRange() { }, setDecorations() { }, edit: async () => true };
    stub.window.visibleTextEditors = [E]; stub.window.activeTextEditor = E; stub.window.showTextDocument = async () => E; stub.workspace.applyEdit = async (we) => d.apply(we);
    const O = '<!-- Mew!UFC -t.- -->', C = '<!-- Mew!UFC -.t- -->', und = where === '上' ? null : d.getText();
    await X.meosTableToPlain(E); const want = ['前', O, ...raw, ...fc, C, ...(where === '下(文末)' ? [] : ['後'])];
    ok(eq(d.getText().split('\n'), want), '仮の線が' + where + '= 表膜の線に替わり、中は貼った字・前後の行は無事', d.getText().split('\n')); const q = E.selection; ok(q.start.line === 2 && q.start.character === 0 && q.end.line === 1 + raw.length && q.end.character === raw[raw.length - 1].length, '戻した字の全体が選ばれている(' + where + ')', q);
    // 戻した字= クリップボードと同じ → また表にしない
    const t = raw.join('\n'); stub.env = stub.env || {}; stub.env.clipboard = { readText: async () => t, writeText: async () => { } }; const v = d.version;
    await X.meosPasteToTableMaybe({ document: d, contentChanges: [{ range: new stub.Range(1, 0, 1, 0), text: t }] }); ok(d.version === v, '戻した直後に、また表にならない'); }
  // ── 表膜(v5.1.1480) ──
  const O = '<!-- Mew!UFC -t.- -->', C = '<!-- Mew!UFC -.t- -->', FC = '<!-- Mew!FC == (白/黄) -->';
  const open = (L, l, c) => { const d = mk(L), E = { document: d, viewColumn: 1, selection: new stub.Selection(l, c || 0, l, c || 0), get selections() { return [this.selection]; }, visibleRanges: [], revealRange() { }, setDecorations() { }, edit: async () => true }; stub.window.visibleTextEditors = [E]; stub.window.activeTextEditor = E; stub.window.showTextDocument = async () => E; stub.workspace.applyEdit = async (we) => d.apply(we); return { d, E, t: () => d.getText().split('\n') }; };
  ok(X.meosTblMark(O) === 1 && X.meosTblMark(C) === -1 && !X.MEOS_RULE_LINE_RE.test(O) && X.meosIsRuleAny(O) && !X.meosIsBoundSpecLine(C), '線= 止まらない線の仲間・表の FC 行に数えない');
  { const { d } = open(['a', '<!-- Mew!UFC --- -->', O, 'x', C, '<!-- Mew!UFC --- -->'], 0); ok(X.meosStopNextLines(d, 1).length === 1, '停止線の信号(次の線)に表膜の線を数えない', X.meosStopNextLines(d, 1)); const sp = X.meosStopBtnSpots(d, 2); ok(sp && sp.tbl && sp.self < 0, '🛑↻ の札は無い', sp); }
  { const { d } = open(['a', O, 'x', C, 'b', O, 'y', '# 見出し', C], 0); ok(eq([0, 1, 2, 3, 4].map(k => !!X.meosTblZone(d, k)), [false, true, true, true, false]), '範囲= 線から線まで'); ok(!X.meosTblZone(d, 6), '見出しを跨いだら表膜でない'); }
  { const w = open(['前', O, ...md, FC, C, '後'], 3, 2), K = () => X.meosShelfBtns(w.d, 1).map(b => b.key).join(); ok(K() === 't,tu,tx', '中が表= ▦ U ×', K());
    await X.meosTblZonePress(w.E, 1, 'tu'); ok(eq(w.t(), ['前', O, ...raw, FC, C, '後']), 'U= 線はそのまま・中だけ素の字', w.t()); ok(K() === 't,tx', '素の字= ▦ ×', K());
    await X.meosTblZonePress(w.E, 1 + raw.length + 2, 't'); ok(eq(w.t(), ['前', O, ...md, FC, C, '後']), '直さずに ▦= そっくり元の表(閉じ線の札でも)', w.t()); ok(X.meosTblZoneTable(w.d, X.meosTblZone(w.d, w.E.selection.active.line)), 'カーソルは表の中');
    w.E.selection = new stub.Selection(0, 0, 0, 0); ok(K() === '', 'カーソルが外= 札は出ない'); w.E.selection = new stub.Selection(3, 0, 3, 0);
    await X.meosTblZonePress(w.E, 1, 'tx'); ok(eq(w.t(), ['前', ...md, FC, '後']), '×= 線だけ消える', w.t()); }
  { // 俊克のメールの頭: 日付の時刻だけ別の列へ割れた→ 素に戻し、空白2つの位置を直して ▦
    const mail = ['差出人: 山田 太郎info@example.com', '件名: Re: (注文)干支(黒)', '日付: 2026年11月27日  午後05:14.41', '宛先: t.test'], r0 = X.meosPasteRowsFromText(mail), m0 = X.meosTableMdFromRows(r0, '', null); X.meosTblOrigKeep(r0, mail);
    const w = open([O, ...m0, C], 1, 2); await X.meosTblZonePress(w.E, 0, 'tu'); ok(eq(w.t(), [O, ...mail, C]), 'メールの頭が戻る', w.t());
    const fx = mail.slice(); fx[2] = '日付:  2026年11月27日 午後05:14.41'; const w2 = open([O, ...fx, C], 2, 0); await X.meosFormatTableAtCursor(w2.E); const c = w2.t().slice(1, -1).map(l => l.split('|').map(x => x.trim()).filter(Boolean)); ok(eq(c[3], ['日付:', '2026年11月27日 午後05:14.41']) && c.every(x => x.length === 2), '空白を直して Me Dock の ▦= 直したとおりの列', w2.t()); }
  { const w = open([O, '| a | b |', '|-:|-|', '| <!--🤝→2-->x | y |', C], 1, 2), b = w.d.getText(); await X.meosTblZonePress(w.E, 0, 'tu'); ok(eq(w.t(), [O, 'a\tb', 'x\ty', C]), '貼った物でない表= タブ', w.t()); await X.meosTblZonePress(w.E, 0, 't'); ok(w.d.getText() === b, '直さなければ結合も右寄せも戻る', w.t()); }
  { const w = open([O, 'ひとつながりの文', C], 1, 0), v = w.d.version; await X.meosTblZonePress(w.E, 0, 't'); ok(w.d.version === v, '列に分けられない= 何も変えない', w.t()); }
  { const w = open(['前', ...raw, '後'], 0); const t = raw.join('\n'); stub.env.clipboard = { readText: async () => t }; await new Promise(r => setTimeout(r, 1600)); w.E.selection = new stub.Selection(raw.length, raw[raw.length - 1].length, raw.length, raw[raw.length - 1].length);
    await X.meosPasteToTableMaybe({ document: w.d, contentChanges: [{ range: new stub.Range(1, 0, 1, 0), text: t }] }); const L = w.t(); ok(L[1] === O && L[L.length - 2] === C && /^\|/.test(L[2]) && L[0] === '前' && L[L.length - 1] === '後', '貼って表になった= 線も引く', L);
    const w3 = open([O, ...raw, C], 1), v3 = w3.d.version; await X.meosPasteToTableMaybe({ document: w3.d, contentChanges: [{ range: new stub.Range(1, 0, 1, 0), text: t }] }); ok(w3.d.version === v3, '表膜の中に貼っても二重に表にしない'); }
  { const w = open(['前', O, 'a  b', C, '後'], 1); await X.meosTblBtnSync(w.E, undefined); w.E.selection = new stub.Selection(0, 0, 0, 0); await X.meosTblBtnSync(w.E, 1); w.E.selection = new stub.Selection(1, 0, 1, 0); await X.meosTblBtnSync(w.E, stub.TextEditorSelectionChangeKind.Keyboard); ok(w.E.selection.active.line === 2, '↓1回で線を越えて中へ', w.E.selection.active); }
  const d3 = mk(['前', BTN, ...md]); const bs = X.meosShelfBtns(d3, 1); ok(eq(bs.map(b => b.key), ['t', 'tu']) && bs[0].col !== bs[1].col, '▦ の右に U の札', bs); ok(/^data:image\/svg/.test(X.meosShelfPic('tu').img) && X.meosShelfPic('tu').img !== X.meosShelfPic('t').img && X.meosShelfTip('tu'), '絵と tip');
  console.log(ng ? 'NG ' + ng + '件' : '全項目 PASS ' + n); process.exit(ng ? 1 : 0);
})();
