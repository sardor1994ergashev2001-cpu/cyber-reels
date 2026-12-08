// Ekran qatlamlari: oyna, ikki qator elektrod, displey
export default({T,G,P})=>{const A=new T.Group();G.add(A);const W=2.5,H=1.5;
 const gl=P.box(W,H,.05,.025,P.mat(0xbfe8ff,.05,0,{transparent:true,opacity:.35,clearcoat:1}));
 const cp=c=>new T.MeshStandardMaterial({color:c,metalness:.6,roughness:.3,emissive:c,emissiveIntensity:.35});
 const X=new T.Group(),Y=new T.Group(),xs=[],ys=[];for(let i=0;i<9;i++){const m=P.box(.09,H-.1,.03,.012,cp(0xffc21f),-1.1+i*.275,0,0);xs.push(m);X.add(m)}for(let i=0;i<6;i++){const m=P.box(W-.1,.09,.03,.012,cp(0x35e0ff),0,-.6+i*.24,0);ys.push(m);Y.add(m)}
 const D=P.grp(P.box(W,H,.1,.04,P.dark()));const s=P.label(W-.12,H-.12,(x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2b7bff');g.addColorStop(1,'#152a78');x.fillStyle=g;x.fillRect(0,0,w,h)},1);s.position.z=.055;D.add(s);
 A.add(D,Y,X,gl);return t=>{const e=P.ease(t,.2,1.2)-.0*t;gl.position.z=.12+e*.95;X.position.z=.1+e*.5;Y.position.z=.08+e*.1;D.position.z=-e*.45;xs.forEach((m,i)=>m.material.emissiveIntensity=.25+.9*Math.max(0,Math.sin(t*4-i*.6)));ys.forEach((m,i)=>m.material.emissiveIntensity=.25+.9*Math.max(0,Math.sin(t*4-i*.8+2)));A.rotation.set(-.95,0,0);A.rotation.z=.45+.12*Math.sin(t*1.05);A.rotation.order='XZY';A.scale.setScalar(.82);A.position.y=-.08}}
