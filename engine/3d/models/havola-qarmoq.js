// Tanishdan kelgan havola xabari qarmoqqa ilingan
export default({T,G,P})=>{const dr=(x,w,h)=>{x.fillStyle='#0f1a2c';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#22324d';x.fillRect(0,0,w,130);x.fillStyle='#5cb85c';x.beginPath();x.arc(80,65,40,0,7);x.fill();x.fillStyle='#fff';x.font='800 44px Arial';x.textAlign='left';x.fillText('Tanishim',140,80);
  x.fillStyle='#2b3f60';x.beginPath();x.roundRect(30,190,w-90,170,34);x.fill();x.fillStyle='#fff';x.font='600 40px Arial';x.fillText('Salom! Bitta ovoz',55,255);x.fillText('berib yubor 🙏',55,315)};
 const p=P.phone(dr);p.position.set(-.7,-.05,0);G.add(p);
 const bub=new T.Group();bub.add(P.box(1.35,.5,.08,.12,P.mat(0x2f6fe0,.3,0,{clearcoat:1})));const bl=P.label(1.2,.36,(x,w,h)=>{x.fillStyle='#fff';x.font='800 64px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('🔗 vote-link.top',w/2,h/2)},1);bl.position.z=.045;bub.add(bl);G.add(bub);
 const hm=P.steel(),hk=new T.Group();const c2=new T.CatmullRomCurve3([[0,.35,0],[0,-.15,0],[.05,-.3,0],[.2,-.36,0],[.32,-.26,0],[.33,-.1,0]].map(v=>new T.Vector3(...v)));hk.add(P.mesh(new T.TubeGeometry(c2,40,.035,12),hm));hk.add(P.mesh(new T.ConeGeometry(.06,.14,12),hm,.33,-.04,0));hk.add(P.mesh(new T.TorusGeometry(.05,.015,8,20),hm,0,.38,0));
 const line=P.mesh(new T.CylinderGeometry(.007,.007,3,6),P.mat(0xeeeeee,.4),0,1.9,0);hk.add(line);G.add(hk);
 const wr=P.grp(P.mesh(new T.ConeGeometry(.22,.38,3),P.mat(0xff3b30,.3,0,{clearcoat:1})));const ex=P.label(.15,.22,P.text('!','#fff',.95),1);ex.position.set(0,-.03,.09);wr.add(ex);G.add(wr);
 return t=>{const u=t%6,up=P.ease(u,2.2,1.2),sw=.12*Math.sin(t*2.2);hk.position.set(.95+sw,.55+up*.35,.35);hk.rotation.z=sw*.6;bub.position.set(.75+sw,.1+up*.35,.3);bub.rotation.set(.1,-.3,(1-up)*.08*Math.sin(t*3)+sw*.4);
  const e=P.ease(u,3.2,.5);wr.position.set(1.45,-.5,.4);wr.scale.setScalar(Math.max(.001,1.5*e*(1+.08*Math.sin(t*8))));wr.rotation.y=.4*Math.sin(t*1.5);p.rotation.y=.32+.08*Math.sin(t)}}
