// 2-qadam: telefon kamida 4 ta yo'ldosh signalini qabul qiladi
export const mapDraw=(x,w,h)=>{x.fillStyle='#e9efe4';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.save();x.beginPath();x.roundRect(0,0,w,h,50);x.clip();x.fillStyle='#bfe0a8';x.fillRect(w*.08,h*.55,w*.35,h*.18);x.fillStyle='#9fd0f2';x.beginPath();x.ellipse(w*.8,h*.2,w*.25,h*.09,.3,0,7);x.fill();
 x.strokeStyle='#ffffff';x.lineCap='round';for(const[a,b,c,d,lw]of[[0,.3,1,.42,34],[.55,0,.4,1,34],[0,.8,1,.7,26],[.15,0,.25,1,20],[0,.55,1,.5,20]]){x.lineWidth=lw;x.beginPath();x.moveTo(a*w,b*h);x.lineTo(c*w,d*h);x.stroke()}
 x.strokeStyle='#f5c04a';x.lineWidth=14;x.beginPath();x.moveTo(.55*w,0);x.lineTo(.4*w,h);x.stroke();x.restore()};
export default({T,G,P})=>{const ph=P.phone(mapDraw);ph.scale.setScalar(.68);ph.position.set(0,-.4,0);G.add(ph);
 const dotm=new T.MeshBasicMaterial({color:0x2f7bff,toneMapped:false});const me=P.mesh(new T.SphereGeometry(.07,20,14),dotm);me.position.set(-.02,-.4,.12);G.add(me);const halo=P.ring(0x2f7bff,.012);halo.position.copy(me.position);G.add(halo);
 const sp=[[-1.55,.75],[-.6,1.05],[.6,1.05],[1.55,.75]];const sats=sp.map(([x,y])=>{const s=P.satellite(.3);s.position.set(x,y,0);s.rotation.z=-x*.25;G.add(s);return s});
 const dm=new T.MeshBasicMaterial({color:0x5ee7ff,transparent:true,toneMapped:false});const dots=[];sats.forEach((s,i)=>{for(let k=0;k<3;k++){const d=P.mesh(new T.CapsuleGeometry(.025,.1,6,10),dm.clone());G.add(d);dots.push([d,i,k])}});
 const cnt=P.label(1.3,.3,()=>{},1);cnt.position.set(1.35,-.6,.4);G.add(cnt);let last=-1;
 return t=>{const u=t%6,n=Math.min(4,Math.floor(u/1.1));
  dots.forEach(([d,i,k])=>{const on=i<n||(i==n&&u-i*1.1>0);const f=((t*.6+k/3))%1;const a=sats[i].position,b=new T.Vector3(0,.25,0);d.position.lerpVectors(a,b,f);d.lookAt(b);d.rotateX(Math.PI/2);d.visible=on&&n>=0&&i<=n;d.material.opacity=1});
  sats.forEach((s,i)=>{s.rotation.y=.3*Math.sin(t*.8+i);s.scale.setScalar(.3*(i<=n?1:.85))});
  const nn=Math.min(4,n+1);if(nn!=last){last=nn;cnt.redraw((x,w,h)=>{x.fillStyle='rgba(10,14,20,.9)';x.beginPath();x.roundRect(4,4,w-8,h-8,h/2-4);x.fill();x.fillStyle=nn>=4?'#39ff88':'#ffd23d';x.font='900 '+h*.5+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(nn+' ta signal'+(nn>=4?' ✓':''),w/2,h/2+3)})}
  const k=(t*.8)%1;halo.scale.setScalar(.08+.18*k);halo.material.opacity=1-k;ph.rotation.y=.12*Math.sin(t*.6);G.rotation.y=.05*Math.sin(t*.5)}}
