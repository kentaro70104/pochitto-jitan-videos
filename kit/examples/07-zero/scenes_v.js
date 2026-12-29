const IN=['0012','0305','0007','1240'],NU=['12','305','7','1240'];
// 2列の表。c1,c2 値, o.m 2列目の色, o.n 1列目の色, o.f 2列目を等幅の小さい字に, o.t 合計行
const TT=(h,c1,c2,o={})=>{const st='height:112px;padding:0 30px',ff=o.f?"font-family:'Noto Sans Mono CJK JP';font-size:44px;":'';return `<table style="width:940px;font-size:60px;table-layout:fixed"><tr>${h.map((x,i)=>`<th style="${st};font-size:50px;width:${i?540:400}px">${x}</th>`).join('')}</tr>${c1.map((x,i)=>`<tr><td class="${o.n||''}" style="${st};text-align:${o.l||'right'}">${x}</td><td class="${o.m=='x'&&i==3?'':o.m||''}" style="${st};${ff}text-align:${o.r||'right'}">${c2[i]==null?'　':c2[i]}</td></tr>`).join('')}${o.t!=null?`<tr><th style="${st}">合計</th><th class="${o.tm||''}" style="${st};text-align:right">${o.t}</th></tr>`:''}</table>`};
const tb=(h,a1,a2,o,a,z,f='none')=>E(at('',60,360),TT(h,a1,a2,o),a,z,f,'pan');
const big=(x,a,z,fs=88,f='pop')=>E(at(`font-size:${fs}px`,-10,1090),x,a,z,f,'c b');
const H1=['入れた番号','表に出た番号'],A=NU.map(x=>'A-'+x),B=IN.map(x=>'A-'+x);
const s0=()=>tb(H1,IN,NU,{m:'x'},'0.0','0.2')+big('0012 が <span class=o>12</span> に','0.0','0.1',104,'none')+big('<span class=o>頭の0</span>が消えた','0.1','0.2')+tb(H1,IN,NU,{},'0.2','0.3')+big('番号ではなく<span class=y>数字</span>あつかい','0.2','0.3',72)
+E(at('font-size:72px',-10,420),'表示形式','0.3','0.4','up','c b')+E(at('font-size:210px;padding:30px 70px',215,570),'<span class=y>0000</span>','0.3+.4','0.4','pop','fm')
+tb(['番号の中身','見た目'],NU,IN,{m:'m'},'0.4','0.5')+big('見た目は <span class=y>4桁</span>','0.4','0.5')
+E(at('font-size:200px',-10,520),'<span class=y>実験</span>','0.5','0.6','pop','c b')+E(at('font-size:62px',-10,820),'この番号に、文字をつなぐと？','0.5+.3','0.6','up','c b')
+tb(['見た目','つなぐ式'],IN,[2,3,4,5].map(i=>`="A-"&amp;A${i}`),{f:1,r:'left'},'0.6','0.7')+big('頭に <span class=y>A-</span> をつなぐ','0.6','0.7')
+tb(['見た目','つないだ結果'],IN,A,{m:'x'},'0.7','0.8')+big('また<span class=o>0が消えた</span>','0.7','0.8',100)
+E(at('padding:36px;text-align:center',90,380,860,310),'<div class=b style="font-size:54px">見た目（表示形式）</div><div class=b style="font-size:150px">0012</div>','0.8','0.9','up','pan')+E(at('padding:36px;text-align:center',90,740,860,310),'<div class=b style="font-size:54px">中身</div><div class=b style="font-size:150px;color:#D9480F">12</div>','0.8+.5','0.9','up','pan')
+E(at('font-size:220px',-10,380),'<span class=y>TEXT</span>','0.9','0.11','pop','c b')+E(at('font-size:92px;padding:40px 0;text-align:center',60,710,940),'=TEXT(<span class=y>A2</span>, <span style="color:#7FD6A8">"0000"</span>)','0.9+.4','0.11','up','fm')+E(at('font-size:66px',-10,960),'<span style="color:#7FD6A8">"0000"</span>　4桁にそろえる','0.10','0.11','up','c b')
+tb(['元の番号','つないだ結果'],NU,A,{},'0.11','0.11+.2')+tb(['元の番号','つないだ結果'],NU,B,{m:'m'},'0.11+.2','0.13')+E(at('',340,560,400,360),bolt(230),'0.11','0.12','none','k nh','0.11+.08')+big('<span class=y>A-0012</span>','0.12','0.13',120)
+tb(['元の番号','TEXTの結果'],NU,IN,{m:'m',r:'left'},'0.13','0.14')+big('TEXTの結果は <span class=o>文字</span>','0.13','0.14')+tb(['元の番号','TEXTの結果'],NU,IN,{r:'left',t:'0',tm:'x'},'0.14','0.15')+big('合計が <span class=o>0</span>。正しくは 1,564','0.14','0.15',76)
+E(at('',370,350,320,320),'<img src=pochi.svg width=320 height=320>','0.15','','pop')+E(at('font-size:60px;line-height:1.7',90,695),'見た目だけ　<span class=y>表示形式 0000</span><br>中身から　　<span class=y>TEXT</span><br>計算には　　<span class=y>元の数字</span>','0.15+.1','','up','b')+E(at('font-size:30px;line-height:1.6',-10,1095),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.15+.3','','up','c g');
const TITLE='Excel <span class=y>頭の0</span>が消える';
