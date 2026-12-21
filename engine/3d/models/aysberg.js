// Aysberg: 90% suv ostida — suv sathi kesimi, ostida ulkan muz
import * as Q from '/e/geo.js';import * as I from '/e/ice.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.rotation.x=.1;
 const top=.72;const ib=I.iceberg(.78,2.0,2);ib.position.y=-.06;A.add(ib);
 const wb=new T.Mesh(new T.BoxGeometry(3.6,1.95,1.3),P.mat(0x1572c9,.08,0,{transparent:true,opacity:.42,clearcoat:1,emissive:0x0d4ea0,emissiveIntensity:.4,depthWrite:false}));wb.position.y=top-.975;A.add(wb);
 const sf=new T.Mesh(new T.PlaneGeometry(3.6,1.3,60,20),P.mat(0x6cc6ff,.05,0,{transparent:true,opacity:.55,clearcoat:1,depthWrite:false,side:T.DoubleSide}));sf.rotation.x=-Math.PI/2;sf.position.y=top;A.add(sf);const sp=sf.geometry.attributes.position;
 const p1=P.pill('10%',.5,.24,'#ffffff');p1.position.set(1.25,top+.25,.7);const p2=P.pill('90%',.6,.3,'#ffd23d');p2.position.set(1.2,-.4,.7);A.add(p1,p2);
 const ln=new T.Mesh(new T.BoxGeometry(3.6,.012,.012),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}));ln.position.set(0,top,.66);A.add(ln);
 return t=>{A.rotation.y=.3*Math.sin(t*.45);ib.rotation.y=t*.25;for(let i=0;i<sp.count;i++)sp.setZ(i,.015*Math.sin(sp.getX(i)*5+t*3));sp.needsUpdate=true;
  const k=P.ease(t,.2,1.4);ib.position.y=-.06+(1-k)*-1.2;ib.position.y+= .02*Math.sin(t*1.2);
  p1.scale.setScalar(Math.max(.001,P.ease(t,1.5,.4)));p2.scale.setScalar(Math.max(.001,P.ease(t,2.0,.4)));[p1,p2].forEach(p=>p.rotation.y=-A.rotation.y)}}
