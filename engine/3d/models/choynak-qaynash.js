// 2-qadam: issiq suv yuqoriga ko'tariladi, 100 °C da pufakchalar va bug'
export default({T,G,P})=>{const k=P.kettle();k.position.set(-.3,-.02,0);k.scale.setScalar(1.1);k.rotation.y=-.25;G.add(k);k.heat(.9);
 const bb=P.bubbles(k,46,.45,-.5,.16),sm=P.steam(k,k.spout,16);
 const th=new T.Group();th.position.set(1.35,.05,.2);G.add(th);const tb=P.mesh(new T.CapsuleGeometry(.1,1.3,8,24),P.mat(0xf3f6fa,.05,0,{transparent:true,opacity:.35,clearcoat:1}));th.add(tb);
 const bulb=P.mesh(new T.SphereGeometry(.16,24,16),P.mat(0xe23a2a,.2,.1,{clearcoat:1}),0,-.72,0);th.add(bulb);const col=P.mesh(new T.CylinderGeometry(.045,.045,1,16),P.mat(0xe23a2a,.2,.1),0,0,0);th.add(col);
 const lab=P.pill('100 °C',.85,.28,'#ff6b4a');lab.position.set(1.35,.95,.4);G.add(lab);
 return t=>{const u=t%6,h=P.ease(u,.3,2.6);bb(t,.25+.75*h);sm(t,h);const L=.15+1.1*h;col.scale.y=L;col.position.y=-.65+L/2;k.water.scale.y=1+.015*h*Math.sin(t*11);
  lab.scale.setScalar(Math.max(.001,P.ease(u,2.7,.35)));k.rotation.y=-.25+.1*Math.sin(t*.7)}}
