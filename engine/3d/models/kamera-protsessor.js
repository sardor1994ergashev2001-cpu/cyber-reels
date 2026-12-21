// 3-qadam: protsessor signalni rasmga aylantiradi — ekranda surat paydo bo'ladi
import {photo} from '/e/models/kamera-lib.js';
export default({T,G,P})=>{const c=P.chip('ISP',7);c.position.set(-1.15,.25,0);c.rotation.set(.2,.45,0);c.scale.setScalar(.95);G.add(c);
 const ph=P.phone(photo(0));ph.scale.setScalar(.88);ph.position.set(.95,.15,0);ph.rotation.y=-.3;G.add(ph);
 const cols=[0xff3b3b,0x2bd46a,0x3d7bff,0xffd23d];const pk=[...Array(18)].map((_,i)=>{const o=P.box(.09,.09,.09,.02,new T.MeshStandardMaterial({color:cols[i%4],emissive:cols[i%4],emissiveIntensity:.6}));G.add(o);return o});
 const gl=P.mesh(new T.SphereGeometry(.5,32,20),new T.MeshBasicMaterial({color:0x6fe3ff,transparent:true,opacity:.15,depthWrite:false,toneMapped:false}));gl.position.copy(c.position);G.add(gl);
 const l=P.pill('Protsessor piksellardan suratni yig\'adi',2.9,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);let lr=-1;
 return t=>{const u=t%6;pk.forEach((o,i)=>{const k=((u*.55+i/18)%1);o.position.set(-.7+1.3*k,.25+.35*Math.sin(k*Math.PI)*(i%3-1)+.05*Math.sin(t*3+i),.3*Math.sin(k*Math.PI));o.rotation.set(t*2+i,t*3,0);o.visible=u<4.6});
  const r=Math.min(1,Math.max(0,(u-.6)/3.6)),q=Math.round(r*20);if(q!=lr){lr=q;ph.screen.redraw(photo(q/20))}
  gl.scale.setScalar(1+.15*Math.sin(t*6));c.rotation.y=.45+.1*Math.sin(t*2)}}
