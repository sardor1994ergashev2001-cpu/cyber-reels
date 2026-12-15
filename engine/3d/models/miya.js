// Miya (hook): haqiqiy inson miyasi aylanadi, ustida signal uchqunlari
import * as B from '/e/brain.js';
export default async({T,G,P})=>{const b=await B.brain();b.scale.setScalar(1.3);b.position.set(0,.15,0);G.add(b);
 B.setSeed(3);const pos=b.cortex.geometry.attributes.position;const sp=[...Array(14)].map((_,i)=>{const o=B.glow(i%2?0x9cf6ff:0xfff3a0,.035);const k=Math.floor(B.rnd()*pos.count);o.position.set(pos.getX(k)*1.02,pos.getY(k)*1.02,pos.getZ(k)*1.02);o.ph=B.rnd();b.add(o);return o});
 return t=>{b.rotation.y=-.6+t*.42;b.rotation.x=.18;b.position.y=.15+.04*Math.sin(t*1.3);sp.forEach(o=>{const p=(t*.8+o.ph)%1;const k=Math.sin(p*Math.PI);o.scale.setScalar(.2+k*1.1);o.halo.material.opacity=.35*k})}}
