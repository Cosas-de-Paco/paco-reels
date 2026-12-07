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
bed(0,11)
for b in np.arange(.25,11,.5): tick(b)
thump(.3,.6); n=int(1.3*SR); put(noise(1.3,40)*np.linspace(1,.2,n),.35,.12,.2)   # el rollo cae y rueda
put(whoosh(.4),3.2,.2)
# uña rascando el celo
for k in range(18):
    at=5.6+k*.2
    n=int(.08*SR); s=rng.normal(0,1,n)*np.exp(-np.arange(n)/SR*30); s=np.diff(np.concatenate([[0],s])); put(s,at,.12,.2)
for f in [1319,1661,1976]: put(fm(f,.8,.4,3.5,.005,.6),9.3,.05)
rip(9.88,.12,.5)
# papel: tensión, tirón, fsss
for f in [523,554]: n=int(1.5*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*f*tt)*env(n,.1,.3),13.0,.04)
put(whoosh(.35),11.3,.2); put(whoosh(.35),11.6,.2,.3)
n=int(.6*SR); put(noise(.6,3)*env(n,.01,.4),14.7,.25,.4)
n=int(.8*SR); tt=np.arange(n)/SR; put(np.sign(np.sin(2*np.pi*90*tt))*rng.normal(1,.4,n)*env(n,.05,.3),15.6,.06)
# plan
x=17.0
while x<19:
    for dd,gg in [(0,1),(.16,.7)]:
        n=int(.15*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*55*tt)*np.exp(-tt*25),x+dd,.5*gg)
    x+=.55
for f in [2093,2637,3136,4186]: put(fm(f,.9,.5,3.5,.005,.6),18.2+(f-2093)/15000,.05)
# celo a lo loco
for k in range(1,23):
    at=19+k/7
    if at<22.5: rip(at,.13,.35,(-1)**k*.3)
n=int(3.5*SR); tt=np.arange(n)/SR; put(np.sin(2*np.pi*98*tt)*(np.sin(2*np.pi*7*tt)>0)*.5,19,.05)
# perfecto
for f in [1047,1319,1568,2093]: put(fm(f,1.4,.5,3.5,.005,1.0),22.6+(f-1047)/8000,.06)
bed(22.5,28,.04)
# la caja se mueve
for k in range(5): thump(25.5+.5*k+.25,.35 if k<3 else .55,90)
meow(26.1,.12,.5,600); meow(27.3,.18,.6,560)
# impacto + MIAU + papel roto
boom=np.sin(2*np.pi*(60*np.exp(-np.arange(int(1.2*SR))/SR*3)+30)*np.arange(int(1.2*SR))/SR)*np.exp(-np.arange(int(1.2*SR))/SR*4); put(boom,28,.7)
rip(28.05,.5,.6); meow(28.3,.4,1.0,480)
n=int(.8*SR); tt=np.arange(n)/SR; hit=sum(np.sin(2*np.pi*f*h*tt)/h for f in [196,247,294] for h in range(1,6))*np.exp(-tt*5); put(hit,28.05,.1)
# susto
for k,f in enumerate([233.1,220,207.7,196]):
    d=.45 if k<3 else 1.4; n=int(d*SR); tt=np.arange(n)/SR
    ff=f*(1+.02*np.sin(2*np.pi*5*tt)*(k==3))
    s=sum(np.sin(2*np.pi*ff*h*tt)/h for h in range(1,8))*env(n,.03,.15)*(0.6+.4*np.sin(np.pi*tt/d)); put(s,31.6+k*.48,.12)
# bucle: música, ronroneo, el rollo otra vez
bed(34,D)
for b in np.arange(34.25,D,.5): tick(b)
thump(34.3,.6); n=int(1.3*SR); put(noise(1.3,40)*np.linspace(1,.2,n),34.35,.12,.2)
n=int(3*SR); tt=np.arange(n)/SR; put(rng.normal(0,1,n)*(.5+.5*np.sin(2*np.pi*24*tt))*(.6+.4*np.sin(2*np.pi*.8*tt)),34.8,.03,-.3)
m=np.stack([L,Rr],1); m/=max(1e-9,np.abs(m).max())/0.9
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((m*32767).astype('<i2').tobytes()); w.close()
