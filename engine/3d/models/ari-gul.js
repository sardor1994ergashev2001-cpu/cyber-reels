// 1 funt asal uchun 2 mln gul va 88 000+ km — Yer atrofini 2 marta aylanish
import * as B from '/e/bees.js';
import * as S from '/e/space.js';
export default async({T,G,P})=>{const et=await S.loadEarth();const E=S.earth(.62,et);E.position.set(-.45,.2,0);G.add(E);
 const tilt=new T.Group();tilt.position.copy(E.position);tilt.rotation.set(1.2,0,.35);G.add(tilt);
 const ring=new T.Mesh(new T.TorusGeometry(.9,.008,8,128),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.5,toneMapped:false}));tilt.add(ring);
 const b=B.bee();b.scale.setScalar(.42);tilt.add(b);
 const j=P.honeyJar();j.scale.setScalar(.62);j.position.set(1.35,-.35,.2);G.add(j);
 const cols=[0xff5fa2,0xffffff,0x9b6bff,0xff8a2a,0xffd23d,0xff4d4d];const F=[...Array(9)].map((_,i)=>{const f=B.flower(cols[i%6],10,.3);f.scale.setScalar(.38);const a=i/9;f.position.set(-1.85+a*2.6,-.78+.06*Math.sin(i*2.3),.2+.1*(i%2));G.add(f);return f});
 const cnt=P.label(.9,.3,()=>{},1);cnt.position.set(-.45,-.5,.7);G.add(cnt);
 return t=>{const a=t/6*Math.PI*4;b.position.set(.9*Math.cos(a),.9*Math.sin(a),0);b.rotation.set(Math.PI/2,0,0);b.rotation.order='XZY';b.rotation.z=0;b.rotation.y=-(a+Math.PI/2);b.anim(t);
  E.rotation.y=t*.25;j.rotation.y=.3*Math.sin(t*.6);j.honey.scale.y=Math.max(.02,P.ease(t,.3,5));
  F.forEach((f,i)=>{f.scale.setScalar(.38*Math.max(.001,P.ease(t,.2+i*.3,.4)));f.head.rotation.z=t*.3});
  const n=(2*P.ease(t,.3,4.5)).toFixed(1).replace('.',',');cnt.redraw((x,w,h)=>{x.fillStyle='rgba(10,14,20,.88)';x.beginPath();x.roundRect(4,4,w-8,h-8,h/2-4);x.fill();x.fillStyle='#ffd23d';x.font='900 '+h*.5+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('Yer × '+n,w/2,h/2+3)})}}
