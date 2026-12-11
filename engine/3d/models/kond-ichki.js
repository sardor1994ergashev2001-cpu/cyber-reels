// Ichki blok kesimi: ilonsimon mis quvur + qanotlar, issiq (qizil) havo kiradi, sovuq (ko'k) chiqadi
export default({T,G,P})=>{const A=new T.Group();G.add(A);
 const cu=P.mat(0xd27a45,.3,.9),pts=[];for(let i=0;i<7;i++){const y=.55-i*.18;pts.push(new T.Vector3(i%2?1.05:-1.05,y,0),new T.Vector3(i%2?-1.05:1.05,y,0))}
 const curve=new T.CatmullRomCurve3(pts,false,'catmullrom',.05);const pipe=P.mesh(new T.TubeGeometry(curve,300,.045,14),cu);A.add(pipe);
 const fm=P.mat(0xbfc8d2,.3,.85,{transparent:true,opacity:.55});for(let i=0;i<26;i++)A.add(P.box(.012,1.35,.24,.004,fm,-1.1+i*.088,-.0,0));
 const frame=P.box(2.5,1.6,.05,.02,P.mat(0xf3f5f8,.4),0,0,-.2);A.add(frame);
 const gl=new T.MeshStandardMaterial({color:0x2fb6ff,emissive:0x2fb6ff,emissiveIntensity:.0,metalness:.3,roughness:.3});const glow=P.mesh(new T.TubeGeometry(curve,300,.05,14),gl);A.add(glow);
 const hot=new T.MeshBasicMaterial({color:0xff5a3c,toneMapped:false}),cold=new T.MeshBasicMaterial({color:0x7fe6ff,toneMapped:false});
 const ps=[...Array(40)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.045,10,8),hot);o.u=i/40;o.x=-1+Math.random()*2;o.z=(Math.random()-.5)*.3;A.add(o);return o});
 const l1=P.label(.9,.2,P.text('ISSIQ HAVO','#ffd0c4',.65),1);l1.position.set(-1.25,1.0,.2);const l2=P.label(.9,.2,P.text('SOVUQ HAVO','#c8f4ff',.65),1);l2.position.set(1.15,-1.0,.2);A.add(l1,l2);
 return t=>{ps.forEach(o=>{const k=(o.u+t*.3)%1,y=1.05-k*2.1;o.position.set(o.x,y,.32+o.z);o.material=y>0?hot:cold;o.scale.setScalar(.8+.4*Math.sin(k*3))});
  gl.emissiveIntensity=.5+.4*Math.sin(t*3);glow.material.opacity=1;A.rotation.set(.08,-.38+.12*Math.sin(t*.9),0);A.scale.setScalar(.85)}}
