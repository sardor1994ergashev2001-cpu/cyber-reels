// Ko'mir tolali lampochka yonadi
export default({T,G,P})=>{const b=P.bulb();b.scale.setScalar(1.15);b.position.set(0,-.45,0);G.add(b);
 const sw=P.box(.5,.75,.14,.06,P.mat(0xf1ece0,.4),1.45,-.55,0),tg=P.box(.12,.26,.12,.04,P.mat(0x8a5a2b,.5),1.45,-.55,.1);G.add(sw,tg);
 const cu=new T.CatmullRomCurve3([[1.45,-.92,0],[1.2,-1.1,.1],[.6,-1.05,.1],[.1,-1.15,0]].map(p=>new T.Vector3(...p)));G.add(P.mesh(new T.TubeGeometry(cu,30,.025,8),P.mat(0x3a2a1c,.6)));
 return t=>{const k=P.ease(t,1.1,.5);b.on(k*(.9+.1*Math.sin(t*23)*Math.sin(t*7)));tg.rotation.x=k>.01?-.5:.5;b.rotation.y=.3*Math.sin(t*.8);b.position.y=-.45+.03*Math.sin(t*1.7)}}
