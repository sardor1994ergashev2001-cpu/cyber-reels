// Inson qurgan mo'jizalar (2026-12-16): piramida, Buyuk Xitoy devori, Eyfel minorasi, Burj Xalifa, uzun ko'prik (viaduk + poyezd)
import * as T from 'three'; import * as P from '/e/parts.js';
const M=P.mesh,mat=P.mat;
const vc=(r1,r2,h,m,x=0,y=0,z=0,s=24)=>M(new T.CylinderGeometry(r1,r2,h,s),m,x,y,z);
// ikki nuqta orasida ingichka sterjen
export function rod(a,b,r,m){const d=new T.Vector3().subVectors(b,a),o=M(new T.CylinderGeometry(r,r,d.length(),6),m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());return o}
// qum yuzasi (yumshoq to'lqinli disk)
export function sand(r=2.2,c=0xd9b77a){const g=new T.CircleGeometry(r,96,0,Math.PI*2);g.rotateX(-Math.PI/2);const p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,.03*Math.sin(x*3.1+z*1.7)+.02*Math.sin(z*5.3-x*2))}g.computeVertexNormals();return M(g,mat(c,.95))}
// Buyuk piramida: n qatlamli zinapoya tosh bloklar, h balandlik, b asos yarim eni. o.build(0..1)
export function pyramid(b=1,h=1.15,n=22){const g=new T.Group(),L=[];for(let i=0;i<n;i++){const k=1-i/n,s=b*2*k,hh=h/n;const c=new T.Color(0xd8b377).offsetHSL((Math.sin(i*2.3)*.01),0,(Math.sin(i*1.7)*.03));
  const o=P.box(s,hh*1.02,s,Math.min(.012,hh*.3),mat(c,.88),0,hh*(i+.5),0);L.push(o);g.add(o)}
 const cap=M(new T.ConeGeometry(b*2/n*.75,h/n*1.4,4),mat(0xe9c98a,.6,.2),0,h+h/n*.2,0);cap.rotation.y=Math.PI/4;g.add(cap);
 g.build=k=>{L.forEach((o,i)=>{const q=Math.max(0,Math.min(1,k*n*1.25-i*1.25+1));o.visible=q>0;o.scale.y=Math.max(.001,q);o.position.y=(h/n)*(i+.5)-(1-q)*.15});cap.visible=k>.97};return g}
// Buyuk Xitoy devori: egri yo'l bo'ylab devor + tishlar + minoralar; relyef funksiyasi hf. o.build(0..1)
export function greatWall(pts,hf,o={}){const g=new T.Group(),cu=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(p[0],hf(p[0],p[1]),p[1]))),N=o.n||90,st=mat(0x9b8f7e,.9),dk=mat(0x7b6f60,.9),tw=mat(0xa79a86,.85);const seg=[];
 const W=o.w||.13,H=o.h||.14;for(let i=0;i<N;i++){const a=cu.getPoint(i/N),b=cu.getPoint((i+1)/N),d=new T.Vector3().subVectors(b,a),L=d.length();const s=new T.Group();s.position.copy(a).addScaledVector(d,.5);s.lookAt(b.x,s.position.y+d.y*.5,b.z);
  const body=new T.Mesh(new T.BoxGeometry(W,H,L*1.04),st);body.position.y=H*.15;s.add(body);s.add(M(new T.BoxGeometry(W*.8,.006,L*1.04),mat(0x6c6052,.95),0,H*.66,0));
  for(const x of[-1,1]){const p=new T.Mesh(new T.BoxGeometry(.018,.035,L*.45),dk);p.position.set(x*W*.45,H*.66+.02,0);s.add(p)}
  s.rotation.x=-Math.atan2(d.y,Math.hypot(d.x,d.z));s.lookAt(b);seg.push(s);g.add(s);
  if(i%15===7){const t=new T.Group();t.add(P.box(W*1.9,H*2.1,W*1.9,.01,tw,0,H*.7,0),P.box(W*2.1,.03,W*2.1,.008,dk,0,H*1.75+.015,0));for(const[x,z]of[[-1,-1],[1,-1],[-1,1],[1,1],[0,-1],[0,1],[-1,0],[1,0]])t.add(P.box(.03,.04,.03,.005,dk,x*W*.9,H*1.75+.05,z*W*.9));t.position.copy(a);seg.push(t);g.add(t)}}
 g.build=k=>seg.forEach((s,i)=>{const q=Math.max(0,Math.min(1,k*seg.length-i));s.visible=q>0;s.scale.setScalar(Math.max(.001,q))});return g}
