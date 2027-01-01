// 商品番号の表。行番号つき。o.c 追加の列 {t:見出し,v:[5],x:[赤い行],m:[黄の行]}, o.v 見えない文字を印で出す, o.m/o.x 行の色, o.h 高さ o.s 文字 o.w 幅, o.fix 番号を直した状態
const mk=(t,c)=>`<span style="display:inline-block;background:${c};color:#fff;font-size:.5em;line-height:1.5;border-radius:8px;padding:0 10px;margin-left:8px;vertical-align:.25em">${t}</span>`;
const CD=['A-101','A-101','A-101','Ａ-101','A-101'],MK=['',mk('半角の空白','#D9480F'),mk('全角の空白','#D9480F'),mk('全角のA','#1F6FA8'),''],M2=[...MK.slice(0,4),mk('特別な空白','#7A3FA0')],QT=[3,2,4,1,5];
const CT=(o={})=>{const st=`height:${o.h||106}px;padding:0 24px`,bg=i=>(o.m||[]).includes(i)?';background:#FFE3A6':(o.x||[]).includes(i)?';background:#FFD0C2':'';
const ms=o.v==2?M2:o.v?MK:['','','','',''];const C=o.c;
return `<table style="width:${o.w||880}px;font-size:${o.s||50}px"><tr><th style="${st};width:80px"></th><th style="${st}">A 商品番号</th><th style="${st};text-align:right">B 数量</th>${C?`<th style="${st};text-align:${C.l?'left':'right'}">${C.t}</th>`:''}</tr>${CD.map((c,i)=>`<tr><th style="${st};text-align:center">${i+2}</th><td style="${st}${bg(i)}">${c}${ms[i]}</td><td style="${st};text-align:right${bg(i)}">${QT[i]}</td>${C?`<td style="${st};text-align:${C.l?'left':'right'};background:${(C.x||[]).includes(i)?'#FFD0C2':(C.m||[]).includes(i)?'#FFE3A6':'#fff'}">${C.v[i]}</td>`:''}</tr>`).join('')}</table>`};
const LN=[5,6,6,5,6],FX=['A-101','A-101','A-101','A-101','A-101'];
const o1={w:940,h:96,s:50};
const tb=(o,a,z,f='none')=>E(at('',60,360),CT({...o1,...o}),a,z,f,'pan');
const big=(x,a,z,fs=96,f='pop',t=1040)=>E(at(`font-size:${fs}px`,-10,t),x,a,z,f,'c b');
const ln=(o={})=>({t:'文字数',v:LN,...o}),q=k=>({t:'直した番号',v:FX,l:1,...k});
const fm=(h,t,a,z,fs=66)=>E(at(`font-size:${fs}px;padding:36px 0;text-align:center;line-height:1.6`,60,t,940),h,a,z,'up','fm');
const st=(n,f,x,t,a,z)=>E(at('font-size:92px',80,t),`<span class=o>${n}</span>　<span class=y>${f}</span>`,a,z,'up','b')+E(at('font-size:58px',240,t+125),x,a,z,'up','b');
const s0=()=>tb({},'0.0','0.1')+big('A-101 は <span class=y>5件</span>','0.0','0.1',110,'none')+tb({m:[0]},'0.1','0.2')+big('数えると <span class=o style="font-size:170px">1件</span>','0.1','0.2',96,'pop',1000)+tb({x:[1,2,3,4]},'0.2','0.3')+big('この <span class=o>4件</span> は、なぜ？','0.2','0.3',96)
+tb({},'0.3','0.4')+fm('=<span class=y>LEN</span>(A2)',1000,'0.3','0.4',90)+tb({c:ln({x:[1,2,4]})},'0.4','0.5')+big('<span class=o>6文字</span> が 3つ','0.4','0.5',110)
+tb({c:ln({x:[1,2,4]}),x:[1,2,4]},'0.5','0.6')+big('A-101<span style="display:inline-block;width:80px;height:110px;border:8px dashed #FF9A45;border-radius:14px;vertical-align:-.2em;margin:0 30px 0 12px"></span><span class=o style="font-size:80px">空白</span>','0.5','0.6',110)
+tb({c:ln({m:[3]}),m:[3]},'0.6','0.7')+big('<span class=o>Ａ</span>-101　<span style="font-size:70px">と</span>　<span class=y>A</span>-101','0.6','0.7',94)
+st('1','ASC','全角の英数字 → 半角',370,'0.7','0.10')+st('2','SUBSTITUTE','全角の空白 → 半角',620,'0.8','0.10')+st('3','TRIM','前後の空白を消す',870,'0.9','0.10')
+fm('=<span class=y>TRIM</span>(<span style="color:#7FD6A8">SUBSTITUTE</span>(<br><span class=o>ASC</span>(A2),"　"," "))',400,'0.10','0.11',64)+E(at('',340,760,400,320),bolt(210),'0.10','0.11','none','k nh','0.10+.08')
+tb({c:q({m:[0,1,2,3]})},'0.11','0.12')+big('1件 → <span class=y style="font-size:170px">4件</span>','0.11','0.12',100,'pop',1000)+tb({c:q({m:[0,1,2,3],x:[4]})},'0.12','0.13')+big('あと <span class=o>1件</span> は？','0.12','0.13',110)
+tb({c:{t:'直した後',v:['5文字','5文字','5文字','5文字','6文字'],x:[4]}},'0.13','0.14')+big('TRIM しても <span class=o>6文字</span>','0.13','0.14',96)
+E(at('',330,400,420,420),'<img src=pochi.svg width=420 height=420>','0.14','','pop')+E(at('font-size:100px',-10,850),'<span class=y>答えは本編</span>へ','0.14+.1','','up','c b')+E(at('font-size:44px',-10,995),'カタカナの商品名と、3,600行でも試しました','0.14+.3','','up','c g')+E(at('font-size:30px;line-height:1.6',-10,1085),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.14+.3','','up','c g');
const TITLE='同じ番号なのに <span class=y>数が合わない</span>';
