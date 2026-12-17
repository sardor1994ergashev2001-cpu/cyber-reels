// 1-qadam: tok shnur orqali taglikka, undan spiral qizdirgichga o'tadi — spiral qizaradi
export default({T,G,P})=>{const k=P.kettle();k.position.set(.35,.02,0);k.rotation.x=.32;k.rotation.y=-.3;G.add(k);
 const c=P.cable([[-1.85,-.95,.3],[-1.3,-1.0,.4],[-.6,-.95,.3],[-.2,-.9,.1]],0x22262e,0xffd84d,9);G.add(c);
 const hm=new T.MeshBasicMaterial({color:0xffa040,transparent:true,toneMapped:false});const hs=[...Array(16)].map(()=>{const o=P.mesh(new T.SphereGeometry(.035,10,8),hm);k.add(o);return o});
 const l1=P.pill('220 V tok',1.0,.26,'#ffd23d');l1.position.set(-1.25,-.62,.5);const l2=P.pill('Qizdirgich',1.15,.28,'#ff9a3d');l2.position.set(1.35,-.75,.6);G.add(l1,l2);
 return t=>{const u=t%6,h=P.ease(u,.6,2.0);c.flow(t,1);k.heat(h);hs.forEach((o,i)=>{const f=(t*.6+i/16)%1,a=i*2.39,r=.12+.3*((i*29)%10)/10;o.position.set(Math.cos(a+t)*r,-.52+.5*f,Math.sin(a+t)*r);hm.opacity=.9*h;o.scale.setScalar(1-f*.7)});
  l2.scale.setScalar(Math.max(.001,P.ease(u,1.4,.4)));k.rotation.y=-.3+.12*Math.sin(t*.8)}}
