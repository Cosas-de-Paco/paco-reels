import numpy as np, wave, sys
D=38.0  # duración del vídeo en segundos
SR=48000; N=int(SR*D); L=np.zeros(N); Rr=np.zeros(N)
rng=np.random.default_rng(1)
def put(sig,at,g=1.0,pan=0.0):
    i=int(at*SR); n=min(len(sig),N-i)
    if n<=0 or i<0: return
    L[i:i+n]+=sig[:n]*g*(1-pan); Rr[i:i+n]+=sig[:n]*g*(1+pan)
def env(n,a,r):
    e=np.ones(n); A=int(a*SR); R=int(r*SR)
    if A: e[:A]=np.linspace(0,1,A)
    if R: e[-R:]*=np.linspace(1,0,R)
    return e
def fm(f,d,idx=1.2,ratio=1.0,a=.01,r=.3):
    n=int(d*SR); tt=np.arange(n)/SR
    m=np.sin(2*np.pi*f*ratio*tt)*idx*np.exp(-tt*3)
    return np.sin(2*np.pi*f*tt+m)*env(n,a,r)
def whoosh(d=.5):
    n=int(d*SR); s=rng.normal(0,1,n); s=np.convolve(s,np.ones(30)/30,'same'); return s*np.sin(np.linspace(0,np.pi,n))**2
def tick(at,g=.08):
    n=int(.03*SR); s=rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*200); put(s,at,g,.3)
def bass(f,at,g=.06):
    n=int(.35*SR); tt=np.arange(n)/SR; s=(np.sign(np.sin(2*np.pi*f*tt))*.4+np.sin(2*np.pi*f*tt))*np.exp(-tt*9); put(s,at,g)
chords=[[155.6,196,233.1,293.7],[130.8,155.6,196,233.1,293.7]]
def bed(a,b,g=.05):
    k=0; at=a
    while at<b:
        for f in chords[k%2]: put(fm(f,2.2,1.4,1.0,.02,.8),at,g,rng.uniform(-.4,.4)); put(fm(f*2,1.2,2.5,14,.001,.9)*.3,at,g*.6)
        for bb in np.arange(0,2,.5):
            if at+bb<b: bass(77.8 if k%2==0 else 65.4,at+bb)
        at+=2; k+=1

def noise(d,sm=8):
    n=int(d*SR); x=rng.normal(0,1,n); return np.convolve(x,np.ones(sm)/sm,'same')
def rip(at,d=.25,g=.3,pan=0):
    n=int(d*SR); s=rng.normal(0,1,n)*(rng.random(n)<.5)*np.exp(-np.arange(n)/SR*6)*np.linspace(1,.3,n); put(s,at,g,pan)
def meow(at,g=.25,d=.7,f0=520):
    n=int(d*SR); tt=np.arange(n)/SR; u=tt/d
    f=f0*(1+.5*np.sin(np.pi*u))*(1-.25*u); ph=2*np.pi*np.cumsum(f)/SR
    s=sum(np.sin(h*ph)*(1/h)*(1+.8*np.sin(np.pi*u*h/3)) for h in range(1,7))*np.sin(np.pi*u)**.6
    put(s,at,g)
def thump(at,g=.4,f=70):
    n=int(.3*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*f*tt)*np.exp(-tt*18),at,g)

def buzzv(at,d=.8,g=.22):
    n=int(d*SR); tt=np.arange(n)/SR; s=np.sign(np.sin(2*np.pi*150*tt))*(.6+.4*np.sin(2*np.pi*28*tt))*env(n,.01,.05); put(s,at,g,.2)
def ringtone(at,g=.05):
    for k,f in enumerate([1319,1568,1319,1976]): put(fm(f,.18,.6,2,.005,.12),at+k*.14,g,.2)
