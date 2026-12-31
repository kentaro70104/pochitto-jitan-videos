const RD='#D9480F';
const TT=(b,v,o={})=>{const st='height:130px;padding:0 40px';return `<table style="width:940px;font-size:62px">${[['始まり','2027/1/1',''],['終わり',b,o.b||''],['月数',v,o.v||'']].map(q=>`<tr><th style="${st}">${q[0]}</th><td class="${q[2]}" style="${st};text-align:right">${q[1]}</td></tr>`).join('')}</table>`};
const tb=(b,v,o,a,z,f='none',t=360)=>E(at('',60,t),TT(b,v,o),a,z,f,'pan');
const big=(x,a,z,fs=88,f='pop',t=1070)=>E(at(`font-size:${fs}px`,-10,t),x,a,z,f,'c b');
const fm=(h,t,a,z,fs=60,f='up')=>E(at(`font-size:${fs}px;padding:34px 0;text-align:center;line-height:1.5`,60,t,940),h,a,z,f,'fm');
const F='=DATEDIF(B1, B2, <span class=y>"m"</span>)',G='=DATEDIF(B1, B2<span class=y>+1</span>, "m")';
// 1月〜4月の帯
const bar=(n,a,z,k)=>E(at('',60,380,940,150),`<div style="display:flex;gap:10px">${['1月','2月','3月','4/1'].map((m,i)=>`<div class=b style="width:${i==3?160:250}px;height:150px;border-radius:16px;background:${i<n?'#FFC247':i==2&&k?'#FFD0C2':'#1E4866'};color:${i<n||(i==2&&k)?'#12324A':'#fff'};display:flex;align-items:center;justify-content:center;font-size:62px">${m}</div>`).join('')}</div>`,a,z,'none');
// 12×12 のマス
const gr=(c,x,a,z)=>E(at('',150,360,760,640),`<div style="display:grid;grid-template-columns:repeat(12,1fr);gap:6px">${Array(144).fill(`<div style="height:46px;border-radius:6px;background:${c};color:#12324A;font-weight:900;font-size:26px;text-align:center;line-height:46px">${x}</div>`).join('')}</div>`,a,z,'none');
const s0=()=>tb('2027/3/31','？',{},'0.0','0.1')+big('1月・2月・3月','0.0+.5','0.1',96,'pop',900)+tb('2027/3/31','2',{v:'x'},'0.1','0.2')+big('3か月じゃなくて <span class=o>2</span>？','0.1','0.2',92,'pop',900)
+E(at('font-size:190px',-10,380),'<span class=y>DATEDIF</span>','0.2','0.3','pop','c b')+fm(F,740,'0.2+.4','0.3')
+fm(F,400,'0.3','0.4')+big('<span class=y>"m"</span>　たった月数','0.3+.3','0.4',100,'pop',680)
+bar(3,'0.4','0.5')+big('4/1 で　<span class=y style="font-size:180px">3</span>','0.4+.3','0.5',100,'pop',680)
+bar(2,'0.5','0.6',1)+big('3/31 で　<span class=o style="font-size:180px">2</span>','0.5','0.6',100,'pop',680)+big('あと <span class=o>1日</span>','0.5+.8','0.6',100,'pop',960)
+fm(G,400,'0.6','0.9')+big('3/31 ＋ 1 ＝ <span class=y>4/1</span>','0.6+.5','0.7',100,'pop',720)+E(at('',340,700,400,320),bolt(210),'0.7','0.8','none','k nh','0.7+.08')+big('<span class=y>3</span><span style="font-size:110px"> か月</span>','0.8','0.9',280,'pop',640)
+big('<span class=y>実験</span>','0.9','0.10',220,'pop',540)
+gr('#C9D6DF','','0.10','0.11')+big('12の月 × 1～12か月分','0.10','0.11',80,'pop',1070)+gr('#FF9A45','−1','0.11','0.12')+big('そのまま　<span class=o>144通り 1少ない</span>','0.11','0.12',72,'pop',1080)+gr('#FFC247','○','0.12','0.13')+big('＋1　<span class=y>144通り 正しい</span>','0.12','0.13',80,'pop',1070)
+E(at('font-size:58px',90,390),'期間の長さ　<span class=g style="font-size:44px">最終日も入る</span>','0.13','','up','b')+fm(G,490,'0.13+.2','',56)
+E(at('font-size:58px',90,730),'記念日から　<span class=g style="font-size:44px">たった月数</span>','0.14','','up','b')+fm(F,830,'0.14+.2','',56)
+E(at('font-size:30px;line-height:1.6',-10,1090),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.14+.3','','up','c g');
const TITLE='1月～3月は <span class=y>何か月？</span>';
