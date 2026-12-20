// Hook: soch quritgich (fen) — burnidan issiq havo oqimi chiqadi
export default({T,G,P})=>{const R=new T.Group();R.position.set(-.35,.25,0);R.rotation.set(.1,-.45,.05);G.add(R);const d=P.hairDryer(0x7b2fd0);R.add(d);
 const W=new T.Group();R.add(W);const air=P.airFlow(W,46,.035);
 return t=>{R.rotation.y=-.45+.15*Math.sin(t*Math.PI/3);air(t,1.05,2.6,.28,f=>[1,.55-.25*f,.2],.7)}}
