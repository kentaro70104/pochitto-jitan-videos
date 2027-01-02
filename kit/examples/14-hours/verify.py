# 時間の合計・時給・夜勤を LibreOffice で計算し、Python の timedelta と照合。表示は CSV に書き出した見た目で確かめる
import subprocess,csv,glob
from datetime import time,timedelta as D
from openpyxl import Workbook,load_workbook
w=Workbook();s=w.active;s.title='a'
H=[(8,0),(9,30),(7,45),(8,15),(7,0)]
s.append(['曜日','時間'])
for d,(h,m) in zip('月火水木金',H):s.append([d,time(h,m)]);s.cell(s.max_row,2).number_format='h:mm'
def put(c,f,n='General'):s[c]=f;s[c].number_format=n
put('B7','=SUM(B2:B6)','h:mm');put('B8','=SUM(B2:B6)','[h]:mm');put('B9','=SUM(B2:B6)','0.0000')
put('B10','=B7*1200','#,##0');put('B11','=B7*24*1200','#,##0');put('B12','=B7*24','0.0')
# 8時間を n 日足す
for n in range(1,32):
    r=20+n;put(f'A{r}',n);put(f'B{r}','='+'+'.join(['TIME(8,0,0)']*n),'h:mm');put(f'C{r}',f'=B{r}','[h]:mm')
# 夜勤
N=[((22,0),(5,0)),((21,30),(6,15)),((9,0),(17,30)),((23,0),(0,30)),((18,0),(2,45))]
for i,(a,b) in enumerate(N):
    r=60+i
    for c,v in zip('AB',(a,b)):s[f'{c}{r}']=time(*v);s[f'{c}{r}'].number_format='h:mm'
    put(f'C{r}',f'=(B{r}-A{r})*24','0.00');put(f'D{r}',f'=MOD(B{r}-A{r},1)','[h]:mm');put(f'E{r}',f'=MOD(B{r}-A{r},1)*24','0.00')
# 出勤×退勤 15分きざみ 96×96 通りで MOD を確かめる
t=w.create_sheet('b')
for i in range(96):
    for j in range(96):t.append([i/96,j/96,f'=MOD(B{i*96+j+1}-A{i*96+j+1},1)*24',f'=(B{i*96+j+1}-A{i*96+j+1})*24'])
w.save('t.xlsx')
subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
# 表示の書式の見た目は、A〜C列だけの小さな表を PDF にして読み取る
w.remove(t);w.save('p.xlsx');subprocess.run(['soffice','--headless','--convert-to','pdf','--outdir','calc','p.xlsx'],capture_output=True)
X=subprocess.run(['pdftotext','-layout','calc/p.pdf','-'],capture_output=True,text=True).stdout.split('\n');X=[l.split() for l in X if l.strip()]
v=load_workbook('calc/t.xlsx',data_only=True);print(X)
x1=[l[0] for l in X[6:12]];K={f'B{7+i}':q for i,q in enumerate(x1)};[K.update({f'B{20+int(l[0])}':l[1],f'C{20+int(l[0])}':l[2]}) for l in X[12:43]];[K.update({f'{c}{60+i}':l[2+j] for j,c in enumerate('CDE')}) for i,l in enumerate(X[43:48])];S=lambda c:K[c]
T=sum((D(hours=h,minutes=m) for h,m in H),D());hr=T.total_seconds()/3600
print('実際の合計',T,hr);[print(c,S(c)) for c in ('B7','B8','B9','B10','B11','B12')]
assert S('B7')=='16:30' and S('B8')=='40:30' and float(S('B12'))==hr and S('B11').replace(',','')==str(int(hr*1200))and S('B10').replace(',','')==str(int(hr/24*1200))
for n in range(1,32):
    r=20+n;a,b=S(f'B{r}'),S(f'C{r}');ok=(a==f'{n*8%24}:00' and b==f'{n*8}:00');assert ok,(n,a,b)
    if n in(1,2,3,4,5,20,21):print(n,'日',a,b)
for i,(a,b) in enumerate(N):print(a,b,[S(f'{c}{60+i}') for c in 'CDE'])
bad=neg=0
for i,r in enumerate(v['b'].iter_rows(values_only=True)):
    a,b=divmod(i,96);e=((b-a)%96)/4;x=r[2]%24 if abs(r[2]-24)<1e-6 else r[2];bad+=abs(x-e)>1e-6;neg+=r[3]<-1e-9;zz=0
print('96×96',9216,'不一致',bad,'引き算だけだとマイナス',neg);assert not bad;print('OK')
