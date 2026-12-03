import sys; sys.argv=['x','38']; exec(open('sfx_saga.py').read())
# Reel 29: La foto de Navidad familiar
def clic(t0,g=0.35): add(noise_burst(0.03,0.2,0.01),t0,g); add(chirp(2400,1800,0.03),t0,g*0.5)
def beep(t0,g=0.12,f=1800): add(chirp(f,f,0.08),t0,g)
for c in [4.6,9.0,14.0,19.6,24.6,29.4]: add(swoosh(0.25),c-0.1,0.22)
bouncy(0.0,4.6,0.13,0,0.24); jingle(0.0,0.08)
beep(1.0,0.2,2200)
# cuenta atras: 10..2 cada 1,6 s desde 1,4; el 1 se alarga
for k in range(10): beep(1.4+k*1.6,0.1,1500 if k<9 else 2000)
steps(2.6,5.6,0.1,0.25,200); add(noise_burst(0.3,0.5,0.06),5.6,0.2)
bouncy(5.6,9.0,0.08,0,0.3); add(chirp(400,900,0.2),6.5,0.12)
# mete barriga
add(chirp(900,250,0.6),9.3,0.25); suspense(10.2,18.5,0.12)
for k in range(30): beep(15.8+k*0.09,0.03,2000)
# pop + clic
add(chirp(300,1200,0.15),18.5,0.3); add(thud(0.2,120),18.95,0.35); add(chirp(1200,300,0.3),18.98,0.15)
clic(19.0,0.5); add(noise_burst(0.25,0.6,0.05),19.0,0.25)
# la foto
fanfare(19.7,0.15); bouncy(19.7,24.6,0.08,0,0.3); sadtrombone(21.8,0.2)
# otra
add(thud(0.5,60),24.6,0.5); dundun(24.8,0.3); suspense(26.0,29.4,0.08)
# foto 23
bouncy(29.4,38.0,0.06,-5,0.32)
for k in range(3): beep(33.0+k*1.6,0.1,1500)
save('audio.wav')
