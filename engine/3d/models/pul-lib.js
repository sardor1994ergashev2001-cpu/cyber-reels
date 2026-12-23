// "Adashib pul o'tkazdim" firibgarligi roligi uchun umumiy ekranlar
const bg=(x,w,h,a='#1b2433',b='#0b1018')=>{const g=x.createLinearGradient(0,0,0,h);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.beginPath();x.roundRect(0,0,w,h,50);x.fill()};
// SMS ekran: soxta "pul tushdi" xabari (oddiy raqamdan), n — nechta xabar ko'rinadi
export const smsScr=(n=1,from='+998 9X XXX XX XX')=>(x,w,h)=>{bg(x,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#9fb3c8';x.font='700 38px Arial';x.fillText('Xabarlar',w/2,h*.06);
 x.fillStyle='#ffd23d';x.font='800 40px Arial';x.fillText(from,w/2,h*.13);x.fillStyle='#8a93a3';x.font='600 30px Arial';x.fillText('(oddiy telefon raqami)',w/2,h*.18);
 const ms=[['Kartangizga','+500 000 so\'m','tushdi. Balans: ...'],['Uzr, adashib','yubordim!','Iltimos qaytaring']];
 ms.slice(0,n).forEach((m,i)=>{const y=h*(.25+i*.3);x.fillStyle=i?'#ffe0e0':'#e8f6ec';x.beginPath();x.roundRect(w*.07,y,w*.86,h*.25,36);x.fill();x.textAlign='left';x.fillStyle='#111';x.font='700 44px Arial';x.fillText(m[0],w*.13,y+h*.05);x.fillStyle=i?'#c62828':'#1e8e3e';x.font='900 58px Arial';x.fillText(m[1],w*.13,y+h*.12);x.fillStyle='#333';x.font='700 40px Arial';x.fillText(m[2],w*.13,y+h*.19)});
 x.textAlign='center'};
// bank ilovasi: haqiqiy balans o'zgarmagan
export const bankScr=(ok=1)=>(x,w,h)=>{bg(x,w,h,'#0f3d2e','#08140f');x.textAlign='center';x.textBaseline='middle';x.fillStyle='#bfe8d3';x.font='800 44px Arial';x.fillText('BANK ILOVASI',w/2,h*.08);
 x.fillStyle='#fff';x.font='700 40px Arial';x.fillText('Balans',w/2,h*.24);x.font='900 80px Arial';x.fillText('1 200 000',w/2,h*.32);x.font='700 40px Arial';x.fillText('so\'m',w/2,h*.39);
 x.fillStyle='rgba(255,255,255,.12)';x.beginPath();x.roundRect(w*.07,h*.48,w*.86,h*.2,30);x.fill();x.fillStyle='#9fb3c8';x.font='700 36px Arial';x.fillText('Oxirgi tushum',w/2,h*.53);
 x.fillStyle=ok?'#ffd23d':'#fff';x.font='900 52px Arial';x.fillText(ok?'Yo\'q':'...',w/2,h*.62);
 if(ok){x.fillStyle='#2fb35a';x.beginPath();x.roundRect(w*.1,h*.78,w*.8,h*.1,30);x.fill();x.fillStyle='#fff';x.font='900 44px Arial';x.fillText('Pul tushmagan',w/2,h*.83)}};
// pul o'tkazish ekrani: k 0..1 jarayon
export const sendScr=(k=0)=>(x,w,h)=>{bg(x,w,h);x.textAlign='center';x.textBaseline='middle';x.fillStyle='#fff';x.font='800 46px Arial';x.fillText('Pul o\'tkazish',w/2,h*.08);
 x.fillStyle='#9fb3c8';x.font='700 34px Arial';x.fillText('Qabul qiluvchi',w/2,h*.2);x.fillStyle='#ff8a80';x.font='800 40px Arial';x.fillText('Noma\'lum karta',w/2,h*.26);
 x.fillStyle='#fff';x.font='900 72px Arial';x.fillText('500 000',w/2,h*.4);x.font='700 36px Arial';x.fillText('so\'m',w/2,h*.46);
 x.fillStyle='rgba(255,255,255,.2)';x.fillRect(w*.12,h*.6,w*.76,14);x.fillStyle='#ffd23d';x.fillRect(w*.12,h*.6,w*.76*k,14);
 x.fillStyle=k>=1?'#e5383b':'#2f6fe0';x.beginPath();x.roundRect(w*.1,h*.78,w*.8,h*.1,30);x.fill();x.fillStyle='#fff';x.font='900 44px Arial';x.fillText(k>=1?'Yuborildi':'YUBORISH',w/2,h*.83)};
