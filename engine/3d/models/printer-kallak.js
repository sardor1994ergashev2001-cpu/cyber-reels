// 2-qadam: kallak rels bo'ylab yuradi, mayda teshiklardan siyoh tomchilari sepiladi
export default({T,G,P})=>{const R=new T.Group();R.rotation.set(.35,0,0);G.add(R);
 const rail=P.mesh(new T.CylinderGeometry(.04,.04,3.4,24),P.steel());rail.rotation.z=Math.PI/2;rail.position.set(0,.55,-.2);R.add(rail);
 const h=P.printHead();h.scale.setScalar(.8);R.add(h);
 const dots=[];const sh=P.label(2.8,1.2,(x,w,hh)=>{x.fillStyle='#fff';x.fillRect(0,0,w,hh);for(const d of dots){x.fillStyle=d[2];x.beginPath();x.arc(d[0]*w,d[1]*hh,11,0,7);x.fill()}});sh.rotation.x=-Math.PI/2+.45;sh.position.set(0,-.35,.1);R.add(sh);
 const cols=['#00b7eb','#e5007e','#ffd400','#1a1a1a'];const drops=[...Array(24)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.035,12,10),P.mat(h.cols[i%4],.1,0,{clearcoat:1}));R.add(o);return o});
 const l=P.pill('Yuzlab teshikdan tomchi sepadi',2.4,.28,'#5ee7ff');l.position.set(0,-1.02,.6);G.add(l);let last=-1;
 return t=>{const hx=1.1*Math.sin(t*Math.PI*2/3);h.position.set(hx,.38,-.1);
  drops.forEach((o,i)=>{const f=((t*2.2)+i/24)%1;const ox=hx-.24+(i%4)*.16;o.position.set(ox,.18-.52*f,-.1+.08*((i*7)%3-1));o.scale.setScalar(1-.4*f)});
  const fr=Math.round(t*30);if(fr!==last){last=fr;for(let j=0;j<4;j++)dots.push([.5+(hx-.24+j*.16)/2.8,.3+.45*((fr*7+j*13)%40)/40,cols[j]]);if(dots.length>900)dots.splice(0,4);sh.redraw((x,w,hh)=>{x.fillStyle='#fff';x.fillRect(0,0,w,hh);for(const d of dots){x.fillStyle=d[2];x.beginPath();x.arc(d[0]*w,d[1]*hh,11,0,7);x.fill()}})}}}
