// Akkaunt kaliti firibgarga uchib ketadi, firibgar "pul yubor" deb yozadi
export default({T,G,P})=>{const dr=s=>(x,w,h)=>{x.fillStyle=s?'#3a0d12':'#132238';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle=s?'#ff5a5a':'#4da3ff';x.beginPath();x.arc(w/2,h*.2,90,0,7);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font='900 52px Arial';x.fillText('Mening akkauntim',w/2,h*.36);
  if(s){x.fillStyle='#ff3b30';x.font='900 48px Arial';x.fillText('Siz chiqarildingiz',w/2,h*.47);x.fillStyle='#2b3f60';x.beginPath();x.roundRect(40,h*.55,w-80,200,30);x.fill();x.fillStyle='#fff';x.font='600 40px Arial';x.fillText("Do'stim, 500 ming",w/2,h*.55+85);x.fillText('qarz berib tur...',w/2,h*.55+145)}
  else{x.fillStyle='#39d98a';x.font='800 46px Arial';x.fillText('Faol',w/2,h*.47)}};
 const p=P.phone(dr(0));p.position.set(-.9,0,0);G.add(p);const k=P.key();k.scale.setScalar(.8);G.add(k);
 const th=new T.Group(),cl=P.mat(0x1a1c22,.7,0,{sheen:.4});const body=P.mesh(new T.CapsuleGeometry(.42,.6,12,32),cl,0,-.55,0);const head=P.mesh(new T.SphereGeometry(.3,32,24),P.mat(0x0b0c10,.8),0,.2,.02);
 const hood=P.mesh(new T.SphereGeometry(.4,32,24,Math.PI/2+.85,Math.PI*2-1.7,0,Math.PI*.7),cl,0,.24,-.04);th.add(body,hood,head);const em=new T.MeshBasicMaterial({color:0xff3030,toneMapped:false});const eyes=[-.1,.1].map(x=>{const e=P.mesh(new T.SphereGeometry(.04,12,10),em,x,.24,.31);th.add(e);return e});
 th.position.set(1.15,.0,-.2);G.add(th);let l=-1;
 return t=>{const u=t%6,f=P.ease(u,1,1.3),s=u>2.4?1:0;if(s!=l){p.screen.redraw(dr(s));l=s}
  const sx=-.9,ex=1.0;k.position.set(sx+(ex-sx)*f,.1+Math.sin(f*Math.PI)*.7,.5);k.rotation.set(0,0,f*6.28+t*.5);k.visible=u<2.5;
  eyes.forEach(e=>e.scale.setScalar(.6+.6*Math.max(0,Math.sin(t*6))));th.rotation.y=-.4+.15*Math.sin(t*1.3);th.position.y=.02*Math.sin(t*2);p.rotation.y=.3+.08*Math.sin(t)}}
