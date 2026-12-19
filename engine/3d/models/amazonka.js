// Amazonka: tropik o'rmon orasidan ilonizi daryo okeanga quyiladi; tepada 5 tomchidan 1 tasi to'la (20%)
import * as Q from '/e/geo.js';import {fbm} from '/e/space.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.55;A.rotation.x=.42;
 const rz=x=>.32*Math.sin(x*1.9+.4)+.12*Math.sin(x*4.1);const rw=x=>.13+.09*(x+2)/4;
 const hf=(x,z)=>{const d=Math.abs(z-rz(x))/rw(x);const bank=Math.min(1,Math.max(0,(d-1)/.8));return -.09+.14*bank+.05*bank*fbm(x*5,z*5,3)};
 const land=Q.terrain(4.4,2.2,220,hf,(h,x,z)=>h<-.02?[120,96,60]:Q.ramp([[20,74,32],[38,112,46],[70,146,58]],fbm(x*9,z*9,5)*1.3-.1),1);land.scale.z=.6;A.add(land);
 const wm=P.mat(0x3a9fe0,.08,0,{clearcoat:1,transparent:true,opacity:.88,emissive:0x0b4f8a,emissiveIntensity:.25});
 const wg=new T.CircleGeometry(2.02,96);wg.rotateX(-Math.PI/2);const wt=P.mesh(wg,wm,0,-.02,0);wt.scale.z=.6;A.add(wt);
 
 const tr=[];for(let i=0;i<70;i++){const x=-2+((i*53)%70)/70*4,z=(((i*29)%23)/23-.5)*2;if(Math.abs(z-rz(x))<rw(x)+.18||Math.hypot(x/2.1,z/1.05)>.95)continue;const r=.06+.04*((i*7)%5)/5;
  const tt=P.mesh(new T.IcosahedronGeometry(r,1),P.mat([0x1d6b2e,0x2b8a3a,0x3c9d40][i%3],.85),x,hf(x,z)+r*.7,z*.6);A.add(tt);tr.push(tt)}
 const fl=[];for(let i=0;i<18;i++){const f=P.mesh(new T.SphereGeometry(.018,8,6),new T.MeshBasicMaterial({color:0xdff4ff,transparent:true}));f.u=i;A.add(f);fl.push(f)}
 const D=[];for(let i=0;i<5;i++){const full=i==4;const m=full?P.mat(0x1f9bff,.05,0,{clearcoat:1,emissive:0x0a4f9a,emissiveIntensity:.4}):P.mat(0xe4f3fb,.1,0,{transparent:true,opacity:.75,clearcoat:1,emissive:0xffffff,emissiveIntensity:.25});
  const d=Q.drop(.15,m);d.position.set(-1.2+i*.6,.88,0);G.add(d);D.push(d)}
 return t=>{A.rotation.y=.18*Math.sin(t*.45);fl.forEach(f=>{const k=(t*.12+f.u/18)%1,x=-2.1+k*4.3;f.position.set(x,-.02,(rz(x)+(f.u%3-1)*.04)*.6)});
  D.forEach((d,i)=>{const k=P.ease(t,.3+i*.2,.5);d.scale.setScalar(Math.max(.001,k)*(i==4?1+.07*Math.sin(t*3):1));d.position.y=.88+.04*Math.sin(t*1.6+i);d.rotation.y=t*.5})}}
