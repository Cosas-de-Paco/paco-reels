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

def chime(at,g=.06,notes=(1047,1319,1568,2093),step=.06,pan=0):
    for k,f in enumerate(notes): put(fm(f,.9,.5,3.5,.003,.7),at+k*step,g,pan)
def plink(at,f=1568,g=.07,pan=0): put(fm(f,.5,.6,3.5,.002,.45),at,g,pan)
def click(at,g=.35):
    n=int(.03*SR); put(rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*180),at,g)
def hum(a,b,f=100,g=.03):
    n=int((b-a)*SR); tt=np.arange(n)/SR; put((np.sin(2*np.pi*f*tt)+.4*np.sin(2*np.pi*2*f*tt))*env(n,.05,.1),a,g)
# 0-6 Paco enchufa su tira
chords=[[196,246.9,293.7],[174.6,220,261.6]]
bed(0,6,.03)
for k in range(3): put(whoosh(.4)*.2,0.1+k*.9,.05)
click(.95,.45); chime(.97,.07)
put(whoosh(.5),3.5,.2); chime(3.6,.09,(1568,2093,2637,3136),.04,.4); chime(3.75,.07,(1319,1760,2093),.05,.5)
for f in [523,659,784,1047]: put(fm(f,1.0,.8,2,.005,.8),3.65,.05,.4)
# 6-11 el vecino saluda
chords=[[261.6,329.6,392],[220,261.6,329.6]]
bed(6,11,.045)
voice(6.85,9.1,150,.11,.3)
thump(9.35,.3,55); n=int(.9*SR); tt=np.arange(n)/SR; put(np.sign(np.sin(2*np.pi*90*tt))*np.exp(-tt*3)*.5,9.35,.08)  # grrr
# 11-13 cajas
for k in range(8): thump(11+k*.25,.22,80+20*(k%2))
voice(11.35,12.8,230,.13)
# 13-17 su balcón se enciende
for k,tt0 in enumerate([13.0,13.1,13.2,13.3,13.4,13.5,13.6]): plink(tt0,1047*2**(k/12*2),.06,-.3)
plink(14.05,2093,.09,-.2)
buzzv(14.6,.5,.12)
chords=[[261.6,329.6,392],[293.7,370,440]]
bed(14.6,17,.05)
put(fm(2637,.8,.3,3,.002,.6),15.1,.06)  # brillo en los ojos
# 17-18.8 el mando
for k in range(6): bass(55,17+k*.3,.07)
voice(17.25,18.5,140,.13,.3)
click(18.45,.4)
# 18.8-21 estalla
boom=lambda at,g=.6: put(np.sin(2*np.pi*(60*np.exp(-np.arange(int(1.2*SR))/SR*3)+30)*np.arange(int(1.2*SR))/SR)*np.exp(-np.arange(int(1.2*SR))/SR*4),at,g)
boom(18.8,.5); put(whoosh(.8),18.7,.3)
chime(18.85,.08,(1047,1319,1568,2093,2637),.03,.3)
for k in range(9):
    at=18.8+k*.25; bass(65.4 if (k//4)%2==0 else 73.4,at,.1); tick(at+.125,.08)
for k in range(9): thump(18.8+k*.5,.25,55)
# 21-23 cara de Paco
for k in range(8): bass(49,21+k*.25,.07)
n=int(2*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(300+200*tt/2)*tt)*.4*env(n,.2,.1),21,.03)
# 23-25.4 la torre de ladrones
for k in range(6): click(23.1+k*.22,.12)
n=int(1.4*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(200+300*tt/1.4)*tt)*.4*env(n,.2,.05),23.2,.04)
click(24.6,.6); thump(24.6,.3,90)
for k in range(10): rip(24.62+k*.05,.06,.12,rng.uniform(-.5,.5))
# 25.4-27 hinchable
n=int(1.2*SR); put(noise(1.2,6)*env(n,.1,.2),25.6,.12)
for k in range(8):
    at=25.4+k*.2; bass(82.4,at,.1); tick(at+.1,.08)
chime(26.2,.06,(2093,2637,3136),.05)
# 27-28 contador
n=int(1.0*SR); tt=np.arange(n)/SR; f=400+2600*tt**2; put(np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.3*env(n,.02,.0),27,.06)
buzzv(27.1,.9,.15)
# 28 CLONC y apagón
boom(28,.9)
n=int(.2*SR); put(np.concatenate([[0],np.diff(rng.normal(0,1,n))])*np.exp(-np.arange(n)/SR*20),28,.5)
for k,dt in enumerate([.25,.45,.6,.8,.95,1.15,1.3]): thump(28+dt,.25*(1-k/9),70-k*4)
# grillos y perro a lo lejos
for k in range(14): put(fm(4200,.05,.3,1.01,.002,.03),29.4+k*.27,.015,.5)
voice(30.35,32.5,180,.09,-.2); voice(30.4,32.5,140,.08,.3); voice(30.5,32.4,220,.07,0)
# 33-38 vuelve la luz, tregua
hum(33,38,100,.02)
put(fm(196,1.0,1.2,1,.01,.8),33,.08); chime(33.05,.05)
chords=[[261.6,329.6,392],[220,261.6,329.6]]
bed(33.2,35.3,.03)
plink(35.3,2637,.14,.4); put(fm(3136,.8,.4,3.5,.002,.7),35.32,.08,.4)
for k in range(5): bass(55,35.6+k*.45,.08)
put(fm(2637,.8,.3,3,.002,.6),36.6,.06)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