def voice(a,b,f0,g=.09,pan=0):   # balbuceo tipo «mua mua» (voz por teléfono)
    at=a
    while at<b-.1:
        d=rng.uniform(.09,.18); n=int(d*SR); tt=np.arange(n)/SR; f=f0*rng.uniform(.85,1.25)*(1+.1*np.sin(np.pi*tt/d))
        ph=2*np.pi*np.cumsum(np.full(n,1.0)*f)/SR
        s=sum(np.sin(h*ph)*(1/h)*(1.3 if h in (3,4) else 1) for h in range(1,8))*np.sin(np.pi*tt/d)**.7
        put(s,at,g,pan); at+=d+rng.uniform(.02,.07)
def phone_filter(x): return x
bed(0,20)
for b in np.arange(.25,20,.5): tick(b,.05)
for at in np.arange(0,3.9,1.2): buzzv(at); ringtone(at+.05)
put(whoosh(.4),3.1,.2)
for f in [196,185]: n=int(.5*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*f*tt)*env(n,.02,.2),1.6+(196-f)/40,.08)   # glups
# diálogo
for a,b,who in [(4.7,6.6,'m'),(6.6,7.8,'p'),(7.8,11,'m'),(11.2,12.8,'m'),(12.8,14.3,'p'),(14.3,17,'m'),(17.2,18.4,'p'),(18.4,19.6,'m'),(24.4,27.3,'m'),(35.2,37.8,'m')]:
    if who=='m': voice(a+.05,b-.15,330,.11,.3)
    else: voice(a+.05,b-.25,150,.12,-.1)
for at,n in [(7.8,2),(8.4,4),(8.9,7),(9.4,11),(9.9,15),(10.4,19)]:
    for f in [880,1175]: put(fm(f,.15,.4,2,.003,.1),at+(f-880)/3000,.06)
for f in [2093,2637,3136]: put(fm(f,.9,.5,3.5,.005,.6),12.9+(f-2093)/15000,.05)   # ¿pan? (brillo)
thump(14.35,.4,110)
# impacto 40
boom=np.sin(2*np.pi*(60*np.exp(-np.arange(int(1.2*SR))/SR*3)+30)*np.arange(int(1.2*SR))/SR)*np.exp(-np.arange(int(1.2*SR))/SR*4); put(boom,20,.8)
n=int(.8*SR); tt=np.arange(n)/SR; hit=sum(np.sin(2*np.pi*f*h*tt)/h for f in [196,247,294] for h in range(1,6))*np.exp(-tt*5); put(hit,20.05,.12)
R=np.random.default_rng(12)
for k in range(14): thump(20.3+k*.26+R.uniform(0,.1),.25,80+R.uniform(0,60))
n=int(3.5*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*98*tt)*(np.sin(2*np.pi*7*tt)>0)*.5,20.1,.05)
# susto
for k,f in enumerate([233.1,220,207.7,196]):
    d=.45 if k<3 else 1.4; n=int(d*SR); tt=np.arange(n)/SR
    ff=f*(1+.02*np.sin(2*np.pi*5*tt)*(k==3))
    s=sum(np.sin(2*np.pi*ff*h*tt)/h for h in range(1,8))*env(n,.03,.15)*(0.6+.4*np.sin(np.pi*tt/d)); put(s,24.1+k*.48,.12)
# cocina: tres horas después, música cansada y rodar croquetas
chords=[[130.8,155.6,196],[116.5,146.8,174.6]]
bed(27.5,34,.035)
for k in range(30):
    at=27.6+k*.22; n=int(.1*SR); s=np.convolve(rng.normal(0,1,n),np.ones(60)/60,'same')*np.sin(np.linspace(0,np.pi,n)); put(s,at,.25,.3)
for k in range(3): thump(28.9+k*1.4,.25,140)
# vuelve a sonar
buzzv(34.0); ringtone(34.05,.06)
for k,f in enumerate([392,370,349,330]): put(fm(f,.35,1.2,1,.01,.2),35.6+k*.32,.07)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
