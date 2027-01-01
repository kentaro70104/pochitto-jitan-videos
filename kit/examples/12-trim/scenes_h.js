// 商品番号の表。行番号つき。o.c 追加の列 {t:見出し,v:[5],x:[赤い行],m:[黄の行]}, o.v 見えない文字を印で出す, o.m/o.x 行の色, o.h 高さ o.s 文字 o.w 幅, o.fix 番号を直した状態
const mk=(t,c)=>`<span style="display:inline-block;background:${c};color:#fff;font-size:.5em;line-height:1.5;border-radius:8px;padding:0 10px;margin-left:8px;vertical-align:.25em">${t}</span>`;
const CD=['A-101','A-101','A-101','Ａ-101','A-101'],MK=['',mk('半角の空白','#D9480F'),mk('全角の空白','#D9480F'),mk('全角のA','#1F6FA8'),''],M2=[...MK.slice(0,4),mk('特別な空白','#7A3FA0')],QT=[3,2,4,1,5];
const CT=(o={})=>{const st=`height:${o.h||106}px;padding:0 24px`,bg=i=>(o.m||[]).includes(i)?';background:#FFE3A6':(o.x||[]).includes(i)?';background:#FFD0C2':'';
const ms=o.v==2?M2:o.v?MK:['','','','',''];const C=o.c;
return `<table style="width:${o.w||880}px;font-size:${o.s||50}px"><tr><th style="${st};width:80px"></th><th style="${st}">A 商品番号</th><th style="${st};text-align:right">B 数量</th>${C?`<th style="${st};text-align:${C.l?'left':'right'}">${C.t}</th>`:''}</tr>${CD.map((c,i)=>`<tr><th style="${st};text-align:center">${i+2}</th><td style="${st}${bg(i)}">${c}${ms[i]}</td><td style="${st};text-align:right${bg(i)}">${QT[i]}</td>${C?`<td style="${st};text-align:${C.l?'left':'right'};background:${(C.x||[]).includes(i)?'#FFD0C2':(C.m||[]).includes(i)?'#FFE3A6':'#fff'}">${C.v[i]}</td>`:''}</tr>`).join('')}</table>`};
const LN=[5,6,6,5,6],FX=['A-101','A-101','A-101','A-101','A-101'];
const tb=(o,a,z,f='none',t=130)=>E(at('',90,t),CT(o),a,z,f,'pan');
const R=(x,t,a,z,fs=64,f='up')=>E(at(`font-size:${fs}px;line-height:1.35`,1040,t),x,a,z,f,'b');
const cc=(x,t,a,z,fs=80,f='up')=>E(at(`font-size:${fs}px;line-height:1.45`,0,t),x,a,z,f,'c b');
const fm=(h,l,t,a,z,fs=76,f='up')=>E(at(`font-size:${fs}px;padding:30px 44px;line-height:1.5`,l,t),h,a,z,f,'fm');
const ex=(n,x,a,z)=>E(at('font-size:64px',90,78),`<span class=o>実験${n}</span>　${x}`,a,z,'up','b');
const ln=(o={})=>({t:'文字数',v:LN,...o}),q=k=>({t:'直した番号',v:FX,l:1,...k});
const G='#7FD6A8',big=(n,u,t,a,z,c='y')=>R(`<span class=${c} style="font-size:230px;line-height:1.1">${n}</span>${u}`,t,a,z,100,'pop');
const s0=()=>tb({},'0.0','0.1')+R('A-101 は<br><span class=y style="font-size:170px">5件</span>',230,'0.0+.3','0.1',110)
+tb({m:[0]},'0.1','0.2')+fm('=COUNTIF(A2:A6,"A-101")',1010,150,'0.1','0.2',52)+big(1,' 件',330,'0.1+.5','0.2','o')
+tb({x:[1,2,3,4]},'0.2','0.3')+R('<span class=o>この4件</span>が<br>数えられていない',260,'0.2','0.3',96)
+cc('犯人は',140,'0.3','',90)+cc('見えない <span class=o>空白</span>　と　<span class=y>全角</span>',330,'0.3+.3','',130,'pop');
const s1=()=>tb({},'1.0','1.3')+R('見た目で<br>わからないなら<br><span class=y>文字数</span>を数える',210,'1.0+.2','1.1',96)+fm('=LEN(A2)',1040,190,'1.1','1.3',110)+R('文字数を出す関数',430,'1.1+.5','1.2',76)+R('A - 1 0 1',430,'1.2','1.3',130,'pop')+R('<span class=y>5文字</span>',620,'1.2+.5','1.3',90)
+tb({c:ln({x:[1,2,4]})},'1.3','1.4')+R('<span class=o style="font-size:200px;line-height:1.1">6文字</span><br>が 3つ',230,'1.3+.2','1.4',110,'pop')
+R('A-101<span style="display:inline-block;width:110px;height:130px;border:8px dashed #FF9A45;border-radius:14px;vertical-align:-.2em;margin-left:14px"></span>',230,'1.4','1.5',150,'pop')+R('ここに <span class=o>見えない空白</span>',480,'1.4+.5','1.5',76)+tb({c:ln({x:[1,2,4]}),x:[1,2,4]},'1.4','1.5')
+tb({c:ln({m:[3]}),m:[3]},'1.5','1.7')+R('<span class=y>5文字</span>なのに<br>数えられていない',260,'1.5','1.6',96)
+R('<span style="font-size:190px"><span class=o>Ａ</span>-101</span>',190,'1.6','1.7',90,'pop')+R('<span style="font-size:190px"><span class=y>A</span>-101</span>',470,'1.6+.5','1.7',90,'pop')+R('全角',440,'1.6+.2','1.7',50)+R('半角',720,'1.6+.7','1.7',50)
+[['後ろに空白','6文字','LENで気づける','#1C7A4E',190],['Aだけ全角','5文字','LENでは気づけない','#D9480F',1010]].map((k,i)=>E(at('padding:44px 20px;text-align:center',k[4],200,720,470),`<div class=b style="font-size:72px">${k[0]}</div><div class=b style="font-size:140px;margin:20px 0">${k[1]}</div><div class=b style="font-size:60px;color:${k[3]}">${k[2]}</div>`,'1.7'+(i?'+.4':''),'','up','pan')).join('');
const st=(n,f,x,t,a,z)=>E(at('font-size:80px',150,t),`<span class=o>${n}</span>`,a,z,'up','b')+E(at('font-size:80px',260,t),`<span class=y>${f}</span>`,a,z,'up','b')+E(at('font-size:66px',900,t+10),x,a,z,'up','b');
const F1='=<span class=y>TRIM</span>(<span style="color:#7FD6A8">SUBSTITUTE</span>(<span class=o>ASC</span>(A2),"　"," "))';
const s2=()=>cc('順番に <span class=y>3つ</span>',320,'2.0','2.1',150,'pop')+st('1','ASC','全角の英数字 → 半角',170,'2.1','2.4')+st('2','SUBSTITUTE','全角の空白 → 半角',370,'2.2','2.4')+st('3','TRIM','前後の空白を消す',570,'2.3','2.4')
+fm(F1,175,200,'2.4','2.6',64)+cc('<span class=o>①全角を半角に</span>　<span style="color:#7FD6A8">②空白も半角に</span>　<span class=y>③消す</span>',420,'2.4+.5','2.5',60)+E(at('',790,500,340,260),bolt(180),'2.5','2.6','none','k nh','2.5+.08')
+tb({c:q({m:[0,1,2,3]})},'2.6','2.7')+R('直した列を数えると',180,'2.6','2.7',72)+big(4,' 件',300,'2.6+.4','2.7')+tb({c:q({m:[0,1,2,3],x:[4]})},'2.7','')+R('6行目だけ<br><span class=o>まだ違う</span>',260,'2.7','',120,'pop');
const s3=()=>ex(1,'残った1件を調べる','3.0','3.8')+tb({h:96,c:q({x:[4]})},'3.0','3.1','none',200)+R('A6 を直しても<br><span class=o>一致しない</span>',290,'3.0+.3','3.1',96)
+tb({h:96,c:{t:'直した後',v:['5文字','5文字','5文字','5文字','6文字'],x:[4]}},'3.1','3.2','none',200)+R('<span class=o style="font-size:200px;line-height:1.1">6文字</span>',320,'3.1+.2','3.2',100,'pop')
+fm('=UNICODE(RIGHT(A6))',330,200,'3.2','3.5',104)+cc('いちばん右の文字の、番号を出す式',460,'3.2+.4','3.3',70)
+E(at('padding:30px;text-align:center',240,520,660,330),'<div class=b style="font-size:60px">普通の空白</div><div class=b style="font-size:170px">32</div>','3.3','3.5','up','pan')+E(at('padding:30px;text-align:center',1020,520,660,330),'<div class=b style="font-size:60px">残った空白</div><div class=b style="font-size:170px;color:#D9480F">160</div>','3.4','3.5','pop','pan')
+cc('改行しない空白（ノーブレークスペース）',270,'3.5','3.6',76)+cc('見た目は <span class=y>普通の空白と同じ</span>',470,'3.5+.5','3.6',100)
+cc('32番は <span class=y>消える</span>',270,'3.6','3.7',96)+cc('<span class=o>160番は残る</span>',470,'3.6+.5','3.7',140,'pop')
+fm('=TRIM(SUBSTITUTE(<br>　　SUBSTITUTE(ASC(A2),"　"," "),<br>　　<span class=y>UNICHAR(160)," "</span>))',240,210,'3.7','3.8',76)+cc('160番を、普通の空白に替えてから消す',650,'3.7+.5','3.8',70)
+tb({c:q({m:[0,1,2,3,4]})},'3.8','')+R('件数　<span class=o>1</span> → <span class=y style="font-size:160px">5</span>',200,'3.8+.2','',100,'pop')+R('合計　<span class=o>3</span> → <span class=y style="font-size:160px">15</span>',460,'3.8+.8','',100,'pop');
// カタカナの表
const KT=(o={})=>{const s='height:120px;padding:0 28px',b=i=>(o.m||[]).includes(i)?';background:#FFE3A6':(o.x||[]).includes(i)?';background:#FFD0C2':'';const r=[['カフェラテ','ｶﾌｪﾗﾃ'],['抹茶ラテ','抹茶ﾗﾃ'],['カフェラテ'+(o.v?mk('空白','#D9480F'):''),'ｶﾌｪﾗﾃ']];return `<table style="width:880px;font-size:54px"><tr><th style="${s};width:80px"></th><th style="${s};width:440px">A 商品</th><th style="${s}">${o.f?'B 直した商品':'B'}</th></tr>${r.map((q,i)=>`<tr><th style="${s}">${i+2}</th><td style="${s}${o.f?'':b(i)}">${q[0]}</td><td style="${s}${o.f?b(i):''}">${o.f?q[1]:''}</td></tr>`).join('')}</table>`};
const kt=(o,a,z,f='none')=>E(at('',90,210),KT(o),a,z,f,'pan');
const s4=()=>ex(2,'カタカナの商品名','4.0','')+kt({},'4.0','4.1','up')+R('同じ式で<br>直せる？',290,'4.0+.3','4.1',120)+kt({m:[0]},'4.1','4.2')+R('「カフェラテ」',230,'4.1','4.3',80)+big(1,' 件',380,'4.1+.3','4.2')+kt({v:1,m:[0],x:[2]},'4.2','4.3')+R('本当は <span class=y>2件</span>',400,'4.2','4.3',110)
+kt({v:1,f:1,x:[0,2]},'4.3','4.5')+R('直した列で数えると',230,'4.3','4.4',76)+big(0,' 件',350,'4.3+.4','4.4','o')+R('探す言葉　<span class=y>カフェラテ</span>',260,'4.4','4.5',72)+R('直した列　<span class=o>ｶﾌｪﾗﾃ</span>',400,'4.4+.4','4.5',72)+R('別の文字です',560,'4.4+.9','4.5',90,'pop')
+kt({v:1,f:1},'4.5','4.6')+fm('=COUNTIF(B2:B4,<br> <span class=y>TRIM(ASC(</span>"カフェラテ"<span class=y>))</span>)',1010,250,'4.5','4.6',52)+R('探す側も半角になる',520,'4.5+.5','4.6',76)+kt({v:1,f:1,m:[0,2]},'4.6','')+big(2,' 件',300,'4.6','4.7')+R('探す側も<br>探される側も<br><span class=y>同じ形に</span>',240,'4.7','',110,'pop');
const yen=(n,x,t,a,z,c='')=>cc(`<span style="font-size:60px">${n}</span>　<span class="${c}">${x}</span><span style="font-size:60px"> 円</span>`,t,a,z,120,'up');
const s5=()=>ex(3,'3,600行に空白を混ぜる','5.0','')+cc('<span class=y>3,600</span><span style="font-size:90px"> 行</span>',290,'5.0+.5','5.1',220,'pop')
+E(at('',210,280,1500),`<div style="display:grid;grid-template-columns:repeat(10,1fr);gap:16px">${[...Array(30)].map((_,i)=>`<div style="height:130px;border-radius:14px;background:${i%10==9?'#FF9A45':'#C9D6DF'};color:#12324A;font-weight:900;font-size:40px;line-height:130px;text-align:center">${i%10==9?'空白':''}</div>`).join('')}</div>`,'5.1','5.2','up')+cc('360行に、半角の空白',735,'5.1+.5','5.2',66)
+yen('空白あり','2,076,480',210,'5.2','5.5','o')+yen('本当は　','2,354,880',390,'5.3','5.5','y')+yen('差は　　','278,400',580,'5.4','5.5','o')
+cc('エラーの表示は <span class=o>なし</span>',260,'5.5','5.6',130,'pop')+cc('1割ほど少ないだけなので、気づきにくい',520,'5.5+.5','5.6',70)
+fm('C2　=TRIM(A2)',500,210,'5.6','',100)+yen('直した列','2,354,880',480,'5.6+.5','','y')+cc('本当の合計と、ぴったり同じ',690,'5.6+1.1','',66);
const s6=()=>[['LEN','文字数を数える'],['<span style="display:inline-block;line-height:1.15;font-size:52px;padding-top:8px">ASC<br>SUBSTITUTE<br>TRIM</span>','順番に直す'],['元は残す','隣の列で直す']].map((x,i)=>key(`<span><span style="font-size:44px;color:#C4500A">${x[1]}</span><br>${x[0]}</span>`,130+i*570,250,500,370,[120,76,92][i],'6.'+i,'6.3')).join('')
+E(at('',240,215,420,420),'<img src=pochi.svg width=420 height=420>','6.3','','pop')+E(at('font-size:124px',740,250),'ポチッと時短ラボ','6.3+.1','','up','b')+E(at('font-size:52px',746,440),'面倒な作業を、ポチッと短く','6.3+.4','','up','g')+E(at('font-size:36px;line-height:1.6',746,560),'音声　VOICEVOX:春日部つむぎ<br>計算結果は互換ソフト LibreOffice で確認','6.3+.4','','up','g');
const SCENES=[s0,s1,s2,s3,s4,s5,s6],TAG_OFF='6.3';
