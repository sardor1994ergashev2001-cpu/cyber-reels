// Bambuk: kuniga 91 sm gacha o'sadi — markaziy poya ko'z oldida o'sadi, chizg'ich bilan
import * as D from '/e/trees.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.92;A.rotation.x=.1;
 A.add(D.ground(1.0,0x4f8a35,.1));
 const side=[[-.45,.1,1.5,1],[-.25,-.3,1.6,2],[.4,-.25,1.6,3],[-.6,-.25,1.2,4],[.6,.15,1.3,5]].map(([x,z,h,sd])=>{const b=D.bamboo(h,9,[0x5fa83a,0x6fb53f,0x4f9a32][sd%3],sd);b.position.set(x,0,z);b.grow(1);A.add(b);return b});
 const M=D.bamboo(1.8,11,0x8cc84b,9);M.position.set(.05,0,.25);A.add(M);
 const R=D.ruler(1.8);R.position.set(.95,0,.2);A.add(R);const pl=P.pill('+91 sm',.7,.2);pl.position.set(1.0,0,.25);A.add(pl);
 return t=>{A.rotation.y=-.2+.25*Math.sin(t*.45);const k=.15+.85*P.ease(t,.3,4.2);M.grow(k);R.set(k);pl.position.y=1.8*k+.1;pl.rotation.y=-A.rotation.y}}
