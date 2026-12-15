// Himoya: qalqon, SIM karta va qulf — aloqa yo'qolsa darhol operatorga, 2 bosqichli parol
export default({T,G,P})=>{const sh=P.shield();sh.scale.setScalar(1.05);sh.position.set(-.45,.1,-.2);G.add(sh);
 const s=P.simCard();s.scale.setScalar(1.0);G.add(s);const pl=P.padlock();pl.scale.setScalar(.55);G.add(pl);
 const l1=P.pill('2 bosqichli parol',1.45,.28,'#7dffb0');l1.position.set(.95,.85,.4);const l2=P.pill('Operator: darhol!',1.45,.28,'#ffd23d');l2.position.set(1.0,-.8,.4);G.add(l1,l2);
 return t=>{const u=t%6;s.position.set(.85,.15+.05*Math.sin(t*1.5),.1);s.rotation.set(.1,-.35+.25*Math.sin(t*.8),.08);
  const e=P.ease(u,.8,.7);pl.position.set(.98,.0+.6*(1-e),.45);pl.open(1-P.ease(u,1.7,.5));pl.rotation.y=-.2;
  sh.rotation.y=.35*Math.sin(t*.7);l1.scale.setScalar(Math.max(.001,P.ease(u,2.2,.4)));l2.scale.setScalar(Math.max(.001,P.ease(u,2.8,.4)))}}
