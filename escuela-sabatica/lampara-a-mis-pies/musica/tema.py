# Tema propio y original del juego «Lámpara a mis pies»: 16 compases alegres en do mayor, tocados dos veces.
# El juego repite sin fin la segunda vuelta (de L a 2L segundos).
import tinysoundfont, numpy as np, subprocess, wave
SR=44100; SF='/usr/share/sounds/sf2/TimGM6mb.sf2'; BPM=126; q=60/BPM
N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
midi=lambda n: 12*(int(n[-1])+1)+N[n[0]]
MEL="""E5:.5 G5:.5 C6:1 G5:.5 E5:.5 G5:1 | E5:.5 G5:.5 A5:.5 G5:.5 E5:1 C5:1 | F5:.5 A5:.5 C6:1 A5:.5 F5:.5 A5:1 | G5:.5 B5:.5 D6:1 B5:.5 G5:.5 D5:1 |
E5:.5 G5:.5 C6:1 E6:1 D6:.5 C6:.5 | A5:1 C6:.5 A5:.5 E5:1 A5:1 | F5:.5 G5:.5 A5:1 C6:.5 A5:.5 F5:1 | G5:1 B5:.5 D6:.5 G5:2 |
C6:.5 C6:.5 G5:1 E5:.5 G5:.5 C6:1 | D6:.5 C6:.5 G5:1 E5:1 G5:1 | A5:.5 A5:.5 F5:1 C6:.5 A5:.5 F5:1 | B5:.5 A5:.5 G5:1 D6:1 B5:1 |
A5:.5 C6:.5 E6:1 C6:.5 A5:.5 E5:1 | F5:.5 A5:.5 C6:1 A5:1 F5:1 | G5:.5 A5:.5 B5:.5 D6:.5 G6:1 D6:1 | C6:1 E6:.5 G6:.5 C6:2"""
CH="C C F G C Am F G C C F G Am F G C".split()
AC={'C':(48,[0,4,7]),'F':(41,[0,4,7]),'G':(43,[0,4,7]),'Am':(45,[0,3,7])}
M=[(midi(t.split(':')[0]),float(t.split(':')[1])) for t in MEL.replace('|',' ').split()]
tot=sum(d for _,d in M); assert tot==64,tot
ev=[]; add=lambda t,ch,n,v,d: ev.append((t*q,ch,int(n),int(v),d*q)); rng=np.random.default_rng(3)
for p in range(2):
    t0=p*tot; t=t0
    for n,d in M:
        add(t,0,n-12,88+int(rng.integers(-5,6)),d*.9)
        if p==1: add(t,4,n,58,d*.95)
        t+=d
    for b,c in enumerate(CH):
        r,iv=AC[c]; tri=[r+12+i for i in iv]; tb=t0+b*4
        add(tb,2,r-12 if r-12>=31 else r,78,1.4); add(tb+2,2,(r-12 if r-12>=31 else r)+7,66,1.4)
        for k in range(8): add(tb+k*.5,1,tri[[0,2,1,2][k%4]]+12,(50 if k%2==0 else 40)+int(rng.integers(-3,4)),.45)
        for k in range(8): add(tb+k*.5,9,70,30 if k%2 else 20,.1)
        add(tb+1,9,76,46,.1); add(tb+3,9,76,46,.1); add(tb+3.5,9,77,34,.1)
dur=2*tot*q
s=tinysoundfont.Synth(samplerate=SR); sf=s.sfload(SF)
for ch,prog in ((0,12),(1,45),(2,32),(4,73)): s.program_select(ch,sf,0,prog)
s.program_select(9,sf,128,0,True)
for ch,vol,pan in ((0,118,64),(1,84,40),(2,100,64),(4,84,84),(9,78,64)): s.control_change(ch,7,vol); s.control_change(ch,10,pan)
acc=[]
for (t,ch,n,v,d) in ev: acc.append((t,1,ch,n,v)); acc.append((t+d,0,ch,n,0))
acc.sort(key=lambda x:(x[0],x[1])); out=[]; pos=0; i=0; N_=int(round(dur*SR))
while pos<N_:
    while i<len(acc) and int(acc[i][0]*SR)<=pos:
        _,on,ch,n,v=acc[i]; (s.noteon(ch,n,v) if on else s.noteoff(ch,n)); i+=1
    nxt=min(N_,int(acc[i][0]*SR)) if i<len(acc) else N_
    k=max(1,nxt-pos); out.append(np.frombuffer(bytes(s.generate(k)),dtype=np.float32).copy()); pos+=k
a=np.concatenate(out).reshape(-1,2); a/=max(1e-6,np.abs(a).max())*1.15
w=wave.open('/tmp/tema.wav','wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR); w.writeframes((a*32767).astype('<i2').tobytes()); w.close()
subprocess.run(['ffmpeg','-y','-loglevel','error','-i','/tmp/tema.wav','-af','highpass=f=40,lowpass=f=11000,volume=-5dB','-ar','44100','-b:a','112k','tema.mp3'],check=True)
print('vuelta',round(tot*q,4),'s; total',round(dur,3))
