// 開発用ツール(vsix除外): v5.1.1554 同じファイルは1つの住所で・古い控えを知らせる
// 使い方: node check_stale.js  (大きな2つのファイルを渡すと、かかる時間と数だけを出す)
const fs=require('fs'),path=require('path'),os=require('os'),Module=require('module'),SRC=__dirname;
const H=fs.readFileSync(path.join(SRC,'check_fcpair.js'),'utf8'), stubSrc=H.slice(H.indexOf('const stub = {'),H.indexOf('const origLoad'));
const stub=eval('('+stubSrc.replace(/^const stub = /,'').trim().replace(/;$/,'')+')');
const o=Module._load; Module._load=function(r){if(r==='vscode')return stub;return o.apply(this,arguments);};
const T=path.join(os.tmpdir(),'st_'+process.pid+'.js');
fs.writeFileSync(T,fs.readFileSync(path.join(SRC,'extension.js'),'utf8')+'\nmodule.exports.__t={meosBackupHead,meosLineOnly,meosTwinUri,meosSameFile,meosStaleWhen,meosBackupBase,meosStaleOf,meosBaseNote,_meosBase,meosStaleMarksOnly,meosStaleAsk,meosLineDiffHunks,_ctx:(c)=>{extensionContext=c;}};');
let X; try{X=require(T).__t;}finally{try{fs.unlinkSync(T);}catch(_){}}
if(process.argv[3]){const rd=f=>{const t=fs.readFileSync(f,'utf8').split(/\r?\n/);return /^(file|meos-vault):.*\{/.test(t[0])?t.slice(1):t;};const a=rd(process.argv[2]),b=rd(process.argv[3]);let t=Date.now();const n=X.meosLineOnly(b,a);console.log('数える',Date.now()-t,'ms 新しい側だけ',n.a,'この側だけ',n.b);t=Date.now();const h=X.meosLineDiffHunks(a,b,1500);console.log('差分',Date.now()-t,'ms',h?h.length+'塊':'多すぎる');process.exit(0);}
let ng=0,n=0; const ok=(c,l,g)=>{n++;if(!c){ng++;console.log('NG '+l+' '+JSON.stringify(g));}};
const U=(scheme,p)=>({scheme,path:p,fsPath:p,toString:()=>scheme+(scheme==='file'?'://':':')+encodeURI(p)});
stub.Uri=Object.assign(stub.Uri||{},{file:(p)=>U('file',p),from:(q)=>U(q.scheme,q.path)});
const F=U('file','/d/日 記.md'),V=U('meos-vault','/d/日 記.md'),O=U('file','/d/b.md');
ok(X.meosBackupHead(V.toString()+' {"mtime":1797988644000,"size":3,"typeId":""}',V.toString())===1797988644000,'控えの1行目');
ok(X.meosBackupHead(F.toString()+' {"mtime":5}',V.toString())===null,'別の住所の控えは拾わない'); ok(X.meosBackupHead(V.toString()+' {壊れ',V.toString())===null,'壊れた1行目');
ok(X.meosBackupHead(V.toString()+' {"typeId":""}',V.toString())===null,'日時の無い控え(保存した事が無い)');
let r=X.meosLineOnly(['a','a','b','','c'],['a','b','x','','']); ok(r.a===2&&r.b===1,'行の過不足(同じ行の数も・空行は数えない)',r);
const tabs=(...L)=>{stub.window.tabGroups={all:[{tabs:L.map(u=>({input:{uri:u}}))}]};}; stub.workspace.textDocuments=[];
tabs(F,V); ok(X.meosTwinUri(F).scheme==='meos-vault','2つ在れば入口'); tabs(F); ok(X.meosTwinUri(V)===F,'ふつうのタブだけ= そちらで読む(🌅の覚えが入口でも)'); tabs(O); ok(X.meosTwinUri(V)===V,'よそのファイルは関係ない');
stub.workspace.textDocuments=[{uri:F,isClosed:false}]; ok(X.meosTwinUri(V)===F,'タブが無くても、読んである方'); ok(X.meosSameFile(F,V)&&!X.meosSameFile(F,O)&&!X.meosSameFile(U('untitled','x'),U('untitled','x')),'同じファイル');
ok(X.meosStaleWhen(new Date(2026,11,22,22,9).getTime())==='Dec 22, 22:09','日時');
{ const M=X.meosStaleMarksOnly,s='<!-- {* \u{1F6A6}mD=D1_20270101F062607JST // Last place here *} -->',t='<!-- {* \u{1F6A6}mT=T_20270101F105616JST // Last place in today\u2019s diary *} -->',a='<!-- Mew!FC \u23f0 \u{1F514}/\u{1F514} \u21baMTWtF 06:30 // WT',b='<!-- Mew!UFC \u23f0 \u{1F514}/\u{1F514} \u21basS 08:00 // WT';
  ok(M([s,'x','y',a+' \u{1F34F} -->',b+' -->'],['x',t,'y',a+' -->',b+' \u{1F34F} -->']),'違いは🚦と🍏だけ= 印だけ');
  ok(!M(['x','y'],['x','y','z'])&&!M(['x','y'],['y','x'])&&!M(['x',''],['x']),'文章・並び・空行の違いは印ではない');
  ok(!M([a+' -->'],[a.replace('06:30','07:00')+' -->'])&&!M([a+' -->'],[a.replace('FC','UFC')+' -->']),'⏰の時刻や入り切りの違いは印ではない');
  ok(!M(['\u{1F34F}を食べた'],['を食べた'])&&!M(['\u{1F6A6}mD の話'],[]),'文章の中の🍏と🚦は残す'); }
(async()=>{ const D=fs.mkdtempSync(path.join(os.tmpdir(),'stale_')), note=path.join(D,'n.md'); try{
  const gs=path.join(D,'App/User/globalStorage/lai'), bk=path.join(D,'App/Backups/w1/file'); fs.mkdirSync(gs,{recursive:true}); fs.mkdirSync(bk,{recursive:true}); X._ctx({globalStorageUri:{fsPath:gs}});
  const u=U('file',note), doc=(t,dirty)=>({uri:u,isDirty:dirty,isClosed:false,languageId:'markdown',getText:()=>t}); stub.workspace.fs={readFile:async q=>fs.readFileSync(q.fsPath)};
  fs.writeFileSync(note,'a\nb\nnew1\nnew2\n'); const now=Date.now(); fs.utimesSync(note,now/1000,now/1000); const put=(mt,t)=>fs.writeFileSync(path.join(bk,'h'),u.toString()+' '+JSON.stringify({mtime:mt})+'\n'+t);
  put(now-3600000,'a\nb\nold\n'); let q=await X.meosStaleOf(doc('a\nb\nold\n',true)); ok(q&&q.only.a===2&&q.only.b===1&&q.base.at>0,'古い控え= 知らせる',q&&q.only);
  X._meosBase.clear(); put(now,'a\nb\nnew1\nnew2\nmine\n'); q=await X.meosStaleOf(doc('a\nb\nnew1\nnew2\nmine\n',true)); ok(q===null,'ディスクの今の版から書いた未保存= 知らせない',q);
  X._meosBase.clear(); put(now-3600000,'x'); q=await X.meosStaleOf(doc('a\nb\nnew1\nnew2\n',true)); ok(q===null,'日時は古いが中身は同じ= 知らせない',q);
  X._meosBase.clear(); fs.rmSync(path.join(bk,'h')); q=await X.meosStaleOf(doc('zzz',true)); ok(q===null,'控えが見つからない= 決めつけない',q);
  X._meosBase.clear(); await X.meosBaseNote(doc('a\nb\nnew1\nnew2\n',false)); fs.writeFileSync(note,'a\nb\nnew3\n'); fs.utimesSync(note,now/1000+60,now/1000+60); q=await X.meosStaleOf(doc('a\nb\nnew1\nnew2\nmine\n',true)); ok(q&&q.only.b===3,'開いている間に、よそで保存された',q&&q.only);
  ok(await X.meosStaleOf(doc('a',false))===null,'未保存でないふつうのタブは VS Code に任せる');
  // v5.1.1718: 印だけの違いは訊かずに読み直す・文章が違えば訊く
  const K=(d)=>'<!-- {* \u{1F6A6}mD=D1_'+d+' // Last place here *} -->\n'; let warn=0,rev=0,cur=null,after=null; stub.window.showWarningMessage=async()=>{warn++;}; stub.window.setStatusBarMessage=()=>{}; stub.window.showTextDocument=async()=>({}); stub.window.tabGroups={all:[],close:async()=>{}};
  stub.commands.executeCommand=async c=>{ if(c==='workbench.action.files.revert'){rev++; cur.t=after===null?fs.readFileSync(note,'utf8'):after; cur.isDirty=after!==null;} };
  const go=async(disk,tab,aft,k)=>{ warn=rev=0; after=aft; X._meosBase.clear(); fs.writeFileSync(note,disk); fs.utimesSync(note,now/1000+k,now/1000+k); put(now-3600000,tab); cur={uri:u,isDirty:true,isClosed:false,languageId:'markdown',lineCount:3,t:tab,getText(){return this.t;}}; return X.meosStaleAsk([cur],true); };
  q=await go(K('A')+'a\nb\n',K('B')+'a\nb\n',null,100); ok(warn===0&&rev===1&&q.length===0&&cur.t===K('A')+'a\nb\n','印だけ= 訊かずに新しい方へ',[warn,rev,q.length]);
  q=await go(K('A')+'a\nb\n',K('B')+'a\nb\n',K('C')+'a\nb\n',200); ok(warn===0&&q.length===0&&await X.meosStaleOf(cur)===null,'読み直した後に印が足されても、失敗と言わない・また訊かない',[warn,rev,q.length]);
  q=await go(K('A')+'a\nb\n',K('B')+'a\nmine\n',null,300); ok(warn===1&&rev===0&&q.length===1&&cur.t.includes('mine'),'文章が1行でも違う= 訊く・勝手に捨てない',[warn,rev,q.length]);
 } catch(e){ ng++; console.log('NG 落ちた '+(e&&e.stack)); } finally{ fs.rmSync(D,{recursive:true,force:true}); }
 console.log(ng?'NG '+ng:'全項目 PASS '+n); process.exit(ng?1:0); })();
