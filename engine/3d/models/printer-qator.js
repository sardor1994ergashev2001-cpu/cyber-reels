// 3-qadam: varaq qadam-baqadam suriladi, rasm qator-qator paydo bo'ladi
import {picDraw} from '/e/models/printer-lib.js';
export default({T,G,P})=>{const R=new T.Group();R.rotation.set(.0,-.15,0);G.add(R);
 const sh=P.label(1.3,1.65,picDraw(0));sh.position.set(0,.1,0);R.add(sh);
 const bar=P.box(1.9,.1,.2,.04,P.mat(0x2c313a,.4,.2),0,0,.12);R.add(bar);const h=P.printHead();h.scale.setScalar(.45);R.add(h);
 const ln=P.mesh(new T.PlaneGeometry(1.5,.02),new T.MeshBasicMaterial({color:0x5ee7ff,toneMapped:false,transparent:true,opacity:.8}),0,0,.02);R.add(ln);
 const l=P.pill('Qator-qator rasm chiqadi',2.0,.28,'#ffd23d');l.position.set(0,-1.12,.6);G.add(l);
 const tag=P.label(.6,.3,(x,w,hh)=>{x.fillStyle='#ffd23d';x.beginPath();x.roundRect(4,4,w-8,hh-8,20);x.fill();x.fillStyle='#111';x.font='900 '+hh*.45+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('1 qator',w/2,hh/2+2)},1);let lr=-1;
 return t=>{const u=t%6,rev=Math.min(1,Math.floor(P.ease(u,.2,5)*24)/24);if(rev!==lr){lr=rev;sh.redraw(picDraw(rev))}
  const y=.1+.825-1.65*rev;bar.position.y=y;ln.position.y=y;h.position.set(.6*Math.sin(t*9),y+.06,.22);R.rotation.y=-.15+.08*Math.sin(t)}}
