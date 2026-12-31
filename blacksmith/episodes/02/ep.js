// 02 刀だけじゃない。ヒント → 答え を4回くり返すクイズ型
const clue=(n,a,b)=>({d:3.8,cam:[1.3,1.42,n%2?70:-70,1400],hammer:1,item:'bar',heat:[1,1],hits:[.35,2.1],text(){jp('ヒント '+n,400,0,56,{w:400});jp(a,590,.35,84);en(b,690,.35,54)}});
const ans=(item,a,b)=>({d:3.4,cam:[1.05,1.14,0,1420],item,heat:[.85,.12],snd:[['boom',.05,.9],['clang',.05,.5]],text(){jp(a,590,.05,150,{w:700});en(b,715,.05,66)}});
const EPISODE={scenes:[
 {d:4.6,cam:[1.2,1.3,0,1420],item:'katana',heat:[.95,.7],hits:[],snd:[['boom',.1,.7],['clang',2.2,.8]],text(){jp('*鍛冶屋*が作るのは、',470,-1,84);jp('刀だけ？',650,2.2,130,{w:700});en('Do *blacksmiths* only make swords?',775,2.2,54)}},
 {d:4.2,cam:[1,1.07,0,1390],hammer:1,hits:[.3,2.2],snd:[['braam',.2,.5]],text(){jp('じつは、もっと身近なもの。',500,.3,76);jp('当ててみて。',650,2.2,100,{w:700});en('Guess what else they make.',765,2.2,56)}},
 clue(1,'階段で、手を添えるもの。','You hold it on the stairs.'),ans('handrail','手すり','Handrail'),
 clue(2,'夜の玄関を、照らすもの。','It lights the door at night.'),ans('lantern','ランタン','Lantern'),
 clue(3,'台所で、火にかけるもの。','It sits over the kitchen fire.'),ans('pan','フライパン','Frying pan'),
 clue(4,'家の前で、客を迎えるもの。','The first thing guests see.'),ans('gate','門扉','Gate'),
 {d:4.6,cam:[1.7,2.1,0,1340],item:'bar',heat:[.45,0],expo:.9,snd:[['pulse',.3,.8,3.6],['riser',1.1,.5,3.4]],text(){jp('形は、ぜんぶ違う。',500,.3,84);jp('でも、生まれは同じ。',630,1.9,84);en('Different shapes. One origin.',750,1.9,56)}},
 {d:4.6,big:1,cam:[1.1,1.02,0,1390],item:'bar',heat:[0,1],text(){hl('鉄',520,440);jp('一本の*鉄*から、始まる',885,1,72);en('It all starts with a bar of *iron*.',970,1,54)}},
 {d:4.8,cam:[1.05,1.12,0,1400],hammer:1,item:'bar',hits:[.3,.95,1.6,2.25],snd:[['boom',.3,.6]],text(){jp('暮らしの形を、鉄から作る',430,.3,72);hl('鍛冶屋',650,280,.95);en('*Blacksmiths* forge everyday life.',890,.95,54)}},
 {d:4.8,cam:[1.4,1.5,0,1400],item:'bar',heat:[.2,1],expo:.8,snd:[['braam',.9,.55],['boom',.9,.7]],text(){jp('次回',400,.2,64,{w:400});jp('鉄は、色で温度を語る。',560,.9,80,{w:700});en('Next: iron tells its heat by color.',665,.9,54);L('Blacksmith',540,830,58,Q,1.9,{c:KEY,w:900});L('鉄を打つ職人',540,905,48,Q,1.9,{c:WH})}},
]};
