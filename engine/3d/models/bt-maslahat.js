// Maslahat: devor va masofa signalni susaytiradi — telefonni yaqin tuting
import {earbud,waves,player} from '/e/models/bt-lib.js';
export default({T,G,P})=>{const ph=P.phone(player(.4));ph.scale.setScalar(.62);ph.position.set(-1.55,.2,0);ph.rotation.y=.35;G.add(ph);
 const wl=P.box(.28,1.7,1.0,.03,P.mat(0xc98a5a,.85,0),.15,.2,-.1);G.add(wl);for(let r=0;r<6;r++)for(let k=0;k<2;k++)G.add(P.box(.3,.02,1.02,.005,P.mat(0xe9e2d6,.9),.15,-.55+r*.28,-.1));
 const e=earbud(T,P);e.scale.setScalar(.55);e.position.set(1.55,.3,0);G.add(e);
 const wv=waves(T,P,G,6,0x5ee7ff);const A=new T.Vector3(-1.25,.3,.35),B=new T.Vector3(1.3,.3,.35);
 const xm=P.label(.5,.5,(x,w,h)=>{x.strokeStyle='#ff4d4d';x.lineWidth=w*.14;x.lineCap='round';x.beginPath();x.moveTo(w*.2,h*.2);x.lineTo(w*.8,h*.8);x.moveTo(w*.8,h*.2);x.lineTo(w*.2,h*.8);x.stroke()},1);xm.position.set(.75,.75,.5);G.add(xm);
 const pl=P.pill('Telefonni yaqin tuting',2.1,.28,'#ffd23d');pl.position.set(0,-.95,.6);G.add(pl);
 return t=>{const u=t%6;const far=u<3;wl.visible=far;G.children.forEach(o=>{if(o.geometry&&o!==wl&&o.position.x==.15&&o.geometry.parameters?.height==.02)o.visible=far});
  const tx=far?1.55:-.15+.0*P.ease(u,3,.6);e.position.x=far?1.55:1.55-1.2*P.ease(u,3,.6);B.set(e.position.x-.25,.3,.35);wv(t,A,B,1,.55,far?.6:1);xm.visible=far&&u>.8;xm.scale.setScalar(far?(.8+.1*Math.sin(t*8)):.001);
  e.rotation.set(.1,-.5+.2*Math.sin(t),.15);e.led.visible=Math.sin(t*6)>0;pl.scale.setScalar(Math.max(.001,P.ease(u,.5,.4)))}}
