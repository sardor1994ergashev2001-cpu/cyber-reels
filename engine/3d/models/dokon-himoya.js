// Himoya: tovarni qo'lingga olib, keyin to'la — qalqon va posilka
export default({T,G,P})=>{const bx=P.parcel(1.0,.7,.8);bx.position.set(-.75,-.35,0);bx.rotation.set(.4,.55,0);G.add(bx);
 const s=P.shield(0x22a565);s.position.set(.85,.1,.2);G.add(s);
 const ck=P.label(.6,.6,(x,w,h)=>{x.strokeStyle='#fff';x.lineWidth=w*.13;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(w*.2,h*.52);x.lineTo(w*.42,h*.74);x.lineTo(w*.8,h*.3);x.stroke()},1);ck.position.set(.85,.1,.45);G.add(ck);
 const cash=P.banknote(.9,.42,'#cfe3c0',(x,w,h)=>{x.strokeStyle='#5d8a4a';x.lineWidth=8;x.strokeRect(10,10,w-20,h-20);x.fillStyle='#3d6b2e';x.font='900 '+h*.42+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('SO\'M',w/2,h/2)});G.add(cash);
 const l=P.pill('Avval tovar, keyin pul',1.9,.28,'#ffd23d');l.position.set(.05,-1.02,.6);G.add(l);
 return t=>{const u=t%6,k=P.ease(u,1.0,1.2);cash.position.set(-1.45+.75*k,.62-.08*k,.4);cash.rotation.set(.2,.3,.1*Math.sin(t*3));s.rotation.y=.35*Math.sin(t*.9);ck.rotation.y=s.rotation.y;s.position.y=.1+.04*Math.sin(t*1.5);ck.position.y=s.position.y;bx.position.y=-.35+.04*Math.sin(t*2)}}
