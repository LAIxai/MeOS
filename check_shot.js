// 開発用ツール(vsix除外): v5.1.1680 📷= タイマー3つの切り替え・保存先を見出しから・終わったら Mac の設定を戻す。本物の defaults / open は呼ばない
const fs=require('fs'),path=require('path'),os=require('os'),Module=require('module'),SRC=__dirname;
const H=fs.readFileSync(path.join(SRC,'check_fcpair.js'),'utf8');
const stub=eval('('+H.slice(H.indexOf('const stub = {'), H.indexOf('const origLoad')).replace(/^const stub = /,'').trim().replace(/;$/,'')+')');
const o=Module._load; Module._load=function(r){if(r==='vscode')return stub;return o.apply(this,arguments);};
const T=path.join(os.tmpdir(),'shot_'+process.pid+'.js');
fs.writeFileSync(T, fs.readFileSync(path.join(SRC,'extension.js'),'utf8').replace('function meosDropKeys() {','function meosDropKeys() { return Promise.resolve(globalThis.__keys||0);')+'\nmodule.exports.__t={meosShotNameOf,meosShotName,meosShotDest,meosShotPress,meosShotPick,meosShotDelay,meosShotTip,meosShotSec,meosShelfBtns,_meosShotApi,_meosDropApi,setCtx:(c)=>{extensionContext=c}};\n');
const X=require(T).__t; fs.unlinkSync(T);
let ng=0; const ok=(c,l,g)=>{console.log((c?'  ok  ':' NG   ')+l+(c?'':'   <- '+JSON.stringify(g)));if(!c)ng++;};
const G={}; X.setCtx({globalState:{get:(k,d)=>k in G?JSON.parse(JSON.stringify(G[k])):d,update:async(k,v)=>{if(v===undefined)delete G[k];else G[k]=v;}},extension:{packageJSON:{version:'5.1.0'}},extensionPath:SRC,extensionUri:{fsPath:SRC}});
const D=(L,f)=>({uri:{toString:()=>'file://'+f,fsPath:f,scheme:'file'},languageId:'markdown',version:1,get lineCount(){return L.length},lineAt:(i)=>({text:L[i],range:{end:{line:i,character:L[i].length}}}),getText:()=>L.join('\n')});
(async()=>{
 const N=X.meosShotNameOf;
 ok(['## CN=v5: テスト。!! 💥{tmp > v5.1.1679_1119 (枚)}','{tmp > 夏 の旅(12枚)}','{tmp>a_b }','{tmp > a (仮) (3枚)}'].map(N).join('|')==='v5.1.1679_1119|夏 の旅|a_b|a (仮)','名前を読む(枚数は除く)',['## CN=v5: テスト。!! 💥{tmp > v5.1.1679_1119 (枚)}','{tmp > 夏 の旅(12枚)}','{tmp>a_b }','{tmp > a (仮) (3枚)}'].map(N));
 ok(['{tmp > なし}','{tmp > }','{tmp > ../外}','{tmp > a/b}','{tmp > ..}','見出し'].every(t=>N(t)===''),'なし・道になる名前は使わない');
 const L=['# 日記','## A {tmp > 甲 (枚)}','本文','### 小見出し','本文','## B','本文','```','## {tmp > 偽}','```','字'],d=D(L,'/日記/t.md');
 ok([2,4,6,10,0].map(i=>X.meosShotName(d,i)).join('|')==='甲|甲|||','居る見出し・無ければ親。隣の見出しや ``` の中は見ない',[2,4,6,10,0].map(i=>X.meosShotName(d,i)));
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'shot_')),base=path.join(dir,'tmp'); fs.mkdirSync(base);
 const ed={document:d,selection:{active:{line:2,character:0}}}; let M={showsCursor:'1',captureDelay:'5'},log=[],alive=0; stub.window.visibleTextEditors=[];
 X._meosShotApi.wait=()=>new Promise(k=>setTimeout(k,2)); X._meosShotApi.run=async(c,a)=>{ if(c.endsWith('pgrep'))return{e:alive-->0?0:1,out:''}; if(c.endsWith('open')){log.push(JSON.parse(JSON.stringify(M)));return{e:0,out:''};} const[op,,k]=a; if(op==='read')return k in M?{e:0,out:M[k]}:{e:1,out:''}; if(op==='write')M[k]=a[4]; else delete M[k]; return{e:0,out:''}; };
 let asked=0; X._meosDropApi.ask=async()=>{asked++;return [{fsPath:base}];}; const done=async()=>{for(let i=0;i<100&&G.meosShotSaved;i++)await new Promise(k=>setTimeout(k,5));};
 globalThis.__keys=0x100000; const seq=[X.meosShotDelay()]; for(let i=0;i<5;i++){await X.meosShotPress(ed,'cam');seq.push(X.meosShotDelay());} ok(seq.join()==='0,3,5,7,10,0'&&!log.length,'Cmd+クリック= なし→3→5→7→10→なし・道具は開かない',seq); for(let i=0;i<4;i++)await X.meosShotPress(ed,'cam'); globalThis.__keys=0;
 alive=3; await X.meosShotPress(ed,'cam'); const J=path.join(base,'甲'); ok(asked===1&&log[0].captureDelay==='10'&&log[0]['location-screenshot']===J&&log[0].location===J&&fs.existsSync(J),'開く前に10秒と「甲」へ・置き場所は1回だけ訊く',[asked,log]);
 fs.writeFileSync(path.join(J,'a.png'),'a'); await done(); ok(JSON.stringify(M)===JSON.stringify({showsCursor:'1',captureDelay:'5'})&&fs.existsSync(J),'終わったら設定は元どおり・絵は残る',M);
 L[1]='## A {tmp > 乙 (枚)}'; d.version++; alive=5; await X.meosShotPress(ed,'cam'); await X.meosShotPress(ed,'cam'); ok(asked===1&&log[2].location===path.join(base,'乙'),'続けて2回押す',log[2]); await done(); ok(M.captureDelay==='5'&&!('location' in M)&&!fs.existsSync(path.join(base,'乙')),'2回でも元の設定へ・撮らなければ空のフォルダーは片付ける',M);
 ed.selection.active.line=6; await X.meosShotPress(ed,'cam'); ok(log[3].location===base,'名前が無ければ決めたフォルダー',log[3]); await done(); const e2={document:D(['# x'],'/他/u.md'),selection:{active:{line:0,character:0}}}; await X.meosShotPress(e2,'cam'); ok(!('location' in log[4])&&log[4].captureDelay==='10'&&asked===1,'決めていないファイル= Mac の設定のまま・訊かない',log[4]); await done();
 log.length=0; globalThis.__keys=0x100000; const s2=[X.meosShotSec('camT')]; for(let i=0;i<4;i++){await X.meosShotPress(e2,'camT');s2.push(X.meosShotSec('camT'));} ok(s2.join()==='10,3,5,7,10'&&!log.length&&X.meosShotSec('cam0')===0,'★1682 タイマー用= 3→5→7→10→3(なしは挟まない)・0秒用は0のまま',s2);
 await X.meosShotPress(e2,'camT'); await X.meosShotPress(e2,'cam0'); ok(log.length===1&&log[0].captureDelay==='0','★0秒用= Cmd を押していても必ず0秒で開く',log); await done(); globalThis.__keys=0; await X.meosShotPress(e2,'camT'); ok(log[1].captureDelay==='3','★タイマー用= 出ている秒数で開く',log); await done();
 G.meosShotDelay=0; G.meosShotTimer=7; ok(X.meosShotSec('camT')===7&&X.meosShotSec('cam')===0,'★まとめた📷でなしにしても、タイマー用は前の秒数を覚えている');
 if(process.platform==='darwin'){ const kk=(r,x)=>X.meosShelfBtns(D(['a',r,r,'b'],'/s'+x+'.md'),2); const R='<!-- Mew!UFC === -->',F='<!-- Mew!UFC ... \u26aa -->',b=kk(R,1),f=kk(F,2),u=(r,x)=>X.meosShelfBtns(D(['a',r,r,'b'],'/s'+x+'.md'),1); ok([b,f].every(z=>z.some(x=>x.key==='camT')&&z.some(x=>x.key==='v'))&&[u(R,1),u(F,2)].every(z=>z.some(x=>x.key==='cam0')&&z.some(x=>x.key==='help'))&&b.every(x=>x.col<R.length),'★1683 上段に0秒用・下段に秒数つき(線の字数に収まる)',[b,f,u(R,1)]); }
 fs.rmSync(dir,{recursive:true}); console.log(ng?'NG '+ng:'全項目 PASS'); process.exit(ng?1:0);
})();
