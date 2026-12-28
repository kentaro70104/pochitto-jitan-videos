# COUNT / COUNTA / SUMPRODUCT を、空白・文字・空文字の式・空白文字で比べる
import subprocess
from openpyxl import Workbook,load_workbook
N=['佐藤','鈴木','高橋','田中','伊藤','渡辺'];V=[80,95,'欠席',None,70,None]
cases={'元':V,'式で空':[80,95,'欠席','=""',70,'=""'],'スペース':[80,95,'欠席',' ',70,None],'文字の数':[80,'95','欠席',None,70,None],'IF式':['=IF(H2="","",H2)']+[f'=IF(H{r}="","",H{r})' for r in range(3,8)]}
w=Workbook();a=w.active
F=['=COUNT({r})','=COUNTA({r})','=SUMPRODUCT(({r}<>"")*1)','=COUNTBLANK({r})','=ROWS({r})-COUNTBLANK({r})']
for j,v in enumerate(V):a[f'H{j+2}']=v
for i,(n,v) in enumerate(cases.items()):
    c=chr(66+i);a[c+'1']=n
    for j,x in enumerate(v):
        a[f'{c}{j+2}']=x
    for k,f in enumerate(F):a[f'{c}{10+k}']=f.format(r=f'{c}2:{c}7')
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
r=load_workbook('calc/t.xlsx',data_only=True).active;R={}
for i,n in enumerate(cases):R[n]=[r[f'{chr(66+i)}{10+k}'].value for k in range(5)];print(n,R[n])
assert R['元'][:3]==[sum(isinstance(x,int) for x in V),sum(x is not None for x in V),4]
assert R['式で空'][:3]==R['IF式'][:3]==[3,6,4] and R['文字の数'][:2]==[2,4];print('OK')
