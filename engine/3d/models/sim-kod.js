// 3-qadam: SMS kodlar endi firibgar telefoniga keladi — bank va Telegram xavfda
export default({T,G,P})=>{const b=P.phone((x,w,h)=>{x.fillStyle='#0b0d12';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#fff';x.font='700 40px Arial';x.textAlign='center';x.fillText('Xabarlar',w/2,h*.1);
  ['Bank: kod 4817','Messenjer: kod 52930','Bank: kod 0362'].forEach((s,i)=>{x.fillStyle='#232a3a';x.beginPath();x.roundRect(30,h*(.16+i*.15),w-60,h*.12,24);x.fill();x.fillStyle='#ffd23d';x.font='800 44px Arial';x.fillText(s,w/2,h*(.235+i*.15))})});
 b.position.set(.85,.0,0);b.scale.setScalar(.85);G.add(b);
 const hk=P.pill('Firibgar',.9,.26,'#ff6b6b');hk.position.set(.85,-.98,.4);G.add(hk);
 const ks=['KOD','KOD','KOD'].map(s=>{const o=P.packet(s,'#ffd23d');G.add(o);return o});
 const bk=P.label(.62,.62,(x,w,h)=>{x.fillStyle='#1e6fd9';x.beginPath();x.roundRect(0,0,w,h,60);x.fill();x.fillStyle='#fff';x.font='900 '+h*.28+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('BANK',w/2,h/2)},1);bk.position.set(-1.3,.55,.2);
 const tg=P.label(.62,.62,(x,w,h)=>{x.fillStyle='#22b07d';x.beginPath();x.roundRect(4,4,w-8,h*.72,50);x.fill();x.beginPath();x.moveTo(w*.25,h*.7);x.lineTo(w*.2,h*.95);x.lineTo(w*.48,h*.7);x.fill();x.fillStyle='#fff';for(let i=0;i<3;i++){x.beginPath();x.arc(w*(.3+i*.2),h*.4,w*.06,0,7);x.fill()}},1);tg.position.set(-1.3,-.35,.2);G.add(bk,tg);
 return t=>{ks.forEach((o,i)=>{const k=(t*.45+i/3)%1,src=i%2?tg:bk;o.position.set(src.position.x+(.75-src.position.x)*k,src.position.y*(1-k)+.2*k+.25*Math.sin(k*Math.PI),.5);o.rotation.set(0,0,.2*Math.sin(t*3+i));o.scale.setScalar(Math.sin(k*Math.PI)*.9+.1)});
  b.rotation.set(0,-.35+.06*Math.sin(t*.8),0);[bk,tg].forEach((o,i)=>o.scale.setScalar(1+.06*Math.sin(t*3+i*2)))}}
