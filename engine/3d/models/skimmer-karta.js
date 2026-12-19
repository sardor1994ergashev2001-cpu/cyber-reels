// 1-qadam: haqiqiy teshik ustiga soxta nakladka kiyiladi, karta ma'lumoti nusxalanadi
export default({T,G,P})=>{const R=new T.Group();R.rotation.set(.25,-.45,0);R.position.set(-.2,.15,0);G.add(R);
 R.add(P.box(2.4,1.4,.3,.08,P.mat(0x4a5563,.35,.6,{clearcoat:.4}),0,0,-.2));const rs=P.box(1.0,.22,.2,.05,P.dark(),0,.05,0);R.add(rs);
 const sk=P.skimmer(0x6a7482);sk.scale.setScalar(1.75);R.add(sk);
 const c=P.card(0x2456c7);c.scale.setScalar(.7);R.add(c);
 const chip=P.chip('NUSXA',5);chip.scale.setScalar(.55);chip.position.set(1.35,.75,.3);G.add(chip);
 const pk=[0,1,2,3].map(i=>{const o=P.packet(i%2?'1010':'0101','#ff4d4d','#fff');o.scale.setScalar(.75);G.add(o);return o});
 const l=P.pill("Soxta qism kartani nusxalaydi",2.4,.28,'#ff6b6b');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6,k=P.ease(u,.2,1.0);sk.position.set(0,.05+.9*(1-k),.15+.5*(1-k));
  const kc=P.ease(u,1.4,1.4);c.position.set(0,-.45+.47*kc,.75-.65*kc);c.rotation.set(-1.45+.0*kc,0,0);c.visible=kc<.98;
  pk.forEach((o,i)=>{const f=((u-2.3)*.5+i/4)%1;o.visible=u>2.3;o.position.set(.15+1.2*f,.1+.65*f,.5);o.rotation.z=.2*Math.sin(t*3+i)});chip.rotation.y=.3*Math.sin(t*1.5)}}
