// Rozetkadan zaryad: kabel bo'ylab energiya oqadi, chiroqlar ketma-ket yonadi
export default({T,G,P})=>{const pb=P.powerbank();pb.position.set(.75,-.05,0);pb.rotation.set(.08,-.35,0);pb.scale.setScalar(.85);G.add(pb);
 const wall=P.grp(P.box(.75,.95,.12,.08,P.mat(0xf3f5f8,.35,0,{clearcoat:.5})),P.cyl(.25,.06,P.mat(0xe4e8ee,.3),0,0,.07));for(const x of[-.09,.09])wall.add(P.cyl(.035,.05,P.dark(),x,0,.1));wall.position.set(-1.5,.35,-.2);wall.rotation.y=.35;G.add(wall);
 const ch=P.box(.36,.4,.26,.06,P.mat(0xffffff,.3,0,{clearcoat:.6}),-1.42,.35,.05);ch.rotation.y=.35;G.add(ch);
 const cb=P.cable([[-1.35,.12,.1],[-1.15,-.55,.3],[-.45,-.75,.4],[.05,.2,.35],[.3,1.05,.25],[.68,1.0,.1],[.72,.8,.05]]);G.add(cb);
 const pc=P.label(.7,.28,()=>{},1);pc.position.set(-1.45,1.02,.3);G.add(pc);let lp=-1;
 return t=>{const u=t%6,k=Math.min(1,u/4.8);pb.level(k);const n=Math.round(k*100);if(n!=lp){pc.redraw(P.text(n+'%','#1fc768',.85));lp=n}
  cb.flow(t);pb.leds.forEach((l,i)=>{if(k<(i+1)/4&&k>i/4)l.material.color.setHex(Math.sin(t*10)>0?0x3dff8a:0x1d3a2a)});G.rotation.y=.06*Math.sin(t*.8)}}
