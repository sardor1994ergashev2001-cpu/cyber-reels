// Neptun: ko'k sayyora atrofida oq bulut yo'llari juda tez uchadi, tezlik 2 000 km/soatgacha sanaladi
import * as S from '/e/space.js';
import * as K from '/e/planets.js';
export default({T,G,P})=>{const st=S.stars(G,55);const n=K.neptune(.82);n.position.set(-.25,.18,0);n.rotation.z=.28;G.add(n);
 const W=[];for(let i=0;i<9;i++){const lat=(i-4)*.17,r=.84*Math.cos(lat)+.03,len=.5+(i%3)*.25;const g=new T.TorusGeometry(r,.012+.006*(i%2),8,60,len);const m=new T.Mesh(g,new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.85}));m.rotation.x=Math.PI/2;m.position.y=.84*Math.sin(lat);const h=new T.Group();h.add(m);n.add(h);W.push(h)}
 const l=P.label(1.5,.42,()=>{},1);l.position.set(.95,-.75,.6);G.add(l);
 return t=>{st(t);n.ball.rotation.y=t*.9;W.forEach((h,i)=>h.rotation.y=t*(3.2+i*.35)*(i%2?1:-1)*-1+i);const v=Math.round(2000*P.ease(t,.5,4));
  l.redraw((x,w,h)=>{x.fillStyle='rgba(0,0,0,.4)';x.beginPath();x.roundRect(4,4,w-8,h-8,h*.3);x.fill();x.fillStyle='#fff';x.font=`900 ${h*.48}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(v.toLocaleString('ru').replace(/\s/g,' ')+' km/soat',w/2,h/2+2)})}}
