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

def feedback(at,d=1.4,g=.12):
    n=int(d*SR); tt=np.arange(n)/SR; f=3150*(1+.01*np.sin(2*np.pi*6*tt)); put(np.sin(2*np.pi*np.cumsum(f)/SR)*env(n,.05,.3),at,g)
def murmur(a,b,g=.03):
    n=int((b-a)*SR); s=np.convolve(rng.normal(0,1,n),np.ones(120)/120,'same')*(1+.5*np.sin(2*np.pi*.7*np.arange(n)/SR)); put(s,a,g)
def sing(at,notes,dur=.42,g=.13,det=0):   # Paco canta (desafina)
    for k,f in enumerate(notes):
        n=int(dur*SR); tt=np.arange(n)/SR; ff=f*(1+det*rng.uniform(-1,1))*(1+.03*np.sin(2*np.pi*5.5*tt))
        ph=2*np.pi*np.cumsum(np.full(n,1.0)*ff)/SR
        s=sum(np.sin(h*ph)*(1/h)*(1.4 if h in (2,3) else 1) for h in range(1,8))*env(n,.03,.08)
        put(s,at+k*dur,g)
# 0-5 cena
chords=[[174.6,220,261.6],[146.8,174.6,220]]
bed(0,5,.035); murmur(0,5,.05)
for k in range(4): put(fm(2600,.05,.3,1,.001,.04),.2+k*.28,.04)   # tenedor
feedback(1.1,1.5,.14)
thump(2.4,.3,60)
# 5-10 jefe
voice(5.65,7.5,170,.12); 
n=int(.6*SR); put(whoosh(.6),7.4,.25)
for f in [523,659,784,1047]: put(fm(f,1.2,.8,2,.005,.8),7.6+(f-523)/4000,.07)
for k in range(10): put(rng.normal(0,1,int(.03*SR))*np.exp(-np.arange(int(.03*SR))/SR*120),7.7+k*.09+rng.uniform(0,.05),.06,rng.uniform(-.6,.6))  # confeti / aplauso
murmur(7.7,10,.06)
# 10-14 se esconde: suspense
for k in range(8): bass(55,10+k*.5,.08)
n=int(4*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(220+60*tt/4)*tt)*.5*env(n,.5,.1),10,.04)
voice(11.45,12.9,170,.12)
put(fm(196,.6,2,1,.01,.3),13.05,.2); voice(13.05,13.6,190,.16)
# 14 impacto
boom=np.sin(2*np.pi*(60*np.exp(-np.arange(int(1.2*SR))/SR*3)+30)*np.arange(int(1.2*SR))/SR)*np.exp(-np.arange(int(1.2*SR))/SR*4); put(boom,14,.8)
n=int(2.8*SR); put(noise(2.8,200)*env(n,.1,.6),14.1,.03)   # silencio incómodo
for k in range(6): put(fm(1800,.05,.2,1,.001,.03),14.6+k*.35,.04)  # ojos (parpadeos)
# 17-24 canta mal
C4=261.6
mel=[392,392*1.06,440*0.97,392,330,330*1.04]
sing(18.2,mel,.6,.12,.03); sing(21.9,[392,440*1.05,392*0.96],.55,.12,.04)
for k in range(13): thump(17.2+k*.5,.15,70)
n=int(.2*SR); s=np.concatenate([[0],np.diff(rng.normal(0,1,n))])*np.exp(-np.arange(n)/SR*25); put(s,21.05,.5)  # ¡crac!
for f in [2637,3520]: put(fm(f,.6,.2,3.1,.001,.5),21.05,.06)
# 24-30 se viene arriba: disco
for k in range(24):
    at=24+k*.25; bass(65.4 if (k//4)%2==0 else 73.4,at,.09); tick(at+.125,.07)
for k in range(12): thump(24+k*.5,.3,55)
sing(26.6,[523,587,523*1.04,440,494*0.97],.5,.12,.02)
sing(24.3,[330,392,440],.45,.09,.03)
# 30-38 las 3:00
murmur(30,38,.0)
for k in range(10): bass(49,30+k*.5,.05)
for k in range(4): put(fm(1568,.1,.3,3,.001,.08),31.5+k*.13,.05,-.4)   # llaves
voice(31.45,34.8,140,.1,-.3)
sing(30.3,[330,294*1.05,330],.4,.07,.05); sing(32.6,[294,262*1.04],.45,.07,.05)
voice(35.35,36.6,200,.14)
for f in [1047,1319,1568]: put(fm(f,.8,.5,3.5,.005,.6),35.4+(f-1047)/8000,.05)
n=int(.04*SR); put(rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*150),37.1,.4)   # clic de la luz
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
