// Hook: bankomat karta teshigi ustida soxta nakladka (skimmer) — qizil ogohlantirish
export default({T,G,P})=>{const R=new T.Group();R.position.set(-.25,-.02,0);R.scale.setScalar(.82);R.rotation.y=-.35;G.add(R);const a=P.atm();R.add(a);
 const sk=P.skimmer(0x6a7482);sk.position.set(.42,-.12,.5);R.add(sk);
 const rm=new T.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.5,toneMapped:false,depthWrite:false});const rr=P.mesh(new T.TorusGeometry(.5,.03,10,64),rm);rr.scale.set(1,.55,1);rr.position.set(.42,-.12,.62);R.add(rr);
 const c=P.card(0x2456c7);c.scale.setScalar(.55);G.add(c);
 const w=P.label(.5,.5,(x,w,h)=>{x.fillStyle='#ff3b3b';x.beginPath();x.moveTo(w/2,h*.06);x.lineTo(w*.96,h*.92);x.lineTo(w*.04,h*.92);x.closePath();x.fill();x.fillStyle='#fff';x.font='900 '+h*.6+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('!',w/2,h*.6)},1);w.position.set(1.2,.6,.4);G.add(w);
 return t=>{const u=t%6,k=P.ease(u,.5,2.2);c.position.set(1.5-1.05*k,-.45+.33*k,1.0-.3*k);c.rotation.set(-1.25,0,-.35+.1*k);rm.opacity=.35+.35*Math.abs(Math.sin(t*4));w.scale.setScalar(1+.12*Math.sin(t*5));R.rotation.y=-.35+.1*Math.sin(t*.8)}}
