// Mariana: okean kesimi, eng chuqur joyga Everest tushadi va baribir suv ostida qoladi
import * as Q from '/e/geo.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.rotation.set(.12,0,0);
 const top=1.0,sea=x=>.42-.04*Math.sin(x*3)-1.14*Math.exp(-Math.pow((x-.35)/.3,2))+.04*Math.sin(x*11);
 const bed=Q.slab(-1.9,1.9,sea,-.95,.7,(y,x,z,tp)=>tp?[70,64,58]:Q.ramp([[70,52,40],[118,84,60],[156,116,80]],(y+.95)/1.4));A.add(bed);
 const w=Q.water(-1.9,1.9,sea,top,.7,0x1e8fe8,.72);A.add(w);
 const sf=P.mesh(new T.PlaneGeometry(3.8,.7,60,8),P.mat(0x5ec2ff,.05,0,{transparent:true,opacity:.6,clearcoat:1}));sf.rotation.x=-Math.PI/2;sf.position.y=top;A.add(sf);const sp=sf.geometry.attributes.position;
 const ev=Q.mountain(.46,1.39,2.1,90);ev.position.set(.35,0,.45);A.add(ev);
 return t=>{A.rotation.y=.18*Math.sin(t*.5);for(let i=0;i<sp.count;i++)sp.setZ(i,.015*Math.sin(sp.getX(i)*5+t*3)+.01*Math.sin(sp.getY(i)*9+t*2));sp.needsUpdate=true;
  const k=P.ease(t,.7,1.6);ev.position.y=sea(.35)-.02+(1-k)*2.2;ev.rotation.y=t*.3}}
