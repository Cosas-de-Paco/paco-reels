import sys; sys.argv=['x','39.5']; exec(open('sfx_saga.py').read())
# Reel 25: El calendario de Adviento
def pop(t0,g=0.35): add(chirp(500,1600,0.06),t0,g); add(thud(0.05,900),t0,g*0.6)
def chew(a,b,g=0.12):
    for k in np.arange(a,b,0.16): add(noise_burst(0.08,0.3,0.03),k,g)
def meow(t0,g=0.35):
    d=0.6; t=tt(d); f=np.interp(t,[0,0.15,0.6],[500,820,430]); s=np.sin(2*np.pi*np.cumsum(f)/SR); s+=0.4*np.sin(4*np.pi*np.cumsum(f)/SR); add(lp(s,0.3)*fade(t,d,0.03,0.2),t0,g)
for c in [5.6,10.0,12.6,19.5,24.0,27.2,29.0,34.5]: add(swoosh(0.25),c-0.1,0.22)
# 0-5,6: primera puerta
bouncy(0.0,5.6,0.13,0,0.24); jingle(0.0,0.08)
pop(0.5); jingle(1.6,0.1)
add(swoosh(0.2),2.85,0.2); add(thud(0.05,1500),3.15,0.3); chew(3.3,4.2)
sadtrombone(4.4,0.18)
# 5,6-10: la puerta 2 (suspense)
suspense(5.6,7.9,0.14); pop(7.95); add(swoosh(0.2),8.4,0.15); chew(9.1,10.0)
# 10-12,6: sabe a pescado
bouncy(10.0,12.6,0.1,5,0.3); chew(10.0,11.5,0.08); hiss(10.6,0.6,0.08)
# 12,6-19,5: atracón
bouncy(12.6,19.5,0.12,7,0.16)
for k in range(22):
    pop(13.0+(k+0.5)*(18.9-13.0)/22,0.22)
chew(13.0,19.4,0.1); hiss(15.6,1.0,0.15)
# 19,5-24: vacío
add(lp(saw(90,tt(0.5)),0.1)*fade(tt(0.5),0.5,0.02,0.2),19.9,0.4)
suspense(21.7,24.0,0.12)
# 24-27,2: llega ella
fanfare(24.3,0.22); bouncy(24.3,27.2,0.1,0,0.22); jingle(24.8,0.1)
# 27,2-29: era del gato
dundun(27.25,0.4)
# 29-34,5: shock y ¡miau!
add(thud(0.4,70),29.0,0.5); add(noise_burst(0.4,0.6,0.08),29.0,0.35)
add(chirp(300,120,0.6),29.8,0.18)
meow(31.75,0.5)
bouncy(32.2,34.5,0.09,5,0.28)
# 34,5-39,5: venganza del gato
steps(34.5,35.6,0.18,0.12,300)
suspense(35.6,36.0,0.12); pop(36.05); add(swoosh(0.2),36.5,0.15); chew(37.0,37.8,0.12)
meow(38.0,0.3); sadtrombone(37.3,0.22)
save('audio.wav')
