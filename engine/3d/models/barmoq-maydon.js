// Barmoq yaqinlashganda elektr maydon chiziqlari barmoqqa buriladi
export default({T,G,P})=>{const A=new T.Group();G.add(A);const base=P.box(3.3,.1,1.5,.04,P.mat(0x18305e,.3,.2));base.position.y=-.82;const gl=P.box(3.3,.05,1.5,.02,P.mat(0xbfe8ff,.05,0,{transparent:true,opacity:.35}),0,-.64,0);A.add(base,gl);
 const xs=[-1.3,-.78,-.26,.26,.78,1.3];const el=xs.map((x,i)=>{const c=i%2?0x35e0ff:0xffc21f;const m=P.box(.26,.06,1.4,.02,new T.MeshStandardMaterial({color:c,emissive:c,emissiveIntensity:.4,roughness:.3}),x,-.74,0);A.add(m);return m});
 const N=26,L=[];for(let i=0;i<5;i++)for(let k=0;k<3;k++){const dots=[...Array(N)].map(()=>{const o=P.mesh(new T.SphereGeometry(.022,10,8),new T.MeshBasicMaterial({color:0x9cf6ff,toneMapped:false}));A.add(o);return o});L.push({i,k,dots})}
 const h=P.hand();h.rotation.z=Math.PI;h.rotation.y=0;h.scale.setScalar(.95);A.add(h);
 return t=>{const d=P.ease(t,.8,1)-P.ease(t,5.1,.8);const ty=-.6+(1-d)*.75;h.position.set(.0,ty,.35);h.rotation.z=Math.PI-.5;
  L.forEach(({i,k,dots})=>{const a=xs[i],b=xs[i+1],near=Math.max(0,1-Math.abs((a+b)/2)/1.1)*d;dots.forEach((o,j)=>{const q=((j/N)+t*.12)%1,x=a+(b-a)*q,y=-.6+Math.sin(q*Math.PI)*(.18+k*.2);const tx=.0,tyy=ty+.1,w=near*Math.sin(q*Math.PI)*.75;o.position.set(x+(tx-x)*w,y+(tyy-y)*w,.4);o.material.color.setHex(near>.35?0xff6b4a:0x9cf6ff)})});
  el.forEach((m,i)=>m.material.emissiveIntensity=.35+(Math.abs(xs[i])<.5?d*(1.2+.5*Math.sin(t*9)):0));A.rotation.set(.16,.18*Math.sin(t*1.05),0)}}
