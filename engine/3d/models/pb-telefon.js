// Powerbank telefonni zaryadlaydi: kabel bo'ylab energiya, ekranda foiz o'sadi
export default({T,G,P})=>{const dr=n=>(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#123a5e');g.addColorStop(1,'#071827');x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();
  x.strokeStyle='#fff';x.lineWidth=14;x.beginPath();x.roundRect(w*.26,h*.3,w*.48,h*.36,24);x.stroke();x.fillStyle='#fff';x.fillRect(w*.42,h*.27,w*.16,h*.03);
  const c=n<30?'#ff5a4d':'#3dff8a';x.fillStyle=c;const hh=(h*.36-36)*n/100;x.beginPath();x.roundRect(w*.26+18,h*.66-18-hh,w*.48-36,hh,12);x.fill();
  x.fillStyle='#fff';x.font='900 96px Arial';x.textAlign='center';x.fillText(n+'%',w/2,h*.8)};
 const p=P.phone(dr(20));p.position.set(.85,.05,0);p.rotation.y=-.3;p.scale.setScalar(.95);G.add(p);
 const pb=P.powerbank();pb.position.set(-.95,-.05,0);pb.rotation.set(.08,.35,0);pb.scale.setScalar(.8);pb.level(1);G.add(pb);
 const cb=P.cable([[-.95,.72,.1],[-.7,1.0,.3],[-.15,-.2,.6],[.4,-.95,.4],[.85,-.95,.05]]);G.add(cb);let lp=-1;
 return t=>{const u=t%6,n=Math.round(20+80*Math.min(1,u/5));if(n!=lp){p.screen.redraw(dr(n));lp=n}cb.flow(t);pb.level(1-.5*Math.min(1,u/5));G.rotation.y=.06*Math.sin(t*.8)}}
