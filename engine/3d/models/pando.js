// Pando: 47 000 tana — bitta ildiz. Kesimda ildiz tarmog'i yonadi
import * as D from '/e/trees.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.5;A.rotation.x=.22;const W=3.4,Dp=1.3,th=.34;
 A.add(P.box(W,th,Dp,.03,P.mat(0x5a3b22,.95),0,-th/2,0));const top=P.box(W,.03,Dp,.01,P.mat(0x7a6a3a,.95),0,.0,0);A.add(top);
 const s=D.rnd(21),trs=[];for(let i=0;i<34;i++){const x=-W/2+.15+(W-.3)*((i*37)%34)/34+(s()-.5)*.06,z=(s()-.5)*(Dp-.2);const tr=D.aspen(.7+.55*s(),i+1);tr.position.set(x,0,z);A.add(tr);trs.push(tr)}
 const rm=new T.MeshBasicMaterial({color:0xffc94d,transparent:true,toneMapped:false});const roots=new T.Group();A.add(roots);
 const front=trs.filter(o=>o.position.z>-.1).sort((a,b)=>a.position.x-b.position.x);
 const pts=[];for(let i=0;i<=40;i++){const x=-W/2+.08+(W-.16)*i/40;pts.push(new T.Vector3(x,-.18+.05*Math.sin(i*1.3),Dp/2+.012))}
 roots.add(P.mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts),200,.018,8),rm));
 front.forEach((o,i)=>{const x=o.position.x,cu=new T.CatmullRomCurve3([new T.Vector3(x,-.01,Dp/2+.012),new T.Vector3(x+.05*(i%2?1:-1),-.1,Dp/2+.012),new T.Vector3(x+.1*(i%2?1:-1),-.18+.05*Math.sin(((x+W/2-.08)/(W-.16)*40)*1.3),Dp/2+.012)]);roots.add(P.mesh(new T.TubeGeometry(cu,20,.011,6),rm))});
 const pulse=[...Array(6)].map(()=>{const m=P.mesh(new T.SphereGeometry(.035,12,8),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}));A.add(m);return m});const cu0=new T.CatmullRomCurve3(pts);
 return t=>{A.rotation.y=.12*Math.sin(t*.5);trs.forEach((o,i)=>{const k=P.ease(t,.1+(i%12)*.08,.6);o.scale.set(1,Math.max(.001,k),1)});rm.opacity=.55+.45*Math.sin(t*3)**2;
  pulse.forEach((m,i)=>{const u=(t*.18+i/6)%1;m.position.copy(cu0.getPoint(u))})}}
