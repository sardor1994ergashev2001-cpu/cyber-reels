// 3-qadam: bug' kanal orqali bimetall diskka yetadi, disk "chiq" etib egiladi, tugma ko'tariladi, tok uziladi
export default({T,G,P})=>{const k=P.kettle();k.position.set(-.85,-.05,0);k.scale.setScalar(.82);k.rotation.y=.25;G.add(k);
 const sm=P.steam(k,k.spout,10);
 const path=new T.CatmullRomCurve3([[-.85,.55,.3],[-1.25,.45,.35],[-1.55,0,.35],[-1.5,-.4,.35]].map(p=>new T.Vector3(...p)));const pm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85,toneMapped:false});
 const pp=[...Array(8)].map(()=>{const o=P.mesh(new T.SphereGeometry(.045,10,8),pm);G.add(o);return o});
 // kattalashtirilgan mexanizm
 const Z=new T.Group();Z.position.set(1.0,.1,0);G.add(Z);const rg=P.ring(0xffd23d,.02);rg.scale.setScalar(.95);Z.add(rg);
 const D=new T.Group();D.position.y=-.25;Z.add(D);const geo=new T.SphereGeometry(.9,48,12,0,Math.PI*2,0,.55);const d1=P.mesh(geo,P.mat(0xd07a3a,.3,.9,{side:T.DoubleSide}),0,-.85,0);const d2=P.mesh(geo,P.mat(0xc3cad3,.25,.95,{side:T.DoubleSide}),0,-.88,0);D.add(d1,d2);
 const rod=P.mesh(new T.CylinderGeometry(.04,.04,.4,16),P.steel(),0,.25,0);Z.add(rod);
 const sw=new T.Group();sw.position.set(.0,.55,0);Z.add(sw);const lev=P.box(.75,.08,.18,.03,P.mat(0x15171c,.35,.2,{clearcoat:.8}),.2,0,0);sw.add(lev);
 const lm=new T.MeshBasicMaterial({color:0x3aa8ff,toneMapped:false});const led=P.mesh(new T.SphereGeometry(.07,16,12),lm,.55,.5,.1);Z.add(led);
 const l1=P.pill('Bimetall disk',1.3,.27,'#ffd23d');l1.position.set(1.0,-.92,.5);const l2=P.pill('CHIQ! O\'chdi',1.2,.28,'#ff6b4a');l2.position.set(-.6,.95,.5);G.add(l1,l2);
 return t=>{const u=t%6,sn=P.ease(u,2.6,.25),on=u<2.8||u>5.6;k.heat(on?.85:.85*(1-P.ease(u,2.8,1.5)));sm(t,on?1:1-P.ease(u,2.8,1));
  pp.forEach((o,i)=>{const f=(t*.5+i/8)%1;o.position.copy(path.getPoint(f));o.visible=u<3.0;o.scale.setScalar(1.2-f*.5)});
  const s=1-2*sn;D.scale.y=s;D.position.y=-.25+(sn>.5?-.05:0)+(-.0);rod.position.y=.2+.15*sn;sw.rotation.z=.18*sn;lm.color.setHex(on?0x3aa8ff:0x333a44);k.led.color.setHex(on?0x3aa8ff:0x333a44);
  l2.scale.setScalar(Math.max(.001,P.ease(u,2.9,.3)*(u<5.6?1:0)+.001));Z.rotation.y=.25*Math.sin(t*.6)}}
