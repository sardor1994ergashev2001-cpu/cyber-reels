// Ochiq Wi-Fi: router, ustida Wi-Fi belgisi, yonida ochiq qulf
export default({T,G,P})=>{const r=P.router();G.add(r);const w=P.wifiSign();G.add(w);const q=P.padlock(P.mat(0xe8443a,.3,.4,{clearcoat:1}));G.add(q);
 const nm=P.pill('FREE_WiFi',1.1,.3,'#7fe3ff');nm.position.set(-.3,-.98,.6);G.add(nm);
 return t=>{const u=t%6;w.pulse(t);w.position.set(-.35,.5,0);w.scale.setScalar(1.0);r.position.set(-.35,-.45,0);r.rotation.set(.35,-.35+.12*Math.sin(t*.8),0);r.leds.forEach((l,i)=>l.visible=Math.sin(t*9+i*2)>-.3);
  q.open(.6+.4*Math.abs(Math.sin(t*1.2)));q.position.set(1.15,.05+.06*Math.sin(t*1.5),.4);q.rotation.set(0,-.4+.25*Math.sin(t*.9),.08);q.scale.setScalar(.85)}}
