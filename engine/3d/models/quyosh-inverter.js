// Inverter doimiy tokni uydagi 220 V o'zgaruvchan tokka aylantiradi, uyda chiroq yonadi
export default({T,G,P})=>{const iv=P.box(.95,1.25,.35,.08,P.mat(0xeef1f5,.3,.1,{clearcoat:.6}),-.35,.15,0);G.add(iv);
 for(let i=0;i<5;i++)G.add(P.box(.6,.035,.02,.01,P.mat(0xb7bec8,.5),-.35,-.25-i*.07,.18));
 const sc=P.label(.72,.5,()=>{},1);sc.position.set(-.35,.33,.18);G.add(sc);
 const h=P.house();h.position.set(1.3,-.05,-.1);h.rotation.y=-.35;h.scale.setScalar(.95);G.add(h);
 const cin=P.cable([[-1.95,.75,0],[-1.55,.2,.2],[-1.2,-.35,.25],[-.8,-.3,.15]],0xc62828,0x5ee7ff,7);G.add(cin);
 const cout=P.cable([[.1,-.3,.15],[.45,-.6,.3],[.8,-.45,.3],[1.0,-.2,.25]],0x22262e,0xffd23d,6);G.add(cout);
 const a=P.pill('DC',.45,.22,'#5ee7ff');a.position.set(-1.45,.55,.4);const b=P.pill('AC 220V',.9,.22,'#ffd23d');b.position.set(.55,-.85,.5);G.add(a,b);
 return t=>{const u=t%6,on=P.ease(u,1.2,.8);sc.redraw((x,w,h)=>{x.fillStyle='#0b1622';x.beginPath();x.roundRect(0,0,w,h,24);x.fill();x.strokeStyle='#ffd23d';x.lineWidth=7;x.beginPath();
   for(let i=0;i<=80;i++){const X=12+i*(w-24)/80,Y=h*.42-on*h*.26*Math.sin(i/80*Math.PI*4+t*6);i?x.lineTo(X,Y):x.moveTo(X,Y)}x.stroke();x.fillStyle='#fff';x.font='900 '+h*.24+'px Arial';x.textAlign='center';x.fillText(on>.5?'220 V':'...',w/2,h*.9)});
  cin.flow(t,1);cout.flow(t,on>.3?1:0);h.light(on);G.rotation.y=.06*Math.sin(t*.7)}}
