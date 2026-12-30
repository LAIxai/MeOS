// 開発用ツール(vsix除外): v5.1.1689 サイドテーブルの切り抜き・目隠しの保存。元の絵を無くさない事だけを見る。本物のゴミ箱は使わない
const fs=require('fs'),path=require('path'),os=require('os'),zlib=require('zlib'),Module=require('module'),SRC=__dirname;
const H=fs.readFileSync(path.join(SRC,'check_fcpair.js'),'utf8');
const stub=eval('('+H.slice(H.indexOf('const stub = {'), H.indexOf('const origLoad')).replace(/^const stub = /,'').trim().replace(/;$/,'')+')');
const o=Module._load; Module._load=function(r){return r==='vscode'?stub:o.apply(this,arguments);};
const T=path.join(os.tmpdir(),'ived_'+process.pid+'.js');
fs.writeFileSync(T, fs.readFileSync(path.join(SRC,'extension.js'),'utf8')+'\nmodule.exports.__t={meosIvEdit,meosIvMark,meosPngPhys,meosCropPut,meosDirByNew,_meosIvEdApi,put:(q,p)=>{_meosIvSrc=q;meDockPanel=p;}};');
const X=require(T).__t; fs.unlinkSync(T);
let ng=0; const ok=(c,l,g)=>{console.log((c?'  ok  ':' NG   ')+l+(c?'':'   <- '+JSON.stringify(g)));if(!c)ng++;};
const CT=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;}),crc=b=>{let c=0xffffffff;for(const x of b)c=CT[(c^x)&255]^(c>>>8);return(c^0xffffffff)>>>0;};
const ch=(t,d)=>{const b=Buffer.concat([Buffer.from(t,'latin1'),d]),L=Buffer.alloc(4),C=Buffer.alloc(4);L.writeUInt32BE(d.length);C.writeUInt32BE(crc(b));return Buffer.concat([L,b,C]);};
const png=(w,h,phys)=>{const I=Buffer.alloc(13);I.writeUInt32BE(w);I.writeUInt32BE(h,4);I[8]=8;I[9]=2;const P=Buffer.alloc(9);P.writeUInt32BE(5669);P.writeUInt32BE(5669,4);P[8]=1;return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),ch('IHDR',I),...(phys?[ch('pHYs',P)]:[]),ch('IDAT',zlib.deflateSync(Buffer.alloc((w*3+1)*h,w))),ch('IEND',Buffer.alloc(0))]);};
(async()=>{
 const dir=fs.mkdtempSync(path.join(os.tmpdir(),'ived_')),D=path.join(dir,'絵 の箱'),G=path.join(dir,'ゴミ'); fs.mkdirSync(D);fs.mkdirSync(G); let said=[]; const P={webview:{postMessage:m=>said.push(m)}};
 const A=path.join(D,'甲.png'),B=path.join(D,'乙.jpg'),old=png(40,30,true),neu=png(9,7,false),url=(b,t)=>'data:image/'+(t||'png')+';base64,'+b.toString('base64'),t0=new Date(Date.now()-9e6);
 fs.writeFileSync(A,old,{mode:0o640});fs.writeFileSync(B,Buffer.alloc(300,7));fs.utimesSync(A,t0,t0);
 let bin=async f=>fs.renameSync(f,path.join(G,Date.now()+'_'+path.basename(f))); X._meosIvEdApi.trash=f=>bin(f);
 const q={key:5,files:[A,B],at:0}; X.put(q,P); const go=async(x)=>{said=[];await X.meosIvEdit(Object.assign({key:5,idx:0,path:A,data:url(neu)},x));return said[0]||{};},same=()=>fs.readFileSync(A).equals(old),L=()=>fs.readdirSync(D).sort().join();
 X.meosIvMark(A);X.meosIvMark(B); const L0=L();
 for(const [n,x] of [['引き出しが替わった',{key:4}],['番号と道が合わない',{path:B}],['種類が違う',{data:url(neu,'jpeg')}],['中身が無い',{data:'data:image/png;base64,'}],['絵でない',{data:'x'}]]){const r=await go(x);ok(!r.ok&&same()&&L()===L0&&!fs.readdirSync(G).length,n+'= 書かない',[r,L()]);}
 fs.utimesSync(A,new Date(),new Date()); let r=await go(); ok(!r.ok&&/another app/.test(r.why)&&same(),'出した後に別のアプリが直した= 書かない',r); fs.utimesSync(A,t0,t0);X.meosIvMark(A);
 bin=async()=>{throw new Error('no trash');}; r=await go(); ok(!r.ok&&/nothing was changed/.test(r.why)&&same()&&L()===L0,'★ゴミ箱へ移せない所= 元のまま・途中の物も残さない',[r,L()]);
 bin=async()=>{}; r=await go(); ok(!r.ok&&same()&&L()===L0,'★移したと言うのに残っている= 上書きしない',[r,L()]);
 bin=async f=>{fs.renameSync(f,path.join(G,'x_'+path.basename(f)));fs.mkdirSync(f);fs.writeFileSync(path.join(f,'z'),'');}; r=await go(); ok(!r.ok&&fs.readFileSync(path.join(G,'x_甲.png')).equals(old),'移した直後に名前が塞がった= 元はゴミ箱に在る',r); fs.renameSync(A,path.join(dir,'塞ぎ'));fs.renameSync(path.join(G,'x_甲.png'),A);X.meosIvMark(A);
 bin=async f=>fs.renameSync(f,path.join(G,path.basename(f))); r=await go(); const now=fs.readFileSync(A),st=fs.statSync(A);
 ok(r.ok&&fs.readFileSync(path.join(G,'甲.png')).equals(old)&&now.readUInt32BE(16)===9&&L()===L0,'★直した絵が同じ名前・元はゴミ箱',[r.say,L()]);
 ok(Math.abs(st.mtimeMs-t0.getTime())<2&&(process.platform==='win32'||(st.mode&0o777)===0o640),'更新日と許可は元のまま= 並びが変わらない',[st.mtime,st.mode]); ok(X.meosDirByNew(D).map(x=>x.n.normalize('NFC')).join()==='乙.jpg,甲.png','引き出しの順');
 ok(now.indexOf('pHYs')===37&&now.length===neu.length+21&&r.src===url(now),'細かさ(144dpi)を引き継ぐ・返す絵= 書いた絵',now.indexOf('pHYs')); ok(X.meosPngPhys(png(4,4,false),neu).equals(neu)&&X.meosPngPhys(Buffer.alloc(9),neu).equals(neu),'細かさが無い・壊れた絵= そのまま');
 fs.renameSync(path.join(G,'甲.png'),path.join(G,'1.png')); r=await go({data:url(png(5,5,false))}); ok(r.ok&&fs.readFileSync(A).readUInt32BE(16)===5,'続けて2回目も直せる',r);
 r=await go({idx:1,path:B,data:url(Buffer.alloc(200,9),'jpeg')}); ok(r.ok&&fs.readFileSync(B).length===200,'jpg',r);
 if(process.platform!=='win32'){const S=path.join(D,'影.png');fs.symlinkSync(A,S);q.files.push(S);X.meosIvMark(S);r=await go({idx:2,path:S});ok(!r.ok&&fs.lstatSync(S).isSymbolicLink(),'別の所を指す絵= 触らない',r);}
 // v5.1.1690: 切り抜き= 控えだけ
 {const C='1,2,3,4/40,30',a=png(40,30,true),jp=Buffer.concat([Buffer.from([255,216,255,224,0,4,1,2,255,225,0,5,1,2,3,255,219,0,4,9,9,255,218,0,2]),Buffer.alloc(50,3),Buffer.from([255,217])]),idat=b=>b.subarray(b.indexOf('IDAT')-4);
  for(const [n,b,k] of [['png',a,true],['jpg',jp,false]]){const c=X.meosCropPut(b,C,k),d=c&&X.meosCropPut(c,'5,6,7,8/40,30',k);ok(c&&c.includes('MeOS crop='+C)&&X.meosCropPut(c,'',k).equals(b),n+': ★控えを外すと元の絵と1バイトも違わない');ok(d&&d.length===c.length&&!d.includes(C),n+': 置き直しても控えは1つ');}
  ok(idat(X.meosCropPut(a,C,true)).equals(idat(a)),'画素のデータは同じ');const c=X.meosCropPut(a,C,true),n=c.readUInt32BE(33);ok(c.toString('latin1',37,41)==='meOS'&&c.readUInt32BE(41+n)===crc(c.subarray(37,41+n)),'控えの検算の字が合う');
  const j=X.meosCropPut(jp,C,false);ok(j.indexOf('MeOS')===19&&j.subarray(0,15).equals(jp.subarray(0,15)),'jpg: 頭の JFIF・Exif より後ろ');ok(X.meosCropPut(Buffer.alloc(80,7),C,true)===null&&X.meosCropPut(Buffer.alloc(80,7),C,false)===null&&X.meosCropPut(jp.subarray(0,12),C,false)===null&&X.meosCropPut(a.subarray(0,50),C,true)===null,'壊れた絵= 触らない');
  fs.writeFileSync(A,a);fs.utimesSync(A,t0,t0);X.meosIvMark(A);const g0=fs.readdirSync(G).length;let bad=0;bin=async()=>{bad++;};
  r=await go({data:'',crop:'x'});ok(!r.ok&&fs.readFileSync(A).equals(a),'変な範囲= 書かない',r);
  r=await go({data:'',crop:C});const w=fs.readFileSync(A),s2=fs.statSync(A);ok(r.ok&&w.equals(c)&&r.src===url(w)&&!bad&&fs.readdirSync(G).length===g0&&fs.readdirSync(D).every(x=>!/meos-tmp/.test(x)),'★切り抜きだけ= ゴミ箱を使わず、元の画素が全部残る',[r,bad]);ok(Math.abs(s2.mtimeMs-t0.getTime())<2,'更新日はそのまま');
  r=await go({data:'',crop:''});ok(r.ok&&fs.readFileSync(A).equals(a),'★全部見せる= 元のファイルに戻る',r);
  bin=async f=>fs.renameSync(f,path.join(G,'h_'+path.basename(f)));r=await go({data:url(png(40,30,false)),crop:C});ok(r.ok&&/Trash|Recycle/.test(r.say)&&fs.readFileSync(A).includes('MeOS crop='+C)&&fs.readFileSync(A).includes('pHYs')&&fs.readFileSync(path.join(G,'h_甲.png')).equals(a),'目隠しと切り抜き= 焼いた絵に控え・元はゴミ箱',r);}
 X.put(null,null); console.log(ng?'NG='+ng:'ALL OK'); process.exit(ng?1:0);
})().catch(e=>{console.log('NG',e);process.exit(1);});
