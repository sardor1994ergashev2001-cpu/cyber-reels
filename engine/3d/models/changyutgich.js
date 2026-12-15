// Changyutgich: korpus, shlang, quvur, pol cho'tkasi; poldagi chang cho'tkaga so'riladi
export default({T,G,P})=>{const v=P.vacuum();v.position.set(-.95,-.45,0);v.rotation.y=.35;v.scale.setScalar(.95);G.add(v);
 const h=P.hose([[-.25,-.4,.3],[.1,-.2,.55],[.45,.55,.45],[.75,.75,.25],[.95,.6,.1]],.065);G.add(h);
 const w=P.mesh(new T.CylinderGeometry(.05,.05,1.45,24),P.steel());w.position.set(1.25,-.05,.1);w.rotation.z=.32;G.add(w);
 const gr=P.box(.16,.3,.16,.05,P.dark(),.98,.6,.1);gr.rotation.z=.32;G.add(gr);
 const hd=P.vacHead();hd.position.set(1.48,-.82,.2);hd.rotation.y=-.3;G.add(hd);
 const dm=P.mat(0x8a7a66,.9),ds=[...Array(16)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.025+.012*(i%3),8,6),dm);G.add(o);return o});
 return t=>{v.dust.rotation.y=t*3;ds.forEach((o,i)=>{const k=(t*.5+i/16)%1;const sx=.6+((i*37)%100)/100*.7,ex=1.42;o.position.set(sx+(ex-sx)*k*k,-.95+.1*k+.04*Math.sin(t*5+i),.5-.25*k);o.visible=k<.92});
  hd.position.x=1.48+.12*Math.sin(t*1.5);G.rotation.y=.12*Math.sin(t*.6)}}
