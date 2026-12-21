// Muzlaganda suv ~9% kengayadi: chap — suv kubi, o'ng — undan kattaroq muz kubi; stakanda muz suzadi
import * as I from '/e/ice.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.15;
 const cup=I.glassCup(.62,1.3);cup.position.set(0,-.95,0);A.add(cup);
 const wM=P.mat(0x2f9bff,.05,0,{transparent:true,opacity:.55,clearcoat:1,emissive:0x1b6fd6,emissiveIntensity:.35,depthWrite:false});
 const wat=new T.Mesh(new T.CylinderGeometry(.56,.55,.9,64),wM);wat.position.set(0,-.95+.06+.45,0);A.add(wat);const top=-.95+.06+.9;
 const cube=I.iceCube(.5,.86);A.add(cube);
 const pl=P.pill('+9% hajm',.95,.28,'#7CF5BE');pl.position.set(1.25,.75,.1);A.add(pl);
 const wc=P.box(.42,.42,.42,.05,P.mat(0x2f9bff,.05,0,{transparent:true,opacity:.7,clearcoat:1,emissive:0x1b6fd6,emissiveIntensity:.4}),-1.35,-.55,0);A.add(wc);
 const ic=I.iceCube(.458);ic.position.set(1.35,-.55,0);A.add(ic);
 const arr=new T.Mesh(new T.ConeGeometry(.08,.2,20),P.mat(0xffffff,.3));arr.rotation.z=-Math.PI/2;arr.position.set(-.95,-.55,0);
 return t=>{A.rotation.y=.25*Math.sin(t*.5);const d=P.ease(t,.3,1.1);const bob=.03*Math.sin(t*2.2);
  // muz kubining ~9/10 qismi suv ostida
  cube.position.set(.02,top-.18+1.4*(1-d)+bob,0);cube.rotation.set(.1*Math.sin(t),.4+t*.3,.08);
  const g=P.ease(t,1.6,1.0);ic.scale.setScalar(Math.max(.001,g));wc.scale.setScalar(Math.max(.001,P.ease(t,1.2,.6)));pl.scale.setScalar(Math.max(.001,P.ease(t,2.4,.4)));pl.rotation.y=-A.rotation.y}}
