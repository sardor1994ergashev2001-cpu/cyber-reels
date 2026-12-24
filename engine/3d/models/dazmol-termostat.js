// 2-qadam: termostat — murvat haroratni tanlaydi, bimetall plastina qizib egiladi va kontaktni uzadi (chiroq o'chadi), soviganda yana ulaydi
import {iron} from '/e/models/dazmol-lib.js';
function strip(T,P,len,c,y){const geo=new T.BoxGeometry(len,.05,.32,48,1,1);geo.translate(len/2,0,0);const p=geo.attributes.position,o=Float32Array.from(p.array);const m=P.mesh(geo,P.mat(c,.3,.85),0,y,0);
 m.bend=k=>{for(let i=0;i<p.count;i++){const x=o[i*3],yy=o[i*3+1]+y;const a=k*x,r=k?1/k:1e9;if(Math.abs(k)<1e-4){p.setXY(i,x,o[i*3+1]);continue}p.setXY(i,(r-yy)*Math.sin(a),r-(r-yy)*Math.cos(a)-y)}p.needsUpdate=true;geo.computeVertexNormals()};return m}
export default({T,G,P})=>{const ir=iron(T,P);ir.scale.setScalar(.62);ir.position.set(-1.1,.35,0);ir.rotation.y=.35;ir.rotation.x=.35;G.add(ir);
 const B=new T.Group();B.position.set(.15,-.15,0);G.add(B);
 B.add(P.box(.3,.5,.5,.06,P.mat(0x2a2f38,.4,.3),-.12,0,0));
 const s1=strip(T,P,1.5,0xd9803a,.03),s2=strip(T,P,1.5,0xb9c2cc,-.03);B.add(s1,s2);
 const ct=P.box(.14,.1,.14,.03,P.mat(0xe0a526,.25,.9),1.5,-.1,0);B.add(ct);const post=P.box(.1,.5,.3,.03,P.mat(0x2a2f38,.4,.3),1.5,-.38,0);B.add(post);
 const sp=P.mesh(new T.SphereGeometry(.06,16,12),new T.MeshBasicMaterial({color:0xfff2a0,toneMapped:false}),1.5,-.04,.0);B.add(sp);
 const hm=new T.MeshBasicMaterial({color:0xff5a2a,transparent:true,opacity:.0,toneMapped:false,depthWrite:false});const glow=P.mesh(new T.PlaneGeometry(1.7,.5),hm,.75,-.32,-.2);
 const lb=P.pill('Bimetall plastina',1.6,.28,'#ffd23d');lb.position.set(.9,.7,.4);G.add(lb);
 const st=P.label(1.5,.3,()=>{},1);st.position.set(.9,-.95,.5);G.add(st);
 const dl=P.pill('Murvat',.8,.24,'#7fd1ff');dl.position.set(-1.1,1.05,.3);G.add(dl);let lk='';
 G.rotation.y=-.18;G.rotation.x=.12;[lb,st,dl].forEach(l=>{l.rotation.order='YXZ';l.rotation.set(-.12,.18,0)});
 return t=>{const u=t%6;const h=u<3?P.ease(u,.3,2.4):1-P.ease(u,3.4,2.2);const k=.36*h;s1.bend(k);s2.bend(k);
  const tipY=(1/ (k||1e-9))*(1-Math.cos(k*1.5));const on=tipY<.22;sp.visible=on;hm.opacity=.35*h;ir.lamp(on);ir.heat(h*.6);ir.dial.rotation.y=-.6+.4*Math.sin(t*.6);
  const s=on?'Tok bor — qiziyapti':'Tok uzildi — yetarli';if(s!=lk){lk=s;st.redraw((x,w,hh)=>{x.fillStyle='rgba(10,14,20,.88)';x.beginPath();x.roundRect(4,4,w-8,hh-8,hh/2-4);x.fill();x.fillStyle=on?'#ff9a3d':'#7CF5BE';x.font='900 '+hh*.48+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,hh/2+3)})}
  lb.scale.setScalar(Math.max(.001,P.ease(u,.5,.4)));dl.scale.setScalar(Math.max(.001,P.ease(u,1.0,.4)));st.scale.setScalar(Math.max(.001,P.ease(u,.8,.4)))}}
