// Maslahat: shisha/yaltiroq stolda nur qaytmaydi — gilamcha qo'y
export default({T,G,P})=>{const L=new T.Group(),Rg=new T.Group();L.position.set(-.95,.05,0);Rg.position.set(.95,.05,0);G.add(L,Rg);L.rotation.x=Rg.rotation.x=.5;
 const gl=P.box(1.7,.08,1.4,.03,P.mat(0xbfe9ff,.02,0,{transmission:.9,transparent:true,opacity:.45,clearcoat:1}));L.add(gl);
 const m1=P.mouse(0x2b3040);m1.scale.setScalar(1.0);m1.rotation.y=.5;m1.position.y=.07;L.add(m1);
 const pad=P.mousePad(1.7,1.4,0x1d3557);Rg.add(pad);const m2=P.mouse(0x2b3040);m2.scale.setScalar(1.0);m2.position.y=.06;Rg.add(m2);
 const xm=P.mat(0xff2d3d,.3,.1),X=new T.Group();for(const k of[-1,1]){const b=P.box(.6,.1,.08,.03,xm);b.rotation.z=k*.785;X.add(b)}X.position.set(-.95,.9,.4);G.add(X);
 const ck=P.label(.6,.6,(x,w,h)=>{x.fillStyle='#22a565';x.beginPath();x.arc(w/2,h/2,w*.48,0,7);x.fill();x.strokeStyle='#fff';x.lineWidth=w*.11;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(w*.25,h*.52);x.lineTo(w*.44,h*.7);x.lineTo(w*.76,h*.32);x.stroke()},1);ck.position.set(.95,.9,.4);G.add(ck);
 const t1=P.pill('Shisha',.9,.24,'#ff6b6b'),t2=P.pill('Gilamcha',1.0,.24,'#39ff88');t1.position.set(-.95,-.62,.6);t2.position.set(.95,-.62,.6);G.add(t1,t2);
 return t=>{const u=t%6;X.scale.setScalar(Math.max(.001,P.ease(u,.5,.4)));ck.scale.setScalar(Math.max(.001,P.ease(u,1.1,.4)));m1.position.x=.12*Math.sin(t*3);m2.position.x=.2*Math.sin(t*1.6);m1.led.visible=Math.sin(t*9)>0;m2.rotation.y=.5+.15*Math.sin(t*1.6)}}
