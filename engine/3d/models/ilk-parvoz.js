// 1903: birinchi samolyot qum ustidan uchadi
export default({T,G,P})=>{const pl=P.biplane();pl.scale.setScalar(.82);G.add(pl);
  const cl=[...Array(3)].map((_,i)=>{const c=new T.Group();for(let j=0;j<4;j++)c.add(P.mesh(new T.SphereGeometry(.16+.06*(j%2),20,16),P.mat(0xffffff,.9),j*.17-.25,(j%2)*.07,0));c.position.set(-1.5+i*1.6,.85-i*.12,-1.2);G.add(c);return c});
 return t=>{const q=t/6;pl.position.set(-.35+.7*Math.sin(q*Math.PI*2)*.5,.1+.12*Math.sin(t*1.3),0);pl.rotation.set(.32+.05*Math.sin(t*1.1),-.7+.12*Math.sin(q*Math.PI*2),.08*Math.sin(t*1.7));pl.props.forEach((p,i)=>p.rotation.z=t*45*(i?1:-1));cl.forEach((c,i)=>{c.position.x=((-1.5+i*1.6-t*.25+2.6)%5.2+5.2)%5.2-2.6})}}
