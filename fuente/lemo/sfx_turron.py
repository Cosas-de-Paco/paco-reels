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
bed(0,15.5)                 # salón, music + clock
for b in np.arange(.25,15.5,.5): tick(b)
for at in [.4,9.0]:          # shimmer on the turrón
    for f in [2093,2637,3136]: put(fm(f,.8,.5,3.5,.005,.6),at+(f-2093)/20000,.04)
put(whoosh(.45),4.3,.25); put(whoosh(.4),9.8,.2)
# hands freeze: tension sting 7.5-8.4
for f in [622,659]: n=int(.9*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*f*tt)*env(n,.05,.2),7.5,.05)
# plate slides: little scrapes accelerating
for bt in [0,.9,1.6,2.2,2.7,3.1,3.45,3.75,4.05,4.3,4.55,4.8]:
    n=int(.15*SR); s=rng.normal(0,1,n)*env(n,.01,.1); s=np.convolve(s,np.ones(8)/8,'same'); put(s,10+bt,.18,.2 if int(bt*10)%2 else -.2)
# plan: heartbeat 15.5-18.5 + glint
x=15.5
while x<18.5:
    for dd,gg in [(0,1),(.16,.7)]:
        n=int(.15*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*55*tt)*np.exp(-tt*25),x+dd,.5*gg)
    x+=.6-.25*(x-15.5)/3
for f in [2093,2637,3136,4186]: put(fm(f,.9,.5,3.5,.005,.6),17.1+(f-2093)/15000,.05)
# shout: orchestral hit + brass stab
n=int(.8*SR); tt=np.arange(n)/SR
hit=sum(np.sin(2*np.pi*f*h*tt)/h for f in [196,247,294] for h in range(1,6))*np.exp(-tt*5); put(hit,18.5,.12)
put(whoosh(.5),20.3,.2)
# window: soft bells, snow
for i,f in enumerate([1568,1319,1175,1047,1175,1319]): put(fm(f,1.2,.6,3.5,.005,.9),20.6+i*.4,.05,.3)
# dash + impact
put(whoosh(.6),23.2,.45)
boom=np.sin(2*np.pi*(60*np.exp(-np.arange(int(1.2*SR))/SR*3)+30)*np.arange(int(1.2*SR))/SR)*np.exp(-np.arange(int(1.2*SR))/SR*4); put(boom,23.8,.7)
n=int(.35*SR); tt=np.arange(n)/SR; s=np.sin(2*np.pi*np.cumsum(900+700*np.sin(tt*40))/SR)*rng.normal(1,.3,n)*env(n,.01,.1); put(s,23.85,.12)
# empty plate: finger taps + almond rolling
for at in [25.1+.4*k for k in range(3)]:
    n=int(.06*SR); s=np.sin(2*np.pi*2400*np.arange(n)/SR)*np.exp(-np.arange(n)/SR*60); put(s,at,.15)
n=int(2.6*SR); tt=np.arange(n)/SR; s=rng.normal(0,1,n)*(np.sin(2*np.pi*14*tt)>.6)*np.linspace(.5,0,n); put(np.convolve(s,np.ones(6)/6,'same'),24.3,.05,-.4)
# grandma: crunches
for at in [28.5,28.75,29.5,29.75,30.0]:
    n=int(.18*SR); s=rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*25)*(rng.random(n)<.3); put(s,at,.4,-.3)
# shock: sad trombone 31
for k,f in enumerate([233.1,220,207.7,196]):
    d=.45 if k<3 else 1.4; n=int(d*SR); tt=np.arange(n)/SR
    ff=f*(1+.02*np.sin(2*np.pi*5*tt)*(k==3))
    s=sum(np.sin(2*np.pi*ff*h*tt)/h for h in range(1,8))*env(n,.03,.15)*(0.6+.4*np.sin(np.pi*tt/d)); put(s,31.1+k*.48,.12)
# more: ding + two whooshes
for f in [1319,1661,1976]: put(fm(f,1.0,.4,3.5,.005,.8),34.05,.06)
put(whoosh(.3),35.0,.35,-.3); put(whoosh(.3),35.4,.35,.3)
# loop: music back + clock
bed(36.2,D)
for b in np.arange(36.45,D,.5): tick(b)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
