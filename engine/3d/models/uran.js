// Uran yonboshlab aylanadi: o'qi 97,77° og'gan, halqalari tikka turadi
import * as S from '/e/space.js';
import * as K from '/e/planets.js';
export default({T,G,P})=>{const st=S.stars(G,55);const A=new T.Group();A.position.set(-.1,.12,0);G.add(A);const tilt=new T.Group();A.add(tilt);
 const u=K.uranus(.72);tilt.add(u);const rg=K.rings(.72,1.5,2.05,'210,235,245',.55);rg.rotation.x=Math.PI/2;tilt.add(rg);
 const ax=P.mesh(new T.CylinderGeometry(.012,.012,2.3,12),new T.MeshBasicMaterial({color:0xffe05c}));tilt.add(ax);const tip=P.mesh(new T.ConeGeometry(.05,.12,20),new T.MeshBasicMaterial({color:0xffe05c}),0,1.2,0);tilt.add(tip);
 const pin=P.mesh(new T.SphereGeometry(.06,20,16),P.mat(0xff3050,.3),0,0,.72);u.ball.add(pin);
 const l=P.label(1.1,.36,()=>{},1);l.position.set(1.25,.95,.4);G.add(l);
 return t=>{st(t);const k=P.ease(t,.3,1.8);tilt.rotation.z=-(97.77*Math.PI/180)*k;u.ball.rotation.y=t*1.1;A.rotation.y=.35+.15*Math.sin(t*.5);const d=(97.77*k).toFixed(2).replace('.',',');
  l.redraw((x,w,h)=>{x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.roundRect(4,4,w-8,h-8,h*.3);x.fill();x.fillStyle='#ffe05c';x.font=`900 ${h*.55}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(d+'°',w/2,h/2+2)})}}
