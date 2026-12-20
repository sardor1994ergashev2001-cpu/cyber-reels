// Hyperion: dunyodagi eng baland daraxt (116 m) — o'sadi, yonida o'lchov chizg'ichi va odam
import * as D from '/e/trees.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.92;
 A.add(D.ground(.75,0x4f8a35,.1));const tr=D.conifer(2.15,.065,{seed:7,w:.3,n:18});tr.position.x=-.05;A.add(tr);
 const p=D.person(0xd8263a,.09);p.position.set(.28,0,.3);A.add(p);
 const R=D.ruler(2.15);R.position.set(.62,0,0);A.add(R);const pl=P.pill('116 m',.62,.2);pl.position.set(.85,2.12,0);A.add(pl);
 return t=>{A.rotation.y=-.3+.35*Math.sin(t*.5);const k=.25+.75*P.ease(t,.2,2.2);tr.scale.set(.8+.2*k,k,.8+.2*k);R.set(k*.999);pl.position.y=2.15*k;pl.scale.setScalar(Math.max(.001,P.ease(t,2.2,.5)));pl.rotation.y=-A.rotation.y}}
