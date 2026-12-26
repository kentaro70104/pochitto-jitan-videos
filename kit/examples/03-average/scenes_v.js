const DY=['月','火','水','木','金'],V=[12000,15000,null,9000,14000];
const TT=(mid,avg,o={})=>`<table style="width:100%;font-size:50px"><tr><th style="height:80px">曜日</th><th>${o.h||'売上'}</th></tr>${DY.map((d,i)=>`<tr><td style="height:80px" class="${i==2&&o.m?'m':''}">${d}</td><td class="r ${i==2&&o.m?'m':''}">${i==2?mid:V[i].toLocaleString()}</td></tr>`).join('')}<tr><th style="height:80px">合計</th><th style="text-align:right">50,000</th></tr><tr><th class="${o.a?'m':''}" style="height:88px">平均</th><th class="${o.a?'m':''}" style="text-align:right">${avg}</th></tr></table>`;
const tl=(h,a,z,fx='none')=>E(at('',60,360,440),h,a,z,fx,'pan'),tr=(h,a,z,fx='none')=>E(at('',540,360,440),h,a,z,fx,'pan');
const big=(x,a,z,fs=84)=>E(at(`font-size:${fs}px`,-20,1120),x,a,z,'pop','c b');
const mid=(h,a,z,fx='none')=>E(at('',300,360,440),h,a,z,fx,'pan');
const one=(h,a,z,fx='none')=>E(at('',60,360,440),h,a,z,fx,'pan');
const s0=()=>tl(TT('　','12,500',{a:1}),'0.0','0.1')+tr(TT('0','10,000',{a:1}),'0.0','0.1')+big('平均が<span class=y>違う</span>？','0.0','0.1',100)
+tl(TT('　','12,500'),'0.1','0.2')+tr(TT('0','10,000'),'0.1','0.2')+big('合計は <span class=y>同じ 50,000</span>','0.1','0.2')
+tl(TT('　','12,500',{a:1}),'0.2','0.3')+tr(TT('0','10,000',{a:1}),'0.2','0.3')+big('平均の差 <span class=o>2,500円</span>','0.2','0.3')
+tl(TT('　','12,500',{m:1}),'0.3','0.5')+tr(TT('0','10,000',{m:1}),'0.3','0.5')+big('休みの<span class=y>水曜日</span>','0.3','0.4')+E(at('font-size:84px;text-align:center',60,1120,440),'<span class=y>空白</span>','0.4','0.5','pop','b')+E(at('font-size:84px;text-align:center',540,1120,440),'<span class=o>0</span>','0.4+.5','0.5','pop','b')
+tl(TT('　','12,500',{m:1,a:1}),'0.5','0.7')+tr(TT('0','10,000',{m:1,a:1}),'0.5','0.7')
+E(at('font-size:62px;text-align:center;line-height:1.3',60,1125,440),'50,000÷<span class=y>4日</span>','0.5+.3','0.7','pop','b')+E(at('font-size:62px;text-align:center;line-height:1.3',540,1125,440),'50,000÷<span class=o>5日</span>','0.6','0.7','pop','b')
+one(TT('0','10,000',{m:1}),'0.7','0.8','up')+E(at('font-size:210px;text-align:center',540,560,440),'<span class=o>？</span>','0.7+.3','0.8','pop','b')+big('実験　<span class=y>0を隠す</span>','0.7','0.8')
+one(TT('0','10,000',{m:1}),'0.8','0.8+.8')+one(TT('　','10,000',{m:1}),'0.8+.8','0.9')+one(TT('　','10,000',{m:1,a:1}),'0.9','0.11')
+E(at('font-size:44px;line-height:1.5',545,400,440),'<span class=g>表示形式</span>','0.8','0.11','up','b')+E(at('font-size:38px;padding:22px 24px',540,480,440),'#,##0;-#,##0;','0.8+.2','0.11','up','fm')+E(at('font-size:38px;line-height:1.5',545,590),'最後の ; の後ろが空<br>＝ 0 は何も出さない','0.8+.5','0.11','up','g')
+big('見えるのは<span class=y>空白</span>','0.8+.8','0.9')+E(at('font-size:58px;line-height:1.35;text-align:center',540,800,440),'平均は<br><span class=o>10,000 のまま</span>','0.9+.4','0.11','pop','b')+big('中身は <span class=o>0 のまま</span>','0.10','0.11')
+E(at('font-size:124px',-20,420),'<span class=y>AVERAGEIF</span>','0.11','0.13','pop','c b')+E(at('font-size:50px',-20,590),'条件に合うものだけで、平均','0.11+.3','0.13','up','c g')
+E(at('font-size:54px;line-height:1.8;padding:30px 44px',60,720,920),'=AVERAGEIF(<br><span style="color:#7FD6A8;padding-left:44px">B2:B6</span>,<br><span class=y style="padding-left:44px" >"&lt;&gt;0"</span><br>)','0.11+.5','0.13','up','fm')
+E(at('font-size:60px',560,938),'← <span class=y>0 以外</span>','0.12','0.13','up','b')
+mid(TT('0','10,000',{m:1}),'0.13','0.13+.3')+mid(TT('0','12,500',{m:1,a:1}),'0.13+.3','0.15')+E(at('',340,560,360,340),bolt(220),'0.13','0.14','none','k nh','0.13+.08')+big('0 が残っていても <span class=y>12,500</span>','0.14','0.15',76)
+E(at('padding:36px 44px',60,400,920,330),'<div class=b style="font-size:60px">営業したけど、売れない日</div><div class=b style="font-size:130px;color:#C94F00">0</div>','0.15','0.16','up','pan')
+E(at('padding:36px 44px',60,790,920,330),'<div class=b style="font-size:60px">そもそも休みの日</div><div class=b style="font-size:110px;margin-top:14px">空白</div>','0.15+.9','0.16','up','pan')
+E(at('',350,370,340,340),'<img src=pochi.svg width=340 height=340>','0.16','','pop')+E(at('font-size:100px',-20,760),'休みは <span class=y>空白</span>','0.16','','up','c b')+E(at('font-size:62px',-20,900),'0 を除くなら <span class=y>AVERAGEIF</span>','0.16+.2','','up','c b')+E(at('font-size:32px;line-height:1.6',-20,1060),'音声 VOICEVOX:春日部つむぎ ／ データは架空<br>画面は図解 ／ LibreOfficeで計算を確認','0.16+.3','','up','c g');
const TITLE='Excel <span class=y>平均</span>の落とし穴';
