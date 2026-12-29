# 頭の0: CSVで開いたとき / 表示形式0000 / TEXT を LibreOffice で比べる
import subprocess
from openpyxl import Workbook,load_workbook
open('z.csv','w').write('番号\n0012\n0305\n0007\n1240\n');so=lambda f:subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc',f],capture_output=True)
so('z.csv');print('CSVを開いた値',[c.value for c in load_workbook('calc/z.xlsx').active['A']])
N=[12,305,7,1240];w=Workbook();a=w.active
for i,n in enumerate(N):
    r=i+1;a[f'A{r}']=n;a[f'A{r}'].number_format='0000'
    a[f'B{r}']=f'="A-"&A{r}';a[f'C{r}']=f'=TEXT(A{r},"0000")';a[f'D{r}']=f'="A-"&TEXT(A{r},"0000")';a[f'E{r}']=f'=LEN(C{r})';a[f'F{r}']=f'=C{r}=A{r}';a[f'G{r}']=f'=LEN(A{r})'
a['A6']='=SUM(A1:A4)';a['C6']='=SUM(C1:C4)';a['A7']=12345;a['C7']='=TEXT(A7,"0000")'
w.save('t.xlsx');so('t.xlsx')
s=load_workbook('calc/t.xlsx',data_only=True).active
for r in s.iter_rows(values_only=True):print(r)
for i,n in enumerate(N):assert s[f'C{i+1}'].value==f'{n:04d}' and s[f'B{i+1}'].value==f'A-{n}' and s[f'D{i+1}'].value==f'A-{n:04d}'
assert s['A6'].value==sum(N) and s['C6'].value==0;print('OK')
