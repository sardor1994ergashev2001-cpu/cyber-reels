// 3-qadam: sovg'a quti ochiladi — ichi bo'sh, pul ketdi, raqam bloklandi
export default({T,G,P})=>{const b=P.giftBox(0x6d717a,0xa9adb5);b.scale.setScalar(1.05);b.position.set(-.55,-.25,0);G.add(b);
 const ins=P.mesh(new T.PlaneGeometry(1.04,1.04),new T.MeshStandardMaterial({color:0x111317,roughness:1}));ins.rotation.x=-Math.PI/2;ins.position.y=.436;b.body.add(ins);const smk=[...Array(10)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.14,16,12),new T.MeshStandardMaterial({color:0x9aa0aa,transparent:true,roughness:1}));G.add(o);return o});
 const X=new T.Group();for(const k of[-1,1]){const r=P.box(.7,.12,.08,.04,P.mat(0xff2d3d,.3,.1));r.rotation.z=k*.785;X.add(r)}X.position.set(1.15,.25,.3);G.add(X);
 const l=P.pill('Sovg\'a yo\'q, pul ketdi',1.75,.28,'#ff4d6d');l.position.set(.35,-1.0,.6);G.add(l);
 return t=>{const u=t%6,o=P.ease(u,.6,.8);b.lid.position.set(-.75*o,.25+.3*o,-.55-.1*o);b.lid.rotation.set(-.3*o,0,.6*o);b.rotation.set(.55,.45+.1*Math.sin(t*.7),0);
  smk.forEach((s,i)=>{const k=((u-1.0)*.35+i/10)%1;const on=u>1.0;s.visible=on;s.position.set(-.55+.25*Math.sin(i*2.1+t),.1+k*1.0,.1*Math.cos(i));s.scale.setScalar(.5+k*1.3);s.material.opacity=.55*(1-k)});
  X.scale.setScalar(Math.max(.001,P.ease(u,1.8,.4)));X.rotation.y=.2*Math.sin(t);l.scale.setScalar(Math.max(.001,P.ease(u,2.4,.4)))}}
