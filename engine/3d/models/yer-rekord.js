// Hook: aylanayotgan Yer (NASA Blue Marble) va yulduzlar
import * as S from '/e/space.js';
export default async({T,G,P})=>{const st=S.stars(G,60),et=await S.loadEarth();const e=S.earth(.95,et);e.position.y=.05;G.add(e);
 return t=>{st(t);e.tick(t);const k=P.ease(t,0,.8);e.scale.setScalar(.6+.4*k);e.position.y=.05+.04*Math.sin(t*1.2)}}
