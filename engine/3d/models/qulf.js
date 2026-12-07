export default({G,P})=>{const l=P.padlock();l.scale.setScalar(1.45);l.position.y=-.25;G.add(l);return t=>{G.rotation.y=.6*Math.sin(t*1.1-.5);G.rotation.x=.12;l.position.y=-.25+.03*Math.sin(t*2)}}
