// Qor va muz — hook: katta qor parchasi aylanadi, atrofda qor yog'adi, pastda muz kublari
import * as Q from '/e/geo.js';import * as I from '/e/ice.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);
 const sf=I.snowflake(1.05,0xeaf7ff,1);sf.position.y=.05;A.add(sf);
 const c1=I.iceCube(.42);c1.position.set(-1.35,-.75,.2);c1.rotation.set(.3,.6,.1);const c2=I.iceCube(.34);c2.position.set(1.4,-.7,.1);c2.rotation.set(-.2,.3,.4);A.add(c1,c2);
 const s2=I.snowflake(.28,0xffffff,2);s2.position.set(-1.45,.85,-.3);const s3=I.snowflake(.22,0xffffff,3);s3.position.set(1.5,.95,-.4);A.add(s2,s3);
 const fl=Q.flakes(G,50,[-2.1,2.1,-1.2,1.3,-.9,.5],.028);
 return t=>{fl(t);const k=P.ease(t,.1,1.0);sf.scale.setScalar(Math.max(.001,k));sf.rotation.set(.3*Math.sin(t*.7),.55*Math.sin(t*.6),t*.25);
  s2.rotation.set(t,t*.7,0);s3.rotation.set(-t*.8,t,0);c1.position.y=-.75+.04*Math.sin(t*1.5);c2.position.y=-.7+.04*Math.sin(t*1.5+1);c1.rotation.y=.6+t*.3;c2.rotation.y=.3-t*.3}}
