// Metuselah: 4 800 yoshdan oshgan qarag'ay — toshloq tog' yonbag'rida, yonida Misr piramidasi (undan ham qadimiy)
import * as D from '/e/trees.js';import {pyramid,sand} from '/e/landmarks.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.9;A.rotation.x=.12;
 A.add(D.ground(1.35,0x9b8a6a,.12));const s=D.rnd(11);
 for(let i=0;i<14;i++){const r=P.mesh(new T.DodecahedronGeometry(.06+.08*s(),0),P.mat([0x8d8577,0x7a7266,0xa39a8a][i%3],.9,0,{flatShading:true}));const a=s()*6.28,d=.35+.9*s();r.position.set(Math.cos(a)*d,.02,Math.sin(a)*d*.8);r.rotation.set(s()*3,s()*3,0);A.add(r)}
 const tr=D.bristlecone();tr.scale.setScalar(1.25);tr.position.x=-.35;A.add(tr);
 const py=pyramid(.32,.42,14);py.position.set(.75,0,.1);py.build(1);A.add(py);
 return t=>{A.rotation.y=-.25+.3*Math.sin(t*.5);const k=P.ease(t,.1,1.6);tr.scale.set(1.25,1.25*Math.max(.001,k),1.25);py.build(P.ease(t,1.5,1.6));py.scale.setScalar(Math.max(.001,P.ease(t,1.4,.3)))}}
