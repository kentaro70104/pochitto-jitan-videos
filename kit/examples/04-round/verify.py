# 表示を丸めただけの合計 / 行ごとROUND / 合計だけROUND を LibreOffice で計算し、分数(Fraction)の計算と照合
import subprocess,math
from fractions import Fraction as F
from openpyxl import Workbook,load_workbook
import pandas as pd
P=[98,118,138,158];K=['ノート','ペン','ふせん','クリップ']
d=pd.read_excel('../../data/sales_3600rows.xlsx');V=[int(x) for x in d['売上']]
w=Workbook();a=w.active;a.title='小';a.append(['品','定価','割引後','ROUND','UP','DOWN','=表示?','ROUND=?'])
for i,(k,p) in enumerate(zip(K,P)):
    r=i+2;a.append([k,p,f'=B{r}*0.85',f'=ROUND(B{r}*0.85,0)',f'=ROUNDUP(B{r}*0.85,0)',f'=ROUNDDOWN(B{r}*0.85,0)',f'=C{r}=ROUND(C{r},0)',f'=D{r}=ROUND(C{r},0)']);a[f'C{r}'].number_format='#,##0'
a.append(['計']+[f'=SUM({c}2:{c}5)' for c in 'BCDEF']);a['C6'].number_format='#,##0'
a['A8']='=ROUND(SUM(C2:C5),0)';a['A9']='=C2=83';a['A10']='=D2=83';a['A11']='=TEXT(C2,"#,##0")';a['A12']='=TEXT(C6,"#,##0")';a['A13']='=ROUND(83.3,1)';a['A14']='=ROUND(1234,-2)'
b=w.create_sheet('大');b.append(['売上','割引後','ROUND','DOWN','UP'])
for i,v in enumerate(V):
    r=i+2;b.append([v,f'=A{r}*0.97',f'=ROUND(A{r}*0.97,0)',f'=ROUNDDOWN(A{r}*0.97,0)',f'=ROUNDUP(A{r}*0.97,0)'])
n=len(V)+1
for j,c in enumerate('ABCDE'):b[f'G{j+1}']=f'=SUM({c}2:{c}{n})'
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
x=load_workbook('calc/t.xlsx',data_only=True);s=x['小'];g=[x['大'][f'G{j}'].value for j in range(1,6)]
for r in s.iter_rows(values_only=True):print(r)
hu=lambda q:math.floor(q+F(1,2))
q=[F(p*85,100) for p in P];Q=[F(v*97,100) for v in V]
assert abs(s['C6'].value-float(sum(q)))<1e-6 and s['D6'].value==sum(map(hu,q))==434 and s['A8'].value==hu(sum(q))==435
e=[sum(V),float(sum(Q)),sum(map(hu,Q)),sum(map(math.floor,Q)),sum(map(math.ceil,Q))]
print('大 LO ',g);print('大 検算',e);assert all(abs(i-j)<1e-3 for i,j in zip(g,e));print('OK')
