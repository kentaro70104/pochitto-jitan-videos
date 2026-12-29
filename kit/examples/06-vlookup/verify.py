# 並びを崩した表では、LibreOfficeと自作の二分探索の結果が違ってよい（実装しだい。★が3つ出るのは想定どおり）
# VLOOKUPの4つ目を省いた場合と FALSE を LibreOffice で計算し、二分探索の自作コードと pandas で照合
import subprocess
from openpyxl import Workbook,load_workbook
import pandas as pd
M=[(101,'抹茶ラテ',520),(103,'チーズケーキ',560),(104,'ブレンドコーヒー',420),(107,'サンドイッチ',640)]
U=[M[3],M[0],M[2],M[1]]  # 並びを崩した表
O=[103,105,101,107]
def binsearch(t,k):  # 近似一致のよくある実装
    lo,hi,b=0,len(t)-1,None
    while lo<=hi:
        m=(lo+hi)//2
        if t[m][0]<=k:b=t[m][2];lo=m+1
        else:hi=m-1
    return '#N/A' if b is None else b
def exact(t,k):return next((r[2] for r in t if r[0]==k),'#N/A')
w=Workbook();a=w.active;a.title='小'
def put(s,t,c0):
    for i,r in enumerate(t):
        for j,v in enumerate(r):s.cell(i+2,c0+j,v)
put(a,M,1);put(a,U,5)
for i,k in enumerate(O):
    r=i+2;a[f'I{r}']=k
    a[f'J{r}']=f'=VLOOKUP(I{r},$A$2:$C$5,3)';a[f'K{r}']=f'=VLOOKUP(I{r},$A$2:$C$5,3,FALSE)'
    a[f'L{r}']=f'=VLOOKUP(I{r},$E$2:$G$5,3)';a[f'M{r}']=f'=VLOOKUP(I{r},$E$2:$G$5,3,FALSE)';a[f'N{r}']=f'=VLOOKUP(I{r},$A$2:$C$5,3,TRUE)'
# 段階表: 点数→評価
G=[(0,'C'),(60,'B'),(80,'A')];S=[59,60,79,80,100]
for i,g in enumerate(G):a[f'P{i+2}'],a[f'Q{i+2}']=g
for i,s in enumerate(S):a[f'R{i+2}']=s;a[f'S{i+2}']=f'=VLOOKUP(R{i+2},$P$2:$Q$4,2)';a[f'T{i+2}']=f'=VLOOKUP(R{i+2},$P$2:$Q$4,2,FALSE)'
# 3600行: 値段表から105カフェラテだけ登録漏れ（並びは番号順のまま）
d=pd.read_excel('../../data/sales_3600rows.xlsx');C={n:c for c,n,_ in M}|{'カフェラテ':105}
b=w.create_sheet('大');put(b,M,1)
for i,(n,q,v) in enumerate(zip(d['商品'],d['数量'],d['売上'])):
    r=i+2;b[f'I{r}']=C[n];b[f'J{r}']=int(q);b[f'K{r}']=int(v);b[f'L{r}']=f'=VLOOKUP(I{r},$A$2:$C$5,3)';b[f'M{r}']=f'=VLOOKUP(I{r},$A$2:$C$5,3,FALSE)'
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
x=load_workbook('calc/t.xlsx',data_only=True);s=x['小']
for i,k in enumerate(O):
    g=[s[f'{c}{i+2}'].value for c in 'JKLMN'];e=[binsearch(M,k),exact(M,k),binsearch(U,k),exact(U,k),binsearch(M,k)]
    print(k,'整列/省略 整列/FALSE 崩し/省略 崩し/FALSE 整列/TRUE',g,'検算',e,'OK' if g==e else '★不一致')
print('評価',[(s[f'R{i}'].value,s[f'S{i}'].value,s[f'T{i}'].value) for i in range(2,7)])
rows=[[c.value for c in r] for r in x['大'].iter_rows(min_row=2,max_row=len(d)+1,min_col=9,max_col=13)]
z=pd.DataFrame(rows,columns=['code','q','sales','omit','exact']);bs=[binsearch(M,k) for k in z.code]
assert list(z.omit)==bs and [str(e) for e in z.exact]==[str(exact(M,k)) for k in z.code]
bad=(z.omit*z.q!=z.sales);t=int((z.omit*z.q).sum())
print('行数',len(z),'省略: エラー',(z.omit=='#N/A').sum(),'違う値段の行',bad.sum(),'合計',t,'正しい合計',z.sales.sum(),'ずれ',t-z.sales.sum(),'FALSE: エラー',(z.exact=='#N/A').sum(),'エラー以外の行は正しい',all(e*q==v for e,q,v in zip(z.exact,z.q,z.sales) if e!='#N/A'))
