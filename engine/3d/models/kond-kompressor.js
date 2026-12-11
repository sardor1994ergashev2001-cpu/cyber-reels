// Kompressor: porshen gazni siqadi, ko'k gaz kiradi, qaynoq qizil gaz chiqadi
export default({T,G,P})=>{const A=new T.Group();G.add(A);const body=P.mat(0x2b2f36,.35,.6),cu=P.mat(0xd27a45,.3,.9);
 const cap=P.mesh(new T.CapsuleGeometry(.55,.9,16,48),body,0,0,0);A.add(cap);
 const win=P.mesh(new T.CylinderGeometry(.3,.3,.9,40,1,true,0,Math.PI),P.mat(0x9fdcff,.05,0,{transparent:true,opacity:.25,side:T.DoubleSide}),0,0,0);
 const cyl=P.mesh(new T.CylinderGeometry(.28,.28,.95,40,1,true),P.mat(0xc3cad3,.2,.95,{transparent:true,opacity:.35,side:T.DoubleSide}),.0,.05,.62);
 const piston=P.mesh(new T.CylinderGeometry(.26,.26,.16,40),P.steel(),0,0,.62);const rod=P.mesh(new T.CylinderGeometry(.05,.05,.6,16),P.steel(),0,0,.62);
 const gas=P.mesh(new T.CylinderGeometry(.265,.265,1,40),new T.MeshBasicMaterial({color:0x5ad1ff,transparent:true,opacity:.6,toneMapped:false}),0,0,.62);A.add(cyl,piston,rod,gas);
 A.add(P.box(1.5,.12,1.0,.04,P.dark(),0,-1.1,0));for(const x of[-.55,.55])A.add(P.cyl(.09,.12,P.mat(0x111,.6),x,-1.0,.3));
 const pin=new T.CatmullRomCurve3([[-1.7,-.3,.3],[-1.0,-.3,.3],[-.62,-.2,.3]].map(v=>new T.Vector3(...v))),pout=new T.CatmullRomCurve3([[.0,.62,.62],[.2,.9,.6],[.9,.9,.3],[1.7,.9,.3]].map(v=>new T.Vector3(...v)));
 A.add(P.mesh(new T.TubeGeometry(pin,40,.07,14),cu),P.mesh(new T.TubeGeometry(pout,60,.07,14),cu));
 const bc=new T.MeshBasicMaterial({color:0x7fe6ff,toneMapped:false}),bh=new T.MeshBasicMaterial({color:0xff5030,toneMapped:false});
 const bi=[...Array(6)].map(()=>{const o=P.mesh(new T.SphereGeometry(.085,12,10),bc);A.add(o);return o}),bo=[...Array(6)].map(()=>{const o=P.mesh(new T.SphereGeometry(.085,12,10),bh);A.add(o);return o});
 const l1=P.label(.7,.2,P.text('SOVUQ GAZ','#c8f4ff',.6),1);l1.position.set(-1.35,-.55,.4);const l2=P.label(.7,.2,P.text('QAYNOQ GAZ','#ffd0c4',.6),1);l2.position.set(1.2,.68,.4);A.add(l1,l2);
 return t=>{const s=.5+.5*Math.sin(t*4),py=-.35+s*.55;piston.position.y=py;rod.position.y=py-.38;const top=.5,len=top-py-.08;gas.scale.y=Math.max(.01,len);gas.position.y=py+.08+len/2;
  gas.material.color.setRGB(.35+.65*s,.82-.5*s,1-.8*s);bi.forEach((o,i)=>o.position.copy(pin.getPoint((t*.5+i/6)%1)));bo.forEach((o,i)=>o.position.copy(pout.getPoint((t*.5+i/6)%1)));
  A.position.x=.02*Math.sin(t*40);A.rotation.set(.12,-.35+.1*Math.sin(t*.8),0);A.scale.setScalar(.82);A.position.y=.05}}
