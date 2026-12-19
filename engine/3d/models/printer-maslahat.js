// Maslahat: haftada kamida 1 bet chop eting — siyoh qurib, teshiklar tiqilmasin
export default({T,G,P})=>{const R=new T.Group();R.position.set(-.55,-.12,0);R.rotation.set(.42,.35,0);R.scale.setScalar(.75);G.add(R);R.add(P.printer());
 const sh=P.label(1.2,1.0,(x,w,h)=>{x.fillStyle='#fff';x.fillRect(0,0,w,h);['#00b7eb','#e5007e','#ffd400','#1a1a1a'].forEach((c,i)=>{x.fillStyle=c;x.fillRect(w*.1,h*(.12+i*.2),w*.8,h*.13)})});sh.material.side=T.DoubleSide;sh.rotation.x=-Math.PI/2;R.add(sh);
 const cal=new T.Group();cal.add(P.box(.9,1.0,.08,.06,P.mat(0xffffff,.5),0,0,0),P.box(.9,.28,.1,.05,P.mat(0xe0263a,.4,.1,{clearcoat:.6}),0,.38,0));
 const ct=P.label(.8,.6,(x,w,h)=>{x.fillStyle='#1a1a1a';x.font='900 '+h*.75+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('7',w/2,h*.55)},0);ct.position.set(0,-.12,.05);cal.add(ct);
 const kt=P.label(.8,.2,P.text('KUN','#ffffff',.8),1);kt.position.set(0,.38,.06);cal.add(kt);
 for(const x of[-.25,.25])cal.add(P.mesh(new T.TorusGeometry(.06,.02,8,24),P.steel(),x,.53,0));cal.position.set(1.15,.3,0);G.add(cal);
 const l=P.pill('Haftada 1 bet chop eting',2.0,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6,k=P.ease(u,.3,3.5);sh.position.set(0,-.205,-.35+1.0*k);sh.visible=k>.02;cal.rotation.y=-.3+.25*Math.sin(t*1.2);cal.position.y=.3+.05*Math.sin(t*2);R.rotation.y=.35+.1*Math.sin(t*.8)}}
