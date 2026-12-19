// printer roliklari uchun umumiy: chop etilgan rasm (tog', quyosh, uy) — rev 0..1 qismi ko'rinadi
export const picDraw=(rev=1)=>(x,w,h)=>{x.fillStyle='#ffffff';x.fillRect(0,0,w,h);x.save();x.beginPath();x.rect(0,0,w,h*rev);x.clip();
 const m=w*.08;const sky=x.createLinearGradient(0,m,0,h*.7);sky.addColorStop(0,'#38b6ff');sky.addColorStop(1,'#bfe8ff');x.fillStyle=sky;x.fillRect(m,m,w-2*m,h*.62);
 x.fillStyle='#ffcc00';x.beginPath();x.arc(w*.72,h*.2,w*.1,0,7);x.fill();
 x.fillStyle='#2e7d32';x.beginPath();x.moveTo(m,h*.62);x.lineTo(w*.32,h*.3);x.lineTo(w*.55,h*.62);x.fill();x.fillStyle='#43a047';x.beginPath();x.moveTo(w*.35,h*.62);x.lineTo(w*.62,h*.36);x.lineTo(w-m,h*.62);x.fill();
 x.fillStyle='#e5007e';x.fillRect(w*.2,h*.66,w*.25,h*.14);x.fillStyle='#1a1a1a';x.font='900 '+h*.07+'px Arial';x.fillText('SALOM!',w*.52,h*.77);
 x.fillStyle='#00b7eb';x.fillRect(m,h*.86,w*.2,h*.05);x.fillStyle='#e5007e';x.fillRect(m+w*.21,h*.86,w*.2,h*.05);x.fillStyle='#ffd400';x.fillRect(m+w*.42,h*.86,w*.2,h*.05);x.fillStyle='#1a1a1a';x.fillRect(m+w*.63,h*.86,w*.21,h*.05);x.restore()};
