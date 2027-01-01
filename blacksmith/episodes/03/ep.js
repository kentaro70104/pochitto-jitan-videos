// 03 色と温度。「いちばん熱い色は？」と問い、赤→橙→黄の順に明かす比較型
// 温度の帯: 左が低く右が高い。a〜bが今の色の範囲（℃）
const RD='#D8431A',OG='#FF8A1E',YL='#FFD873';
const gauge=(a,b)=>{const x=v=>140+(v-500)/800*800,k=eo((Q-.5)/.7),y=800;if(Q<.3)return;g.save();g.globalAlpha*=CL((Q-.3)/.3);
 const r=g.createLinearGradient(140,0,940,0);[[0,'#4A120A'],[.25,'#A82A10'],[.5,RD],[.7,OG],[.87,YL],[1,'#FFF0C8']].forEach(([p,c])=>r.addColorStop(p,c));
 RR(140,y,800,30,15,r);RR(x(a)-8,y-12,8+Math.max(20,(x(b)-x(a)+8)*k),54,27,null,WH,7);
 L('500℃',140,y+95,36,Q,.3,{al:'left',w:400,c:GY});L('1300℃',940,y+95,36,Q,.3,{al:'right',w:400,c:GY});g.restore()};
const tone=(name,a,b,jt,et,o)=>({d:4.2,cam:[1.45,1.55,0,1400],item:'bar',snd:[['boom',.05,.8],['clang',.05,.4]],...o,text(){L(name,540,480,210,Q,.05,{w:800});jp(jt,600,.3,76,{w:600});en(et,690,.3,50);gauge(a,b)}});
const glow=(y,c,t0)=>{if(Q<t0)return;g.save();g.globalAlpha*=CL((Q-t0)/.3);g.shadowColor=c;g.shadowBlur=60;RR(300,y,480,62,14,c);g.restore()};
const EPISODE={scenes:[
 {d:4.8,cam:[1.3,1.42,0,1400],item:'bar',heat:[.9,1],snd:[['boom',.1,.7],['pulse',.3,.6,4]],text(){jp('温度計がなかった時代、',430,-1,76);jp('*鍛冶屋*は鉄の熱さを',580,.7,80,{w:600});jp('どう知った？',735,.7,110,{w:700});en('No thermometer. How did *blacksmiths* know?',840,.9,50)}},
 {d:4.2,cam:[1,1.07,0,1390],hammer:1,hits:[.3,2.1],snd:[['braam',.2,.5]],text(){jp('手がかりは、光る色。',520,.3,88);en('They read the color of the glow.',630,.5,54)}},
 {d:5.2,cam:[1.05,1.1,0,1420],item:'none',heat:[.5,.5],expo:.8,snd:[['pulse',.2,.7,4.6],['riser',2,.45,3]],text(){jp('いちばん熱いのは、どれ？',380,.1,80,{w:700});en('Which one is the hottest?',465,.3,54);glow(570,YL,.9);glow(700,RD,1.3);glow(830,OG,1.7)}},
 {d:4.4,cam:[1.7,1.9,0,1360],item:'bar',heat:[0,.45],snd:[['riser',.6,.35,3.4]],text(){jp('冷たい*鉄*は、光らない。',470,.2,80);jp('500℃台で、かすかに赤く。',630,1.8,76);en('Near 500–600°C, a faint red appears.',735,1.8,50)}},
 tone('赤',700,950,'約700〜950℃','Red: about 700–950°C',{heat:[.5,.5]}),
 tone('橙',1000,1100,'約1000〜1100℃','Orange: about 1000–1100°C',{heat:[.74,.74]}),
 tone('黄',1100,1250,'約1100〜1250℃','Yellow: about 1100–1250°C',{d:4.6,big:1,heat:[1,1],snd:[]}),
 {d:4.4,cam:[1.2,1.28,0,1400],item:'bar',heat:[1,1],snd:[['boom',.2,.5]],text(){jp('正解は、黄色。',470,.1,110,{w:700});jp('赤より、黄色の*鉄*が熱い。',640,1.1,80);en('Yellow *iron* is hotter than red.',750,1.1,56)}},
 {d:5,cam:[1.5,1.7,0,1360],item:'bar',heat:[.7,.35],expo:.85,snd:[['pulse',.3,.6,4]],text(){jp('ただし、まわりの明るさで',450,.2,76);jp('色の見え方は変わる。',570,.2,76);en('Surrounding light changes how it looks.',675,.5,52);jp('温度は目安。資料により差があります。',830,1.6,42,{w:400});en('Approximate. Sources vary.',895,1.6,38)}},
 {d:4.8,cam:[1.05,1.12,0,1400],hammer:1,item:'bar',hits:[.3,.95,1.6,2.25],snd:[['boom',.3,.6]],text(){jp('色を読み、鉄を打つ',430,.3,76);hl('鍛冶屋',650,280,.95);en('*Blacksmiths* read heat with their eyes.',890,.95,54)}},
 {d:4.8,cam:[1.4,1.5,0,1400],item:'none',heat:[.3,.8],expo:.8,snd:[['braam',.9,.55],['boom',.9,.7]],text(){jp('次回',400,.2,64,{w:400});jp('金床の形には、理由がある。',560,.9,76,{w:700});en('Next: why an anvil has that shape.',665,.9,54);L('Blacksmith',540,830,58,Q,1.9,{c:KEY,w:900});L('鉄を打つ職人',540,905,48,Q,1.9,{c:WH})}},
]};
