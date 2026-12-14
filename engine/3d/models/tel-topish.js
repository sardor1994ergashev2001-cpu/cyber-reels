// "Qurilmani topish": noutbukda xarita, telefon nuqtasi; "Qulflash" bosiladi, telefon qulflanadi
export default({T,G,P})=>{const map=(k,t)=>(x,w,h)=>{x.fillStyle='#e8eef3';x.fillRect(0,0,w,h);x.strokeStyle='#ffffff';x.lineWidth=14;for(const [a,b,c,d] of[[0,.3,1,.4],[0,.75,1,.6],[.3,0,.35,1],[.7,0,.62,1]]){x.beginPath();x.moveTo(a*w,b*h);x.lineTo(c*w,d*h);x.stroke()}
  x.fillStyle='#bfe3c4';x.fillRect(w*.4,h*.45,w*.15,h*.12);x.fillStyle='#b6d9f2';x.beginPath();x.ellipse(w*.85,h*.2,60,35,0,0,7);x.fill();
  const r=26+10*Math.sin(t*5);x.fillStyle='rgba(30,120,255,.25)';x.beginPath();x.arc(w*.5,h*.42,r+18,0,7);x.fill();x.fillStyle='#1e78ff';x.beginPath();x.arc(w*.5,h*.42,16,0,7);x.fill();
  x.fillStyle='rgba(255,255,255,.95)';x.beginPath();x.roundRect(10,10,w*.42,h*.2,14);x.fill();x.fillStyle='#111';x.font='800 24px Arial';x.textAlign='left';x.fillText('Qurilmani topish',22,44);x.font='600 18px Arial';x.fillStyle='#555';x.fillText('Telefon: 300 m',22,70);
  x.fillStyle=k?'#1fae55':'#e53935';x.beginPath();x.roundRect(w*.6,h*.78,w*.36,h*.16,14);x.fill();x.fillStyle='#fff';x.font='800 26px Arial';x.textAlign='center';x.fillText(k?'✓ Qulflandi':'Qulflash',w*.78,h*.78+h*.105)};
 const lp=P.laptop(map(0,0));lp.position.set(-.45,-.45,-.2);lp.rotation.set(.18,.25,0);lp.scale.setScalar(1.05);G.add(lp);
 const ph=(k)=>(x,w,h)=>{x.fillStyle=k?'#0d1a12':'#1b2333';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();if(k){x.fillStyle='#39d98a';x.font='900 64px Arial';x.textAlign='center';x.fillText('Qulflangan',w/2,h*.62);x.fillStyle='#cde';x.font='600 36px Arial';x.fillText('Qurilma bloklandi',w/2,h*.69)}};
 const p=P.phone(ph(0));p.position.set(1.4,.05,.3);p.scale.setScalar(.72);G.add(p);const pl=P.padlock();pl.scale.setScalar(.45);pl.position.set(1.4,.3,.5);G.add(pl);let l=-1;
 return t=>{const u=t%6,k=u>2.6?1:0;lp.screen.redraw(map(k,t));if(k!=l){p.screen.redraw(ph(k));l=k}const e=P.ease(u,2.6,.5);pl.visible=e>0;pl.scale.setScalar(Math.max(.001,.45*e));pl.open(1-P.ease(u,3.2,.5));
  p.rotation.y=-.35+.1*Math.sin(t);G.rotation.y=.05*Math.sin(t*.7)}}
