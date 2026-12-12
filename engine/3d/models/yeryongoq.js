// Yeryong'oq — yong'oq emas, dukkakli; yer ostida pishadi: tuproq kesimi, ustida o'simlik, ostida po'choqlar
export default({T,G,P})=>{
 const soil=new T.Group();const sm=P.mat(0x6b4426,.95);soil.add(P.box(3.4,1.15,.9,.06,sm,0,-.55,-.2));
 const top=P.box(3.45,.1,.95,.04,P.mat(0x4f311a,.95),0,.04,-.2);soil.add(top);
 for(let i=0;i<40;i++){const r=P.mesh(new T.SphereGeometry(.02+.03*((i*37)%7)/7,8,6),P.mat(0x8a6a4a,.9),-1.6+((i*53)%100)/100*3.2,-1.05+((i*29)%100)/100*.95,.26);soil.add(r)}
 const plant=new T.Group();const lm=P.mat(0x3e9a32,.5,0,{side:T.DoubleSide}),stm=P.mat(0x4a8a2a,.6);
 const stems=[[-.9,.5],[0,.7],[.9,.5]];for(const[x,hh]of stems){const st=P.mesh(new T.CylinderGeometry(.025,.035,hh,10),stm,x,.05+hh/2,0);plant.add(st);
  for(let k=0;k<4;k++){const lf=P.mesh(new T.SphereGeometry(.13,16,10),lm,x+(k%2?.14:-.14),.2+hh*.25*k/1.2+.18,.0);lf.scale.set(1,.55,.25);lf.rotation.z=(k%2?-.5:.5);plant.add(lf)}
  const fl=P.mesh(new T.SphereGeometry(.05,12,10),P.mat(0xffd21f,.5),x+.05,.1+hh,0);plant.add(fl)}
 const pods=[];const pm=P.mat(0xbfa070,.7);for(const[x,y,r]of[[-1.1,-.55,.4],[-.6,-.75,-.3],[-.1,-.45,.2],[.35,-.8,-.5],[.85,-.55,.5],[1.3,-.75,-.2]]){
  const peg=P.mesh(new T.CylinderGeometry(.012,.012,Math.abs(y)+.05,6),pm,x,y/2+.02,.3);plant.add(peg);const pd=P.peanutPod(.55);pd.position.set(x,y,.32);pd.rotation.z=r;pods.push(pd);plant.add(pd)}
 const g=new T.Group();g.add(soil,plant);g.position.y=.15;g.rotation.x=.12;G.add(g);
 return t=>{g.rotation.y=.18*Math.sin(t*.6);pods.forEach((p,i)=>{const k=P.ease(t,.3+i*.25,.6);p.scale.setScalar(.55*(.3+.7*k));p.rotation.y=.3*Math.sin(t*1.2+i)});
  plant.children.forEach((c,i)=>{if(c.geometry&&c.geometry.type==='SphereGeometry'&&c.position.y>0)c.rotation.y=.2*Math.sin(t*2+i)})}}
