// Everest: qorli cho'qqi, tepasida bayroq ko'tariladi
import * as Q from '/e/geo.js';
export default({T,G,P})=>{const B=new T.Group();G.add(B);const m=Q.mountain(1.25,1.45,1.3);B.add(m);B.position.y=-.75;B.rotation.x=.32;
 const pole=P.mesh(new T.CylinderGeometry(.008,.008,.32,12),P.steel());const fl=P.mesh(new T.PlaneGeometry(.2,.12,10,4),P.mat(0xe0261b,.5,0,{side:T.DoubleSide}));fl.position.set(.1,.1,0);
 const F=P.grp(pole,fl);F.position.set(0,1.45+.16,0);B.add(F);const fp=fl.geometry.attributes.position,f0=fp.array.slice();
 return t=>{B.rotation.y=-.5+t*.22;const k=P.ease(t,1,.8);F.scale.setScalar(Math.max(.001,k));F.position.y=1.47+.16*k;
  for(let i=0;i<fp.count;i++){const x=f0[i*3];fp.setZ(i,.03*Math.sin(t*7-x*30)*(x+.1)*6)}fp.needsUpdate=true;fl.geometry.computeVertexNormals()}}
