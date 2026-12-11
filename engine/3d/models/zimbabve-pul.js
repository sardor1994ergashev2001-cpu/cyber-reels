// 2008: 100 trillion dollarlik pul — 14 ta nol
export default({T,G,P})=>{const draw=(x,W,H)=>{const g=x.createLinearGradient(0,0,W,0);g.addColorStop(0,'#f3c6a0');g.addColorStop(.5,'#f6dcc0');g.addColorStop(1,'#e9b48a');x.fillStyle=g;x.fillRect(0,0,W,H);x.strokeStyle='#8a3d1c';x.lineWidth=6;x.strokeRect(10,10,W-20,H-20);
  x.fillStyle='#7a2e12';x.font=`900 ${H*.17}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('100 000 000 000 000',W*.5,H*.3);x.font=`700 ${H*.1}px Arial`;x.fillText('ONE HUNDRED TRILLION DOLLARS',W*.5,H*.55);
  x.fillStyle='rgba(122,46,18,.35)';x.beginPath();x.arc(W*.85,H*.75,H*.13,0,7);x.fill()};
 const n=P.banknote(2.6,1.25,'#f6dcc0',draw);G.add(n);
 const st=new T.Group();for(let i=0;i<14;i++){const s=P.banknote(1.3,.62,'#f0cfb0',(x,W,H)=>{x.strokeStyle='#8a3d1c';x.lineWidth=6;x.strokeRect(10,10,W-20,H-20)});s.rotation.x=-1.4;s.position.set(1.35,-.98+i*.025,0);s.rotation.z=(i%2?.05:-.04);st.add(s)}
 const Z=[...Array(14)].map((_,i)=>{const o=P.label(.22,.3,P.text('0','#ffe05c',.95),1);G.add(o);return o});
 return t=>{n.rotation.set(-.15+.08*Math.sin(t*.9),.25*Math.sin(t*.6),.04*Math.sin(t*1.2));n.position.set(0,.25+.05*Math.sin(t*1.3),0);st.scale.y=.6+.4*P.ease(t,.5,2);
  Z.forEach((o,i)=>{const k=P.ease(t,1+i*.2,.35);o.visible=k>0;o.scale.setScalar(k*(1+.15*Math.sin(t*5+i)));o.position.set(-1.3+i*.2,-.72,.2)})}}
