// 1-qadam: noma'lum odamdan "juda oson, juda ko'p pul" taklifi — real ishdan ancha ko'p maosh
import {msgScr} from '/e/models/yutuq-lib.js';
export default({T,G,P})=>{const ph=P.phone(msgScr([['Salom! Sizga ish\nbor: layk bosish','#fff'],['Oyiga\n15 000 000 so\'m!','#e0a526','900 60px Arial'],['Joy kam, tezroq!','#ff3b3b','900 54px Arial']],'Noma\'lum','#5b6472'));ph.scale.setScalar(.88);ph.position.set(.6,0,0);G.add(ph);
 const sc=new T.Group();sc.position.set(-.85,-.05,0);G.add(sc);const bm=P.steel();sc.add(P.box(.08,1.1,.08,.03,bm,0,-.05,0));const beam=new T.Group();beam.position.y=.5;sc.add(beam);beam.add(P.box(1.3,.06,.06,.03,bm));
 const pans=[-1,1].map(k=>{const p=new T.Group();p.position.x=k*.6;beam.add(p);p.add(P.mesh(new T.CylinderGeometry(.28,.22,.06,32),P.gold(),0,-.35,0));return p});
 const lab=P.label(.75,.2,P.text('MEHNAT','#fff',.6),1);lab.position.set(0,-.52,.1);pans[0].add(lab);const lab2=P.label(.75,.2,P.text('MAOSH','#ffd23d',.6),1);lab2.position.set(0,-.52,.1);pans[1].add(lab2);
 const coins=[...Array(7)].map((_,i)=>{const c=P.coin(.13);c.rotation.x=Math.PI/2;c.position.set(.0+.06*(i%2),-.29+i*.06,0);pans[1].add(c);return c});
 sc.add(P.cyl(.3,.06,P.dark(),0,-.6,0).rotateX(Math.PI/2));
 const l=P.pill('Shubhali darajada ko\'p!',1.9,.28,'#ff4d6d');l.position.set(-.15,-.98,.6);G.add(l);
 return t=>{const u=t%6,k=P.ease(u,.5,1.5);beam.rotation.z=-.35*k+.03*Math.sin(t*3);pans.forEach(p=>p.rotation.z=-beam.rotation.z);coins.forEach((c,i)=>c.visible=i<1+Math.floor(k*6.99));
  ph.rotation.y=-.3+.06*Math.sin(t);l.scale.setScalar(Math.max(.001,P.ease(u,2.0,.4)))}}
