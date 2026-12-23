// Maslahat: yong'in yoki zilzilada liftga chiqmang — zinadan foydalaning
import {cabin} from '/e/models/lift-lib.js';
export default({T,G,P})=>{const cb=cabin(T,P);cb.scale.setScalar(.75);cb.position.set(-.95,.15,0);cb.rotation.y=.35;G.add(cb);
 const x=new T.Group();const xm=new T.MeshBasicMaterial({color:0xe5383b,toneMapped:false});for(const a of[.785,-.785]){const o=P.box(.16,1.15,.1,.05,xm,0,0,0);o.rotation.z=a;x.add(o)}x.position.set(-.95,.15,.5);G.add(x);
 const st=new T.Group();const sm=P.mat(0xd9dee5,.45,.2),em=P.mat(0x8a929c,.4,.3);for(let i=0;i<6;i++){st.add(P.box(1.25,.18,.36,.02,sm,0,i*.18,-i*.3+.6));st.add(P.box(1.25,.03,.36,.01,em,0,i*.18+.09,-i*.3+.6))}
 st.position.set(.95,-.55,0);st.rotation.y=-.5;G.add(st);
 const fl=new T.Group();const tear=new T.LatheGeometry([[0,0],[.5,.08],[.62,.3],[.5,.6],[.28,.9],[0,1.3]].map(([a,b])=>new T.Vector2(a,b)),40);[[0xff3b1f,.55],[0xff8a1f,.4],[0xffd23d,.25]].forEach(([c,s],i)=>{const o=P.mesh(tear,new T.MeshBasicMaterial({color:c,toneMapped:false}),0,0,i*.12);o.scale.setScalar(s);fl.add(o)});fl.position.set(-1.6,-.95,0);G.add(fl);
 const ok=P.label(.5,.5,(c,w,h)=>{c.fillStyle='#2fb35a';c.beginPath();c.arc(w/2,h/2,w*.48,0,7);c.fill();c.strokeStyle='#fff';c.lineWidth=w*.12;c.lineCap='round';c.beginPath();c.moveTo(w*.25,h*.52);c.lineTo(w*.43,h*.7);c.lineTo(w*.76,h*.32);c.stroke()},1);ok.position.set(1.25,.75,.4);G.add(ok);
 const pl=P.pill('Yong\'inda — faqat zinadan',2.2,.3,'#ffd23d');pl.position.set(0,-1.12,.7);G.add(pl);
 return t=>{const u=t%6;fl.children.forEach((o,i)=>{o.scale.y=o.scale.x*(1+.18*Math.sin(t*7+i*2))});
  const xs=Math.max(.001,P.ease(u,.6,.4));x.scale.setScalar(xs);const os=Math.max(.001,P.ease(u,1.5,.4));ok.scale.setScalar(os);ok.rotation.y=.3*Math.sin(t*1.5);
  st.rotation.y=-.5+.08*Math.sin(t*.8);pl.scale.setScalar(Math.max(.001,P.ease(u,.3,.4)))}}
