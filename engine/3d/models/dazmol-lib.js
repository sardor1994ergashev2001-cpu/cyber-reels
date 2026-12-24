// "Dazmol qanday ishlaydi" roligi uchun umumiy buyumlar
// iron(T,P,{cut}): bug'li dazmol. Uchi +x tomonda. g.heat(h 0..1) — taglik ichidagi spiral qizaradi; g.lamp(on); g.dial — aylanuvchi harorat murvati;
// g.tank — suv idishi (shaffof); g.sole — taglik; cut=1 bo'lsa korpus yarim shaffof (ichi ko'rinadi)
const solePts=(T,s=1)=>{const p=new T.Shape();p.moveTo(-.85*s,-.47*s);p.lineTo(-.85*s,.47*s);p.quadraticCurveTo(.15*s,.52*s,.95*s,0);p.quadraticCurveTo(.15*s,-.52*s,-.85*s,-.47*s);return p};
export function iron(T,P,o={}){const g=new T.Group(),cut=o.cut||0;
 const st=P.mat(0xd5dbe2,.18,.95),sole=P.mesh(new T.ExtrudeGeometry(solePts(T),{depth:.07,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:4,curveSegments:40}),st);sole.rotation.x=-Math.PI/2;sole.position.y=-.06;g.add(sole);g.sole=sole;
 // teshiklar (pastda)
 for(let i=0;i<14;i++){const a=i/14,x=-.55+1.2*a,w=.36*(1-Math.pow(Math.max(0,a-.2)/.8,1.6))+.02;for(const k of[-1,1]){const h=P.mesh(new T.CylinderGeometry(.025,.025,.02,12),P.mat(0x30353d,.5,.5),x,-.085,k*w*.8);if(i%2==0||k>0)g.add(h)}}
 const bm=P.mat(o.color||0x6a2cc9,.25,.1,{clearcoat:1,clearcoatRoughness:.12,transparent:!!cut,opacity:cut?.22:1,depthWrite:!cut,side:cut?T.DoubleSide:T.FrontSide});g.bodyMat=bm;
 const body=P.mesh(new T.ExtrudeGeometry(solePts(T,.86),{depth:.2,bevelEnabled:true,bevelSize:.06,bevelThickness:.08,bevelSegments:8,curveSegments:40}),bm);body.rotation.x=-Math.PI/2;body.position.set(-.02,.04,0);g.add(body);
 // orqa "tovon" (tik qo'yish uchun)
 g.add(P.box(.12,.36,.86,.05,P.mat(0x2a2f38,.4,.2),-.86,.14,0));
 // dasta
 const hc=new T.CatmullRomCurve3([[-.66,.26,0],[-.6,.68,0],[-.35,.8,0],[.15,.8,0],[.42,.72,0],[.56,.36,0]].map(p=>new T.Vector3(...p)));
 const hm=P.mat(0x23262d,.45,.1,{transparent:!!cut,opacity:cut?.3:1,depthWrite:!cut});g.add(P.mesh(new T.TubeGeometry(hc,60,.085,20),hm));
 // suv idishi (shaffof)
 const tm=new T.MeshPhysicalMaterial({color:0xbfe6ff,transparent:true,opacity:.35,roughness:.05,transmission:0,clearcoat:1});const tank=P.box(.45,.36,.56,.12,tm,.48,.34,0);g.add(tank);g.tank=tank;
 const wm=new T.MeshStandardMaterial({color:0x3aa7ff,transparent:true,opacity:.55,roughness:.1});const water=P.box(.38,.2,.48,.08,wm,.48,.26,0);g.add(water);g.water=water;
 // harorat murvati
 const dial=new T.Group();const dc=P.mesh(new T.CylinderGeometry(.16,.17,.08,40),P.mat(0xf2f4f7,.3,.1,{clearcoat:.8}));dial.add(dc);const mk=P.box(.03,.03,.14,.01,P.mat(0xff4d3d,.4),0,.05,.06);dial.add(mk);dial.position.set(-.12,.36,0);g.add(dial);g.dial=dial;
 // chiroqcha
 const lm=new T.MeshBasicMaterial({color:0xff7a2a,toneMapped:false});const lamp=P.mesh(new T.SphereGeometry(.05,20,14),lm,-.6,.36,.22);g.add(lamp);g.lamp=on=>lm.color.setHex(on?0xff7a2a:0x4a3a33);
 // spiral qizdirgich (taglik ichida, U shaklida)
 const cc=new T.CatmullRomCurve3([[-.62,0,.3],[.1,0,.24],[.6,0,.08],[.7,0,0],[.6,0,-.08],[.1,0,-.24],[-.62,0,-.3]].map(p=>new T.Vector3(...p)));
 const cm=new T.MeshStandardMaterial({color:0x5a4a44,emissive:0xff3a10,emissiveIntensity:0,roughness:.5,metalness:.4});const coil=P.mesh(new T.TubeGeometry(cc,80,.035,12),cm,0,.03,0);g.add(coil);g.coil=coil;
 const sm=sole.material;g.heat=h=>{cm.emissiveIntensity=2.2*h;cm.color.setRGB(.35+.6*h,.29+.1*h,.27);sm.color.setRGB(.84+.16*h,.86-.25*h,.89-.45*h)};
 return g}
// matoli ko'ylak bo'lagi: upd(ironX) — dazmol o'tgan joy tekislanadi
export function fabric(T,P,w=4.0,d=1.5,c=0x2f6fc9){const geo=new T.PlaneGeometry(w,d,120,60);geo.rotateX(-Math.PI/2);const p=geo.attributes.position,o=Float32Array.from(p.array);
 const cv=document.createElement('canvas');cv.width=256;cv.height=256;const x=cv.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,256,256);x.strokeStyle='rgba(0,0,0,.08)';for(let i=0;i<256;i+=6){x.beginPath();x.moveTo(i,0);x.lineTo(i,256);x.stroke();x.beginPath();x.moveTo(0,i);x.lineTo(256,i);x.stroke()}
 const tx=new T.CanvasTexture(cv);tx.wrapS=tx.wrapT=T.RepeatWrapping;tx.repeat.set(8,4);
 const m=P.mesh(geo,new T.MeshPhysicalMaterial({color:c,map:tx,roughness:.85,sheen:.25,sheenColor:new T.Color(0x9fc8ff),side:T.DoubleSide}));
 m.upd=ix=>{for(let i=0;i<p.count;i++){const X=o[i*3],Z=o[i*3+2];const a=Math.min(1,Math.max(0,(X-ix-.9)/.5));p.setY(i,a*(.06*Math.sin(X*7+Z*3)+.04*Math.sin(X*13-Z*9)+.03*Math.sin(Z*11)))}p.needsUpdate=true;geo.computeVertexNormals()};m.upd(-9);return m}
