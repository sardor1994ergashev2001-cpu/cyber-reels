// 1 ari umrida 1/12 choy qoshiq asal: 12 ta ari qoshiq atrofida, asal to'lib boradi
import * as B from '/e/bees.js';
export default({T,G,P})=>{const sp=B.spoon();sp.scale.setScalar(1.75);sp.position.set(.25,-.3,0);sp.rotation.set(.75,-.15,.05);G.add(sp);
 const tag=P.pill('1/12',.75,.3,'#ffd23d');tag.position.set(-.95,.85,.4);G.add(tag);
 const A=[...Array(12)].map((_,i)=>{const b=B.bee();b.scale.setScalar(.36);b.a0=i/12*Math.PI*2;G.add(b);return b});
 return t=>{sp.honey.scale.set(.26*Math.max(.02,P.ease(t,.6,4.2)),.03,.17*Math.max(.02,P.ease(t,.6,4.2)));sp.rotation.y=-.15+.12*Math.sin(t*.7);
  A.forEach((b,i)=>{const on=P.ease(t,.1+i*.28,.4);const a=b.a0+t*.55;b.anim(t+i);b.visible=on>.01;b.scale.setScalar(.36*Math.max(.001,on));
   b.position.set(.25+1.55*Math.cos(a),-.05+.78*Math.sin(a)+.04*Math.sin(t*3+i),.25*Math.sin(a));b.rotation.set(.3,-a+Math.PI,0);});
  tag.scale.setScalar(Math.max(.001,P.ease(t,.4,.5)));tag.position.y=.85+.03*Math.sin(t*2)}}
