import subprocess
from openpyxl import Workbook,load_workbook
import pandas as pd
d=pd.read_excel('../../data/sales_3600rows.xlsx');d['店舗']=d['店舗'].str[3:]
S=list(dict.fromkeys(d['店舗']));P=list(dict.fromkeys(d['商品']))
def make(fn,f,mut=None):
    w=Workbook();a=w.active;a.title='データ';a.append(['店舗','商品','売上'])
    rows=[[r['店舗'],r['商品'],int(r['売上'])] for _,r in d.iterrows()]
    if mut:mut(rows)
    for r in rows:a.append(r)
    b=w.create_sheet('集計');b.append(['']+P)
    for i,s in enumerate(S):b.append([s]+[f(i+2,j) for j in range(len(P))])
    w.save(fn);import os;os.makedirs('calc',exist_ok=True);subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc',fn],capture_output=True)
    return [[c.value for c in r] for r in load_workbook('calc/'+fn,data_only=True)['集計'].iter_rows()]
C='BCDEF'
ok=lambda r,j:f"=SUMIFS(データ!$C:$C,データ!$A:$A,$A{r},データ!$B:$B,{C[j]}$1)"
t=make('ok.xlsx',ok);pv=d.pivot_table(index='店舗',columns='商品',values='売上',aggfunc='sum')
print('match',all(t[i+1][j+1]==pv.loc[S[i],P[j]] for i in range(12) for j in range(5)),'total',sum(sum(r[1:]) for r in t[1:]),d['売上'].sum())
for r in t[:4]+t[-1:]:print(r)
# no $: relative refs filled from B2
def bad(r,j):
    sh=lambda c:chr(ord(c)+j)
    return f"=SUMIFS(データ!$C:$C,データ!$A:$A,{sh('A')}{r},データ!$B:$B,{sh('B')}{r-1})"
print('no$',make('bad.xlsx',bad)[1:4])
def sp(rows):
    for r in rows:
        if r[0]=='札幌店' and r[1]=='抹茶ラテ':r[1]='抹茶ラテ '
print('space',make('sp.xlsx',ok,sp)[1])
def tx(rows):
    n=0
    for r in rows:
        if r[0]=='札幌店' and r[1]=='抹茶ラテ' and n<20:r[2]=str(r[2]);n+=1
print('text',make('tx.xlsx',ok,tx)[1])
def nod(r,j):
    sh=lambda c:chr(ord(c)+j)
    return f"=SUMIFS(データ!{sh('C')}:{sh('C')},データ!{sh('A')}:{sh('A')},{sh('A')}{r},データ!{sh('B')}:{sh('B')},{sh('B')}{r-1})"
n=make('nod.xlsx',nod);print('NO$ nonzero',sum(1 for r in n[1:] for c in r[1:] if c),n[1])
import json;json.dump(dict(P=P,S=S,ok=t[1:],bad=n[1:]),open('sum.json','w'),ensure_ascii=False)
