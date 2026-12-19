// Himoya: PIN ni kaft bilan yoping, teshik qimirlasa — kartani tiqmang; qalqon
export default({T,G,P})=>{const R=new T.Group();R.position.set(-.6,-.02,0);R.scale.setScalar(.8);R.rotation.y=-.25;G.add(R);const a=P.atm();R.add(a);
 const palm=new T.Group();const sk=P.mat(0xe2a47e,.5,0,{sheen:.4});const pb=P.box(.62,.5,.1,.2,sk);palm.add(pb);[-.21,-.07,.07,.21].forEach((x,i)=>palm.add(P.box(.12,.34+.05*(i%3),.09,.06,sk,x,.38+.02*(i%2),0)));palm.add(P.box(.13,.3,.09,.06,sk,.37,.02,0));palm.children.at(-1).rotation.z=-.6;palm.add(P.box(.5,.5,.12,.1,P.mat(0x2c6e49,.7),0,-.48,0));R.add(palm);
 const s=P.shield(0x22a565);s.position.set(1.15,.2,.2);s.scale.setScalar(.95);G.add(s);
 const ck=P.label(.6,.6,(x,w,h)=>{x.strokeStyle='#fff';x.lineWidth=w*.13;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(w*.2,h*.52);x.lineTo(w*.42,h*.74);x.lineTo(w*.8,h*.3);x.stroke()},1);ck.position.set(1.15,.2,.45);G.add(ck);
 const l=P.pill('PIN kodni kaft bilan yoping',2.2,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6,k=P.ease(u,.4,1.0);palm.position.set(-.3+0*k,-.55+.28*k,.5+.15*(1-k));palm.rotation.x=-.5+.2*k;
  a.slotLight.material.color.setHex(Math.sin(t*6)>0?0x39ff88:0x1a8a4a);s.rotation.y=.35*Math.sin(t*.9);ck.rotation.y=s.rotation.y;s.position.y=.2+.04*Math.sin(t*1.5);ck.position.y=s.position.y}}