// Eyfel minorasi: h balandlik, asos yarim eni b. o.rivet(t) — uchqun
export function eiffel(h=2.3,b=.62){const g=new T.Group(),fe=mat(0x7a5634,.55,.55),fe2=mat(0x6a4a2c,.6,.5);
 const w=y=>{const u=y/h;return b*Math.pow(1-u,2.1)*.92+.035*(1-u)+.018};const ys=[];const N=34;for(let i=0;i<=N;i++)ys.push(h*Math.pow(i/N,1.25));
 const C=[[1,1],[-1,1],[-1,-1],[1,-1]];const leg=(y,c,inset=0)=>new T.Vector3(c[0]*(w(y)-inset),y,c[1]*(w(y)-inset));
 for(const c of C){for(let i=0;i<N;i++){const y0=ys[i],y1=ys[i+1];g.add(rod(leg(y0,c),leg(y1,c),.022*(1-y0/h)+.009,fe));if(y0<h*.33)g.add(rod(leg(y0,c,.09*(1-y0/h)),leg(y1,c,.09*(1-y1/h)),.014,fe2))}}
 for(let f=0;f<4;f++){const a=C[f],c=C[(f+1)%4];for(let i=0;i<N;i++){const y0=ys[i],y1=ys[i+1];if(y0<h*.12&&i%2)continue;const r=.006+.006*(1-y0/h);g.add(rod(leg(y0,a),leg(y1,c),r,fe2),rod(leg(y0,c),leg(y1,a),r,fe2));if(i%3===0)g.add(rod(leg(y0,a),leg(y0,c),r,fe2))}
  // pastki ark
  const ar=[];const vx=a[0]!==c[0];const fx=vx?a[1]:a[0];for(let j=0;j<=24;j++){const s=-1+2*j/24,yy=h*.115*(1-s*s)+.01,e=w(yy),q=(vx?-a[0]:-a[1])*s*e;ar.push(vx?new T.Vector3(q,yy,fx*e):new T.Vector3(fx*e,yy,q))}
  g.add(M(new T.TubeGeometry(new T.CatmullRomCurve3(ar),40,.014,8),fe))}
 const plat=(y,ex,hh)=>{const s=(w(y)+ex)*2;g.add(P.box(s,hh,s,.01,mat(0x5c3f26,.6,.4),0,y,0));for(let k=0;k<4;k++){const r=P.box(s*.98,.02,.012,.004,mat(0xd9b46a,.4,.7),0,y+hh*.5+.012,0);r.position.x=0;r.rotation.y=k*Math.PI/2;r.translateZ(s*.49);g.add(r)}};
 plat(h*.125,.06,.05);plat(h*.36,.04,.04);plat(h*.86,.02,.03);
 g.add(vc(.012,.02,h*.1,fe,0,h+h*.04,0,10),vc(.03,.03,.04,mat(0xd9b46a,.3,.8),0,h*.995,0,16));
 const sp=[];for(let i=0;i<14;i++){const s=M(new T.SphereGeometry(.018,10,8),new T.MeshBasicMaterial({color:0xffe9a8,transparent:true,toneMapped:false}));g.add(s);sp.push(s)}
 g.sparkle=t=>sp.forEach((s,i)=>{const y=h*((i*.137+.05)%0.95),c=C[i%4];const p=leg(y,c);s.position.copy(p);const q=Math.max(0,Math.sin(t*3+i*1.9));s.material.opacity=q*q;s.scale.setScalar(.4+q)});return g}
