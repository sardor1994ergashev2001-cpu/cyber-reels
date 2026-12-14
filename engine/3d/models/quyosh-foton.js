// Kremniy element yaqindan: nur zarrasi (foton) uriladi, elektronni urib chiqaradi
export default({T,G,P})=>{const sl=new T.Group();
 sl.add(P.box(2.7,.22,1.3,.03,P.mat(0x1d3f8f,.25,.3,{clearcoat:1}),0,.12,0));sl.add(P.box(2.7,.34,1.3,.03,P.mat(0x8c96a8,.4,.5),0,-.17,0));
 for(let i=-4;i<=4;i++)sl.add(P.box(.025,.02,1.3,.005,P.steel(),i*.3,.24,0));sl.add(P.box(2.7,.02,.05,.005,P.steel(),0,.24,0));
 const ln=P.pill('n-qatlam',.9,.24,'#9cc4ff');ln.position.set(-1.6,.15,.7);const lp=P.pill('p-qatlam',.9,.24,'#e3e8ef');lp.position.set(-1.6,-.2,.7);
 sl.position.set(.3,-.55,0);sl.scale.set(.9,1,1);sl.rotation.x=.42;G.add(sl);G.add(ln,lp);ln.position.y=-.38;lp.position.y=-.78;ln.position.x=lp.position.x=-1.5;
 const ym=new T.MeshBasicMaterial({color:0xffd23d,toneMapped:false}),bm=new T.MeshBasicMaterial({color:0x5ee7ff,toneMapped:false});
 const N=5,ph=[],el=[];for(let i=0;i<N;i++){const f=P.mesh(new T.SphereGeometry(.09,16,12),ym);const h=P.mesh(new T.SphereGeometry(.15,16,12),new T.MeshBasicMaterial({color:0xffd23d,transparent:true,opacity:.3,toneMapped:false}));f.add(h);G.add(f);ph.push(f);
  const e=P.mesh(new T.SphereGeometry(.07,16,12),bm);const m=P.label(.12,.12,P.text('−','#05222b',.9),1);m.position.z=.08;e.add(m);G.add(e);el.push(e)}
 const lf=P.pill('foton',.62,.22,'#ffd23d');G.add(lf);const le=P.pill('elektron',.8,.22,'#5ee7ff');G.add(le);
 return t=>{const X=[-.6,-.1,.4,.9,1.3];ph.forEach((f,i)=>{const k=((t/1.6+i/N)%1);const hx=X[i],hy=-.36;
   if(k<.5){const a=k/.5;f.visible=true;f.position.set(hx-.6*(1-a),1.25-(1.25-hy)*a,.3);el[i].visible=false}
   else{const a=(k-.5)/.5;f.visible=false;el[i].visible=true;el[i].position.set(hx+.25*a,hy+.3*Math.sin(a*Math.PI)*.7,.35+.2*a);el[i].scale.setScalar(1-.3*a)}});
  lf.position.set(-1.05,.95,.4);le.position.set(1.35,.55,.6);G.rotation.y=.07*Math.sin(t*.8)}}
