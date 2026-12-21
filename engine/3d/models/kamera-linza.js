// 1-qadam: linzalar nurni bitta nuqtaga — sensorga yig'adi
export default({T,G,P})=>{const R=new T.Group();R.rotation.set(.15,-.55,0);R.position.set(-.05,.18,0);G.add(R);
 const tube=P.mesh(new T.CylinderGeometry(.5,.5,1.1,48,1,true,0,Math.PI*1.25),P.mat(0x2a2f38,.35,.6,{side:T.DoubleSide}));tube.rotation.z=Math.PI/2;tube.rotation.x=-Math.PI*.35;R.add(tube);
 const gm=P.mat(0xbfe8ff,.04,0,{clearcoat:1,transparent:true,opacity:.55});
 for(const[x,s]of[[-.38,.46],[-.12,.4],[.12,.42],[.36,.36]]){const l=P.mesh(new T.SphereGeometry(s,40,24),gm);l.scale.set(.16,1,1);l.position.x=x;R.add(l);const rr=P.mesh(new T.TorusGeometry(s*.98,.018,10,48),P.steel());rr.rotation.y=Math.PI/2;rr.position.x=x;R.add(rr)}
 const sen=new T.Group();sen.add(P.box(.06,.78,.78,.02,P.mat(0x1d6b3a,.5)));const sf=P.label(.6,.6,(x,w,h)=>{const n=12;for(let i=0;i<n;i++)for(let k=0;k<n;k++){x.fillStyle=((i+k)%2?'#2bd46a':(i%2?'#ff4d4d':'#3d8bff'));x.fillRect(k*w/n+1,i*h/n+1,w/n-2,h/n-2)}},1);sf.rotation.y=-Math.PI/2;sf.position.x=-.035;sen.add(sf);sen.position.x=1.45;R.add(sen);
 const ym=new T.MeshBasicMaterial({color:0xffe14d,toneMapped:false,transparent:true,opacity:.9});const rays=[];
 const seg=(a,b)=>{const d=new T.Vector3().subVectors(b,a),o=P.mesh(new T.CylinderGeometry(.014,.014,1,8),ym);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.clone().normalize());o.scale.y=d.length();R.add(o);return o};
 for(const y of[-.36,-.18,0,.18,.36]){const a=new T.Vector3(-1.75,y,0),b=new T.Vector3(-.25,y,0),c=new T.Vector3(1.42,0,0);rays.push([seg(a,b),seg(b,c),a,b,c])}
 const dots=rays.map(()=>{const o=P.mesh(new T.SphereGeometry(.04,14,10),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false}));R.add(o);return o});
 const spot=P.mesh(new T.CircleGeometry(.09,24),new T.MeshBasicMaterial({color:0xffffff,toneMapped:false,transparent:true}));spot.rotation.y=-Math.PI/2;spot.position.x=1.405;R.add(spot);
 const l=P.pill('Linzalar nurni sensorga yig\'adi',2.5,.28,'#ffd23d');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{rays.forEach(([s1,s2,a,b,c],i)=>{const k=(t*.6+i*.13)%1,d=dots[i];if(k<.45)d.position.lerpVectors(a,b,k/.45);else d.position.lerpVectors(b,c,(k-.45)/.55)});spot.material.opacity=.6+.4*Math.sin(t*6);R.rotation.y=-.55+.08*Math.sin(t*Math.PI/3)}}
