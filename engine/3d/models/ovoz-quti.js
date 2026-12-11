// Saylov qutisi + telefondagi "Ovoz ber" xabari, ichida qarmoq yashiringan
export default({T,G,P})=>{const dr=(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#1d2b44');g.addColorStop(1,'#0c1322');x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();
  x.fillStyle='#2f4a74';x.beginPath();x.roundRect(30,120,w-60,300,36);x.fill();x.fillStyle='#fff';x.font='800 46px Arial';x.textAlign='left';x.fillText('Jiyanimga ovoz',60,200);x.fillText('bering, iltimos!',60,260);
  x.fillStyle='#4da3ff';x.font='700 40px Arial';x.fillText('golos-konkurs.xyz',60,350);x.fillStyle='#ffcc33';x.beginPath();x.roundRect(60,480,w-120,120,60);x.fill();x.fillStyle='#1a1a1a';x.textAlign='center';x.font='900 56px Arial';x.fillText('OVOZ BERISH',w/2,560)};
 const p=P.phone(dr);p.position.set(-.85,.05,0);G.add(p);
 const bx=new T.Group(),gl=P.mat(0xdcecff,.1,0,{transparent:true,opacity:.42,clearcoat:1});bx.add(P.box(1.25,1.05,1.0,.06,gl));bx.add(P.box(1.3,.08,1.05,.03,P.mat(0x2456c7,.35),0,.53,0));bx.add(P.box(.6,.09,.12,.02,P.dark(),0,.56,0));
 const cardM=P.mat(0xffffff,.5);const cards=[...Array(4)].map((_,i)=>{const c=P.box(.42,.02,.3,.01,cardM,(i-1.5)*.2,-.45+i*.03,(i%2-.5)*.3);c.rotation.y=i;bx.add(c);return c});
 const vc=P.grp(P.box(.5,.65,.02,.01,P.mat(0xffffff,.45)));const ck=P.label(.4,.4,(x,w,h)=>{x.strokeStyle='#22a565';x.lineWidth=40;x.lineCap='round';x.beginPath();x.moveTo(w*.2,h*.5);x.lineTo(w*.42,h*.72);x.lineTo(w*.82,h*.25);x.stroke()},1);ck.position.z=.015;vc.add(ck);bx.add(vc);
 const hk=new T.Group(),hm=P.steel();const c2=new T.CatmullRomCurve3([[0,.5,0],[0,0,0],[0,-.2,0],[.12,-.32,0],[.24,-.22,0],[.24,-.1,0]].map(v=>new T.Vector3(...v)));hk.add(P.mesh(new T.TubeGeometry(c2,40,.03,12),hm));hk.add(P.mesh(new T.ConeGeometry(.05,.12,12),hm,.24,-.06,0));
 const line=P.mesh(new T.CylinderGeometry(.006,.006,2,6),P.mat(0xdddddd,.4),0,1.5,0);hk.add(line);bx.add(hk);hk.position.set(.15,.25,.55);
 bx.position.set(.9,-.2,0);G.add(bx);
 return t=>{const u=t%6,k=(u%2)/2;vc.position.set(0,1.1-1.5*P.ease(k,0,.8),0);vc.rotation.y=k*3;hk.position.y=.85-.25*Math.sin(t*2)*.5-.35*P.ease(u,1.5,1);hk.rotation.z=.15*Math.sin(t*1.7);
  bx.rotation.set(.18,-.45+.1*Math.sin(t*.8),0);p.rotation.y=.3+.1*Math.sin(t)}}
