// Qanot soniyasiga 230 marta: katta ari, tez qoqayotgan qanotlar + sanagich
import * as B from '/e/bees.js';
export default({T,G,P})=>{const b=B.bee();b.scale.setScalar(2.3);b.position.set(.05,-.05,0);b.rotation.set(.55,-.25,0);G.add(b);
 const c=P.label(1.5,.42,()=>{},1);c.position.set(0,.98,.6);G.add(c);
 const R=[...Array(3)].map((_,i)=>{const r=new T.Mesh(new T.TorusGeometry(.5+i*.18,.012,8,64,Math.PI*.7),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.6,toneMapped:false}));r.rotation.z=Math.PI*.15;r.position.set(-.1,.45,.2);G.add(r);return r});
 return t=>{b.anim(t);b.position.y=-.05+.05*Math.sin(t*2.2);b.rotation.y=-.25+.15*Math.sin(t*.5);
  const n=Math.round(230*P.ease(t,.4,3.2));c.redraw((x,w,h)=>{x.fillStyle='rgba(10,14,20,.88)';x.beginPath();x.roundRect(4,4,w-8,h-8,h/2-4);x.fill();x.fillStyle='#ffd23d';x.font='900 '+h*.55+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(n+' / soniya',w/2,h/2+3)});
  R.forEach((r,i)=>{const q=(t*1.6+i/3)%1;r.scale.setScalar(.8+q*.8);r.material.opacity=.55*(1-q)})}}
