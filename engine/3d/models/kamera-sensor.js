// 2-qadam: sensor — millionlab piksel nurni tokka aylantiradi
export default({T,G,P})=>{const R=new T.Group();R.rotation.set(-.5,.35,.0);R.position.set(0,.12,0);G.add(R);
 R.add(P.box(2.0,1.55,.08,.03,P.mat(0x1d5a36,.55,.1)));R.add(P.box(1.62,1.22,.06,.02,P.mat(0x111418,.3,.5),0,0,.05));
 for(let i=0;i<9;i++)for(const k of[-1,1])R.add(P.box(.08,.05,.03,.01,P.gold(),-.8+i*.2,k*.74,.05));
 const n=14,m=10,cs=[],cw=1.44/n;const cols=[0xff3b3b,0x2bd46a,0x3d7bff];
 for(let i=0;i<m;i++)for(let k=0;k<n;k++){const c=(i%2?(k%2?2:1):(k%2?1:0));const mm=new T.MeshStandardMaterial({color:cols[c],emissive:cols[c],emissiveIntensity:.1,roughness:.3});const o=P.box(cw*.86,cw*.86,.05,.012,mm,-.72+cw*(k+.5),-.52+cw*(i+.5)*1.04,.1);R.add(o);cs.push([o,mm,k,i])}
 const bm=new T.MeshBasicMaterial({color:0xfff3a0,transparent:true,opacity:.18,depthWrite:false,toneMapped:false});const beam=P.mesh(new T.ConeGeometry(.75,1.6,40,1,true),bm);beam.position.set(0,.0,1.0);beam.rotation.x=Math.PI/2;R.add(beam);
 const tag=P.pill('Har katakcha — 1 piksel',1.7,.26,'#9cfff0');tag.position.set(.9,.95,.5);G.add(tag);
 const l=P.pill('Sensor yorug\'likni elektr signalga aylantiradi',3.2,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6;for(const[o,mm,k,i]of cs){const d=Math.hypot(k-n/2+.5,i-m/2+.5),w=(u*3.2-d);mm.emissiveIntensity=w>0?Math.min(2.2,.2+w*.6)*(0.75+.25*Math.sin(t*4+k+i)):.08;o.position.z=.1+(w>0&&w<1.5?.03:0)}
  bm.opacity=.12+.06*Math.sin(t*5);R.rotation.y=.35+.1*Math.sin(t*Math.PI/3);tag.scale.setScalar(Math.max(.001,P.ease(u,1.2,.4)))}}
