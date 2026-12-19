// Kaspiy: cho'zinchoq ulkan ko'l (shimoldan janubga ~1 199 km), qirg'oqlar, to'lqinlar va uzunlik o'lchagich
import * as Q from '/e/geo.js';import {fbm} from '/e/space.js';
export default({T,G,P})=>{const A=new T.Group();G.add(A);A.position.y=-.35;A.rotation.x=.55;
 // ko'l shakli: x bo'yicha uzun (ekranda gorizontal), haqiqiy Kaspiy konturiga o'xshash egri
 const cz=x=>.18*Math.sin(x*1.3+.5)+.06*Math.sin(x*3.4);const hw=x=>{const u=(x+1.6)/3.2;if(u<0||u>1)return -1;return .62*Math.pow(Math.sin(Math.PI*u),.7)*(1-.38*Math.exp(-Math.pow((u-.47)/.1,2)))+.03*Math.sin(x*7)};
 const hf=(x,z)=>{const w=hw(x);const d=w<0?9:Math.abs(z-cz(x))/w;return d<1?-.18*(1-d*d):.04*Math.min(1,(d-1)*2)+.07*fbm(x*3,z*3,1)*Math.min(1,(d-1))};
 const land=Q.terrain(4.4,2.4,220,hf,(h,x,z)=>h<-.005?[200,176,130]:Q.ramp([[196,160,104],[170,138,90],[120,140,80],[150,120,80]],fbm(x*4,z*4,6)*1.4-.15+h*3),1);land.scale.z=.6;A.add(land);
 const wg=new T.RingGeometry(.0005,1.95,200,70);wg.rotateX(-Math.PI/2);const wp=wg.attributes.position;
 const wm=P.mat(0x2c8fd8,.08,0,{clearcoat:1,transparent:true,opacity:.9,emissive:0x0b4f8a,emissiveIntensity:.25});const wt=P.mesh(wg,wm,0,-.035,0);wt.scale.z=.6;
 // faqat ko'l ichida ko'rinsin: tashqi uchlarini pastga tushiramiz
 const base=[];for(let i=0;i<wp.count;i++){const x=wp.getX(i),z=wp.getZ(i);const w=hw(x);base.push(true)}A.add(wt);
 const ruler=new T.Group();const rm=new T.MeshBasicMaterial({color:0xffd23d,toneMapped:false});ruler.add(P.mesh(new T.BoxGeometry(3.2,.025,.025),rm));
 for(const s of[-1,1]){const c=P.mesh(new T.ConeGeometry(.06,.14,16),rm,s*1.62,0,0);c.rotation.z=-s*Math.PI/2;ruler.add(c)}
 const lb=P.pill('1 199 km',.95,.28);lb.position.set(0,.2,0);ruler.add(lb);ruler.position.set(0,.62,0);G.add(ruler);
 return t=>{A.rotation.y=.15*Math.sin(t*.45);for(let i=0;i<wp.count;i++)if(base[i]){const x=wp.getX(i),z=wp.getZ(i);wp.setY(i,.012*Math.sin(x*14+t*3)+.008*Math.sin(z*19-t*2.3))}wp.needsUpdate=true;wg.computeVertexNormals();
  const k=P.ease(t,.5,1.2);ruler.scale.x=Math.max(.001,k);lb.scale.x=k>0?1/Math.max(.001,k):1;lb.material.opacity=k;ruler.position.y=.62+.02*Math.sin(t*1.5)}}
