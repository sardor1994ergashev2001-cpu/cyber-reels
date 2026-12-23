// 1-qadam: motor shkivni aylantiradi, ariqchalardagi po'lat troslar ishqalanish bilan tortiladi
import {sheave,motor,rope} from '/e/models/lift-lib.js';
export default({T,G,P})=>{const R=.55;const sh=sheave(T,P,R);sh.position.set(.35,.35,0);G.add(sh);
 const m=motor(T,P);m.rotation.y=Math.PI/2;m.position.set(-.85,.22,-.1);G.add(m);
 const ax=P.mesh(new T.CylinderGeometry(.07,.07,1.0,24),P.steel());ax.rotation.z=Math.PI/2;ax.position.set(-.2,.35,-.05);G.add(ax);
 const gb=P.box(.42,.55,.5,.06,P.mat(0x3b4350,.35,.6),-.32,.3,-.05);G.add(gb);
 const rs=[-.05,0,.05].flatMap(z=>[rope(T,P,G,.02),rope(T,P,G,.02)].map((r,i)=>(r.z=z,r.s=i,r)));
 const ar=[0,1].map(i=>{const a=P.mesh(new T.ConeGeometry(.12,.25,24),new T.MeshBasicMaterial({color:i?0xff5a3c:0x2fb35a,toneMapped:false}));G.add(a);return a});
 const pl=P.pill('Motor shkivni aylantiradi',2.2,.3,'#ffd23d');pl.position.set(0,-1.05,.6);G.add(pl);
 const tg=P.pill('Elektr motor',1.1,.24,'#7fd1ff');tg.position.set(-.85,.75,.4);G.add(tg);
 G.rotation.y=-.3;G.rotation.x=.12;
 return t=>{const u=t%6,a=-t*1.6;sh.spin(a);
  rs.forEach(r=>{const x=.35+(r.s?R:-R);r.set(new T.Vector3(x,-.95,r.z),new T.Vector3(x,.35,r.z))});
  const k=(t*.6)%1;ar[0].position.set(.35-R-.25,-.2-.5*k,.2);ar[0].rotation.z=Math.PI;ar[1].position.set(.35+R+.25,-.7+.5*k,.2);ar[1].rotation.z=0;
  m.position.x=-.85+.006*Math.sin(t*60);
  pl.scale.setScalar(Math.max(.001,P.ease(u,.3,.4)));tg.scale.setScalar(Math.max(.001,P.ease(u,1.0,.4)))}}
