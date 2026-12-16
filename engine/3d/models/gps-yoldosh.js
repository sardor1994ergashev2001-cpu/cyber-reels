// 1-qadam: yo'ldosh atom soati vaqtini va o'z joyini radio signal qilib yuboradi
import * as S from '/e/space.js';
export default({T,G,P})=>{const st=S.stars(G);const s=P.satellite(1.0);s.position.set(0,.4,0);G.add(s);
 const rs=[...Array(4)].map(()=>{const r=P.ring(0x5ee7ff,.02);r.rotation.x=Math.PI/2;G.add(r);return r});
 const clk=P.label(1.5,.32,()=>{},1);clk.position.set(0,1.08,.3);G.add(clk);
 const l1=P.pill('Atom soat',1.0,.26,'#ffd23d');l1.position.set(-1.15,-.95,.5);const l2=P.pill('~20 200 km',1.1,.26,'#5ee7ff');l2.position.set(1.15,-.95,.5);G.add(l1,l2);
 return t=>{st(t);s.rotation.set(.25,.5*Math.sin(t*.5)+.3,0);s.position.y=.4+.04*Math.sin(t*1.2);
  rs.forEach((r,i)=>{const k=(t*.5+i/4)%1;r.position.set(0,0-k*.7,0);r.scale.setScalar(.2+k*1.3);r.material.opacity=.9*(1-k)});
  const sec=Math.floor(t)%60,ms=Math.floor((t%1)*1000);clk.redraw((x,w,h)=>{x.fillStyle='rgba(10,14,20,.9)';x.beginPath();x.roundRect(4,4,w-8,h-8,h/2-4);x.fill();x.fillStyle='#5ee7ff';x.font='900 '+h*.48+'px monospace';x.textAlign='center';x.textBaseline='middle';x.fillText('12:00:'+String(sec).padStart(2,'0')+'.'+String(ms).padStart(3,'0'),w/2,h/2+3)});
  G.rotation.y=.06*Math.sin(t*.6)}}
