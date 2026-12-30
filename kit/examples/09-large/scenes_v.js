const NM=['田中','山田','佐藤','鈴木','高橋','伊藤'],A=[62,85,91,78,96,70],B=[85,85,91,78,96,70];
// 点の表。o.m 黄色の行, o.x 赤い行
const TT=(v,o={})=>{const st='height:92px;padding:0 40px';return `<table style="width:940px;font-size:54px"><tr><th style="${st}">名前</th><th style="${st};text-align:right">点</th></tr>${NM.map((n,i)=>{const k=(o.m||[]).includes(i)?'m':(o.x||[]).includes(i)?'x':'';return `<tr><td class="${k}" style="${st}">${n}</td><td class="${k}" style="${st};text-align:right">${v[i]}</td></tr>`}).join('')}</table>`};
const tb=(v,o,a,z,f='none')=>E(at('',60,350),TT(v,o),a,z,f,'pan');
const big=(x,a,z,fs=88,f='pop',t=1070)=>E(at(`font-size:${fs}px`,-10,t),x,a,z,f,'c b');
const fm=(h,t,a,z,fs=54,f='up')=>E(at(`font-size:${fs}px;padding:34px 0;text-align:center;line-height:1.5`,60,t,940),h,a,z,f,'fm');
const two=(a1,b1,a2,b2,a,z)=>[[a1,b1,360],[a2,b2,740]].map(q=>E(at('padding:36px;text-align:center',90,q[2],860,340),`<div class=b style="font-size:58px">${q[0]}</div><div class=b style="font-size:150px">${q[1]}</div>`,a,z,'up','pan')).join('');
const LG='=SUM(LARGE(B2:B7,<br><span class=y>{1,2,3}</span>))',S='=SUMIF(B2:B7,<br><span class=o>"&gt;="&amp;LARGE(B2:B7,3)</span>)';
const s0=()=>tb(B,{x:[0,1,2,4]},'0.0','0.2')+big('上位3人のはずが<span class=o>4人分</span>','0.0','0.1',80,'none')+big('<span class=o>85点</span>が 2人','0.1','0.2',100)
+tb(A,{},'0.2','0.3')+big('同じ点は、<span class=y>なし</span>','0.2','0.3')
+E(at('font-size:210px',-10,340),'<span class=y>LARGE</span>','0.3','0.4','pop','c b')+E(at('font-size:74px;line-height:1.7',150,680),'LARGE( 点 , <span class=y>1</span> )　96<br>LARGE( 点 , <span class=y>2</span> )　91<br>LARGE( 点 , <span class=y>3</span> )　85','0.3+.5','0.4','up','b')
+fm(LG,440,'0.4','0.5',76)+E(at('font-size:72px;line-height:1.6;text-align:center',-10,800,1080),'1番目・2番目・3番目を<br><span class=y>まとめて足す</span>','0.4+.6','0.5','up','b')
+tb(A,{},'0.5','0.5+.2')+E(at('',340,480,400,340),bolt(220),'0.5','0.6','none','k nh','0.5+.08')+tb(A,{m:[1,2,4]},'0.5+.2','0.7')+big('96＋91＋85＝<span class=y>272</span>','0.6','0.7',88)
+fm(S,400,'0.7','0.8',60)+E(at('font-size:62px',-10,680),'3位の点<span class=o>以上</span>を、全部足す','0.7+.3','0.8','up','c b')+E(at('font-size:190px',-10,820),'<span class=y>272</span>','0.7+.8','0.8','pop','c b')
+E(at('font-size:220px',-10,540),'<span class=y>実験</span>','0.8','0.9','pop','c b')
+tb(A,{},'0.9','0.9+.6')+tb(B,{m:[0]},'0.9+.6','0.10')+big('田中 62点 → <span class=y>85点</span>','0.9','0.10',88)
+two('LARGE を足す','272','3位の点以上','？','0.10','0.11')+two('LARGE を足す','272','3位の点以上',`<span style="color:#D9480F">357</span>`,'0.11','0.12')
+tb(B,{x:[0,1],m:[2,4]},'0.12','0.13')+big('96＋91＋85＋<span class=o>85</span>','0.12','0.13',88)
+fm(LG,440,'0.13','0.14',76)+E(at('font-size:110px',-10,800),'<span class=y>ぴったり3つ</span>','0.13+.4','0.14','pop','c b')
+fm(S,440,'0.14','0.15',60)+E(at('font-size:100px',-10,800),'<span class=o>同じ点も全員</span>','0.14+.4','0.15','pop','c b')
+E(at('',370,350,320,320),'<img src=pochi.svg width=320 height=320>','0.15','','pop')+E(at('font-size:66px;line-height:1.7',90,700),'3つだけ　　<span class=y>LARGE</span><br>同点も全員　<span class=o>3位の点以上</span>','0.15+.1','','up','b')+E(at('font-size:30px;line-height:1.6',-10,1040),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.15+.3','','up','c g');
const TITLE='上位3つの合計 <span class=y>落とし穴</span>';
