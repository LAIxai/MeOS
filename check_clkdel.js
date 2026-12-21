// v5.1.1507/1508: ⏰の行の×= 出る行・桁・🔐の間は出ない / ぶら下がる知らせの上は手
const fs = require('fs'), path = require('path'), Module = require('module'), SRC = __dirname;
const H = fs.readFileSync(path.join(SRC, 'check_fcpair.js'), 'utf8'), stub = eval('(' + H.slice(H.indexOf('const stub = {'), H.indexOf('const origLoad')).replace(/^const stub = /, '').trim().replace(/;$/, '') + ')');
const o = Module._load; Module._load = function (r) { if (r === 'vscode') return stub; return o.apply(this, arguments); };
const T = path.join(require('os').tmpdir(), 'clkdel_' + process.pid + '.js');
fs.writeFileSync(T, fs.readFileSync(path.join(SRC, 'extension.js'), 'utf8') + '\nmodule.exports.__t={meosClockDelSpot,meosClockFcParse,meosClockFcScan,meosClockLineHints};\n');
let X; try { X = require(T).__t; } finally { try { fs.unlinkSync(T); } catch (_) { } }
let ng = 0; const ok = (c, l, g) => { console.log((c ? '  ok  ' : ' NG   ') + l + (c ? '' : '   <- ' + JSON.stringify(g))); if (!c) ng++; };
let n = 0; const D = (...clk) => { const L = ['# x', '<!-- {▼mCN=aaa_20261221 // a (⊕0+0)} -->', '本文', '<!-- {▲mCN=aaa_20261221} -->', ...clk, 'おわり'], u = 'file:///c' + (++n) + '.md';
  return { uri: { toString: () => u, scheme: 'file', fsPath: '/c' + n + '.md', path: '/c' + n + '.md' }, fileName: '/c' + n + '.md', languageId: 'markdown', version: 1, eol: 1, lineCount: L.length, getText: () => L.join('\n'), lineAt: i => ({ text: L[i], lineNumber: i, range: { start: { line: i, character: 0 }, end: { line: i, character: L[i].length } } }) }; };
const S = (d, i) => { const t = d.lineAt(i).text; return X.meosClockDelSpot(d, i, t, X.meosClockFcParse(t)); };
const A = '<!-- Mew!UFC ⏰🚨 🔔/🔔 ↺↻(0y0d0h1m0s)×2 2026-12-21 16:43.30p✓ // Time up at dd # 1. -->', B = '<!-- Mew!UFC ⏰ 🔔/🔔 ↺↻(0y0d0h1m0s)×1 2026-12-21 16:43.30p✓ -->', R = '<!-- Mew!UFC ⏰ 🔔/🔔 ↺↻8h 2026-12-21 13:00.00p // D -->', W = '<!-- Mew!UFC ⏰ 🔔/🔔 ↺↻(5h)×1 // C2 -->';
{ const d = D(A), c = X.meosClockFcParse(A), s = X.meosClockFcScan(d); ok(c && c.done && c.ufc && s.length === 1, '読める・✓', [c && c.done, c && c.ufc, s.length]); ok(S(d, 4) === A.indexOf('✓') + 2, '×は ✓ の後ろ・隠した尻の1字内側', S(d, 4)); ok(X.meosClockLineHints(null, d, 4).filter(h => h.tip).length === 1, '札も出る'); }
{ const d = D(B); ok(S(d, 4) === B.indexOf('✓') + 2, '題の無い行', S(d, 4)); }
ok(S(D(R), 4) === R.indexOf('p //') + 2 && S(D(R.replace('⏰', '⏰⏸2')), 4) > 0, '走っている⏰・⏸にも出す'); ok(S(D(R.replace('⏰', '⏰🔐')), 4) === -1 && S(D(B.replace('⏰', '⏰🔐')), 4) > 0, '🔐は鳴り終えるまで出さない'); ok(S(D(B.replace('UFC ', 'FC ')), 4) > 0, '鳴り終えて FC に書き換わった行にも出す');
{ const d = D(B, W); ok(S(d, 4) > 0 && S(d, 5) > 0, '鎖の途中でも出す'); } { const d = D(B, R); ok(S(d, 4) > 0, '次の⏰が独立(起点あり)なら出す'); } { const d = D(A, B); ok(S(d, 4) > 0 && S(d, 5) > 0, '全部済んだら全部に出す'); }
{ const hs = fs.readFileSync(path.join(SRC, 'helper/meos-helper.js'), 'utf8'); ok(/if \(!on\) on = gateHintOver\(\);/.test(hs) && (hs.match(/nearGate\(\) (\|\||&&) !?gateHintNear\(\)/g) || []).length === 2, 'ぶら下がる知らせの上= 手・近くでは見張りを起こす'); }
console.log(ng ? 'NG ' + ng : '全項目 PASS'); process.exit(ng ? 1 : 0);
