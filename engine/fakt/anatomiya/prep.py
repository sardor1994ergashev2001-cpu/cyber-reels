import re,os,subprocess,json,gzip,numpy as np,trimesh
from concurrent.futures import ThreadPoolExecutor
B="https://raw.githubusercontent.com/Kevin-Mattheus-Moerman/BodyParts3D/main/assets/BodyParts3D_data/stl/"
h=set(open('have.txt').read().split())
P={r[0]:r[-1] for r in (l.rstrip('\n').split('\t') for l in open('parts_list_e.txt',errors='ignore')) if r[0] in h}
bone=r'(occipital bone|frontal bone|sphenoid bone|ethmoid|vomer|mandible|hyoid bone|atlas|axis|sacrum|manubrium|body of sternum|xiphoid process|.* vertebra|.* (clavicle|scapula|hip bone|humerus|radius|ulna|femur)|.*(metacarpal bone)|.*phalanx of .*(finger|thumb)|.*(scaphoid|lunate|triquetral|pisiform|trapezium|trapezoid|capitate|hamate)|(right|left) (temporal bone|parietal bone|zygomatic bone|lacrimal bone|nasal bone|maxilla|palatine bone)|.*nasal concha|.* tooth|.* rib)'
bones=[k for k,v in P.items() if re.fullmatch(bone,v) and 'disk' not in v]
disk=[k for k,v in P.items() if 'costal cartilage' in v or v.startswith('intervertebral disk')]
heart={'wall':['FMA7274'],'art':['FMA3736','FMA3768'],'pa':['FMA66326'],'pv':['FMA66643'],'vc':['FMA4720'],
 'cor':['FMA3818','FMA76994','FMA3895','FMA3802','FMA3840nsn','FMA3862nsn','FMA4685'],'cv':['FMA4706','FMA4707','FMA76751','FMA4713','FMA71567']}
al=bones+disk+sum(heart.values(),[])
def dl(k):
    f=f'stl/{k}.stl'
    if not os.path.exists(f): subprocess.run(['curl','-sf','--retry','3','-o',f,B+k+'.stl'])
    return os.path.exists(f)
with ThreadPoolExecutor(8) as ex: ok=list(ex.map(dl,al))
print(len(bones),len(disk),sum(ok),len(al))
def load(ks,target):
    ms=[]
    for k in ks:
        m=trimesh.load(f'stl/{k}.stl'); m.merge_vertices()
        if len(m.faces)>target: m=m.simplify_quadric_decimation(face_count=target)
        ms.append(m)
    m=trimesh.util.concatenate(ms); return m
def save(name,m,col=None):
    n=m.vertex_normals.astype('f4'); v=m.vertices.astype('f4')
    d={'n':len(v),'f':len(m.faces),'col':col is not None}
    b=v.tobytes()+n.tobytes()+(col.astype('f4').tobytes() if col is not None else b'')+m.faces.astype('u4').tobytes()
    open(name+'.bin','wb').write(b); json.dump(d,open(name+'.json','w')); print(name,d,m.bounds.round(0).tolist())
os.makedirs('web',exist_ok=True)
save('web/bones',load(bones,3500)); save('web/disk',load(disk,700))
for k,v in heart.items(): save('web/h_'+k,load(v,60000 if k=='wall' else 8000))
import nilearn,nibabel as nib
D=os.path.join(os.path.dirname(nilearn.__file__),'datasets/data/fsaverage5/')
vs=[];fs=[];cs=[];o=0
for s in('left','right'):
    g=nib.load(D+f'pial_{s}.gii.gz'); v,f=g.darrays[0].data,g.darrays[1].data
    c=nib.load(D+f'sulc_{s}.gii.gz').darrays[0].data
    vs.append(v);fs.append(f+o);cs.append(c);o+=len(v)
v=np.vstack(vs);f=np.vstack(fs);c=np.concatenate(cs)
att={'c':c}
m=trimesh.Trimesh(v,f,process=False)
nv,nf,na=trimesh.remesh.subdivide(v,f,vertex_attributes={'c':c.reshape(-1,1)}) 
m=trimesh.Trimesh(nv,nf,process=False); trimesh.smoothing.filter_taubin(m,iterations=6)
c=na['c'].ravel(); lo,hi=np.percentile(c,[8,92]);print('sulc',lo,hi);t=np.clip((c-lo)/(hi-lo),0,1)[:,None]
save('web/brain',m,np.array([[.80,.42,.37]])*(1-t)+np.array([[.30,.06,.06]])*t)
