// Pomidor — botanik jihatdan meva: butun pomidor va yarmi kesilgan (urug'li xonalar)
export default({T,G,P})=>{
 const w=P.tomato(1.15);w.position.set(-.6,.1,0);
 const half=new T.Group();const hg=new T.SphereGeometry(.5,48,32,0,Math.PI*2,0,Math.PI/2);const hm=new T.Mesh(hg,P.mat(0xe0261b,.2,0,{clearcoat:1,side:T.DoubleSide}));hm.scale.set(1,.78,1);half.add(hm);
 const face=P.label(1,1,(x,W,H)=>{x.fillStyle='#e8321f';x.beginPath();x.arc(W/2,H/2,W*.5,0,7);x.fill();x.fillStyle='#ff6a4a';x.beginPath();x.arc(W/2,H/2,W*.44,0,7);x.fill();
  for(let k=0;k<3;k++){const a=k*2.094-1.57;x.fillStyle='#ffb27a';x.beginPath();x.ellipse(W/2+Math.cos(a)*W*.22,H/2+Math.sin(a)*H*.22,W*.15,H*.11,a,0,7);x.fill();x.fillStyle='#f6e08a';for(let m=0;m<7;m++){const b=m/7*6.28;x.beginPath();x.ellipse(W/2+Math.cos(a)*W*.22+Math.cos(b)*W*.08,H/2+Math.sin(a)*H*.22+Math.sin(b)*H*.06,W*.02,H*.013,b,0,7);x.fill()}}
  x.fillStyle='#ff8a66';x.beginPath();x.arc(W/2,H/2,W*.08,0,7);x.fill()});
 face.rotation.x=Math.PI/2;face.position.y=-.001;half.add(face);half.position.set(.95,-.35,.3);half.scale.setScalar(1.05);
 G.add(w,half);
 return t=>{w.rotation.set(.2,t*.6,.1*Math.sin(t));w.position.y=.1+.06*Math.sin(t*1.3);
  const k=P.ease(t,.4,.9);half.position.x=.95+.0;half.position.y=-1.5+1.15*k;half.rotation.set(-Math.PI/2+.35+.08*Math.sin(t*1.1),.3*Math.sin(t*.7),-.2)}}
