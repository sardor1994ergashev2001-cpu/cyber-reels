// Yupiter va kichkina Yer: ichiga ~1000 ta Yer sig'adi — Yerlar uchib kirib, hisoblagich 1 000 gacha sanaydi
import * as S from '/e/space.js';
import * as K from '/e/planets.js';
export default async({T,G,P})=>{const st=S.stars(G,50);const et=await S.loadEarth();const j=K.jupiter(.95);j.position.set(-.35,.12,0);G.add(j);
 const e=S.earth(.087,et);e.position.set(1.45,.55,.3);G.add(e);
 const fl=[];for(let i=0;i<14;i++){const q=S.earth(.07,et);G.add(q);fl.push(q)}
 const l=P.label(1.3,.42,()=>{},1);l.position.set(1.15,-.62,.4);G.add(l);
 return t=>{st(t);j.ball.rotation.y=t*.35;e.tick(t);
  fl.forEach((q,i)=>{const p=((t*.9+i/14*6)%6)/6*1.0;const a=i*2.4;const k=Math.min(1,(t-.6-i*.28)/1.3);if(k<=0){q.visible=false;return}q.visible=true;const kk=k>=1?1:k;const sx=1.45+.35*Math.cos(a),sy=.55+.35*Math.sin(a);q.position.set(sx+(-.35-sx)*kk,sy+(.12-sy)*kk,.3+.6*kk);q.scale.setScalar(Math.max(.001,1-kk*kk));q.tick(t)});
  const c=Math.round(1000*P.ease(t,.6,4.2));l.redraw((x,w,h)=>{x.fillStyle='rgba(0,0,0,.35)';x.beginPath();x.roundRect(4,4,w-8,h-8,h*.3);x.fill();x.fillStyle='#fff';x.font=`900 ${h*.5}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(c.toLocaleString('ru').replace(/\s/g,' ')+' × 🌍'.replace(' 🌍',' Yer'),w/2,h/2+2)})}}
