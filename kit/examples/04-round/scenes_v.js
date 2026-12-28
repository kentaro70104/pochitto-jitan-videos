const K=['ノート','ペン','ふせん','クリップ'],PR=[98,118,138,158],X=[83.3,100.3,117.3,134.3],RD=[83,100,117,134];
// v: 表示する列の値, tot: 合計, o.s 文字の大きさ, o.w 幅, o.h 行の高さ, o.m 強調行(-1=なし,9=全部,4=合計)
const TT=(v,tot,o={})=>{const st=`height:${o.h||100}px;padding:0 26px`,m=i=>(o.m===9&&i<4)||o.m===i?'m':'';return `<table style="width:${o.w||900}px;font-size:${o.s||54}px"><tr><th style="${st}">商品</th><th style="${st}">定価</th><th style="${st}">${o.t||'15%引き'}</th></tr>${K.map((k,i)=>`<tr><td style="${st}">${k}</td><td class=r style="${st}">${PR[i]}</td><td class="r ${m(i)}" style="${st}">${v&&v[i]!=null?v[i]:'　'}</td></tr>`).join('')}<tr><th style="${st}" colspan=2>合計</th><th class="${m(4)}" style="${st};text-align:right">${tot==null?'　':tot}</th></tr></table>`};
const DEC=X.map(x=>`${Math.floor(x)}<span style="color:#D9480F">.3</span>`);
const o1={w:940,h:104,s:56};
const tb=(v,t,o,a,z,fx='none')=>E(at('',60,360),TT(v,t,{...o1,...o}),a,z,fx,'pan');
const big=(x,a,z,fs=92,fx='pop')=>E(at(`font-size:${fs}px`,-10,1075),x,a,z,fx,'c b');
const s0=()=>tb(RD,435,{m:4},'0.0','0.1')+big('<span class=o>1円</span>ずれている','0.0','0.1',104,'none')
+tb(RD,'',{m:9},'0.1','0.2')+big('電卓　<span class=y>434円</span>','0.1','0.2')+tb(RD,435,{m:4},'0.2','0.3')+big('表の合計　<span class=o>435円</span>','0.2','0.3')
+E(at('font-size:76px',-10,470),'犯人は','0.3','0.4','up','c b')+E(at('font-size:146px',-10,620),'<span class=y>見えない小数</span>','0.3+.2','0.4','pop','c b')
+tb([DEC[0],100,117,134],435,{m:0},'0.4','0.5')+big('83 → 中身は <span class=o>83.3</span>','0.4','0.5',84)
+tb(DEC,'435<span style="color:#D9480F">.2</span>',{m:9},'0.5','0.6')+big('0.3 × 4つ ＝ <span class=o>1.2</span>','0.5','0.6',84)
+E(at('padding:36px;text-align:center',90,380,860,310),'<div class=b style="font-size:54px">見た目（表示形式）</div><div class=b style="font-size:150px">83</div>','0.6','0.8','up','pan')+E(at('padding:36px;text-align:center',90,740,860,310),'<div class=b style="font-size:54px">中身</div><div class=b style="font-size:150px;color:#D9480F">83.3</div>','0.7','0.8','up','pan')
+E(at('font-size:190px',-10,390),'<span class=y>ROUND</span>','0.8','0.10','pop','c b')+E(at('font-size:54px',-10,640),'四捨五入して、<span class=y>中身</span>を変える','0.8+.3','0.10','up','c b')
+E(at('font-size:64px;padding:36px 0;text-align:center',60,780,940),'=ROUND(<span class=y>B2*0.85</span>, <span style="color:#7FD6A8">0</span>)','0.8+.6','0.10','up','fm')+E(at('font-size:50px;line-height:1.5',90,970),'<span class=y>B2*0.85</span>　丸めたい計算<br><span style="color:#7FD6A8">0</span>　小数を残さない','0.9','0.10','up','b')
+tb([83],null,{t:'ROUND',m:0},'0.10','0.11+.15','up')+big('下まで<span class=y>コピー</span>','0.10','0.11')+tb(RD,434,{t:'ROUND',m:4},'0.11+.15','0.13')+E(at('',340,540,400,380),bolt(240),'0.11','0.12','none','k nh','0.11+.08')+big('電卓と同じ <span class=y>434円</span>','0.12','0.13')
+E(at('font-size:58px',-10,430),'もし…','0.13','0.14','up','c g')+E(at('font-size:92px',-10,540),'<span class=y>合計だけ</span>丸めたら？','0.13','0.14','up','c b')+E(at('font-size:54px;padding:34px 0;text-align:center',60,740,940),'=ROUND(<span class=y>SUM(C2:C5)</span>, 0)','0.13+.4','0.14','up','fm')+E(at('font-size:150px',-10,920),'<span class=o>？</span>','0.13+.7','0.14','pop','c b')
+E(at('',330,400,420,420),'<img src=pochi.svg width=420 height=420>','0.14','','pop')+E(at('font-size:100px',-10,850),'<span class=y>実験は本編</span>へ','0.14+.1','','up','c b')+E(at('font-size:44px',-10,995),'3,600行でも、差を確かめました','0.14+.3','','up','c g')+E(at('font-size:30px;line-height:1.6',-10,1085),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.14+.3','','up','c g');
const TITLE='Excel <span class=y>1円ずれる</span>合計';
