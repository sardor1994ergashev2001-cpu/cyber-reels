#!/usr/bin/env python3
# Usage: law_audio.py duration t_end out.wav  — cinematic bed for law reels
import numpy as np, wave, sys
SR=44100; D=float(sys.argv[1]); TE=float(sys.argv[2]); out=sys.argv[3]
n=int(SR*D); t=np.arange(n)/SR; rng=np.random.default_rng(3)
mix=np.zeros(n)
# warm drone: Dm add9 pad with slow swell
for f,a in [(73.42,.10),(110.0,.06),(146.83,.05),(174.61,.035),(220.0,.03),(329.63,.015)]:
    mix+=a*np.sin(2*np.pi*f*t+0.3*np.sin(2*np.pi*0.1*t))*(0.75+0.25*np.sin(2*np.pi*0.07*t+f))
# airy noise
x=rng.standard_normal(n); y=np.convolve(x,np.ones(200)/200,'same'); mix+=0.08*y
def add(at,sig):
    s=int(at*SR)
    if s>=n: return
    e=min(n,s+len(sig)); mix[s:e]+=sig[:e-s]
def boom(at,g=1.0):
    L=int(2.5*SR); tt=np.arange(L)/SR
    add(at,g*(0.6*np.exp(-tt*2.2)*np.sin(2*np.pi*(48+40*np.exp(-tt*8))*tt)+0.15*np.exp(-tt*6)*np.convolve(rng.standard_normal(L),np.ones(30)/30,'same')))
def riser(end,dur=2.0):
    L=int(dur*SR); tt=np.arange(L)/SR; nz=rng.standard_normal(L); y=np.zeros(L); a=0
    for i in range(L):
        c=0.01+0.4*(i/L)**2; a+=c*(nz[i]-a); y[i]=a
    add(end-dur,0.5*(tt/dur)**2*y+0.08*(tt/dur)*np.sin(2*np.pi*(200+600*(tt/dur)**2)*tt))
def shimmer(at):
    L=int(1.2*SR); tt=np.arange(L)/SR
    add(at,sum(0.05*np.exp(-tt*3)*np.sin(2*np.pi*f*tt) for f in (1318.5,1760,2637)))
boom(1.0,0.8); shimmer(1.1); boom(2.5,1.0); shimmer(2.6); add(6.0,np.zeros(1))
riser(TE+0.2,2.0); boom(TE+0.2,1.1); shimmer(TE+0.3)
fade=np.minimum(1,np.minimum(t/1.0,(D-t)/1.5)); mix*=fade
mix=mix/np.abs(mix).max()*0.85
w=wave.open(out,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
