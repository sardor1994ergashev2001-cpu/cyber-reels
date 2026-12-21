// Antarktida muz qalqoni kesimi: qalinligi 4,9 km gacha, o'lchov chizg'ichi va pingvinlar
import * as Q from '/e/geo.js';import * as I from '/e/ice.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.rotation.x=.12;A.position.y=-.05;
 const rock=x=>-.82+.08*Math.sin(x*3.1)+.05*Math.sin(x*7.3);const ice=x=>-.8+1.55*Math.sqrt(Math.max(0,1-Math.pow(x/1.95,2)))*(1-.08*Math.pow(x/1.95,4));
 const bed=Q.slab(-1.95,1.95,rock,-1.05,.9,(y,x,z,tp)=>Q.ramp([[60,44,38],[96,74,60]],(y+1.05)/.3));A.add(bed);
 const sh=Q.slab(-1.95,1.95,x=>Math.max(rock(x)+.01,ice(x)-.045),-.9,.9,()=>[255,255,255]);sh.material=P.mat(0x6fb8ec,.2,0,{clearcoat:.8,emissive:0x2d78c4,emissiveIntensity:.35});A.add(sh);
 const cs=new T.Shape();const N=160;for(let i=0;i<=N;i++){const x=-1.95+3.9*i/N;const y=Math.max(rock(x)+.012,ice(x));i?cs.lineTo(x,y):cs.moveTo(x,y)}for(let i=N;i>=0;i--){const x=-1.95+3.9*i/N;cs.lineTo(x,Math.max(rock(x)+.01,ice(x)-.05))}
 const cg=new T.ExtrudeGeometry(cs,{depth:.92,bevelEnabled:false});cg.translate(0,0,-.46);const cap=new T.Mesh(cg,P.mat(0xf7fbff,.55,0,{emissive:0xcfe6ff,emissiveIntensity:.25}));A.add(cap);
 const R=new T.Group();const bar=P.box(.05,1.0,.05,.01,P.mat(0xffd23d,.3,.4));bar.position.y=.5;R.add(bar);
 for(const y of[0,1]){const c=P.box(.22,.04,.05,.01,P.mat(0xffd23d,.3,.4));c.position.y=y;R.add(c)}R.position.set(.05,rock(.05),.5);A.add(R);
 const pl=P.pill('4,9 km',.9,.3,'#ffd23d');pl.position.set(.65,.35,.55);A.add(pl);
 const pg=[I.penguin(.26),I.penguin(.21)];pg[0].position.set(-1.25,ice(-1.25)-.03,.42);pg[1].position.set(-.95,ice(-.95)-.03,.47);A.add(...pg);
 const fl=Q.flakes(G,34,[-2.1,2.1,-.4,1.3,-.8,.5],.022);
 return t=>{fl(t);A.rotation.y=-.25+.3*Math.sin(t*.45);const h=ice(.05)-rock(.05);const k=P.ease(t,.6,1.6);R.children[0].scale.y=Math.max(.001,k*h);R.children[0].position.y=k*h/2;R.children[2].position.y=k*h;
  pl.scale.setScalar(Math.max(.001,P.ease(t,2.1,.4)));pl.rotation.y=-A.rotation.y;pg.forEach((p,i)=>{p.rotation.y=.4+.3*Math.sin(t*1.6+i);p.rotation.z=.08*Math.sin(t*4+i*2)})}}
