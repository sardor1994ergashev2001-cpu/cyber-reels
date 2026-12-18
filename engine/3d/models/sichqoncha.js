// Hook: optik kompyuter sichqonchasi gilamchada — ostidan qizil nur
export default({T,G,P})=>{const pad=P.mousePad(3.0,1.9);pad.position.set(0,-.55,0);pad.rotation.x=.55;G.add(pad);
 const m=P.mouse(0x2b3040);m.scale.setScalar(1.9);m.position.set(0,-.3,.1);m.rotation.x=.6;G.add(m);
 const gm=new T.MeshBasicMaterial({color:0xff2a2a,transparent:true,opacity:.55,toneMapped:false,depthWrite:false});const gl=P.mesh(new T.CircleGeometry(1,48),gm);gl.rotation.x=-Math.PI/2;const gp=new T.Group();gp.add(gl);gp.position.set(0,-.52,0);gp.rotation.x=.55;G.add(gp);
 return t=>{const s=Math.sin(t*Math.PI/3);m.rotation.y=.55+.35*s;m.position.x=.25*s;gp.position.x=m.position.x;gl.scale.set(.55,.75,1);gm.opacity=.35+.2*Math.abs(Math.sin(t*4));m.wheel.rotation.x=t*3}}
