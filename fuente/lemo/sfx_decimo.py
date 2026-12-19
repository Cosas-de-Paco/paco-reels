import numpy as np, wave, sys
D=38.0  # duración del vídeo en segundos
SR=48000; N=int(SR*D); L=np.zeros(N); Rr=np.zeros(N)
rng=np.random.default_rng(41)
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
def voice(a,b,f0,g=.09,pan=0):
    at=a
    while at<b-.1:
        d=rng.uniform(.09,.18); n=int(d*SR); tt=np.arange(n)/SR; f=f0*rng.uniform(.85,1.25)*(1+.1*np.sin(np.pi*tt/d))
        ph=2*np.pi*np.cumsum(np.full(n,1.0)*f)/SR
        s=sum(np.sin(h*ph)*(1/h)*(1.3 if h in (3,4) else 1) for h in range(1,8))*np.sin(np.pi*tt/d)**.7
        put(s,at,g,pan); at+=d+rng.uniform(.02,.07)
def boom(at,g=.8):
    n=int(1.2*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*(60*np.exp(-tt*3)+30)*tt)*np.exp(-tt*4),at,g)
    n=int(.8*SR); tt=np.arange(n)/SR; put(sum(np.sin(2*np.pi*f*h*tt)/h for f in [196,247,294] for h in range(1,6))*np.exp(-tt*5),at+.05,.12)
def sad(at):
    for k,f in enumerate([233.1,220,207.7,196]):
        d=.45 if k<3 else 1.4; n=int(d*SR); tt=np.arange(n)/SR
        s=sum(np.sin(2*np.pi*f*h*tt)/h for h in range(1,8))*env(n,.03,.15)*(0.6+.4*np.sin(np.pi*tt/d)); put(s,at+k*.48,.12)
def chime(at,g=.06):
    for k,f in enumerate([523.3,659.3,784,1046.5]): put(fm(f,.5,.6,2,.005,.35),at+k*.12,g)
def paper(at,g=.12,pan=0):
    n=int(.12*SR); s=rng.normal(0,1,n)*(rng.random(n)<.4)*np.exp(-np.arange(n)/SR*25); put(s,at,g,pan)
def coin(at,g=.07,pan=0):
    for f in [2637,3136]: put(fm(f,.25,.3,1.5,.001,.2),at,g,pan)
def hum(a,b,g=.012):   # fluorescentes
    n=int((b-a)*SR); tt=np.arange(n)/SR; put((np.sin(2*np.pi*100*tt)+.3*np.sin(2*np.pi*200*tt))*env(n,.2,.2),a,g)
def niños(a,b,g=.05):   # «cantinela» de bombo, sin melodía reconocible
    at=a
    while at<b-.3:
        for h,f in enumerate([880,1046.5]): put(fm(f*rng.uniform(.98,1.02),.28,.5,2,.01,.2),at+h*.05,g)
        at+=.5

# 1: el décimo / todos / jefe
bed(0,12.2,.032)
for b in np.arange(.25,12.2,.5): tick(b,.03)
hum(0,12.2)
put(whoosh(.5),.4,.18,-.5); paper(.9,.15,-.4)
voice(.85,3.2,330,.11,-.3); voice(3.45,6.0,170,.12,.1)
put(whoosh(.4),5.4,.1,-.5)
for i in range(3): coin(6.4+i*.6,.08,(i-1)*.5); voice(6.45+i*.6,6.8+i*.6,300+i*60,.1,(i-1)*.5)
chime(9.7,.07); voice(9.95,12.0,140,.13,0)
# 2: ¿y si toca? / solo
niños(12.2,15,.035)
for b in np.arange(12.2,15,.25): tick(b,.025)
boom(15,.35)
chords=[[130.8,155.6,196],[123.5,146.8,185]]
bed(15,18.6,.03)
for k in range(6): put(fm(60,.08,.2,1,.001,.05),15.2+k*.53,.05)   # parpadeo
sad(16.4)
# 3: a por un décimo
chords=[[155.6,196,233.1,293.7],[130.8,155.6,196,233.1,293.7]]
bed(18.6,22.2,.032)
for b in np.arange(18.75,22.2,.5): tick(b,.03)
voice(18.85,20.3,170,.12,.1); voice(20.55,22.1,330,.11,-.3)
boom(22.2,.85); sad(22.5)
# 4: papeletas
bed(24.2,30.6,.034)
for b in np.arange(24.45,30.6,.25): tick(b,.03)
for k in range(24):
    a=24.5+k*.21; put(whoosh(.2),a,.06,-.4 if k%2==0 else .4); paper(a+.25,.1,-.3 if k%2==0 else .3); coin(a+.27,.035+k*.002)
boom(28.4,.4)
# 5: vuelve la compañera
bed(30.6,38,.03)
for b in np.arange(30.85,38,.5): tick(b,.03)
put(whoosh(.5),30.65,.18,-.5); paper(31.0,.14,-.4)
voice(31.05,33.5,330,.12,-.3)
boom(31.6,.6); sad(32.1)
voice(35.25,36.0,150,.12,.1)
paper(36.3,.16,0); coin(36.35,.07)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
