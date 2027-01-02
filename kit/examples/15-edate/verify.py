# EDATE を「前の答えから」と「最初の日から」で 12か月分計算し、Python と照合
import subprocess,calendar,datetime as D
from openpyxl import Workbook,load_workbook
d=D.date
def e(a,n):
    y,m=divmod(a.month-1+n,12);y+=a.year;return d(y,m+1,min(a.day,calendar.monthrange(y,m+1)[1]))
w=Workbook();s=w.active
from openpyxl.utils import get_column_letter as L
A=[d(2027,1,1)+D.timedelta(i) for i in range(365)]
for i,a in enumerate(A,1):
    s.append([a]+[f'=EDATE({L(k)}{i},1)' for k in range(1,13)]+[f'=EDATE($A{i},{k})' for k in range(1,13)]+[f'=EOMONTH($A{i},{k})' for k in range(1,13)])
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
B=d(1899,12,30);f=lambda x:x.date() if hasattr(x,'date') else B+D.timedelta(int(x))
R=[[f(c) for c in r] for r in load_workbook('calc/t.xlsx',data_only=True).active.iter_rows(values_only=True)]
bad=[]
for a,r in zip(A,R):
    c=a
    for k in range(1,13):
        c=e(c,1);assert r[k]==c and r[12+k]==e(a,k);z=e(a.replace(day=1),k);assert r[24+k]==z.replace(day=calendar.monthrange(z.year,z.month)[1])
    if r[1:13]!=r[13:25]:bad.append(a)
i=A.index(d(2027,1,31));print('つなぐ',*R[i][1:7]);print('最初から',*R[i][13:19]);print('EOMONTH',*R[i][25:31])
j=A.index(d(2027,2,28));print('2/28から EDATE',*R[j][13:16],'EOMONTH',*R[j][25:28])
import collections;print('ずれる始まりの日',len(bad),collections.Counter(x.day for x in bad));print('29〜31日始まりの数',sum(a.day>28 for a in A))
