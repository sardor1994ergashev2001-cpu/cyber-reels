// "Lift qanday ishlaydi" roligi uchun umumiy: kabina, posangi (qarshi yuk), shkiv+motor, tros, yo'naltiruvchi relslar
// cabin(T,P): po'lat kabina, oldida 2 ta sirpanuvchi eshik; g.open(p 0..1), g.screen — qavat tablosi (label)
export function cabin(T,P){const g=new T.Group();const fr=P.mat(0xb9c2cc,.28,.85),dk=P.mat(0x2a3039,.4,.5);
 g.add(P.box(1.0,1.15,.8,.05,fr,0,0,0));
 const inn=P.mesh(new T.PlaneGeometry(.84,.98),new T.MeshStandardMaterial({color:0xfff4d6,emissive:0xffe7b0,emissiveIntensity:.55,roughness:.6}),0,-.02,.401);g.add(inn);
 const dm=P.mat(0xdfe5ec,.18,.95);const L=P.box(.43,.98,.05,.015,dm,-.215,-.02,.43),R=P.box(.43,.98,.05,.015,dm,.215,-.02,.43);g.add(L,R);
 g.add(P.box(1.04,.08,.84,.02,dk,0,.6,0),P.box(1.04,.08,.84,.02,dk,0,-.6,0));
 const hk=P.box(.24,.14,.24,.04,dk,0,.7,0);g.add(hk);
 const scr=P.label(.36,.16,P.text('1','#ff5a3c',.8),1);const sb=P.box(.42,.2,.03,.02,P.mat(0x111317,.4,.3),0,.48,.42);scr.position.set(0,.48,.44);g.add(sb,scr);g.screen=scr;
 g.open=p=>{L.position.x=-.215-.2*p;R.position.x=.215+.2*p};return g}
// posangi: qora po'lat bloklar to'plami ramkada
export function weight(T,P,h=.9){const g=new T.Group();const fr=P.mat(0x5b6470,.35,.8),bl=P.mat(0x23272e,.5,.6);
 g.add(P.box(.08,h,.36,.02,fr,-.2,0,0),P.box(.08,h,.36,.02,fr,.2,0,0),P.box(.48,.08,.36,.02,fr,0,h/2,0),P.box(.48,.08,.36,.02,fr,0,-h/2,0));
 const n=Math.round(h/.13);for(let i=0;i<n-1;i++)g.add(P.box(.34,.1,.3,.02,bl,0,-h/2+.12+i*.13,0));
 g.add(P.box(.14,.1,.14,.03,fr,0,h/2+.08,0));return g}
// shkiv: ariqchali po'lat g'ildirak, g.spin(a)
export function sheave(T,P,r=.45){const g=new T.Group(),st=P.mat(0xc9d0d8,.22,.95),dk=P.mat(0x3a4049,.35,.7);const w=new T.Group();
 const rim=P.mesh(new T.CylinderGeometry(r,r,.22,64),st);rim.rotation.x=Math.PI/2;w.add(rim);
 for(const z of[-.05,0,.05]){const o=P.mesh(new T.TorusGeometry(r+.005,.018,8,64),dk,0,0,z);w.add(o)}
 const hub=P.mesh(new T.CylinderGeometry(r*.25,r*.25,.3,32),dk);hub.rotation.x=Math.PI/2;w.add(hub);
 const face=P.mesh(new T.CylinderGeometry(r*.85,r*.85,.24,64),P.mat(0x7d8793,.3,.85));face.rotation.x=Math.PI/2;w.add(face);
 for(let i=0;i<5;i++){const o=P.box(.08,r*.6,.05,.02,P.mat(0xffc23d,.3,.6),0,0,.13);o.position.set(Math.sin(i*1.2566)*r*.5,Math.cos(i*1.2566)*r*.5,.13);o.rotation.z=-i*1.2566;w.add(o)}
 g.add(w);g.wheel=w;g.spin=a=>{w.rotation.z=a};return g}
// motor: silindrsimon korpus, sovutish qovurg'alari
export function motor(T,P){const g=new T.Group(),body=P.mat(0x2e6fb8,.3,.4,{clearcoat:.8}),dk=P.mat(0x2a3039,.4,.5);
 const c=P.mesh(new T.CylinderGeometry(.32,.32,.8,48),body);c.rotation.x=Math.PI/2;g.add(c);
 for(let i=0;i<7;i++){const o=P.mesh(new T.TorusGeometry(.33,.02,8,48),P.mat(0x245a96,.35,.4),0,0,-.33+i*.11);g.add(o)}
 const cap=P.mesh(new T.CylinderGeometry(.28,.28,.08,48),P.mat(0xc9d0d8,.22,.95),0,0,-.42);cap.rotation.x=Math.PI/2;g.add(cap);
 g.add(P.box(.7,.12,.9,.03,dk,0,-.38,0));return g}
// tros: ikki nuqta orasidagi silindr; set(a,b)
export function rope(T,P,G,r=.022,col=0x8d949c){const m=P.mesh(new T.CylinderGeometry(r,r,1,12),P.mat(col,.35,.9));G.add(m);const up=new T.Vector3(0,1,0);
 m.set=(a,b)=>{const d=new T.Vector3().subVectors(b,a);m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,d.length(),1);m.quaternion.setFromUnitVectors(up,d.clone().normalize())};return m}
export function rail(T,P,x,y0,y1,z=0){return P.box(.06,y1-y0,.1,.01,P.mat(0x7e8692,.3,.9),x,(y0+y1)/2,z)}
