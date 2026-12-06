import numpy as np, wave, sys
DUR=float(sys.argv[1]); OUT=sys.argv[2]; SEED=int(sys.argv[3]) if len(sys.argv)>3 else 0
np.random.seed(SEED)
SR=44100; bpm=100; beat=60/bpm
t=np.arange(int(SR*DUR))/SR; out=np.zeros_like(t)
def n2f(n): return 440*2**((n-69)/12)
PROGS=[[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],[[48,52,55],[55,59,62],[57,60,64],[53,57,60]],[[50,53,57],[55,59,62],[48,52,55],[57,60,64]],[[52,55,59],[48,52,55],[55,59,62],[50,54,57]]]
chords=PROGS[SEED%4]; bpm=[100,96,104,92][SEED%4]; beat=60/bpm
bar=4*beat
for b in range(int(DUR/bar)+1):
    ch=chords[b%4]; s=int(b*bar*SR); e=min(int((b+1)*bar*SR),len(t))
    if s>=len(t): break
    tt=t[s:e]-t[s]; env=np.minimum(1,tt/0.3)*np.exp(-tt*0.25)
    for n in ch:
        f=n2f(n); out[s:e]+=0.05*env*(np.sin(2*np.pi*f*tt)+0.3*np.sin(4*np.pi*f*tt)+0.12*np.sin(6*np.pi*f*tt))
    f=n2f(ch[0]-12); out[s:e]+=0.10*env*np.sin(2*np.pi*f*tt)
    # pluck arpeggio 8ths
    for k in range(8):
        ps=s+int(k*beat/2*SR); pe=min(ps+int(0.4*SR),len(t))
        if ps>=len(t): break
        pt=t[ps:pe]-t[ps]; f=n2f(ch[[0,1,2,1,0,2,1,2][k]]+12)
        out[ps:pe]+=0.045*np.exp(-pt*9)*np.sin(2*np.pi*f*pt)
nb=int(DUR/beat)
for k in range(nb):
    s=int(k*beat*SR)
    if k*beat>=4:  # drums start after 4s
        kt=np.arange(int(0.25*SR))/SR; e=min(s+len(kt),len(t)); kt=kt[:e-s]
        out[s:e]+=0.35*np.exp(-kt*18)*np.sin(2*np.pi*(50+80*np.exp(-kt*40))*kt)
        hs=s+int(beat/2*SR); ht=np.arange(int(0.05*SR))/SR; he=min(hs+len(ht),len(t))
        if hs<len(t): out[hs:he]+=0.04*np.exp(-ht[:he-hs]*80)*np.random.randn(he-hs)
        if k%2==1:
            st=np.arange(int(0.18*SR))/SR; se=min(s+len(st),len(t))
            out[s:se]+=0.10*np.exp(-st[:se-s]*22)*np.random.randn(se-s)
fade=np.ones_like(t); fade[-SR*2:]=np.linspace(1,0,SR*2); fade[:int(SR*0.5)]=np.linspace(0,1,int(SR*0.5))
out*=fade; out=out/np.max(np.abs(out))*0.8
st=np.stack([out,np.roll(out,200)],1)
with wave.open(OUT,'wb') as w:
    w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((st*32767).astype(np.int16).tobytes())
