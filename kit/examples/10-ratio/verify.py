# 割合の平均(AVERAGE)と全体の割合(合計÷合計、SUMPRODUCT)を LibreOffice で計算し、pandas で照合
import subprocess,os
from openpyxl import Workbook,load_workbook
import pandas as pd
C={'最初':[(100,50),(900,90)],'人数そろえ':[(500,250),(500,50)],'先月':[(900,450),(100,10)],'今月':[(100,55),(900,108)]}
w=Workbook();w.remove(w.active)
for n,q in C.items():
    s=w.create_sheet(n);s.append(['店','来店','購入','購入率'])
    for i,(k,(a,b)) in enumerate(zip(('新宿','梅田'),q)):s.append([k,a,b,f'=C{i+2}/B{i+2}'])
    s['F1']='=AVERAGE(D2:D3)';s['F2']='=SUM(C2:C3)/SUM(B2:B3)';s['F3']='=SUMPRODUCT(D2:D3,B2:B3)/SUM(B2:B3)'
P=next(p for p in ('../../kit/data/sales_3600rows.xlsx','../../data/sales_3600rows.xlsx') if os.path.exists(p))
d=pd.read_excel(P);print(d.head(3),len(d));K=sorted(d['店舗'].unique());s=w.create_sheet('大');N=len(d)
s.append(['店','数量','売上'])
for r in d[['店舗','数量','売上']].itertuples(index=False):s.append([r[0],int(r[1]),int(r[2])])
for i,k in enumerate(K):
    r=i+2;s[f'E{r}']=k;s[f'F{r}']=f'=COUNTIF(A$2:A${N+1},E{r})';s[f'G{r}']=f'=SUMIF(A$2:A${N+1},E{r},C$2:C${N+1})';s[f'H{r}']=f'=G{r}/F{r}'
e=len(K)+1;s['J1']=f'=AVERAGE(H2:H{e})';s['J2']=f'=SUM(G2:G{e})/SUM(F2:F{e})';s['J3']=f'=SUMPRODUCT(H2:H{e},F2:F{e})/SUM(F2:F{e})'
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
x=load_workbook('calc/t.xlsx',data_only=True)
for n,q in C.items():
    v=[x[n][f'F{i}'].value for i in (1,2,3)];a=sum(b/a for a,b in q)/2;t=sum(b for _,b in q)/sum(a for a,_ in q);print(n,[x[n][f'D{i}'].value for i in (2,3)],v)
    assert abs(v[0]-a)<1e-9 and abs(v[1]-t)<1e-9 and abs(v[2]-t)<1e-9
s=x['大'];v=[s[f'J{i}'].value for i in (1,2,3)];g=d.groupby('店舗')['売上'];print(v,g.size().to_dict(),g.mean().round(1).to_dict())
assert abs(v[0]-g.mean().mean())<1e-6 and abs(v[1]-d['売上'].mean())<1e-6 and abs(v[2]-v[1])<1e-6;print('OK')
# 商品別にまとめると件数がそろわない
h=d.groupby('商品')['売上'];print('商品別',h.size().to_dict(),h.mean().round(0).to_dict(),'平均の平均',h.mean().mean(),'全体',d['売上'].mean())
