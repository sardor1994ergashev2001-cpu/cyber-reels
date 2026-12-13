// Vostok: termometr -89,2 °C gacha tushadi, muz bo'lagi va qor
import * as Q from '/e/geo.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);
 const glass=P.mat(0xeaf6ff,.05,0,{transparent:true,opacity:.3,clearcoat:1,depthWrite:false});
 const tube=P.mesh(new T.CapsuleGeometry(.11,1.8,12,32),glass,-.55,.12,0);const bulb=P.mesh(new T.SphereGeometry(.21,48,32),glass,-.55,-.86,0);
 const liqM=P.mat(0x1e7bff,.15,0,{emissive:0x0b4cc8,emissiveIntensity:.5,clearcoat:1});const lb=P.mesh(new T.SphereGeometry(.16,40,28),liqM,-.55,-.86,0);
 const lq=P.mesh(new T.CylinderGeometry(.05,.05,1,24),liqM,-.55,0,0);
 const sc=P.label(.5,1.9,(x,W,H)=>{x.fillStyle='#fff';x.font=`900 ${W*.13}px Arial`;x.textAlign='left';x.textBaseline='middle';for(let i=0;i<=10;i++){const y=H*.04+i*(H*.92/10);x.fillRect(0,y-3,i%2?W*.18:W*.32,6);if(i%2==0)x.fillText((40-i*13)+'',W*.38,y)}});sc.position.set(-.2,.12,0);
 const back=P.box(.62,2.35,.08,.04,P.mat(0x2b3a52,.4,.3),-.4,.08,-.16);A.add(back,tube,bulb,lb,lq,sc);
 const ice=P.box(.9,.75,.75,.1,P.mat(0xcdeeff,.1,0,{transparent:true,opacity:.88,clearcoat:1,emissive:0x6fc4f5,emissiveIntensity:.35}),.95,-.55,0);ice.rotation.set(.2,.6,.05);A.add(ice);
 const ic2=P.box(.5,.42,.42,.08,ice.material,1.25,-.02,-.2);ic2.rotation.set(-.3,.2,.4);A.add(ic2);
 const fl=Q.flakes(G,46,[-2,2,-1.1,1.3,-.8,.6],.03);
 // y=1.9 shkala: top (40) y≈1.0, past (-90) y≈-.75
 return t=>{fl(t);A.rotation.y=.25*Math.sin(t*.5);const k=P.ease(t,.4,2.6);const temp=30-119.2*k;const yTop=-.75+(temp+90)/130*1.75+.0;const y0=-.8;lq.scale.y=Math.max(.01,yTop-y0);lq.position.y=(yTop+y0)/2;
  liqM.color.setHSL(k*.6+(1-k)*.0,.85,.5);liqM.emissive.setHSL(k*.6,.9,.25);ice.position.y=-.55+.03*Math.sin(t*1.3)}}
