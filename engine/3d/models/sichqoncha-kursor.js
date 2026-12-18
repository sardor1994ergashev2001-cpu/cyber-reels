// 3-qadam: chip rasmlarni taqqoslab siljishni hisoblaydi — ekrandagi kursor xuddi shunday yuradi
export default({T,G,P})=>{let cx=.5,cy=.5;const scr=(x,w,h)=>{x.fillStyle='#1a5fb4';x.fillRect(0,0,w,h);x.fillStyle='rgba(255,255,255,.18)';for(let i=0;i<3;i++)x.fillRect(w*.08,h*(.12+i*.2),w*.16,h*.13);x.fillStyle='#e8edf5';x.fillRect(0,h*.9,w,h*.1);
  const X=cx*w,Y=cy*h,s=w*.075;x.fillStyle='#fff';x.strokeStyle='#111';x.lineWidth=5;x.beginPath();x.moveTo(X,Y);x.lineTo(X,Y+s*1.6);x.lineTo(X+s*.42,Y+s*1.22);x.lineTo(X+s*.75,Y+s*1.9);x.lineTo(X+s*.98,Y+s*1.78);x.lineTo(X+s*.66,Y+s*1.12);x.lineTo(X+s*1.15,Y+s*1.12);x.closePath();x.fill();x.stroke()};
 const lp=P.laptop(scr);lp.scale.setScalar(1.05);lp.position.set(-.35,.1,-.3);lp.rotation.set(.25,0,0);G.add(lp);
 const pad=P.mousePad(1.5,1.0);pad.position.set(.9,-.62,.5);pad.rotation.x=.5;G.add(pad);
 const m=P.mouse(0xe9edf3);m.scale.setScalar(1.05);m.rotation.x=.5;G.add(m);
 const l=P.pill('Siljish → kursor',1.6,.28,'#39ff88');l.position.set(-.55,-1.0,.6);G.add(l);
 return t=>{const a=t*Math.PI/3,dx=Math.sin(a),dy=Math.sin(2*a)*.6;m.position.set(.9+.32*dx,-.48+.15*dy*Math.cos(.5),.5+.28*dy);m.rotation.y=.5-.1*dx;cx=.5+.32*dx;cy=.45+.3*dy;lp.screen.redraw(scr)}}
