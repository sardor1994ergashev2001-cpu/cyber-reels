// 2-qadam: sizning telefoningizda tarmoq birdan yo'qoladi
export default({T,G,P})=>{let lv=-1;const p=P.phone(()=>{});p.position.set(-.35,.05,0);p.scale.setScalar(.88);G.add(p);
 const draw=n=>(x,w,h)=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,'#2a3550');g.addColorStop(1,'#10172a');x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();
  for(let i=0;i<4;i++){x.fillStyle=i<n?'#fff':'rgba(255,255,255,.2)';const bh=24+i*18;x.fillRect(40+i*26,84-bh,18,bh)}x.fillStyle='#fff';x.font='700 34px Arial';x.textAlign='left';x.fillText(n?'Operator':'SOS',160,80);
  x.textAlign='center';x.font='300 140px Arial';x.fillText('09:41',w/2,h*.28);if(!n){x.fillStyle='rgba(229,57,53,.92)';x.beginPath();x.roundRect(40,h*.42,w-80,190,30);x.fill();x.fillStyle='#fff';x.font='900 58px Arial';x.fillText('Tarmoq yo\'q',w/2,h*.42+85);x.font='600 36px Arial';x.fillText('Faqat favqulodda',w/2,h*.42+145)}};
 const tw=new T.Group();tw.position.set(1.2,-.15,-.2);G.add(tw);const tm=P.mat(0x9aa3ad,.3,.9);for(const s of[-1,1]){const l=P.mesh(new T.CylinderGeometry(.02,.03,1.5,8),tm);l.position.x=s*.16;l.rotation.z=-s*.12;tw.add(l)}for(let i=0;i<5;i++){const c=P.mesh(new T.CylinderGeometry(.012,.012,.36-.05*i,6),tm,0,-.6+i*.3,0);c.rotation.z=Math.PI/2;tw.add(c)}
 const ws=[...Array(3)].map((_,i)=>{const o=P.mesh(new T.TorusGeometry(.15+i*.14,.025,10,40,Math.PI*.8),new T.MeshBasicMaterial({color:0x5ee7ff,transparent:true,toneMapped:false}));o.position.set(0,.8,0);o.rotation.z=Math.PI*.6;tw.add(o);return o});
 const x=P.label(.5,.5,P.text('✕','#ff3b3b',1),1);x.position.set(1.2,.68,.3);G.add(x);
 return t=>{const u=t%6,n=u<1.2?4:u<1.6?3:u<1.9?2:u<2.2?1:0;if(n!=lv){p.screen.redraw?p.screen.redraw(draw(n)):0;lv=n}ws.forEach((o,i)=>o.material.opacity=n?(.5+.5*Math.sin(t*5-i)):.12);x.visible=!n;x.scale.setScalar(1+.08*Math.sin(t*6));
  p.rotation.set(.05,.3+.08*Math.sin(t*.8),0);if(!n)p.position.x=-.35+.02*Math.sin(t*40)*Math.max(0,1-(u-2.2)*2);}}
