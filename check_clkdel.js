// v5.1.1507/1508: ⏰の行の×= 出る行・桁・🔐の間は出ない / ぶら下がる知らせの上は手
const fs = require('fs'), path = require('path'), Module = require('module'), SRC = __dirname;
const H = fs.readFileSync(path.join(SRC, 'check_fcpair.js'), 'utf8'), stub = eval('(' + H.slice(H.indexOf('const stub = {'), H.indexOf('const origLoad')).replace(/^const stub = /, '').trim().replace(/;$/, '') + ')');
const o = Module._load; Module._load = function (r) { if (r === 'vscode') return stub; return o.apply(this, arguments); };
const T = path.join(require('os').tmpdir(), 'clkdel_' + process.pid + '.js');
fs.writeFileSync(T, fs.readFileSync(path.join(SRC, 'extension.js'), 'utf8') + '\nmodule.exports.__t={meosClockDelSpot,meosClockFcParse,meosClockFcScan,meosClockLineHints,meosClockCopySpot,meosClockCopyRange,meosClockCopyLineText,meosMemSigRows,meosMemClockRows,meosMemLinesOf,meosMemOuterAt,meosMemOuterOf,meosMembraneLayerEdits,meosSigOutsideWall,meosMembraneRuleTarget};\n');
let X; try { X = require(T).__t; } finally { try { fs.unlinkSync(T); } catch (_) { } }
let ng = 0; const ok = (c, l, g) => { console.log((c ? '  ok  ' : ' NG   ') + l + (c ? '' : '   <- ' + JSON.stringify(g))); if (!c) ng++; };
let n = 0; const D = (...clk) => { const L = ['# x', '<!-- {▼mCN=aaa_20261221 // a (⊕0+0)} -->', '本文', '<!-- {▲mCN=aaa_20261221} -->', ...clk, 'おわり'], u = 'file:///c' + (++n) + '.md';
  return { uri: { toString: () => u, scheme: 'file', fsPath: '/c' + n + '.md', path: '/c' + n + '.md' }, fileName: '/c' + n + '.md', languageId: 'markdown', version: 1, eol: 1, lineCount: L.length, getText: () => L.join('\n'), lineAt: i => ({ text: L[i], lineNumber: i, range: { start: { line: i, character: 0 }, end: { line: i, character: L[i].length } } }) }; };
