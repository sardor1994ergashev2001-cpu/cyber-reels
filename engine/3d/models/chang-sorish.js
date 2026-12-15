// 2-qadam: bosim farqi tufayli tashqi havo cho'tkaga otilib kiradi, changni ham olib ketadi
export default({T,G,P})=>{const fl=P.box(3.6,.08,1.6,.02,P.mat(0xc79a62,.6),0,-.86,-.1);G.add(fl);for(let i=-5;i<=5;i++)G.add(P.box(.012,.005,1.6,.002,P.mat(0x8f6a3e,.7),i*.33,-.815,-.1));
 const hd=P.vacHead();hd.scale.setScalar(1.25);hd.position.set(.15,-.73,.05);G.add(hd);
 const w=P.mesh(new T.CylinderGeometry(.06,.06,1.6,24),P.steel());w.position.set(.45,.15,-.05);w.rotation.z=-.38;G.add(w);
 const dm=[0x8a7a66,0x6d6255,0xb8a68a,0xd8c9a8].map(c=>P.mat(c,.9));const ds=[...Array(30)].map((_,i)=>{const o=P.mesh(i%5?new T.SphereGeometry(.03+.015*(i%3),8,6):new T.BoxGeometry(.07,.03,.05),dm[i%4]);G.add(o);return o});
 const am=new T.MeshBasicMaterial({color:0x5ee7ff,transparent:true,opacity:.7,toneMapped:false});const ar=[...Array(10)].map(()=>{const o=P.mesh(new T.ConeGeometry(.05,.16,12),am);G.add(o);return o});
 const l=P.pill('Havo oqimi',1.05,.26,'#5ee7ff');l.position.set(-1.1,.55,.4);const l2=P.pill('Chang',.7,.24,'#ffd23d');l2.position.set(-1.45,-.45,.5);G.add(l,l2);
 return t=>{ds.forEach((o,i)=>{const s=i%2?-1:1,sx=.15+s*(.6+((i*37)%100)/100*1.0),k=((t*.45+i/30)%1),a=Math.min(1,k*1.6);
   if(a<1){o.position.set(sx+(.15-sx)*a*a,-.79+.06*a*a,.25-.15*a)}else{const b=(k-.625)/.375;o.position.set(.15+.85*b*.5,-.62+1.5*b,-.05)}o.visible=k<.9;o.rotation.set(t*3+i,t*2,i)});
  ar.forEach((o,i)=>{const s=i%2?-1:1,k=(t*.8+i/10)%1;o.position.set(.15+s*(1.5-1.25*k),-.7,.35);o.rotation.z=s*Math.PI/2;o.material.opacity=.8*Math.sin(k*Math.PI)});
  hd.position.x=.15+.08*Math.sin(t*1.2);G.rotation.set(.32,.18*Math.sin(t*.5),0)}}
