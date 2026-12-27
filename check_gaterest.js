// v5.1.1626: ぶら下がりに3秒乗せて押さない→退く・10秒後に戻る。本物の画面・ポインターには触らない
const fs = require('fs'), path = require('path'); let ng = 0; const ok = (c, m, x) => { console.log((c ? '  ok  ' : ' NG   ') + m); if (!c) { ng++; if (x !== undefined) console.log(x); } };
const hs = fs.readFileSync(path.join(__dirname, 'helper', 'meos-helper.js'), 'utf8'), i = hs.indexOf('  const GATE_DWELL = '), j = hs.indexOf('  const gateRestTick = ', i);
const mk = () => new Function(hs.slice(i, j) + 'return { r: gateRest, s: gateRestStep };')(), Z = [{ x: 100, y: 100, w: 200, h: 30 }], IN = [150, 110], OUT = [500, 500];
// 0.1秒ごとに進める。pos(ms) が座標、up= 札が出ているか
const run = (o, from, to, pos, x) => { const ev = []; for (let t = from; t <= to; t += 100) { const p = pos(t), inn = p[0] >= 100 && p[0] <= 300 && p[1] >= 100 && p[1] <= 130; const e = o.s(o.r, Object.assign({ now: t, x: p[0], y: p[1], pr: false, over: inn && !o.r.off, need: false, z: Z }, typeof x === 'function' ? x(t) : x)); if (e) ev.push(e + '@' + t); } return ev; };
const T = 1e6, go = t => t < T + 500 ? OUT : IN;
{ const o = mk(); let e = run(o, T, T + 3400, go); ok(!e.length, '3秒に足りなければ退かない', e); e = run(o, T + 3500, T + 3600, go); ok(e.length === 1 && /^off/.test(e[0]), '乗せて3秒で退く', e);
  e = run(o, T + 3700, T + 30000, t => [IN[0] + (t / 100) % 7 * 3, 110]); ok(!e.length, '10秒過ぎても、その場所で動いている間は戻らない', e); e = run(o, T + 30100, T + 30200, () => OUT); ok(e.length === 1 && /^back/.test(e[0]), '出たら戻る', e); }
{ const o = mk(); run(o, T, T + 3600, go); const e = run(o, T + 3700, T + 20000, () => OUT); ok(e.length === 1 && e[0] === 'back@' + (T + 13500), '直ぐ離れても10秒後に戻る', e); }
{ const o = mk(); const e = run(o, T, T + 9000, go, t => ({ pr: t >= T + 2500 && t < T + 2700 })); ok(e.length === 1 && e[0] === 'off@' + (T + 5700), '押したら数え直し', e); }
{ const o = mk(); let e = run(o, T, T + 60000, () => IN, t => ({ over: t > T + 5000 })); ok(!e.length, '置きっぱなしの所へ出た札は退かない', e); e = run(o, T + 60100, T + 63300, t => [160, 110]); ok(e.length === 1 && /^off/.test(e[0]), '動かしたらそこから3秒', e); }
{ const a = mk(), b = mk(); const ea = run(a, T, T + 60000, go, { need: true }), eb = run(b, T, T + 60000, go); ok(ea.length === 2 && /^back/.test(ea[1]), '赤い札/⏰= 乗せたまま席を外しても戻る', ea); ok(eb.length === 1, 'M だけなら居る間は戻らない', eb); }
ok(hs.indexOf('gateRestTick(); try { dockOutTick();') > 0 && /menuUp \|\| gateRest\.off \? null/.test(hs) && (hs.match(/if \(gateRest\.off\) \{ if \(dockOut\.shown\) dockOutHide\(\)/g) || []).length === 2 && /!gateStay && dockOutOnWin/.test(hs), '係に繋がっている・エディターを起こす M は退かない');
console.log(ng ? 'NG ' + ng + ' 件' : '全項目 PASS'); process.exit(ng ? 1 : 0);
