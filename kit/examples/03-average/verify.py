# AVERAGE: 空白 / 0 / 文字 / 0を隠した表示 で平均がどう変わるか。LibreOfficeで計算し、手計算と照合
import subprocess,os,statistics as st
from openpyxl import Workbook,load_workbook
B=[12000,15000,None,9000,14000]
cases={'空白':(None,None),'ゼロ':(0,None),'ハイフン':('-',None),'休み':('休み',None),'0を隠す':(0,'#,##0;-#,##0;'),'空文字の式':('=""',None),'文字の0':('0',None)}
w=Workbook();a=w.active
F=['=SUM({r})','=AVERAGE({r})','=AVERAGEIF({r},"<>0")','=AVERAGEIF({r},">0")','=COUNT({r})','=TEXT({c}4,"#,##0;-#,##0;")']
for i,(n,(v,f)) in enumerate(cases.items()):
    c=chr(66+i);a[c+'1']=n
    for j,x in enumerate(B):a[f'{c}{j+2}']=v if j==2 else x
    if f:a[c+'4'].number_format=f
    for k,q in enumerate(F):a[f'{c}{10+k}']=q.format(r=f'{c}2:{c}6',c=c)
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
r=load_workbook('calc/t.xlsx',data_only=True).active
for i,(n,(v,f)) in enumerate(cases.items()):
    c=chr(66+i);g=[r[f'{c}{10+k}'].value for k in range(6)]
    nums=[x for x in [*B[:2],v,*B[3:]] if isinstance(x,int)];nz=[x for x in nums if x]
    assert g[0]==sum(nums) and g[1]==st.mean(nums) and g[2]==g[3]==st.mean(nz) and g[4]==len(nums),(n,g)
    print(n,g)
print('OK')
subprocess.run(['soffice','--headless','--convert-to','pdf','t.xlsx'],capture_output=True);subprocess.run('pdftotext -layout t.pdf - | head -12',shell=True)
