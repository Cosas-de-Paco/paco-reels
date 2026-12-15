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
bed(0,9,.04)
for b in np.arange(.25,9,.5): tick(b,.04)
def beep(at,f=2200,d=.07,g=.05): put(fm(f,d,.3,1,.002,.03),at,g,.2)
# pies sobre la báscula
thump(.45,.35,90); thump(.95,.35,95)
for k,at in enumerate(np.arange(1.3,4.2,.125)): beep(at,1800+(k%5)*120,.05,.035)
for at in [4.2,4.45,4.7]: beep(at,2600,.12,.06)
# impacto 84,7
def boom(at,g=.8):
    n=int(1.2*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(60*np.exp(-tt*3)+30)*tt)*np.exp(-tt*4),at,g)
    n=int(.8*SR); tt=np.arange(n)/SR; put(sum(np.sin(2*np.pi*f*h*tt)/h for f in [196,247,294] for h in range(1,6))*np.exp(-tt*5),at+.05,.12)
boom(5.0)
def sad(at):
    for k,f in enumerate([233.1,220,207.7,196]):
        d=.45 if k<3 else 1.4; n=int(d*SR); tt=np.arange(n)/SR
        s=sum(np.sin(2*np.pi*f*h*tt)/h for h in range(1,8))*env(n,.03,.15)*(0.6+.4*np.sin(np.pi*tt/d)); put(s,at+k*.48,.12)
sad(6.6)
# plan A: inspira, aguanta, suelta
n=int(.6*SR); put(noise(.6,40)*np.linspace(0,1,n)*.6,9.0,.25)
n=int(4.0*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(180+60*tt/4)*tt)*np.sin(2*np.pi*5*tt)*.3*env(n,.3,.2),9.6,.06)
for at in [12.2,12.35]: beep(at,2600,.1,.06)
n=int(1.0*SR); put(noise(1.0,25)*np.linspace(1,0,n),13.6,.35)
chords=[[155.6,196,233.1,293.7],[174.6,220,261.6,311.1]]
bed(15,28,.035)
for b in np.arange(15.25,28,.5): tick(b,.035)
# plan B: ropa que vuela y aterriza
for a,b in [(15.3,16.1),(17.1,17.8),(18.6,19.2)]: put(whoosh(b-a),a,.25,.2); thump(b,.25,150)
for at in [16.6,19.5]: beep(at,2600,.1,.06); beep(at+.15,3100,.1,.05)
for k,f in enumerate([392,330]): put(fm(f,.3,1.2,1,.01,.2),18.3+k*.25,.07)
for f in [2093,2637,3136]: put(fm(f,.9,.5,3.5,.005,.6),19.5+(f-2093)/15000,.05)
# plan C: Paco negocia, la báscula contesta
voice(21.25,23.4,170,.12,-.1); voice(24.65,26.4,175,.12,-.1)
for k in range(3): beep(23.7+k*.28,700,.2,.08)
for k in range(4): beep(26.7+k*.2,1400 if k%2==0 else 1100,.12,.07)
thump(23.75,.35,110); thump(26.75,.35,110)
# turrón
for k in range(5):
    at=28.1+k*.4; n=int(.12*SR); s=rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*25); put(s,at,.2,-.1)
thump(30.45,.3,90); thump(30.75,.3,95)
for k,at in enumerate(np.arange(30.8,31,.06)): beep(at,1800+k*150,.04,.035)
boom(31.0); sad(32.2)
# pilas
chords=[[196,246.9,293.7],[174.6,220,261.6]]
bed(33.5,38,.035)
n=int(.4*SR); put(noise(.4,6)*np.linspace(1,.2,n),34.1,.15)
n=int(.03*SR); put(rng.normal(0,1,n),35.0,.4)
n=int(.6*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(2600-2000*tt/.6)*tt)*env(n,.005,.2),35.05,.05)
thump(35.9,.25,180); thump(36.1,.3,90); thump(36.5,.3,95)
for k,f in enumerate([523.3,659.3,784,1046.5]): put(fm(f,.5,.6,2,.005,.35),36.9+k*.12,.06)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