// Burj Xalifa: Y-reja, spiral pog'onalar, uchli shpil. h umumiy balandlik. o.lights(t)
export function burj(h=2.35){const g=new T.Group(),gl=mat(0xb9c9d8,.12,.92,{clearcoat:1}),fr=mat(0x8b97a6,.3,.8),dk=mat(0x2d3a4b,.2,.6,{clearcoat:1});
 const core=h*.68,wingTops=[];for(let k=0;k<12;k++)wingTops.push(h*(.16+k*.042));
 // markaziy ustun
 g.add(vc(.11,.16,core,gl,0,core/2,0,6));
 for(let wi=0;wi<3;wi++){const ang=wi*Math.PI*2/3;for(let k=0;k<4;k++){const top=wingTops[wi+k*3],len=.34-k*.07,wd=.15-k*.016;const wg=new T.Group();
   const body=P.box(wd,top,len,.03,gl,0,top/2,len/2+.04);wg.add(body);for(let f=1;f<top/.05;f+=1)wg.add(P.box(wd*1.01,.004,len*1.0,.001,fr,0,f*.05,len/2+.04));
   wg.add(P.box(wd*.25,top,.02,.005,dk,0,top/2,len+.04));wg.rotation.y=ang;g.add(wg)}}
 // yuqori qism va shpil
 g.add(vc(.07,.11,h*.12,gl,0,core+h*.06,0,6),vc(.045,.07,h*.08,gl,0,core+h*.16,0,6),vc(.006,.04,h*.22,mat(0xdfe6ee,.2,.95),0,core+h*.2+h*.11,0,12));
 const L=[];for(let i=0;i<40;i++){const s=M(new T.SphereGeometry(.007,6,6),new T.MeshBasicMaterial({color:0xfff1c4,transparent:true,toneMapped:false}));const a=(i%3)*Math.PI*2/3+.05,r=.17+.1*Math.sin(i*7.1);s.position.set(Math.sin(a)*r*.2+Math.cos(a)*.0,0,0);s.u=[a,r,(i*.0371)%1];g.add(s);L.push(s)}
 g.lights=t=>L.forEach((s,i)=>{const[a,r,u]=s.u;const y=h*.05+u*h*.55;s.position.set(Math.sin(a)*Math.min(r,.25),y,Math.cos(a)*Math.min(r,.25));s.material.opacity=.3+.7*Math.max(0,Math.sin(t*2.5+i))});return g}
// bulut
export function cloud(s=1){const g=new T.Group(),m=mat(0xffffff,.9,0,{transparent:true,opacity:.92});[[0,0,0,.18],[.17,.03,0,.14],[-.17,.02,0,.13],[.07,.1,0,.13],[-.08,.09,.02,.11]].forEach(([x,y,z,r])=>g.add(M(new T.SphereGeometry(r,20,14),m,x,y,z)));g.scale.set(s*1.3,s*.8,s);return g}
// viaduk: x bo'ylab uzun ko'prik, n ustun; o.train
export function viaduct(len=14,n=40){const g=new T.Group(),cn=mat(0xd3d7dc,.6),dk=mat(0xb5bac1,.6);
 g.add(P.box(len,.08,.3,.02,cn,0,0,0),P.box(len,.03,.34,.01,dk,0,-.055,0));for(const z of[-.15,.15])g.add(P.box(len,.04,.015,.005,mat(0x6f7782,.4,.6),0,.06,z));
 for(const z of[-.055,.055])g.add(P.box(len,.012,.012,.003,P.steel(),0,.046,z));
 for(let i=0;i<=n;i++){const x=-len/2+i*len/n;g.add(P.box(.09,.7,.12,.02,cn,x,-.42,0),P.box(.16,.05,.3,.01,dk,x,-.08,0),P.box(.14,.04,.2,.01,dk,x,-.78,0))}
 // poyezd
 const tr=new T.Group(),wh=mat(0xf4f6f8,.25,.2,{clearcoat:1}),bl=mat(0x1f5fbf,.3,.2,{clearcoat:1}),win=mat(0x16202c,.1,.5,{clearcoat:1});
 for(let c=0;c<5;c++){const x=-c*.56;tr.add(P.box(.52,.13,.15,.05,wh,x,.13,0),P.box(.5,.025,.152,.008,bl,x,.105,0),P.box(.44,.035,.153,.01,win,x,.155,0))}
 const nose=M(new T.SphereGeometry(.075,24,16),wh,.27,.13,0);nose.scale.set(2.4,.9,1);tr.add(nose);const ws=M(new T.SphereGeometry(.07,20,12,0,Math.PI*2,0,Math.PI/2),win,.33,.15,0);ws.scale.set(1.6,.6,.95);tr.add(ws);
 g.add(tr);g.train=tr;return g}
// suv yuzasi
export function waterPlane(w=20,d=8,c=0x3f8fc9){const m=M(new T.PlaneGeometry(w,d,1,1),mat(c,.55,0,{transparent:true,opacity:.9}));m.rotation.x=-Math.PI/2;return m}
