// Sahroi Kabir: qum barxanlari, issiq quyosh, havoda qum zarralari, tuyalar karvoni siluetlari
import * as Q from '/e/geo.js';import {fbm} from '/e/space.js';import * as S from '/e/space.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.55;A.rotation.x=.32;
 const hf=(x,z)=>{const d=.28*Math.pow(Math.max(0,Math.sin(x*2.1+z*.9+.6*Math.sin(z*1.7))),2)+.18*Math.pow(Math.max(0,Math.sin(x*3.3-z*1.4+1.3)),3)+.05*fbm(x*2,z*2,2);return d*(1-Math.pow(Math.min(1,Math.hypot(x/2.3,z/1.2)),6))};
 const sand=Q.terrain(4.6,2.4,200,hf,(h,x,z,sl)=>Q.ramp([[176,112,52],[214,152,78],[238,190,112],[250,214,150]],h*2.6+.25-sl*.9+.06*Math.sin(x*60+z*13)),1);sand.scale.z=.52;A.add(sand);
 const sun=S.sun(.32);sun.position.set(1.35,.82,-1.2);G.add(sun);
 const cm=P.mat(0x5a3a1c,.8),cam=[];const camel=()=>{const g=new T.Group();g.add(P.mesh(new T.SphereGeometry(.1,20,14),cm,0,.17,0));g.children[0].scale.set(1.5,.7,.7);g.add(P.mesh(new T.SphereGeometry(.06,16,12),cm,0,.24,0));
  const nk=P.mesh(new T.CylinderGeometry(.022,.03,.16,10),cm,.15,.24,0);nk.rotation.z=-.7;g.add(nk);g.add(P.mesh(new T.SphereGeometry(.035,14,10),cm,.21,.3,0));
  for(const [x,z] of [[-.09,-.04],[-.09,.04],[.09,-.04],[.09,.04]]){g.add(P.mesh(new T.CylinderGeometry(.013,.011,.17,8),cm,x,.08,z))}return g};
 for(let i=0;i<3;i++){const c=camel();c.scale.setScalar(.9);A.add(c);cam.push(c)}
 const dust=[];for(let i=0;i<40;i++){const d=P.mesh(new T.SphereGeometry(.008+.008*(i%3),6,5),P.mat(0xffd9a0,.9,0,{transparent:true,opacity:.7}));d.u=i;A.add(d);dust.push(d)}
 return t=>{A.rotation.y=.25*Math.sin(t*.4);sun.rotation&&sun.children[0].rotateY(.01);
  cam.forEach((c,i)=>{const x=-1.6+((t*.12+i*.28)%3.2);const z=.15;c.position.set(x,hf(x,z/.52)+.0,z);c.position.y+=0;c.rotation.y=0;c.children.slice(5).forEach((l,j)=>l.rotation.z=.35*Math.sin(t*6+j*1.6+i))});
  dust.forEach(d=>{const k=(t*.25+d.u/40)%1;d.position.set(-2+k*4,.1+.5*Math.abs(Math.sin(d.u*1.7))+.08*Math.sin(t*2+d.u),-.4+(d.u%7)/7*.9);d.material.opacity=.7*Math.sin(Math.PI*k)})}}
