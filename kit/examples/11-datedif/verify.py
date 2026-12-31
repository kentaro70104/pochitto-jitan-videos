# DATEDIF の月数。終わりの日に1を足す場合も LibreOffice で計算し、Python の数え方と照合
import subprocess,datetime as D,calendar
from openpyxl import Workbook,load_workbook
d=D.date
def m(a,b):return (b.year-a.year)*12+b.month-a.month-(b.day<a.day)
Q=[(d(2027,1,1),d(2027,3,31)),(d(2027,1,1),d(2027,4,1)),(d(2027,1,31),d(2027,2,28)),(d(2027,1,31),d(2027,3,1)),(d(2027,1,31),d(2027,4,30)),(d(2027,4,1),d(2028,3,31)),(d(2027,1,15),d(2027,4,14)),(d(2027,1,15),d(2027,4,15))]
n=len(Q);o=d(2027,1,1)
# 2027年の毎日を始まりにして、12か月先までの「月末まで」を試す
for i in range(365):
    a=o+D.timedelta(i)
    for k in range(12):
        y,z=divmod(a.month-1+k,12);b=d(a.year+y,z+1,calendar.monthrange(a.year+y,z+1)[1]);Q.append((a,b))
w=Workbook();s=w.active
for i,(a,b) in enumerate(Q,1):s.append([a,b,f'=DATEDIF(A{i},B{i},"m")',f'=DATEDIF(A{i},B{i}+1,"m")'])
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
R=[r[2:4] for r in load_workbook('calc/t.xlsx',data_only=True).active.iter_rows(values_only=True)]
for q,r in zip(Q[:n],R):print(*q,r)
bad=[(q,r) for q,r in zip(Q,R) if r!=(m(*q),m(q[0],q[1]+D.timedelta(1)))];print(len(Q),'不一致',len(bad),bad[:5]);assert not bad
F=[(q,r) for q,r in zip(Q[n:],R[n:]) if q[0].day==1];print('1日始まり・月末終わり',len(F),'1少ない',sum(r[0]+1==r[1] for _,r in F))
assert all(r[1]==(q[1].year-q[0].year)*12+q[1].month-q[0].month+1 for q,r in F)and all(r[0]+1==r[1] for _,r in F);print('OK')
