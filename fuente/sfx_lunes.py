import sys; sys.argv=['x','38']; exec(open('sfx_saga.py').read())
# Reel 31: Lunes de diciembre, 4 grados
def alarm(t0,d=1.3,g=0.22):
    for k in np.arange(0,d,0.3): ring(t0+k,0.18,g)
def chatter(a,b,g=0.08):
    for k in np.arange(a,b,0.07): add(thud(0.02,1400+hash_(k*10)*400),k,g)
def wind(t0,d,g=0.25):
    t=tt(d); x=rng.normal(0,1,len(t)); add(lp(x,0.05)*fade(t,d,0.3,0.6)*(1+0.5*np.sin(2*np.pi*0.7*t)),t0,g)
for c in [5.0,10.4,16.2,22.2,27.8]: add(swoosh(0.25),c-0.1,0.22)
alarm(0.0,1.3); add(noise_burst(0.15,0.6,0.1),1.15,0.35); add(bell(2600,0.8),1.18,0.15); add(chirp(900,300,0.4),1.3,0.15)
chatter(3.1,5.0); alarm(3.4,1.2,0.18)
# snooze
add(thud(0.04,1500),5.45,0.3); bouncy(5.0,8.4,0.08,-5,0.36)
add(noise_burst(0.3,0.2,0.1),6.4,0.15)
dundun(8.45,0.35); alarm(8.5,1.6,0.22)
# suelo
suspense(10.4,16.2,0.08); add(chirp(1200,2400,0.2),11.3,0.2); add(bell(2200,0.6),11.3,0.1); chatter(12.4,16.2,0.06); steps(12.4,16.2,0.33,0.15,220)
# ducha
hiss(16.8,5.4,0.12); add(chirp(500,1400,0.5),17.1,0.2); chatter(18.8,22.2,0.06)
for k in np.arange(19.0,22.0,1.0): tick(k,0.12)
# puerta
creak(23.0,0.6,0.15); wind(23.4,4.4,0.35); add(noise_burst(0.3,0.4,0.12),25.4,0.3); add(bell(1800,1.0),25.4,0.1)
# cama feliz
bouncy(27.8,31.6,0.08,0,0.3); fanfare(28.0,0.1)
# suena de verdad
alarm(31.6,1.4,0.24); alarm(33.8,1.3,0.22); alarm(36.0,1.3,0.22); sadtrombone(34.7,0.15); chatter(34.4,38.0,0.05)
save('audio.wav')
