// 3-qadam: datchik qavatni topadi, tormoz kabinani aniq to'xtatadi, eshik ochiladi; tezlik oshsa ushlagich relsni qisadi
import {cabin,rail} from '/e/models/lift-lib.js';
export default({T,G,P})=>{const cb=cabin(T,P);cb.scale.setScalar(.95);G.add(cb);
 G.add(rail(T,P,-.62,-1.3,1.3,0),rail(T,P,.62,-1.3,1.3,0));
 const fl=P.box(2.2,.06,.6,.02,P.mat(0x9aa3ad,.4,.6),0,-.6,.65);G.add(fl);
 const bm=P.mesh(new T.CylinderGeometry(.012,.012,1.6,8),new T.MeshBasicMaterial({color:0xff3b3b,toneMapped:false,transparent:true,opacity:.9}));bm.rotation.z=Math.PI/2;bm.position.set(0,-.08,.5);G.add(bm);
 const sens=[-1,1].map(s=>{const o=P.box(.12,.12,.12,.03,P.mat(0x22262e,.4,.4),s*.85,-.08,.5);G.add(o);return o});
 const cl=[-1,1].map(s=>{const o=P.box(.14,.22,.18,.03,P.mat(0xffc23d,.3,.6),s*.5,-.5,0);cb.add(o);return o});
 const pl=P.pill('Datchik qavatni topadi',2.1,.3,'#ffd23d');pl.position.set(0,-1.12,.7);G.add(pl);
 const tg=P.pill('Tormoz',.85,.24,'#ff7a5c');tg.position.set(1.35,-.45,.3);G.add(tg);
 G.rotation.y=-.3;G.rotation.x=.06;let lk='';
 return t=>{const u=t%6,k=P.ease(u,0,2.6),y=.55*(1-k)-.05;cb.position.y=y;
  const f=String(Math.max(1,Math.round(1+(y+.05)*5)));const s=u<2.6?f:'1';if(s!=lk){lk=s;cb.screen.redraw(P.text(s,'#ff5a3c',.8))}
  const hit=u>2.4;bm.material.color.set(hit?0x39ff88:0xff3b3b);
  cl.forEach((o,i)=>{o.position.x=(i?1:-1)*(.5+.03*P.ease(u,2.5,.3))});cl.forEach(o=>o.material.emissive&&o.material.emissive.set(u>2.5&&u<3.6?0x663300:0));
  cb.open(P.ease(u,3.3,.9));pl.scale.setScalar(Math.max(.001,P.ease(u,.3,.4)));tg.scale.setScalar(Math.max(.001,P.ease(u,2.6,.4)))}}
