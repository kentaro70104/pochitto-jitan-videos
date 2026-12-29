const M=[[101,'抹茶ラテ',520],[103,'チーズケーキ',560],[104,'ブレンドコーヒー',420],[107,'サンドイッチ',640]],U=[M[3],M[0],M[2],M[1]];
// 値段表。o.m 黄色の行, o.x 赤い行, o.w 幅, o.h 行の高さ, o.s 文字, o.d 消す行
const VT=(o={})=>{const st=`height:${o.h||100}px;padding:0 24px`;return `<table style="width:${o.w||820}px;font-size:${o.s||48}px"><tr>${['番号','商品','値段'].map(c=>`<th style="${st}">${c}</th>`).join('')}</tr>${(o.r||M).map((r,i)=>`<tr>${r.map((c,j)=>`<td class="${o.m===i?'m':o.x===i?'x':''}" style="${st};text-align:${j==2?'right':'left'}">${c}</td>`).join('')}</tr>`).join('')}</table>`};
// 注文表。v: 値段の列, o.c 各行の色
const OT=(k,v,o={})=>{const st=`height:${o.h||100}px;padding:0 24px`;return `<table style="width:${o.w||820}px;font-size:${o.s||48}px"><tr><th style="${st}">注文の番号</th><th style="${st}">${o.t||'引いた値段'}</th></tr>${k.map((q,i)=>`<tr><td class="${(o.k||[])[i]||''}" style="${st}">${q}</td><td class="${(o.c||[])[i]||''}" style="${st};text-align:right">${v[i]==null?'　':v[i]}</td></tr>`).join('')}</table>`};
const Q=[['=VLOOKUP(',''],['E2','#FFC247'],[', ',''],['$A$2:$C$5','#7FD6A8'],[', ',''],['3','#9CD3F2'],[', ',''],['FALSE','#FF9A45'],[')','']];
const fx=(k,o=9)=>Q.map((p,i)=>i==6&&!k.includes(7)?'':i==7&&!k.includes(7)?'':`<span style="${p[1]?'color:'+p[1]:''};opacity:${k.includes(i)||!p[1]?1:.25}">${p[0]}</span>`).join('');
const o1={w:940,h:96,s:52};
const tv=(o,a,z,f='none')=>E(at('',60,350),VT({...o1,...o}),a,z,f,'pan');
const to=(v,c,a,z,f='none',t)=>E(at('',60,865),OT([105],[v],{...o1,c:[c],k:[],t}),a,z,f,'pan');
const big=(x,a,z,fs=88,f='pop')=>E(at(`font-size:${fs}px`,-10,1100),x,a,z,f,'c b');
const s0=()=>tv({},'0.0','0.3')+to(420,'x','0.0','0.3')+big('登録がないのに <span class=o>420円</span>','0.0','0.1',80,'none')+big('<span class=y>105番</span>は、ない','0.1','0.2')+big('エラーも<span class=o>出ない</span>','0.2','0.3')
+E(at('font-size:72px',-10,420),'犯人は','0.3','0.5','up','c b')+E(at('font-size:58px;padding:36px 0;text-align:center',60,560,940),'=VLOOKUP(E2,<br>$A$2:$C$5, 3<span class=o>, ？</span>)','0.3+.3','0.5','up','fm')+E(at('font-size:110px',-10,850),'<span class=o>4つ目</span>がない','0.4','0.5','pop','c b')
+tv({},'0.5','0.6')+to(420,'x','0.5','0.7')+big('105以下で、<span class=o>近い番号</span>','0.5','0.6',84)+tv({x:2},'0.6','0.7')+big('手前の <span class=o>104番</span>','0.6','0.7')
+E(at('font-size:200px',-10,370),'<span class=y>FALSE</span>','0.7','0.9','pop','c b')+E(at('font-size:58px;padding:36px 0;text-align:center',60,680,940),'=VLOOKUP(E2,<br>$A$2:$C$5, 3, <span class=y>FALSE</span>)','0.7+.4','0.9','up','fm')+E(at('font-size:68px',-10,980),'<span class=y>同じ番号</span>だけを探す','0.8','0.9','up','c b')
+tv({},'0.9','0.12')+to(420,'x','0.9','0.9+.2')+E(at('',340,460,400,340),bolt(220),'0.9','0.10','none','k nh','0.9+.08')+to('#N/A','m','0.9+.2','0.12','none','FALSEあり')+big('<span class=y>#N/A</span>　見つからない','0.10','0.11',84)+big('エラー＝<span class=y>登録漏れの合図</span>','0.11','0.12',80)
+E(at('font-size:230px',-10,460),'<span class=y>3,600</span>','0.12','0.13','pop','c b')+E(at('font-size:92px;line-height:1.5',-10,790),'行の売上で、<br><span class=o>書き忘れたら？</span>','0.12+.4','0.13','up','c b')
+E(at('',330,400,420,420),'<img src=pochi.svg width=420 height=420>','0.13','','pop')+E(at('font-size:100px',-10,850),'<span class=y>実験は本編</span>へ','0.13+.1','','up','c b')+E(at('font-size:44px',-10,995),'何行まちがえたか、数えました','0.13+.3','','up','c g')+E(at('font-size:30px;line-height:1.6',-10,1085),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.13+.3','','up','c g');
const TITLE='<span class=y>VLOOKUP</span> 勝手な値段';
