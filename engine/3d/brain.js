// Miya (2026-12-15): haqiqiy inson miyasi po'stlog'i (FreeSurfer fsaverage5, nilearn orqali; data/brain.bin), procedural miyacha va miya ustuni, neyron.
// brain(): +x — peshona (old), +y — tepa. O'lcham ~2 (x), ~1.5 (y), ~1.6 (z).
import * as T from 'three';
import {mat,mesh} from '/e/parts.js';
const PI=Math.PI;
let cache=null;
async function cortexGeo(){if(cache)return cache;const j=await(await fetch('/e/data/brain.json')).json(),b=await(await fetch('/e/data/brain.bin')).arrayBuffer();
 const n=j.n;let o=0;const P=new Int16Array(b,o,n*3);o+=n*6;const N=new Int16Array(b,o,n*3);o+=n*6;const S=new Uint8Array(b,o,n);o+=n+(n%2);
 const F=j.u32?new Uint32Array(b,o,j.f*3):new Uint16Array(b,o,j.f*3);
 const pos=new Float32Array(n*3),nor=new Float32Array(n*3),col=new Float32Array(n*3);
 const a=new T.Color(0xf2b3ae),c=new T.Color(0x9e4250);
 for(let i=0;i<n*3;i++){pos[i]=P[i]/32767;nor[i]=N[i]/32767}
 for(let i=0;i<n;i++){const t=S[i]/255;col[i*3]=a.r*(1-t)+c.r*t;col[i*3+1]=a.g*(1-t)+c.g*t;col[i*3+2]=a.b*(1-t)+c.b*t}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(pos,3));g.setAttribute('normal',new T.BufferAttribute(nor,3));g.setAttribute('color',new T.BufferAttribute(col,3));g.setIndex(new T.BufferAttribute(F,1));
 cache=g;return g}
// miyacha: burmali (folia) ellipsoid
function cerebellum(m){const geo=new T.SphereGeometry(1,96,64),p=geo.attributes.position,v=new T.Vector3();
 for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const f=1+.018*Math.sin(v.y*34+Math.sin(v.z*5)*1.5);v.multiplyScalar(f);p.setXYZ(i,v.x,v.y,v.z)}geo.computeVertexNormals();
 const o=new T.Mesh(geo,m);o.scale.set(.36,.23,.62);return o}
export async function brain(opt={}){const g=new T.Group();const geo=await cortexGeo();
 const cm=mat(0xffffff,.62,0,{vertexColors:true,clearcoat:.18,clearcoatRoughness:.5,sheen:.5,sheenColor:new T.Color(0xffc9c4),...(opt.cm||{})});
 const cx=new T.Mesh(geo,cm);g.add(cx);g.cortex=cx;
 const cbm=mat(0xd88a8c,.6,0,{clearcoat:.15,clearcoatRoughness:.5,sheen:.4,sheenColor:new T.Color(0xffc9c4)});
 const cb=cerebellum(cbm);cb.position.set(-.58,-.46,0);cb.rotation.z=.35;g.add(cb);
 const st=mesh(new T.CylinderGeometry(.13,.1,.6,40),mat(0xe0a49c,.6,0,{clearcoat:.1}),-.25,-.68,0);st.rotation.z=-.35;g.add(st);
 return g}
// tarmoqlangan tolalar (dendrit) — tasodifiy, lekin barqaror
let seed=5;export const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;export const setSeed=s=>seed=s;
function branch(g,m,start,dir,len,r,depth){const pts=[start.clone()];let p=start.clone(),d=dir.clone();const n=5;for(let i=0;i<n;i++){d.add(new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(.5)).normalize();p=p.clone().addScaledVector(d,len/n);pts.push(p)}
 g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),24,r,10),m));g.add(mesh(new T.SphereGeometry(r*.9,10,8),m,...p.toArray()));
 if(depth>0)for(let k=0;k<2;k++){const nd=d.clone().add(new T.Vector3(rnd()-.5,rnd()-.5,rnd()-.5).multiplyScalar(1.4)).normalize();branch(g,m,pts[3+k],nd,len*.6,r*.6,depth-1)}}
// neyron: tana (0,0,0) da, akson +x tomonga axLen uzunlikda; o.axonPt(u) — akson bo'ylab nuqta
export function neuron(c=0xf0a64a,axLen=1.8,myelin=true){setSeed(9);const g=new T.Group(),m=mat(c,.35,0,{clearcoat:.6,sheen:.5,sheenColor:new T.Color(0xfff0c0)});
 const soma=new T.Mesh(new T.IcosahedronGeometry(.22,5),m);const p=soma.geometry.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);v.multiplyScalar(1+.12*Math.sin(v.x*12)*Math.sin(v.y*9));p.setXYZ(i,v.x,v.y,v.z)}soma.geometry.computeVertexNormals();g.add(soma);
 g.add(mesh(new T.SphereGeometry(.08,20,14),mat(0x7a2c8f,.4,0,{clearcoat:1}),.05,.04,.15));
 for(let i=0;i<6;i++){const a=PI*.45+i*PI*1.1/5;const d=new T.Vector3(Math.cos(a),Math.sin(a),(rnd()-.5)*.8).normalize();branch(g,m,d.clone().multiplyScalar(.18),d,.55,.045,2)}
 const axPts=[[.18,0,0],[axLen*.35,.05,.05],[axLen*.7,-.05,-.03],[axLen,0,0]].map(a=>new T.Vector3(...a));const cu=new T.CatmullRomCurve3(axPts);
 g.add(new T.Mesh(new T.TubeGeometry(cu,60,.035,10),m));
 if(myelin){const mm=mat(0xf4f1ea,.3,0,{clearcoat:.8});const ns=7;for(let i=0;i<ns;i++){const u0=.08+i*.86/ns,u1=u0+.86/ns-.025;const sub=new T.CatmullRomCurve3([...Array(6)].map((_,k)=>cu.getPoint(u0+(u1-u0)*k/5)));g.add(new T.Mesh(new T.TubeGeometry(sub,12,.075,16),mm))}}
 const tm=m;for(let k=0;k<5;k++){const d=new T.Vector3(1,(k-2)*.45,(rnd()-.5)*.6).normalize();const e=axPts[3];const pts=[e,e.clone().addScaledVector(d,.15),e.clone().addScaledVector(d,.3)];g.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),8,.02,8),tm));g.add(mesh(new T.SphereGeometry(.045,12,10),tm,...pts[2].toArray()))}
 g.axon=cu;g.axonPt=u=>cu.getPoint(Math.max(0,Math.min(1,u)));return g}
// porlovchi nuqta
export const glow=(c=0xfff3a0,r=.06)=>{const g=new T.Group();g.add(mesh(new T.SphereGeometry(r,16,12),new T.MeshBasicMaterial({color:c,toneMapped:false})));const h=mesh(new T.SphereGeometry(r*2.4,16,12),new T.MeshBasicMaterial({color:c,transparent:true,opacity:.28,depthWrite:false,toneMapped:false}));g.add(h);g.halo=h;return g};
