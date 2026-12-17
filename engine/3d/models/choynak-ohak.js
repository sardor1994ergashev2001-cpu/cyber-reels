// Maslahat: spiral ustida oq ohak qatlami; limon kislotasi solinsa qatlam eriydi, spiral yaltiraydi
export default({T,G,P})=>{const k=P.kettle();k.position.set(-.35,.0,0);k.scale.setScalar(1.05);k.rotation.x=.3;k.rotation.y=-.2;G.add(k);k.heat(0);
 const om=P.mat(0xf3efe4,.95,0,{transparent:true});const sc=[];for(let i=0;i<150;i++){const a=i*2.39,r=.08+.4*Math.sqrt(((i*37)%100)/100);const o=P.mesh(new T.IcosahedronGeometry(.035+.025*((i*13)%7)/7,1),om,Math.cos(a)*r,-.54+.01*((i*7)%5),Math.sin(a)*r);o.scale.set(1.3,.4,1.3);o.rotation.y=i;k.add(o);sc.push(o)}
 const pk=new T.Group();G.add(pk);pk.add(P.box(.55,.75,.12,.05,P.mat(0xffd23d,.4,0,{clearcoat:.5})));const pl=P.label(.5,.6,(x,w,h)=>{x.fillStyle='#ffd23d';x.fillRect(0,0,w,h);x.fillStyle='#1a7a3a';x.beginPath();x.arc(w/2,h*.3,w*.22,0,7);x.fill();x.fillStyle='#111';x.font='900 '+h*.13+'px Arial';x.textAlign='center';x.fillText('LIMON',w/2,h*.68);x.fillText('KISLOTASI',w/2,h*.85)},1);pl.position.z=.065;pk.add(pl);
 const gm=P.mat(0xffffff,.2,0,{transparent:true,opacity:.9});const gr=[...Array(16)].map(()=>{const o=P.mesh(new T.SphereGeometry(.025,8,6),gm);G.add(o);return o});
 const l1=P.pill('Ohak qatlami',1.25,.27,'#ffffff');l1.position.set(1.2,-.5,.6);const l2=P.pill('Toza = tejamkor',1.5,.28,'#8cffb5');l2.position.set(1.05,.95,.5);G.add(l1,l2);
 return t=>{const u=t%6,cl=P.ease(u,2.4,2.0);om.opacity=1-cl;sc.forEach(o=>o.visible=cl<.98);k.heat(.25*cl*(1+Math.sin(t*4))/2);
  pk.position.set(1.25-.0*u,.35+.05*Math.sin(t*2),.3);pk.rotation.set(0,-.4+.2*Math.sin(t),-.5*P.ease(u,.6,.6));
  gr.forEach((o,i)=>{const f=Math.min(1,Math.max(0,(u-1.0-i*.06)/1.2));o.position.set(1.0-1.25*f+.05*Math.sin(i),.05+.2*Math.sin(f*Math.PI)-1.1*f*f+.0,.3*(1-f));o.visible=f>0&&f<1});
  l2.scale.setScalar(Math.max(.001,P.ease(u,4.2,.35)))}}
