// 店の表。r=[来店,購入,率]の2行。o.t 合計行[来店,購入,率], o.m/o.x 色を付けるマス 'r行c列'（行2は合計）, o.w 幅 o.h 高さ o.s 文字
const CT=(r,o={})=>{const st=`height:${o.h||120}px;padding:0 24px`,k=(i,j)=>{const q=i+''+j;return (o.m||[]).includes(q)?';background:#FFE3A6':(o.x||[]).includes(q)?';background:#FFD0C2':''};
const row=(n,q,i,T)=>`<tr><${T} style="${st}">${n}</${T}>${q.map((c,j)=>`<${T} style="${st};text-align:right${k(i,j)}">${c}</${T}>`).join('')}</tr>`;
return `<table style="width:${o.w||880}px;font-size:${o.s||52}px"><tr>${['店','来店','購入','購入率'].map((c,j)=>`<th style="${st}${j?';text-align:right':''}">${c}</th>`).join('')}</tr>${row('新宿',r[0],0,'td')}${row('梅田',r[1],1,'td')}${o.t?row(o.l||'全体',o.t,2,'th'):''}</table>`};
const KA=[['100','50','50%'],['900','90','10%']],KE=[['500','250','50%'],['500','50','10%']],SG=[['900','450','50%'],['100','10','10%']],KG=[['100','55','55%'],['900','108','12%']];
