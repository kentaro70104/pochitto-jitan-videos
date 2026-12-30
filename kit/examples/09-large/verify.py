# 上位3つの合計: LARGE と「3位以上」のSUMIF を比べる。同点と、3人未満も試す
import subprocess
from openpyxl import Workbook,load_workbook
A=[62,85,91,78,96,70];B=[85,85,91,78,96,70];C=[62,85]  # B=同点で3位が2人
w=Workbook();a=w.active
for c,L in zip('ABC',(A,B,C)):
    for i,v in enumerate(L):a[f'{c}{i+1}']=v
    r=f'{c}1:{c}6'
    a[f'{c}8']=f'=SUM(LARGE({r},{{1,2,3}}))';a[f'{c}9']=f'=SUMIF({r},">="&LARGE({r},3))';a[f'{c}10']=f'=COUNTIF({r},">="&LARGE({r},3))'
    for k in (1,2,3):a[f'{c}{10+k}']=f'=LARGE({r},{k})'
    a[f'{c}14']=f'=SUM(LARGE({r},1))'
    a[f'{c}15']=f'=SUM({r})'
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
s=load_workbook('calc/t.xlsx',data_only=True).active
for r in s.iter_rows(min_row=8,values_only=True):print(r)
for c,L in zip('AB',(A,B)):
    t=sorted(L,reverse=True);assert s[f'{c}8'].value==sum(t[:3]);assert s[f'{c}9'].value==sum(v for v in L if v>=t[2])
print('OK')
