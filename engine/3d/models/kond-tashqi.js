// Tashqi blok: katta ventilyator aylanadi, issiq havo ko'chaga chiqadi
export default({T,G,P})=>{const A=new T.Group();G.add(A);const wh=P.mat(0xe9edf2,.35,0,{clearcoat:.4});
 A.add(P.box(2.4,1.7,.8,.08,wh));const hole=P.cyl(.68,.05,P.mat(0x1a1d22,.7),-.35,0,.39);A.add(hole);
 const fan=new T.Group();fan.position.set(-.35,0,.42);const bm=P.mat(0x9aa4b0,.3,.7);for(let i=0;i<3;i++){const b=P.box(.28,.62,.03,.12,bm,0,.33,0);const g=P.grp(b);b.rotation.y=.4;g.rotation.z=i*2.094;fan.add(g)}fan.add(P.cyl(.12,.1,P.steel(),0,0,.03));A.add(fan);
 const gm=P.mat(0x8a929c,.3,.8);for(let i=0;i<7;i++){const r=P.mesh(new T.TorusGeometry(.12+i*.095,.012,8,64),gm,-.35,0,.5);A.add(r)}
 for(let i=0;i<9;i++)A.add(P.box(.5,.03,.02,.01,P.mat(0xb8c0ca,.4),.75,-.6+i*.15,.41));
 const hot=new T.MeshBasicMaterial({color:0xff6a3d,transparent:true,opacity:.85,toneMapped:false});
 const ps=[...Array(45)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.05,10,8),hot);o.u=i/45;o.a=Math.random()*6.28;o.r=Math.random()*.55;A.add(o);return o});
 for(const x of[-.9,.9])A.add(P.box(.2,.2,.9,.03,P.dark(),x,-.95,0));
 return t=>{fan.rotation.z=-t*9;ps.forEach(o=>{const k=(o.u+t*.45)%1;o.position.set(-.35+Math.cos(o.a+t)*o.r*(1+k),Math.sin(o.a+t)*o.r*(1+k),.5+k*2.2);o.scale.setScalar(1-k*.5)});
  A.rotation.set(.1,.42+.1*Math.sin(t*.8),0);A.scale.setScalar(.78);A.position.set(.05,.05,0)}}
