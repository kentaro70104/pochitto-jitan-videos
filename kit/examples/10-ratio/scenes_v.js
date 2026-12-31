// 店の表。r=[来店,購入,率]の2行。o.t 合計行[来店,購入,率], o.m/o.x 色を付けるマス 'r行c列'（行2は合計）, o.w 幅 o.h 高さ o.s 文字
const CT=(r,o={})=>{const st=`height:${o.h||120}px;padding:0 24px`,k=(i,j)=>{const q=i+''+j;return (o.m||[]).includes(q)?';background:#FFE3A6':(o.x||[]).includes(q)?';background:#FFD0C2':''};
const row=(n,q,i,T)=>`<tr><${T} style="${st}">${n}</${T}>${q.map((c,j)=>`<${T} style="${st};text-align:right${k(i,j)}">${c}</${T}>`).join('')}</tr>`;
return `<table style="width:${o.w||880}px;font-size:${o.s||52}px"><tr>${['店','来店','購入','購入率'].map((c,j)=>`<th style="${st}${j?';text-align:right':''}">${c}</th>`).join('')}</tr>${row('新宿',r[0],0,'td')}${row('梅田',r[1],1,'td')}${o.t?row(o.l||'全体',o.t,2,'th'):''}</table>`};
const KA=[['100','50','50%'],['900','90','10%']],KE=[['500','250','50%'],['500','50','10%']],SG=[['900','450','50%'],['100','10','10%']],KG=[['100','55','55%'],['900','108','12%']];
const o1={w:940,h:84,s:50};
const big=(x,a,z,fs=88,f='pop',t=1112)=>E(at(`font-size:${fs}px`,-10,t),x,a,z,f,'c b');
const two=(p,q,a,z,f='none')=>[['先月',SG,p,350],['今月',KG,q,720]].map(k=>E(at('font-size:46px',66,k[3]),k[0],a,z,'none','b y')+E(at('',60,k[3]+66),CT(k[1],{...o1,h:70,s:46,...k[2]}),a,z,f,'pan')).join('');
const ta=['1,000','460','46%'],tk=['1,000','163','16.3%'];
const s0=()=>two({m:['02','12']},{m:['02','12']},'0.0','0.1')+big('2店とも <span class=y>アップ</span>','0.0','0.1',110,'none')
+two({m:['02']},{m:['02']},'0.1','0.2')+big('新宿 50% → <span class=y>55%</span>','0.1','0.2',92)+two({m:['12']},{m:['12']},'0.2','0.3')+big('梅田 10% → <span class=y>12%</span>','0.2','0.3',92)
+two({t:ta,x:['22']},{t:tk,x:['22']},'0.3','0.4')+big('全体 46% → <span class=o>16.3%</span>','0.3','0.4',88)
+E(at('font-size:80px',-10,440),'犯人は','0.4','0.5','up','c b')+E(at('font-size:190px',-10,580),'<span class=o>人数</span>','0.4+.4','0.5','pop','c b')
+two({m:['00'],t:ta},{t:tk},'0.5','0.6')+big('先月 <span class=y>新宿に900人</span>','0.5','0.6',88)+two({t:ta},{m:['10'],t:tk},'0.6','0.7')+big('今月 <span class=o>梅田に900人</span>','0.6','0.7',88)
+two({m:['02'],t:ta},{x:['12'],t:tk},'0.7','0.8')+big('率の <span class=o>低い店</span> に集中','0.7','0.8',88)
+E(at('font-size:66px;padding:36px 0;text-align:center',60,370,940),'=AVERAGE(<span class=o>D2:D3</span>)','0.8','0.10','up','fm')+E(at('font-size:58px;line-height:1.5;text-align:center',-10,570,1080),'今月の <span class=y>55%</span> と <span class=y>12%</span> の平均','0.8+.2','0.10','up','b')+E(at('font-size:190px',-10,700),'<span class=o>33.5%</span>','0.8+.5','0.10','pop','c b')+big('100人も900人も <span class=o>同じ重さ</span>','0.9','0.10',74,'pop',1010)
+E(at('font-size:66px;padding:36px 0;text-align:center;line-height:1.5',60,370,940),'=SUM(<span class=y>C2:C3</span>)<br>/SUM(<span class=y>B2:B3</span>)','0.10','0.13','up','fm')+E(at('font-size:80px',-10,700),'購入の合計 ÷ 来店の合計','0.10+.4','0.11','up','c b')+E(at('',340,740,400,320),bolt(210),'0.11','0.12','none','k nh','0.11+.08')+E(at('font-size:84px',-10,700),'163 ÷ 1,000','0.12','0.13','up','c b')+E(at('font-size:210px',-10,820),'<span class=y>16.3%</span>','0.12+.5','0.13','pop','c b')
+E(at('',60,370),CT(KG,{...o1,h:130,s:58,t:tk,m:['22']}),'0.13','0.14','up','pan')+big('割合は <span class=y>平均しない</span>','0.13+.3','0.14',96,'pop',1010)
+E(at('',330,400,420,420),'<img src=pochi.svg width=420 height=420>','0.14','','pop')+E(at('font-size:100px',-10,850),'<span class=y>実験は本編</span>へ','0.14+.1','','up','c b')+E(at('font-size:44px',-10,995),'人数をそろえた表と、3,600行で試しました','0.14+.3','','up','c g')+E(at('font-size:30px;line-height:1.6',-10,1085),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.14+.3','','up','c g');
const TITLE='<span style="font-size:64px">2店とも上がって <span class=o>全体は下がる</span></span>';
