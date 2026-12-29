const M=[[101,'抹茶ラテ',520],[103,'チーズケーキ',560],[104,'ブレンドコーヒー',420],[107,'サンドイッチ',640]],U=[M[3],M[0],M[2],M[1]];
// 値段表。o.m 黄色の行, o.x 赤い行, o.w 幅, o.h 行の高さ, o.s 文字, o.d 消す行
const VT=(o={})=>{const st=`height:${o.h||100}px;padding:0 24px`;return `<table style="width:${o.w||820}px;font-size:${o.s||48}px"><tr>${['番号','商品','値段'].map(c=>`<th style="${st}">${c}</th>`).join('')}</tr>${(o.r||M).map((r,i)=>`<tr>${r.map((c,j)=>`<td class="${o.m===i?'m':o.x===i?'x':''}" style="${st};text-align:${j==2?'right':'left'}">${c}</td>`).join('')}</tr>`).join('')}</table>`};
// 注文表。v: 値段の列, o.c 各行の色
const OT=(k,v,o={})=>{const st=`height:${o.h||100}px;padding:0 24px`;return `<table style="width:${o.w||820}px;font-size:${o.s||48}px"><tr><th style="${st}">注文の番号</th><th style="${st}">${o.t||'引いた値段'}</th></tr>${k.map((q,i)=>`<tr><td class="${(o.k||[])[i]||''}" style="${st}">${q}</td><td class="${(o.c||[])[i]||''}" style="${st};text-align:right">${v[i]==null?'　':v[i]}</td></tr>`).join('')}</table>`};
const Q=[['=VLOOKUP(',''],['E2','#FFC247'],[', ',''],['$A$2:$C$5','#7FD6A8'],[', ',''],['3','#9CD3F2'],[', ',''],['FALSE','#FF9A45'],[')','']];
const fx=(k,o=9)=>Q.map((p,i)=>i==6&&!k.includes(7)?'':i==7&&!k.includes(7)?'':`<span style="${p[1]?'color:'+p[1]:''};opacity:${k.includes(i)||!p[1]?1:.25}">${p[0]}</span>`).join('');
const lab=(t,x,a,z)=>E(at('font-size:46px',x,78),t,a,z,'none','g');
const vt=(o,a,z,f='none')=>lab('値段表',90,a,z)+E(at('',90,150),VT(o),a,z,f,'pan');
const ot=(k,v,o,a,z,f='none')=>lab('注文表',1010,a,z)+E(at('',1010,150),OT(k,v,o),a,z,f,'pan');
const big=(x,a,z,fs=76,f='pop')=>E(at(`font-size:${fs}px`,0,720),x,a,z,f,'c b');
const fm=(h,l,t,a,z,fs=76,f='up')=>E(at(`font-size:${fs}px;padding:26px 40px`,l,t),h,a,z,f,'fm');
const ex=(n,x,a,z)=>E(at('font-size:68px',90,80),`<span class=o>実験${n}</span>　${x}`,a,z,'up','b');
const K2=[103,105],NA='<span style="font-size:.9em">#N/A</span>';
const s0=()=>ot([105],[420],{c:['x']},'0.0','0.3','up')+E(at('font-size:78px;line-height:1.4',90,180),'登録のない<br>商品に','0.0','0.1','none','b')+E(at('font-size:200px',90,430),'<span class=o>420円</span>','0.0+.4','0.1','pop','b')
+vt({},'0.1','0.3')+big('<span class=y>105番</span>は、値段表にない','0.1','0.2')+big('エラーも、<span class=o>出ない</span>','0.2','0.3')
+E(at('font-size:80px',0,170),'原因は','0.3','','up','c b')+fm('=VLOOKUP(E2, $A$2:$C$5, 3<span style="color:#FF9A45">, ？</span>)',230,320,'0.3+.3','',76)+E(at('font-size:92px',0,560),'<span class=o>4つ目</span>の書き忘れ','0.4','','pop','c b');
const s1=()=>vt({},'1.0','1.4','up')+E(at('font-size:72px;line-height:1.7',1010,170),'101　103　104　107','1.1','1.3','up','b')+E(at('font-size:150px',1010,360),'<span class=o>105</span><span style="font-size:80px">　は、ない</span>','1.2','1.3','pop','b')
+E(at('',1010,150),OT(K2,[null,null],{}),'1.3','1.4','up','pan')+lab('注文表',1010,'1.3','1.4')+fm('=VLOOKUP(E2, $A$2:$C$5, 3)',330,700,'1.3+.5','1.4',72)
+vt({m:1},'1.4','1.5')+ot(K2,[560,null],{c:['m']},'1.4','1.5')+big('103番　<span class=y>560円</span>','1.4','1.5')
+vt({},'1.5','1.6')+ot(K2,[560,420],{c:['','x']},'1.5','1.7')+big('105番にも　<span class=o>420円</span>？','1.5','1.6')
+vt({x:2},'1.6','')+big('手前の <span class=o>104番</span> の値段','1.6','1.7')
+ot(K2,[560,420],{c:['','x'],t:'4つ目なし'},'1.7','')+big('4つ目なし ＝ <span class=o>近い番号</span>で探す','1.7','1.8')+big('105<span class=y>以下</span>で、一番大きい番号 → <span class=o>104</span>','1.8','',72);
const ln=(c,h,t,a)=>E(at('font-size:62px',150,t),`<span style="color:${c}">${h[0]}</span>`,a,'2.5','up','b')+E(at('font-size:62px',620,t),h[1],a,'2.5','up','b');
const FF=(k,a,z,f='none')=>fm(fx(k),110,190,a,z,84,f);
const s2=()=>E(at('font-size:60px',110,95),'注文の番号から、値段を引く式','2.0','2.5','up','b')+FF([1,3,5],'2.0','2.0+.9','up')+FF([1,3,5,7],'2.0+.9','2.1')+FF([1],'2.1','2.2')+FF([1,3],'2.2','2.3')+FF([1,3,5],'2.3','2.4')+FF([1,3,5,7],'2.4','2.5')
+ln('#FFC247',['E2','探す番号'],420,'2.1')+ln('#7FD6A8',['$A$2:$C$5','値段表の範囲'],520,'2.2')+ln('#9CD3F2',['3','左から3列目（値段）'],620,'2.3')+ln('#FF9A45',['FALSE','同じ番号だけを探す'],720,'2.4')
+vt({},'2.5','')+ot(K2,[560,420],{c:['','x']},'2.5','2.5+.2')+E(at('',1240,500,360,300),bolt(190),'2.5','2.6','none','k nh','2.5+.08')+ot(K2,[560,NA],{c:['','m'],t:'FALSEあり'},'2.5+.2','')+big('<span class=y>#N/A</span>　見つからない、の意味','2.6','2.7')+big('エラー ＝ <span class=y>登録漏れの合図</span>','2.7','');
const two=(a1,b1,a2,b2,a,z)=>E(at('font-size:56px;padding:34px 50px;line-height:1.3',90,220,840,400),`<div class=b>${a1}</div><div class=b style="font-size:150px;margin-top:50px">${b1}</div>`,a,z,'up','pan')+E(at('font-size:56px;padding:34px 50px;line-height:1.3',990,220,840,400),`<div class=b>${a2}</div><div class=b style="font-size:150px;margin-top:50px">${b2}</div>`,a,z,'up','pan');
const RD='#D9480F';
const s3=()=>E(at('font-size:150px',0,280),'<span class=y>実験</span>してみる','3.0','3.1','pop','c b')+E(at('font-size:62px',0,520),'わざと、条件を変えます','3.0+.4','3.1','up','c b')
+ex(1,'FALSE を TRUE に変える','3.1','3.3')+fm('=VLOOKUP(E3, $A$2:$C$5, 3, <span class=o>TRUE</span>)',90,240,'3.1+.4','3.3',80)+E(at('font-size:90px',90,500),'105番 → <span class=o style="font-size:180px">420</span>','3.2','3.3','pop','b')+E(at('',1080,590),'4つ目なし ＝ TRUE','3.2+1','3.3','pop','nt')
+ex(2,'値段表の並びを崩す','3.3','')+E(at('',90,220),VT({r:U}),'3.3+.3','3.7','up','pan')+E(at('',90,220),VT({r:U,m:3}),'3.7','','none','pan')
+E(at('font-size:62px',1000,230),'103番の値段は？','3.3+.8','','up','b')
+E(at('font-size:58px;line-height:1.3',1000,345),'4つ目なし<span style="font-size:40px" class=g>（今回の計算）</span>','3.4','','up','b')+E(at('font-size:92px',1000,425),'<span class=o>#N/A</span>','3.4+.2','','pop','b')
+E(at('font-size:58px;line-height:1.3',1000,555),'4つ目なし<span style="font-size:40px" class=g>（別の探し方）</span>','3.5','3.7','up','b')+E(at('font-size:92px',1000,635),'<span class=o>520</span>','3.5+.2','3.7','pop','b')
+E(at('',90,765),'正しい値段は 560','3.6','3.7','pop','nt')
+E(at('font-size:58px;line-height:1.3',1000,555),'FALSE あり','3.7','','up','b')+E(at('font-size:130px',1000,630),'<span class=y>560</span>','3.7+.2','','pop','b');
const s4=()=>ex(3,'3,600行で試す','4.0','')+E(at('font-size:220px',0,320),'<span class=y>3,600</span><span style="font-size:90px"> 行</span>','4.0+.5','4.1','pop','c b')
+E(at('',90,220),VT({}),'4.1','4.2','up','pan')+E(at('font-size:62px;line-height:1.5',1000,250),'<span class=o>105 カフェラテ</span>を<br>値段表から消す','4.1+.3','4.2','up','b')+E(at('font-size:54px;line-height:1.5',1000,480),'売上の表には、<br>105番が残っている','4.1+.9','4.2','up','g')
+two('エラーの行',`0`,'違う値段の行',`<span style="color:${RD}">767</span>`,'4.3','4.4')+two('エラーの行',`0`,'違う値段の行',`？`,'4.2','4.3')+E(at('font-size:60px',0,700),'<span class=o>4つ目なし</span>の式','4.2','4.4','up','c b')
+E(at('font-size:70px',260,240),'正しい合計','4.4','4.5','up','b')+E(at('font-size:92px;text-align:right',800,222,760),'12,142,520','4.4','4.5','up','b')
+E(at('font-size:70px',260,380),'4つ目なし','4.4+.3','4.5','up','b')+E(at('font-size:92px;text-align:right',800,362,760),'11,848,160','4.4+.3','4.5','up','b')+E(at('font-size:84px',0,540),'差は <span class=o style="font-size:170px">294,360円</span>','4.4+.8','4.5','pop','c b')
+two('違う値段の行','<span style="color:#1E7A4E">0</span>','エラーの行','767','4.5','')+E(at('font-size:60px',0,700),'<span class=y>FALSE あり</span>','4.5','4.6','up','c b')+big('間違いが、<span class=y>目に見える</span>','4.6','');
const GR=[['0','C'],['60','B'],['80','A']];
const gt=(m)=>{const st='height:110px;padding:0 40px';return `<table style="width:760px;font-size:58px"><tr><th style="${st}">点数（以上）</th><th style="${st}">評価</th></tr>${GR.map((r,i)=>`<tr>${r.map(c=>`<td class="${m.includes(i)?'m':''}" style="${st}">${c}</td>`).join('')}</tr>`).join('')}</table>`};
const s5=()=>E(at('font-size:120px;line-height:1.4',0,260),'<span class=y>省いてもよい</span>場面','5.0','5.1','pop','c b')+E(at('',110,200),gt([]),'5.1','5.2','up','pan')+E(at('',110,200),gt([1,2]),'5.2','','none','pan')+E(at('font-size:66px;line-height:1.5',980,220),'点数 → 評価の<br><span class=y>段階の表</span>','5.1+.3','5.2','up','b')
+E(at('font-size:110px;line-height:1.5',980,220),'79点 → <span class=y>B</span>','5.2','','pop','b')+E(at('font-size:110px;line-height:1.5',980,400),'80点 → <span class=y>A</span>','5.2+.8','','pop','b')+big('条件：点数が<span class=y>小さい順</span>','5.3','');
const s6=()=>[['FALSE','番号で探す'],['TRUE','段階で探す'],['#N/A','登録漏れの合図']].map((x,i)=>key(`<span><span style="font-size:48px;color:#C4500A">${x[1]}</span><br>${x[0]}</span>`,190+i*545,270,450,330,100,'6.'+i,'6.3')).join('')
+E(at('',240,215,420,420),'<img src=pochi.svg width=420 height=420>','6.3','','pop')+E(at('font-size:124px',740,250),'ポチッと時短ラボ','6.3+.1','','up','b')+E(at('font-size:52px',746,440),'面倒な作業を、ポチッと短く','6.3+.4','','up','g')+E(at('font-size:36px;line-height:1.6',746,560),'音声　VOICEVOX:春日部つむぎ<br>計算結果は互換ソフト LibreOffice で確認','6.3+.4','','up','g');
const SCENES=[s0,s1,s2,s3,s4,s5,s6],TAG_OFF='6.3';
