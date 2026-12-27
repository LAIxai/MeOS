// v5.1.1471: 🚢の⏰= 手が止まっている時だけ連れて行く・触っている間は⏰をぶら下げて待つ。本物の画面・ポインター・エディターには触らない
const fs = require('fs'), path = require('path'), os = require('os'); let ng = 0; const ok = (c, m, x) => { if (!c) { ng++; console.log('NG ' + m, x === undefined ? '' : JSON.stringify(x)); } };
const hs = fs.readFileSync(path.join(__dirname, 'helper', 'meos-helper.js'), 'utf8'), xs = fs.readFileSync(path.join(__dirname, 'extension.js'), 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('切り出せない ' + a); return s.slice(i, j); };
// ---- 係
{ const W = { now: 1e6, idle: 0, file: null, seat: { x: 600, y: 998 }, on: false, alive: true }, urls = [], log = []; let stops = 0, paints = 0;
  const win = { frame: { origin: { x: 0, y: 0 }, size: { width: 56, height: 52 } }, setFrameOrigin: p => { win.frame.origin.x = p.x; win.frame.origin.y = p.y - 2; } }, dockOut = { logo: false, shown: false, win, leaveAt: 0 };
  const $ = Object.assign(x => x, { NSFileManager: { defaultManager: { fileExistsAtPath: () => !!W.file, removeItemAtPathError: () => { W.file = null; } } }, NSString: { stringWithContentsOfFileEncodingError: () => W.file }, NSMakePoint: (x, y) => ({ x, y }), CGEventSourceSecondsSinceLastEventType: () => W.idle });
  const hide = () => { dockOut.shown = false; }, show = () => { dockOut.logo = true; dockOut.shown = true; };
  const H = new Function('$', 'ObjC', 'Date', 'hlog', 'dockOut', 'dockOutShowLogo', 'dockOutHide', 'dockOutPaint', 'dockOutOnWin', 'gateSeat', 'warpUrl', 'openWarp', 'stopBell', 'ownerAlive', 'owner', 'const dir = "", gateRest = { off: false };\n' + cut(hs, "  const gateCalm = ", '  let gateVer = null;') + '\nreturn { tick: gateClkTick, press: gateClkPress, wait: gateClkWait, end: gateClkEnd, on: gateClkOn };')
    ($, { unwrap: x => x }, { now: () => W.now }, m => log.push(m), dockOut, show, hide, () => { paints++; }, () => W.on, () => W.seat, (a, bell) => 's://warp?key=' + a.key + (bell ? '&bell=1' : ''), u => urls.push(u), () => { stops++; }, () => W.alive, 1);
  const go = ms => { for (let i = 0; i < ms; i += 100) { W.now += 100; H.tick(); } }, put = k => { W.file = JSON.stringify({ t: W.now, uri: 'u', key: k, name: k }); };
  go(1000); ok(!dockOut.shown && !H.on(), '頼まれなければ出ない');
  put('a'); W.seat = null; go(500); ok(!dockOut.shown, '札の席が決まるまで出さない'); W.seat = { x: 600, y: 998 }; go(200); ok(dockOut.shown && H.on(), '⏰をぶら下げる'); const p0 = paints; go(5000); ok(paints === p0, '描き直し続けない', paints - p0);
  W.idle = 60; go(1000); ok(!urls.length, 'エディターが居る時に飛ぶのは拡張の役'); hide(); go(200); ok(dockOut.shown, 'メニューで隠れても出し直す');
  ok(H.press() && urls.join() === 's://warp?key=a&ship=1' && !W.file && stops === 1 && !dockOut.shown, '押す= ワープ・鐘も止める', urls); go(1000); ok(!H.on(), '押した後は出直さない');
  put('b'); go(100); W.now += 100; ok(H.press() && urls.length === 1 && H.on(), '出た直後(0.5秒)の押しは受けない'); go(1000); put('c'); go(200); W.now += 600; ok(H.press() && /key=c/.test(urls[1]), '次の⏰が鳴ったら新しい方へ', urls);
  put('d'); go(1000); W.file = null; go(200); ok(!H.on(), '拡張が連れて行ったら消える'); put('e'); go(1000); H.end(); ok(!W.file && !H.on(), 'Shift= 行かない(拡張にも伝わる)'); put('f'); go(1800000); ok(W.file && H.on(), '打ち続けている間は、いつまでも待つ'); W.alive = false; go(200); ok(!W.file && !H.on(), '待っていた拡張が閉じたら消える'); W.alive = true;
  urls.length = 0; W.idle = 30; ok(H.wait({ key: 'g' }) === false, '閉じている時・手が止まっていれば今まで通り起こす'); W.idle = 2; ok(H.wait({ key: 'g' }) === true, '触っていれば待つ'); go(3000); ok(H.on() && dockOut.shown && !urls.length, '閉じていても⏰をぶら下げる'); W.idle = 4.9; go(300); ok(!urls.length, '5秒までは待つ'); W.idle = 5; go(200); ok(urls.join() === 's://warp?key=g&bell=1' && !H.on(), '手が止まったら起こす', urls);
  ok(/SHIP_IDLE = 5;/.test(hs) && /MEOS_SHIP_IDLE_MS = 5000;/.test(xs), '拡張と係の秒数が揃っている');
  ok(/if \(!a\.anchor && !gateClkWait\(a\)\) openWarp\(warpUrl\(a, true\)\)/.test(hs) && /else \{ if \(gateClkPress\(\)\) return; if \(gatePzPress\(\)\) return;/.test(hs) && hs.indexOf('if (gateClkTick()) return;') < hs.indexOf('if (gateStay) { if (edRunning())'), '係の繋ぎ'); }
// ---- 拡張
(async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ship-')); let helper = true, idle = 0, goes = 0, stops = 0, ringing = true, line = 5, timers = []; const fired = async () => { const t = timers; timers = []; for (const f of t) await f(); };
  const ed = { document: { uri: 'u' }, selection: { active: { get line() { return line; } } } }, src = cut(xs, 'const MEOS_SHIP_IDLE_MS', 'function meosHandIdle()') + 'const meosHandIdle = async () => idle_();\n' + cut(xs, 'function meosShipDrop()', 'async function meosPseudoTimeUp(');
  let now = 1e6; const X = new Function('idle_', 'vscode', 'meosScopeRangeNow', 'meosHelperOn', 'meosHelperDir', 'meosDbg', 'meosIsRinging', 'meosStopRinging', 'setTimeout', 'clearTimeout', 'Date', 'require', src + '\nreturn { hold: meosShipHold, press: meosShipPress, cur: () => _meosShip };')
    (() => idle, { window: { activeTextEditor: ed } }, () => ({ from: 100, to: 200 }), () => helper, () => dir, () => { }, () => ringing, () => { stops++; ringing = false; }, f => { timers.push(f); return 1; }, () => { timers = []; }, { now: () => now }, require);
  const f = path.join(dir, 'gate-clock'), sc = { uri: 'u', key: 'k', name: 'n' }, g = async () => { goes++; };
  idle = -1; ok(await X.hold(sc, g) === '', '測れない時は今まで通り直ぐ'); idle = 5000; ok(await X.hold(sc, g) === '' && !fs.existsSync(f), '5秒触っていなければ直ぐ連れて行く');
  idle = 500; line = 150; ok(await X.hold(sc, g) === 'inside' && !X.cur(), 'その膜で打っている時は動かさない'); line = 5;
  ok(await X.hold(sc, g) === 'hang' && JSON.parse(fs.readFileSync(f, 'utf8')).key === 'k', '触っていれば⏰を頼む'); idle = 3000; await fired(); ok(!goes && X.cur() && timers.length === 1, '打ち続けている間は待つ'); idle = 5100; await fired(); ok(goes === 1 && !X.cur() && !fs.existsSync(f) && !timers.length, '手が止まったら1度だけ連れて行く', goes);
  idle = 0; await X.hold(sc, g); ok(await X.press() && goes === 2 && stops === 1 && !fs.existsSync(f), '押したら直ぐ・鐘も止める'); ok(await X.press() === false, '待っていない時の押しは ふつうのワープへ');
  await X.hold(sc, g); fs.unlinkSync(f); idle = 30000; await fired(); ok(goes === 2 && !X.cur(), 'Shift で隠したら連れて行かない'); idle = 0; await X.hold(sc, g); now += 1800000; await fired(); ok(goes === 2 && fs.existsSync(f), '30分打ち続けても待つ'); idle = 20100; await fired(); ok(goes === 3 && !fs.existsSync(f), '手が止まれば必ず連れて行く');
  idle = 0; await X.hold(sc, g); await X.hold({ uri: 'u', key: 'k2' }, g); ok(JSON.parse(fs.readFileSync(f, 'utf8')).key === 'k2' && timers.length === 1, '次の⏰が鳴ったら入れ替わる'); helper = false; ok(await X.hold(sc, g) === 'wait' && !fs.existsSync(f), '係が居なければ⏰は無い→ 知らせは出す'); X.press(); fs.rmSync(dir, { recursive: true });
  ok(/if \(_ship1471 === 'hang'\) return;[^\n]*\n  vscode\.window\.showInformationMessage\('MeOS: Time is up/.test(xs), '⏰が出ている時は知らせを出さない');
  { const calls = [], V = { window: { state: { focused: true }, activeTextEditor: {} }, commands: { executeCommand: async c => { calls.push(c.split('.').pop()); } } }, S = new Function('vscode', cut(xs, 'async function meosImeSettle()', 'async function meosShipPress()') + '\nreturn meosImeSettle;')(V);
    await S(); ok(calls.join() === 'focusStatusBar,focusActiveEditorGroup', '飛ぶ前に焦点を外して戻す= 変換を確定', calls); V.window.state.focused = false; await S(); ok(calls.length === 2, '窓が前に無い時は触らない');
    ok(/const _go1471 = async \(\) => \{\n\s*await meosImeSettle\(\);[^\n]*\n\s*await meosJumpToScope\(scope, true\);/.test(xs), '連行の直前に確定'); }
  const up = cut(xs, 'async function meosPseudoTimeUp(', '// ★★★v4.1.76'), a = up.indexOf('if (!_siren && meosClockAnchoredNow(scope))'), b = up.indexOf('const _go1471 ='), c = up.indexOf('await meosShipHold(scope, _go1471)'); ok(a > 0 && a < b && b < c && up.indexOf('meosRevealAgainAfterBell(') > b && up.indexOf('meosRevealAgainAfterBell(') < c, '⚓の後・見せ直しも連れて行った時だけ', [a, b, c]);
  console.log(ng ? 'NG ' + ng + '件' : '全項目 PASS');
})();
