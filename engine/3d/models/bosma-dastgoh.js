// Gutenberg uslubidagi vintli bosma dastgoh sahifa chop etadi
export default({T,G,P})=>{const p=P.press();p.scale.setScalar(.78);p.position.set(-.4,.05,0);G.add(p);
 const pg=(k)=>(x,w,h)=>{x.fillStyle='#f6eedb';x.fillRect(0,0,w,h);x.fillStyle='#1a140c';const n=8;for(let c=0;c<2;c++)for(let i=0;i<n;i++){if(i/n>k)break;const L=(i===0)?.55:.92-.15*((i*7+c*3)%4)/3;x.fillRect(w*(.07+c*.47),h*(.12+i*.1),w*.4*L,h*.045)}x.fillStyle='#a3241c';if(k>0)x.fillRect(w*.07,h*.12,h*.09,h*.09)};
 const books=new T.Group();[0x7a1f1a,0x1f3d6b,0x5a3a14].forEach((c,i)=>{const b=P.box(.62,.13,.44,.02,P.mat(c,.6),0,i*.135,0);const pgs=P.box(.58,.1,.4,.01,P.mat(0xf3ead2,.8),.03,i*.135,.0);books.add(b,pgs)});books.position.set(1.35,-.62,.2);books.rotation.y=-.4;G.add(books);
 let done=0;
 return t=>{const k=P.ease(t,.8,.7)-P.ease(t,2.4,.7);p.set(k);const pr=Math.min(1,Math.max(0,(t-1.5)/1.2));p.paper.redraw(pg(t<1.5?0:pr));p.rotation.set(.32,-.5+.12*Math.sin(t*Math.PI/3),0);books.position.y=-.62+.02*Math.sin(t*2)}}
