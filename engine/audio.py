import numpy as np, wave, sys, json
SR=44100; D=float(sys.argv[1]); ev=json.loads(sys.argv[2]); out=sys.argv[3]
n=int(SR*D); t=np.arange(n)/SR; mix=np.zeros(n)
# soft lo-fi chord bed: Am - F - C - G, 2s each
roots=[220.0,174.61,261.63,196.0]; thirds=[[0,3,7],[0,4,7],[0,4,7],[0,4,7]]
for i in range(int(D/2)+1):
    s=int(i*2*SR); e=min(n,s+int(2.2*SR))
    if s>=n: break
    tt=np.arange(e-s)/SR; env=np.minimum(1,tt/0.3)*np.exp(-tt*0.6)
    r=roots[i%4]
    for k in thirds[i%4]:
        f=r*2**(k/12); mix[s:e]+=0.05*env*(np.sin(2*np.pi*f*tt)+0.3*np.sin(2*np.pi*2*f*tt))
    mix[s:e]+=0.06*env*np.sin(2*np.pi*r/2*tt)
    # pluck arpeggio
    for j,k in enumerate([0,7,12,7]):
        ps=s+int(j*0.5*SR); pe=min(n,ps+int(0.45*SR))
        if ps>=n: break
        pt=np.arange(pe-ps)/SR; f=r*2*2**(k/12)
        mix[ps:pe]+=0.035*np.exp(-pt*7)*np.sin(2*np.pi*f*pt)
# soft kick+hat
for b in np.arange(0,D,0.5):
    s=int(b*SR); e=min(n,s+int(0.25*SR)); tt=np.arange(e-s)/SR
    if int(b*2)%2==0: mix[s:e]+=0.12*np.exp(-tt*18)*np.sin(2*np.pi*(55+60*np.exp(-tt*30))*tt)
    else:
        h=np.random.randn(e-s)*np.exp(-tt*60)*0.025; mix[s:e]+=h
rng=np.random.default_rng(1)
def add(at,sig):
    s=int(at*SR); e=min(n,s+len(sig)); mix[s:e]+=sig[:e-s]
for kind,at in ev:
    if kind=='pop':
        tt=np.arange(int(0.12*SR))/SR; add(at,0.25*np.exp(-tt*40)*np.sin(2*np.pi*(900-500*tt/0.12)*tt))
    elif kind=='whoosh':
        L=int(0.8*SR); tt=np.arange(L)/SR; x=rng.standard_normal(L)
        # moving lowpass via cumulative smoothing
        y=np.zeros(L); a=0
        for i in range(L):
            c=0.02+0.25*np.sin(np.pi*i/L); a=a+c*(x[i]-a); y[i]=a
        add(at,0.35*np.sin(np.pi*tt/0.8)**2*y)
    elif kind=='tick':
        tt=np.arange(int(0.03*SR))/SR; add(at,0.12*np.exp(-tt*200)*np.sin(2*np.pi*2500*tt))
    elif kind=='thud':
        tt=np.arange(int(0.25*SR))/SR; add(at,0.3*np.exp(-tt*20)*np.sin(2*np.pi*(120-60*tt)*tt))
fade=np.minimum(1,np.minimum(t/0.8,(D-t)/1.2)); mix*=fade
mix=mix/max(1e-9,np.abs(mix).max())*0.85
w=wave.open(out,'wb'); w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes((mix*32767).astype(np.int16).tobytes()); w.close()
