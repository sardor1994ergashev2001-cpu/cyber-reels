// Kir mashina: baraban aylanadi, ichida kiyimlar ag'anaydi, ekran vaqtni sanaydi
export default({T,G,P})=>{const w=P.washer();G.add(w);const cs=[0xe8443a,0x2f7fe0,0xf2c230,0x3cbf6a,0xff8fb1].map((c,i)=>{const o=P.cloth(c);w.drum.add(o);o.k=i;return o});
 return t=>{const u=t%6;w.drum.spin.rotation.z=-t*2.2;cs.forEach((o,i)=>{const a=-t*2.2+i*1.25,rr=.3+.08*Math.sin(t*3+i);const fall=Math.sin(a)>0.3?.6:1;o.position.set(Math.cos(a)*rr*.9,-.2+Math.sin(a)*rr*fall*.8,(-.25+.12*i));o.rotation.set(t*1.3+i,t*.9+i*2,i)});
  w.water(.32+.03*Math.sin(t*4));w.screen.redraw(P.text(`40°  1:${String(20-Math.floor(u)).padStart(2,'0')}`,'#7dffb0',.6));
  w.rotation.set(.1,-.42+.18*Math.sin(t*.6),0);w.scale.setScalar(1.05);w.position.set(0,-.02,0)}}
