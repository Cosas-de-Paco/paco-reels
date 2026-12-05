import numpy as np, wave, sys
D=12.5  # duración del vídeo en segundos
SR=48000; N=int(SR*D); L=np.zeros(N); Rr=np.zeros(N)
t=np.arange(N)/SR
def put(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); n=min(len(sig),N-i)
    if n<=0: return
    L[i:i+n]+=sig[:n]*g*(1-pan)/1.0; Rr[i:i+n]+=sig[:n]*g*(1+pan)/1.0
def env(n,a,r):
    e=np.ones(n); A=int(a*SR); R=int(r*SR)
    if A: e[:A]=np.linspace(0,1,A)
    if R: e[-R:]*=np.linspace(1,0,R)
    return e
def fm(f,d,idx=1.2,ratio=1.0,a=.01,r=.3):
    n=int(d*SR); tt=np.arange(n)/SR
    m=np.sin(2*np.pi*f*ratio*tt)*idx*np.exp(-tt*3)
    return np.sin(2*np.pi*f*tt+m)*env(n,a,r)
rng=np.random.default_rng(1)
# pad: Ebmaj7 – Cm9, FM electric piano feel
chords=[[155.6,196,233.1,293.7],[130.8,155.6,196,233.1,293.7]]
for k,ch in enumerate(chords*2):
    at=k*2.0
    if at>=8: break
    for f in ch: put(fm(f,2.2,1.4,1.0,.02,.8),at,.05,rng.uniform(-.4,.4)); put(fm(f*2,1.2,2.5,14,.001,.9)*.3,at,.03)
# slap bass on beats
for b in np.arange(0,8,0.5):
    f=77.8 if (b//2)%2==0 else 65.4
    n=int(.35*SR); tt=np.arange(n)/SR
    s=np.sign(np.sin(2*np.pi*f*tt))*.4+np.sin(2*np.pi*f*tt); s*=np.exp(-tt*9)
    put(s,b,.06)
# clock tick
for b in np.arange(.25,8,.5):
    n=int(.03*SR); s=rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*200); put(s,b,.08,.3)
# heartbeat accelerating 6-8
x=6.0
while x<8.0:
    for dd,gg in [(0,1),(.16,.7)]:
        n=int(.15*SR); tt=np.arange(n)/SR; s=np.sin(2*np.pi*55*tt)*np.exp(-tt*25); put(s,x+dd,.5*gg)
    x+=0.55-0.2*(x-6)/2
# whoosh at cuts
def whoosh(d=.5):
    n=int(d*SR); s=rng.normal(0,1,n); s=np.convolve(s,np.ones(30)/30,'same'); return s*np.sin(np.linspace(0,np.pi,n))**2
put(whoosh(.45),3.6,.25); put(whoosh(.4),5.8,.2)
# shimmer (glint)
for at in [4.1,7.5]:
    for f in [2093,2637,3136]: put(fm(f,.8,.5,3.5,.005,.6),at+(f-2093)/20000,.04)
# impact
n=int(1.2*SR); tt=np.arange(n)/SR
boom=np.sin(2*np.pi*(60*np.exp(-tt*3)+30)*tt)*np.exp(-tt*4)+rng.normal(0,1,n)*np.exp(-tt*30)*.6
put(boom,8.0,.7)
# record scratch
n=int(.35*SR); tt=np.arange(n)/SR; s=np.sin(2*np.pi*np.cumsum(900+700*np.sin(tt*40))/SR)*rng.normal(1,.3,n)*env(n,.01,.1); put(s,8.05,.12)
# sad brass wah-wah 9.6
for k,f in enumerate([233.1,220,207.7,196]):
    d=.45 if k<3 else 1.2; n=int(d*SR); tt=np.arange(n)/SR
    ff=f*(1+.02*np.sin(2*np.pi*5*tt)*(k==3))
    s=sum(np.sin(2*np.pi*ff*h*tt)/h for h in range(1,8))*env(n,.03,.15)*(0.6+.4*np.sin(np.pi*tt/d))
    put(s,9.65+k*.48,.12)
# crunch "ñam"
for at in [10.9,11.3]:
    n=int(.18*SR); s=rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*25)*(rng.random(n)<.3); put(s,at,.35,-.3)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
