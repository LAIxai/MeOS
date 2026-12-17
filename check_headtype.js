// 開発用ツール(vsix除外): 「##wr 見出し ⏎」で見出しボタンと同じ見出しになるか(v5.1.1445→1446 改行で)。
// 使い方: node src/check_headtype.js
const fs=require('fs'),path=require('path'),Module=require('module');
const SRC='/Volumes/T7_SSD2TB/Claude Code/MeOS/src';
const H=fs.readFileSync(path.join(SRC,'check_fcpair.js'),'utf8');
const stub=eval('('+H.slice(H.indexOf('const stub = {'), H.indexOf('const origLoad')).replace(/^const stub = /,'').trim().replace(/;$/,'')+')');
stub.Selection=class{constructor(a,b,c,d){if(typeof a==='object'){this.anchor=a;this.active=b;}else{this.anchor=new stub.Position(a,b);this.active=new stub.Position(c,d);}const s=(this.anchor.line<this.active.line||(this.anchor.line===this.active.line&&this.anchor.character<=this.active.character));this.start=s?this.anchor:this.active;this.end=s?this.active:this.anchor;this.isEmpty=this.start.line===this.end.line&&this.start.character===this.end.character;}};
stub.window.showTextDocument=async(d)=>ED; stub.window.visibleTextEditors=[];
const o=Module._load; Module._load=function(r){if(r==='vscode')return stub;return o.apply(this,arguments);};
const T='/tmp/ml_'+process.pid+'.js';
fs.writeFileSync(T, fs.readFileSync(path.join(SRC,'extension.js'),'utf8')+'\nmodule.exports.__t={insertFormatTemplate,meosHeadTypeWatch,meosStrikeTypeWatch,meosHlTypeWatch};\n');
const X=require(T).__t; fs.unlinkSync(T);
let ver=1;
function mk(lines,sl,sc,el,ec){const cur=lines.slice();const doc={uri:{toString:()=>'file:///ml'+Math.random()+'.md',fsPath:'/ml.md',scheme:'file'},languageId:'markdown',get lineCount(){return cur.length},get version(){return ver},
 lineAt:(n)=>({text:cur[n],range:new stub.Range(n,0,n,cur[n].length)}),getText:(r)=>{const all=cur.join('\n');if(!r)return all;const o=(p)=>{let x=0;for(let i=0;i<p.line;i++)x+=cur[i].length+1;return x+p.character;};return all.slice(o(r.start),o(r.end));},eol:1,fileName:'/ml.md',isClosed:false,
 offsetAt:(p)=>{let o=0;for(let i=0;i<p.line;i++)o+=cur[i].length+1;return o+p.character;},positionAt:(off)=>{let l=0;while(l<cur.length&&off>cur[l].length){off-=cur[l].length+1;l++;}return new stub.Position(l,off);}};
 const ed={document:doc,viewColumn:1,selection:new stub.Selection(sl,sc,el,ec),selections:[],revealRange(){},
  edit:(fn)=>{const edits=[];fn({insert:(p,t)=>edits.push({s:p,e:p,t}),delete:(r)=>edits.push({s:r.start,e:r.end,t:''}),replace:(r,t)=>edits.push({s:r.start,e:r.end,t})});
   edits.forEach((x,i)=>x.i=i);edits.sort((a,b)=>(b.s.line-a.s.line)||(b.s.character-a.s.character)||(b.i-a.i));/* 同じ位置の挿入は渡した順に並ぶ(本物の VS Code)= 後の物から当てる */for(const e of edits){const m=cur[e.s.line].slice(0,e.s.character)+e.t+(cur[e.e.line]||'').slice(e.e.character);cur.splice(e.s.line,e.e.line-e.s.line+1,...m.split('\n'));}ver++;return Promise.resolve(true);},__lines:cur};
 return ed;}
let ED;
const sleep=(ms)=>new Promise(r=>setTimeout(r,ms));
async function typed(L,ln){L=L.concat();L.splice(ln+1,0,'');ED=mk(L,ln+1,0,ln+1,0);stub.window.activeTextEditor=ED;const c=L[ln].length;
 X.meosHeadTypeWatch({document:ED.document,reason:undefined,contentChanges:[{text:'\n',range:new stub.Range(ln,c,ln,c)}]});await sleep(80);return ED.__lines;}
