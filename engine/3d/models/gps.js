// GPS: Yer atrofida yo'ldoshlar, ulardan signal yerdagi nuqtaga (sizga) keladi
import * as S from '/e/space.js';
export default async({T,G,P})=>{const st=S.stars(G),et=await S.loadEarth();const e=S.earth(.72,et);e.position.set(0,-.35,0);G.add(e);
 const pin=new T.Group(),pm=P.mat(0xff2d3d,.3,.1,{clearcoat:1});pin.add(P.mesh(new T.SphereGeometry(.09,24,18),pm,0,.13,0));const cn=P.mesh(new T.ConeGeometry(.07,.16,24),pm,0,.02,0);cn.rotation.x=Math.PI;pin.add(cn);pin.position.set(-.08,.22,.62);G.add(pin);
 const sats=[[-1.45,.75,.2],[-.55,1.05,-.2],[.55,1.0,.1],[1.45,.7,-.1]].map((p,i)=>{const s=P.satellite(.32);s.position.set(...p);s.rotation.z=-p[0]*.25;G.add(s);return s});
 const dm=new T.MeshBasicMaterial({color:0x5ee7ff,transparent:true,toneMapped:false});const dots=[];sats.forEach((s,i)=>{for(let k=0;k<4;k++){const d=P.mesh(new T.SphereGeometry(.035,12,10),dm);G.add(d);dots.push([d,i,k])}});
 const lm=new T.MeshBasicMaterial({color:0x5ee7ff,transparent:true,opacity:.28,toneMapped:false});sats.forEach(s=>{const a=s.position.clone(),b=pin.position.clone().add(new T.Vector3(0,.13,0)),d=b.clone().sub(a);const c=P.mesh(new T.CylinderGeometry(.008,.008,d.length(),8),lm);c.position.copy(a.clone().add(b).multiplyScalar(.5));c.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());G.add(c)});
 return t=>{st(t);e.tick(t*.15);const tg=pin.position.clone().add(new T.Vector3(0,.13,0));
  dots.forEach(([d,i,k])=>{const f=(t*.45+k/4+i*.13)%1;d.position.lerpVectors(sats[i].position,tg,f);d.material.opacity=1});
  sats.forEach((s,i)=>{s.position.y+=.0;s.rotation.y=.3*Math.sin(t*.8+i)});pin.position.y=.22+.03*Math.abs(Math.sin(t*3));pin.scale.setScalar(1+.12*Math.max(0,Math.sin(t*3)));G.rotation.y=.08*Math.sin(t*.5)}}
