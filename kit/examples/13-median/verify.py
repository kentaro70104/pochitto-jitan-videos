# 平均(AVERAGE)と真ん中(MEDIAN)を LibreOffice で計算し、Python の statistics と照合
import subprocess,statistics as S
from openpyxl import Workbook,load_workbook
C={'最初':[8,5,82,10,6,9],'大きい値を変える':[8,5,142,10,6,9],'大きい値なし':[8,5,10,6,9]}
w=Workbook();s=w.active
for i,(n,v) in enumerate(C.items(),1):
    s.append([n,f'=AVERAGE(E{i}:J{i})',f'=MEDIAN(E{i}:J{i})',f'=MAX(E{i}:J{i})']+v)
w.save('t.xlsx');subprocess.run(['soffice','--headless','--convert-to','xlsx','--outdir','calc','t.xlsx'],capture_output=True)
for r,(n,v) in zip(load_workbook('calc/t.xlsx',data_only=True).active.iter_rows(values_only=True),C.items()):
    print(r[:4],sorted(v));assert abs(r[1]-S.mean(v))<1e-9 and r[2]==S.median(v) and r[3]==max(v)
# 大きい値を 11〜1000 まで変えても、真ん中は動かない
assert {S.median([8,5,k,10,6,9]) for k in range(11,1001)}=={8.5};print('OK')
