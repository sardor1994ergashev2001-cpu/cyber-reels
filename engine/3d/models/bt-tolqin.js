// 2-qadam: 2.4 GHz radio to'lqin; signal kanaldan kanalga sakrab o'tadi
import {earbud} from '/e/models/bt-lib.js';
export default({T,G,P})=>{const ph=P.phone((x,w,h)=>{x.fillStyle='#0b1020';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#5ee7ff';x.font='900 120px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('2.4',w/2,h*.42);x.fillStyle='#fff';x.font='800 70px Arial';x.fillText('GHz',w/2,h*.55)});
 ph.scale.setScalar(.7);ph.position.set(-1.55,.15,0);ph.rotation.y=.35;G.add(ph);
 const e=earbud(T,P);e.scale.setScalar(.6);e.position.set(1.6,.3,0);G.add(e);
 const N=5,ys=[...Array(N)].map((_,i)=>.75-i*.27);const lm=[];ys.forEach(y=>{const m=new T.MeshBasicMaterial({color:0x5ee7ff,transparent:true,opacity:.25,toneMapped:false});const o=P.mesh(new T.BoxGeometry(2.3,.025,.025),m,0,y,0);G.add(o);lm.push(m)});
 const pm=new T.MeshBasicMaterial({color:0xffd23d,toneMapped:false});const pk=P.mesh(new T.SphereGeometry(.09,24,16),pm);G.add(pk);
 const tr=[...Array(10)].map((_,i)=>{const m=new T.MeshBasicMaterial({color:0xffd23d,transparent:true,opacity:.5*(1-i/10),toneMapped:false});const o=P.mesh(new T.SphereGeometry(.07*(1-i/14),16,12),m);G.add(o);return o});
 const seq=[2,0,3,1,4,2,0,4,1,3];const pos=tt=>{const f=(tt*.4)%1,seg=f*seq.length,i=Math.floor(seg),r=seg-i;const y0=ys[seq[i]],y1=ys[seq[(i+1)%seq.length]];const yy=r<.7?y0:y0+(y1-y0)*P.ease(r,.7,.3);return[-1.15+2.3*f,yy,seq[i]]};
 const pl=P.pill('Kanaldan kanalga sakraydi',2.2,.28,'#ffd23d');pl.position.set(0,-.95,.6);G.add(pl);
 const p2=P.pill('~10 metr',1.0,.26,'#5ee7ff');p2.position.set(0,1.05,.3);G.add(p2);
 return t=>{const u=t%6;const[x,y,c]=pos(t);pk.position.set(x,y,.1);lm.forEach((m,i)=>m.opacity=i==c?.9:.22);tr.forEach((o,i)=>{const[a,b]=pos(t-i*.025);o.position.set(a,b,.1);o.visible=a<x+.01});
  e.rotation.set(.1,-.5+.2*Math.sin(t),.15);e.led.visible=Math.sin(t*6)>0;pl.scale.setScalar(Math.max(.001,P.ease(u,.6,.4)));p2.scale.setScalar(Math.max(.001,P.ease(u,.3,.4)))}}
