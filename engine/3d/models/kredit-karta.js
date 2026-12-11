// 1950: birinchi universal karta — aylanuvchi karta va chek
export default({T,G,P})=>{const c=P.card(0x0f3d6e);c.scale.setScalar(1.25);G.add(c);
 const back=P.label(1.5,.95,(x,W,H)=>{x.fillStyle='#0f3d6e';x.fillRect(0,0,W,H);x.fillStyle='#111';x.fillRect(0,H*.12,W,H*.2);x.fillStyle='#eee';x.fillRect(W*.08,H*.45,W*.6,H*.13)});back.rotation.y=Math.PI;back.position.z=-.025;c.add(back);
 const name=P.label(1.3,.13,P.text('1950',"#ffe05c",.8),1);name.position.set(.35,.3,.03);c.add(name);
 const rc=P.banknote(.7,1.0,'#fbfaf5',(x,W,H)=>{x.fillStyle='#555';for(let i=0;i<9;i++)x.fillRect(W*.12,H*(.12+i*.08),W*(i%3?.7:.45),H*.025);x.fillRect(W*.12,H*.86,W*.76,H*.04)});rc.position.set(1.35,-.35,-.3);G.add(rc);
 return t=>{c.rotation.set(.18,t*1.05-.4,.06*Math.sin(t));c.position.set(-.3,.05+.07*Math.sin(t*1.4),0);rc.rotation.set(-.1,-.4+.1*Math.sin(t),.12);rc.position.y=-.35+.05*Math.sin(t*1.2+1)}}
