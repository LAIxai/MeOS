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
fs.writeFileSync(T, fs.readFileSync(path.join(SRC,'extension.js'),'utf8')+'\nmodule.exports.__t={meosTcwSegStarts,meosTcwRowsOf,meosTcwCellAt,meosFenceWrapColumn,meosTcwCompactLines,meosCellEditDone,meosTcwLayout,meosTcwWidth,setCE:(v)=>{_meosCellEdit=v;}};\n');
const X=require(T).__t; fs.unlinkSync(T);
let ng=0;const ok=(b,m,x)=>{console.log((b?'  ok  ':' NG   ')+m);if(!b){ng++;if(x!==undefined)console.log(x);}};
function mkdoc(lines){const cur=lines.slice();return {cur,uri:{toString:()=>'file:///ce.md',fsPath:'/ce.md',scheme:'file'},languageId:'markdown',get lineCount(){return cur.length;},lineAt:(n)=>({text:cur[n],range:new stub.Range(n,0,n,cur[n].length)}),getText:()=>cur.join('\n')};}
(async()=>{
 // ① 段の写し= meosTcwRowsOf と同じ段の数
 const samples=['| 項目 | 説明 |','| とても長い説明の文章が続いて、折り返しが起きるかどうかを確かめるための行です | 短い |','| https://example.com/a/b/c/d/e/f/g/h/i/j/k/l/m/n/o/p | x |','| abc def ghi jkl mno pqr stu vwx yz abc def ghi jkl mno pqr stu vwx | 日本語の文章、句読点。も入る |'];
 for (const W of [20,30,50,80]) for (const t of samples) { const a=X.meosTcwSegStarts(t,W).length,b=X.meosTcwRowsOf(t,W); ok(a===b,'段の写し W='+W+' '+t.slice(0,16)+'… 段='+a+'/'+b); }
 ok(X.meosFenceWrapColumn(mkdoc(['a']))===50,'折り返し幅を試験の設定(50)から読む',X.meosFenceWrapColumn(mkdoc(['a'])));
 // ② 詰めた表で、押した字 → セル
 const raw=['| 名前 | とても長い説明の文章が続いて、折り返しが起きるかどうかを確かめるための行です | 値 |','|-|-|-|','| りんご | 赤くて丸い果物で、秋においしくなる。日本の各地で作られている | 100 |'];
 const cl=X.meosTcwCompactLines(raw,50)||raw; const doc=mkdoc(cl.concat(['','後の行']));
 const L=X.meosTcwLayout(cl,50,true);
 // 画面で押した所(段0の x 桁)→ その所にある本物の字の位置(Monaco が置くカーソル)
 const atX=(t,x)=>{const st=X.meosTcwSegStarts(t,50),e=st.length>1?st[1]:t.length;let w=0;for(let k=0;k<e;k++){const d=X.meosTcwWidth(t[k]);if(w+d/2>x)return k;w+=d;}return e;};
 for (let i=0;i<cl.length;i++){ if(i===1)continue; let XX=1;
   for (let k=0;k<L.c.length;k++){ const xm=XX+Math.floor(L.c[k]/2), at=atX(cl[i],xm), c=X.meosTcwCellAt(doc,i,at); ok(c&&c.j===k,'行'+(i+1)+' 見せかけの列'+(k+1)+'(x='+xm+')を押す→ セル'+(c?c.j+1:'?')+' 「'+(c?c.shown.slice(0,8):'')+'」'); XX+=L.c[k]+3; } }
 const ch=X.meosTcwCellAt(doc,0,3); ok(ch&&ch.head&&ch.shown==='名前','見出しのセル= 見出しと分かる・字は「名前」',ch&&ch.shown);
 ok(X.meosTcwCellAt(doc,1,2)===null,'区切りの行は吹き出しを出さない');
 // ③ 書き戻し
 const c2=X.meosTcwCellAt(doc,2,atX(cl[2],L.c[0]+L.c[1]+7+1)); ok(c2&&c2.shown==='100','値のセル= 100',c2&&c2.shown);
 let applied=null; stub.workspace.applyEdit=async(we)=>{applied=we;const es=we.__edits||we.edits||[];return true;};
 const ED={document:doc,viewColumn:1,selection:new stub.Selection(4,0,4,0),visibleRanges:[{start:{line:0}}],revealRange(){ED._rev=(ED._rev||0)+1;}}; stub.window.visibleTextEditors=[ED]; stub.window.showTextDocument=async()=>ED;
 X.setCE({id:7,uri:'file:///ce.md',line:2,text:cl[2],j:c2.j,cms:c2.cms,blk:c2.blk,col:1,sel:ED.selection});
 await X.meosCellEditDone(7,true,'2|00');
 const s=JSON.stringify(applied||{}); ok(applied&&s.indexOf('2\\\\|00')>=0,'書き戻す= | は \\| にして書く',s.slice(0,300));
 applied=null; X.setCE({id:8,uri:'file:///ce.md',line:2,text:cl[2],j:c2.j,cms:c2.cms,blk:c2.blk,col:1,sel:ED.selection}); await X.meosCellEditDone(8,false,'xx'); ok(applied===null,'Esc= 書かない');
 applied=null; X.setCE({id:9,uri:'file:///ce.md',line:2,text:'別の字',j:c2.j,cms:c2.cms,blk:c2.blk,col:1,sel:ED.selection}); await X.meosCellEditDone(9,true,'xx'); ok(applied===null,'行が変わっていたら書かない');
 console.log(ng?('NG '+ng+' 件'):'全項目 PASS'); process.exit(ng?1:0);
})();
