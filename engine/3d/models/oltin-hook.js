// Oltin va olmos hook: markazda aylanuvchi olmos, ostida oltin quymalar to'plami, yonida oltin parcha va xom olmos
import * as M from '/e/gems.js';
export default({T,G,P})=>{G.position.y=-.22;const d=M.diamond(.78);d.position.set(0,.3,.3);d.rotation.x=.35;G.add(d);
 const bars=[[-.62,-.62,0],[.62,-.62,0],[0,-.62,.05],[-.31,-.36,0],[.31,-.36,0]].map(([x,y,z],i)=>{const b=M.goldBar(.62,i<3?'999,9':'');b.position.set(x,y,z-.2);G.add(b);return b});
 const n=M.nugget(.3);n.position.set(-1.55,-.55,.2);G.add(n);const r=M.rough(.32);r.position.set(1.55,-.5,.2);G.add(r);
 const S=[...Array(6)].map((_,i)=>{const s=M.sparkle(.35);G.add(s);return s});
 return t=>{d.rotation.y=t*.7;d.scale.setScalar(Math.max(.001,P.ease(t,.05,.7)));d.position.y=.3+.05*Math.sin(t*1.6);
  bars.forEach((b,i)=>{const k=P.ease(t,.2+i*.12,.45);b.position.y=[-.62,-.62,-.62,-.36,-.36][i]+(1-k)*1.4;b.visible=k>.01});
  n.rotation.y=t*.5;r.rotation.y=-t*.4;n.scale.setScalar(Math.max(.001,P.ease(t,.9,.5)));r.scale.setScalar(Math.max(.001,P.ease(t,1.0,.5)));
  S.forEach((s,i)=>{const a=i/6*Math.PI*2+.4;s.position.set(Math.cos(a)*.85,.3+Math.sin(a)*.55,.9);const ph=(t*1.3+i*.37)%1;s.material.opacity=Math.sin(ph*Math.PI)**3;s.scale.setScalar(.15+.3*Math.sin(ph*Math.PI))})}}
