// Hook: besh sayyora — Yupiter, Saturn, Mars, Neptun, Uran — sekin aylanadi
import * as S from '/e/space.js';
import * as K from '/e/planets.js';
export default({T,G,P})=>{const st=S.stars(G,60);
 const j=K.jupiter(.62);j.position.set(-.95,.32,0);const s=S.saturn(.42);s.position.set(.95,.42,-.1);const m=K.mars(.2);m.position.set(-.15,-.45,.3);const n=K.neptune(.28);n.position.set(-1.55,-.55,.2);const u=K.uranus(.27);u.position.set(1.45,-.5,.2);u.rotation.z=1.7;
 const L=[j,s,m,n,u];G.position.y=-.08;L.forEach(o=>G.add(o));
 return t=>{st(t);L.forEach((o,i)=>{const k=P.ease(t,.15+i*.18,.7);o.scale.setScalar(Math.max(.001,k));});j.ball.rotation.y=t*.45;m.ball.rotation.y=t*.5;n.ball.rotation.y=t*.6;u.ball.rotation.y=t*.5;s.rotation.y=.2*Math.sin(t*.6);G.rotation.y=.08*Math.sin(t*.5);G.position.y=-.08+.03*Math.sin(t*1.3)}}
