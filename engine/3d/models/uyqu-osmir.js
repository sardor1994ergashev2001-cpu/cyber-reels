// 13-17 yosh: o'smir uxlashdan oldin telefon ekrani o'chadi va tumbochkaga qo'yiladi
import * as Z from '/e/sleep.js';
export default({T,G,P})=>{const s=Z.bedScene(G,{bl:0x7c5cff,hs:.95,hair:0x1e140c,c:0x5a3a22});
 const nt=P.box(.6,.55,.5,.05,Z.wood(0x6b4426),1.55,-.55,.3);G.add(nt);
 let on=-1;const ph=P.phone((x,w,h)=>{});ph.scale.setScalar(.36);G.add(ph);
 const draw=k=>(x,w,h)=>{x.fillStyle=`rgba(${40+60*k|0},${60+120*k|0},${120+130*k|0},1)`;x.fillRect(0,0,w,h);if(k>.05){x.globalAlpha=k;x.fillStyle='#fff';x.font=`900 ${w*.22}px Arial`;x.textAlign='center';x.fillText('22:30',w/2,h*.3);x.font=`700 ${w*.09}px Arial`;x.fillText('Uxlash vaqti',w/2,h*.4);x.globalAlpha=1}};
 return t=>{s.upd(t);const p=P.ease(t%6,1.2,1.2);ph.position.set(1.55-p*.0,.25-p*.5+.0,.35);ph.rotation.set(-1.2*p+.1,-.3,0);const k=1-P.ease(t%6,2.6,.6);if(Math.abs(k-on)>.01||t<.05){on=k;ph.screen.redraw(draw(k))}}}
