// 1..6 domino toshlari sanab chiqadi va ag'dariladi
export default({T,G,P})=>{const at=[.25,.85,1.4,1.95,2.5,3.1],N=[...'123456'].map((c,i)=>{const p=new T.Group(),b=P.box(.5,.98,.16,.06,P.mat([0xffd34d,0xff9f43,0xff6b6b,0xf368e0,0x48dbfb,0x1dd1a1][i],.28,0,{clearcoat:.8}),0,.49,0);const s=P.label(.42,.8,P.text(c,'#10141c',.72),1);s.position.set(0,.49,.085);p.add(b,s);p.position.set((i-2.5)*.56,-.75,0);G.add(p);return p});
 const ball=P.mesh(new T.SphereGeometry(.28,48,32),P.steel());G.add(ball);G.rotation.x=.16;
 return t=>{N.forEach((p,i)=>{const e=P.ease(t,at[i],.35);p.visible=t>at[i];p.position.y=-.75+(1-e)*1.6;const f=P.ease(t,4.35+i*.13,.4);p.rotation.z=-f*(i==5?1.5:1.18);p.position.x=(i-2.5)*.56-.0+f*.1;p.position.z=i*.001});
 const r=P.ease(t,3.75,.65);ball.position.set(-3.1+r*1.28,-.2+.25*Math.sin(r*3.14),0);ball.rotation.z=-r*6;const sh=t>4.4&&t<5?.02*Math.sin(t*60):0;G.position.y=sh;G.rotation.y=.18*Math.sin(t*.9-.4)}}
