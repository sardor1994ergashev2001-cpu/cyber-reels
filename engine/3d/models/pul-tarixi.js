// Hook: oltin tanga aylanadi, pul dastasi va karta
export default({T,G,P})=>{
 const face=(x,w,h)=>{const g=x.createRadialGradient(w*.4,h*.35,10,w/2,h/2,w/2);g.addColorStop(0,'#ffe9a0');g.addColorStop(1,'#b47a12');x.fillStyle=g;x.beginPath();x.arc(w/2,h/2,w/2,0,7);x.fill();x.strokeStyle='#8a5a0a';x.lineWidth=14;x.beginPath();x.arc(w/2,h/2,w*.4,0,7);x.stroke();x.fillStyle='#7a4e08';x.font=`900 ${h*.42}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('$',w/2,h/2+8)};
 const c=P.coin(.55,0xe0a526,face,.1);c.position.set(-1.25,-.1,.2);
 const st=new T.Group();for(let i=0;i<7;i++){const n=P.banknote(1.4,.66,'#9fd6a8',(x,W,H)=>{x.strokeStyle='#2f7a45';x.lineWidth=10;x.strokeRect(16,16,W-32,H-32);x.fillStyle='#2f7a45';x.font=`900 ${H*.42}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('100',W/2,H/2)});n.rotation.x=-1.35;n.position.set(0,-.75+i*.03,0);n.rotation.z=(i%2?.04:-.05);st.add(n)}
 st.position.set(.05,0,0);const top=st.children[6];
 const cd=P.card(0x1f3a8a);cd.scale.setScalar(.8);cd.position.set(1.3,.15,0);
 G.add(c,st,cd);
 return t=>{c.rotation.y=t*2.2;c.position.y=-.05+.08*Math.sin(t*1.6);
  const k=P.ease(t,.6,.8);top.position.y=-.57+.75*k;top.rotation.x=-1.35+1.15*k+.06*Math.sin(t*3);top.position.z=.15*k;
  cd.rotation.set(.2,-.5+.25*Math.sin(t*.9),.12);cd.position.y=.15+.07*Math.sin(t*1.3+1);st.rotation.y=.25*Math.sin(t*.5)}}
