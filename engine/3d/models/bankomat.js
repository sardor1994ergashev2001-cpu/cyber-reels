// 1967: birinchi bankomat — ekranda £10, pul chiqadi
export default({T,G,P})=>{const g=new T.Group();const bd=P.mat(0x8f99a6,.35,.7),dk=P.dark();
 g.add(P.box(1.6,2.1,.6,.08,bd,0,0,0),P.box(1.4,.45,.08,.04,P.mat(0x1d4f9a,.35,.2),0,.78,.3));
 const lt=P.label(1.25,.3,P.text('CASH',"#ffffff",.7),1);lt.position.set(0,.78,.345);g.add(lt);
 const sc=P.label(.9,.5,(x,W,H)=>{x.fillStyle='#0b2a18';x.fillRect(0,0,W,H);x.fillStyle='#6dff9a';x.font=`900 ${H*.5}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('£10',W/2,H/2)},1);sc.position.set(0,.22,.31);g.add(P.box(1.02,.62,.04,.02,dk,0,.22,.29),sc);
 for(let r=0;r<3;r++)for(let c=0;c<3;c++)g.add(P.box(.16,.11,.05,.02,P.mat(0xe6e9ee,.3,.5),-.22+c*.22,-.3-r*.15,.31));
 g.add(P.box(1.1,.08,.1,.02,dk,0,-.82,.31));G.add(g);g.position.set(-.35,.05,0);
 const notes=[0,1,2].map(i=>{const n=P.banknote(.95,.45,'#c9b3d9',(x,W,H)=>{x.strokeStyle='#5a3d75';x.lineWidth=8;x.strokeRect(12,12,W-24,H-24);x.fillStyle='#5a3d75';x.font=`900 ${H*.5}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText('10',W/2,H/2)});G.add(n);return n});
 return t=>{g.rotation.y=-.35+.12*Math.sin(t*.7);sc.material.opacity=.85+.15*Math.sin(t*6);
  notes.forEach((n,i)=>{const k=P.ease(t,1.2+i*.45,.9);n.position.set(-.35+0*k+1.4*P.ease(t,2.8+i*.45,1)*1,-.77-.0*k-.25*k+.6*P.ease(t,2.8+i*.45,1)+i*.08*P.ease(t,2.8+i*.45,1),.4+.15*k);n.rotation.set(-1.2+1.2*k,-.35,(i-1)*.1*k);n.visible=t>1.15+i*.45})}}
