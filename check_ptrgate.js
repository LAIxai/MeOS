// v5.1.1466: 離席で閉じた後= 大きい mGATE を出し続け、その谷へポインターを運ぶ / 保存後の書き込みを待ってから閉じる。本物の画面・ポインター・エディターには触らない
const fs = require('fs'), path = require('path'); let ng = 0; const ok = (c, m, x) => { if (!c) { ng++; console.log('NG ' + m, x === undefined ? '' : JSON.stringify(x)); } };
const hs = fs.readFileSync(path.join(__dirname, 'helper', 'meos-helper.js'), 'utf8'), xs = fs.readFileSync(path.join(__dirname, 'extension.js'), 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('切り出せない ' + a); return s.slice(i, j); };
const W = { now: 1e6, run: true, asleep: false, req: null, warps: [], shows: 0, near: false, on: false, alive: false, ver: null, canOpen: true };
const rect = { origin: { x: 600, y: 1000 }, size: { width: 300, height: 24 } }, win = { isNil: () => false, isVisible: false, setFrameOrigin: p => { W.moves = (W.moves || 0) + 1; win.frame.origin.x = p.x; win.frame.origin.y = p.y - 2; }, frame: { origin: { x: 590, y: 946 }, size: { width: 56, height: 52 } }, convertRectToScreen: () => rect };
const urls = []; let paints = 0; const pzl = { ch: 'c' };
const $ = Object.assign(() => null, { NSFileManager: { defaultManager: { fileExistsAtPath: p => /gate-piece/.test(p) ? !!W.ver : !!W.req, removeItemAtPathError: p => { if (/gate-piece/.test(p)) W.ver = null; else W.req = null; } } }, NSString: { stringWithContentsOfFileEncodingError: p => /gate-piece/.test(p) ? W.ver : W.req }, NSMakePoint: (x, y) => ({ x, y }), NSScreen: { screens: { count: 1, objectAtIndex: () => ({ frame: { origin: { x: 0, y: 0 }, size: { width: 2240, height: 1024 } } }) } },
  CGWarpMouseCursorPosition: p => W.warps.push(p), CGAssociateMouseAndMouseCursorPosition: () => { }, CGDisplayIsAsleep: () => W.asleep ? 1 : 0, CGMainDisplayID: () => 1 });
