// Mars Olimp tog'i (~22 km) va Everest (8,8 km) yonma-yon — Olimp o'sib, ~3 barobar baland bo'ladi
export default({T,G,P})=>{const B=new T.Group();B.position.y=-.82;B.rotation.x=.18;G.add(B);
 const lathe=(pts,col,r=.9)=>{const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(p[0],p[1])),96);const pos=g.attributes.position;for(let i=0;i<pos.count;i++){const x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i);const n=Math.sin(x*13+z*7)*Math.cos(z*11-x*5)*.012;pos.setX(i,x*(1+n*3));pos.setZ(i,z*(1+n*3));pos.setY(i,y+n*.6)}g.computeVertexNormals();return new T.Mesh(g,P.mat(col,r,0,{flatShading:false}))};
 const ol=[];for(let i=0;i<=24;i++){const u=i/24;ol.push([1.35*(1-u*.78),1.6*Math.pow(u,.8)])}ol.push([.22,1.55],[.18,1.5],[0,1.5]);
 const O=lathe(ol,0xb5532c);O.position.x=-.55;O.scale.set(1,1,.7);B.add(O);
 const cl=new T.Mesh(new T.CircleGeometry(1.6,64),P.mat(0x7a2e18,.95));cl.rotation.x=-Math.PI/2;cl.position.y=-.005;cl.scale.set(1.5,1.6,1);B.add(cl);
 const ev=[];for(let i=0;i<=20;i++){const u=i/20;ev.push([.38*(1-u),.55*u])}const E=lathe(ev,0x8a8f99);E.position.set(1.35,0,.2);B.add(E);
 const cap=new T.Mesh(new T.ConeGeometry(.115,.17,40),P.mat(0xffffff,.6));cap.position.set(1.35,.47,.2);B.add(cap);
 const mk=(s,c)=>{const l=P.label(.9,.3,(x,w,h)=>{x.fillStyle=c;x.beginPath();x.roundRect(4,4,w-8,h-8,h*.35);x.fill();x.fillStyle='#fff';x.font=`900 ${h*.55}px Arial`;x.textAlign='center';x.textBaseline='middle';x.fillText(s,w/2,h/2+2)},1);B.add(l);return l};
 const lo=mk('~22 km','#c2410c'),le=mk('8,8 km','#475569');le.position.set(1.35,.85,.2);
 return t=>{const k=.12+.88*P.ease(t,.3,2.6);O.scale.y=k;lo.position.set(-.55,1.6*k+.28,.3);lo.visible=k>.3;B.rotation.y=-.12+.1*Math.sin(t*.7)}}
