// 1,4 kg: miya oshxona tarozisida, ekranda raqam o'sadi
import * as B from '/e/brain.js';
export default async({T,G,P})=>{const sc=new T.Group();sc.position.set(0,-.75,0);G.add(sc);
 sc.add(P.box(2.0,.26,1.3,.1,P.mat(0xf2f4f7,.3,0,{clearcoat:.8})));const plate=P.box(1.8,.06,1.15,.03,P.mat(0xc3cad3,.2,.9),0,.17,0);sc.add(plate);
 const scr=P.label(.9,.3,()=>{},1);scr.position.set(0,0,.675);sc.add(P.box(1.0,.36,.04,.03,P.mat(0x1b1f27,.3),0,0,.64),scr);
 const b=await B.brain();b.scale.setScalar(.72);sc.add(b);
 const draw=v=>(x,w,h)=>{x.fillStyle='#0f2a1c';x.fillRect(0,0,w,h);x.fillStyle='#7CFFB2';x.font=`900 ${h*.72}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(v.toFixed(1).replace('.',',')+' kg',w/2,h/2+4)};
 let last=-1;return t=>{const d=P.ease(t,.2,.9);b.position.set(0,.17+.55+ (1-d)*1.6,0);b.rotation.y=-.5+t*.25;const k=P.ease(t,1.0,1.6);const v=Math.round(k*14)/10;
  plate.position.y=.17-.03*P.ease(t,1.0,.2);if(v!==last){scr.redraw(draw(v));last=v}sc.rotation.y=.2*Math.sin(t*.6);sc.rotation.x=.12}}
