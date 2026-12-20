// 2-qadam: spiral qizib, ustidan o'tgan havoni isitadi (ko'k -> to'q sariq)
export default({T,G,P})=>{const R=new T.Group();R.position.set(0,.2,0);R.rotation.set(.12,-.3,0);R.scale.setScalar(1.05);G.add(R);const d=P.hairDryer(0x7b2fd0,1);R.add(d);
 const W=new T.Group();R.add(W);const air=P.airFlow(W,56,.032);
 const l=P.pill('Qizigan spiral havoni isitadi',2.4,.28,'#ffb24d');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6,k=P.ease(u,.2,1.2);d.coil.glow(k*(.85+.15*Math.sin(t*9)));d.fan.rotation.x=t*14;
  air(t,-1.4,1.9,.28,f=>{const h=Math.min(1,Math.max(0,(f-.4)/.3))*k;return[.5+.5*h,.85-.35*h,1-.85*h]},.5)}}
