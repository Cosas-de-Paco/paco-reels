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


D=38.0
def beep(at,f=2200,d=.07,g=.05): put(fm(f,d,.3,1,.002,.03),at,g,.2)
def boom(at,g=.8):
    n=int(1.2*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(60*np.exp(-tt*3)+30)*tt)*np.exp(-tt*4),at,g)
    n=int(.8*SR); tt=np.arange(n)/SR; put(sum(np.sin(2*np.pi*f*h*tt)/h for f in [196,247,294] for h in range(1,6))*np.exp(-tt*5),at+.05,.12)
def sad(at):
    for k,f in enumerate([233.1,220,207.7,196]):
        d=.45 if k<3 else 1.4; n=int(d*SR); tt=np.arange(n)/SR
        s=sum(np.sin(2*np.pi*f*h*tt)/h for h in range(1,8))*env(n,.03,.15)*(0.6+.4*np.sin(np.pi*tt/d)); put(s,at+k*.48,.12)
def spring(at,g=.25):   # «boing»
    n=int(.7*SR); tt=np.arange(n)/SR; f=180+120*np.sin(2*np.pi*9*tt)*np.exp(-tt*4)+60*np.exp(-tt*6)
    put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*4),at,g)
def zipper(a,b,g=.18):
    at=a
    while at<b: n=int(.018*SR); put(rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*300),at,g,.1); at+=.028
def clack(at,g=.22,f=900):   # plástico de tupper
    n=int(.08*SR); tt=np.arange(n)/SR; put((np.sin(2*np.pi*f*tt)+.6*rng.normal(0,1,n))*np.exp(-tt*60),at,g,rng.uniform(-.3,.3))
def clic(at): n=int(.03*SR); put(rng.normal(0,1,n),at,.35); put(fm(2400,.08,.3,1,.001,.05),at,.08)
def chime(at):
    for k,f in enumerate([523.3,659.3,784,1046.5]): put(fm(f,.5,.6,2,.005,.35),at+k*.12,.06)

# 1: la tapa no cierra
bed(0,17.5,.035)
for b in np.arange(.25,17.5,.5): tick(b,.035)
def engine(a,b,f0=55,g=.05,pan=0):
    n=int((b-a)*SR); tt=np.arange(n)/SR; f=f0*(1+.1*np.sin(2*np.pi*.7*tt))
    s=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.4+np.sin(2*np.pi*np.cumsum(f*2)/SR)*.3
    put(s*env(n,.1,.2),a,g,pan)
def screech(at,d=.45,g=.12):
    n=int(d*SR); tt=np.arange(n)/SR; f=2200+300*np.sin(2*np.pi*13*tt)
    put(np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.02,.15)*(.6+.4*rng.random(n)),at,g,.3)
def blink(a,b,g=.06):
    at=a
    while at<b: tick(at,g); put(fm(1200,.03,.2,1,.001,.02),at+.17,g*.4); at+=1/3
def ding(at,g=.1):
    for k,f in enumerate([1318.5,1046.5]): put(fm(f,.9,.4,2,.003,.7),at+k*.28,g)
def carbeep(at,g=.08): put(fm(1760,.09,.2,1,.002,.04),at,g); put(fm(1760,.09,.2,1,.002,.04),at+.16,g)
def crowd(a,b,g=.04):
    n=int((b-a)*SR); put(noise(b-a,120)*env(n,.3,.3),a,g)

D=38.0
# 1: aparcamiento
bed(0,12.5,.032)
for b in np.arange(.25,12.5,.5): tick(b,.03)
engine(0,6.5,50,.045); put(whoosh(.6),0,.15)
engine(.3,2.3,60,.04,.4); put(whoosh(.5),1.2,.12,.5)
blink(1.0,3.4)
chime(1.3)
engine(2.9,3.6,95,.08,.6); put(whoosh(.5),2.95,.25,.5); screech(3.3)
boom(3.45,.5); sad(3.9)
voice(4.35,6.2,330,.11,.3)
# 2: vueltas
engine(6.5,11.5,55,.06)
for k in range(14): put(whoosh(.3),6.5+3.7*((k/14)**(1/1.1)),.12,rng.uniform(-.5,.5))
screech(10.3,.3,.08); blink(10.2,11.5,.05); clic(11.5); chime(11.6)
# 3: la cola
chords=[[196,246.9,293.7],[174.6,220,261.6]]
bed(12.5,23.9,.03)
crowd(12.5,23.9,.05)
ding(13.9,.06); ding(15.7,.07)
n=int(.6*SR); put(whoosh(.6),15.6,.2)
ding(18.2,.12); chime(18.35)
# 4: el mostrador
voice(19.25,21.2,170,.12,-.1); voice(21.45,23.8,300,.12,.3)
boom(23.9,.45); sad(24.1)
carbeep(24.7,.1)
for k in range(4): put(whoosh(.2),24+k*.5,.05,-.3)
# 5: internet
chords=[[155.6,196,233.1,293.7],[130.8,155.6,196,233.1,293.7]]
bed(26,29.5,.035)
for b in np.arange(26.25,29.5,.5): tick(b,.03)
clic(28.3); chime(28.5)
boom(29.55,.8); sad(29.8)
voice(30.05,31.85,170,.13,0)
# 6: ¿dónde aparqué?
bed(32,38,.03)
for b in np.arange(32.25,38,.5): tick(b,.03)
for a in [33.6,35.5]:
    clic(a-.05); carbeep(a,.12)
    for k in range(16): put(fm(1760*rng.uniform(.9,1.1),.09,.2,1,.002,.04),a+.05+k*.03,.03,rng.uniform(-.8,.8))
sad(36.6)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
