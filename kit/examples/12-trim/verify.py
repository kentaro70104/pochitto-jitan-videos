# LibreOffice の ASC は全角の空白を変えないので、SUBSTITUTE で明示する
# 見えない空白・全角で一致しない問題を LibreOffice で計算し、Python の文字処理と照合
import subprocess,os,unicodedata as U
from openpyxl import Workbook,load_workbook
import pandas as pd
A=['A-101','A-101 ','A-101\u3000','Ａ-101','A-101\u00a0'];Q=[3,2,4,1,5]
w=Workbook();s=w.active;s.title='小';s.append(['商品番号','数量','文字数','直した番号','直した番号2','最後の文字','TRIMだけ'])
for i,(a,q) in enumerate(zip(A,Q),2):s.append([a,q,f'=LEN(A{i})',f'=TRIM(SUBSTITUTE(ASC(A{i}),"　"," "))',f'=TRIM(SUBSTITUTE(SUBSTITUTE(ASC(A{i}),"　"," "),_xlfn.UNICHAR(160)," "))',f'=_xlfn.UNICODE(RIGHT(A{i}))',f'=LEN(D{i})'])
for i,c in enumerate('ADE',1):s[f'I{i}']=f'=COUNTIF({c}2:{c}6,"A-101")';s[f'J{i}']=f'=SUMIF({c}2:{c}6,"A-101",B2:B6)'
k=w.create_sheet('カナ')
for i,a in enumerate(['カフェラテ','抹茶ラテ','カフェラテ '],2):k[f'A{i}']=a;k[f'B{i}']=f'=TRIM(ASC(A{i}))'
k['D1']='=COUNTIF(A2:A4,"カフェラテ")';k['D2']='=COUNTIF(B2:B4,"カフェラテ")';k['D3']='=COUNTIF(B2:B4,TRIM(ASC("カフェラテ")))'
P=next(p for p in ('../../kit/data/sales_3600rows.xlsx','../../data/sales_3600rows.xlsx') if os.path.exists(p))
d=pd.read_excel(P);N=len(d);b=w.create_sheet('大');b.append(['商品','売上','直した商品'])
d['汚']=[p+' ' if i%10==9 else p for i,p in enumerate(d['商品'])]
for i,(p,v) in enumerate(zip(d['汚'],d['売上']),2):b.append([p,int(v),f'=TRIM(A{i})'])
G=sorted(d['商品'].unique())
for i,p in enumerate(G,2):b[f'E{i}']=p;b[f'F{i}']=f'=SUMIF(A$2:A${N+1},E{i},B$2:B${N+1})';b[f'G{i}']=f'=SUMIF(C$2:C${N+1},E{i},B$2:B${N+1})'
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
x=load_workbook('calc/t.xlsx',data_only=True)
for r in x['小'].iter_rows(values_only=True):print([ascii(c) if isinstance(c,str) else c for c in r])
print([[repr(c) for c in r] for r in x['カナ'].iter_rows(values_only=True)])
s=x['小'];I=[(s[f'I{i}'].value,s[f'J{i}'].value) for i in (1,2,3)]
f=[lambda a:a,lambda a:U.normalize('NFKC',a) .strip(' ') if '\u00a0' not in a else a,lambda a:U.normalize('NFKC',a).strip()]
E=[(sum(g(a)=='A-101' for a in A),sum(q for a,q in zip(A,Q) if g(a)=='A-101')) for g in f];print(I,E);assert I==E
assert [s[f'C{i}'].value for i in range(2,7)]==[len(a) for a in A] and [s[f'F{i}'].value for i in range(2,7)]==[ord(a[-1]) for a in A]
b=x['大'];T=0
for i,p in enumerate(G,2):
    r=(b[f'F{i}'].value,b[f'G{i}'].value);e=(d[d['汚']==p]['売上'].sum(),d[d['商品']==p]['売上'].sum());print(p,r,r[1]-r[0]);assert r==e;T+=r[1]-r[0]
print('空白を付けた行',sum(d['汚']!=d['商品']),'全部の漏れ',T,'全体',d['売上'].sum(),'OK')