(async()=>{let ng=0;const ok=(b,m,x)=>{console.log((b?'  ok  ':' NG   ')+m);if(!b){ng++;if(x)console.log(x);}};
 let r=await typed(['前の行','##wr 見出し'],1); const J=()=>r.join('\n');
 ok(r[1]==='## 見出し'&&/^<!-- Mew!FC H2_.*\(白\/red\)/.test(r[2])&&r[3]===''&&ED.selection.active.line===3,'「##wr 見出し ⏎」→ H2 (白/red)・題はそのまま・カーソルは見出しの下の空の行',J());
 r=await typed(['##wg '],0); ok(r[0]==='## Heading'&&J().indexOf('(白/green)')>=0&&ED.selection.start.character===3&&ED.selection.end.character===10,'「##wg ⏎」(題なし)→ 仮の Heading を選ぶ',J()+' '+JSON.stringify(ED.selection));
 r=await typed(['##wg 題','次の行'],0); ok(r[0]==='## 題'&&r[2]===''&&r[3]==='次の行'&&ED.selection.active.line===2,'下に字がある所で ⏎ → 間に空の行を作ってそこへ',J());
 r=await typed(['###wb'],0); ok(r[0]==='### Heading'&&J().indexOf('(白/blue)')>=0,'「###wb⏎」→ H3 (白/blue)',J());
 r=await typed(['#kb\u3000題'],0); ok(r[0]==='# 題'&&J().indexOf('(黒/blue)')>=0,'「#kb　題 ⏎」(全角空白)→ H1 (黒/blue)',J());
 r=await typed(['##ww 題'],0); ok(J()==='##ww 題\n','地に白(w)は無い→ そのまま',J());
 r=await typed(['##wgx 題'],0); ok(J()==='##wgx 題\n','色の後に空白が無い→ そのまま',J());
 r=await typed(['  ##wg 題'],0); ok(J()==='  ##wg 題\n','行頭でない→ そのまま',J());
 async function st(line,trig){const L=[line+trig];ED=mk(L,0,L[0].length,0,L[0].length);stub.window.activeTextEditor=ED;const c=line.length;
  X.meosStrikeTypeWatch({document:ED.document,reason:undefined,contentChanges:[{text:trig,range:new stub.Range(0,c,0,c)}]});await sleep(80);return ED.__lines;}
 r=await st('前 ~~消す文~~rb',' '); ok(r[0]==='前 ~~消す文~~'&&/^<!-- Mew!FC ~~ \(赤\/(青|blue)\)/.test(r[1])&&ED.selection.active.character===r[0].length,'「~~消す文~~rb 」→ 取消線 (赤/青)・カーソルは後ろ',J());
 r=await st('~~消す文~~r',' '); ok(r[0]==='~~消す文~~'&&/^<!-- Mew!FC ~~ \(赤\/\)/.test(r[1]),'「~~消す文~~r 」(地なし)→ (赤/)',J());
 r=await st('〜〜消す文〜〜rb','G'); ok(r[0]==='~~👻~~'&&/~~👻 \(赤\/(青|blue)\)\/\/消す文/.test(r[1]),'「〜〜消す文〜〜rbG」→ 👻(字は FC へ)',J());
 r=await st('~~消す文~~rb','👻'); ok(r[0]==='~~👻~~'&&/~~👻/.test(r[1]),'「~~消す文~~rb👻」→ 👻',J());
 r=await st('~~消す文~~rx',' '); ok(J()==='~~消す文~~rx ','知らない色の字→ そのまま',J());
 r=await st('~~ 消す文~~rb',' '); ok(J()==='~~ 消す文~~rb ','~~ の内側が空白で始まる→ そのまま',J());
 r=await st('前 〜〜幽霊〜〜',' '); ok(J()==='前 ~~幽霊~~ ','「〜〜幽霊〜〜 」(色なし)→ ~~幽霊~~ だけ(FC なし・空白は残す)',J());
 r=await st('~~幽霊~~',' '); ok(J()==='~~幽霊~~ ','「~~幽霊~~ 」(元から ~)→ 何もしない',J());
 async function hl(line,trig){const L=[line+trig];ED=mk(L,0,L[0].length,0,L[0].length);stub.window.activeTextEditor=ED;const c=line.length;
  X.meosHlTypeWatch({document:ED.document,reason:undefined,contentChanges:[{text:trig,range:new stub.Range(0,c,0,c)}]});await sleep(80);return ED.__lines;}
 r=await hl('前 ==大事==wy',' '); ok(r[0]==='前 ***大事***'&&/^<!-- Mew!FC \*\*\*not \(白\/(黄|yellow)\)/.test(r[1])&&ED.selection.active.character===r[0].length,'「==大事==wy 」→ ***大事*** + ***not (白/黄)・カーソルは後ろ',J());
 r=await hl('＝＝大事＝＝kg','　'); ok(r[0]==='***大事***'&&/\*\*\*not \(黒\/(緑|green)\)/.test(r[1]),'「＝＝大事＝＝kg　」(全角)→ (黒/緑)',J());
 r=await hl('==大事==w',' '); ok(J()==='==大事==w ','地の色が無い→ そのまま',J());
 r=await hl('a===b==wy',' '); ok(J()==='a===b==wy ','=== の中→ そのまま',J());
 console.log(ng?'NG '+ng:'全項目 PASS');process.exit(ng?1:0);
})();
