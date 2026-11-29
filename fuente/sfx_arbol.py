import sys; sys.argv=['x','38']; exec(open('sfx_saga.py').read())
# Reel 26: Las luces del árbol
def boing(t0,g=0.3): add(chirp(180,520,0.25),t0,g); add(chirp(520,260,0.3),t0+0.2,g*0.6)
def clic(t0,g=0.35): add(noise_burst(0.03,0.2,0.01),t0,g); add(chirp(2400,1800,0.03),t0,g*0.5)
for c in [5.4,9.4,12.6,16.0,20.6,27.4,32.0,35.2]: add(swoosh(0.25),c-0.1,0.22)
bouncy(0.0,5.4,0.13,0,0.24); jingle(0.0,0.08)
boing(0.35); add(thud(0.2,90),1.15,0.4); add(noise_burst(0.4,0.6,0.08),1.2,0.2)
sadtrombone(3.2,0.16)
# flashback enero
for k in range(13): add(thud(0.08,140),5.8+k*0.2,0.25)
add(thud(0.15,80),8.35,0.45); bouncy(5.4,9.4,0.08,-5,0.3)
# desenredando
suspense(9.4,12.6,0.12)
for k in range(10): add(swoosh(0.12),9.6+k*0.3,0.08)
# tres horas despues
for k in range(14): tick(12.6+k*0.12,0.06)
fanfare(13.2,0.15); bouncy(13.4,16.0,0.1,3,0.24)
# enchufe
clic(16.7); suspense(17.4,18.0,0.08); sadtrombone(18.0,0.22)
# una por una
for k in range(26): clic(21.0+k*0.15,0.12)
suspense(21.0,25.0,0.1); dundun(25.0,0.25)
fanfare(26.25,0.3); jingle(26.3,0.15); bouncy(26.3,27.4,0.12,7,0.2)
# el gato
steps(27.7,28.5,0.1,0.15,320); hiss(28.3,0.4,0.1)
add(chirp(500,820,0.3),28.35,0.3)
for k in range(8): add(noise_burst(0.06,0.3,0.03),28.8+k*0.08,0.12)
creak(29.6,0.9,0.2); add(thud(0.5,60),30.5,0.6); add(noise_burst(0.6,0.7,0.12),30.5,0.4)
for k in range(6): add(bell(1200+k*180,0.4),30.6+k*0.05,0.06)
# envuelto
jingle(32.4,0.12); bouncy(32.3,35.2,0.08,0,0.3); add(chirp(700,500,0.5),33.6,0.12)
# enero otra vez
for k in range(13): add(thud(0.08,140),35.5+k*0.2,0.25)
add(chirp(500,820,0.3),35.8,0.3); bouncy(35.2,38.0,0.08,-5,0.3)
save('audio.wav')