const S = (d, i) => { const t = d.lineAt(i).text; return X.meosClockDelSpot(d, i, t, X.meosClockFcParse(t)); };
const A = '<!-- Mew!UFC ⏰🚨 🔔/🔔 ↺↻(0y0d0h1m0s)×2 2026-12-21 16:43.30p✓ // Time up at dd # 1. -->', B = '<!-- Mew!UFC ⏰ 🔔/🔔 ↺↻(0y0d0h1m0s)×1 2026-12-21 16:43.30p✓ -->', R = '<!-- Mew!UFC ⏰ 🔔/🔔 ↺↻8h 2026-12-21 13:00.00p // D -->', W = '<!-- Mew!UFC ⏰ 🔔/🔔 ↺↻(5h)×1 // C2 -->';
{ const d = D(A), c = X.meosClockFcParse(A), s = X.meosClockFcScan(d); ok(c && c.done && c.ufc && s.length === 1, '読める・✓', [c && c.done, c && c.ufc, s.length]); ok(S(d, 4) === A.indexOf('✓') + 3, '×は ✓ の後ろ・隠した尻の2字内側(⧉ の右隣)', S(d, 4)); ok(X.meosClockLineHints(null, d, 4).filter(h => h.tip).length === 2, '札も出る(⧉ と ×)'); }
{ const d = D(B); ok(S(d, 4) === B.indexOf('✓') + 3, '題の無い行', S(d, 4)); }
ok(S(D(R), 4) === R.indexOf('p //') + 3 && S(D(R.replace('⏰', '⏰⏸2')), 4) > 0, '走っている⏰・⏸にも出す'); ok(S(D(R.replace('⏰', '⏰🔐')), 4) === -1 && S(D(B.replace('⏰', '⏰🔐')), 4) > 0, '🔐は鳴り終えるまで出さない'); ok(S(D(B.replace('UFC ', 'FC ')), 4) > 0, '鳴り終えて FC に書き換わった行にも出す');
{ const d = D(B, W); ok(S(d, 4) > 0 && S(d, 5) > 0, '鎖の途中でも出す'); } { const d = D(B, R); ok(S(d, 4) > 0, '次の⏰が独立(起点あり)なら出す'); } { const d = D(A, B); ok(S(d, 4) > 0 && S(d, 5) > 0, '全部済んだら全部に出す'); }
{ const hs = fs.readFileSync(path.join(SRC, 'helper/meos-helper.js'), 'utf8'); ok(/if \(!on\) on = gateHintOver\(\);/.test(hs) && (hs.match(/nearGate\(\) (\|\||&&) !?gateHintNear\(\)/g) || []).length === 2, 'ぶら下がる知らせの上= 手・近くでは見張りを起こす'); }
// v5.1.1509: ⧉ と、写す字
const CP = (d, i) => { const w = X.meosClockCopyRange(d, i) || [], db = /⏰0y0d0h3m_/.test(d.lineAt(1).text); return w.map(x => { const t = d.lineAt(x.line).text; return X.meosClockCopyLineText(t, X.meosClockFcParse(t), db); }); };
const eq = (a, b, l) => ok(JSON.stringify(a) === JSON.stringify(b), l, a);
{ const d = D(R.replace('⏰', '⏰🔐')), t = d.lineAt(4).text; ok(X.meosClockCopySpot(d, 4, t, X.meosClockFcParse(t)) > 0 && S(d, 4) === -1, '🔐にも⧉(×は無い)'); eq(CP(d, 4), [t], '起点のある⏰= そのまま'); }
eq(CP(D(A), 4), [A], '✓ も起点があればそのまま');
{ const c1 = '<!-- Mew!UFC ⏰ 🔔/🔔 ↺↻(20s)×1 v2026-12-21 17:00.05 ⛓️⤵️2 // work v1 -->', c2 = '<!-- Mew!FC ⏰ 🔔/🔔 ↺↻(10s)×1 ⛓️⤴️2)×8 // rest -->', z = '<!-- Mew!FC ⏰ 🔔/🔔 ↺↻(5m)×1 // solo -->', w = ['<!-- Mew!FC ⏰ 🔔/🔔 ↺↻(20s)×1 ⛓️⤵️2 // work v1 -->', c2];
  const d = D(z, c1, c2, z); eq(CP(d, 5), w, '鎖の上の行から= 2本とも・走り具合は落ちる'); eq(CP(d, 6), w, '鎖の下の行からも同じ'); eq(CP(d, 4), [z], '鎖の外は1本'); eq(CP(d, 7), [z], '下の外も1本'); }
{ const a = '<!-- Mew!FC ⏰ 🔔/🔔 ↺↻(20s)×1 ⛓️⤵️ // a -->', m = '<!-- Mew!UFC ⏰⏸ 🔔/🔔 ↺↻(1m)×1 v23s // m -->', b = '<!-- Mew!FC ⏰ 🔔/🔔 ↺↻(10s)×1✓ ⛓️⤴️)×∞ // b -->', d = D(a, m, b);
  for (const i of [4, 5, 6]) eq(CP(d, i), [a, '<!-- Mew!FC ⏰ 🔔/🔔 ↺↻(1m)×1 // m -->', b.replace('✓', '')], '数字の無い輪= どの行からも3本 ' + i); }
{ const mk = (id, ...clk) => { const d = D(...clk), g = d.lineAt; d.lineAt = i => { const q = g(i); return Object.assign({}, q, { text: q.text.replace(/aaa_20261221/, id) }); }; const L = []; for (let i = 0; i < d.lineCount; i++) L.push(d.lineAt(i).text); d.getText = () => L.join('\n'); return d; };
  const q = '<!-- Mew!UFC ⏰ 🔔/🔔 ↺↻0y0d0h3m ×1 2026-12-21 17:00.05p // 3 minutes dd -->', k = '<!-- Mew!FC ⏰ 🔔/🔔 ↺t1,3 2026-12-21 10:00 // Thu dd -->', d = mk('⏰0y0d0h3m_20261221', q, k), t = d.lineAt(4).text;
  ok(X.meosClockCopySpot(d, 4, t, X.meosClockFcParse(t)) > 0 && S(d, 4) === -1, 'データベース= ⧉だけ'); eq(CP(d, 4), ['<!-- Mew!FC ⏰ 🔔/🔔 ↺↻0y0d0h3m ×1 // 3 minutes dd -->'], 'データベースの走っている行= 起点なしの見本で'); eq(CP(d, 5), [k], '暦の行は起点ごと'); }
