"""timeline.json から a.wav を作る。音はすべて合成（外部素材なし）。"""
import sys,json,numpy as np
from scipy.signal import butter,sosfilt,fftconvolve
from scipy.io import wavfile
W=sys.argv[1];TL=json.load(open(W+'/timeline.json'))
R=48000;D=TL['dur'];N=int(R*D);rng=np.random.default_rng(3);o=np.zeros((N,2))
bp=lambda x,a,b:sosfilt(butter(2,[a,b],'band',fs=R,output='sos'),x)
def add(x,t,g=1,pan=0):
    i=int(t*R);x=x[:N-i];o[i:i+len(x),0]+=x*g*(1-pan);o[i:i+len(x),1]+=x*g*(1+pan)
def clang(v):
    t=np.arange(int(R*1.6))/R;x=0
    for f,a,d in[(1180,.5,7),(1873,.6,6),(2710,.55,8),(3920,.4,11),(5230,.3,15),(6890,.2,22)]:x=x+a*np.sin(2*np.pi*f*v*t+rng.random()*6)*np.exp(-t*d)
    n=bp(rng.standard_normal(len(t)),1500,9000)*np.exp(-t*90)*1.1
    return (x*.32+n)*np.minimum(1,t*3000)+.75*np.sin(2*np.pi*(62*t+2.2*(1-np.exp(-t*28))))*np.exp(-t*11)
def boom():
    t=np.arange(int(R*2))/R;return np.sin(2*np.pi*(46*t+3*(1-np.exp(-t*18))))*np.exp(-t*3)*np.minimum(1,t*400)
def braam(L=3.2,f0=49):
    t=np.arange(int(R*L))/R;x=0
    for m,g in[(1,1),(1.5,.55),(2,.6),(.5,.8)]:
        for d in(-.35,0,.4):x=x+g*(((f0*m+d)*t+rng.random())%1*2-1)
    e=np.minimum(1,t/.03)*np.exp(-t*1.25)
    lo=sosfilt(butter(2,320,fs=R,output='sos'),x);hi=sosfilt(butter(2,1100,fs=R,output='sos'),x)
    return (lo*.7+hi*np.exp(-t*3)*.4)*e*.35
def riser(L):
    t=np.arange(int(R*L))/R;u=t/L;n=rng.standard_normal(len(t));return (bp(n,500,2500)*.5+bp(n,2500,9000)*u*.6)*u**2.5+.25*np.sin(2*np.pi*(90*t+110*t*u))*u**2
def pulse():
    t=np.arange(int(R*.5))/R;return np.sin(2*np.pi*(48*t+1.6*(1-np.exp(-t*30))))*np.exp(-t*12)

for e in TL['events']:
    k,t,v=e[:3];L=e[3] if len(e)>3 else 0
    if k=='clang':
        c=clang(rng.uniform(.98,1.02));add(c,t,.42*v);add(c,t+.11,.07*v,.5);add(c,t+.19,.045*v,-.5)
    elif k=='boom':add(boom(),t,.6*v)
    elif k=='braam':add(braam(f0=49 if v<1 else 41.2),t,v)
    elif k=='riser':add(riser(L or 2.6),t,v)
    elif k=='pulse':
        for b in np.arange(t,t+(L or 3),.82):add(pulse(),b,.4*v);add(pulse(),b+.2,.25*v)
T=np.arange(N)/R;hx,hy=zip(*TL['heat']);heat=np.maximum(.04,np.interp(T,hx,hy))
br=bp(rng.standard_normal(N),90,700);br/=br.std()
o+=(br*.022*heat*(1+.3*np.sin(T*2.1)))[:,None]
for _ in range(int(12.5*D)):
    t0=rng.uniform(0,D-.1)
    if rng.random()<heat[int(t0*R)]:
        L=int(R*.02);x=bp(rng.standard_normal(L),1500,8000)*np.exp(-np.arange(L)/R*350);add(x,t0,rng.uniform(.03,.13),rng.uniform(-.7,.7))
dr=sum(np.sin(2*np.pi*f*T+p)*a for f,a,p in[(55,1,0),(82.4,.5,1),(110.3,.35,2),(164.8,.12,.5)])
o+=(dr*.035*np.minimum(1,T/1.5))[:,None]
L=int(R*2.2);ir=rng.standard_normal((L,2))*np.exp(-np.arange(L)/R*3.2)[:,None];ir/=np.sqrt((ir**2).sum(0))
o=o+np.stack([fftconvolve(o[:,c],ir[:,c])[:N] for c in(0,1)],1)*.22
for e in TL['events']:
    if e[0]=='cut' and e[1]>.3:o*=np.interp(T,[e[1]-.16,e[1]-.13,e[1]-.01,e[1]],[1,.03,.03,1])[:,None]
o*=np.minimum(1,np.minimum(T/.03,(D-T)/.6))[:,None]
o=np.tanh(o*1.3);o*=.89/abs(o).max();wavfile.write(W+'/a.wav',R,(o*32767).astype('int16'))
