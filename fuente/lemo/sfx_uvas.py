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

def clonc(at,g=.5):   # madera/piedra contra plato
    thump(at,g,75); n=int(.18*SR); tt=np.arange(n)/SR; put((np.sin(2*np.pi*620*tt)+.6*np.sin(2*np.pi*1340*tt))*np.exp(-tt*30),at,g*.35)
def crac(at,g=.6):
    n=int(.12*SR); put(rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*40),at,g); thump(at,g*.8,110)
def crunch(at,g=.25):
    for k in range(4): n=int(.05*SR); put(rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*60),at+k*.05,g*(1-k*.15),.1)
def vibe(a,b,g=.12):   # dientes vibrando
    n=int((b-a)*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(180+40*np.sin(2*np.pi*7*tt))*tt)*np.exp(-tt*1.5),a,g)
def saw(at,g=.12):
    n=int(.2*SR); tt=np.arange(n)/SR; put(rng.normal(0,1,n)*(.5+.5*np.sin(2*np.pi*40*tt))*env(n,.02,.05),at,g,.3)
def tingf(at,g=.15):
    for f in [2637,3951]: n=int(1.0*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*f*tt)*np.exp(-tt*4),at,g*.5)
D=38.0
# --- reel 47 «Ensayo de las uvas» ---
VO={'mama':(420,-.4)}
SAY=[(1.0,3.7),(7.7,9.4),(22.4,24.6),(29.3,32.8),(34.4,37.8)]
for a,b in SAY: voice(a+.05,b-.15,420,.12,-.4)
def bell(at,g=.5,f=196):   # campana de reloj: parciales inarmónicos
    n=int(2.6*SR); tt=np.arange(n)/SR
    s=sum(a*np.sin(2*np.pi*f*r*tt)*np.exp(-tt*dk) for r,a,dk in [(.5,.6,1.2),(1,1,1.6),(1.19,.5,2),(1.5,.35,2.4),(2,.4,3),(2.52,.25,4),(3.01,.15,5)])
    put(s*env(n,.003,.4),at,g)
def cuarto(at,g=.3):   # ding-dang de los cuartos
    bell(at,g,523.3); bell(at+.38,g,392)
chords=[[196,246.9,293.7],[174.6,220,261.6]]
bed(0,5.0,.035)
for b in np.arange(.25,5.0,.5): tick(b,.03)
put(whoosh(.5),0,.1,-.5); clonc(.55,.5); clink(.57,.2,2000)
put(whoosh(.3),4.0,.06,.4)
# cuartos 5.0 - 9.5
for k in range(4): cuarto(5.0+k*1.1,.28)
put(whoosh(.3),6.8,.07,.3); gulp(7.25,.35)
# campanadas
BELLS=[10.0+1.1*k for k in range(12)]
for k,b in enumerate(BELLS): bell(b,.55 if k<11 else .7,174.6)
for b in BELLS[:5]: put(whoosh(.25),b-.4,.05,.3); chomp(b+.05,.16); chomp(b+.2,.12)
gulp(9.9,.15)
crac(16.6,.7); crunch(16.65,.4); boom(16.65,.35)
for x in np.arange(17.0,22.0,.28): chomp(x,.12)
for a in [17.4,18.6,20.1]: put(fm(900,.12,2,1.5,.002,.08),a,.12,.4)
# ¡Feliz año!
chords=[[261.6,329.6,392],[293.7,349.2,440]]
bed(22.1,28.0,.04)
for k in range(10): put(fm(rng.uniform(800,1800),.3,1,2,.002,.2),22.2+k*.09,.05,rng.uniform(-.6,.6))   # matasuegras/confeti
put(noise(1.5,4)*np.linspace(1,0,int(1.5*SR)),22.15,.08)
put(whoosh(.4),24.6,.08,.3); slide_whistle(25.2,25.7,400,900,.06)
for x in np.arange(25.7,26.4,.1): chomp(x,.16)
gulp(27.2,.45)
chords=[[196,246.9,293.7],[174.6,220,261.6]]
bed(28.0,30.6,.03); chime(28.2)
sad(30.6)
chords=[[155.6,196,233.1],[146.8,174.6,220]]
bed(33.0,38.0,.03)
put(whoosh(.5),33.0,.1,-.5); clonc(33.55,.5); clink(33.57,.2,2000)
cuarto(36.2,.22)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
