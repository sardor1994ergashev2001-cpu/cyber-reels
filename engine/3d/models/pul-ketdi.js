// 3-qadam: siz o'z pulingizni "qaytarasiz" — pullar kartangizdan uchib ketadi, firibgarga
import {sendScr} from '/e/models/pul-lib.js';
export default({T,G,P})=>{const ph=P.phone(sendScr(0));ph.scale.setScalar(.9);ph.position.set(-1.15,.1,0);ph.rotation.y=.35;G.add(ph);
 const cd=P.card(0x2456c7);cd.scale.setScalar(.6);cd.position.set(-.05,-.55,.3);cd.rotation.y=.2;G.add(cd);
 const ns=[...Array(5)].map(()=>{const b=P.banknote(.8,.38,'#cfe6c4',(x,w,h)=>{x.strokeStyle='#5b8a4a';x.lineWidth=8;x.strokeRect(12,12,w-24,h-24);x.fillStyle='#3e6b30';x.font='900 '+h*.4+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('so\'m',w/2,h/2+4)});G.add(b);return b});
 const hood=new T.Group();const hm=P.mat(0x1a1d23,.6,.1);const hdd=P.mesh(new T.SphereGeometry(.38,32,24),hm,0,.35,0);hdd.scale.set(1,1.15,.9);const bd=P.mesh(new T.CylinderGeometry(.3,.5,.75,32),hm,0,-.25,0);const face=P.mesh(new T.CircleGeometry(.22,32),new T.MeshBasicMaterial({color:0x050506}),0,.3,.33);
 const ey=[-.08,.08].map(x=>P.mesh(new T.SphereGeometry(.03,12,10),new T.MeshBasicMaterial({color:0xff3b3b,toneMapped:false}),x,.34,.36));hood.add(hdd,bd,face,...ey);hood.position.set(1.5,.2,0);hood.rotation.y=-.3;G.add(hood);
 const pl=P.pill('Pulingiz firibgarga ketadi',2.3,.3,'#ff6b6b');pl.position.set(.1,-1.1,.6);G.add(pl);let lk=-1;
 return t=>{const u=t%6,k=Math.min(1,u/2.2);const kk=Math.round(k*20);if(kk!=lk){lk=kk;ph.screen.redraw(sendScr(kk/20))}
  ns.forEach((b,i)=>{const f=((u-.6)*.5+i/5)%1,on=u>.6;b.visible=on;const a=new T.Vector3(-.05,-.5,.3),c=new T.Vector3(1.4,.1,.1);b.position.lerpVectors(a,c,Math.max(0,f));b.position.y+=.45*Math.sin(Math.PI*f);b.rotation.set(.3*Math.sin(t*3+i),.4*f,.5*Math.sin(t*2+i));b.scale.setScalar(Math.max(.001,1-f*.6))});
  hood.rotation.y=-.3+.12*Math.sin(t*1.3);pl.scale.setScalar(Math.max(.001,P.ease(u,2.4,.4)))}}
