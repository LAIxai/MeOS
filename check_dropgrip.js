// v5.1.1547: Shift+ドラッグの間だけ、握りの絵をポインターの横に出す(mGATE)。本物の画面・ポインターには触らない
const fs = require('fs'), path = require('path'); let ng = 0, n = 0; const ok = (c, m, x) => { n++; if (!c) { ng++; console.log('NG ' + m, x === undefined ? '' : JSON.stringify(x)); } };
const hs = fs.readFileSync(path.join(__dirname, 'helper', 'meos-helper.js'), 'utf8'), xs = fs.readFileSync(path.join(__dirname, 'extension.js'), 'utf8');
const cut = (s, a, b) => { const i = s.indexOf(a), j = s.indexOf(b, i); if (i < 0 || j < 0) throw new Error('切り出せない ' + a); return s.slice(i, j); };
const W = { now: 1e6, btn: 0, flag: 0, cnt: 5, types: ['public.file-url'], file: '1', bid: 'ed', p: { x: 500, y: 300 }, wins: [], shown: 0, at: null, timers: 0, lists: 0, hid: 0, bad: 0 };
const ed = { kCGWindowLayer: 0, kCGWindowAlpha: 1, kCGWindowOwnerPID: 1, kCGWindowBounds: { X: 100, Y: 100, Width: 900, Height: 800 } }, drag = { kCGWindowLayer: 500, kCGWindowAlpha: 1, kCGWindowOwnerPID: 9, kCGWindowBounds: { X: 480, Y: 680, Width: 90, Height: 40 } }; W.wins = [drag, ed];
const win = { setOpaque() { }, setContentSize() { }, setFrameOrigin: p => { W.at = p; }, get orderFrontRegardless() { W.shown = 1; return 1; }, orderOut: () => { W.shown = 0; } };
const $ = Object.assign(x => x, { NSPasteboard: { pasteboardWithName: () => ({ get changeCount() { return W.cnt; }, types: 'T' }) }, NSEvent: { get pressedMouseButtons() { return W.btn; }, get modifierFlags() { return W.flag; }, get mouseLocation() { return W.p; } },
  NSString: { stringWithContentsOfFileEncodingError: () => W.file }, NSTimer: { timerWithTimeIntervalTargetSelectorUserInfoRepeats: () => { W.timers++; return { get invalidate() { W.timers--; return 1; } }; } }, NSRunLoop: { currentRunLoop: { addTimerForMode() { } } },
  CGMainDisplayID: () => 1, CGDisplayHideCursor: () => { W.hid++; return 0; }, CGDisplayShowCursor: () => { W.hid--; return 0; }, CGWindowListCopyWindowInfo: () => { W.lists++; return 'L'; }, NSScreen: { screens: { objectAtIndex: () => ({ frame: { size: { height: 1000 } } }) } }, NSRunningApplication: { runningApplicationWithProcessIdentifier: () => ({ isNil: () => false, get bundleIdentifier() { return W.bid; } }) },
  NSMakeRect: () => 0, NSMakePoint: (x, y) => ({ x, y }), NSMakeSize: () => 0, NSColor: {}, NSPanel: { alloc: { initWithContentRectStyleMaskBackingDefer: () => win } }, NSImageView: { alloc: { initWithFrame: () => ({}) } } });
const ObjC = { deepUnwrap: x => x === 'T' ? W.types : x === 'L' ? W.wins : x, castRefToObject: x => x, unwrap: x => x }; if (!String.prototype.isNil) Object.defineProperty(String.prototype, 'isNil', { value: () => false });
const G = new Function('$', 'ObjC', 'Date', 'hlog', 'handFile', 'handRead', 'handCur', 'moveCur', 'doCurS', 'ticker', 'edBundle', cut(hs, '  const dropG = {', '  const modsTick = ') + '\nreturn { tick: dropGTick, step: dropGStep, end: dropGEnd, g: dropG };')($, ObjC, { now: () => W.now }, () => { }, () => '', () => { }, { n: 'btron' }, k => { W.pic = k; return { image: { size: { width: 24, height: 26 } }, hotSpot: { x: 0, y: 5 } }; }, () => 2, null, () => 'ed');
const go = (ms) => { for (let i = 0; i < ms; i += 20) { W.now += 20; if (i % 100 === 0) G.tick(); if (G.g.on) try { G.step(); } catch (e) { G.end(); } if (W.hid !== W.shown) W.bad++; } }, end = () => { W.btn = 0; W.flag = 0; go(200); };
const start = () => { go(200); W.btn = 1; go(100); W.cnt += 2; go(200); };
W.flag = 0x20000; W.btn = 1; go(300); ok(!G.g.on && !W.shown, '起きた時から押していた= 出さない'); end();
W.btn = 1; W.flag = 0x20000; go(500); ok(!G.g.on && !W.lists, 'Shift+ふつうの選択(何も運んでいない)では出さない・窓も調べない'); end();
start(); ok(G.g.on && !W.shown, 'ただのドラッグ= 出さない'); W.flag = 0x20000; go(40); ok(W.shown && W.pic === 'grip' && W.at.x === 500 && W.at.y === 300 - 52 + 10, 'Shift を足すと握り(当たりが矢の先)', W.at); W.p = { x: 600, y: 300 }; go(20); ok(W.at.x === 600, '付いて動く');
W.flag = 0; go(40); ok(!W.shown, 'Shift を離すと消える'); W.flag = 0x120000; go(40); ok(!W.shown, 'Shift+Cmd では出さない'); W.flag = 0x20000; go(40); W.p = { x: 50, y: 300 }; go(200); ok(!W.shown, 'エディターの外では消える'); W.p = { x: 600, y: 300 }; go(200); ok(W.shown, '戻ると出る');
end(); ok(!W.shown && !G.g.on && W.timers === 0, '放すと消えて、速い見張りも止まる', W.timers);
W.wins = [Object.assign({}, ed, { kCGWindowOwnerPID: 2 }), ed]; W.bid = 'other'; start(); W.flag = 0x20000; go(300); ok(!W.shown, '手前が別のアプリの窓= 出さない'); end(); W.bid = 'ed'; W.wins = [drag, ed];
W.types = ['public.utf8-plain-text']; start(); W.flag = 0x20000; go(300); ok(!G.g.on && !W.shown, 'ファイルでない物(文字)では出さない'); end(); W.types = ['public.file-url'];
W.file = '0'; start(); W.flag = 0x20000; go(300); ok(!G.g.on && !W.shown, 'Drop on Me が OFF= 出さない'); end(); W.file = '1'; start(); W.flag = 0x20000; go(300); ok(W.shown, 'もう1度運んでも出る'); end(); ok(!W.shown && W.timers === 0, '終わり');
ok(!W.bad && W.hid === 0, '矢は握りの間だけ隠れる(いつも1対1)', [W.bad, W.hid]);
start(); W.flag = 0x20000; go(100); const w0 = W.wins; W.wins = null; go(300); ok(!W.shown && W.hid === 0, '途中で転んでも矢は戻る'); W.wins = w0; end();
ok(/try \{ dropGTick\(\); \}/.test(hs) && /'drop:': .*dropGStep\(\); \} catch \(e\) \{ dropGEnd\(\);/.test(hs), '見張りに載っている'); ok(/'drop-move'\), meosDropTextOn\(\) \? '1' : '0'/.test(xs) && /function meosDropTextTell\(\) \{ meosDropMoveFile\(\);/.test(xs), '拡張が ON/OFF を書く');
console.log(ng ? 'NG ' + ng : '全項目 PASS ' + n); process.exit(ng ? 1 : 0);
