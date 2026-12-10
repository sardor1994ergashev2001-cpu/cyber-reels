// Hook: yonayotgan lampochka, aylanayotgan g'ildirak va uchayotgan samolyot
export default({T,G,P})=>{const b=P.bulb();b.scale.setScalar(1.05);b.position.set(0,-.32,0);const w=P.woodWheel(.55);w.position.set(-1.35,-.45,0);w.rotation.y=.35;
 const pl=P.biplane();pl.scale.setScalar(.42);G.add(b,w,pl);
 return t=>{b.on(.75+.25*P.ease(t,.2,.8)-.05*Math.sin(t*9));b.rotation.y=Math.sin(t)*.3;w.children.forEach(()=>0);w.rotation.z=-t*1.2;
  const a=t*Math.PI/3;pl.position.set(1.12+.25*Math.cos(a),.55+.18*Math.sin(a),0);pl.rotation.set(.25+.1*Math.sin(a),-.9+.15*Math.sin(a),.15*Math.cos(a));pl.props.forEach((p,i)=>p.rotation.z=t*40*(i?1:-1))}}
