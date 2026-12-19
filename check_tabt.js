// v5.1.1477: タブバーの Ⓣ は、どの状態でも点に合った1枚だけが出る
const fs = require('fs'), path = require('path'), P = require('./package.json'), xs = fs.readFileSync(path.join(__dirname, 'extension.js'), 'utf8'); let ng = 0; const ok = (c, m, x) => { if (!c) { ng++; console.log('NG', m, x === undefined ? '' : JSON.stringify(x)); } };
const ms = P.contributes.menus['editor/title'].filter(m => /gate_T(__\w+)?$/.test(m.command)), cmds = new Map(P.contributes.commands.map(c => [c.command, c]));
const ev = (w, c) => Function('C', 'return ' + w.replace(/(!?)([\w.]+)(?: == (\w+))?/g, (_, n, k, v) => v ? `${n}(C[${JSON.stringify(k)}] === ${JSON.stringify(v)})` : `${n}C[${JSON.stringify(k)}]`))(c);
for (let s = 0; s <= 7; s++) for (const right of [false, true]) for (const today of [false, true]) for (const d of [undefined, 'n', 'w', 'r1', 'r2', 'r3']) {
  if (!s && right) continue; const c = { resourceLangId: 'markdown', 'config.laiMembrane.tabGate': true, 'laiMembrane.inTodayDia': today, 'laiMembrane.gd_T': d, 'laiMembrane.seatT': s > 0 }; if (s) { c['laiMembrane.s' + s] = 'T'; c['laiMembrane.spR' + s] = right; }
  const hit = ms.filter(m => ev(m.when, c)).map(m => m.command.slice(17)), dot = !d || d === 'n' ? '' : d; ok(hit.length === 1 && hit[0] === (today ? 'T__dim' + (dot && '_' + dot) : 'T' + (dot && '__' + dot)), '席' + s + ' 右=' + right + ' 今日=' + today + ' 点=' + d, hit); }
for (const m of ms) ok(cmds.has(m.command) && fs.existsSync(path.join(__dirname, cmds.get(m.command).icon)), '命令と絵が在る', m.command);
ok(/\['w', 'r1', 'r2', 'r3'\]\.map\(k => vscode\.commands\.registerCommand\('laiMembrane\.gate_T__dim_' \+ k/.test(xs), '押した時の受け口');
console.log(ng ? 'NG ' + ng + '件' : '全項目 PASS'); process.exit(ng ? 1 : 0);
