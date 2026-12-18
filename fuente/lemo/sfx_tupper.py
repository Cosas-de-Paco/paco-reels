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
    put(np.sign(np.sin(ph))*(.5+.5*np.sin(2*np.pi*31*tt))*env(n,.05,.2),at,g,.3)
ADD=[1.3,6.0,7.1,8.2,12.4,14.4,16.4]
# 1-3: el recibidor, la torre crece
bed(0,21.6,.035)
for b in np.arange(.25,21.6,.5): tick(b,.03)
for a in ADD:
    put(whoosh(.5),a-.7,.12,-.5); clack(a,.3,rng.uniform(700,1100)); clack(a+.06,.15,600)
    bass(98+ADD.index(a)*8,a,.05)
voice(1.95,3.5,330,.12,-.4); voice(3.75,5.3,170,.12,.2)
voice(8.95,11.5,340,.12,-.4); voice(12.65,14.2,330,.13,-.4)
voice(16.95,17.8,160,.1,.2)
for k in range(10): clack(16.6+k*.12,.06,rng.uniform(500,800))   # la torre se tambalea
# 4: la puerta
chime(19.3)
# ¡ESPERA!
boom(21.6,.6)
voice(22.15,24.6,360,.15,-.4); sad(22.6)
# 5: cocina
chords=[[196,246.9,293.7],[174.6,220,261.6]]
bed(24.8,29.6,.035)
creak(25.5,.7)
for k in range(14): clack(27.6+k*.09,.1,rng.uniform(500,900))
for k in range(18): clack(29.0+rng.uniform(0,.6),.22,rng.uniform(700,1300))
boom(29.6,.8)
for k in range(30): clack(29.65+rng.uniform(0,1.2),.15,rng.uniform(600,1300))
# 6: enterrado
chords=[[155.6,196,233.1,293.7],[130.8,155.6,196,233.1,293.7]]
bed(31.0,38,.03)
sad(31.2)
put(whoosh(.6),34.6,.12,-.5); clack(35.3,.32,950)
voice(34.65,37.5,340,.13,-.4)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
