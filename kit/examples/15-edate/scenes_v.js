// 回・日付の表。v 日付の配列, x 赤い行, m 黄の行
const DT=(v,o={})=>{const st='height:112px;padding:0 44px';return `<table style="width:960px;font-size:62px"><tr><th style="${st};width:330px">${o.a||'何か月後'}</th><th style="${st};text-align:right">日付</th></tr>${v.map((d,i)=>{const b=(o.x||[]).includes(i)?'#FFD0C2':(o.m||[]).includes(i)?'#FFE3A6':'#fff';return `<tr><td style="${st}">${i?i+'か月後':'始まり'}</td><td style="${st};text-align:right;background:${b}">${d}</td></tr>`}).join('')}</table>`};
const W1=['2027/1/31','2027/2/28','2027/3/28','2027/4/28','2027/5/28'],W2=['2027/1/31','2027/2/28','2027/3/31','2027/4/30','2027/5/31'];
const cut=(v,n)=>v.map((d,i)=>i<=n?d:i==n+1?'？':'　');
const tb=(v,o,a,z,f='none')=>E(at('',60,370),DT(v,o),a,z,f,'pan');
const big=(x,a,z,fs=96,f='pop',t=1085)=>E(at(`font-size:${fs}px;line-height:1.25`,-10,t),x,a,z,f,'c b');
const fm=(h,t,a,z,fs=66,f='up')=>E(at(`font-size:${fs}px;padding:34px 0;text-align:center;line-height:1.5`,60,t,940),h,a,z,f,'fm');
const F='=EDATE(<span class=o>前の答え</span>, 1)',G='=EDATE(<span class=y>最初の日</span>, 何か月目)';
const CL=[[0,31],[1,28],[2,31],[3,30],[4,31],[5,30],[6,31],[7,31],[8,30],[9,31],[10,30],[11,31]];
const BAD=(m,d)=>m!=1&&(d>=30||(m==0&&d==29));
// 365日のマス（1行が1か月）
const yr=(on,a,z)=>E(at('',60,370,960),CL.map(([m,n])=>`<div style="display:flex;gap:4px;margin-bottom:6px;align-items:center"><div class=b style="width:90px;font-size:34px">${m+1}月</div>${[...Array(n)].map((_,d)=>`<div style="width:23px;height:46px;border-radius:5px;background:${on&&BAD(m,d+1)?'#FF7A1A':'#C9D6DF'}"></div>`).join('')}</div>`).join(''),a,z,'none');
const s0=()=>tb(cut(W1,0),{},'0.0','0.1')+big('1か月後は？','0.0+.4','0.1',110)+tb(cut(W1,1),{m:[1]},'0.1','0.2')+big('2月は28日まで','0.1+.3','0.2',90)+tb(cut(W1,1),{},'0.2','0.3')+big('その1か月後は <span class=y>？</span>','0.2','0.3',100)+tb(cut(W1,2),{x:[2]},'0.3','0.4')+big('<span class=o>31日じゃない！</span>','0.3+.3','0.4',110)
+big('<span class=y>EDATE</span>','0.4','0.5',210,'pop',400)+big('月をずらす関数','0.4+.3','0.5',80,'up',690)+fm('=EDATE(日付, 月数)',850,'0.4+.6','0.5',76)
+fm(F,400,'0.5','0.6')+big('1/31 → 2/28','0.5+.2','0.6',110,'up',640)+big('2/28 → <span class=o>3/28</span>','0.5+.8','0.6',110,'up',830)+tb(W1,{x:[2,3,4]},'0.6','0.7')+big('一度28日になると <span class=o>戻らない</span>','0.6+.2','0.7',72)
+fm(G,400,'0.7','0.9',60)+big('1/31 から <span class=y>2</span>か月目','0.7+.5','0.8',96,'up',740)+E(at('',340,700,400,320),bolt(210),'0.8','0.9','none','k nh','0.8+.08')
+tb(W2,{m:[2,3,4]},'0.9','0.11')+big('<span class=y>月末のまま</span>','0.10','0.11',110)
+yr(0,'0.11','0.12')+big('<span class=y>実験</span>　365日 × 12か月先','0.11','0.12',74,'pop',1100)+yr(1,'0.12','0.14')+big('<span class=o>19日</span> でずれた','0.12+.2','0.13',110)+big('28日までなら <span class=y>ずれは0</span>','0.13','0.14',84)
+E(at('font-size:58px',90,380),'<span class=o>ずれる</span>　1か月ずつ足す','0.14','','up','b')+fm(F,480,'0.14','',62)+E(at('font-size:58px',90,730),'<span class=y>正しい</span>　最初の日から数える','0.14+.5','','up','b')+fm(G,830,'0.14+.5','',56)
+E(at('font-size:30px;line-height:1.6',-10,1090),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.14+.6','','up','c g');
const TITLE='1月31日の <span class=y>1か月後は？</span>';
