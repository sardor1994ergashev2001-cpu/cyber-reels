// Himoya: skanerdan keyin havola manzilini tekshir; stikerni ko'rib, rasmiy ilovadan to'la
export default({T,G,P})=>{const dr=k=>(x,w,h)=>{x.fillStyle='#0f1b2d';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font='800 52px Arial';x.fillText('QR havola:',w/2,h*.2);
  x.fillStyle=k?'#1fae55':'#e0262f';x.beginPath();x.roundRect(30,h*.25,w-60,120,30);x.fill();x.fillStyle='#fff';x.font='800 40px Arial';x.fillText(k?'✓ rasmiy-ilova.uz':'✗ parkovka-pay.top',w/2,h*.25+76);
  x.font='700 46px Arial';x.fillText(k?'Rasmiy ilova':'Ochmang!',w/2,h*.5);x.font='600 38px Arial';x.fillStyle='#bcd';x.fillText('Manzilni o\'qing,',w/2,h*.6);x.fillText('keyin oching',w/2,h*.66)};
 const p=P.phone(dr(0));p.position.set(-.5,0,0);G.add(p);
 const lp=new T.Group(),rim=P.mat(0x222831,.3,.6);lp.add(P.mesh(new T.TorusGeometry(.36,.06,20,60),rim));lp.add(P.mesh(new T.CircleGeometry(.34,48),P.mat(0xdff4ff,.02,0,{transparent:true,opacity:.08})));const hd=P.mesh(new T.CylinderGeometry(.07,.08,.7,24),P.mat(0x8a5a2b,.5),.42,-.42,0);hd.rotation.z=.8;lp.add(hd);G.add(lp);
 const s=P.shield();s.position.set(.95,-.05,.3);G.add(s);let l=-1;
 return t=>{const u=t%6,k=u>3?1:0;if(k!=l){p.screen.redraw(dr(k));l=k}const e=P.ease(u,.4,.8);lp.position.set(1.0-1.4*e+.05*Math.sin(t*2),.55,.55);lp.visible=u<3;
  const f=P.ease(u,3,.6);s.scale.setScalar(Math.max(.001,f));s.rotation.y=(1-f)*5+.3*Math.sin(t*1.4);p.rotation.y=.28+.1*Math.sin(t)}}
