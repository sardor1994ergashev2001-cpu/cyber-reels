// Banan — botanik jihatdan rezavor: banan bog'lami va kesimi (ichida mayda urug'lar)
export default({T,G,P})=>{
 const bunch=new T.Group();for(let i=0;i<3;i++){const b=P.banana(0xf5cf2a,1.55);b.position.set(0,i*.06,-.25+i*.25);b.rotation.set(0,0,-.12+i*.08);bunch.add(b)}
 bunch.position.set(-.55,.35,0);
 const sl=new T.Group();const cr=P.mat(0xf6ecc8,.6);sl.add(P.cyl(.36,.2,cr,0,0,0));
 const face=P.label(.7,.7,(x,w,h)=>{x.fillStyle='#f8efcf';x.beginPath();x.arc(w/2,h/2,w*.48,0,7);x.fill();x.fillStyle='#efe0a8';x.beginPath();x.arc(w/2,h/2,w*.2,0,7);x.fill();x.fillStyle='#3a2a14';for(let k=0;k<3;k++){const a=k*2.09+.5;for(let m=0;m<3;m++){x.beginPath();x.arc(w/2+Math.cos(a)*w*(.05+m*.045),h/2+Math.sin(a)*h*(.05+m*.045),w*.018,0,7);x.fill()}}x.strokeStyle='#e7d79a';x.lineWidth=4;for(let k=0;k<3;k++){const a=k*2.09+1.55;x.beginPath();x.moveTo(w/2,h/2);x.lineTo(w/2+Math.cos(a)*w*.2,h/2+Math.sin(a)*h*.2);x.stroke()}});
 face.position.z=.101;sl.add(face);const ring=new T.Mesh(new T.TorusGeometry(.36,.03,10,48),P.mat(0xe8c21e,.5));sl.add(ring);sl.position.set(.95,-.45,.4);
 G.add(bunch,sl);
 return t=>{bunch.rotation.set(.35+.1*Math.sin(t*.9),.5*Math.sin(t*.7),.05*Math.sin(t*1.3));bunch.position.y=.35+.06*Math.sin(t*1.4);
  const k=P.ease(t,.4,.9);sl.position.set(.95,-1.6+1.15*k,.4);sl.rotation.set(-.15+.08*Math.sin(t*1.1),-.35+.25*Math.sin(t*.8),0)}}