// v5.1.1509: Shed Me で消す膜線
{ const DL = (L) => { const u = 'file:///s' + (++n) + '.md'; return { uri: { toString: () => u, scheme: 'file', fsPath: '/s' + n + '.md', path: '/s' + n + '.md' }, fileName: '/s.md', languageId: 'markdown', version: 1, eol: 1, lineCount: L.length, getText: () => L.join('\n'), lineAt: i => ({ text: L[i], lineNumber: i, range: { start: { line: i, character: 0 }, end: { line: i, character: L[i].length } }, isEmptyOrWhitespace: !L[i].trim() }) }; };
  const o = '<!-- Mew!UFC --- -->', z = '<!-- Mew!UFC -..- -->', e = '<!-- Mew!UFC === -->', f = '<!-- Mew!UFC --- ⚪ -->', dt = '<!-- Mew!UFC -.- -->', op = (x) => '<!-- {▼mCN=' + x + '_20261221 // a} -->', cl = (x) => '<!-- {▲mCN=' + x + '_20261221} -->', bg = '<!-- Mew!FC mCN (📊⊕0+0D-1Y) -->', ub = bg.replace('FC', 'UFC');
  const M = (L, x, want, l) => { const d = DL(L), s = L.indexOf(op(x)), t = L.indexOf(cl(x)); let k = t; while (/mCN \(/.test(L[k + 1] || '')) k++; const g = X.meosMemLinesOf(d, { start: s, end: t, id: x }, k).sort((a, b) => a - b); ok(JSON.stringify(g) === JSON.stringify(want), l, g); };
  M(['x', o, op('a'), z, '本文', z, cl('a'), bg, o, 'y'], 'a', [1, 3, 5, 8], '層の膜= 4本');
  M(['x', o, op('a'), z, '本文', z, cl('a'), ub, o, B, 'y'], 'a', [1, 3, 5, 8], '⏰のある膜(バッジが UFC)');
  M(['x', o, op('a'), z, '本文', z, cl('a'), ub, B, o, 'y'], 'a', [1, 3, 5, 9], '⏰の下に線');
  M(['x', dt, op('a'), z, '本文', z, cl('a'), bg, dt, 'y'], 'a', [1, 3, 5, 8], '前の形の外側 -.-');
  M(['x', op('a'), f, '本文', o, cl('a'), bg, 'y'], 'a', [2, 4], '前の版の内側の実線');
  M(['x', e, op('a'), '本文', cl('a'), bg, e, 'y'], 'a', [1, 6], '暗号の膜の二重実線');
  M(['x', op('a'), '本文', o, '本文2', cl('a'), bg, 'y'], 'a', [], '本文の中の線は残す');
  M([o, op('a'), z, 'p', z, cl('a'), bg, o, op('b'), z, 'q', z, cl('b'), bg, o, 'y'], 'a', [0, 2, 4], '次の膜の上の線を兼ねる線は残す');
  M([o, op('a'), z, 'p', z, cl('a'), bg, o, op('b'), z, 'q', z, cl('b'), bg, o, 'y'], 'b', [9, 11, 14], '前の膜の下の線を兼ねる線も残す');
  M([o, op('p'), z, o, op('a'), z, '本文', z, cl('a'), bg, o, z, cl('p'), bg, o, 'y'], 'a', [3, 5, 7, 10], '子の膜を脱がす= 親の線は残る');
  M([o, op('p'), z, o, op('a'), z, '本文', z, cl('a'), bg, o, z, cl('p'), bg, o, 'y'], 'p', [0, 2, 11, 14], '親の膜を脱がす= 子の線は残る');
  M([o, op('p'), o, op('a'), z, '本文', z, cl('a'), bg, o, cl('p'), bg, o, 'y'], 'p', [0, 12], '親に内側の線が無い= 子の外側の線は残る');
  // v5.1.1510: ⏰を付けた膜(バッジが UFC)でも下の外側の線を見分ける
  for (const [nm, b, tail] of [['FC', bg, []], ['UFC+⏰は線の下', ub, [B]]]) { const L0 = ['x', '', o, op('a'), z, '本文', z, cl('a'), b, o, ...tail, '', 'y'], d = DL(L0);
    ok(X.meosMemOuterAt(d, 9) === -1 && X.meosMemOuterOf(d, 7, -1) === 9 && X.meosMemOuterAt(d, 2) === 1, nm + '= 外側の線', [X.meosMemOuterAt(d, 9), X.meosMemOuterOf(d, 7, -1)]);
    const r = X.meosMembraneLayerEdits(d, 5, null); ok(r && r.ins.length === 0, nm + '= 層の形へ= 足す線は無い', r && r.ins);
    const j = X.meosMembraneRuleTarget(d, 5, true); ok(j === 10 + tail.length, nm + '= 中から Cmd+↓ で膜と⏰の外の行へ', j); }
  // v5.1.1511: Shed Me で一緒に消す⏰の行 / 俊克の実物の行(曜日の鎖・4本と2本が続く)
  const MC = (L, x) => { const d = DL(L); return X.meosMemClockRows(d, { start: L.indexOf(op(x)), end: L.indexOf(cl(x)), id: x + '_20261221' }); };
  { const w = MC(['x', o, op('a'), '本文', cl('a'), ub, o, B, o, R, '', 'y'], 'a'); ok(w.last === 9 && !w.locked, '線の下の⏰・間の線・次の⏰まで', w); }
  ok(MC(['x', op('a'), '本文', cl('a'), bg, o, '本文2', B], 'a').last === -1, '本文を挟んだ⏰は取らない'); ok(MC(['x', op('a'), '本文', cl('a'), ub, R.replace('⏰', '⏰🔐'), 'y'], 'a').locked, '🔐が鳴る前= 止める');
  { const p = MC(['x', op('p'), op('a'), '本文', cl('a'), ub, B, cl('p'), ub, R, 'y'], 'a'); ok(p.last === 6, '子の⏰だけ(親の⏰は残る)', p); }
  { const wk = ['<!-- Mew!UFC ⏰ 🔔/🔔 ↺MTWt 07:00 ⛓️⤵️4 // WT -->', '<!-- Mew!FC ⏰ 🔔/🔔 ↺F 06:30 // WT -->', '<!-- Mew!FC ⏰ 🔔/🔔 ↺s 08:30 // WT -->', '<!-- Mew!FC ⏰ 🔔/🔔 ↺S 08:30 ⛓️⤴️4)×∞ // WT -->', '<!-- Mew!FC ⏰ 🔔/🔔 ↺MTWtF 06:30 ⛓️⤵️2 // WT -->', '<!-- Mew!FC ⏰ 🔔/🔔 ↺sS 08:00 ⛓️⤴️2)×∞ // WT -->'], d = D(...wk);
    for (const i of [4, 5, 6, 7]) eq(CP(d, i), wk.slice(0, 4), '曜日の鎖4本= どの行からも4本 ' + i); eq(CP(d, 8), wk.slice(4), '次の鎖は2本'); eq(CP(D(wk[0].replace('WT', 'WT 🍏'), ...wk.slice(1)), 5), wk.slice(0, 4), '🍏は写さない'); eq(CP(D(wk[1].replace('WT', '🍏')), 4), [wk[1].replace(' // WT', '')], '🍏だけの題は // ごと落とす'); }
  // v5.1.1513: Shed Me で一緒に消す🚦
  { const sg = (k, v) => '<!-- {* 🚦m' + k + '=' + v + '_20261221M181700JST // Last place *} -->', c = sg('C', 'C'), L2 = ['x', op('p'), '親', c, op('a'), '本文', c, sg('P5', 'e'), sg('O', 'CR'), op('b'), '子', c, cl('b'), cl('a'), '親2', cl('p'), 'y'], d = DL(L2);
    const g = (x) => X.meosMemSigRows(d, { start: L2.indexOf(op(x)), end: L2.indexOf(cl(x)), id: x + '_20261221' });
    ok(JSON.stringify([g('p'), g('a'), g('b')]) === '[[3],[6],[11]]', '🚦C はその膜の物だけ(親・子・P・CR は残る)', [g('p'), g('a'), g('b')]); }
  { const L1 = ['x', o, op('a'), z, '本文', z, cl('a'), ub, B, o, 'y']; ok(X.meosMemOuterAt(DL(L1), 9) === -1, '⏰の下の線も外側'); }

}
console.log(ng ? 'NG ' + ng : '全項目 PASS'); process.exit(ng ? 1 : 0);
