// Himoya: telefonda mobil internet (4G) yoqilgan, avto-ulanish o'chiq, qalqon
export default({T,G,P})=>{const dr=k=>(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#f4f7fb');g.addColorStop(1,'#dfe7f1');x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();
  x.fillStyle='#111';x.font='800 50px Arial';x.textAlign='left';x.fillText('Sozlamalar',40,h*.1);
  const row=(y,s,on)=>{x.fillStyle='#fff';x.beginPath();x.roundRect(28,y,w-56,120,26);x.fill();x.fillStyle='#111';x.font='800 46px Arial';x.fillText(s,50,y+74);x.fillStyle=on?'#22c55e':'#b7bec8';x.beginPath();x.roundRect(w-170,y+32,110,58,29);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(on?w-89:w-141,y+61,23,0,7);x.fill()};
  row(h*.17,'Mobil internet',k>.5);row(h*.3,'Wi-Fi avto',k<.5);row(h*.43,'VPN',k>.5);x.fillStyle='#2f7fe0';x.font='900 130px Arial';x.textAlign='center';x.fillText('4G',w/2,h*.75)};
 const p=P.phone(dr(0));p.position.set(-.45,0,0);p.scale.setScalar(.95);G.add(p);const s=P.shield();G.add(s);let l=-1;
 return t=>{const u=t%6,k=u>1.6?1:0;if(k!=l){p.screen.redraw(dr(k));l=k}p.rotation.set(.04,.25+.08*Math.sin(t*.8),0);
  const e=P.ease(u,2.2,.6);s.position.set(.95,-.15+.05*Math.sin(t*1.6),.5);s.scale.setScalar(Math.max(.001,.8*e));s.rotation.y=-.3+.2*Math.sin(t)}}
