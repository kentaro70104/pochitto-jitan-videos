const D=[['仙台','抹茶ラテ','1,040'],['横浜','抹茶ラテ','2,600'],['仙台','サンドイッチ','640'],['横浜','チーズケーキ','1,120'],['仙台','コーヒー','420'],['横浜','サンドイッチ','1,280']];
const SE=[0,2,4],YO=[1,3,5],AL=[0,1,2,3,4,5],RED='#D9480F';
// 売上表。o.r 見える行, o.m 黄色の行, o.x 赤い行, o.t 合計, o.tc 合計の色, o.l 合計の名前, o.f 絞り込みの店, o.w 幅 o.h 行の高さ o.s 文字
const UT=(o={})=>{const st=`height:${o.h||84}px;padding:0 22px`,n=`${st};background:#E3ECF1;color:#5B7486;text-align:center;width:${o.nw||76}px`;
return `<table style="width:${o.w||860}px;font-size:${o.s||44}px"><tr><th style="${n}">1</th><th class="${o.f?'m':''}" style="${st}">店${o.f?' ▼':''}</th><th style="${st}">商品</th><th style="${st};text-align:right">売上</th></tr>${(o.r||AL).map(i=>`<tr><td style="${n}">${i+2}</td>${D[i].map((c,j)=>`<td class="${(o.m||[]).includes(i)?'m':(o.x||[]).includes(i)?'x':''}" style="${st};text-align:${j==2?'right':'left'}">${c}</td>`).join('')}</tr>`).join('')}${o.t!=null?`<tr><th colspan=3 style="${st}">${o.l||'合計（SUM）'}</th><th class="${o.tc||''}" style="${st};text-align:right${o.tc=='x'?';background:#FFD0C2':''}">${o.t}</th></tr>`:''}</table>`};
const tb=(o,a,z,f='none')=>E(at('',90,110),UT(o),a,z,f,'pan');
const R=(x,t,a,z,fs=64,f='up')=>E(at(`font-size:${fs}px;line-height:1.35`,1040,t),x,a,z,f,'b');
const nt=(x,t,a,z,l=1040)=>E(at('',l,t),x,a,z,'pop','nt');
const fm=(h,l,t,a,z,fs=76,f='up')=>E(at(`font-size:${fs}px;padding:26px 40px`,l,t),h,a,z,f,'fm');
const ex=(n,x,a,z)=>E(at('font-size:64px',90,78),`<span class=o>実験${n}</span>　${x}`,a,z,'up','b');
const SB='合計（SUBTOTAL 9）';
const s0=()=>tb({r:SE,f:1,t:'7,100',tc:'x'},'0.0','0.3','up')+R('仙台だけに絞った',130,'0.0','0.2',72)+R('<span class=o style="font-size:190px">7,100</span><span style="font-size:70px"> 円？</span>',250,'0.0+.6','0.2',70,'pop')
+R('1,040＋640＋420',540,'0.1','0.2',64)+R('＝ <span class=y style="font-size:130px">2,100</span>',630,'0.1+.6','0.2',80,'pop')
+R('隠れた 3行',130,'0.2','0.3',72)+R('2,600＋1,120＋1,280',250,'0.2+.3','0.3',64)+R('＝ <span class=o style="font-size:130px">5,000</span>',350,'0.2+.6','0.3',80,'pop')+nt('これも足されている',580,'0.2+1','0.3')
+E(at('font-size:80px',0,200),'原因は','0.3','','up','c b')+E(at('font-size:260px',0,330),'<span class=o>SUM</span>','0.3+.4','','pop','c b');
const s1=()=>tb({},'1.0','1.1','up')+R('売上表　<span class=y>6行</span>',200,'1.0+.4','1.1',90)
+tb({m:SE},'1.1','1.1+1')+tb({m:YO},'1.1+1','1.2')+R('仙台　<span class=y>2,100円</span>',200,'1.1','1.2',84)+R('横浜　<span class=y>5,000円</span>',340,'1.1+1','1.2',84)
+tb({t:'7,100',tc:'m'},'1.2','1.3')+fm('=SUM(C2:C7)',1040,200,'1.2','1.3',84)+R('<span class=y style="font-size:150px">7,100</span> 円',400,'1.2+.6','1.3',80,'pop')
+tb({r:SE,f:1,t:'7,100'},'1.3','1.4','up')+R('左の番号を見ると',180,'1.3','1.4',64)+R('1 → 2 → <span class=o>4</span> → <span class=o>6</span>',290,'1.3+.4','1.4',90)+R('3、5、7 は<span class=o>隠れただけ</span>',470,'1.3+1','1.4',66)
+tb({r:SE,f:1,t:'7,100',tc:'x'},'1.4','1.5')+R('見える行　2,100',200,'1.4','1.5',76)+R('隠れた行　<span class=o>5,000</span>',320,'1.4+.4','1.5',76)+R('SUM　<span class=o style="font-size:140px">7,100</span>',470,'1.4+.8','1.5',76,'pop')
+E(at('font-size:150px;padding:40px 70px',330,230),'=SUM(<span class=y>C2:C7</span>)','1.5','','up','fm')+E(at('font-size:72px',0,560),'2行目から7行目まで、<span class=y>全部</span>','1.5+.5','','up','c b');
const Q=(k)=>`=SUBTOTAL(<span class=y style="opacity:${k!=2?1:.25}">9</span>, <span style="color:#7FD6A8;opacity:${k!=1?1:.25}">C2:C7</span>)`;
const s2=()=>E(at('font-size:220px',0,280),'<span class=y>SUBTOTAL</span>','2.0','2.1','pop','c b')
+E(at('font-size:110px;padding:34px 60px',250,130),Q(1),'2.1','2.2','up','fm')+E(at('font-size:110px;padding:34px 60px',250,130),Q(3),'2.2','2.3','none','fm')
+E(at('font-size:74px',330,420),'<span class=y>9</span>　　　　合計する','2.1+.4','2.3','up','b')+E(at('font-size:74px',330,560),'<span style="color:#7FD6A8">C2:C7</span>　足したい範囲','2.2+.3','2.3','up','b')
+tb({r:SE,f:1,t:'7,100',tc:'x'},'2.3','2.3+.2')+tb({r:SE,f:1,t:'2,100',tc:'m',l:SB},'2.3+.2','2.5')+E(at('',1200,250,360,340),bolt(210),'2.3','2.4','none','k nh','2.3+.08')
+R('仙台だけの合計',200,'2.4','2.5',72)+R('<span class=y style="font-size:190px">2,100</span> 円',320,'2.4+.3','2.5',80,'pop')
+tb({r:YO,f:1,t:'5,000',tc:'m',l:SB},'2.5','2.7')+R('横浜だけの合計',200,'2.5','2.6',72)+R('<span class=y style="font-size:190px">5,000</span> 円',320,'2.5+.3','2.6',80,'pop')
+R('<span class=y>見えている行</span><br>だけを足す',240,'2.6','2.7',100)
+tb({r:SE,f:1,t:'2,100',l:SB},'2.7','')+R('番号を変えると',110,'2.7','',60)+[['9','合計','2,100','2.7'],['1','平均','700','2.7+.4'],['2','数字の個数','3','2.8'],['4','最大','1,040','2.8+1.2']].map((q,i)=>E(at('font-size:66px',1040,230+i*125),`<span class=y>${q[0]}</span>　${q[1]}`,q[3],'','up','b')+E(at('font-size:78px;text-align:right',1500,222+i*125,320),q[2],q[3],'','up','b')).join('');
const HD=[0,1,3,4,5];
const s3=()=>E(at('font-size:200px',0,300),'<span class=y>実験</span>','3.0','3.1','pop','c b')
+ex(1,'手で行を隠す','3.1','')+[[{},'3.1','3.2'],[{x:[2]},'3.2','3.2+.9'],[{r:HD},'3.2+.9','3.3'],[{r:HD,t:'7,100',tc:'x',l:'SUBTOTAL 9'},'3.3','3.4'],[{r:HD,t:'6,460',tc:'m',l:'SUBTOTAL 109'},'3.4','3.6']].map(q=>E(at('',90,190),UT({...q[0],h:80}),q[1],q[2],'none','pan')).join('')
+R('フィルターは<br>使わない',240,'3.1+.4','3.2',84)+R('4行目を隠す',240,'3.2','3.3',84)+R('640円の行',370,'3.2+.5','3.3',66)
+R('9　　 <span class=o style="font-size:130px">7,100</span>',210,'3.3','3.6',84,'pop')+nt('隠した行も入る',400,'3.3+1','3.4')+R('109　<span class=y style="font-size:130px">6,460</span>',430,'3.4','3.6',84,'pop')+nt('差は、隠した行の 640円',660,'3.5','3.6')
+E(at('',90,220),`<table style="width:1740px;font-size:60px"><tr>${['番号','絞って消えた行','手で隠した行'].map(c=>`<th style="height:130px;padding:0 40px">${c}</th>`).join('')}</tr><tr><td style="height:170px;padding:0 40px">9</td><td class=m style="padding:0 40px">足さない</td><td class=x style="padding:0 40px">足す</td></tr><tr><td style="height:170px;padding:0 40px">109</td><td class=m style="padding:0 40px">足さない</td><td class=m style="padding:0 40px">足さない</td></tr></table>`,'3.6','','up','pan');
// 小計入りの図
const G=(a,b,c,bc)=>{const st='height:92px;padding:0 26px';const r=(x,y,k='')=>`<tr><td class="${k}" style="${st}">${x}</td><td class="${k}" style="${st};text-align:right">${y}</td></tr>`;return `<table style="width:880px;font-size:46px"><tr><th style="${st}">店</th><th style="${st};text-align:right">売上</th></tr>${r('札幌の売上','…')}${r('札幌 小計'+a,'…',c)}${r('仙台の売上','…')}${r('仙台 小計'+a,'…',c)}${r('（12店舗つづく）','…')}<tr><th style="${st}">一番下の合計</th><th class="${bc}" style="${st};text-align:right${bc=='x'?';background:#FFD0C2':''}">${b}</th></tr></table>`};
const g=(a,b,c,bc,p,z,f='none')=>E(at('',90,190),G(a,b,c,bc),p,z,f,'pan');
const s4=()=>ex(2,'小計のある表','4.0','4.10')+E(at('font-size:220px',0,280),'<span class=y>3,600</span><span style="font-size:90px"> 行 ／ 12店舗</span>','4.0+.5','4.1','pop','c b')
+g('','　','m','','4.1','4.2','up')+R('店ごとに<br><span class=y>小計の行</span>',260,'4.1+.4','4.2',90)
+g('','？','','m','4.2','4.3')+R('小計も合計も<br><span class=o>SUM</span>',260,'4.2','4.3',90)
+g('','24,285,040','','x','4.3','4.5')+R('24,285,040',200,'4.3','4.5',110,'pop')+R('正しい合計は',390,'4.4','4.5',60)+R('<span class=y>12,142,520</span>',470,'4.4+.2','4.5',110)+E(at('font-size:62px',1040,660),'ちょうど 2倍','4.4+.8','4.5','pop','nt')
+g('','24,285,040','x','x','4.5','4.6')+R('売上 <span style="font-size:70px">＋</span> <span class=o>小計</span>',240,'4.5','4.6',90)+R('同じお金を<br><span class=o>2回</span>足した',420,'4.5+.6','4.6',84)
+g('','？','m','m','4.6','4.7')+R('小計　<span class=y>SUBTOTAL</span><br>合計　<span class=y>SUBTOTAL</span>',260,'4.6','4.7',80)
+g('','12,142,520','','m','4.7','4.8')+R('<span class=y>12,142,520</span>',260,'4.7','4.8',120,'pop')+nt('ぴったり',480,'4.7+1','4.8')
+g('（飛ばす）','12,142,520','m','m','4.8','4.9')+R('SUBTOTAL は<br>中の <span class=y>SUBTOTAL</span> を<br>数えない',240,'4.8','4.9',84)
+g('','24,285,040','x','x','4.9','4.10')+R('小計　<span class=o>SUM</span><br>合計　SUBTOTAL',230,'4.9','4.10',80)+R('また <span class=o>2倍</span>',510,'4.9+1','4.10',120,'pop')
+E(at('font-size:130px;line-height:1.5;text-align:center',0,230,1920),'小計も合計も<br><span class=y>SUBTOTAL</span>','4.10','','pop','b');
const s5=()=>[['9','絞って足す'],['109','手で隠した行も外す'],['両方','小計と合計']].map((x,i)=>key(`<span><span style="font-size:44px;color:#C4500A">${x[1]}</span><br>${x[0]}</span>`,190+i*545,270,450,330,120,'5.'+i,'5.3')).join('')
+E(at('',240,215,420,420),'<img src=pochi.svg width=420 height=420>','5.3','','pop')+E(at('font-size:124px',740,250),'ポチッと時短ラボ','5.3+.1','','up','b')+E(at('font-size:52px',746,440),'面倒な作業を、ポチッと短く','5.3+.4','','up','g')+E(at('font-size:36px;line-height:1.6',746,560),'音声　VOICEVOX:春日部つむぎ<br>計算結果は互換ソフト LibreOffice で確認','5.3+.4','','up','g');
const SCENES=[s0,s1,s2,s3,s4,s5],TAG_OFF='5.3';
