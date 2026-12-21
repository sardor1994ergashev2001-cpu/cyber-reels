// Hook: telefon orqa tomoni — kamera bloki, chaqnoq miltillaydi
import {phoneBack} from '/e/models/kamera-lib.js';
export default({T,G,P})=>{const ph=phoneBack(T,P);ph.position.set(0,.05,0);ph.scale.setScalar(1.05);G.add(ph);
 const fm=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:0,toneMapped:false,depthWrite:false});const fb=P.mesh(new T.CircleGeometry(.22,40),fm);fb.position.set(.02,.73,.25);ph.add(fb);
 return t=>{const u=t%6;ph.rotation.set(.12,-.5+.35*Math.sin(t*Math.PI/3),.04);const f=Math.max(0,1-Math.abs(u-2.6)/.25);fm.opacity=.6*f;fb.scale.setScalar(.3+f);ph.flash.material.color.setHex(f>.1?0xffffff:0xfff2c4)}}
