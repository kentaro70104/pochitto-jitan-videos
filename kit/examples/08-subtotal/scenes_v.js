const D=[['仙台','抹茶ラテ','1,040'],['横浜','抹茶ラテ','2,600'],['仙台','サンドイッチ','640'],['横浜','チーズケーキ','1,120'],['仙台','コーヒー','420'],['横浜','サンドイッチ','1,280']];
const SE=[0,2,4],YO=[1,3,5],AL=[0,1,2,3,4,5],RED='#D9480F';
// 売上表。o.r 見える行, o.m 黄色の行, o.x 赤い行, o.t 合計, o.tc 合計の色, o.l 合計の名前, o.f 絞り込みの店, o.w 幅 o.h 行の高さ o.s 文字
const UT=(o={})=>{const st=`height:${o.h||84}px;padding:0 22px`,n=`${st};background:#E3ECF1;color:#5B7486;text-align:center;width:${o.nw||76}px`;
return `<table style="width:${o.w||860}px;font-size:${o.s||44}px"><tr><th style="${n}">1</th><th class="${o.f?'m':''}" style="${st}">店${o.f?' ▼':''}</th><th style="${st}">商品</th><th style="${st};text-align:right">売上</th></tr>${(o.r||AL).map(i=>`<tr><td style="${n}">${i+2}</td>${D[i].map((c,j)=>`<td class="${(o.m||[]).includes(i)?'m':(o.x||[]).includes(i)?'x':''}" style="${st};text-align:${j==2?'right':'left'}">${c}</td>`).join('')}</tr>`).join('')}${o.t!=null?`<tr><th colspan=3 style="${st}">${o.l||'合計（SUM）'}</th><th class="${o.tc||''}" style="${st};text-align:right${o.tc=='x'?';background:#FFD0C2':''}">${o.t}</th></tr>`:''}</table>`};
const o1={w:940,h:90,s:47,nw:70};
const tb=(o,a,z,f='none')=>E(at('',60,360),UT({...o1,...o}),a,z,f,'pan');
const big=(x,a,z,fs=88,f='pop',t=1100)=>E(at(`font-size:${fs}px`,-10,t),x,a,z,f,'c b');
const mid=(x,a,z,fs=100,t=880,f='pop')=>big(x,a,z,fs,f,t);
const SB='SUBTOTAL 9';
const s0=()=>tb({r:SE,f:1,t:'7,100',tc:'x'},'0.0','0.3')+mid('<span class=y>仙台だけ</span>に絞った','0.0','0.1',88,890,'none')+mid('合計 <span class=o>7,100円</span>？','0.1','0.2',104)+mid('見える行は <span class=y>2,100円</span>','0.2','0.3',88)+E(at('font-size:60px',-10,1030),'1,040 ＋ 640 ＋ 420','0.2+.4','0.3','up','c b')
+E(at('font-size:80px',-10,440),'犯人は','0.3','0.4','up','c b')+E(at('font-size:280px',-10,560),'<span class=o>SUM</span>','0.3+.3','0.4','pop','c b')
+tb({x:YO,t:'7,100',tc:'x'},'0.4','0.5')+big('<span class=o>隠れた行</span>まで足す','0.4','0.5',88)
+E(at('font-size:180px',-10,440),'<span class=y>SUBTOTAL</span>','0.5','0.7','pop','c b')+E(at('font-size:74px;padding:40px 0;text-align:center',60,740,940),'=SUBTOTAL(<span class=y>9</span>, C2:C7)','0.5+.4','0.7','up','fm')+E(at('font-size:84px',-10,980),'<span class=y>9</span> ＝ 合計','0.6','0.7','up','c b')
+tb({r:SE,f:1,t:'7,100',tc:'x'},'0.7','0.7+.2')+tb({r:SE,f:1,t:'2,100',tc:'m',l:SB},'0.7+.2','0.9')+E(at('',340,870,400,300),bolt(200),'0.7','0.8','none','k nh','0.7+.08')+mid('<span class=y>2,100円</span>','0.8','0.9',150)
+tb({r:YO,f:1,t:'5,000',tc:'m',l:SB},'0.9','0.10')+mid('横浜も <span class=y>5,000円</span>','0.9','0.10',100)
+tb({x:[2]},'0.10','0.10+.8')+tb({r:[0,1,3,4,5]},'0.10+.8','0.11')+big('<span class=o>手で</span>1行隠すと？','0.10','0.11',92)
+tb({r:[0,1,3,4,5],t:'7,100',tc:'x',l:SB},'0.11','0.12')+big('9 は <span class=o>7,100</span> のまま','0.11','0.12',88)+tb({r:[0,1,3,4,5],t:'6,460',tc:'m',l:'SUBTOTAL 109'},'0.12','0.13')+big('<span class=y>109</span> なら 6,460','0.12','0.13',96)
+E(at('',330,400,420,420),'<img src=pochi.svg width=420 height=420>','0.13','','pop')+E(at('font-size:100px',-10,850),'<span class=y>実験は本編</span>へ','0.13+.1','','up','c b')+E(at('font-size:44px',-10,995),'3,600行・12店舗の小計で試しました','0.13+.3','','up','c g')+E(at('font-size:30px;line-height:1.6',-10,1085),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.13+.3','','up','c g');
const TITLE='絞ったのに <span class=y>合計が同じ</span>';
