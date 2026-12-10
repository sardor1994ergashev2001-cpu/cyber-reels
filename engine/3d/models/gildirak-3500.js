// Qadimiy arava: yaxlit yog'och g'ildiraklar aylanadi
export default({T,G,P})=>{const C=new T.Group();G.add(C);const r=.42,ws=[];for(const x of[-.72,.72])for(const z of[-.55,.55]){const w=P.woodWheel(r);w.position.set(x,-.55,z);C.add(w);ws.push(w)}
 for(const x of[-.72,.72])C.add(P.cyl(.05,1.35,P.wood(0x5a3518),x,-.55,0));
 const bed=P.box(2.1,.1,1.0,.03,P.wood(0x8a5a2b),0,-.12,0);C.add(bed);for(const z of[-.48,.48])C.add(P.box(2.1,.25,.06,.02,P.wood(0x7a4a22),0,.05,z));for(const x of[-1.03,1.03])C.add(P.box(.06,.25,1.0,.02,P.wood(0x7a4a22),x,.05,0));
 const pole=P.box(.8,.07,.07,.02,P.wood(0x6e4220),1.4,-.18,0);C.add(pole);
 for(let i=0;i<5;i++){const s=P.mesh(new T.SphereGeometry(.17,24,18),P.mat(0xc9a066,.8),-.6+i*.3,.1,(i%2?.18:-.15));s.scale.y=.8;C.add(s)}
 const gr=P.box(3.6,.04,1.7,.02,P.mat(0xb08a52,.9),0,-.99,0);C.add(gr);
 C.scale.setScalar(.92);
 return t=>{const x=.35*Math.sin(t*Math.PI/3);C.position.set(x-.15,.12,0);C.rotation.set(.12,-.45,0);gr.position.x=-x/.92;ws.forEach(w=>w.rotation.z=-x/(r*.92)*1.0-.2)}}
