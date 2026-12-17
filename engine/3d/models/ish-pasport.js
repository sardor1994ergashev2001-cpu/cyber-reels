// 3-qadam: pasport nusxasi va karta ma'lumoti firibgarga ketadi, "ish beruvchi" yo'qoladi
export default({T,G,P})=>{const ps=P.passport();ps.position.set(-.75,.05,0);G.add(ps);
 const c=P.card(0x2456c7);c.scale.setScalar(.6);G.add(c);
 const hk=new T.Group();hk.position.set(1.2,.1,0);G.add(hk);const hm=P.mat(0x1b1f27,.6,0,{transparent:true});const hd=P.mesh(new T.SphereGeometry(.42,40,30,0,Math.PI*2,0,Math.PI*.62),hm,0,.2,0);hk.add(hd);const bd=P.mesh(new T.CylinderGeometry(.3,.55,.75,40),hm,0,-.4,0);hk.add(bd);
 const fm=P.mat(0x0c0e12,.8,0,{transparent:true});const face=P.mesh(new T.SphereGeometry(.3,32,24),fm,0,.12,.12);face.scale.set(1,1.1,.8);hk.add(face);
 const em=new T.MeshBasicMaterial({color:0xff3b3b,toneMapped:false,transparent:true});for(const x of[-.11,.11])hk.add(P.mesh(new T.SphereGeometry(.045,12,10),em,x,.16,.36));
 const cps=[...Array(5)].map(()=>{const o=P.box(.3,.4,.01,.005,P.mat(0xf4efe2,.7,0,{emissive:0x334455,emissiveIntensity:.2}));G.add(o);return o});
 const l=P.pill('Ma\'lumot firibgarda',1.7,.28,'#ff4d6d');l.position.set(-.2,-.98,.6);G.add(l);
 return t=>{const u=t%6;ps.cover.rotation.y=-2.4*P.ease(u,.3,.8);ps.rotation.set(.1,.35+.1*Math.sin(t),0);
  const f=P.ease(u,1.4,1.4),f2=P.ease(u,2.0,1.4);ps.position.set(-.75+1.6*f*.0,.05,0);
  c.position.set(-.95+2.0*f2,-.55+.5*Math.sin(f2*Math.PI),.4);c.rotation.set(.2,t,0);c.scale.setScalar(.6*(1-.8*P.ease(u,3.2,.3))+.001);
  const v=1-P.ease(u,4.4,.9);hm.opacity=v;fm.opacity=v;em.opacity=v;hk.visible=v>.02;hk.rotation.y=.3*Math.sin(t);
  cps.forEach((o,i)=>{const f=Math.min(1,Math.max(0,(u-1.2-i*.35)/1.0));o.visible=f>0&&f<1&&u<4.4;o.position.set(-.6+1.8*f,.1+.35*Math.sin(f*Math.PI),.4);o.rotation.set(0,.4,.6*f)});
  l.scale.setScalar(Math.max(.001,P.ease(u,1.6,.4)))}}
