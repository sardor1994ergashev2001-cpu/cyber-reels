// Himoya: havolani bosmang, trek raqamni rasmiy ilovada tekshiring; qalqon
export default({T,G,P})=>{const pc=P.parcel(1.0,.72,.82);pc.position.set(-.9,-.2,0);pc.rotation.set(.35,.6,0);G.add(pc);
 const s=P.shield(0x22a565);s.position.set(.75,.2,0);s.scale.setScalar(1.05);G.add(s);
 const ck=P.label(.6,.6,(x,w,h)=>{x.strokeStyle='#fff';x.lineWidth=w*.13;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(w*.2,h*.52);x.lineTo(w*.42,h*.74);x.lineTo(w*.8,h*.3);x.stroke()},1);ck.position.set(.75,.2,.3);G.add(ck);
 const no=P.pill('Havolani bosmang',1.5,.28,'#ff6b6b');no.position.set(-.9,.6,.4);G.add(no);
 const l=P.pill('Trek raqamni rasmiy ilovada tekshiring',2.9,.28,'#8cffb5');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6;pc.rotation.y=.6+.2*Math.sin(t*Math.PI/3);s.rotation.y=.35*Math.sin(t*.9);ck.rotation.y=s.rotation.y;s.position.y=.2+.05*Math.sin(t*1.5);ck.position.y=s.position.y;
  no.scale.setScalar(Math.max(.001,P.ease(u,.4,.35)));const k=P.ease(u,.6,.5);ck.scale.setScalar(Math.max(.001,k))}}
