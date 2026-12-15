// Og'riq sezmaydi: jarrohlik zondi miyaga tegadi — miya xotirjam, yashil to'lqinlar
import * as B from '/e/brain.js';
export default async({T,G,P})=>{const b=await B.brain();b.scale.setScalar(.95);b.position.set(-.3,.14,0);G.add(b);
 const pr=new T.Group();const st=P.mat(0xdfe5ec,.18,.95);const sh=P.mesh(new T.CylinderGeometry(.035,.035,1.4,24),st,0,.7,0);const tip=P.mesh(new T.ConeGeometry(.035,.18,24),st,0,-.09,0);tip.rotation.x=Math.PI;
 const hd=P.mesh(new T.CylinderGeometry(.09,.09,.7,32),P.mat(0x2b7de0,.35,.1,{clearcoat:.8}),0,1.55,0);pr.add(sh,tip,hd);pr.rotation.z=-.55;pr.scale.setScalar(.75);G.add(pr);
 const tgt=new T.Vector3(.3,.75,.25);const rm=[0,1,2].map(i=>{const m=new T.MeshBasicMaterial({color:0x4dffa6,transparent:true,opacity:0,side:T.DoubleSide,toneMapped:false,depthWrite:false});const o=P.mesh(new T.TorusGeometry(.2,.012,8,48),m,tgt.x,tgt.y+.02,tgt.z);o.rotation.x=Math.PI/2-.3;G.add(o);return o});
 const ok=P.shield(0x22a565);ok.scale.setScalar(.38);ok.position.set(1.5,.2,.2);G.add(ok);
 return t=>{const d=P.ease(t,.4,1.0);const dir=new T.Vector3(Math.sin(.55),Math.cos(.55),0);pr.position.copy(tgt).addScaledVector(dir,.6*(1-d)+.02);
  rm.forEach((o,i)=>{const p=((t-1.4)*.6+i/3)%1;const on=t>1.4?1:0;o.scale.setScalar(.5+p*2.2);o.material.opacity=on*.8*(1-p)});
  const s=P.ease(t,2.0,.5);ok.scale.setScalar(.38*s+.001);ok.rotation.y=.4*Math.sin(t*1.5);b.rotation.y=.35+.15*Math.sin(t*.5)}}
