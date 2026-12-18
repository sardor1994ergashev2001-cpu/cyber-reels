// "Soxta internet do'kon" roligi uchun: do'kon sahifasi ekrani
export const shopScr=(price='600 000',old='3 000 000',badge='-80%')=>(x,w,h)=>{x.fillStyle='#f4f6fa';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle='#ff5a1f';x.fillRect(0,0,w,h*.11);x.fillStyle='#fff';x.font='900 48px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('SUPER DO\'KON',w/2,h*.063);
 x.fillStyle='#dde3ec';x.beginPath();x.roundRect(w*.08,h*.15,w*.84,h*.36,30);x.fill();
 x.fillStyle='#1b1f27';x.beginPath();x.roundRect(w*.36,h*.18,w*.28,h*.3,24);x.fill();x.fillStyle='#3b82f6';x.beginPath();x.roundRect(w*.38,h*.195,w*.24,h*.265,18);x.fill();
 x.fillStyle='#ff2d3d';x.beginPath();x.arc(w*.8,h*.2,w*.12,0,7);x.fill();x.fillStyle='#fff';x.font='900 46px Arial';x.fillText(badge,w*.8,h*.2);
 x.fillStyle='#8a94a6';x.font='700 44px Arial';x.fillText(old+' so\'m',w/2,h*.57);x.strokeStyle='#ff2d3d';x.lineWidth=6;const mw=x.measureText(old+' so\'m').width;x.beginPath();x.moveTo(w/2-mw/2,h*.57);x.lineTo(w/2+mw/2,h*.57);x.stroke();
 x.fillStyle='#e11d2e';x.font='900 72px Arial';x.fillText(price,w/2,h*.64);x.font='800 44px Arial';x.fillText('so\'m',w/2,h*.69);
 x.fillStyle='#ffd23d';x.beginPath();x.roundRect(w*.1,h*.75,w*.8,h*.08,30);x.fill();x.fillStyle='#111';x.font='900 46px Arial';x.fillText('Faqat bugun!',w/2,h*.79);
 x.fillStyle='#22a565';x.beginPath();x.roundRect(w*.1,h*.86,w*.8,h*.08,30);x.fill();x.fillStyle='#fff';x.fillText('Buyurtma berish',w/2,h*.9)};
