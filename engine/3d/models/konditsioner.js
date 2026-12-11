// Devordagi konditsioner: jalyuzi tebranadi, sovuq havo oqimi, pult 18°
export default({T,G,P})=>{const wh=P.mat(0xf4f6f9,.32,0,{clearcoat:.6}),U=new T.Group();
 U.add(P.box(2.7,.78,.62,.2,wh));U.add(P.box(2.5,.06,.05,.02,P.mat(0xd9dee6,.4),0,.18,.31));
 const fl=P.grp(P.box(2.2,.07,.22,.03,P.mat(0xe7ebf0,.3)));fl.position.set(0,-.36,.24);U.add(fl);
 const d=P.label(.42,.18,P.text('18°','#7fe3ff',.8),1);d.position.set(.95,.05,.315);U.add(d);
 const led=P.mesh(new T.SphereGeometry(.025,12,10),new T.MeshBasicMaterial({color:0x39ff88}),.68,.05,.315);U.add(led);
 U.position.set(-.1,.62,0);G.add(U);
 const pm=new T.MeshBasicMaterial({color:0x8fe6ff,transparent:true,opacity:.85,toneMapped:false});
 const ps=[...Array(60)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.035,10,8),pm);o.u=Math.random();o.x0=-1.0+Math.random()*2.0;G.add(o);return o});
 const r=P.grp(P.box(.36,.9,.1,.08,P.mat(0xf8f9fb,.35)));const rs=P.label(.26,.22,P.text('18°','#0a6bb5',.7),1);rs.position.set(0,.24,.055);r.add(rs);
 for(let i=0;i<4;i++)r.add(P.cyl(.04,.03,P.mat(0x9aa7b8,.4),(i%2-.5)*.14,-.05-Math.floor(i/2)*.16,.05));
 r.position.set(1.45,-.55,.6);G.add(r);
 return t=>{const u=t%6;fl.rotation.x=.5+.25*Math.sin(t*1.6);ps.forEach(o=>{const k=(o.u+t*.35)%1;o.position.set(o.x0*(1+k*.35),.2-k*1.3,.35+k*.5);o.scale.setScalar(1-k*.6)});
  led.material.color.setHex(Math.sin(t*5)>0?0x39ff88:0x1a8040);r.rotation.set(.2,-.35+.15*Math.sin(t*1.2),.15);U.rotation.y=-.12+.08*Math.sin(t*.8);G.rotation.x=.05}}
