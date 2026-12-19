// Grenlandiya: Yer shari Grenlandiya tomoni bilan, orol ustida yonib turgan halqa, atrofida muz parchalari
import * as S from '/e/space.js';import * as Q from '/e/geo.js';
export default async({T,G,P})=>{const tx=await S.loadEarth();const R=1.0;const g=new T.Group();g.position.y=.05;G.add(g);
 const b=new T.Mesh(new T.SphereGeometry(R,128,96),new T.MeshPhysicalMaterial({map:tx,roughness:.45,emissive:0xffffff,emissiveMap:tx,emissiveIntensity:.32}));g.add(b);
 const gl=S.glow(R*2.9,'170,220,255',.5);gl.position.z=-.3;G.add(gl);gl.position.y=.05;
 // lat 72, lon -41 nuqta (three.js SphereGeometry koordinatasi)
 const lat=72*Math.PI/180,lon=-41,phi=(lon+180)/360*2*Math.PI,th=Math.PI/2-lat;const v=new T.Vector3(-Math.cos(phi)*Math.sin(th),Math.cos(th),Math.sin(phi)*Math.sin(th));
 const mk=new T.Group();mk.position.copy(v.clone().multiplyScalar(R*1.01));mk.lookAt(v.clone().multiplyScalar(3));b.add(mk);
 const rm=new T.MeshBasicMaterial({color:0x6fe3ff,transparent:true,toneMapped:false,depthWrite:false});const ring=P.mesh(new T.TorusGeometry(.3,.016,12,96),rm);mk.add(ring);
 const rm2=rm.clone();const ring2=P.mesh(new T.TorusGeometry(.3,.01,12,96),rm2);mk.add(ring2);
 const ice=P.mat(0xe8f7ff,.12,0,{transparent:true,opacity:.92,clearcoat:1,emissive:0x8fd2ff,emissiveIntensity:.3});const C=[];
 for(let i=0;i<7;i++){const s=.1+.06*((i*5)%3);const o=P.mesh(new T.IcosahedronGeometry(s,0),ice);o.u=i;G.add(o);C.push(o)}
 // b.rotation: Grenlandiya kameraga qarasin
 return t=>{const k=P.ease(t,0,.9);g.scale.setScalar(.6+.4*k);g.rotation.x=1.0;b.rotation.y=-0.85+.18*Math.sin(t*.5);g.rotation.z=.0;
  const q=(t*.6)%1;ring2.scale.setScalar(1+q*.8);rm2.opacity=.8*(1-q);ring.scale.setScalar(1+.04*Math.sin(t*4));
  C.forEach(o=>{const a=o.u/7*Math.PI*2+t*.25;o.position.set(Math.cos(a)*1.55,.05+Math.sin(a)*.95,.2*Math.sin(a*2));o.rotation.set(t*.4+o.u,t*.3,0)})}}
