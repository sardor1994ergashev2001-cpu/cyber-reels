// 1-qadam: shaffof korpus ichida qizil LED stol yuzasini qiya yoritadi
export default({T,G,P})=>{const R=new T.Group();R.rotation.set(.38,-.55,0);G.add(R);
 const pad=P.mousePad(3.2,2.2,0x3b4252);pad.position.y=-.06;R.add(pad);
 const m=P.mouse(0x7fb6ff,1);m.scale.setScalar(2.1);m.position.set(0,.0,0);R.add(m);m.led.position.set(0,.14,.3);m.led.scale.setScalar(1.2);
 const lens=P.mesh(new T.SphereGeometry(.09,24,16),P.mat(0xdff3ff,.05,0,{transmission:.8,transparent:true,opacity:.8}),0,.12,0);R.add(lens);
 const bm=new T.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.35,toneMapped:false,depthWrite:false,side:T.DoubleSide});
 const a=new T.Vector3(0,.32,.62),b=new T.Vector3(0,-.02,-.05);const cone=P.mesh(new T.ConeGeometry(.22,a.distanceTo(b),32,1,true),bm);cone.position.copy(a.clone().add(b).multiplyScalar(.5));cone.quaternion.setFromUnitVectors(new T.Vector3(0,-1,0),b.clone().sub(a).normalize());R.add(cone);
 const sm=new T.MeshBasicMaterial({color:0xff4040,transparent:true,opacity:.8,toneMapped:false,depthWrite:false});const spot=P.mesh(new T.CircleGeometry(.24,40),sm);spot.rotation.x=-Math.PI/2;spot.position.set(0,-.025,-.05);R.add(spot);
 const tex=P.label(.8,.8,(x,w,h)=>{for(let i=0;i<260;i++){x.fillStyle=`rgba(255,${80+((i*53)%120)},${60+((i*31)%80)},${.25+((i*17)%10)/20})`;const s=((i*97)%13)+4;x.fillRect((i*137)%w,(i*251)%h,s,s)}},1);tex.rotation.x=-Math.PI/2;tex.position.set(0,-.02,-.05);tex.scale.setScalar(.45);R.add(tex);
 const l=P.pill('Qizil LED stolni yoritadi',2.0,.28,'#ff6b6b');l.position.set(0,-1.0,.6);G.add(l);
 return t=>{const k=.6+.4*Math.abs(Math.sin(t*5));bm.opacity=.28*k+.1;sm.opacity=.5+.4*k;R.rotation.y=-.55+.3*Math.sin(t*Math.PI/3)}}
