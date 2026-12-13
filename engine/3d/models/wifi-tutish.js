// Parolsiz tarmoq: telefondan routerga paketlar uchadi, firibgar noutbuki ularni nusxalaydi
export default({T,G,P})=>{const dr=(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2a44');g.addColorStop(1,'#0e1424');x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();
  x.fillStyle='#fff';x.font='800 50px Arial';x.textAlign='center';x.fillText('Bank ilovasi',w/2,h*.16);x.fillStyle='rgba(255,255,255,.15)';for(const y of[.32,.47]){x.beginPath();x.roundRect(40,h*y,w-80,100,24);x.fill()}x.fillStyle='#fff';x.font='700 40px Arial';x.fillText('8600 •••• 1234',w/2,h*.32+62);x.fillText('Parol: ••••••',w/2,h*.47+62);
  x.fillStyle='#2f7fe0';x.beginPath();x.roundRect(60,h*.66,w-120,100,50);x.fill();x.fillStyle='#fff';x.font='900 46px Arial';x.fillText('KIRISH',w/2,h*.66+65)};
 const p=P.phone(dr);p.position.set(-1.35,.1,0);p.scale.setScalar(.72);p.rotation.y=.35;G.add(p);
 const r=P.router();r.position.set(1.35,.15,-.2);r.scale.setScalar(.7);r.rotation.set(.3,-.5,0);G.add(r);
 const hk=P.laptop((x,w,h)=>{x.fillStyle='#050807';x.fillRect(0,0,w,h);x.fillStyle='#2bff6a';x.font='700 34px monospace';['> tinglash...','KARTA: 8600 1234','PAROL: qwerty7','SMS: 4821'].forEach((s,i)=>x.fillText(s,24,60+i*62))});
 hk.position.set(0,-.92,.1);hk.scale.setScalar(.55);hk.rotation.set(.35,0,0);G.add(hk);
 const pk=['PAROL','KARTA','SMS'].map((s,i)=>{const o=P.packet(s);o.scale.setScalar(.8);o.u=i/3;G.add(o);return o});
 const gm=new T.MeshBasicMaterial({color:0xff3b30,transparent:true,opacity:.55,toneMapped:false});const beam=P.mesh(new T.CylinderGeometry(.02,.06,1,12),gm);G.add(beam);
 const thf=P.pill('FIRIBGAR',.9,.26,'#ff5a4f');thf.position.set(1.05,-.72,.5);G.add(thf);
 return t=>{let best=null;pk.forEach(o=>{const k=(o.u+t*.22)%1;o.position.set(-1.0+2.1*k,.5+.3*Math.sin(k*Math.PI),.3);o.rotation.y=.2*Math.sin(t*2+o.u*6);if(Math.abs(k-.5)<.2)best=o});
  beam.visible=!!best;if(best){const a=new T.Vector3(0,-.6,.2),b=best.position.clone(),d=b.clone().sub(a);beam.position.copy(a.clone().add(b).multiplyScalar(.5));beam.scale.set(1,d.length(),1);beam.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());gm.opacity=.4+.3*Math.sin(t*20)}
  r.leds.forEach((l,i)=>l.visible=Math.sin(t*9+i*2)>-.3)}}
