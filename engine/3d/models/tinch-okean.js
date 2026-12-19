// Tinch okeani: Yer shari Tinch okeani tomoni bilan (NASA Blue Marble), okean yuzasi yaltiraydi, atrofida to'lqin halqalari
import * as S from '/e/space.js';
export default async({T,G,P})=>{const st=S.stars(G,40),tx=await S.loadEarth();const R=.98;const g=new T.Group();g.position.y=.08;G.add(g);
 const b=new T.Mesh(new T.SphereGeometry(R,128,96),new T.MeshPhysicalMaterial({map:tx,roughness:.7,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.32}));g.add(b);
 const c=S.tex((x,y,z)=>{const n=S.fbm(x*3,y*5,z*3,6);return[255,255,255,Math.max(0,Math.min(1,(n-.6)*4))*120]},512,256);const cl=new T.Mesh(new T.SphereGeometry(R*1.015,64,48),new T.MeshStandardMaterial({map:c,transparent:true,depthWrite:false}));g.add(cl);
 const gl=S.glow(R*2.9,'90,180,255',.55);gl.position.z=-.3;g.add(gl);g.rotation.x=.05;
 const rings=[];for(let i=0;i<3;i++){const m=new T.MeshBasicMaterial({color:0x7fd8ff,transparent:true,toneMapped:false,depthWrite:false});const r=P.mesh(new T.TorusGeometry(R*1.02,.012,10,128),m);g.add(r);rings.push(r)}
 return t=>{st(t);const k=P.ease(t,0,.9);g.scale.setScalar(.55+.45*k);b.rotation.y=1.22+.25*Math.sin(t*.5)-.25;cl.rotation.y=b.rotation.y+t*.08;
  rings.forEach((r,i)=>{const q=(t*.45+i/3)%1;r.scale.setScalar(1+q*.35);r.material.opacity=.7*(1-q)});g.position.y=.08+.03*Math.sin(t*1.2)}}
