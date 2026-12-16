// Dunyodagi eng uzun ko'prik: suv ustidagi viaduk uzoqlarga cho'ziladi, poyezd yuradi
import * as L from '/e/landmarks.js';
export default({T,G,P})=>{const B=new T.Group();G.add(B);B.position.set(.3,.05,.6);B.rotation.set(.2,-.38,0);
 const v=L.viaduct(16,46);B.add(v);const w=L.waterPlane(30,14);w.position.y=-.72;B.add(w);
 const fog=new T.Fog(0xcfe6f5,5,14);
 return t=>{v.train.position.x=-2.6+t*.75}}
