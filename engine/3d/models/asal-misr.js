// Asal: banka, qoshiqdan oqayotgan asal tomchisi, yonida qadimiy sopol ko'za
export default({T,G,P})=>{
 const j=P.honeyJar();j.position.set(.45,-.15,0);
 const clay=P.mat(0xb5652e,.85,0,{sheen:.3});const pts=[[.001,-.6],[.22,-.58],[.38,-.35],[.45,-.05],[.42,.2],[.25,.38],[.15,.45],[.17,.55],[.2,.6]].map(([x,y])=>new T.Vector2(x,y));
 const pot=new T.Mesh(new T.LatheGeometry(pts,48),clay);const pg=new T.Group();pg.add(pot);
 const bd=P.label(.9,.25,(x,w,h)=>{x.fillStyle='#2a160a';for(let i=0;i<9;i++){x.beginPath();x.moveTo(i*w/9+8,h*.8);x.lineTo(i*w/9+w/18,h*.2);x.lineTo(i*w/9+w/9-8,h*.8);x.fill()}});bd.geometry=new T.CylinderGeometry(.452,.452,.18,48,1,true,-.9,1.8);bd.material.side=T.DoubleSide;bd.position.y=-.05;pg.add(bd);
 pg.position.set(-1.2,-.3,-.2);pg.scale.setScalar(1.15);
 const dip=new T.Group();const dm=P.wood(0xc48a4a);const hd=P.mat(0xf2a20c,.1,0,{clearcoat:1,emissive:0x8a4a00,emissiveIntensity:.35});
 const h=new T.Mesh(new T.CylinderGeometry(.035,.04,1.1,16),dm);h.position.y=.55;dip.add(h);
 for(let i=0;i<4;i++){const r=new T.Mesh(new T.TorusGeometry(.1+.015*(i%2),.03,10,30),dm);r.rotation.x=Math.PI/2;r.position.y=-.02+i*.07;dip.add(r)}
 const coat=new T.Mesh(new T.SphereGeometry(.13,24,16),hd);coat.scale.y=1.4;coat.position.y=.08;dip.add(coat);
 const drop=new T.Mesh(new T.SphereGeometry(.05,20,14),hd);const str=new T.Mesh(new T.CylinderGeometry(.018,.03,1,12),hd);G.add(j,pg,dip,drop,str);
 return t=>{const lid=P.ease(t,.2,.7);j.lid.position.set(.0+.75*lid,.71+.25*lid,.1*lid);j.lid.rotation.z=-.5*lid;j.rotation.y=.25*Math.sin(t*.6);
  const up=P.ease(t,.7,.8)-P.ease(t,5.2,.6);dip.position.set(.45,.45+.45*up,0);dip.rotation.z=.15*Math.sin(t*1.2);
  const q=((t-1.5)%1.2+1.2)%1.2/1.2,on=t>1.5&&t<5.2;drop.visible=on;drop.position.set(.45,.25+(.8-(.25))*0- 0.55*q*q+.25*0,0);drop.position.y=.38-.6*q*q;drop.scale.set(1,1+q,1);
  str.visible=on;const top=.38+.45*up;str.position.set(.45,(top-.05+drop.position.y)/2,0);str.scale.y=Math.max(.01,top-.05-drop.position.y);
  pg.rotation.y=t*.4;pg.position.y=-.3+.04*Math.sin(t*1.3)}}
