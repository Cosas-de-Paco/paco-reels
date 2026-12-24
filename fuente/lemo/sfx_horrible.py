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


def creak(at,d=.6,g=.12):
    n=int(d*SR); tt=np.arange(n)/SR; f=300+200*np.sin(2*np.pi*1.3*tt); ph=2*np.pi*np.cumsum(f)/SR
def creak(at,d=.6,g=.12):
    n=int(d*SR); tt=np.arange(n)/SR; f=300+200*np.sin(2*np.pi*1.3*tt); ph=2*np.pi*np.cumsum(f)/SR
    put(np.sign(np.sin(ph))*(.5+.5*np.sin(2*np.pi*31*tt))*env(n,.05,.2),at,g,.3)
def clink(at,g=.2,f=1800):   # loza sobre la mesa
    n=int(.25*SR); tt=np.arange(n)/SR; put((np.sin(2*np.pi*f*tt)+.5*np.sin(2*np.pi*f*2.7*tt))*np.exp(-tt*18),at,g,rng.uniform(-.3,.3)); thump(at,g*.8,90)
def chomp(at,g=.14):
    n=int(.09*SR); s=rng.normal(0,1,n); s=np.convolve(s,np.ones(12)/12,'same')*np.exp(-np.arange(n)/SR*40); put(s,at,g,.05)
def ding(at,g=.25):
    for f in [1568,2349]: n=int(1.4*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*f*tt)*np.exp(-tt*2.5),at,g*.5)
def eats(a,b,st):
    x=a
    while x<b: chomp(x); x+=st
def slap(at,g=.45): n=int(.06*SR); put(rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*50),at,g); thump(at,g*.6,120)
def squeak(at,d=.25,g=.12,f=900):
    n=int(d*SR); tt=np.arange(n)/SR; ff=f*(1+.3*np.sin(2*np.pi*14*tt)); put(np.sin(2*np.pi*np.cumsum(ff)/SR)*env(n,.01,.08),at,g,-.3)
def gulp(at,g=.3):
    n=int(.35*SR); tt=np.arange(n)/SR; f=400*np.exp(-tt*6)+120; put(np.sin(2*np.pi*np.cumsum(f)/SR)*np.exp(-tt*8),at,g)
def slide_whistle(a,b,f0,f1,g=.08):
    n=int((b-a)*SR); tt=np.arange(n)/SR; f=f0+(f1-f0)*np.sin(np.pi*tt/(b-a)); put(np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.02,.05),a,g)
VO={'cun':(210,-.4),'mama':(340,-.4),'paco':(260,.1)}
SAY=[(0.15,2.6,'cun'),(8.6,10.9,'cun'),(13.7,16.8,'paco'),(17.3,19.9,'cun'),(20.0,22.9,'cun'),(23.4,26.0,'mama'),(26.2,28.9,'mama')]
for a,b,w in SAY: f,p=VO[w]; voice(a+.05,b-.15,f,.12,p)
bed(0,5.0,.035)
for b in np.arange(.25,5.0,.5): tick(b,.03)
put(whoosh(.5),.1,.1,-.5); thump(.9,.3,90)
for a in [1.6,2.1,2.6,3.1]: rip(a,.35,.35,rng.uniform(-.4,.4))
creak(3.4,.5,.1)
boom(5.0,.7)
chords=[[196,246.9,293.7],[174.6,220,261.6]]
bed(5.5,11.0,.03)
put(whoosh(.4),5.5,.1,.4)
sad(8.1)
for b in np.arange(12.4,13.6,.12): squeak(b,.1,.08,900+(b-12.4)*400)
chime(13.7)
chords=[[155.6,196,233.1,293.7],[130.8,155.6,196,233.1,293.7]]
bed(17.0,23.0,.03)
for a in [20.3,20.9,21.5]: put(whoosh(.25),a-.15,.12,rng.uniform(-.5,.5)); thump(a,.4,80)
chords=[[196,246.9,293.7],[174.6,220,261.6]]
bed(23.0,29.0,.03)
for a in [24.6,25.6,27.4]: thump(a,.35,110); clink(a+.02,.12,2000)
chords=[[155.6,196,233.1],[146.8,174.6,220]]
bed(29.0,38,.028)
for a in [30.6,31.6,33.2,34.8]: put(fm(1800,.12,.5,1,.001,.08),a,.12); tick(a,.15)
slide_whistle(35.8,36.3,900,300,.1); thump(36.3,.5,60)
put(fm(2600,.4,.4,1,.001,.3),37.2,.12); ding(37.25,.15)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
