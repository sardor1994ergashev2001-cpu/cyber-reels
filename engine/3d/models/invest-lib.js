// "Soxta investitsiya" roligi uchun umumiy: telefon ekranlari va tanga ustunlari
const bg=(x,w,h,a='#1b2433',b='#0b1018')=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill()};
const btn=(x,w,h,y,c,s)=>{x.fillStyle=c;x.beginPath();x.roundRect(w*.1,y,w*.8,h*.09,30);x.fill();x.fillStyle='#fff';x.font='900 42px Arial';x.textAlign='center';x.fillText(s,w/2,y+h*.047)};
// grafik: k 0..1 qanchasi chizilgan
const chart=(x,w,h,y0,y1,k,col='#2fdc6a')=>{const n=24,pts=[...Array(n)].map((_,i)=>{const f=i/(n-1);return[w*.1+w*.8*f,y1-(y1-y0)*(Math.pow(f,1.6)+.06*Math.sin(i*2.1))]});
 x.strokeStyle='rgba(255,255,255,.12)';x.lineWidth=2;for(let i=0;i<4;i++){const y=y0+(y1-y0)*i/3;x.beginPath();x.moveTo(w*.1,y);x.lineTo(w*.9,y);x.stroke()}
 const m=Math.max(2,Math.round(n*k));x.strokeStyle=col;x.lineWidth=10;x.lineJoin='round';x.beginPath();pts.slice(0,m).forEach((p,i)=>i?x.lineTo(...p):x.moveTo(...p));x.stroke();const l=pts[m-1];x.fillStyle=col;x.beginPath();x.arc(l[0],l[1],14,0,7);x.fill()};
// 1) kanal reklamasi: "kuniga 5% kafolat"
export const adScr=k=>(x,w,h)=>{bg(x,w,h,'#18324a','#0b1420');x.textAlign='center';x.textBaseline='middle';x.fillStyle='#9fd0ff';x.font='800 40px Arial';x.fillText('Kanal • 120K obunachi',w/2,h*.06);
 x.fillStyle='#fff';x.font='900 62px Arial';x.fillText('KUNIGA 5%',w/2,h*.15);x.fillStyle='#ffd23d';x.font='900 52px Arial';x.fillText('FOYDA KAFOLAT!',w/2,h*.21);
 chart(x,w,h,h*.3,h*.58,k);x.fillStyle='#2fdc6a';x.font='900 56px Arial';x.fillText('+'+Math.round(k*150)+'% oyiga',w/2,h*.66);
 x.fillStyle='#ff8a80';x.font='700 36px Arial';x.fillText('Faqat bugun! Joylar oz',w/2,h*.74);btn(x,w,h,h*.82,'#2f6fe0','PUL QO\'YISH')};
// 2) shaxsiy kabinet: balans o'sadi (soxta raqam)
export const balScr=(v,paid=0)=>(x,w,h)=>{bg(x,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#9fb3c8';x.font='800 40px Arial';x.fillText('Shaxsiy kabinet',w/2,h*.06);
 x.fillStyle='#fff';x.font='700 38px Arial';x.fillText('Balans',w/2,h*.15);x.font='900 74px Arial';x.fillText(v.toLocaleString('ru-RU').replace(/,/g,' '),w/2,h*.22);x.font='700 34px Arial';x.fillText('so\'m (misol)',w/2,h*.28);
 chart(x,w,h,h*.34,h*.56,Math.min(1,v/1300000));
 x.fillStyle='rgba(255,255,255,.1)';x.beginPath();x.roundRect(w*.07,h*.61,w*.86,h*.12,30);x.fill();x.fillStyle=paid?'#2fdc6a':'#9fb3c8';x.font='800 40px Arial';x.fillText(paid?'+100 000 yechildi ✓':'Yechish: 100 000',w/2,h*.67);
 btn(x,w,h,h*.82,'#2f9e57','KO\'PROQ QO\'YISH')};
// 3) yechish bloklangan
export const blockScr=k=>(x,w,h)=>{bg(x,w,h,'#3a1418','#12080a');x.textAlign='center';x.textBaseline='middle';x.fillStyle='#ffb3b3';x.font='800 40px Arial';x.fillText('Shaxsiy kabinet',w/2,h*.06);
 x.fillStyle='#fff';x.font='700 38px Arial';x.fillText('Balans',w/2,h*.15);x.font='900 74px Arial';x.fillText('25 000 000',w/2,h*.22);x.font='700 34px Arial';x.fillText('so\'m (misol)',w/2,h*.28);
 x.fillStyle='#e5383b';x.beginPath();x.roundRect(w*.07,h*.36,w*.86,h*.14,30);x.fill();x.fillStyle='#fff';x.font='900 52px Arial';x.fillText('YECHISH',w/2,h*.405);x.fillText('BLOKLANGAN',w/2,h*.455);
 if(k>.3){x.fillStyle='#ffd23d';x.font='800 40px Arial';x.fillText('Avval "soliq" to\'lang:',w/2,h*.58);x.fillStyle='#fff';x.font='900 60px Arial';x.fillText('3 000 000',w/2,h*.65)}
 if(k>.7){x.fillStyle='#ff8a80';x.font='800 40px Arial';x.fillText('Sayt ishlamayapti...',w/2,h*.76)}
 btn(x,w,h,h*.84,'#555c68','QO\'LLAB-QUVVATLASH')};
// tekshiruv ekrani
export const checkScr=n=>(x,w,h)=>{bg(x,w,h,'#0f3d2e','#08140f');x.textAlign='center';x.textBaseline='middle';x.fillStyle='#bfe8d3';x.font='800 44px Arial';x.fillText('TEKSHIRING',w/2,h*.08);
 [['Litsenziya bormi?','#ffd23d'],['"Kafolat" = xavf','#ff8a80'],['Shoshiltiryaptimi?','#ffd23d'],['Yaqinlar bilan maslahat','#7CF5BE']].slice(0,n).forEach(([s,c],i)=>{const y=h*(.2+i*.17);x.fillStyle='rgba(255,255,255,.1)';x.beginPath();x.roundRect(w*.06,y,w*.88,h*.13,30);x.fill();x.fillStyle=c;x.font='800 42px Arial';x.fillText(s,w/2,y+h*.065)})};
// tanga ustuni (yotgan tangalar), n ta
export function stack(T,P,n,r=.2){const g=new T.Group();for(let i=0;i<n;i++){const c=P.coin(r,0xe0a526,null,.06);c.rotation.x=-Math.PI/2;c.position.set(.01*Math.sin(i*2.3),i*.068,.01*Math.cos(i*1.7));g.add(c)}g.show=k=>g.children.forEach((c,i)=>c.visible=i<Math.round(k*n));return g}
