// Ari raqsi: mum taxtasida "8" shaklida tebranma raqs — yo'nalish quyoshga nisbatan, gulga ishora
import * as B from '/e/bees.js';
import * as S from '/e/space.js';
export default({T,G,P})=>{const c=B.comb(11,6,.17,.1);c.position.set(-.35,-.15,-.3);G.add(c);c.cells.forEach((q,i)=>q.fill((i*5)%4?0:1));
 const sun=S.sun(.22);sun.position.set(-1.65,.95,.1);G.add(sun);const fl=B.flower(0xff5fa2,10,.5);fl.scale.setScalar(.75);fl.position.set(1.62,.62,.2);G.add(fl);
 const ang=.55;const dir=[Math.sin(ang),Math.cos(ang)];const cx=-.35,cy=-.25,len=.75;
 const P8=[];for(let i=0;i<=40;i++){const u=i/40;P8.push([cx+dir[0]*len*(u-.5),cy+dir[1]*len*(u-.5),.12])}
 const b=B.bee();b.scale.setScalar(.55);G.add(b);
 const ar=new T.Group();const am=new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,transparent:true,opacity:.9});
 const sh=new T.Mesh(new T.CylinderGeometry(.025,.025,1,12),am);sh.position.y=.5;ar.add(sh);const hd=new T.Mesh(new T.ConeGeometry(.07,.16,20),am);hd.position.y=1.05;ar.add(hd);
 ar.position.set(cx+dir[0]*len*.5,cy+dir[1]*len*.5,.15);ar.rotation.z=-ang;G.add(ar);
 const tr=[...Array(46)].map(()=>{const o=new T.Mesh(new T.SphereGeometry(.018,8,6),new T.MeshBasicMaterial({color:0xfff2a0,toneMapped:false}));G.add(o);return o});let k=0;
 const pos=t=>{const T0=2.4,q=(t%T0)/T0;// 0-.45 tebranma yugurish, .45-1 aylanib qaytish (navbat bilan chap/o'ng)
  const side=Math.floor(t/T0)%2?1:-1;if(q<.45){const u=q/.45;const w=.06*Math.sin(u*Math.PI*14);return[cx+dir[0]*len*(u-.5)+dir[1]*w,cy+dir[1]*len*(u-.5)-dir[0]*w,Math.atan2(dir[1],dir[0])]}
  const u=(q-.45)/.55,a=Math.PI*u;const r=len/2,mx=cx,my=cy;const ex=-dir[1]*side,ey=dir[0]*side;
  const x=mx+dir[0]*r*Math.cos(a)+ex*r*.75*Math.sin(a),y=my+dir[1]*r*Math.cos(a)+ey*r*.75*Math.sin(a);const dx=-dir[0]*Math.sin(a)+ex*.75*Math.cos(a),dy=-dir[1]*Math.sin(a)+ey*.75*Math.cos(a);return[x,y,Math.atan2(dy,dx)]};
 return t=>{b.anim(t,1);const[x,y,h]=pos(t);b.position.set(x,y,.22);b.rotation.set(0,0,0);b.rotation.z=h;b.rotation.x=0;b.rotateX(Math.PI/2*.0);b.rotation.order='ZYX';b.rotation.y=-.0;b.rotation.x=-1.2;
  tr.forEach((o,i)=>{const[px,py]=pos(Math.max(0,t-i*.05));o.position.set(px,py,.13);o.visible=t-i*.05>0;o.scale.setScalar(1-i/50)});
  ar.scale.setScalar(Math.max(.001,P.ease(t,1.2,.6)));sun.rotation.y=t*.3;fl.rotation.z=.08*Math.sin(t*1.3)}}
