// Quyosh tizimi: Quyosh atrofida sayyoralar aylanadi
import * as S from '/e/space.js';
export default async({T,G})=>{const st=S.stars(G),A=new T.Group();A.rotation.set(.5,0,-.1);A.scale.setScalar(.95);G.add(A);const s=S.sun(.5);A.add(s);const et=await S.loadEarth();
 const L=[[.72,.075,S.planet(.075,[[90,80,74],[170,150,130],[210,195,175]]),1.5,.6],[.96,.11,S.venus(.11),1.1,2.6],[1.18,.15,S.earth(.15,et),.85,.4],[1.4,.1,S.planet(.1,[[120,40,18],[196,84,44],[235,150,100]]),.7,4],[1.68,.22,S.planet(.22,[[140,84,50],[214,160,110],[244,226,196]],1),.45,2.5],[1.95,.2,S.saturn(.2),.36,5.2]];
 for(const l of L){A.add(S.orbit(l[0],l[0]*.8),l[2])}
 return t=>{st(t);s.tick(t);for(const[r,,o,v,p]of L){const a=p+t*v;o.position.set(Math.cos(a)*r,0,Math.sin(a)*r*.8);if(o.tick)o.tick(t);else o.rotation.y=t}}}
