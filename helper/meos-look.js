// {* ▼mCN=look_window // 👁 の窓(v5.1.1598・Mac だけ) *}
// 使い方: osascript -l JavaScript meos-look.js ファイル [頁]
// 俊克 12.25 pm03:48「クイックルックの題名に[DEBUG]と出る」「指定頁を表示する機能はないの?」
//   qlmanage -p は題名に必ず [DEBUG] を付け、頁も受け取れない。プレビュー.app にも頁を指定する口が無い
//   → 同じ部品で自分の窓を出す: PDF= PDFKit(字を選べる・頁から開く) / ほか= Quick Look の面(QLPreviewView)
// 閉じる= Space・Esc・Cmd+W。試験= MEOS_LOOK_TEST=絵の置き場(画面の外に出し、前へ出ず、絵を撮って終わる)
ObjC.import('Cocoa'); ObjC.import('Quartz');
function run(argv) {
  const file = argv[0], page = Math.max(1, parseInt(argv[1], 10) || 1), app = $.NSApplication.sharedApplication, env = $.NSProcessInfo.processInfo.environment;
  const te = env.objectForKey('MEOS_LOOK_TEST'), test = te.isNil() ? '' : ObjC.unwrap(te), url = $.NSURL.fileURLWithPath(file), name = ObjC.unwrap(url.lastPathComponent);
  app.setActivationPolicy(1);   // 1= Accessory(Dock に出ない)
  const scr = $.NSScreen.mainScreen.visibleFrame, SW = scr.size.width, SH = scr.size.height;
  let doc = null, W = Math.min(900, SW * .7), H = Math.min(700, SH * .8);
  const fit = (w, h) => { if (!(w > 0 && h > 0)) return; const k = Math.min(SW * .7 / w, SH * .86 / h); W = Math.max(420, w * k); H = Math.max(260, h * k); };
  if (/\.pdf$/i.test(name)) { const d = $.PDFDocument.alloc.initWithURL(url); if (!d.isNil() && (d.isLocked || Number(d.pageCount))) { doc = d; const pg = d.pageAtIndex(Math.min(page, Number(d.pageCount)) - 1), b = pg.isNil() ? null : pg.boundsForBox(1); if (b) { const r = Math.abs(Number(pg.rotation)) % 180 === 90; fit(r ? b.size.height : b.size.width, r ? b.size.width : b.size.height); } } }
  else if (/\.(png|jpe?g|gif|webp|bmp|svg|avif|heic|tiff?|ico)$/i.test(name)) { const im = $.NSImage.alloc.initWithContentsOfFile(file); if (!im.isNil()) { let z = im.size; const rp = im.representations; if (!/\.svg$/i.test(name) && Number(rp.count)) { const q = rp.objectAtIndex(0); if (Number(q.pixelsWide) > 0) z = { width: Number(q.pixelsWide), height: Number(q.pixelsHigh) }; }   /* 解像度の高い絵も、画素の大きさで */ const k = Math.min(1, SW * .7 / z.width, SH * .86 / z.height); if (z.width > 0) { if (/\.svg$/i.test(name)) fit(z.width, z.height); else { W = Math.max(420, z.width * k); H = Math.max(260, z.height * k); } } } }
  const rect = $.NSMakeRect(scr.origin.x + (SW - W) / 2, scr.origin.y + (SH - H) / 2, W, H);
  const win = $.NSWindow.alloc.initWithContentRectStyleMaskBackingDefer(rect, 15, 2, false); win.releasedWhenClosed = false; win.minSize = $.NSMakeSize(320, 220); win.title = name; win.representedURL = url;
  let view;
  if (doc) { view = $.PDFView.alloc.initWithFrame($.NSMakeRect(0, 0, W, H)); view.displayMode = 1; view.setDocument(doc); view.autoScales = true; }
  else { view = $.QLPreviewView.alloc.initWithFrameStyle($.NSMakeRect(0, 0, W, H), 0); view.autostarts = true; view.shouldCloseWithWindow = true; }
  win.contentView = view;
  const head = () => { if (!doc) return; const p = view.currentPage, n = Number(doc.pageCount); if (!p.isNil()) win.title = name + ' — ' + (Number(doc.indexForPage(p)) + 1) + ' / ' + n; };
  ObjC.registerSubclass({ name: 'MeOSLookT', protocols: ['NSWindowDelegate'], methods: {
    'windowWillClose:': { types: ['void', ['id']], implementation: () => { app.terminate(null); } },
    'page:': { types: ['void', ['id']], implementation: () => { try { head(); } catch (e) { } } },
    'open:': { types: ['void', ['id']], implementation: () => { $.NSWorkspace.sharedWorkspace.openURL(url); win.close; } },
    'space:': { types: ['void', ['id']], implementation: () => { const f = win.firstResponder; if (!f.isNil() && f.isKindOfClass($.NSText)) f.insertText(' '); else win.performClose(null); } },   // 字を打つ欄(パスワード・書き込む欄)では、ただの空白
    'jump:': { types: ['void', ['id']], implementation: () => { try { const p = doc.pageAtIndex(Math.min(page, Number(doc.pageCount)) - 1); if (!p.isNil()) { const b = p.boundsForBox(1); view.goToDestination($.PDFDestination.alloc.initWithPageAtPoint(p, $.NSMakePoint(b.origin.x, b.origin.y + b.size.height))); } head(); } catch (e) { } } } } });
  const T = $.MeOSLookT.alloc.init; win.delegate = T;
  // 右上= ふだんのアプリで開く
  const ap = $.NSWorkspace.sharedWorkspace.URLForApplicationToOpenURL(url);
  if (!ap.isNil()) { const an = ObjC.unwrap($.NSFileManager.defaultManager.displayNameAtPath(ap.path)).replace(/\.app$/, ''), bt = $.NSButton.buttonWithTitleTargetAction('Open in ' + an, T, 'open:'); bt.bezelStyle = 1; bt.controlSize = 1; bt.sizeToFit; const f = bt.frame, box = $.NSView.alloc.initWithFrame($.NSMakeRect(0, 0, f.size.width + 10, 28)); bt.setFrameOrigin($.NSMakePoint(0, (28 - f.size.height) / 2)); box.addSubview(bt); const ac = $.NSTitlebarAccessoryViewController.alloc.init; ac.view = box; ac.layoutAttribute = 2; win.addTitlebarAccessoryViewController(ac); }
  // キー(メニューは見えないが、キーだけ効く)
  const bar = $.NSMenu.alloc.init, top = $.NSMenuItem.alloc.init, menu = $.NSMenu.alloc.initWithTitle('MeOS'); bar.addItem(top); top.submenu = menu;
  for (const [t, a, k, m] of [['Close', 'performClose:', 'w', 1 << 20], ['Close', 'space:', ' ', 0], ['Close', 'performClose:', '\u001b', 0], ['Copy', 'copy:', 'c', 1 << 20], ['Select All', 'selectAll:', 'a', 1 << 20], ['Zoom In', 'zoomIn:', '+', 1 << 20], ['Zoom In', 'zoomIn:', '=', 1 << 20], ['Zoom Out', 'zoomOut:', '-', 1 << 20], ['Quit', 'performClose:', 'q', 1 << 20]]) { const i = menu.addItemWithTitleActionKeyEquivalent(t, a, k); i.keyEquivalentModifierMask = m; if (a === 'performClose:') i.target = win; if (a === 'space:') i.target = T; }
  app.mainMenu = bar;
  if (doc) $.NSNotificationCenter.defaultCenter.addObserverSelectorNameObject(T, 'page:', 'PDFViewChangedPage', view); else view.previewItem = url;
  if (test) { win.setFrameOrigin($.NSMakePoint(-20000, -20000)); win.orderBack(null); } else { win.makeKeyAndOrderFront(null); app.activateIgnoringOtherApps(true); }
  win.makeFirstResponder(view);
  if (doc) { T.performSelectorWithObjectAfterDelay('jump:', null, 0.05); }
  if (!test) { app.run; return ''; }
  $.NSRunLoop.currentRunLoop.runUntilDate($.NSDate.dateWithTimeIntervalSinceNow(2.5));
  { const t = $.NSTask.alloc.init; t.launchPath = '/usr/sbin/screencapture'; t.arguments = ['-x', '-o', '-l' + Number(win.windowNumber), test + '.win.png']; t.launch; t.waitUntilExit; }
  const r = view.bounds, rep = view.bitmapImageRepForCachingDisplayInRect(r); view.cacheDisplayInRectToBitmapImageRep(r, rep); rep.representationUsingTypeProperties(4, $({})).writeToFileAtomically(test, true);
  if (doc) view.selectAll(null); const sel = doc ? view.currentSelection : null;
  return JSON.stringify({ title: ObjC.unwrap(win.title), w: Math.round(W), h: Math.round(H), acc: Number(win.titlebarAccessoryViewControllers.count), text: sel && !sel.isNil() ? String(ObjC.unwrap(sel.string)).length : 0, id: Number(win.windowNumber) });
}
// {* ▲mCN=look_window *}
