// 3-qadam: harorat datchigi — juda qizib ketsa spiral o'chadi, soviganda yana yonadi
export default({T,G,P})=>{const R=new T.Group();R.position.set(-.35,.25,0);R.rotation.set(.12,-.3,0);R.scale.setScalar(.92);G.add(R);const d=P.hairDryer(0x7b2fd0,1);R.add(d);
 const W=new T.Group();R.add(W);const air=P.airFlow(W,40,.03);
 const th=new T.Group();th.position.set(1.45,.25,0);G.add(th);
 const tube=P.mesh(new T.CylinderGeometry(.08,.08,1.2,32),P.mat(0xffffff,.05,0,{transparent:true,opacity:.35,clearcoat:1}));th.add(tube);
 const bulb=P.mesh(new T.SphereGeometry(.15,32,24),P.mat(0xe0261b,.2,0,{clearcoat:1}),0,-.68,0);th.add(bulb);
 const liq=P.mesh(new T.CylinderGeometry(.045,.045,1,24),P.mat(0xe0261b,.2,0,{clearcoat:1}));th.add(liq);
 const tl=P.label(.9,.32,()=>{},1);tl.position.set(0,.85,0);th.add(tl);
 const l=P.pill('Qizib ketsa tokni uzadi',2.2,.28,'#ff6b6b');l.position.set(0,-1.02,.6);G.add(l);let last='';
 return t=>{const u=t%6;const temp=u<3.2?40+u/3.2*80:u<3.8?120:120-(u-3.8)/2.2*70;const on=u<3.2||u>5.2;
  d.coil.glow(on?.9+.1*Math.sin(t*9):Math.max(0,.9-(u-3.2)*3));d.fan.rotation.x=t*14;
  const k=(temp-30)/100;liq.scale.y=Math.max(.05,k*1.1);liq.position.y=-.6+k*1.1/2;
  const s=Math.round(temp)+' °C'+(on?'':' — O\'CHDI');if(s!==last){last=s;tl.redraw((x,w,h)=>{x.fillStyle=on?'rgba(10,14,20,.85)':'rgba(170,20,30,.95)';x.beginPath();x.roundRect(4,4,w-8,h-8,h/2-4);x.fill();x.fillStyle='#fff';x.font='900 '+h*(on?.55:.4)+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(on?Math.round(temp)+' °C':Math.round(temp)+'°C O\'CHDI',w/2,h/2+3)})}
  air(t,-1.3,1.8,.27,f=>{const h=on?Math.min(1,Math.max(0,(f-.4)/.3)):0;return[.5+.5*h,.85-.35*h,1-.85*h]},.5)}}
