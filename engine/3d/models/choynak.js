// Hook: shisha elektr choynak qaynayapti — pufakchalar, jo'mrakdan bug'
export default({T,G,P})=>{const k=P.kettle();k.position.set(-.05,.0,0);k.scale.setScalar(1.22);G.add(k);k.heat(.8);
 const bb=P.bubbles(k,34,.42,-.5,.16),sm=P.steam(k,k.spout,16);
 return t=>{bb(t,1);sm(t,1);k.rotation.y=-.35+.25*Math.sin(t*Math.PI/3);k.water.scale.y=1+.01*Math.sin(t*9)}}
