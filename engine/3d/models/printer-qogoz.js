// 1-qadam: rezina roliklar qog'ozni taxlamdan bittalab tortib oladi
export default({T,G,P})=>{const R=new T.Group();R.rotation.set(.6,.35,0);R.position.set(0,.05,0);R.scale.setScalar(.85);G.add(R);
 const pm=P.mat(0xffffff,.75);for(let i=0;i<10;i++)R.add(P.box(1.2,.018,1.0,.004,pm,-1.15,-.3+i*.022,0));
 const rub=P.mat(0x2a2d33,.85,0),rolls=[];for(const y of[.0,-.21]){const r=new T.Group();const c=P.mesh(new T.CylinderGeometry(.1,.1,1.15,40),rub);c.rotation.x=Math.PI/2;r.add(c);
  for(let i=-2;i<=2;i++){const rg=P.mesh(new T.TorusGeometry(.1,.012,8,40),P.mat(0x4a4f58,.8),0,0,i*.22);r.add(rg)}
  const sh=P.mesh(new T.CylinderGeometry(.025,.025,1.5,16),P.steel());sh.rotation.x=Math.PI/2;r.add(sh);r.position.set(.1,y+.0,0);R.add(r);rolls.push(r)}
 const gear=P.mesh(new T.CylinderGeometry(.2,.2,.06,12),P.gold());gear.rotation.x=Math.PI/2;gear.position.set(.1,.0,-.76);R.add(gear);
 const mot=P.mesh(new T.CylinderGeometry(.14,.14,.35,32),P.mat(0xb8bec8,.3,.9));mot.rotation.x=Math.PI/2;mot.position.set(.1,.36,-.8);R.add(mot);
 const sheet=P.box(1.2,.015,1.0,.004,P.mat(0xffffff,.6),0,0,0);R.add(sheet);
 const arr=P.label(.5,.3,(x,w,h)=>{x.fillStyle='#ffd23d';x.beginPath();x.moveTo(0,h*.3);x.lineTo(w*.6,h*.3);x.lineTo(w*.6,0);x.lineTo(w,h/2);x.lineTo(w*.6,h);x.lineTo(w*.6,h*.7);x.lineTo(0,h*.7);x.fill()},1);arr.position.set(.1,.75,.0);G.add(arr);
 const l=P.pill("Rolik qog'ozni tortib oladi",2.1,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%3,k=P.ease(u,.2,2.4);sheet.position.set(-1.15+2.2*k,-.105,0);rolls.forEach((r,i)=>r.rotation.z=(i?1:-1)*t*5);gear.rotation.y=-t*3;arr.position.x=.25+.15*Math.sin(t*4)}}
