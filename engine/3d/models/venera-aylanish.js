// Venera Quyoshni bir marta aylanib chiqadi (225 kun), o'z o'qi atrofida esa hali bir marta ham aylanmagan (243 kun, teskari)
import * as S from '/e/space.js';
export default({T,G,P})=>{const st=S.stars(G,50),A=new T.Group();A.rotation.x=.62;A.position.y=-.02;G.add(A);const s=S.sun(.46);A.add(s,S.orbit(1.4,1.02));const v=S.venus(.36);A.add(v);v.ball.rotation.order='YXZ';
 const pin=new T.Group();const m=new T.MeshPhysicalMaterial({color:0xff1030,emissive:0xc00020,emissiveIntensity:.5,roughness:.3});const c=P.mesh(new T.ConeGeometry(.1,.24,24),m,.58,0,0);c.rotation.z=-Math.PI/2;const b=P.mesh(new T.CylinderGeometry(.025,.025,.14,16),m,.42,0,0);b.rotation.z=Math.PI/2;pin.add(c,b);v.add(pin);
 const l=P.label(1.5,.48,()=>{},1);l.position.set(0,.98,.2);G.add(l);
 return t=>{st(t);s.tick(t);const d=243*Math.max(0,Math.min(1,(t-.3)/5));const a=d/225*6.28319+2.4;v.position.set(Math.cos(a)*1.4,0,-Math.sin(a)*1.02);const r=-d/243*6.28319+.6;pin.rotation.y=r;v.ball.rotation.y=r;l.redraw((x,w,h)=>{x.fillStyle='#fff';x.font=`900 ${h*.7}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(Math.round(d)+' kun',w/2,h/2)})}}
