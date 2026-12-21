// "Telefon kamerasi" roligi uchun umumiy: telefon orqa tomoni (kamera bloki), linza, foto chizma
export function phoneBack(T,P,c=0x1c2f55){const g=new T.Group();const body=P.mat(c,.22,.25,{clearcoat:1,clearcoatRoughness:.08});
 g.add(P.box(1.0,2.0,.11,.05,body));g.add(P.box(1.04,2.04,.08,.045,P.steel()));
 const bump=P.box(.6,.62,.06,.12,P.mat(0x0d1118,.15,.4,{clearcoat:1}),-.14,.58,.07);g.add(bump);g.lenses=[];
 for(const[x,y]of[[-.29,.73],[-.29,.43]]){const L=lens(T,P,.115);L.position.set(x,y,.1);g.add(L);g.lenses.push(L)}
 const fl=P.cyl(.045,.03,new T.MeshBasicMaterial({color:0xfff2c4,toneMapped:false}),.02,.73,.11);g.add(fl);g.flash=fl;
 const lg=P.cyl(.022,.02,P.dark(),.02,.48,.105);g.add(lg);return g}
export function lens(T,P,r=.12){const g=new T.Group();g.add(P.cyl(r*1.18,.05,P.steel(),0,0,0));g.add(P.cyl(r,.06,P.mat(0x05070a,.1,.2,{clearcoat:1}),0,0,.006));
 const gl=P.mesh(new T.SphereGeometry(r*.72,32,20),P.mat(0x24407a,.05,.2,{clearcoat:1,clearcoatRoughness:0}));gl.scale.z=.35;gl.position.z=.03;g.add(gl);
 const hl=P.mesh(new T.CircleGeometry(r*.18,20),new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.7}));hl.position.set(-r*.3,r*.3,.06);g.add(hl);return g}
export const photo=(rev=1)=>(x,w,h)=>{const sk=x.createLinearGradient(0,0,0,h*.6);sk.addColorStop(0,'#3d8be0');sk.addColorStop(1,'#bfe4ff');x.fillStyle=sk;x.fillRect(0,0,w,h);
 x.fillStyle='#ffd23d';x.beginPath();x.arc(w*.72,h*.2,w*.11,0,7);x.fill();
 x.fillStyle='#5d6b85';x.beginPath();x.moveTo(0,h*.62);x.lineTo(w*.3,h*.33);x.lineTo(w*.55,h*.6);x.lineTo(w*.78,h*.4);x.lineTo(w,h*.6);x.lineTo(w,h);x.lineTo(0,h);x.fill();
 x.fillStyle='#fff';x.beginPath();x.moveTo(w*.24,h*.39);x.lineTo(w*.3,h*.33);x.lineTo(w*.36,h*.39);x.fill();
 x.fillStyle='#3fa34d';x.fillRect(0,h*.62,w,h*.38);x.fillStyle='#2e7d3a';for(let i=0;i<6;i++){x.beginPath();x.arc(w*(.08+i*.17),h*.66,w*.07,0,7);x.fill()}
 if(rev<1){const n=10,c=Math.ceil(rev*n*n);x.fillStyle='#0c0f14';for(let i=c;i<n*n;i++){const r=Math.floor(i/n),k=i%n;x.fillRect(k*w/n,r*h/n,w/n+1,h/n+1)}}};
