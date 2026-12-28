import numpy as np, wave, sys
D=10.0
SR=48000; N=int(SR*D); L=np.zeros(N); Rr=np.zeros(N)
t=np.arange(N)/SR
rng=np.random.default_rng(3)
def put(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); n=min(len(sig),N-i)
    if n<=0: return
    L[i:i+n]+=sig[:n]*g*(1-pan); Rr[i:i+n]+=sig[:n]*g*(1+pan)
def fm(f,d,idx=1.2,ratio=1.0,a=.02,r=.8):
    n=int(d*SR); tt=np.arange(n)/SR
    e=np.ones(n); e[:int(a*SR)]=np.linspace(0,1,int(a*SR)); e[-int(r*SR):]*=np.linspace(1,0,int(r*SR))
    return np.sin(2*np.pi*f*tt+np.sin(2*np.pi*f*ratio*tt)*idx*np.exp(-tt*2))*e
# pad navideño suave
for k,ch in enumerate([[196,246.9,293.7,370],[174.6,220,261.6,329.6],[196,246.9,293.7,370],[164.8,207.7,246.9,329.6],[174.6,220,261.6,349.2]]):
    for f in ch: put(fm(f,2.3),k*2.0,.035,rng.uniform(-.4,.4))
# crujido de la lámpara (cada medio balanceo)
for at in [0.4,2.0,3.7]:
    n=int(.25*SR); tt=np.arange(n)/SR; s=rng.normal(0,1,n)*np.exp(-tt*14)*np.sin(2*np.pi*420*tt*(1+tt*2)); put(s,at,.05,.2)
# bengala: encendido + chisporroteo
n=int(.4*SR); tt=np.arange(n)/SR; put(rng.normal(0,1,n)*np.exp(-tt*6)*.6,5.6,.12,-.4)
cr=np.zeros(N); i0=int(5.65*SR)
for _ in range(1400):
    i=rng.integers(i0,N-400); m=rng.integers(40,300); cr[i:i+m]+=rng.normal(0,1,m)*np.exp(-np.arange(m)/m*5)*rng.uniform(.2,1)
hiss=rng.normal(0,1,N); hiss=np.convolve(hiss,np.ones(3)/3,'same')*.12
cr[i0:]+=hiss[i0:]
put(cr,0,.18,-.35)
mx=np.max(np.abs([L,Rr])); L/=mx*1.1; Rr/=mx*1.1
out=np.stack([L,Rr],1)
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((out*32767).astype(np.int16).tobytes()); w.close()
