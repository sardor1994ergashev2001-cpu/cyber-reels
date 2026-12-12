// Hook: asal, banan, pomidor, qulupnay va yeryong'oq — oshxona stoli ustida
export default({T,G,P})=>{
 const j=P.honeyJar();j.scale.setScalar(.78);j.position.set(0,-.1,0);
 const b=P.banana();b.scale.setScalar(.75);b.position.set(-1.2,.3,.2);
 const tm=P.tomato(.75);tm.position.set(1.25,.15,.2);
 const sb=P.strawberry(.62);sb.position.set(.65,-.62,.7);
 const pn=P.peanutPod(.55);pn.position.set(-.75,-.72,.7);
 G.add(j,b,tm,sb,pn);
 return t=>{j.rotation.y=.4*Math.sin(t*.8);j.position.y=-.1+.04*Math.sin(t*1.4);
  b.rotation.set(.3,.5*Math.sin(t*.9),.25+.1*Math.sin(t*1.3));b.position.y=.3+.08*Math.sin(t*1.5+1);
  tm.rotation.set(.25,t*.8,.1);tm.position.y=.15+.08*Math.sin(t*1.4+2);
  sb.rotation.set(.3,t*1.1,-.2);sb.position.y=-.62+.06*Math.sin(t*1.7);
  pn.rotation.set(.4,t*.9,.3);pn.position.y=-.72+.06*Math.sin(t*1.6+1)}}
