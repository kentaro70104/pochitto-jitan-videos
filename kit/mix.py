import numpy as np,soundfile as sf
def mix(narr,D,press,out):
 v,R=sf.read(narr);v=np.interp(np.arange(int(len(v)*2))/2,np.arange(len(v)),v);R*=2;n=int(D*R);v=np.pad(v,(0,max(0,n-len(v))))[:n]
 m=np.zeros(n)
 def note(t,f,d,g):
     i=int(t*R);k=min(int(d*R),n-i)
     if k<=0:return
     x=np.arange(k)/R;m[i:i+k]+=g*(np.sin(2*np.pi*f*x)+.25*np.sin(4*np.pi*f*x)*np.exp(-6*x))*np.exp(-3.2*x)*np.minimum(1,x/.006)
 h=lambda s:220*2**(s/12)
 b=60/112;ch=[[3,7,10,14],[0,3,7,10],[-4,3,8,12],[-2,5,10,14]]
 i=0
 while i*b/2<(D-1.5):
     c=ch[(i//8)%4];t=i*b/2;note(t,h(c[[0,2,1,3,2,1,3,2][i%8]]+12),1.1,.05)
     if i%4==0:note(t,h(c[0]-12),1.6,.075)
     i+=1
 rms=np.sqrt(np.convolve(v**2,np.ones(4410)/4410,'same'));duck=1-.55*np.clip(np.convolve((rms>.02).astype(float),np.ones(8820)/8820,'same'),0,1)
 m*=duck*np.minimum(1,(n-np.arange(n))/(2*R))
 rng=np.random.default_rng(1)
 def click(t,g):
     i=int(t*R);k=int(.09*R);x=np.arange(k)/R;m[i:i+k]+=g*(rng.normal(size=k)*np.exp(-160*x)+.8*np.sin(2*np.pi*190*x)*np.exp(-45*x))
 for t in press:click(t,.24);click(t+.18,.1)
 y=v+m*.65;y=np.stack([y,y],1);sf.write(out,y/max(1,abs(y).max()/.95),R)
