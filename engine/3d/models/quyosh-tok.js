// Paneldan simga elektronlar oqadi: doimiy tok (DC), kuchlanish ko'tariladi
export default({T,G,P})=>{const p=P.solarPanel(5,4);p.position.set(-.85,.2,-.2);p.rotation.set(-.35,.35,0);p.scale.setScalar(.72);G.add(p);
 const mt=P.box(.95,1.15,.3,.08,P.mat(0xf6c431,.4,.1,{clearcoat:.4}),1.15,.05,0);G.add(mt);
 const sc=P.label(.75,.42,()=>{},1);sc.position.set(1.15,.25,.16);G.add(sc);
 const dl=P.label(.7,.22,P.text('DC  =','#1b1f27',.8));dl.position.set(1.15,-.18,.16);G.add(dl);
 for(const x of[.98,1.32]){G.add(P.cyl(.06,.08,x<1.1?P.mat(0xd32f2f,.4):P.dark(),x,-.4,.16))}
 const c1=P.cable([[-.45,-.3,.0],[-.1,-.75,.3],[.5,-.85,.35],[.98,-.45,.2]],0xc62828,0x5ee7ff,9);G.add(c1);
 let lv=-1;return t=>{const u=t%6,k=P.ease(u,.3,2.2);const v=Math.round(36*k);if(v!=lv){sc.redraw((x,w,h)=>{x.fillStyle='#0d1a12';x.beginPath();x.roundRect(0,0,w,h,24);x.fill();x.fillStyle='#45ff8a';x.font='900 '+h*.62+'px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText(v+' V',w/2,h/2+4)});lv=v}
  c1.flow(t,1);p.glow(.6+.4*Math.sin(t*2));G.rotation.y=.06*Math.sin(t*.7)}}
