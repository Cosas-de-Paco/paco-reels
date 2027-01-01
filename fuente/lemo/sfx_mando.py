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
# --- reel 49 «¿Qué vemos?» ---
CLICKS=[]
for a,b,st in [(.25,5.9,.72),(11.3,16.9,.6),(20.2,22.9,.5),(34.3,38,.72)]:
    c=a
    while c<b: CLICKS.append(c); c+=st
def tvblip(at,f,g=.03): put(fm(f,.09,.5,1,.002,.06),at+.02,g,.1)
def snore(at,g=.16):
    n=int(1.1*SR); tt=np.arange(n)/SR; s=noise(1.1,40)*np.sin(np.pi*tt/1.1)**2*(.6+.4*np.sin(2*np.pi*28*tt)); put(s,at,g,-.5)
def trailer(a,b,g=.2):
    x=a
    while x<b: boom(x,g*.5); put(whoosh(.25),x+.2,g*.4); x+=.5
PF=[660,784,587,880,523,988,698,740]
for i,c in enumerate(CLICKS): clic(c); tvblip(c,PF[i%8])
for a,b,_,w in [(1.7,3.3,0,'p'),(3.7,5.8,0,'p'),(6.5,7.9,0,'p'),(8.1,9.4,0,'p'),(9.6,10.9,0,'p'),(12.6,16.6,0,'p'),(19.9,22.8,0,'p'),(23.7,25.9,0,'p'),(35.4,37.9,0,'p')]:
    voice(a+.05,b-.2,380,.11,-.5)
voice(17.45,19.3,260,.12,0)   # Paco: «¿¿ESTA??»
# 0 – 11: música de sofá
chords=[[220,261.6,329.6],[196,246.9,293.7]]
bed(0,11,.03)
for x in np.arange(.6,5.6,.9): chomp(x,.08)
for x in np.arange(6.0,11.0,.42): put(whoosh(.2),x,.04,.2)
# 11 – 17: una hora después, más lento y grave
chords=[[174.6,207.7,261.6],[164.8,196,246.9]]
bed(11,17,.028)
for x in np.arange(11.3,13.0,.18): chomp(x,.05)
slide_whistle(15.4,16.3,500,260,.05)
# 17 – 23: ilusión y tráiler
chime(17.1); chords=[[261.6,329.6,392],[293.7,349.2,440]]; bed(17,20,.03)
trailer(20.2,22.9,.25)
sad(21.7)
# 23 – 26: 00:15, se lo quita
put(whoosh(.3),23.2,.12,-.4); slap(23.55,.3); ding(23.75,.15)
# 26 – 29.5: rebobinado hasta la primera
slide_whistle(26.0,27.3,1400,300,.06)
for x in np.arange(26.0,27.3,.06): tick(x,.05)
ding(27.4,.25); chime(27.5)
# 29.5 – 34: empieza la peli; ronquidos
chords=[[220,277.2,329.6],[246.9,293.7,370]]; bed(29.5,31,.03)
thump(31.05,.35,80); clonc(31.2,.25)
for x in [31.3,32.7]: snore(x)
sad(32.2)
# 34 – 38: lunes
chords=[[220,261.6,329.6],[196,246.9,293.7]]
bed(34,38,.028)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
