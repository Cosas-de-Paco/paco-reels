import sys; sys.argv=['x','37.5']; exec(open('sfx_saga.py').read())
# Reel 27: El polvorón
def chew(a,b,g=0.12,st=0.22):
    for k in np.arange(a,b,st): add(noise_burst(0.08,0.3,0.03),k,g)
def mmf(t0,g=0.25): d=0.35; t=tt(d); add(lp(saw(140,t),0.08)*fade(t,d,0.03,0.1),t0,g)
for c in [4.6,9.0,12.6,24.8,27.0,31.5]: add(swoosh(0.25),c-0.1,0.22)
bouncy(0.0,4.6,0.13,0,0.24); jingle(0.0,0.08)
add(thud(0.1,300),0.75,0.35); add(noise_burst(0.3,0.5,0.08),0.8,0.2); chew(1.0,4.6)
# se seca
chew(4.6,9.0,0.1,0.4); suspense(4.6,9.0,0.08); add(swoosh(0.2),6.6,0.12); add(chirp(400,200,0.3),7.6,0.15); sadtrombone(7.8,0.15)
# llama mamá
ring(9.05,1.6,0.25); ring(10.8,1.6,0.25); add(thud(0.04,1500),11.65,0.3); jingle(12.0,0.1)
# videollamada
bouncy(12.6,19.6,0.08,5,0.3)
for k in [16.2,17.2,18.3]: mmf(k)
suspense(19.6,24.8,0.1)
for k in np.arange(20.7,24.6,0.14): add(swoosh(0.08),k,0.05)
# POF
add(chirp(200,500,0.5),24.85,0.15); add(thud(0.6,60),25.35,0.6); add(noise_burst(0.9,0.8,0.25),25.35,0.5)
# nevado
add(bell(1800,1.5),27.2,0.08); add(bell(2400,1.2),27.5,0.06); bouncy(28.4,31.5,0.08,-3,0.3)
# mamá se come uno
fanfare(31.6,0.12); bouncy(31.6,33.6,0.08,0,0.24)
add(thud(0.1,300),34.25,0.35); add(noise_burst(0.3,0.5,0.08),34.3,0.2); chew(34.4,37.4,0.1)
dundun(35.7,0.3); mmf(36.4); mmf(36.9)
save('audio.wav')