const src = 'const DOCK_OUT_HIDDEN = true, DOCK_OUT_LOGO = true, DO_LG = 44, DO_LX = 6, logoW = 20, imgAllW = 200, dir = "", menuUp = false, owner = 1, scheme = "s", ext = "e";\n' + cut(hs, '  let gateStay = null;', '  const dockOutTick = ') + cut(hs, '  let gateWant = null;', '  const modsTick = ') + '\nreturn { tick: () => { gatePtr(); dockOutTickLogo(); }, stay: () => gateStay, press: () => { gateStay = null; dockOutHide(); }, pzShow: gatePzShow, pzPress: gatePzPress, verEnd: gateVerEnd, pz: gatePz };';
const dockOut = { logo: true, pz: 0, shown: false, win, leaveAt: 0, downAt: -1 }, show = () => { if (!W.canOpen) return; W.shows++; if (W.seat) { win.frame.origin.x = W.seat.x; win.frame.origin.y = W.seat.y; } dockOut.pz = 0; dockOut.shown = true; win.isVisible = true; }, hide = () => { dockOut.shown = false; dockOut.pz = 0; win.isVisible = false; dockOut.leaveAt = 0; };
const G = new Function('$', 'ObjC', 'Date', 'hlog', 'edRunning', 'dockOut', 'dockOutShowLogo', 'dockOutHide', 'dockOutNearLogo', 'dockOutOnWin', 'pieceHit', 'tracking', 'item', 'pzl', 'dockOutPaint', 'openWarp', 'ownerAlive', src)($, { unwrap: x => x }, { now: () => W.now }, () => { }, () => W.run, dockOut, show, hide, () => W.near, () => W.on, () => '', () => false, { button: { window: win, bounds: {}, convertRectToView: () => rect } }, pzl, () => { paints++; }, u => urls.push(u), () => W.alive);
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
// v5.1.1467: M を押した後= 同じ場所が🔴のピースに
W.canOpen = true; W.run = false; W.req = JSON.stringify({ t: W.now }); go(3000); ok(dockOut.shown && !G.pz(), '離席の後は M'); ok(!G.pzPress(), 'M の時はピースの押しにならない');
ok(G.pzShow(false) && G.pz() && !G.stay() && paints === 1, '押したら🔴のピースへ'); W.run = true; go(300); ok(G.pzPress() && !urls.length && G.pz(), 'ダブルクリックの2つ目は受けない');
go(20000); ok(dockOut.shown && G.pz(), '起動待ちの間は離れても消えない'); W.alive = true; go(5000); ok(dockOut.shown, '用意が出来て直ぐは消えない'); go(7000); ok(!dockOut.shown && !G.pz(), '10秒過ぎて離れていれば隠れる');
W.near = true; go(200); ok(dockOut.shown && !G.pz(), '近づけ直すと M'); G.pzShow(true); go(1000); ok(G.pzPress() && urls.join() === 's://e/puzzle?ch=c' && !dockOut.shown, 'ピースを押すと🔴の所へ', urls); go(200); ok(dockOut.shown && !G.pz(), 'その後は M に戻る');
G.pzShow(true); W.near = false; go(1000); ok(!dockOut.shown, '動いていた時は離れたら直ぐ隠れる'); 
// v5.1.1468: 版が上がったら🔴のピースをぶら下げる
const nw = W.warps.length; go(2000); W.seat = { x: 632, y: 946 }; W.ver = String(W.now); W.alive = false; go(500); ok(!dockOut.shown && W.ver, '拡張が起きるまで待つ'); W.alive = true; rect.origin.y = -11; go(1500); ok(!dockOut.shown && W.ver, '札が画面の外に居る間は出さない'); rect.origin.y = 1000; go(300); ok(!dockOut.shown, '札が落ち着くまで待つ'); go(700); ok(W.warps.length === nw + 1 && W.warps[nw].x === win.frame.origin.x + 28, '拡大ボタンの真ん中へ', W.warps[nw]); ok(win.frame.origin.x === 600 + 50 + 10 - 28 && W.moves === undefined, '席は札のロゴの真下', win.frame); rect.origin.x = 700; go(200); ok(win.frame.origin.x === 732, '札が動いたら付いて行く', win.frame); go(1400); rect.origin.x = 702; go(300); rect.origin.x = 699; go(300); ok(W.moves === 1, '高さの直しや数字の揺れでは動かさない', W.moves); rect.origin.x = 600; go(200); ok(dockOut.shown && G.pz() && W.ver, '版が上がったら🔴のピース(印はまだ残す= 係の起こし直しに備える)');
hide(); go(200); ok(dockOut.shown && G.pz(), 'メニューで隠れても出し直す'); go(3000); ok(!W.ver && dockOut.shown, '3秒で印を消す'); go(40000); ok(dockOut.shown, '離れていても出たまま'); go(20000); ok(!dockOut.shown, '60秒で隠れる'); ok(W.warps.length === nw + 1, 'ポインターを1度だけ運ぶ', W.warps.length - nw);
W.ver = String(W.now); go(1000); urls.length = 0; ok(G.pzPress() && urls.length === 1, '押したらワープ'); go(3000); ok(!dockOut.shown && !W.ver, '押した後は出直さない');
W.ver = String(W.now); go(1000); G.verEnd(); hide(); go(3000); ok(!dockOut.shown, 'Shift で隠したら出直さない'); W.ver = String(W.now - 700000); go(500); ok(!dockOut.shown && !W.ver, '古い印では出さない');
ok(/'gate-piece'\), String\(Date\.now\(\)\)/.test(xs), '拡張が印を置く'); ok(/if \(dockOut\.logo\) \{ gateClkEnd\(\); gateVerEnd\(\);/.test(hs), 'Shift/Cmd で終わる');
pzl.ch = ''; dockOut.shown = true; ok(!G.pzShow(true), '🔴が無ければ今まで通り');
ok(/分身のロゴを押した→ 隠す'\); gateStay = null; dockOutHide\(\)/.test(hs), '分身を押すと出しっぱなしを解く');
// v5.1.1476: どの道で戻っても🔴がその字へ
{ const st = { meosPuzzleLast: 'c' }, posts = [], ctx = { globalState: { get: k => st[k], update: (k, v) => { st[k] = v; } } }, E = { document: { uri: 'a' }, selection: { active: { line: 0 } } }; let now = 1e6, q = [];
  const mk = () => new Function('extensionContext', 'getMeDockTargetEditor', 'vscode', 'meosDbg', 'meDockPanel', 'meosPuzzleBadgeFile', 'Date', 'setTimeout', 'clearTimeout', 'let _meosLastLineDone = true;\n' + cut(xs, 'const _meosRedNotes = []', '// v5.1.590: 消した字') + '\nreturn { set: meosPuzzleLastSet, move: meosRedMove, shift: meosRedShift, at: meosRedAt, boot: v => { _meosLastLineDone = v; } };')(ctx, () => E, { window: {} }, () => { }, { webview: { postMessage: m => posts.push(m.ch) } }, () => { }, { now: () => now }, f => { q.push(f); return q.length; }, i => { if (i) q[i - 1] = null; });
  let R = mk(); const run = () => { const a = q; q = []; for (const f of a) if (f) f(); }, mv = l => { const f = E.selection.active.line; E.selection.active.line = l; R.move(E, f, l); }, piece = (ch, l) => { now += 10000; R.set(ch); now += 500; mv(l); now += 900; run(); now += 10000; }, far = l => { now += 10000; mv(l); run(); }, red = () => st.meosPuzzleLast;
  E.selection.active.line = 188884; piece('T', 625); ok(red() === 'T' && st.meosPuzzlePrev === 'c', 'Ⓣ を押したら🔴は Ⓣ'); far(188885); ok(red() === 'c' && posts.join() === 'c', '⏰の連行で c の所へ戻ったら🔴も c(1474 の実際の手順)', st);
  far(0); ok(red() === 'c', '先頭では変えない'); far(626); ok(red() === 'T', '今日へ行けば Ⓣ'); far(0); far(300000); ok(red() === 'T', '控えの無い所では変えない'); far(188880); ok(red() === 'c', 'どこから戻っても c');
  E.selection.active.line = 188890; far(188900); ok(red() === 'c', '小さい移動では見ない'); piece('e', 50000); far(188890); ok(red() === 'c', 'e の後に戻っても c'); far(50010); ok(red() === 'e', 'e の所へ戻れば e');
  R.shift({ document: { uri: 'a' }, contentChanges: [{ text: '\n'.repeat(300), range: { start: { line: 20 }, end: { line: 20 } } }] }); run(); ok(R.at('a', 188890 + 300).ch === 'c' && R.at('a', 188890) === null, '上に300行書いても控えが付いて行く'); far(0); R = mk(); far(189190); ok(red() === 'c', '再起動しても控えが残る');
  R.boot(false); R.set('T', true); far(83065); R.boot(true); now += 400; mv(0); ok(!R.at('a', 83065), '起動の位置戻しの最後の移動は控えない'); R.boot(false); far(189190); ok(red() === 'T', '起動の位置戻しの間は変えない'); R.boot(true);
  ok(/if \(_prevCaret && e\.selections && e\.selections\[0\]\) meosRedMove\(/.test(xs) && !/meosRedFollow/.test(xs), '見る口は1か所'); }
(async () => {
  const J = new Function(cut(xs, 'const _meosSaveJobs = ', 'async function meosAwayLeave(') + '\nreturn { jobs: _meosSaveJobs, done: meosSaveJobsDone };')();
  ok(await J.done(50) === true, '書き込みが無ければ待たない'); let end; const p = new Promise(r => { end = r; }); J.jobs.add(p); p.then(() => J.jobs.delete(p)); setTimeout(end, 30); ok(await J.done(2000) === true && !J.jobs.size, '書き込みが終わるまで待つ');
  J.jobs.add(new Promise(() => { })); ok(await J.done(40) === false, '終わらない時は時間切れで進む');
  const lv = cut(xs, 'async function meosAwayLeave(', "executeCommand('workbench.action.quit')"), a = lv.indexOf('await d.save()'), b = lv.indexOf('await meosSaveJobsDone('), c = lv.indexOf('action.files.revert'), d = lv.indexOf('_vaultKeys.clear()'); ok(a > 0 && a < b && b < c && c < d, '保存→待つ→戻す→鍵を捨てる→終了 の順', [a, b, c, d]);
  const sv = cut(xs, 'const _job = (async', '差分0'); ok(/_meosSaveJobs\.add\(_job\)/.test(sv) && /finally \{ _meosSaveJobs\.delete\(_job\)/.test(sv), '保存後の書き込みを控える');
  console.log(ng ? 'NG ' + ng + '件' : '全項目 PASS');
})();
