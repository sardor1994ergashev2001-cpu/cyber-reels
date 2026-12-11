// Soxta kirish sahifasi kod so'raydi; lupa ostida soxta manzil ko'rinadi
export default({T,G,P})=>{const dr=n=>(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2aa1e0');g.addColorStop(1,'#1d6fb0');x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();
  x.fillStyle='rgba(0,0,0,.25)';x.beginPath();x.roundRect(30,40,w-60,80,40);x.fill();x.fillStyle='#ffdddd';x.font='700 38px Arial';x.textAlign='center';x.fillText('te1egram-login.ru',w/2,95);
  x.fillStyle='#fff';x.font='900 58px Arial';x.fillText('Kodni kiriting',w/2,h*.3);for(let i=0;i<5;i++){x.fillStyle='rgba(255,255,255,.9)';x.beginPath();x.roundRect(28+i*92,h*.38,78,110,18);x.fill();if(i<n){x.fillStyle='#123';x.font='900 64px Arial';x.fillText('•',67+i*92,h*.38+75)}}
  x.fillStyle='#fff';x.beginPath();x.roundRect(60,h*.6,w-120,110,55);x.fill();x.fillStyle='#1d6fb0';x.font='900 50px Arial';x.fillText('KIRISH',w/2,h*.6+72)};
 const p=P.phone(dr(0));p.position.set(-.35,0,0);G.add(p);
 const lp=new T.Group(),rim=P.mat(0x222831,.3,.6);lp.add(P.mesh(new T.TorusGeometry(.38,.06,20,60),rim));lp.add(P.mesh(new T.CircleGeometry(.36,48),P.mat(0xdff4ff,.02,0,{transparent:true,opacity:.06})));const hd=P.mesh(new T.CylinderGeometry(.07,.08,.7,24),P.mat(0x8a5a2b,.5),.42,-.42,0);hd.rotation.z=.8;lp.add(hd);G.add(lp);
 const st=P.label(1.4,.42,(x,w,h)=>{x.strokeStyle='#ff3b30';x.lineWidth=18;x.strokeRect(12,12,w-24,h-24);x.fillStyle='#ff3b30';x.font='900 120px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('SOXTA',w/2,h/2+6)},1);G.add(st);let l=-1;
 return t=>{const u=t%6,n=Math.min(5,Math.floor(Math.max(0,u-.4)/.35));if(n!=l){p.screen.redraw(dr(n));l=n}
  const e=P.ease(u,2.4,.7);lp.position.set(1.15-1.5*e+.04*Math.sin(t*2),.45+.35*e,.55);lp.scale.setScalar(.8+.3*e);
  const s=P.ease(u,3.6,.35);st.position.set(.95,-.35,.5);st.rotation.z=-.25;st.scale.setScalar(Math.max(.001,s<1?2.2-1.2*s:1));st.visible=u>3.6;p.rotation.y=.25+.08*Math.sin(t)}}
