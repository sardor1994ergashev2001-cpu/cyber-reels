// Maslahat: GPS internetsiz ham ishlaydi — xaritani oldindan yuklab qo'y
import {mapDraw} from '/e/models/gps-qabul.js';
export default({T,G,P})=>{const ph=P.phone(mapDraw);ph.scale.setScalar(.75);ph.position.set(-.45,-.15,0);G.add(ph);
 const pin=new T.Group(),pm=P.mat(0xff2d3d,.3,.1,{clearcoat:1});pin.add(P.mesh(new T.SphereGeometry(.08,24,18),pm,0,.12,0));const cn=P.mesh(new T.ConeGeometry(.06,.14,24),pm,0,.02,0);cn.rotation.x=Math.PI;pin.add(cn);pin.position.set(0,0,.1);ph.add(pin);
 const s=P.satellite(.38);s.position.set(1.15,.85,0);G.add(s);
 const wf=P.wifiSign(0x9aa3ad);wf.position.set(1.15,-.35,0);wf.scale.setScalar(.8);G.add(wf);
 const xm=P.mat(0xff2d3d,.3,.1);const X=new T.Group();for(const k of[-1,1]){const b=P.box(.75,.1,.08,.03,xm);b.rotation.z=k*.785;X.add(b)}X.position.set(1.15,-.2,.25);G.add(X);
 const dm=new T.MeshBasicMaterial({color:0x5ee7ff,toneMapped:false});const dots=[...Array(4)].map(()=>{const d=P.mesh(new T.SphereGeometry(.035,12,10),dm);G.add(d);return d});
 const l=P.pill('Internetsiz ham ishlaydi',1.9,.28,'#39ff88');l.position.set(0,-1.02,.5);G.add(l);
 return t=>{const u=t%6;dots.forEach((d,i)=>{const f=(t*.5+i/4)%1;d.position.lerpVectors(s.position,new T.Vector3(-.45,-.1,.2),f)});s.rotation.y=.3*Math.sin(t*.8);
  X.scale.setScalar(Math.max(.001,P.ease(u,.6,.4)));pin.position.y=.03*Math.abs(Math.sin(t*3));ph.rotation.y=.25+.1*Math.sin(t*.6);G.rotation.y=.04*Math.sin(t*.5)}}
