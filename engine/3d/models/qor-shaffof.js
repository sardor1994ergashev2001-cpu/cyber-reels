// Qor aslida shaffof: shaffof muz kristali, unga oq nur kiradi va kamalak ranglarga sochilib chiqadi
import * as I from '/e/ice.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.set(.15,.05,0);
 const cr=new T.Mesh(new T.CylinderGeometry(.62,.62,.34,6),P.mat(0xeaf8ff,.03,0,{transparent:true,opacity:.38,clearcoat:1,emissive:0x5fb6ea,emissiveIntensity:.2,depthWrite:false}));
 cr.rotation.x=Math.PI/2;const edge=new T.LineSegments(new T.EdgesGeometry(cr.geometry),new T.LineBasicMaterial({color:0xffffff}));edge.rotation.x=Math.PI/2;
 const cg=new T.Group();cg.add(cr,edge);A.add(cg);
 const beam=(col,len,r=.035)=>{const m=new T.Mesh(new T.CylinderGeometry(r,r,len,16),new T.MeshBasicMaterial({color:col,transparent:true,toneMapped:false}));m.geometry.translate(0,len/2,0);return m};
 const inB=beam(0xffffff,2.0,.06);inB.position.set(-2.1,.9,0);inB.rotation.z=-Math.atan2(-.9,2.1)-Math.PI/2;
 // yo'nalish: (-2.1,.9) dan markazga
 inB.rotation.z=Math.atan2(.9,-2.1)-Math.PI/2+Math.PI;A.add(inB);
 const cols=[0xff3b3b,0xff9a1f,0xffe83a,0x3be36a,0x2fa8ff,0x8a5bff,0xff5fd2];
 const outs=cols.map((c,i)=>{const b=beam(c,1.5,.025);const a=-1.25+i*.42;b.rotation.z=a-Math.PI/2;A.add(b);return b});
 const sp=I.snowflake(.22,0xffffff,5);sp.position.set(-1.55,-.85,.2);A.add(sp);const sp2=I.snowflake(.16,0xffffff,6);sp2.position.set(-1.05,-.95,.3);A.add(sp2);
 return t=>{cg.rotation.y=t*.5;cg.rotation.x=.3*Math.sin(t*.6);const k=P.ease(t,.2,.8);inB.scale.y=Math.max(.001,k);inB.material.opacity=.9;
  outs.forEach((b,i)=>{const q=P.ease(t,1.0+i*.08,.6);b.scale.y=Math.max(.001,q);b.material.opacity=.75+.25*Math.sin(t*4+i)});
  sp.rotation.set(t,t*.6,0);sp2.rotation.set(-t*.7,t,0)}}
