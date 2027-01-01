// 6件の返事の時間。v: 値, o.s 並べ替え済み, o.m/o.x 行の色
const V=[['A社','8'],['B社','5'],['C社','82'],['D社','10'],['E社','6'],['F社','9']];
const TT=(o={})=>{const st='height:92px;padding:0 40px',r=V.map(q=>[...q]);if(o.big)r[2][1]=o.big;if(o.s)r.sort((a,b)=>a[1]-b[1]);
return `<table style="width:940px;font-size:54px"><tr><th style="${st}">相手</th><th style="${st};text-align:right">返事までの時間</th></tr>${r.map((q,i)=>`<tr><td style="${st}">${q[0]}</td><td class="${(o.m||[]).includes(i)?'m':(o.x||[]).includes(i)?'x':''}" style="${st};text-align:right">${q[1]} 分</td></tr>`).join('')}</table>`};
const tb=(o,a,z,f='none')=>E(at('',60,360),TT(o),a,z,f,'pan');
const big=(x,a,z,fs=96,f='pop',t=1060)=>E(at(`font-size:${fs}px`,-10,t),x,a,z,f,'c b');
const fm=(h,t,a,z,fs=72)=>E(at(`font-size:${fs}px;padding:36px 0;text-align:center`,60,t,940),h,a,z,'up','fm');
const two=(p,q,a,z,t=400)=>[['平均',p,'#FF9A45',60],['真ん中',q,'#FFC247',540]].map(k=>E(at(`padding:40px 0;text-align:center;border-radius:28px;background:#1E4866`,k[3],t,460,470),`<div class=b style="font-size:68px">${k[0]}</div><div class=b style="font-size:150px;margin-top:40px;color:${k[2]}">${k[1]}<span style="font-size:60px">分</span></div>`,a,z,'none')).join('');
const s0=()=>tb({},'0.0','0.1')+big('平均 <span class=y style="font-size:150px">20分</span>','0.0','0.1',96,'none',1020)+tb({},'0.1','0.2')+big('20分の返事は <span class=o>0件</span>','0.1','0.2')+tb({m:[0,1,3,4,5]},'0.2','0.3')+big('<span class=y>10分以下</span> が 5件','0.2','0.3')
+tb({x:[2]},'0.3','0.5')+big('犯人は <span class=o>82分</span>','0.3','0.4',110)+big('120分 ÷ 6件 ＝ <span class=o>20分</span>','0.4','0.5',88)
+E(at('font-size:210px',-10,560),'<span class=y>真ん中</span>','0.5','0.6','pop','c b')
+E(at('font-size:190px',-10,400),'<span class=y>MEDIAN</span>','0.6','0.8','pop','c b')+fm('=MEDIAN(B2:B7)',650,'0.6+.4','0.8',88)+E(at('',340,890,400,270),bolt(200),'0.7','0.8','none','k nh','0.7+.08')
+two('20','8.5','0.8','0.9')+big('5件は <span class=y>5～10分</span>','0.8+.5','0.9',96,'pop',960)
+tb({s:1,m:[2,3]},'0.9','0.10')+big('<span class=y>8</span> と <span class=y>9</span> の真ん中 ＝ <span class=y>8.5</span>','0.9','0.10',82)
+E(at('font-size:220px',-10,540),'<span class=y>実験</span>','0.10','0.11','pop','c b')
+tb({big:'142',x:[2]},'0.11','0.12')+big('82分 → <span class=o>142分</span>','0.11','0.12',110)
+two('30','?','0.12','0.13')+big('平均　20分 → <span class=o>30分</span>','0.12','0.13',92,'pop',960)+two('30','8.5','0.13','0.14')+big('真ん中は <span class=y>動かない</span>','0.13','0.14',110,'pop',960)
+tb({x:[2]},'0.14','0.15')+big('真ん中だけでは <span class=o>見えない</span>','0.14','0.15',82)
+two('20','8.5','0.15','',360)+E(at('font-size:62px;line-height:1.5',-10,870),'離れていたら、<br><span class=y>飛び抜けた値</span>を探す','0.15+.4','','up','c b')+E(at('font-size:30px;line-height:1.6',-10,1090),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.15+.3','','up','c g');
const TITLE='平均だけ見ると <span class=y>危ない</span>';
