// Yer yuzasi buyumlari: terrain (relyef), slab (kesim bloki), mountain (qorli tog'), drop (tomchi), snow (qor parchalari)
import * as T from 'three';
import {fbm} from '/e/space.js';
export const lin=k=>[Math.pow(k[0]/255,2.2),Math.pow(k[1]/255,2.2),Math.pow(k[2]/255,2.2)];
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
export const ramp=(st,t)=>{t=cl(t)*(st.length-1);const i=Math.min(st.length-2,Math.floor(t));return mix(st[i],st[i+1],t-i)};
// relyef: hf(x,z)->balandlik, cf(h,x,z,slope)->[r,g,b] 0..255
export function terrain(w,d,seg,hf,cf,round=0){const g=round?new T.RingGeometry(.0005,w/2,Math.round(seg*1.2),Math.round(seg/2)):new T.PlaneGeometry(w,d,seg,seg);g.rotateX(-Math.PI/2);const p=g.attributes.position,c=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,hf(x,z))}g.computeVertexNormals();const n=g.attributes.normal;
 for(let i=0;i<p.count;i++){c.push(...lin(cf(p.getY(i),p.getX(i),p.getZ(i),1-n.getY(i))))}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));return new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.92}))}
// qorli tog' (Everest uslubida): r radius, h balandlik
export function mountain(r=1.2,h=1.4,seed=0,seg=150){return terrain(r*2.4,r*2.4,seg,(x,z)=>{const q=Math.hypot(x,z)/r;const ang=Math.atan2(z,x);
  const ridge=1+.28*Math.sin(ang*3+seed)+.12*Math.sin(ang*7+seed*2);const base=Math.exp(-Math.pow(q*ridge,1.6)*2.6);
  const n=fbm(x*3+seed,z*3,seed*.7+1,5),rn=1-Math.abs(fbm(x*6,z*6+seed,2.3,4)*2-1);
  const e=Math.max(0,1-Math.pow(q/1.18,6));return (base*h+(n-.5)*.22*h*base+rn*.08*h*base+.02)*e},
 (y,x,z,s)=>{const t=y/h;const n=fbm(x*9,z*9,3,3);if(t>.62+n*.2-s*.1&&s<.62)return mix([228,234,244],[252,253,255],n);
  if(t<.07)return mix([92,104,64],[120,116,84],n);return ramp([[58,52,48],[84,76,70],[112,104,98],[150,144,140]],t*1.1+n*.35-s*.15)},1)}
// kesim bloki: profil yf(x) ustki chiziq, x a..b, pastki y0, chuqurlik d; ranglar balandlikka qarab
export function slab(a,b,yf,y0,d,cols,n=160){const s=new T.Shape();s.moveTo(a,y0);for(let i=0;i<=n;i++){const x=a+(b-a)*i/n;s.lineTo(x,yf(x))}s.lineTo(b,y0);s.lineTo(a,y0);
 const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:4});g.translate(0,0,-d/2);g.computeVertexNormals();const p=g.attributes.position,c=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);const top=yf(x)-y<.04;c.push(...lin(cols(y,x,z,top)))}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));return new T.Mesh(g,new T.MeshStandardMaterial({vertexColors:true,roughness:.9}))}
// suv qatlami: profil tagida (yf) va sath (top) orasida
export function water(a,b,yf,top,d,col=0x1f8fe0,op=.55){const s=new T.Shape();s.moveTo(a,top);s.lineTo(b,top);for(let i=0;i<=160;i++){const x=b-(b-a)*i/160;s.lineTo(x,Math.min(top,yf(x)))}s.lineTo(a,top);
 const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false});g.translate(0,0,-d/2);return new T.Mesh(g,new T.MeshPhysicalMaterial({color:col,roughness:.08,transparent:true,opacity:op,clearcoat:1,depthWrite:false,emissive:col,emissiveIntensity:.45}))}
// tomchi
export function drop(r,mat){const q=[];for(let i=0;i<=60;i++){const u=i/60;let y,w;if(u<.5){const a=u/.5*Math.PI/2;y=-r*Math.cos(a);w=r*Math.sin(a)}else{const v=(u-.5)/.5;y=v*1.7*r;w=r*Math.pow(Math.cos(v*Math.PI/2),1.25)}q.push(new T.Vector2(Math.max(.0001,w),y))}
 return new T.Mesh(new T.LatheGeometry(q,64),mat)}
// qor/muz parchalari
export function flakes(G,n,box,size=.025,col=0xffffff){const L=[];for(let i=0;i<n;i++){const m=new T.Mesh(new T.OctahedronGeometry(size*(.6+Math.random()*.8)),new T.MeshStandardMaterial({color:col,roughness:.3,emissive:0xbfe6ff,emissiveIntensity:.35}));m.u=[Math.random(),Math.random(),Math.random(),Math.random()];G.add(m);L.push(m)}
 return t=>L.forEach(m=>{const[a,b,c,s]=m.u;m.position.set(box[0]+(box[1]-box[0])*a+.05*Math.sin(t*1.3+s*9),box[3]-((b*(box[3]-box[2])+t*(.25+.2*s))%(box[3]-box[2])),box[4]+(box[5]-box[4])*c);m.rotation.set(t*2+s*5,t*1.4,s*3)})}
