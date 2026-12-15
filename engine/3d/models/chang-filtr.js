// 3-qadam: chang idishda aylanib qoladi, filtr ushlab qoladi, toza havo chiqadi
export default({T,G,P})=>{const A=new T.Group();A.position.set(-.25,-.1,0);G.add(A);
 const bin=P.mesh(new T.CylinderGeometry(.62,.5,1.3,64,1,true),P.mat(0xcfefff,.04,0,{transparent:true,opacity:.28,clearcoat:1,side:T.DoubleSide}));A.add(bin);
 A.add(P.mesh(new T.CylinderGeometry(.5,.5,.06,64),P.mat(0x3a3f48,.4,.3),0,-.68,0));A.add(P.mesh(new T.CylinderGeometry(.66,.66,.1,64),P.mat(0xd9302b,.25,.15,{clearcoat:1}),0,.7,0));
 const fl=new T.Group();fl.position.y=.35;A.add(fl);fl.add(P.mesh(new T.CylinderGeometry(.22,.22,.45,48),P.mat(0x555b66,.6)));for(let i=0;i<28;i++){const a=i/28*Math.PI*2,p=P.box(.03,.42,.12,.01,P.mat(0xf4f1e8,.85));p.position.set(Math.cos(a)*.28,0,Math.sin(a)*.28);p.rotation.y=-a;fl.add(p)}
 const inl=P.mesh(new T.CylinderGeometry(.11,.11,.5,32),P.mat(0x3a3f48,.4,.3),.75,.0,.2);inl.rotation.z=Math.PI/2;A.add(inl);
 const dm=[0x8a7a66,0x6d6255,0xb8a68a].map(c=>P.mat(c,.9));const ds=[...Array(60)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.025+.012*(i%3),8,6),dm[i%3]);A.add(o);return o});
 const cm=new T.MeshBasicMaterial({color:0x7ff3ff,transparent:true,toneMapped:false});const cl=[...Array(12)].map(()=>{const o=P.mesh(new T.CapsuleGeometry(.03,.14,6,10),cm.clone());G.add(o);return o});
 const l1=P.pill('Filtr',.6,.24,'#ffffff');l1.position.set(-1.25,.4,.5);const l2=P.pill('Chang qoladi',1.2,.26,'#ffd23d');l2.position.set(-1.15,-.55,.6);const l3=P.pill('Toza havo',1.0,.26,'#7ff3ff');l3.position.set(1.2,.95,.4);G.add(l1,l2,l3);
 return t=>{ds.forEach((o,i)=>{const k=((t*.35+i/60)%1),a=t*4+i*1.7,r=.45-.12*k;const y=.15-.75*k;const pile=i%3==0;
   if(pile){const b=i*2.4,rr=.1+.32*((i*53)%100)/100;o.position.set(Math.cos(b)*rr,-.62+.04*((i*7)%5),Math.sin(b)*rr)}else o.position.set(Math.cos(a)*r,Math.max(-.58,y),Math.sin(a)*r)});
  cl.forEach((o,i)=>{const k=(t*.6+i/12)%1;o.position.set(-.25+(i%3-1)*.15+k*.9*(i%2?1:.6),.78+k*.38,(i%4)*.08);o.rotation.z=-.6;o.material.opacity=Math.sin(k*Math.PI)});
  A.rotation.set(.18,.25*Math.sin(t*.5),0)}}
