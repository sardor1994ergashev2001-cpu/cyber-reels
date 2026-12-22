// "Ekranni ulashish firibgarligi" roligi uchun umumiy ekranlar
export const call=(name,sub,k=0)=>(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#203a5c');gr.addColorStop(1,'#0b1220');x.fillStyle=gr;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();
 x.fillStyle='#9fb3c8';x.font='700 40px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('Kiruvchi qo\'ng\'iroq',w/2,h*.1);
 x.fillStyle='#3a5a80';x.beginPath();x.arc(w/2,h*.27,w*.17,0,7);x.fill();x.fillStyle='#fff';x.font='900 '+w*.17+'px Arial';x.fillText('?',w/2,h*.27+6);
 x.font='800 54px Arial';x.fillText(name,w/2,h*.44);x.fillStyle='#ffd23d';x.font='700 40px Arial';sub.split('\n').forEach((l,i)=>x.fillText(l,w/2,h*.51+i*48));
 const r=w*.11;for(const[cx,c,a]of[[w*.27,'#e5383b',2.4],[w*.73,'#2fb35a',0]]){x.fillStyle=c;x.beginPath();x.arc(cx,h*.82,r*(1+(c=='#2fb35a'?.08*k:0)),0,7);x.fill();x.save();x.translate(cx,h*.82);x.rotate(a);x.fillStyle='#fff';x.font='900 '+r*1.1+'px Arial';x.fillText('✆',0,4);x.restore()}};
export const eye=(T,P)=>P.label(.6,.4,(x,w,h)=>{x.fillStyle='#fff';x.beginPath();x.ellipse(w/2,h/2,w*.46,h*.4,0,0,7);x.fill();x.fillStyle='#e5383b';x.beginPath();x.arc(w/2,h/2,h*.3,0,7);x.fill();x.fillStyle='#111';x.beginPath();x.arc(w/2,h/2,h*.14,0,7);x.fill()},1);
