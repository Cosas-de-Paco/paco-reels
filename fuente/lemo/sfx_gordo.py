import numpy as np, wave, sys
D=38.0  # duración del vídeo en segundos
SR=48000; N=int(SR*D); L=np.zeros(N); Rr=np.zeros(N)
rng=np.random.default_rng(42)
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
def niños(a,b,g=.05):   # «cantinela» de bombo, sin melodía reconocible
    at=a
    while at<b-.3:
        for h,f in enumerate([880,1046.5]): put(fm(f*rng.uniform(.98,1.02),.28,.5,2,.01,.2),at+h*.05,g)
        at+=.5
def drum(a,b,g=.05):   # redoble de suspense
    at=a
    while at<b:
        n=int(.04*SR); s=rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*90); put(s,at,g*(0.5+.5*(at-a)/(b-a)),rng.uniform(-.2,.2)); at+=.05
def ding(at,g=.09):
    for f in [880,1318.5]: put(fm(f,.4,.4,2,.002,.3),at,g)
def fanfare(at,g=.09):
    for k,f in enumerate([392,523.3,659.3,784,1046.5]): put(fm(f,.6 if k<4 else 1.6,1.2,1,.01,.5),at+k*.11,g)

# 1: la tele (0-5)
bed(0,5,.03)
for b in np.arange(.25,5,.5): tick(b,.03)
niños(0,5,.03)
voice(.5,2.5,260,.12,-.4); voice(2.85,4.8,170,.11,.1)
# 2: cifra a cifra (5-15)
niños(5,10.4,.035)
for at,_ in [(5.9,0),(7.3,0),(8.7,0),(10.1,0)]: voice(at,at+.7,300,.11,-.4)
for h in [6.3,7.7,9.1,10.5]: ding(h)
voice(11.6,12.6,280,.11,-.4)
drum(10.6,13.3,.07)
boom(13.3,.85); voice(13.4,14.0,320,.12,-.4); ding(13.45,.12)
fanfare(13.6,.1)
# 3: fiesta (15-18.2)
chords=[[261.6,329.6,392,523.3],[293.7,349.2,440,587.3]]
bed(15,18.2,.04)
for b in np.arange(15,18.2,.25): tick(b,.04); coin(b+.1,.03,rng.uniform(-.6,.6))
# 4: llama al jefe (18.2-24)
bed(18.2,24,.032)
for b in np.arange(18.45,24,.5): tick(b,.03)
voice(18.5,20.8,170,.12,.1); voice(21.1,23.8,175,.12,.1)
boom(21.15,.3)
# 5: la fecha (24-30.4)
chords=[[155.6,196,233.1,293.7],[130.8,155.6,196,233.1,293.7]]
bed(24,27,.03)
put(whoosh(1.6),24.6,.15,0)
drum(25.6,27,.05)
boom(27,.9); sad(27.3)
# 6: el jefe (30.4-38)
chords=[[130.8,155.6,196],[123.5,146.8,185]]
bed(30.4,38,.028)
for b in np.arange(30.65,38,.5): tick(b,.025)
for k in range(3): put(fm(1200,.15,.2,1,.001,.08),30.45+k*.25,.05)   # tono de llamada
voice(30.8,33.5,120,.13,-.2)
voice(34.05,36.5,165,.11,.1)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
