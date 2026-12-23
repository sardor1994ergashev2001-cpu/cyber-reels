// 2-qadam: posangi kabina og'irligini muvozanatlaydi — kabina tushsa posangi ko'tariladi, motor kam kuch sarflaydi
import {cabin,weight,sheave,rope} from '/e/models/lift-lib.js';
export default({T,G,P})=>{const R=.55,sy=.72;const sh=sheave(T,P,R);sh.position.set(0,sy,0);G.add(sh);
 const cb=cabin(T,P);cb.scale.setScalar(.7);cb.position.x=-R;G.add(cb);const w=weight(T,P,1.0);w.scale.setScalar(.8);w.position.x=R;G.add(w);
 const r1=rope(T,P,G),r2=rope(T,P,G);
 const l1=P.pill('Kabina',.85,.24,'#ffffff');const l2=P.pill('Posangi',.95,.24,'#ffd23d');G.add(l1,l2);
 const ar=[0,1].map(i=>{const a=P.mesh(new T.ConeGeometry(.11,.22,24),new T.MeshBasicMaterial({color:0x2f9e6b,toneMapped:false}));G.add(a);return a});
 const pl=P.pill('Og\'irlik muvozanatlanadi',2.2,.3,'#ffd23d');pl.position.set(0,-1.12,.6);G.add(pl);
 G.rotation.y=-.2;
 return t=>{const u=t%6,y=-.25+.4*Math.sin(u/6*Math.PI*2),vy=Math.cos(u/6*Math.PI*2);cb.position.y=y;w.position.y=-.55-y*.6;sh.spin(-y/R);
  r1.set(new T.Vector3(-R,y+.52,0),new T.Vector3(-R,sy,0));r2.set(new T.Vector3(R,w.position.y+.47,0),new T.Vector3(R,sy,0));
  l1.position.set(-R-.75,y+.1,.3);l2.position.set(R+.75,w.position.y,.3);
  ar[0].position.set(-R-.75,y-.22,.3);ar[0].rotation.z=vy>0?0:Math.PI;ar[1].position.set(R+.75,w.position.y-.32,.3);ar[1].rotation.z=vy>0?Math.PI:0;
  pl.scale.setScalar(Math.max(.001,P.ease(u,.3,.4)))}}
