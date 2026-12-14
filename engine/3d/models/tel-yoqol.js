// Telefon yo'qoldi: telefon aylanib tushadi, xaritada "?" belgili nuqta
export default({T,G,P})=>{const dr=(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#33415c');g.addColorStop(1,'#141b2b');x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#fff';x.textAlign='center';x.font='300 150px Arial';x.fillText('12:47',w/2,h*.25);x.font='600 40px Arial';x.fillText('Dushanba, 14-dekabr',w/2,h*.31);
  x.fillStyle='rgba(255,255,255,.14)';x.beginPath();x.roundRect(36,h*.45,w-72,150,30);x.fill();x.fillStyle='#fff';x.font='700 38px Arial';x.fillText('3 ta javobsiz qo\'ng\'iroq',w/2,h*.45+90)};
 const p=P.phone(dr);G.add(p);
 const pin=new T.Group(),pm=P.mat(0xe53935,.3,.1,{clearcoat:1});const hd=P.mesh(new T.SphereGeometry(.32,40,30),pm,0,.35,0);const tip=P.mesh(new T.ConeGeometry(.27,.55,40),pm,0,-.05,0);tip.rotation.x=Math.PI;
 const q=P.label(.36,.36,P.text('?','#fff',.95),1);q.position.set(0,.36,.33);pin.add(hd,tip,q);pin.position.set(1.15,.25,.2);G.add(pin);
 const sh=P.mesh(new T.CircleGeometry(.28,40),new T.MeshBasicMaterial({color:0,transparent:true,opacity:.18}),1.15,-.4,0);sh.rotation.x=-Math.PI/2;G.add(sh);
 return t=>{const u=t%6;p.position.set(-.6+.05*Math.sin(t),.1*Math.sin(t*1.2)-.05,0);p.rotation.set(.15*Math.sin(t*.9),.5+.4*Math.sin(t*.7),.25*Math.sin(t*1.1));
  pin.position.y=.25+.12*Math.abs(Math.sin(t*2.2));pin.rotation.y=.35*Math.sin(t*1.3);G.rotation.x=.05}}
