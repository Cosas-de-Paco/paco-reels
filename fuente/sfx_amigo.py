import sys; sys.argv=['x','38.0']; exec(open('sfx_saga.py').read())
# Reel 28: El amigo invisible de la oficina
for c in [4.2,8.6,15.2,22.4,29.6]: add(swoosh(0.25),c-0.1,0.22)
bouncy(0.0,4.2,0.13,0,0.24); jingle(0.0,0.08)
add(noise_burst(0.25,0.4,0.05),0.3,0.15); add(chirp(500,1200,0.2),1.0,0.15); add(noise_burst(0.15,0.3,0.03),2.3,0.15)
# el jefe
suspense(4.2,5.3,0.1); add(thud(0.5,60),5.3,0.6); add(screech(5.3,0.6,0.18) if False else chirp(900,300,0.5),5.3,0.2); dundun(5.6,0.35)
# presupuesto
bouncy(8.6,12.8,0.08,-3,0.3); add(chirp(300,600,0.3),11.0,0.12)
fanfare(12.85,0.18); jingle(12.9,0.12)
# intercambio
bouncy(15.2,22.4,0.1,5,0.24); add(noise_burst(0.3,0.4,0.06),16.4,0.2); add(bell(1800,1.2),17.1,0.1); jingle(17.2,0.1)
for k in [19.6,19.9,20.2]: add(bell(2400,0.6),k,0.06)
# gracias Martinez
add(thud(0.6,60),24.9,0.6); add(chirp(800,200,0.4),24.9,0.2); suspense(25.0,29.6,0.1)
# llavero
bouncy(29.6,31.9,0.07,0,0.3); add(noise_burst(0.2,0.4,0.05),31.2,0.15)
sadtrombone(32.2,0.18); add(bell(3000,0.4),32.1,0.08)
fanfare(35.15,0.1); bouncy(35.4,38.0,0.06,0,0.3)
save('audio.wav')
