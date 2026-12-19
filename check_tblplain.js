// v5.1.1478: 表を素の字に戻す(Uターンのボタン)。使い方: node check_tblplain.js
const fs = require('fs'), path = require('path'), Module = require('module'), SRC = __dirname;
const H = fs.readFileSync(path.join(SRC, 'check_fcpair.js'), 'utf8');
const stub = eval('(' + H.slice(H.indexOf('const stub = {'), H.indexOf('const origLoad')).replace(/^const stub = /, '').trim().replace(/;$/, '') + ')');
stub.workspace.getConfiguration = () => ({ get: (k, d) => d, inspect: () => undefined, update() { } });
stub.WorkspaceEdit = class { constructor() { this.e = []; } replace(u, r, t) { this.e.push({ r, t }); } insert(u, p, t) { this.e.push({ r: new stub.Range(p.line, p.character, p.line, p.character), t }); } delete(u, r) { this.e.push({ r, t: '' }); } };
stub.Position = class { constructor(l, c) { this.line = l; this.character = c; } };
stub.Range = class { constructor(a, b, c, d) { if (typeof a === 'object') { this.start = a; this.end = b; } else { this.start = new stub.Position(a, b); this.end = new stub.Position(c, d); } } };
stub.Selection = class extends stub.Range { constructor(a, b, c, d) { super(a, b, c, d); this.anchor = this.start; this.active = this.end; } get isEmpty() { return this.start.line === this.end.line && this.start.character === this.end.character; } };
const o = Module._load; Module._load = function (r) { return r === 'vscode' ? stub : o.apply(this, arguments); };
const T = path.join(require('os').tmpdir(), 'tp_' + process.pid + '.js');
fs.writeFileSync(T, fs.readFileSync(path.join(SRC, 'extension.js'), 'utf8') + '\nmodule.exports.__t={meosTablePlainLines,meosTblOrigKeep,meosPasteRowsFromText,meosTableMdFromRows,meosFormatTableLines,meosTableToPlain,meosShelfBtns,meosPasteToTableMaybe,meosShelfPic,meosShelfTip,meosTableRowsFromText};');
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
    await X.meosTableToPlain(E); const want = ['前', ...raw, ...fc, ...(where === '下(文末)' ? [] : ['後'])];
    ok(eq(d.getText().split('\n'), want), 'ボタンの線が' + where + '= 線ごと消えて前後の行は無事', d.getText().split('\n')); ok(E.selection.active.line === 1, 'カーソル= 戻した字の頭(' + where + ')', E.selection.active);
    // 戻した字= クリップボードと同じ → また表にしない
    const t = raw.join('\n'); stub.env = stub.env || {}; stub.env.clipboard = { readText: async () => t, writeText: async () => { } }; const v = d.version;
    await X.meosPasteToTableMaybe({ document: d, contentChanges: [{ range: new stub.Range(1, 0, 1, 0), text: t }] }); ok(d.version === v, '戻した直後に、また表にならない'); }
  const d3 = mk(['前', BTN, ...md]); const bs = X.meosShelfBtns(d3, 1); ok(eq(bs.map(b => b.key), ['t', 'tu']) && bs[0].col !== bs[1].col, '▦ の右に U の札', bs); ok(/^data:image\/svg/.test(X.meosShelfPic('tu').img) && X.meosShelfPic('tu').img !== X.meosShelfPic('t').img && X.meosShelfTip('tu'), '絵と tip');
  console.log(ng ? 'NG ' + ng + '件' : '全項目 PASS ' + n); process.exit(ng ? 1 : 0);
})();
