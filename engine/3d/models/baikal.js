// Baykal: chuqur ko'l kesimi + 5 tomchidan bittasi to'la (20%)
import * as Q from '/e/geo.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.35;A.rotation.x=.22;
 const lv=.05,yf=x=>{const b=-.62*Math.exp(-Math.pow(x/.75,4));const m=.25*Math.exp(-Math.pow((Math.abs(x)-1.45)/.35,2))+.06*Math.sin(x*9);return Math.abs(x)<.95?b+(Math.abs(x)>.8?.0:0):Math.max(b,m+.02)};
 const land=Q.slab(-2,2,yf,-.75,.9,(y,x,z,tp)=>tp?(y>.05?[62,118,62]:[110,96,70]):Q.ramp([[78,58,44],[120,92,66],[150,120,86]],(y+.75)/.9+.08*Math.sin(y*40)));A.add(land);
 A.add(Q.water(-2,2,yf,lv,.9,0x1e9be8,.75));const sf=P.mesh(new T.PlaneGeometry(1.62,.9),P.mat(0x7fd4ff,.03,0,{transparent:true,opacity:.5,clearcoat:1}));sf.rotation.x=-Math.PI/2;sf.position.y=lv+.002;
 const D=[];for(let i=0;i<5;i++){const full=i==0;const m=full?P.mat(0x1f9bff,.05,0,{clearcoat:1,emissive:0x0a4f9a,emissiveIntensity:.35}):P.mat(0xe4f3fb,.1,0,{transparent:true,opacity:.8,clearcoat:1,emissive:0xffffff,emissiveIntensity:.25});
  const d=Q.drop(.16,m);d.position.set(-1.2+i*.6,.78,0);G.add(d);D.push(d)}
 return t=>{A.rotation.y=.2*Math.sin(t*.45);D.forEach((d,i)=>{const k=P.ease(t,.3+i*.22,.5);d.scale.setScalar(Math.max(.001,k)*(i==0?1+.06*Math.sin(t*3):1));d.position.y=.78+.04*Math.sin(t*1.6+i);d.rotation.y=t*.5})}}
