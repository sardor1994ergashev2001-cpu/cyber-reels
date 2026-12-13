// Soxta nuqta: ikki bir xil nomli router, biri firibgarniki -> SOXTA muhri
export default({T,G,P})=>{const mk=(x,col)=>{const r=P.router();r.position.set(x,-.25,0);r.scale.setScalar(.78);G.add(r);const w=P.wifiSign(col);w.position.set(x,.55,0);w.scale.setScalar(.75);G.add(w);const n=P.pill('Kafe_WiFi',1.0,.28,'#7fe3ff');n.position.set(x,-.78,.5);G.add(n);return{r,w}};
 const a=mk(-.95,0x39d0ff),b=mk(.95,0x39d0ff);
 const st=P.label(1.3,.4,(x,w,h)=>{x.strokeStyle='#ff3b30';x.lineWidth=18;x.strokeRect(12,12,w-24,h-24);x.fillStyle='#ff3b30';x.font='900 120px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('SOXTA',w/2,h/2+6)},1);G.add(st);
 const ok=P.label(.4,.4,(x,w,h)=>{x.fillStyle='#22c55e';x.beginPath();x.arc(w/2,h/2,w/2-6,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=40;x.lineCap='round';x.beginPath();x.moveTo(w*.28,h*.52);x.lineTo(w*.45,h*.7);x.lineTo(w*.74,h*.32);x.stroke()},1);G.add(ok);
 const red=new T.Color(0xff3b30),blu=new T.Color(0x39d0ff);
 return t=>{const u=t%6;a.w.pulse(t);b.w.pulse(t+.4);a.r.rotation.set(.3,.35,0);b.r.rotation.set(.3,-.35,0);
  const e=P.ease(u,2.2,.6);b.w.children.forEach(c=>c.material.color.copy(blu).lerp(red,e));
  const s=P.ease(u,3.0,.35);st.visible=u>3.0;st.position.set(.95,-.1,.6);st.rotation.z=-.2;st.scale.setScalar(s<1?2.2-1.2*s:1);
  const o=P.ease(u,3.6,.35);ok.visible=u>3.6;ok.position.set(-.45,.15,.6);ok.scale.setScalar(Math.max(.001,o))}}
