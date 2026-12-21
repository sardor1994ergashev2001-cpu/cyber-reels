// 2-qadam: buzib qo'yilgan port ichida yashirin qurilma
import {station} from '/e/models/usb-lib.js';
export default({T,G,P})=>{const st=station(T,P,1);st.position.set(-.2,.12,0);st.rotation.set(.05,.5,0);G.add(st);
 const c=P.chip('?',6);c.scale.setScalar(.5);c.position.set(-.05,-.1,0);st.add(c);
 const gm=new T.MeshBasicMaterial({color:0xff3b3b,transparent:true,opacity:.3,depthWrite:false,toneMapped:false});const gl=P.mesh(new T.SphereGeometry(.42,28,18),gm);gl.position.copy(c.position);st.add(gl);
 const wm=P.mat(0xff4d4d,.5);for(let i=0;i<3;i++){const cu=new T.CatmullRomCurve3([new T.Vector3(-.05,-.1,0),new T.Vector3(-.15,.0+i*.05,.12),new T.Vector3(-.25,.22-i*.27,.2)]);st.add(P.mesh(new T.TubeGeometry(cu,20,.014,8),wm))}
 const tag=P.pill('Yashirin chip',1.1,.28,'#ff6b6b');tag.position.set(1.15,.75,.5);G.add(tag);
 const l=P.pill('Port yoki sim ichiga qurilma yashirilishi mumkin',3.3,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6;gm.opacity=.2+.2*Math.sin(t*6);gl.scale.setScalar(1+.12*Math.sin(t*6));st.rotation.y=.5+.25*Math.sin(t*Math.PI/3);tag.scale.setScalar(Math.max(.001,P.ease(u,1.0,.4)))}}
