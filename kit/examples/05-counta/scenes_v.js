const NM=['佐藤','鈴木','高橋','田中','伊藤','渡辺'],V=['80','95','欠席','　','70','　'];
// m: 色を付ける行, x: 赤い行
const TT=(o={})=>{const st='height:94px;padding:0 30px';return `<table style="width:${o.w||940}px;font-size:54px"><tr><th style="${st}">名前</th><th style="${st}">${o.t||'点数'}</th></tr>${NM.map((n,i)=>`<tr><td style="${st}">${n}</td><td class="${(o.m||[]).includes(i)?'m':(o.x||[]).includes(i)?'x':''}" style="${st};text-align:${i==2?'left':'right'}">${o.f?`<span style="font-family:'Noto Sans Mono CJK JP';font-size:36px">=IF(B${i+2}="","",B${i+2})</span>`:V[i]}</td></tr>`).join('')}</table>`};
const tb=(o,a,z,fx='none')=>E(at('',60,350),TT(o),a,z,fx,'pan');
const big=(x,a,z,fs=88,fx='pop')=>E(at(`font-size:${fs}px`,-10,1090),x,a,z,fx,'c b');
const s0=()=>tb({x:[3,5]},'0.0','0.1')+big('<span class=o>空っぽ</span>まで数えた？','0.0','0.1',88,'none')
+tb({},'0.1','0.2')+big('6人の点数表','0.1','0.2')
+tb({},'0.2','0.3')+big('COUNT　<span class=y>3人</span>','0.2','0.3')+tb({m:[0,1,4]},'0.3','0.4')+big('<span class=y>数字だけ</span>　3人','0.3','0.4')
+tb({},'0.4','0.5')+big('COUNTA　<span class=y>4人</span>','0.4','0.5')+tb({m:[0,1,2,4]},'0.5','0.6')+big('文字も数える　4人','0.5','0.6')
+E(at('font-size:200px',-10,520),'<span class=y>実験</span>','0.6','0.7','pop','c b')+E(at('font-size:62px',-10,820),'別の列に、式で写すと？','0.6+.3','0.7','up','c b')
+tb({f:1,t:'写した列の式'},'0.7','0.8','up')+big('空なら空、と書いた式','0.7','0.8',76)
+tb({t:'写した列'},'0.8','0.9')+big('見た目は<span class=y>同じ</span>','0.8','0.9')
+tb({t:'写した列',m:[0,1,2,4],x:[3,5]},'0.9','0.10')+big('COUNTA　<span class=o>6人</span>','0.9','0.10',110)
+tb({f:1,t:'写した列の式',x:[3,5]},'0.10','0.11')+big('空に見えるのは<span class=o>式の結果</span>','0.10','0.11',76)
+tb({t:'写した列',m:[0,1,2,4]},'0.11','0.12')+big('数えたいのは <span class=y>4人</span>','0.11','0.12')
+E(at('font-size:128px',-10,400),'<span class=y>SUMPRODUCT</span>','0.12','0.13','pop','c b')+E(at('font-size:60px;line-height:1.75;padding:30px 44px',60,610,940),'=SUMPRODUCT(<br><span style="padding-left:44px">(<span style="color:#7FD6A8">C2:C7</span><span class=y>&lt;&gt;""</span>)*1</span><br>)','0.12+.3','0.13','up','fm')+E(at('font-size:58px;line-height:1.4',-10,1010),'<span class=y>&lt;&gt;""</span>　空ではない','0.12+.8','0.13','up','c b')
+tb({t:'写した列'},'0.13','0.14')+E(at('',340,520,400,380),bolt(240),'0.13','0.14','none','k nh','0.13+.08')
+tb({t:'写した列',m:[0,1,2,4]},'0.14','0.15')+big('SUMPRODUCT　<span class=y>4人</span>','0.14','0.15',82)
+E(at('',370,350,320,320),'<img src=pochi.svg width=320 height=320>','0.15','','pop')+E(at('font-size:58px;line-height:1.7',90,695),'数字だけ　　　<span class=y>COUNT</span><br>空以外　　　　<span class=y>COUNTA</span><br>式の空も除く　<span class=y>SUMPRODUCT</span>','0.15+.1','','up','b')+E(at('font-size:30px;line-height:1.6',-10,1095),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.15+.3','','up','c g');
const TITLE='Excel <span class=y>人数</span>が合わない';
