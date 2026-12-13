// Anxel sharsharasi: baland tepui jarligidan suv tushadi, pastda tuman va o'rmon
import * as Q from '/e/geo.js';import {fbm} from '/e/space.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.rotation.x=.26;
 const cg=new T.BoxGeometry(2.2,2.1,1.2,90,90,40);const p=cg.attributes.position,c=[];for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const n=fbm(x*3+5,y*2.2,z*3,5);
  if(y<1.04){p.setX(i,x+(Math.abs(x)>1.09?Math.sign(x)*(n-.5)*.25:0));p.setZ(i,z+(z>.59?(n-.5)*.28+.05*Math.sin(y*14):0))}
  const top=y>1.04;const col=top?Q.ramp([[52,98,44],[86,138,60]],n):Q.ramp([[60,30,24],[110,54,36],[150,84,56]],n*1.2+.08*Math.sin(y*22));c.push(...Q.lin(col))}
 cg.setAttribute('color',new T.Float32BufferAttribute(c,3));cg.computeVertexNormals();const cliff=new T.Mesh(cg,new T.MeshStandardMaterial({vertexColors:true,roughness:.95}));cliff.position.set(-.55,.08,-.3);A.add(cliff);
 const cv=document.createElement('canvas');cv.width=128;cv.height=512;const x=cv.getContext('2d');for(let i=0;i<220;i++){x.fillStyle=`rgba(255,255,255,${.25+Math.random()*.6})`;x.fillRect(Math.random()*128,Math.random()*512,1+Math.random()*4,20+Math.random()*90)}
 const tx=new T.CanvasTexture(cv);tx.wrapT=T.RepeatWrapping;tx.repeat.set(1,2);const wf=new T.Mesh(new T.PlaneGeometry(.26,2.05,1,20),new T.MeshBasicMaterial({map:tx,transparent:true,color:0xeaf8ff,depthWrite:false,side:T.DoubleSide}));
 const wp=wf.geometry.attributes.position;for(let i=0;i<wp.count;i++){const y=wp.getY(i);wp.setX(i,wp.getX(i)*(1+(1.02-y)*.6));wp.setZ(i,.08*(1.02-y)*(1.02-y))}wf.position.set(-.2,.12,.42);A.add(wf);
 const mist=[];for(let i=0;i<9;i++){const s=P.mesh(new T.SphereGeometry(.14+.06*(i%3),20,14),P.mat(0xffffff,.9,0,{transparent:true,opacity:.35,depthWrite:false}));s.u=i;A.add(s);mist.push(s)}
 const jg=Q.terrain(4,1.6,80,(x,z)=>-.98+.08*fbm(x*4,z*4,1),(h,x,z)=>Q.ramp([[24,70,34],[48,112,48],[88,150,62]],fbm(x*8,z*8,4)));jg.position.z=.3;A.add(jg);
 for(let i=0;i<26;i++){const r=.07+.05*((i*37)%7)/7;const tr=P.mesh(new T.IcosahedronGeometry(r,1),P.mat([0x1f6b30,0x2d8a3a,0x3f9c46][i%3],.85));const xx=-1.9+((i*53)%26)/26*3.8;if(Math.abs(xx+.2)<.25)continue;tr.position.set(xx,-.92+r*.6,.4+((i*29)%10)/10*.6);A.add(tr)}
 return t=>{A.rotation.y=-.35+.18*Math.sin(t*.45);tx.offset.y=-t*1.4;mist.forEach(s=>{const k=(t*.35+s.u/9)%1;s.position.set(-.2+Math.sin(s.u*2.3)*(.15+k*.4),-.92+k*.35,.5+Math.cos(s.u)*.15);s.material.opacity=.45*(1-k);s.scale.setScalar(.7+k*1.2)})}}
