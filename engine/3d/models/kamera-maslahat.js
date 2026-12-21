// Maslahat: linzadagi barmoq izi rasmni xira qiladi — yumshoq mato bilan artish
import {phoneBack} from '/e/models/kamera-lib.js';
export default({T,G,P})=>{const ph=phoneBack(T,P);ph.scale.setScalar(1.0);ph.position.set(-.35,.05,0);ph.rotation.set(.1,-.25,.05);G.add(ph);
 const sm=new T.MeshStandardMaterial({color:0xd8c7a8,transparent:true,opacity:.75,roughness:1,depthWrite:false});const sms=[];
 for(const[x,y,r]of[[-.29,.73,.13],[-.24,.5,.12],[-.34,.4,.09],[-.18,.66,.08]]){const o=P.mesh(new T.CircleGeometry(r,24),sm);o.position.set(x,y,.15);ph.add(o);sms.push(o)}
 const cl=new T.Group();const cg=new T.PlaneGeometry(.9,.7,16,12),pa=cg.attributes.position;for(let i=0;i<pa.count;i++)pa.setZ(i,.04*Math.sin(pa.getX(i)*9)+.03*Math.cos(pa.getY(i)*11));cg.computeVertexNormals();
 cl.add(P.mesh(cg,P.mat(0x5fb8ff,.9,0,{sheen:1,sheenColor:new T.Color(0xffffff),side:T.DoubleSide})));G.add(cl);
 const sp=P.mesh(new T.OctahedronGeometry(.08),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}));sp.scale.set(.5,1.6,.5);G.add(sp);
 const tag=P.pill('Barmoq izi = xira surat',1.5,.24,'#ff8a8a');tag.position.set(.95,.45,.4);G.add(tag);
 const l=P.pill('Suratdan oldin linzani mato bilan arting',2.9,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6,w=P.ease(u,1.5,2.2);sm.opacity=.75*(1-w);const a=u>1.2&&u<4?1:0;cl.visible=u>.9&&u<4.4;cl.position.set(-.55+.2*Math.sin(u*7),.65+.1*Math.cos(u*7),.45);cl.rotation.set(.2,-.25,.3*Math.sin(u*5));
  const s=Math.max(0,1-Math.abs(u-4.6)/.5);sp.position.set(-.5,.75,.5);sp.scale.set(.5*s+.001,1.6*s+.001,.5*s+.001);sp.rotation.z=t*2;tag.material.opacity=1-w}}
