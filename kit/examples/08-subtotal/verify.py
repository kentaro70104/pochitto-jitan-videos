# SUM と SUBTOTAL を LibreOffice で計算（フィルター／手で隠した行／小計の二重）。pandas で照合
import subprocess,os
from openpyxl import Workbook,load_workbook
import pandas as pd
D=[('仙台','抹茶ラテ',1040),('横浜','抹茶ラテ',2600),('仙台','サンドイッチ',640),('横浜','チーズケーキ',1120),('仙台','コーヒー',420),('横浜','サンドイッチ',1280)]
F=['=SUM(C2:C7)']+[f'=SUBTOTAL({n},C2:C7)' for n in (9,109,1,2,4,5)]
w=Workbook();w.remove(w.active)
def sheet(n,hide,flt=None):
    s=w.create_sheet(n);s.append(['店','商品','売上']);[s.append(r) for r in D]
    for i,f in enumerate(F):s.cell(1,5+i,f)
    if flt:s.auto_filter.ref='A1:C7';s.auto_filter.add_filter_column(0,[flt])
    for r in hide:s.row_dimensions[r].hidden=True
sheet('全部',[]);sheet('絞る',[3,5,7],'仙台');sheet('手で隠す',[4])
P=os.path.join(os.path.dirname(os.path.abspath(__file__)),'../../kit/data/sales_3600rows.xlsx')
if not os.path.exists(P):P='../../data/sales_3600rows.xlsx'
d=pd.read_excel(P);stores=sorted(d['店舗'].unique())
# 3600行: 店ごとに小計行を入れ、一番下で全部足す
def big(n,fn):
    s=w.create_sheet(n);r=2;s.append(['店','売上'])
    for k in stores:
        a=r
        for v in d.loc[d['店舗']==k,'売上']:s.cell(r,1,k);s.cell(r,2,int(v));r+=1
        s.cell(r,1,k+' 小計');s.cell(r,2,f'={fn[0]}B{a}:B{r-1})');r+=1
    s['D1']=f'={fn[1]}B2:B{r-1})';s['E1']=r-2
big('小計SUM',('SUM(','SUM('));big('小計SUBTOTAL',('SUBTOTAL(9,','SUBTOTAL(9,'));big('小計まぜる',('SUM(','SUBTOTAL(9,'))
s=w.create_sheet('大で絞る');s.append(['店','売上']);[s.append([a,int(b)]) for a,b in zip(d['店舗'],d['売上'])]
s['D1']='=SUM(B2:B3601)';s['E1']='=SUBTOTAL(9,B2:B3601)';s.auto_filter.ref='A1:B3601';s.auto_filter.add_filter_column(0,[stores[1]])
for i,k in enumerate(d['店舗']):
    if k!=stores[1]:s.row_dimensions[i+2].hidden=True
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
x=load_workbook('calc/t.xlsx',data_only=True)
p=pd.DataFrame(D,columns=['s','n','v']);S=p[p.s=='仙台'].v;H=p.drop(2).v
def st(v):return [v.sum(),v.mean(),len(v),v.max(),v.min()]
g={n:[x[n].cell(1,5+i).value for i in range(7)] for n in ('全部','絞る','手で隠す')}
print('SUM 9 109 平均1 個数2 最大4 最小5');[print(k,v) for k,v in g.items()]
T=p.v.sum();a=st(p.v);b=st(S)
R=lambda v:[round(z,6) for z in v]
assert R(g['全部'])==R([T,T,T,*a[1:]]);assert g['絞る']==[T,b[0],b[0],*b[1:]];assert g['手で隠す'][:3]==[T,T,H.sum()]
t=int(d['売上'].sum());q={n:x[n]['D1'].value for n in ('小計SUM','小計SUBTOTAL','小計まぜる')};print(q,'正しい合計',t,'行',x['小計SUM']['E1'].value)
assert q['小計SUM']==2*t and q['小計SUBTOTAL']==t and q['小計まぜる']==2*t
o=x['大で絞る'];print('大で絞る',stores[1],o['D1'].value,o['E1'].value);assert o['D1'].value==t and o['E1'].value==d.loc[d['店舗']==stores[1],'売上'].sum()
print('店',len(stores),'OK')
