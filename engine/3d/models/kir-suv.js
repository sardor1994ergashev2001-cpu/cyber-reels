// 1-qadam: jo'mrakdan shlang orqali suv kiradi, baraban ichida suv sathi ko'tariladi
export default({T,G,P})=>{const w=P.washer();G.add(w);const cs=[0xe8443a,0x2f7fe0,0xf2c230,0x3cbf6a].map(c=>{const o=P.cloth(c);w.drum.add(o);return o});
 const hose=P.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[1.55,1.05,-.2],[1.2,1.15,-.35],[.8,1.0,-.45],[.55,.75,-.45]].map(p=>new T.Vector3(...p))),60,.06,16),P.mat(0xd9dde3,.5));w.add(hose);
 const tap=P.grp(P.box(.18,.3,.18,.04,P.steel(),0,0,0));tap.position.set(1.6,1.05,-.2);w.add(tap);
 const dm=new T.MeshPhysicalMaterial({color:0x58b8ff,roughness:.05,transparent:true,opacity:.9});const drops=[...Array(14)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.035,12,10),dm);o.u=i/14;o.x=(Math.random()-.5)*.2;w.drum.add(o);return o});
 const bub=[...Array(10)].map((_,i)=>{const o=P.mesh(new T.SphereGeometry(.025,10,8),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));o.u=i/10;o.x=(i/10-.5)*.7;w.drum.add(o);return o});
 return t=>{const u=t%6,k=.05+.5*Math.min(1,u/5),lv=-.52+1.04*k;w.water(k);w.drum.spin.rotation.z=.15*Math.sin(t*.8);
  drops.forEach(o=>{const p=(o.u+t*.9)%1;o.position.set(.05+o.x,.45-p*(.45-lv),.2)});bub.forEach(o=>{const p=(o.u+t*.5)%1;o.position.set(o.x,-.5+p*(lv+.5),.3);o.visible=p<.98});
  cs.forEach((o,i)=>{o.position.set(-.27+i*.18,Math.max(-.38,lv-.05)+.04*Math.sin(t*2+i),-.15+.1*i);o.rotation.set(i,t*.4+i,.3*Math.sin(t+i))});
  w.screen.redraw(P.text(k<.5?'SUV...':'SUV ✓','#7dffb0',.6));w.rotation.set(.1,-.3,0);w.position.set(-.25,-.06,0);w.scale.setScalar(.98)}}
