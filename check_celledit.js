// 開発用ツール(vsix除外): 👁️✏️の折り返した表のセルを押す→ 吹き出しで直す(v5.1.1454)。押した所→セルの対応・書き戻し・段の写しが meosTcwRowsOf と同じか
// 使い方: node src/check_celledit.js
const fs=require('fs'),path=require('path'),Module=require('module');
const SRC='/Volumes/T7_SSD2TB/Claude Code/MeOS/src';
const H=fs.readFileSync(path.join(SRC,'check_fcpair.js'),'utf8');
const stub=eval('('+H.slice(H.indexOf('const stub = {'), H.indexOf('const origLoad')).replace(/^const stub = /,'').trim().replace(/;$/,'')+')');
const CFG={wordWrap:'wordWrapColumn',wordWrapColumn:50};
stub.workspace.getConfiguration=()=>({get:(k,d)=>(k in CFG?CFG[k]:d),inspect:(k)=>(k in CFG?{globalValue:CFG[k],defaultValue:CFG[k]}:undefined),update(){}});
stub.WorkspaceEdit=class{constructor(){this.edits=[];}replace(u,r,t){this.edits.push({r,t});}insert(u,p,t){this.edits.push({p,t});}delete(u,r){this.edits.push({r,t:''});}};
const o=Module._load; Module._load=function(r){if(r==='vscode')return stub;return o.apply(this,arguments);};
const T='/tmp/ce_'+process.pid+'.js';
fs.writeFileSync(T, fs.readFileSync(path.join(SRC,'extension.js'),'utf8')+'\nmodule.exports.__t={setWrapCjk:(r)=>{_meosWrapCjk=r},meosTblW,meosWrapIsOn,meosRowCount:meosRowCellCount,meosCellInFix,meosCellInFinish,meosCalcStepOf,meosTableAddCol,meosTableInsert,meosCalcParseNum,meosTableInsAt,meosCellInsApply,meosSplit:(t)=>meosSplitTableRow(t).map(x=>x.trim()),meosInsMapped,setMap:(m)=>{_meosInsMap=m},meosCellInsOf,meosCellInVert,meosTcwCmdZones,meosCellInW,meosCalcMarker,meosRowHintWant,meosFormatTableLines,meosPlateRec,meosSelPlateRanges,meosCellInNext,meosTcwCalcHot,meosComputeTableBakeEdits,meosTableAutoCalc,meosCalcBake,meosTcwSepCol,setAuto:(v)=>{_tableAutoCalcCache=v;},meosCalcMarker,meosStrWidth,meosCellInView,meosCellInTidy,meosTcwHeadOf,meosTcwCmdZones,meosCellInSpan,meosTcwSpreadX,meosTcwXAt,meosTcwSegStarts,meosTcwRowsOf,meosTcwCellAt,meosFenceWrapColumn,meosTcwCompactLines,meosCellEditDone,meosTcwLayout,meosTcwWidth,setCE:(v)=>{_meosCellEdit=v;},meosCellInEnter,meosCellInCaretXY,meosCellInOffAt,meosCellInHit,meosCellInSpan,meosCellInOpt,meosCellInOnChange,meosCellInMove,getCI:()=>_meosCellIn,setCI:(v)=>{_meosCellIn=v;},meosCellVMergeHead,meosCellClickAt,meosCellInOnSel,setVirt:(u,s)=>{_meosTcwVirtual.set(u,s);},setWys:(v)=>{_meosWys=v;},getHold:()=>_meosTcwHold,meosTcwPipeSpacers,meosRowPipePositions,meosCellInPad,meosCellInExit,meosCellInCtxSync,meosCellInOwner};\n');
const X=require(T).__t; fs.unlinkSync(T);
let ng=0;const ok=(b,m,x)=>{console.log((b?'  ok  ':' NG   ')+m);if(!b){ng++;if(x!==undefined)console.log(x);}};
function mkdoc(lines){const cur=lines.slice();return {cur,uri:{toString:()=>'file:///ce.md',fsPath:'/ce.md',scheme:'file'},languageId:'markdown',get lineCount(){return cur.length;},lineAt:(n)=>({text:cur[n],range:new stub.Range(n,0,n,cur[n].length)}),getText:()=>cur.join('\n')};}
(async()=>{
 // ① 段の写し= meosTcwRowsOf と同じ段の数
 const samples=['| 項目 | 説明 |','| とても長い説明の文章が続いて、折り返しが起きるかどうかを確かめるための行です | 短い |','| https://example.com/a/b/c/d/e/f/g/h/i/j/k/l/m/n/o/p | x |','| abc def ghi jkl mno pqr stu vwx yz abc def ghi jkl mno pqr stu vwx | 日本語の文章、句読点。も入る |'];
 for (const W of [20,30,50,80]) for (const t of samples) { const a=X.meosTcwSegStarts(t,W).length,b=X.meosTcwRowsOf(t,W); ok(a===b,'段の写し W='+W+' '+t.slice(0,16)+'… 段='+a+'/'+b); }
 // v5.1.1605: 全角の本当の比(Menlo= 1.6607)で段を数える= 境目の行を2段と数えない
 { const t='| <!--🤝→3--> 横に3つ結合 | | | 値 | 計 | ふつうの字 |',n=()=>X.meosTcwRowsOf(t,50)+'/'+X.meosTcwSegStarts(t,50).length,a=n(); X.setWrapCjk(1.6607); const b=n(); X.setWrapCjk(0); ok(a==='2/2'&&b==='1/1','全角の本当の比= 境目の行は1段',[a,b]); }
 ok(X.meosFenceWrapColumn(mkdoc(['a']))===50,'折り返し幅を試験の設定(50)から読む',X.meosFenceWrapColumn(mkdoc(['a'])));
 // v5.1.1594: 折り返しがオフでも、50桁に収まる表は描ける・広い表は素の字のまま
 { const S=mkdoc(['| 果物 | 数 |','|-|-:|','| りんご | 7 |']),B={start:0,end:2},G=mkdoc(['| 番号 | 事 |','|-|-|','| 1 | 折り返すほど長い字を入れておいた試験用のセルですから窓の幅を越えます |']); ok(X.meosTblW(S,B)===50&&X.meosTblW(G,B)===50,'オン= 折り返し幅'); const w0=CFG.wordWrap; for (const m of ['on','off']) { CFG.wordWrap=m; ok(X.meosTblW(S,B)===300&&X.meosTblW(G,B)===0,'オフ('+m+')= 小さい表だけ',[X.meosTblW(S,B),X.meosTblW(G,B)]); } CFG.wordWrap=w0;
   { const E=fs.readFileSync(path.join(SRC,'extension.js'),'utf8'); ok(/if \(!btn && extensionContext\.globalState\.get\('meosWrapOffHand'\)\) return false;/.test(E)&&/if \(!noZone\) await meosWrapForce\(editor, blk, true\);/.test(E),'広い表を押すとオン・自分でオフにした人には表ボタンだけ'); }
   const D=JSON.parse(fs.readFileSync(path.join(SRC,'package.json'),'utf8')).contributes.configurationDefaults['[markdown]']; ok(D&&D['editor.wordWrap']==='wordWrapColumn'&&D['editor.wordWrapColumn']===50,'Markdown の既定= 50桁',D); }
 // ② 詰めた表で、押した字 → セル
 const raw=['| 名前 | とても長い説明の文章が続いて、折り返しが起きるかどうかを確かめるための行です | 値 |','|-|-|-|','| りんご | 赤くて丸い果物で、秋においしくなる。日本の各地で作られている | 100 |'];
 const cl=X.meosTcwCompactLines(raw,50)||raw; const doc=mkdoc(cl.concat(['','後の行']));
 const L=X.meosTcwLayout(cl,50,true);
 // 画面で押した所(段0の x 桁)→ その所にある本物の字の位置(Monaco が置くカーソル)
 const atX=(t,x)=>{const st=X.meosTcwSegStarts(t,50),e=st.length>1?st[1]:t.length;let w=0;for(let k=0;k<e;k++){const d=X.meosTcwWidth(t[k]);if(w+d/2>x)return k;w+=d;}return e;};
 for (let i=0;i<cl.length;i++){ if(i===1)continue; let XX=1;
   for (let k=0;k<L.c.length;k++){ const xm=XX+Math.floor(L.c[k]/2), at=atX(cl[i],xm), c=X.meosTcwCellAt(doc,i,at); ok(c&&c.j===k,'行'+(i+1)+' 見せかけの列'+(k+1)+'(x='+xm+')を押す→ セル'+(c?c.j+1:'?')+' 「'+(c?c.shown.slice(0,8):'')+'」'); XX+=L.c[k]+3; } }
 const ch=X.meosTcwCellAt(doc,0,3); ok(ch&&ch.head&&ch.shown==='名前','見出しのセル= 見出しと分かる・字は「名前」',ch&&ch.shown);
 { const c=X.meosTcwCellAt(doc,1,2); ok(c&&c.line===0&&c.j===0,'★1495 区切りの行(見出しの字の下半分)→ 見出しのセル',c); }
 // ③ 書き戻し
 const c2=X.meosTcwCellAt(doc,2,atX(cl[2],L.c[0]+L.c[1]+7+1)); ok(c2&&c2.shown==='100','値のセル= 100',c2&&c2.shown);
 let applied=null; stub.workspace.applyEdit=async(we)=>{applied=we;const es=we.__edits||we.edits||[];return true;};
 const ED={document:doc,viewColumn:1,selection:new stub.Selection(4,0,4,0),visibleRanges:[{start:{line:0}}],revealRange(){ED._rev=(ED._rev||0)+1;}}; stub.window.visibleTextEditors=[ED]; stub.window.showTextDocument=async()=>ED;
 X.setCE({id:7,uri:'file:///ce.md',line:2,text:cl[2],j:c2.j,cms:c2.cms,blk:c2.blk,col:1,sel:ED.selection});
 await X.meosCellEditDone(7,true,'2|00');
 const s=JSON.stringify(applied||{}); ok(applied&&s.indexOf('2\\\\|00')>=0,'書き戻す= | は \\| にして書く',s.slice(0,300));
 applied=null; X.setCE({id:8,uri:'file:///ce.md',line:2,text:cl[2],j:c2.j,cms:c2.cms,blk:c2.blk,col:1,sel:ED.selection}); await X.meosCellEditDone(8,false,'xx'); ok(applied===null,'Esc= 書かない');
 applied=null; X.setCE({id:9,uri:'file:///ce.md',line:2,text:'別の字',j:c2.j,cms:c2.cms,blk:c2.blk,col:1,sel:ED.selection}); await X.meosCellEditDone(9,true,'xx'); ok(applied===null,'行が変わっていたら書かない');
 // ④ v5.1.1456 その場で直す(⏸️の窓と同じ見せかけ)
 { const lines=cl.slice(); const sp=X.meosCellInSpan(lines[2],1); ok(sp&&sp.raw.indexOf('赤くて')===0,'セルの生の字を取り出す',sp);
   const big=lines.slice(); big[2]=lines[2].slice(0,sp.s)+sp.raw+'さらに長い字を足しても列の幅は変わらない'+lines[2].slice(sp.s+sp.raw.length);
   const ci={line:2,k:1,c:L.c.slice()}; const L2=X.meosTcwLayout(big,50,true,X.meosCellInOpt(ci,big,0)); ok(L2&&L2.c.join()===L.c.join(),'打って字が増えても列の幅は押した時のまま',L2&&L2.c);
   ok(L2&&L2.rows[2].h>L.rows[2].h,'増えた分はセルが下へ伸びる',[L2&&L2.rows[2].h,L.rows[2].h]);
   const raw2=X.meosCellInSpan(big[2],1).raw; let bad=[];
   for(let off=0;off<=raw2.length;off++){const xy=X.meosCellInCaretXY(L2,2,1,raw2,off);const o2=X.meosCellInOffAt(L2,2,1,raw2,xy.r,xy.x);if(o2!==off)bad.push(off+'→'+o2+'(r'+xy.r+')');}
   ok(bad.length===0,'字の位置→ 段と桁→ 字の位置が元に戻る('+raw2.length+'字)',bad.slice(0,8));
   const xy0=X.meosCellInCaretXY(L2,2,1,raw2,0); ok(xy0.r===0&&Math.abs(xy0.x-(L2.rows[2].P[1]+2))<1e-9,'頭の字= 1段目のセルの左端',xy0);
   const xyE=X.meosCellInCaretXY(L2,2,1,raw2,raw2.length); ok(xyE.r===L2.rows[2].sg[1].length-1,'尻= 最後の段',xyE); }
 { // 入る・| を打つ・縦線を消す
   const d3=mkdoc(cl.concat(['','後の行'])); let edits=[]; const E3={document:d3,viewColumn:1,_sel:new stub.Selection(4,0,4,0),get selection(){return this._sel;},set selection(v){this._sel=v;},get selections(){return [this._sel];},visibleRanges:[{start:{line:0}}],revealRange(){},
     edit(f,o){const eb={replace:(r,t)=>edits.push({r,t}),insert:(p,t)=>edits.push({p,t})};f(eb);return Promise.resolve(true);}};
   stub.window.visibleTextEditors=[E3]; stub.commands=stub.commands||{}; stub.commands.executeCommand=async()=>{};
   const prev=E3.selection; const okE=X.meosCellInEnter(E3,2,1,prev); const ci=X.getCI(); const sp=X.meosCellInSpan(cl[2],1);
   ok(okE&&ci&&ci.k===1&&ci.line===2,'セルを押す→ その場で直す姿に入る',ci);
   ok(E3.selection.active.line===2&&E3.selection.active.character===sp.s+sp.raw.length,'カーソル= そのセルの字の尻',E3.selection.active);
   const pos=sp.s+2; d3.cur[2]=cl[2].slice(0,pos)+'|'+cl[2].slice(pos); edits=[];
   X.meosCellInOnChange({document:d3,reason:undefined,contentChanges:[{range:new stub.Range(2,pos,2,pos),text:'|'}]});
   ok(edits.length===1&&edits[0].t==='\\|','| を打つ→ \\| にする',edits);
   await new Promise(r=>setTimeout(r,5)); d3.cur[2]=cl[2]; X.getCI().text=cl[2];
   const p0=sp.a-1; d3.cur[2]=cl[2].slice(0,p0)+cl[2].slice(p0+1); edits=[];
   X.meosCellInOnChange({document:d3,reason:undefined,contentChanges:[{range:new stub.Range(2,p0,2,p0+1),text:''}]});
   ok(edits.length===1&&edits[0].t===cl[2],'縦線を消す→ 行を元に戻す',edits.map(e=>e.t&&e.t.slice(0,30)));
   await new Promise(r=>setTimeout(r,5)); d3.cur[2]=cl[2]; X.setCI(null); }
 { // v5.1.1457: 結合= 吹き出しに命令を生で・縦の結合の下を押す→ 頭のセル・結合の行/区切りを押してもカーソルを表の中に残さない
   const ml0=['| 項目 | 内容 | 状態 |','| :--- | :--- | :---: |','| <!--🤝→2--> 横に2列つないだセル | | ⏳ |','| 長い | セルの中で何度も折り返す長い文です。字を足していくと下へ伸びます。 | <!--🤝↓2--> 縦のセル |','| 太字 | 字 | |'], ml=X.meosTcwCompactLines(ml0,50)||ml0;
   const md=mkdoc(ml.concat(['','後の行'])); const ML=X.meosTcwLayout(ml,50,true);
   const atX=(t,x)=>{let c=0;while(c<t.length&&X.meosTcwWidth(t.slice(0,c))<x)c++;return c;};
   const h=X.meosTcwCellAt(md,2,atX(ml[2],3)); ok(h&&h.shown.indexOf('<!--🤝→2-->')===0&&h.k0===0&&h.ks===2,'横の結合を押す→ 吹き出しの字に結合の命令が生で入る',h&&[h.shown,h.k0,h.ks]);
   const lo=X.meosTcwCellAt(md,4,2); if (lo) lo.k0=2;   // 行5の3列目(縦の結合の下の段)を押した物として
   ok(lo&&lo.line===4,'行5のセルを取る',lo&&[lo.line,lo.j]);
   const up=lo&&X.meosCellVMergeHead(md,lo); ok(up&&up.line===3&&up.vs===2&&up.shown.indexOf('<!--🤝↓2-->')===0,'縦の結合の下を押す→ 頭のセル(命令の在る行4)を開く',up&&[up.line,up.vs,up.shown]);
   const n0=X.meosCellVMergeHead(md,X.meosTcwCellAt(md,4,atX(ml[4],3))); ok(n0===null,'結合でないセル= そのまま',n0);
   let edits=[]; const E4={document:md,viewColumn:1,_sel:new stub.Selection(6,0,6,0),get selection(){return this._sel;},set selection(v){this._sel=v;},get selections(){return [this._sel];},visibleRanges:[{start:{line:0}}],revealRange(){},edit(f){f({replace:(r,t)=>edits.push({r,t}),insert:(p,t)=>edits.push({p,t})});return Promise.resolve(true);}};
   stub.window.visibleTextEditors=[E4]; stub.TextEditorSelectionChangeKind=stub.TextEditorSelectionChangeKind||{Keyboard:1,Mouse:2,Command:3}; X.setWys(true); X.setVirt('file:///ce.md',new Set([0,1,2,3,4]));
   const PS=(l,c)=>{const p=new stub.Position(l,c);return new stub.Selection(p,p);}; const back=PS(6,0); E4._sel=PS(1,2); X.meosCellClickAt(E4,1,2,back,false);
   ok(X.getCI()&&X.getCI().line===0,'★1495 区切りの行を押す→ 見出しのセルを開く(Rawにしない)',E4.selection.active); X.setCI(null);
   ok(X.meosCellInEnter(E4,4,0,back),'行5の1列目でその場で直す姿に入る');
   const s2=PS(2,3); E4._sel=s2; X.meosCellInOnSel({kind:stub.TextEditorSelectionChangeKind.Mouse},E4,s2);
   await new Promise(r=>setTimeout(r,30));
   ok(X.getCI()&&X.getCI().line===2&&X.getCI().sig==='🤝→','直している間に結合の行を押す→ 結合のセルをその場で開く(v5.1.1493)',X.getCI()&&X.getCI().line);
   { // ★v5.1.1612: セルを開いたまま別のファイルへ移った
     X.setCI(null); const ctx=[], ex0=stub.commands.executeCommand; stub.commands.executeCommand=async(c,k,v)=>{ if(c==='setContext'&&k==='meos.cellIn') ctx.push(v); }; X.meosCellInCtxSync(E4); ctx.length=0; const PR=PS(6,0); X.meosCellInEnter(E4,4,0,PR);
     const oth={document:{uri:{toString:()=>'file:///other.md'},lineCount:9},_sel:PS(8,0),get selection(){return this._sel;},set selection(v){this._sel=v;this.mv=1;},edit(){this.ed=1;return Promise.resolve(true);}};
     X.meosCellInCtxSync(oth); ok(ctx.join()==='true,false'&&!!X.getCI(),'★1612 別のファイルでは鍵盤の合図を下ろす・セルは開いたまま',ctx); X.meosCellInCtxSync(E4); ok(ctx.join()==='true,false,true','戻ったら立て直す',ctx);
     ok(X.meosCellInOwner(oth,X.getCI())===E4,'持ち主= セルのあるファイル'); await X.meosCellInExit(oth,'restore'); ok(!oth.mv&&!oth.ed&&!X.getCI()&&E4.selection.active.line===6,'抜けても別のファイルのカーソルと字に触らない',[oth.mv,oth.ed,E4.selection.active.line]); stub.commands.executeCommand=ex0; }
   X.setCI(null); X.setCE(null); }
 { // v5.1.1458: 短い行の右のセル・詰め物で縦線を揃える・古い選択の知らせ
   const sl0=['| 項目 | 内容 | 状態 | 備考 |','|:-|:-|:-:|-:|','| 短い | あ | ✅ | 1 |','| 長い | セルの中で何度も折り返す長い文です。字を足していくと下へ伸びます。 | 試験中 | 下へ伸びる |'], sl=X.meosTcwCompactLines(sl0,50)||sl0;
   const sd=mkdoc(sl.concat(['','後'])), SL=X.meosTcwLayout(sl,50,true), t=sl[2], ps=X.meosRowPipePositions(t);
   ok(X.meosTcwRowsOf(t,50)===1,'短い行は1段');
   const c4=X.meosTcwCellAt(sd,2,ps[3]+2); ok(c4&&c4.j===3,'短い行の「1」を押す→ 4列目(隣の「短い」/「✅」でない)',c4&&c4.j);
   const cE=X.meosTcwCellAt(sd,2,ps[3]); ok(cE&&cE.j===2,'縦線の前(詰め物)を押す→ その左のセル',cE&&cE.j);
   const sp=X.meosTcwPipeSpacers(t,SL,2,2); let add=0, bad=[]; for (let j=0;j<ps.length;j++){ const q=sp.find(z=>z.range.start.character===ps[j]); if(q) add+=parseFloat(q.renderOptions.before.textDecoration.match(/width: ([\d.]+)ch/)[1]); let g=0; for(let m=0;m<j;m++) g++; const x=X.meosTcwWidth(t.slice(0,ps[j]))+add; if(Math.abs(x-SL.rows[2].P[g])>0.02) bad.push([j,x,SL.rows[2].P[g]]); }
   ok(sp.length>0&&bad.length===0,'詰め物を入れると本物の縦線が見せかけの縦線の桁に来る',bad);
   let edits=[]; const E5={document:sd,viewColumn:1,_sel:null,get selection(){return this._sel;},set selection(v){this._sel=v;},get selections(){return [this._sel];},visibleRanges:[{start:{line:0}}],revealRange(){},edit(f){f({replace:(r,tt)=>edits.push({r,t:tt}),insert:(p,tt)=>edits.push({p,t:tt})});return Promise.resolve(true);}};
   const PS=(l,c)=>{const p=new stub.Position(l,c);return new stub.Selection(p,p);}; E5._sel=PS(5,0); stub.window.visibleTextEditors=[E5];
   ok(X.meosCellInEnter(E5,2,0,PS(5,0)),'短い行の「短い」で直す姿に入る'); await new Promise(r=>setTimeout(r,10));
   ok(!edits.some(e=>e.p),'入っただけでは短い行に空白を足さない(2段にしない)',edits);
   const old=PS(5,0), cur=E5.selection; X.meosCellInOnSel({kind:3,selections:[old]},E5,cur); ok(!!X.getCI(),'戻した選択の古い知らせ= 捨てる(抜けない)');
   X.setCI(null); }
 { // v5.1.1492: 別のセルへ移る= 外へ戻した分の遅れた知らせで抜けない・段の途中を押しても見えているセルが開く
   const l0=['| 項目 | 内容 | 状態 | 備考 |','|-|-|:-:|-:|','| 短い | あ | ✅ | 1 |','| 長い日本語 | セルの中で何度も折り返す長い文です。字を足していくと、セルが下へ伸びていくかどうかを確かめます。 | ⏳ | 下へ伸びる |'], l=X.meosTcwCompactLines(l0,50)||l0, d=mkdoc(l.concat(['','後'])), L9=X.meosTcwLayout(l,50,true);
   const PS=(a,c)=>{const p=new stub.Position(a,c);return new stub.Selection(p,p);}, K=stub.TextEditorSelectionChangeKind;
   const E6={document:d,viewColumn:1,_sel:PS(5,0),get selection(){return this._sel;},set selection(v){this._sel=v;},get selections(){return [this._sel];},visibleRanges:[{start:{line:0}}],revealRange(){},edit(f){return Promise.resolve(true);}}; stub.window.visibleTextEditors=[E6];
   X.meosCellInEnter(E6,0,1,PS(5,0)); const inn=E6.selection; E6._sel=PS(5,0); X.meosCellInOnSel({kind:3,selections:[PS(5,0)]},E6,PS(5,0)); ok(!!X.getCI(),'★1492 外へ戻した分の遅れた知らせ= 抜けない');
   E6._sel=inn; X.meosCellInOnSel({kind:3,selections:[inn]},E6,inn); ok(!!X.getCI(),'入れた所の知らせ= そのまま'); E6._sel=PS(5,0); X.meosCellInOnSel({kind:3,selections:[PS(5,0)]},E6,PS(5,0)); ok(!X.getCI(),'その後に外へ動いた= 抜ける'); X.setCI(null);
   const t=l[3], st=X.meosTcwSegStarts(t,50), P=L9.rows[3].P; let bad=[];   // 各段×各セルの真ん中を押す= 一番近い字の位置に着く→ そのセルが開く
   for (let r=0;r<st.length;r++) { const a=st[r], b=r+1<st.length?st[r+1]:t.length, sp=X.meosTcwSpreadX(t.slice(a,b),P,50); const at=[]; let q=0; for (let c=a;c<b;c+=(t.codePointAt(c)>0xffff?2:1)) at.push([c, sp?sp.xs[q++]:X.meosTcwWidth(t.slice(a,c))]);
     for (let k=0;k<4;k++) { const mid=P[k]+L9.c[k]/2+1.5, hit=at.reduce((m,z)=>Math.abs(z[1]-mid)<Math.abs(m[1]-mid)?z:m), c=X.meosTcwCellAt(d,3,hit[0]); if(!c||c.j!==k) bad.push([r,k,c&&c.j,mid,hit]); } }
   ok(bad.length===0,'★1492 どの段のどのセルを押しても、見えているセルが開く',JSON.stringify(bad)); }
 { // v5.1.1493: 命令のあるセルもその場で・直せるのは数字と字だけ
   const eq=(a,b)=>JSON.stringify(a)===JSON.stringify(b), v=X.meosCellInView('<!--🤝→2-->横に',false);
   ok(v.text==='🤝→2 横に'&&v.cmd==='🤝→','★1493 結合の見せ方= 🤝→2 横に',v.text);
   const rt=[]; for(let d=0;d<=v.text.length;d++){const o=v.toRaw(d); if(v.snap(o,o)!==o) rt.push([d,o]);} ok(!rt.length,'見せた字のどこを押しても直せる所へ着く',rt);
   const dg='<!--🤝→'.length; ok(v.toD(dg+1)==='🤝→2'.length&&v.snap(dg+2,dg+1)==='<!--🤝→2-->'.length&&v.snap('<!--🤝→2-->'.length-1,'<!--🤝→2-->'.length)===dg+1,'数字の右から→で字の頭へ・字の頭から←で数字の右へ',[v.snap(dg+2,dg+1),v.snap(10,11)]);
   ok(v.snap(dg-1,dg)===dg-1&&v.snap(3,4)===4,'★1515 数字の左から←= 矢印の左へ(ふつうの字)・頭からは動かない');
   const c=X.meosCellInView('<!--Σ↑-->600',true); ok(c.text==='Σ↑'&&c.home==='<!--Σ↑'.length,'計算= 結果は見せず、数字を打つ所から始まる',[c.text,c.home]);
   ok(X.meosCellInTidy('<!--🤝→３-->x','<!--🤝→2-->x')==='<!--🤝→3-->x'&&X.meosCellInTidy('<!--🤝→1-->x','<!--🤝→2-->x')==='x'&&X.meosCellInTidy('<!--🤝→-->x','<!--🤝→2-->x')==='<!--🤝→2-->x'&&X.meosCellInTidy('<!--Σ↑3-->6','<!--Σ↑-->6')==='<!--Σ↑3-->6','抜ける時の後始末= 全角→半角・1は解く・空は元の数');
   const l=X.meosTcwCompactLines(['| 項目 | 内容 | 状態 | 備考 |','|-|-|-|-:|','| <!--🤝→2-->横に2列つないだセル。項目と内容の2列にまたがる長い見出しです。 | | ⏳ | 横結合 |','| 上の段 | セルの中で何度も折り返す長い文です。縦の結合の隣にあります。 | <!--🤝↓2-->縦に2行つないだセル | 上 |','| 下の段 | 短い文 | | 下 |'],50), d=mkdoc(l.concat(['','後'])), L=X.meosTcwLayout(l,50,true); let bad=[];
   for (const i of [2,3,4]) { const t=l[i], st=X.meosTcwSegStarts(t,50), P=L.rows[i].P; if (st.length<2) continue; for (let r=0;r<st.length;r++) { const at=[]; const a=st[r], b=r+1<st.length?st[r+1]:t.length; for(let q=a;q<b;q++) at.push([q,X.meosTcwXAt(t,50,P,q).x]); for (let k=0;k<4;k++) { const mid=P[k]+L.c[k]/2+1.5, hit=at.reduce((m,z)=>Math.abs(z[1]-mid)<Math.abs(m[1]-mid)?z:m), h=X.meosTcwHeadOf(L,i,k), c=X.meosTcwCellAt(d,i,hit[0]); if(!c||c.j!==h.k||c.line!==h.i) bad.push([i,r,k,c&&[c.line,c.j]]); } } }
   ok(!bad.length,'★1493 結合の行= 見えているセル(覆われた所は頭)が開く',JSON.stringify(bad));
   const PS=(a,c2)=>{const p=new stub.Position(a,c2);return new stub.Selection(p,p);}; const E={document:d,viewColumn:1,_sel:PS(6,0),get selection(){return this._sel;},set selection(v2){this._sel=v2;},get selections(){return [this._sel];},visibleRanges:[{start:{line:0}}],revealRange(){},edit(f){f({replace:(r,t)=>ed.push({r,t}),insert:(p,t)=>ed.push({p,t})});return Promise.resolve(true);}}; let ed=[]; stub.window.visibleTextEditors=[E];
   ok(X.meosCellInEnter(E,2,0,PS(6,0))&&X.getCI().sig==='🤝→','結合のセルをその場で開く'); const ci=X.getCI(), w0=L.c.slice(), n=d.cur[2].indexOf('2');
   ok(E._sel.isEmpty,'結合のセル= 字を選ばずに開く(打っても字が消えない)');
   const chg=(a,del,txt)=>{const was=d.cur[2]; d.cur[2]=was.slice(0,a)+txt+was.slice(a+del); ed=[]; X.meosCellInOnChange({document:d,reason:undefined,contentChanges:[{range:new stub.Range(2,a,2,a+del),text:txt}]}); return ed;};
   ok(!chg(n,1,'3').length&&ci.text===d.cur[2],'2→3 は通る'); ok(!chg(n,1,'').length,'数字を消した途中も通る'); chg(n,0,'2');
   const e1=chg(n-1,1,''); ok(!e1.length&&d.cur[2].includes('<!--🤝2-->'),'★1515 矢印を消す= 通る',e1.map(z=>z.t&&z.t.slice(0,20)));
   await new Promise(q=>setTimeout(q,5)); X.setCI(null); }
 { // v5.1.1514: 札の × と Σ・セルの中で向きを替える
   const f=(had,op,dec)=>X.meosCalcStepOf(had?X.meosCalcMarker('<!--'+had+'-->'):null,op,dec), M='\u2716';
   const got=[f('','prod'),f(M+'←2','prod'),f(M+'↑3','prod'),f(M+'←3','prod',true),f(M+'←2','prod',true),f('','prod',true),f('Σ↑','prod'),f('','sum'),f('Σ←','sum'),f('Σ←3','sum'),f('Σ↑','sum',true),f(M+'←2','sum'),f(M+'←2','sum',true),f('Σ←3d','sum')];
   ok(JSON.stringify(got)===JSON.stringify([M+'←2',M+'←3',M+'↑4',M+'←2','',null,M+'←2','Σ↑','Σ←','Σ←4','','Σ↑',null,'Σ←4d']),'★1514 × と Σ= 入れる・増やす・減らす・外す',got); }
 { // v5.1.1515: 式はふつうの字= 消せる・書き替えられる
   const M='\u2716', F=(was,now,res)=>X.meosCellInFinish(now,{raw0:was,sig:/<!--/.test(was)?'y':'',cmd:/<!--/.test(was)?was:'',ord:0,res:!!res},()=>3), c=M+'←2', W='<!--'+c+'-->500';
   const T=[[W,W,1,W],[W,'<!---->500',1,''],[W,'<!--Σ↑2-->500',1,'<!--Σ↑2-->500'],[W,'<!--Σ^-->500',1,'Σ^'],[W,'<!--Σ<2-->500',1,'Σ<2'],[W,'<!--Σv-->500',1,'Σv'],[W,'<!--'+M+'←↑-->500',1,'<!--'+M+'↑2-->500'],[W,'<!--'+M+'2-->500',1,'<!--'+M+'←2-->500'],[W,'<!--Σ-->500',1,'<!--Σ↑-->500'],[W,'<!--x←３-->500',1,'<!--'+M+'←3-->500'],[W,'<!--750-->500',1,'750'],[W,'<!--x2-->500',1,'x2'],[W,'<!--×value-->500',1,'×value'],
     ['<!--🤝→2-->横','<!---->横',0,'横'],['<!--🤝→2-->横','<!--🤝→1-->横',0,'横'],['<!--🤝→2-->横','<!--🤝→9-->横',0,'<!--🤝→3-->横'],['<!--🤝→2-->横','<!--🤝←2-->横',0,'<!--🤝→2-->横'],
     ['','Σ↑',0,'<!--Σ↑-->'],['','×←2',0,'<!--'+M+'←2-->'],['','🤝→2 見出し',0,'<!--🤝→2-->見出し'],['','Σ',0,'Σ'],['','3×2',0,'3×2'],['','x←2',0,'x←2'],['','Σ↑を使う',0,'Σ↑を使う'],['Σ↑','Σ↑',0,'Σ↑']];
   const bad=T.filter(t=>F(t[0],t[1],t[2])!==t[3]).map(t=>[t[1],F(t[0],t[1],t[2]),t[3]]); ok(!bad.length,'★1515 抜ける時に、書いた字を命令として読む(消したら消える・ふつうの字は字のまま)',bad);
   const L=W.length, G=[[c.length+7-1,c.length+7,'',true,'<!--'+M+'←-->500'],[3,4,'',true,W],[0,c.length+7,'',true,'<!---->500'],[0,L,'','','<!---->500'],[0,L,'Σ',true,'<!--Σ-->500'],[4,5,'',true,null],[7,7,'う',false,null]];
   const b2=G.map(g=>[X.meosCellInFix(W,true,g[0],g[1],g[2],g[3]),g[4]]).filter(z=>(z[0]&&z[0].raw)!==z[1]); ok(!b2.length,'★1515 隠した <!-- --> や結果に触れた打鍵= 見えている字だけに',b2); }
 { // v5.1.1516: 直しているセル= ふつうの入力枠(左寄せ・押した字の所にカーソル)
   const l=['| 品名 | 単価 | 金額 |','|-|-:|-:|','| みかん |  50 | <!--Σ↑2-->500 |','| あ | 1 | <!--Σ↑-->500 |'], d=mkdoc(l.concat(['','後'])), PS=(a,c)=>{const p=new stub.Position(a,c);return new stub.Selection(p,p);};
   const E={document:d,viewColumn:1,_sel:PS(5,0),get selection(){return this._sel;},set selection(v){this._sel=v;},get selections(){return [this._sel];},visibleRanges:[{start:{line:0}}],revealRange(){},edit(){return Promise.resolve(true);}};
   X.setCI(null); X.meosCellInEnter(E,2,2,PS(5,0)); const ci=X.getCI(), t=l[2], s0=t.indexOf('<!--'), L=X.meosTcwLayout(l,50,true,X.meosCellInOpt(ci,l,0)), P=L.rows[2].P;
   ok(E._sel.isEmpty&&E._sel.active.character===s0+7,'★1516 式のセルも、字の終わりにカーソルを置いて開く',E._sel.active);
   const pc=L.rows[2].pc[0].find(o=>o.t==='Σ↑2'), xs=[0,1,2,3].map(o=>X.meosCellInCaretXY(L,2,2,'Σ↑2',o).x-P[2]-2); ok(pc&&pc.x===P[2]+2&&JSON.stringify(xs)==='[0,1,2,3]','★1516 右寄せの列でも左寄せで描き、カーソルの桁と絵が揃う(Σ↑2)',[pc,xs]);
   const h=[4,5,6,7].map(o=>X.meosCellInHit(d,ci,2,s0+o)).map(z=>z&&z.off); ok(JSON.stringify(h)==='[4,5,6,7]','★1516 Σ と ↑ と 2 の間のどこを押しても、そこへ',h);
   ok(X.meosCellInHit(d,ci,2,t.length-1).off===7,'字の右を押したら終わりへ'); X.setCI(null); X.meosCellInEnter(E,2,1,PS(5,0)); const s1=t.indexOf('50'); ok(X.meosCellInHit(d,X.getCI(),2,s1+1).off===1&&X.meosTcwCmdZones(t).some(z=>z[1]===s1),'ふつうのセルも同じ(頭の余分な空白は幅0)'); X.setCI(null); }
 { // v5.1.1517: 列を足す・上下のセルへ
   const f=(l,W)=>X.meosTableAddCol(l,1,W);
   ok(JSON.stringify(f(['| a | b |','|-|-:|','| 1 | <!--✖←2-->2 |','| 3 |'],50))===JSON.stringify(['| a | b |  |','|-|-:|-|','| 1 | <!--✖←2-->2 |  |','| 3 |  |  |']),'★1517 右に列を足す(足りないセルも補う・式はそのまま)',f(['| a | b |','|-|-:|','| 1 | <!--✖←2-->2 |','| 3 |'],50));
   const g=f(['| 品名 | 説明 |','|---|---|','| りんご | 長野から届いた、とても甘い大きなりんごを三つほど買いました |'],50); ok(g.every(r=>X.meosRowCount(r)===3),'長い表も3列に',g);
   const l=['| a | b |','|-|-|','| <!--🤝↓2-->x | 1 |','|  | 2 |','| y | 3 |'], L=X.meosTcwLayout(l,50,true), v=(i,k,d)=>{const h=X.meosCellInVert(L,i,k,d);return h&&h.i;}; ok(JSON.stringify([v(0,0,1),v(2,0,1),v(4,0,-1),v(2,0,-1),v(4,0,1),v(0,0,-1),v(2,1,1)])==='[2,4,2,0,null,null,3]','★1517 上下のセル= 区切りの行を越え、縦の結合は1つ',[v(0,0,1),v(2,0,1),v(4,0,-1),v(2,0,-1),v(4,0,1),v(0,0,-1),v(2,1,1)]); }
 { // v5.1.1518: ins と途中への挿入
   const q=t=>JSON.stringify(X.meosCellInsOf(t));
   for (const [t,d,r] of [['ins→','→1',''],['りんご ins↓','↓1','りんご'],['りんごins→2','→2','りんご'],['INS↑','↑1',''],['<!--Σ↑ ins←-->360','←1','<!--Σ↑-->360'],['a ins→９９','→20','a'],['ins←1→2','→2←1',''],['ins←→2','→2←1',''],['あ ins ←1 →2 ↑3 ↓1','→2↓1←1↑3','あ'],['ins→→2','→3',''],['ins←-1','←-1',''],['x ins←-1→2↓－３','→2↓-3←-1','x'],['ins→ー2','→-2',''],['<!--Σ↑ ins←-1-->360','←-1','<!--Σ↑-->360'],['<!--Σ↑ ins←-->360','←1','<!--Σ↑-->360']]) { const g=X.meosCellInsOf(t); ok(g&&g.ops.map(o=>o.d+o.n).join('')===d&&g.raw===r,'★1522 '+t+' を読む',q(t)); }
   for (const t of ['plugins→','ins','insert →','ins→ の説明','instance v2','ins value','ins<','ins<>','ins v','ins^2','ins→1 ←の話','ins→-','ins→0','ins-1']) ok(X.meosCellInsOf(t)===null,t+' は字のまま',q(t));
   const T=['| a | b | c | d |','|-|-|-|-|','| 1 | 2 | 3 | <!--✖←2-->6 |','| <!--🤝→2-->x |  | 4 | <!--Σ↑-->6 |','| <!--🤝↓2-->y | 5 | 6 | <!--Σ↑2-->12 |','|  | 7 | 8 | 9 |'], ins=(a,p,n)=>X.meosTableInsert(T,1,a,p,n);
   ok(ins('col',1,1).join('/')==='| a |  | b | c | d |/|-|-|-|-|-|/| 1 |  | 2 | 3 | <!--✖←2-->6 |/| <!--🤝→3-->x |  |  | 4 | <!--Σ↑-->6 |/| <!--🤝↓2-->y |  | 5 | 6 | <!--Σ↑2-->12 |/|  |  | 7 | 8 | 9 |','★1518 結合の間に列= 結合が広がる・範囲の外の式はそのまま',ins('col',1,1));
   ok(/✖←4/.test(ins('col',2,2)[2])&&/✖←3/.test(ins('col',3,1)[2]),'★1518 式の範囲の間に列= 数を足す',ins('col',2,2)[2]);
   ok(ins('row',1,1)[2]==='|  |  |  |  |'&&/Σ↑2-->12/.test(ins('row',1,1)[5]),'★1518 見出しの下の行= 区切りの下',ins('row',1,1));
   ok(/🤝↓3/.test(ins('row',4,1)[4])&&/Σ↑3/.test(ins('row',2,1)[5])&&ins('row',5,1).length===7,'★1518 縦の結合と Σ↑2 の間に行',ins('row',2,1));
   const at=(i,k,d)=>{const z=X.meosTableInsAt(T,1,i,k,d);return z.axis[0]+z.p;}; ok([at(0,0,'↓'),at(0,0,'↑'),at(2,1,'→'),at(2,1,'←'),at(3,0,'→'),at(4,0,'↓'),at(5,1,'↓')].join()==='r1,r0,c2,c1,c2,r5,r5','★1518 入れる所(結合の外側)',[at(0,0,'↓'),at(0,0,'↑'),at(2,1,'→'),at(2,1,'←'),at(3,0,'→'),at(4,0,'↓'),at(5,1,'↓')]); }
 { // v5.1.1519: あふれた字の枠
   const l=['| 品 | 値 | メモ |','|-|-:|-|','| りんご | 120 |  |','| 梨 | 50 | x |'], lay=(i,k,text,h0,ls,W)=>X.meosTcwLayout(ls||l,W||50,true,{c:X.meosTcwLayout(ls||l,W||50,true).c,raw:{i,k,text,cmd:'',h0}});
   const a=lay(2,1,'12',1), b=lay(2,1,'ins→2',1), c=lay(2,2,'とても長い字をここに書いてみるとどうなるかを見る',1), f=(L)=>L.rows.map(r=>r.h).join();
   ok(a.pop===null&&b.pop&&b.pop.segs.join()==='ins→2'&&f(b)===f(a)&&!b.pop.moved,'★1519 収まる間は枠なし・越えたら1段の枠・表の段は変わらない',[a.pop,b.pop,f(b)]);
   ok(c.pop.w===24&&c.pop.segs.length===2&&c.rows[2].h===X.meosTcwRowsOf(l[2],50),'24桁を越えたら枠の中で折り返す',c.pop);
   ok(X.meosCellInCaretXY(b,2,1,'ins→2',5).x===b.pop.x+5&&X.meosCellInCaretXY(c,2,2,c.pop.segs.join(''),c.pop.segs[0].length+1).r===1,'★1519 カーソルも枠の中',X.meosCellInCaretXY(b,2,1,'ins→2',5));
   const w=['| 品名 | 説明 | 値 |','|-|-|-:|','| りんご | 長野から届いた、とても甘い大きなりんごを三つほど買いました | 100 |'], d=lay(2,2,'123456789',1,w,50); ok(d.pop.moved&&d.pop.x+d.pop.w<=48,'★1519 右端の列= 左へずらして幅の中',d.pop);
   ok(X.meosCalcParseNum('ins→2')===null&&X.meosCalcParseNum('30 ins→2')===30&&X.meosCalcParseNum('¥1,200')===1200,'★1519 書いている途中の ins→2 は数と読まない'); }
 { // v5.1.1520: ins の後= 元のセル(行/列の番号のずれ)
   const m=(M,l,k)=>{X.setMap({uri:'u',until:Date.now()+9999,steps:[Object.assign({end:99,sep:11},M)]});const g=X.meosInsMapped('u',l,k,null);return g.line+','+g.k;};
   ok([m({n:3,col:2,row:-1},12,1),m({n:1,col:1,row:-1},12,1),m({n:2,col:-1,row:13},12,1),m({n:2,col:-1,row:12},12,1),m({n:1,col:-1,row:10},10,0),m({n:2,col:-1,row:10},10,0)].join(' ')==='12,1 12,2 12,1 14,1 12,0 13,0','★1520 ins の後も元のセルに留まる',[m({n:3,col:2,row:-1},12,1),m({n:1,col:1,row:-1},12,1),m({n:2,col:-1,row:13},12,1),m({n:2,col:-1,row:12},12,1),m({n:1,col:-1,row:10},10,0),m({n:2,col:-1,row:10},10,0)]); }
 { // v5.1.1521: 両脇・上下
   const T=['| a | b |','|-|-|','| 1 | <!--🤝→1-->2 |','| 3 | <!--Σ↑2-->4 |'].map(x=>x.replace('<!--🤝→1-->','')), A=(i,k,d,n)=>{const z=X.meosCellInsApply(T.slice(),1,i,k,Array.from(d).map((c,j)=>({d:c,n:Array.isArray(n)?n[j]:n})),10,13);X.setMap({uri:'u',until:Date.now()+999,steps:z.steps});const g=X.meosInsMapped('u',10+i,k,null);return {l:z.lines,at:z.at,o:g.line+','+g.k,n:X.meosSplit(z.lines[g.line-10])[g.k]};};
   const a=A(2,1,'→←',1); ok(a.l[2]==='| 1 |  | 2 |  |'&&a.o==='12,2'&&a.at.k===3&&a.n==='2','★1521 ins<>= 両脇に1列ずつ・元のセルのまま',a);
   const b=A(2,0,'↓↑',2); ok(b.l.length===8&&b.l[4]==='| 1 | 2 |'&&b.o==='14,0'&&b.at.line===15&&/Σ↑6/.test(b.l[7]),'★1521 ins↓↑2= 上下に2行ずつ',b);
   const c=A(0,0,'↓↑',1); ok(c.l.length===6&&c.l[1]==='|-|-|'&&c.n==='a'&&c.l[c.at.line-10]==='|  |  |','★1521 見出しでも',c);
   const e=A(2,1,'→↓←↑',1); ok(e.n==='2'&&e.l.length===6&&X.meosRowCount(e.l[1])===4,'★1521 四方',e);
   const h=A(2,1,'→↓←↑',[2,1,1,3]); ok(h.n==='2'&&h.l.length===8&&X.meosRowCount(h.l[1])===5&&h.o==='15,2','★1522 ins←1→2↑3↓1',h); }
 { // v5.1.1524: 負の数= 消す
   const M='\u2716\uFE0F', T=['| a | b | c | d |','|-|-|-:|-|','| 1 | 2 | 3 | <!--'+M+'←2-->6 |','| <!--🤝→3-->x |  |  | <!--Σ↑-->6 |','| 5 | <!--🤝↓2-->y | 7 | <!--Σ↑2-->12 |','| 8 |  | 9 | <!--Σ↑-->24 |'], O=(t)=>Array.from(t.matchAll(/([→↓←↑])(-?\d+)/g)).map(z=>({d:z[1],n:+z[2]}));
   const A=(i,k,t)=>{const z=X.meosCellInsApply(T.slice(),1,i,k,O(t),10,15);X.setMap({uri:'u',until:Date.now()+999,steps:z.steps});const g=X.meosInsMapped('u',10+i,k,null);return {l:z.lines,o:g.line+','+g.k,n:(X.meosSplit(z.lines[g.line-10]||'')[g.k])};};
   const a=A(2,2,'←-1'); ok(a.n==='3'&&a.o==='12,1'&&a.l[0]==='| a | c | d |'&&a.l[1]==='|-|-:|-|'&&/✖\uFE0F?←1-->3 /.test(a.l[2])&&/🤝→2-->x/.test(a.l[3]),'★1524 左の列を消す= 式の数と結合が縮む・計算し直す',a);
   const b=A(4,0,'↑-1'); ok(b.n==='5'&&b.o==='13,0'&&b.l.length===5&&/Σ↑1-->6 /.test(b.l[3]),'★1524 上の行を消す',b);
   const c=A(2,3,'←-9'); ok(c.o==='12,0'&&X.meosRowCount(c.l[0])===1&&c.l[2].indexOf(M+'←')<0&&/🤝/.test(c.l.join())===false,'★1524 端まで・元のセルは残る・範囲の消えた式は値だけ',c);
   const d=A(4,0,'↑-9'), e=A(0,1,'↑-1'); ok(d.l.length===4&&d.l[0]===T[0]&&e.l.join()===T.join(),'★1524 見出しは消さない',[d.l,e.l]);
   const f=A(3,3,'←-1→1'), g=A(5,0,'↑-1'); ok(X.meosRowCount(f.l[0])===4&&f.o==='13,2'&&/y/.test(g.l[4])&&!/🤝↓/.test(g.l[4]),'★1524 足すと消すを一緒に・結合の頭が消えたら続きが引き継ぐ',[f,g]); }
 { // v5.1.1525: 列が多い表= 余白を詰めて組む
   const e6='  |  |  |  |  |', T=['| 品名 |  | 単価 |'+e6+'  | 個数 | 金額 |','|'+'-|'.repeat(11),'| りんご |  | 120 |'+e6+'  | 3 | 360 |','| |'+'  |'.repeat(10),'| みかん |  | 50 |'+e6+' う | 10 | 500 |'];
   const L=X.meosTcwLayout(T,50,true), A=X.meosTcwLayout(T.slice(0,1).concat(['|'+'-|'.repeat(11)],T.slice(2)),90,true); ok(L&&L.pe===0&&L.pt===1&&L.rows[2].h===1&&L.rows[2].P[11]<=49&&L.c[0]>=5,'★1525 11列・幅50= 余白を詰めて1段で',L&&L.c); ok(A&&A.pe===1,'★1525 幅90= いつもの余白',A&&A.c);
   ok(L.rows[2].vis[0].length>0&&L.rows[2].vis.every(v=>v[0]==='|'&&v.slice(-1)==='|'),'★1525 縦線で始まり縦線で終わる',L.rows[2].vis);
   const B=['|'+' あ |'.repeat(30),'|'+'-|'.repeat(30),'|'+' い |'.repeat(30)]; ok(X.meosTcwLayout(B,50,true)===null,'★1525 詰めても入らない30列= 組まない'); }
 { // v5.1.1494: ×→✖️
   const M='\u2716', f=(y)=>(X.meosFormatTableLines(['| 単価 | 個数 | 金額 |','|-:|-:|-:|','| 120 | 3 | <!--'+y+'←2--> |'])||[])[2]||'';
   for (const y of ['×','x','*',M,'\u2716\uFE0F']) ok(f(y).includes('<!--'+M+'←2-->360'),'★1494 '+y+' → ✖️ に変えて 360',f(y));
   ok(f('Π').includes('<!--Π←2-->360'),'Π と書いた表は書き換えない・計算はする',f('Π'));
   ok(f(M)===X.meosFormatTableLines(['| 単価 | 個数 | 金額 |','|-:|-:|-:|',f(M)])[2],'もう一度整形しても変わらない');
   ok(f(M).replace(M,'Π')===f('Π'),'列の幅は Π の時と同じ',f(M));
   for (const y of ['×','Π',M]) { const v=X.meosCellInView('<!--'+y+'←2-->360',true); ok(v.text===M+'←2'&&v.toRaw(v.text.length)===('<!--'+y+'←2').length,y+' のセルは ✖️←2 と見せ、末尾は数字の後ろ',[v.text,v.toRaw(v.text.length)]); }
   ok(X.meosCellInTidy('<!--×←3-->360','<!--×←2-->360')==='<!--'+M+'←3-->360','セルを抜ける時も ✖️ に');
   ok(X.meosCalcMarker('3 × 4')===null&&X.meosCalcMarker('<!--×-->')===null,'ふつうの × は計算にしない'); }
 { // v5.1.1495: 手動計算でも、入れた式の結果を出す
   const b=['| 品 | 単価 | 個数 | 金額 |','|-|-|-|-|','| りんご | 120 | 3 | <!--✖←2--> |','| みかん | 60 | 5 | <!--✖←2-->999 |','| 合計 | | | <!--Σ↑--> |'];
   const g=X.meosCalcBake(b,(i,k,has)=>!has); ok(g[2].includes('<!--✖←2-->360 |')&&g[3].includes('-->999 |')&&g[4].includes('<!--Σ↑-->660 |'),'★1495 空の式だけ書く(古い値は手動のまま)・合計は中身を計算し直した 660',g);
   const h=X.meosCalcBake(b,()=>true); ok(h[3].includes('-->300 |'),'▦= 全部を書き直す',h); ok(X.meosCalcBake(h,()=>true).join()===h.join(),'もう一度でも変わらない');
   const w=X.meosCalcBake(['| a | b |','|-|-|','| 2 | <!--✖←1-->      |'],()=>true)[2]; ok(w.length==='| 2 | <!--✖←1-->      |'.length,'空白の余りを使う= 行の長さは同じ',w);
   ok(X.meosCalcBake(['| a |','|-|','| x |'],()=>true)[2]==='| x |','式の無い表は触らない');
   X.setAuto(false); const T=(L,i,k)=>(L.rows[i].sg[k]||[]).join(''); let L=X.meosTcwLayout(b,50,true); ok(T(L,2,3)==='360'&&T(L,3,3)==='999'&&T(L,4,3)==='660','★1495 手動計算= 空の式は計算して見せ、焼いた値はそのまま',[T(L,2,3),T(L,3,3),T(L,4,3)]);
   X.setAuto(true); L=X.meosTcwLayout(b,50,true); ok(T(L,3,3)==='300','自動計算= 今の値',T(L,3,3)); X.setAuto(null);
   const c0=['| 項目 | 内容 | 状態 |','|-|-|-|','| あ | い | う |'], d=mkdoc(c0.concat(['','後'])); const js=[0,1,2,3,4,5,6,7].map(q=>{const c=X.meosTcwCellAt(d,1,q);return c?c.line+':'+c.j:null;}); ok(js.join()==='0:0,0:0,0:0,0:1,0:1,0:2,0:2,0:2','★1495 区切りの行のどこを押しても見出しの列',js); }
 { // v5.1.1496: 自動計算だけ・保存で書くのは結果が変わった表だけ
   if(!stub.TextEdit||!stub.TextEdit.replace) stub.TextEdit={replace:(range,newText)=>({range,newText})}; CFG.tableAutoCalc=false; ok(X.meosTableAutoCalc()===true,'★1496 設定に false が残っていても自動'); delete CFG.tableAutoCalc;
   const big=['# x','| a | b |','|---|---|','| 1 |   2 |','','| 品 | 金額 |','|:-:|---:|','| り | 100 |','| 合計 | <!--Σ↑-->100 |','','| 品 | 個 | 金 |','|-|-|-|','| り | 3 | <!--×←1-->3 |','','| 品 | 金額 |','|-|-|','| り | 100 |','| み | 50 |','| 合計 | <!--Σ↑-->100 |','','| 単 | 個 | 計 |','|-|-|-|','| 5 | 3 | <!--×←2--> |','終'];
   const d=mkdoc(big), b=X.meosComputeTableBakeEdits(d); ok(b.edits.length===2,'★1496 式の無い表・結果の同じ表・× と書いた古い表は保存で触らない',b.edits.map(e=>JSON.stringify(e)));
   const T=b.edits.map(e=>e.newText||e.t||''); ok(/Σ↑-->150/.test(T[0])&&/✖←2-->15/.test(T[1]),'変わった表は結果を書く(150・✖ 15)',T); ok(b.flashCells.map(z=>z.line).join()==='18,22','緑に光らせる所= 変わったセルだけ',b.flashCells);
   const L=[]; for(let i=0;i<320000;i++) L.push(i%400===0?'| a | b |':i%400===1?'|-|-|':i%400===2?'| 1 | 2 |':'ふつうの日記の文です'+i); const d2=mkdoc(L), t0=Date.now(); const e2=X.meosComputeTableBakeEdits(d2); console.log('      32万行・表800個の保存の走査 '+(Date.now()-t0)+'ms'); ok(e2.edits.length===0,'32万行でも書き込み0'); }
 { // v5.1.1497: 前後のセルへ・緑の光
   const l=['| <!--🤝→2--> x | | c |','|-|-|-|','| <!--🤝↓2--> y | b | d |','| | e | f |'], L=X.meosTcwLayout(l,50,true), go=(dir,i,k)=>{const o=[];let p={i,k};for(let g=0;g<9&&(p=X.meosCellInNext(L,p.i,p.k,dir));g++)o.push(p.i+':'+p.k);return o.join();};
   ok(go(1,0,0)==='0:2,2:0,2:1,2:2,3:1,3:2','★1497 次のセル= 覆われた所と区切りの行を飛ばす',go(1,0,0)); ok(go(-1,3,2)==='3:1,2:2,2:1,2:0,0:2,0:0','前のセルも同じ道を戻る',go(-1,3,2));
   const E={document:{}}, h=(v,n)=>X.meosTcwCalcHot(E,'k',v,n); ok([h('1',2),h('1',2),h('2',2),h('2',2)].join()==='false,false,true,true','★1497 初めて見た値は光らない・変わった時だけ光る');
   const N0=Date.now; const at=(ms,f)=>{Date.now=()=>N0()+ms;try{return f();}finally{Date.now=N0;}}; ok(at(60000,()=>h('2',2))&&at(60100,()=>h('2',1)),'★1498 表の中に居る間は1分後も緑'); ok(!at(60200,()=>h('2',0))&&!at(60300,()=>h('2',2)),'表を出たら消える・戻っても光らない'); }
 { // v5.1.1498: 選択と板の重なり
   const d=mkdoc(['あいうえお','かきくけこ','さしすせそ']), R=(l,a,b)=>new stub.Range(l,a,l,b), S=(a,b,c,e)=>{const x=new stub.Selection(new stub.Position(a,b),new stub.Position(c,e));x.start=x.start||new stub.Position(a,b);x.end=x.end||new stub.Position(c,e);x.isEmpty=a===c&&b===e;return x;};
   const E={document:d,selections:[S(0,2,1,3)],visibleRanges:[{start:{line:0},end:{line:2}}]}; X.setVirt(d.uri.toString(),new Set()); X.meosPlateRec(E,'hi',[R(0,1,4),R(1,2,5),R(2,0,3)]); X.meosPlateRec(E,'bold',[R(0,3,5)]);
   const g=()=>X.meosSelPlateRanges(E).map(z=>z.start.line+':'+z.start.character+'-'+z.end.character).join(); ok(g()==='0:2-5,1:2-3','★1498 板と選択の重なりだけを塗る(重なった板は1つに)',g()); X.meosPlateRec(E,'hiB',[R(1,0,2)]); ok(X.meosSelPlateRanges(E,true).map(z=>z.start.line+':'+z.start.character+'-'+z.end.character).join()==='1:0-2'&&g()==='0:2-5,1:2-3','★1500 青い板は別の色の組へ'); X.setVirt(d.uri.toString(),new Set([1])); ok(g()==='0:2-5','見せかけの表の行は塗らない',g()); E.selections=[S(0,2,0,2)]; ok(g()==='','選択が無ければ塗らない'); }
 { // v5.1.1499: 最後のセルの案内
   const d=mkdoc(['前','| 名 | 数 |','| --- | ---: |','| あ | 1 |','| い | 2 |','','後']), st0=stub.window.state; stub.window.state={focused:true};
   const at=(l,c)=>{const p=new stub.Position(l,c);return X.meosRowHintWant({document:d,selections:[1],selection:{active:p}});}; X.setCI(null);
   ok(at(4,8)===true,'★1499 Raw の表= 最後のセルで案内'); ok(!at(4,2)&&!at(3,8)&&!at(1,8)&&!at(0,0)&&!at(6,0),'ほかのセル・表の外では出さない');
   const E={document:d,selections:[1],selection:{active:new stub.Position(4,8)}}, ci=(line,k)=>{X.setCI({uri:d.uri.toString(),line,k,c:[4,4],res:false,cmd:''});const r=X.meosRowHintWant(E);X.setCI(null);return r;};
   ok(ci(4,1)===true&&!ci(4,0)&&!ci(3,1),'青い枠= 最後のセルだけ'); stub.window.state={focused:false}; ok(!at(4,8),'ほかのアプリへ移ったら出さない'); stub.window.state=st0;
   { const xs=fs.readFileSync(path.join(SRC,'extension.js'),'utf8'), c=xs.slice(xs.indexOf("let _meosWarnF = ''"),xs.indexOf('function meosRowHintSync()')), F=path.join(require('os').tmpdir(),'gh_'+process.pid), msgs=[]; let on=true;
     const W=new Function('require','vscode','meosHangText','let _meosRowHint=null;'+c+'\nreturn {warn:meosHangWarn,up:meosWarnUp,drop:meosWarnDrop};')(require,{window:{setStatusBarMessage:(...a)=>msgs.push(a)}},t=>{if(!on)return '';fs.writeFileSync(F,t);return F;});
     W.warn('x'); ok(W.up()&&W.up()&&!msgs.length,'★1503 警告は押すまで残る'); fs.unlinkSync(F); ok(!W.up(),'押して係が下ろしたら、拡張も下りたと知る'); W.warn('y'); W.drop(); ok(!fs.existsSync(F)&&!W.up(),'終わる時は片付ける'); on=false; W.warn('z'); ok(msgs.length===1&&msgs[0][1]===4000&&!W.up(),'係が居なければ最下端に4秒'); }
   const hs=fs.readFileSync(path.join(SRC,'helper','meos-helper.js'),'utf8'), src=hs.match(/const gateHintAt = [^\n]*/)[0], f=new Function('DO_LX','DO_LG','logoW',src+'\nreturn gateHintAt;')(6,44,20), sf={origin:{x:0,y:0},size:{width:1000,height:700}};
   const c1=f({x:500,y:698},sf,200,null), c2=f({x:5,y:698},sf,200,null), c3=f({x:960,y:698},sf,200,640); const al=new Function(hs.match(/const gateHintAlpha = [^\n]*/)[0]+'\nreturn gateHintAlpha;')(); let bl=0; for(let m=0,o=1;m<4000;m+=100){const v=al(m); if(v<1&&o===1)bl++; o=v;} ok(bl===5&&al(2600)===1,'★1502 5回点滅して止まる',bl);
   const P=new Function(hs.match(/const gateHintPress = [^\n]*/)[0]+'\nreturn gateHintPress;')(), H={over:false,pr:false,dn:5};
   ok(!P(H,false,true,6,false)&&!P(H,true,true,6,false)&&!P(H,true,false,6,false),'★1501 よそで押したまま来た・乗っただけでは消えない'); ok(P(H,true,true,6,false)&&!P(H,true,true,6,false)&&!P(H,true,false,6,false)&&P(H,true,false,7,false)&&P(H,true,false,7,true),'押した・素早い押し・届いた押し= 消す');
   ok(c1.x===518&&c1.top===694&&c2.x===23&&c3.x===796&&c3.top===636,'係= 左端を札のロゴの左端に・画面からはみ出さない・M が出ていればその下',[c1,c2,c3]); }
 console.log(ng?('NG '+ng+' 件'):'全項目 PASS'); process.exit(ng?1:0);
})();
