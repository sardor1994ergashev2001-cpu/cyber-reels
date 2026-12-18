// 2-qadam: kichik kamera-sensor yuzaning rasmini soniyasiga minglab marta oladi
export default({T,G,P})=>{const ch=P.chip('');ch.scale.setScalar(.95);ch.position.set(-1.05,.25,0);ch.rotation.set(-.2,.45,0);G.add(ch);
 const lensM=P.mat(0x9fd8ff,.05,.2,{clearcoat:1});const lens=P.cyl(.18,.08,lensM,0,0,.12);ch.add(lens);
 const surf=(seed,dx)=>(x,w,h)=>{x.fillStyle='#4a2f2a';x.fillRect(0,0,w,h);let s=seed;const r=()=>(s=(s*9301+49297)%233280)/233280;for(let i=0;i<70;i++){const v=r();x.fillStyle=`rgb(${150+v*100|0},${60+v*60|0},${50+v*40|0})`;const z=8+r()*26;x.beginPath();x.arc(((r()*w)+dx)%w,r()*h,z,0,7);x.fill()}x.strokeStyle='#fff';x.lineWidth=10;x.strokeRect(5,5,w-10,h-10)};
 const fr=[...Array(4)].map((_,i)=>{const f=P.label(.62,.62,surf(7,i*28),1);G.add(f);return f});
 const fm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,toneMapped:false});const fl=P.mesh(new T.CircleGeometry(.32,32),fm,-1.05,.25,.25);G.add(fl);
 const ar=P.label(.5,.3,(x,w,h)=>{x.fillStyle='#ffd23d';x.beginPath();x.moveTo(0,h*.35);x.lineTo(w*.6,h*.35);x.lineTo(w*.6,h*.1);x.lineTo(w,h*.5);x.lineTo(w*.6,h*.9);x.lineTo(w*.6,h*.65);x.lineTo(0,h*.65);x.fill()},1);ar.position.set(-.3,.25,.2);G.add(ar);
 const l=P.pill('Soniyasiga 1000+ rasm',1.9,.28,'#ffd23d');l.position.set(0,-1.0,.6);G.add(l);
 return t=>{const per=.5,u=t%(per*4);fr.forEach((f,i)=>{const k=((t/per)-i)%4,a=Math.max(0,Math.min(1,k));const slot=Math.floor(((t/per)-i+400)%4);f.position.set(.45+(i%2)*.72,.62-Math.floor(i/2)*.72,.0);const p=P.ease((t/per-i+400)%4,0,.25);f.scale.setScalar(Math.max(.001,p));f.rotation.y=-.25});
  fm.opacity=Math.max(0,1-((t/per)%1)*4)*.9;ch.rotation.y=.45+.1*Math.sin(t*.8);ar.position.x=-.3+.06*Math.sin(t*6)}}
