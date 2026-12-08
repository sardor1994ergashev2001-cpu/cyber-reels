// Qaynoq Venera va ko'tarilayotgan termometr
import * as S from '/e/space.js';
export default({T,G,P})=>{const st=S.stars(G,45),v=S.venus(.95);v.position.set(-.55,.06,0);v.rotation.z=.1;G.add(v);
 const th=new T.Group();th.position.set(1.35,.05,.2);th.rotation.set(0,-.2,-.06);G.add(th);const gm=new T.MeshPhysicalMaterial({color:0xffffff,roughness:.08,transparent:true,opacity:.16,clearcoat:1,depthWrite:false});
 const red=new T.MeshPhysicalMaterial({color:0xe00800,roughness:.3,emissive:0x900000,emissiveIntensity:.5,clearcoat:.6});
 const bulb=P.mesh(new T.SphereGeometry(.2,40,30),red,0,-.65,0),col=P.mesh(new T.CylinderGeometry(.075,.075,1,32),red);th.add(bulb,col);
 th.add(P.mesh(new T.CapsuleGeometry(.15,1.35,16,40),gm,0,.05,0),P.mesh(new T.SphereGeometry(.26,40,30),gm,0,-.65,0));
 for(let i=0;i<9;i++)th.add(P.box(i%2?.1:.17,.025,.03,.01,P.mat(0xffffff,.4),.26,-.35+i*.13,0));
 return t=>{st(t);v.ball.rotation.y=-t*.3;v.gl.scale.setScalar(.95*(3.1+.2*Math.sin(t*4.2)));const k=.1+.9*P.ease(t,.4,2.2);const hh=1.28*k;col.scale.y=hh;col.position.y=-.6+hh/2;bulb.scale.setScalar(1+.05*Math.sin(t*6));th.rotation.z=-.06+.02*Math.sin(t*14)*P.ease(t,2.2,.3)}}
