// v5.1.1466: 離席で閉じた後= 大きい mGATE を出し続け、その谷へポインターを運ぶ / 保存後の書き込みを待ってから閉じる。本物の画面・ポインター・エディターには触らない
const fs = require('fs'), path = require('path'); let ng = 0; const ok = (c, m, x) => { if (!c) { ng++; console.log('NG ' + m, x === undefined ? '' : JSON.stringify(x)); } };
const hs = fs.readFileSync(path.join(__dirname, 'helper', 'meos-helper.js'), 'utf8'), xs = fs.readFileSync(path.join(__dirname, 'extension.js'), 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('切り出せない ' + a); return s.slice(i, j); };
const W = { now: 1e6, run: true, asleep: false, req: null, warps: [], shows: 0, near: false, canOpen: true };
const rect = { origin: { x: 600, y: 1000 }, size: { width: 300, height: 24 } }, win = { isNil: () => false, isVisible: false, frame: { origin: { x: 590, y: 946 }, size: { width: 56, height: 52 } }, convertRectToScreen: () => rect };
const $ = Object.assign(() => null, { NSFileManager: { defaultManager: { fileExistsAtPath: () => !!W.req, removeItemAtPathError: () => { W.req = null; } } }, NSString: { stringWithContentsOfFileEncodingError: () => W.req }, NSScreen: { screens: { objectAtIndex: () => ({ frame: { size: { height: 1024 } } }) } },
  CGWarpMouseCursorPosition: p => W.warps.push(p), CGAssociateMouseAndMouseCursorPosition: () => { }, CGDisplayIsAsleep: () => W.asleep ? 1 : 0, CGMainDisplayID: () => 1 });
const src = 'const DOCK_OUT_HIDDEN = true, DOCK_OUT_LOGO = true, DO_LG = 44, DO_LX = 6, logoW = 20, imgAllW = 200, dir = "", menuUp = false;\n' + cut(hs, '  let gateStay = null;', '  const dockOutTick = ') + cut(hs, '  let gateWant = null;', '  const modsTick = ') + '\nreturn { tick: () => { gatePtr(); dockOutTickLogo(); }, stay: () => gateStay, press: () => { gateStay = null; dockOutHide(); } };';
const dockOut = { shown: false, win, leaveAt: 0, downAt: -1 }, show = () => { if (!W.canOpen) return; W.shows++; dockOut.shown = true; win.isVisible = true; }, hide = () => { dockOut.shown = false; win.isVisible = false; dockOut.leaveAt = 0; };
const G = new Function('$', 'ObjC', 'Date', 'hlog', 'edRunning', 'dockOut', 'dockOutShowLogo', 'dockOutHide', 'dockOutNearLogo', 'dockOutOnWin', 'pieceHit', 'tracking', 'item', src)($, { unwrap: x => x }, { now: () => W.now }, () => { }, () => W.run, dockOut, show, hide, () => W.near, () => false, () => '', () => false, { button: { window: win, bounds: {}, convertRectToView: () => rect } });
const go = (ms) => { for (let i = 0; i < ms; i += 100) { W.now += 100; G.tick(); } };
go(2000); ok(!dockOut.shown && !W.warps.length, '頼まれなければ何もしない');
W.req = JSON.stringify({ t: W.now }); go(3000); ok(!W.warps.length, 'エディターが居る間は運ばない');
W.run = false; go(3000); ok(W.warps.length === 1 && W.warps[0].x === 618 && Math.abs(W.warps[0].y - (1024 - (950 + 44 * 0.32))) < 0.01, '大きいロゴの谷へ1度だけ', W.warps);
go(20000); ok(dockOut.shown, 'ポインターが外れても大きいロゴは出たまま');
W.asleep = true; go(5000); W.asleep = false; go(500); ok(W.warps.length === 1, '起きて直ぐは運ばない'); go(3000); ok(W.warps.length === 2, '画面が起きたらもう1度だけ', W.warps.length);
W.run = true; go(1000); ok(!G.stay() && !dockOut.shown, 'エディターが起きたら、いつもの出し方へ(離れていれば隠れる)');
W.asleep = true; go(1000); W.asleep = false; go(3000); ok(W.warps.length === 2, 'エディターが居る時の眠り/目覚めでは運ばない');
W.req = JSON.stringify({ t: W.now }); W.run = false; go(3000); G.press(); go(1000); ok(!dockOut.shown && !G.stay(), '押したら隠れたまま');
W.canOpen = false; W.req = JSON.stringify({ t: W.now }); W.warps.length = 0; go(3000); ok(W.warps.length === 1 && !G.stay(), '出せない時は小さいロゴへ', W.warps);
ok(/分身のロゴを押した→ 隠す'\); gateStay = null; dockOutHide\(\)/.test(hs), '分身を押すと出しっぱなしを解く');
(async () => {
  const J = new Function(cut(xs, 'const _meosSaveJobs = ', 'async function meosAwayLeave(') + '\nreturn { jobs: _meosSaveJobs, done: meosSaveJobsDone };')();
  ok(await J.done(50) === true, '書き込みが無ければ待たない'); let end; const p = new Promise(r => { end = r; }); J.jobs.add(p); p.then(() => J.jobs.delete(p)); setTimeout(end, 30); ok(await J.done(2000) === true && !J.jobs.size, '書き込みが終わるまで待つ');
  J.jobs.add(new Promise(() => { })); ok(await J.done(40) === false, '終わらない時は時間切れで進む');
  const lv = cut(xs, 'async function meosAwayLeave(', "executeCommand('workbench.action.quit')"), a = lv.indexOf('await d.save()'), b = lv.indexOf('await meosSaveJobsDone('), c = lv.indexOf('action.files.revert'), d = lv.indexOf('_vaultKeys.clear()'); ok(a > 0 && a < b && b < c && c < d, '保存→待つ→戻す→鍵を捨てる→終了 の順', [a, b, c, d]);
  const sv = cut(xs, 'const _job = (async', '差分0'); ok(/_meosSaveJobs\.add\(_job\)/.test(sv) && /finally \{ _meosSaveJobs\.delete\(_job\)/.test(sv), '保存後の書き込みを控える');
  console.log(ng ? 'NG ' + ng + '件' : '全項目 PASS');
})();
