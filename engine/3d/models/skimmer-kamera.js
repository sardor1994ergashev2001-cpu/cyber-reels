// 2-qadam: tugmalar ustidagi yashirin kamera PIN kodni yozib oladi
export default({T,G,P})=>{const R=new T.Group();R.rotation.set(.45,-.3,0);R.position.set(-.2,.12,0);R.scale.setScalar(.85);G.add(R);
 R.add(P.box(2.0,1.5,.2,.08,P.mat(0x4a5563,.35,.6,{clearcoat:.4}),0,0,-.12));const keys=[];
 const d=['1','2','3','4','5','6','7','8','9','*','0','#'];d.forEach((s,i)=>{const r=Math.floor(i/3),c=i%3;const k=P.box(.4,.26,.1,.04,P.mat(0xe8ebf0,.3,.6),-.5+c*.48,.35-r*.32,0);const lb=P.label(.3,.2,P.text(s,'#1b1f27',.8));lb.position.z=.055;k.add(lb);R.add(k);keys.push(k)});
 const cam=P.box(1.8,.14,.3,.05,P.mat(0x5a6472,.4,.5),0,.9,.15);R.add(cam);const lens=P.mesh(new T.SphereGeometry(.045,16,12),new T.MeshBasicMaterial({color:0xff2020,toneMapped:false}),.0,.83,.3);R.add(lens);
 const cm=new T.MeshBasicMaterial({color:0xff3030,transparent:true,opacity:.18,toneMapped:false,depthWrite:false,side:T.DoubleSide});const cone=P.mesh(new T.ConeGeometry(.75,.9,40,1,true),cm,0,.4,.25);R.add(cone);
 const h=P.hand(0x2c6e49);h.scale.setScalar(.4);R.add(h);
 const pin=P.label(1.3,.36,()=>{},1);pin.position.set(1.0,1.02,.5);G.add(pin);const seq=[1,5,9,4];let lp=-1;
 const l=P.pill('Kamera PIN kodni yozib oladi',2.3,.28,'#ff6b6b');l.position.set(0,-1.02,.6);G.add(l);
 return t=>{const u=t%6,s=Math.min(3,Math.floor(u/1.3)),ph=(u%1.3)/1.3;const kk=keys[seq[s]-1];const p=Math.sin(Math.min(1,ph*1.6)*Math.PI);
  h.position.set(kk.position.x+.04,kk.position.y-.02,.14+.25*(1-p));keys.forEach(k=>k.position.z=0);kk.position.z=-.04*p;
  const n=Math.min(4,Math.floor(u/1.3+.4));if(n!==lp){lp=n;pin.redraw((x,w,hh)=>{x.fillStyle='rgba(10,14,20,.9)';x.beginPath();x.roundRect(4,4,w-8,hh-8,hh/2-4);x.fill();x.fillStyle='#ff5a5a';x.font='900 '+hh*.55+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('PIN: '+[1,5,9,4].slice(0,n).join('')+'_'.repeat(4-n),w/2,hh/2+3)})}
  cm.opacity=.12+.1*Math.abs(Math.sin(t*3))}}
