// Powerbank ichi: shaffof korpus, 3 ta litiy-ion element, ionlar harakati, boshqaruv platasi
export default({T,G,P})=>{const A=new T.Group();G.add(A);const sm=P.mat(0x7fb6ff,.1,0,{transparent:true,opacity:.18,depthWrite:false,side:T.DoubleSide});
 A.add(P.box(2.1,1.5,.5,.16,sm));const cells=[-.62,0,.62].map(x=>{const c=P.cell();c.position.set(x,-.1,0);A.add(c);return c});
 const pcb=P.box(1.8,.22,.06,.02,P.mat(0x0f6b3a,.4,.2),0,.56,0);A.add(pcb);for(let i=0;i<6;i++)A.add(P.box(.14,.1,.06,.02,P.dark(),-.7+i*.28,.56,.05));
 for(const x of[-.62,0,.62])A.add(P.box(.08,.12,.03,.01,P.steel(),x,.45,0));
 const im=new T.MeshBasicMaterial({color:0xffe14d,toneMapped:false});const ions=[];cells.forEach(c=>{for(let i=0;i<7;i++){const o=P.mesh(new T.SphereGeometry(.04,10,8),im);o.u=i/7;o.c=c;A.add(o);ions.push(o)}});
 const l=P.label(.9,.24,P.text('Li+','#ffe14d',.8),1);l.position.set(1.35,.75,.3);A.add(l);
 return t=>{const u=t%6,dir=u<3?1:-1;ions.forEach((o,i)=>{const k=(o.u+t*.4)%1,y=dir>0?-.45+k*.9:.45-k*.9;o.position.set(o.c.position.x+.09*Math.sin(i*2.1+t*2),y-.1,.2)});
  A.rotation.set(.18,-.45+.15*Math.sin(t*.7),0);A.scale.setScalar(.92);A.position.set(-.05,0,0)}}
