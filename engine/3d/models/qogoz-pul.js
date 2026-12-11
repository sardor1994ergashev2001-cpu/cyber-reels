// Song davri qog'oz puli: og'ir temir tangalar o'rniga yengil qog'oz
export default({T,G,P})=>{
 const draw=(x,W,H)=>{x.strokeStyle='#3a2a1a';x.lineWidth=8;x.strokeRect(14,14,W-28,H-28);x.lineWidth=3;x.strokeRect(30,30,W-60,H-60);
  x.fillStyle='#3a2a1a';for(let c=0;c<5;c++)for(let r=0;r<6;r++)x.fillRect(W*.12+c*W*.08,H*.42+r*H*.075,W*.05,H*.04);
  for(let i=0;i<3;i++){x.fillStyle='rgba(190,30,30,.85)';x.fillRect(W*(.18+i*.25),H*.1,W*.16,H*.2)}
  x.fillStyle='#5a4228';for(let i=0;i<5;i++){x.beginPath();x.arc(W*(.62+(i%3)*.1),H*(.5+Math.floor(i/3)*.2),W*.035,0,7);x.fill();x.fillStyle='#e9dcc0';x.fillRect(W*(.62+(i%3)*.1)-6,H*(.5+Math.floor(i/3)*.2)-6,12,12);x.fillStyle='#5a4228'}};
 const notes=[0,1,2].map(i=>{const n=P.banknote(.85,1.35,'#e9dcc0',draw);G.add(n);return n});
 const iron=new T.Group();for(let i=0;i<9;i++){const c=P.coin(.22,0x777a80,null,.06,.25);c.rotation.x=-1.4;c.position.set(-1.35+(i%3)*.12-(i>5?.06:0),-.95+Math.floor(i/3)*.065+(i%3)*.01,(i%3)*.05);iron.add(c)}
 const big=P.coin(.36,0x8a8d93,null,.09,.25);big.position.set(-1.25,-.2,0);iron.add(big);G.add(iron);
 return t=>{notes.forEach((n,i)=>{const k=P.ease(t,.3+i*.35,.8);n.position.set(.55+(i-1)*.45*k,-.05+.1*Math.sin(t*1.3+i)+.05*i,-.1*i);n.rotation.set(.15*Math.sin(t*1.1+i),-.35+.2*Math.sin(t*.7+i),(i-1)*.18*k)});
  big.rotation.y=t*1.5;big.position.y=-.15+.06*Math.sin(t*1.6)}}
