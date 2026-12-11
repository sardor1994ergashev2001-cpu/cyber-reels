// Lidiya elektrum tangasi: sher boshi zarb etilgan, notekis yumaloq
export default({T,G,P})=>{
 const lion=(x,w,h)=>{const g=x.createRadialGradient(w*.38,h*.32,10,w/2,h/2,w*.55);g.addColorStop(0,'#fff0b0');g.addColorStop(.6,'#d9a83a');g.addColorStop(1,'#9a6a14');x.fillStyle=g;x.beginPath();x.ellipse(w/2,h/2,w*.5,h*.47,0,0,7);x.fill();
  x.save();x.translate(w*.5,h*.52);x.fillStyle='rgba(110,70,10,.55)';x.strokeStyle='rgba(255,240,190,.55)';x.lineWidth=5;
  // yol (mane)
  for(let i=0;i<11;i++){const a=-2.6+i*.42;x.beginPath();x.ellipse(Math.cos(a)*w*.2-w*.04,Math.sin(a)*h*.2-h*.03,w*.075,h*.04,a,0,7);x.fill();x.stroke()}
  // bosh va jag'
  x.beginPath();x.ellipse(w*.03,0,w*.17,h*.13,.2,0,7);x.fill();x.stroke();x.beginPath();x.moveTo(w*.12,h*.02);x.quadraticCurveTo(w*.3,h*.06,w*.27,h*.14);x.quadraticCurveTo(w*.15,h*.16,w*.06,h*.1);x.fill();x.stroke();
  x.fillStyle='rgba(60,35,5,.8)';x.beginPath();x.arc(w*.09,-h*.04,w*.022,0,7);x.fill();
  // nur (kartushdagi bo'rtiq)
  x.fillStyle='rgba(110,70,10,.55)';x.beginPath();x.arc(-w*.02,-h*.2,w*.04,0,7);x.fill();x.stroke();x.restore()};
 const c=P.coin(.85,0xd9a83a,lion,.22);c.scale.set(1,.92,1);c.position.set(-.15,.05,0);
 const pile=new T.Group();for(let i=0;i<5;i++){const s=P.coin(.3,0xcfa040,null,.07);s.rotation.x=-1.45;s.position.set(1.15+(i%2)*.08,-.85+i*.075,0);pile.add(s)}
 const drop=P.coin(.3,0xd9a83a,null,.07);G.add(c,pile,drop);
 return t=>{c.rotation.y=.5*Math.sin(t*1.05)+(t>4.2?(t-4.2)*0:0);c.rotation.x=.12*Math.sin(t*.8);c.position.y=.05+.06*Math.sin(t*1.5);
  const q=(t%3)/3;const k=Math.min(1,q*1.6);drop.position.set(1.19,1.2-2.0*k*k,0);drop.rotation.set(-1.45*k+ (1-k)*t*3,0,(1-k)*t*4);drop.visible=q<.62}}
