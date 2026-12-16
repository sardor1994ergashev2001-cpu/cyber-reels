// Buyuk Xitoy devori: tog' tizmalari ustida ilon izi devor quriladi
import * as L from '/e/landmarks.js'; import * as Q from '/e/geo.js';
export default({T,G,P})=>{const B=new T.Group();G.add(B);B.position.set(0,-.7,.3);B.rotation.x=.75;B.scale.setScalar(1.35);
 const hf=(x,z)=>.32*Math.exp(-Math.pow((z+.15*Math.sin(x*1.6))*1.6,2))*(1+.35*Math.sin(x*2.2+1))+.1*Math.sin(x*1.3+z*2)+.06*Math.sin(x*4.1-z*3);
 const ter=Q.terrain(5,3.2,180,hf,(y,x,z,s)=>Q.ramp([[78,110,52],[96,128,60],[124,140,74],[146,138,96]],y*1.9+s*.5));B.add(ter);
 const pts=[];for(let i=0;i<=24;i++){const x=-2.4+i*.2;pts.push([x,-.15*Math.sin(x*1.6)+.05*Math.sin(x*3)])}
 const w=L.greatWall(pts,(x,z)=>hf(x,z)+.04,{n:110});B.add(w);
 return t=>{B.rotation.y=.25*Math.sin(t*.25)-.08;w.build(P.ease(t,.0,3.6))}}
