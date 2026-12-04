import sys; sys.argv=['x','38']; exec(open('sfx_saga.py').read())
# Reel 30: El jersey de renos de la abuela
for c in [4.6,9.4,15.0,20.0,27.5,31.6]: add(swoosh(0.25),c-0.1,0.22)
bouncy(0.0,4.6,0.13,0,0.24); jingle(0.0,0.08)
# papel rasgado
add(noise_burst(0.5,0.35,0.12),0.5,0.4); add(noise_burst(0.3,0.5,0.06),0.8,0.25)
fanfare(1.25,0.15); add(chirp(900,250,0.6),1.6,0.25)
bouncy(4.6,9.4,0.08,0,0.3); add(chirp(400,900,0.2),7.4,0.12)
# PIC y villancico de la nariz (Jingle Bells, onda cuadrada barata)
add(chirp(2400,2400,0.06),10.2,0.2)
def jb(t0,g=0.09,rep=1):
    E,D,C,G=n(4,C5),n(2,C5),n(0,C5),n(7,C5)
    seq=[E,E,E,0,E,E,E,0,E,G,C,D,E,0,0,0]
    for r in range(rep):
        for i,f in enumerate(seq):
            if f: t=tt(0.16); add(np.sign(np.sin(2*np.pi*f*t))*np.exp(-t/0.12)*0.6,t0+(r*len(seq)+i)*0.2,g)
C5=523.25
jb(10.6,0.08,1); jb(13.8,0.06,1)
jb(15.4,0.05,1); steps(16.6,20.0,0.2,0.2,200)
# calle
jb(20.2,0.05,2); 
for k in range(5): add(chirp(500+k*40,300,0.12),21.0+k*0.25,0.08); add(chirp(450+k*30,280,0.12),21.6+k*0.25,0.07)
add(noise_burst(0.25,0.6,0.05),24.2,0.25); add(chirp(2400,1800,0.03),24.2,0.2)
dundun(24.5,0.3)
# casa
add(noise_burst(0.8,0.05,0.4),27.7,0.15)
add(thud(0.5,60),29.7,0.5); dundun(29.8,0.3)
# conjunto completo
jb(31.8,0.07,2); bouncy(31.8,38.0,0.06,0,0.3); sadtrombone(35.0,0.15)
save('audio.wav')
