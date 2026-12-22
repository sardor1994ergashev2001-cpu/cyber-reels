// 1-qadam: telefon ovoz to'lqinini raqamli signalga (0 va 1) aylantiradi — paketlar chiqadi
export default({T,G,P})=>{const wave=k=>(x,w,h)=>{x.fillStyle='#0b1020';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#fff';x.font='800 52px Arial';x.textAlign='center';x.fillText('Ovoz',w/2,h*.1);
  x.strokeStyle='#ff6bb5';x.lineWidth=12;x.beginPath();for(let i=0;i<=120;i++){const X=w*.08+w*.84*i/120,Y=h*.3+h*.1*Math.sin(i*.25+k*6)*Math.sin(i*.05+1);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();
  x.fillStyle='#ffd23d';x.font='900 70px Arial';x.fillText('↓',w/2,h*.5);x.fillStyle='#fff';x.font='800 52px Arial';x.fillText('Raqam',w/2,h*.6);
  x.fillStyle='#5ee7ff';x.font='900 64px monospace';const s='0110100111010010110';const o=Math.floor(k*19);for(let r=0;r<3;r++)x.fillText((s+s).substr(o+r*5,8),w/2,h*(.71+r*.08))};
 const ph=P.phone(wave(0));ph.scale.setScalar(.9);ph.position.set(-.75,.1,0);ph.rotation.y=.28;G.add(ph);
 const ch=P.chip('BT',7);ch.scale.setScalar(.75);ch.position.set(.95,.35,0);ch.rotation.set(.2,-.4,0);G.add(ch);
 const pk=[...Array(5)].map((_,i)=>{const o=P.packet(['0101','1101','0011','1010','0110'][i]);o.scale.setScalar(.85);G.add(o);return o});
 const pl=P.pill('Ovoz → raqamli signal',2.0,.28,'#ffd23d');pl.position.set(.5,-.95,.6);G.add(pl);let lk=-1;
 return t=>{const u=t%6;const k=Math.round(t*8)%40;if(k!=lk){lk=k;ph.screen.redraw(wave(k/40))}ch.rotation.y=-.4+.15*Math.sin(t*1.3);
  pk.forEach((o,i)=>{const f=((t*.35)+i/5)%1;o.position.set(-.3+1.3*f,.2+.35*Math.sin(f*Math.PI)-(i%2)*.2,.45);o.rotation.y=-.3;o.scale.setScalar(.85*Math.min(1,Math.sin(f*Math.PI)*3))});pl.scale.setScalar(Math.max(.001,P.ease(u,.5,.4)))}}
