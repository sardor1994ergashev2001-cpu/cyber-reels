// 3-qadam: nusxa karta + PIN — firibgar boshqa bankomatdan pulingizni yechib oladi
export default({T,G,P})=>{const c1=P.card(0x2456c7);c1.scale.setScalar(.6);c1.position.set(-1.25,.45,0);c1.rotation.y=.3;G.add(c1);
 const c2=new T.Group();const cb=P.card(0x8a929e);c2.add(cb);const nl=P.label(.9,.26,P.text('NUSXA','#ff3b3b',.8),1);nl.position.set(.15,.22,.04);c2.add(nl);c2.scale.setScalar(.6);G.add(c2);
 const R=new T.Group();R.position.set(.95,-.05,0);R.scale.setScalar(.62);R.rotation.y=-.35;G.add(R);const a=P.atm();R.add(a);
 const notes=[0,1,2,3].map(i=>{const n=P.banknote(.7,.33,'#cfe3c0',(x,w,h)=>{x.strokeStyle='#5d8a4a';x.lineWidth=8;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#3d6b2e';x.font='900 '+h*.42+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText("SO'M",w/2,h/2)});G.add(n);return n});
 const l=P.pill('Pulni boshqa joyda yechadi',2.2,.28,'#ff6b6b');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6,k=P.ease(u,.3,1.2),m=P.ease(u,1.7,1.1);c2.position.set(-1.25+.0*k+1.95*m,.45-.95*k-.0*m,.25*k);c2.rotation.set(0,.3-.3*m,0);c2.visible=m<.97;
  notes.forEach((n,i)=>{const f=Math.max(0,Math.min(1,(u-3.0-i*.4)/1.4));n.visible=f>0&&f<1;n.position.set(.95-1.9*f,-.5+.6*Math.sin(f*Math.PI)+.2*f,.5);n.rotation.set(.2,0,.35*Math.sin(f*6+i))});
  c1.rotation.y=.3+.2*Math.sin(t)}}
