// "Bluetooth qanday ishlaydi" roligi uchun umumiy: simsiz quloqchin, g'ilof, telefon ekranlari, to'lqin yoylari
// earbud(T,P,cut): oq yaltiroq quloqchin (bosh + oyoqcha + silikon uchlik). cut=1 -> shaffof qobiq, ichida chip, batareya, dinamik
export function earbud(T,P,cut=0){const g=new T.Group();
 const sm=P.mat(0xf7f8fa,.18,0,{clearcoat:1,clearcoatRoughness:.06,transparent:!!cut,opacity:cut?.25:1,depthWrite:!cut});
 const hd=P.mesh(new T.SphereGeometry(.42,64,48),sm);hd.scale.set(1,.92,.9);g.add(hd);
 const st=P.mesh(new T.CapsuleGeometry(.12,.95,12,32),sm,.12,-.68,-.02);st.rotation.z=.17;g.add(st);
 const tip=P.mesh(new T.SphereGeometry(.24,48,32),P.mat(0xdfe3e8,.6,0,{sheen:.6,transparent:!!cut,opacity:cut?.45:1}),-.08,.05,.36);tip.scale.set(1,1,.7);g.add(tip);
 const gr=P.mesh(new T.CircleGeometry(.13,32),P.mat(0x2a2f37,.5,.4),.2,.02,.37);gr.rotation.y=.4;if(!cut)g.add(gr);
 const mic=P.mesh(new T.CircleGeometry(.06,24),P.mat(0x9aa3ad,.3,.9),.21,-1.2,.1);g.add(mic);
 const led=P.mesh(new T.SphereGeometry(.03,16,12),new T.MeshBasicMaterial({color:0x39b6ff,toneMapped:false}),.3,.2,.3);g.add(led);g.led=led;
 if(cut){const ch=P.chip('BT',5);ch.scale.setScalar(.3);ch.position.set(.05,-.05,0);g.add(ch);g.chipObj=ch;
  const bat=P.mesh(new T.CylinderGeometry(.08,.08,.45,32),P.mat(0x2b9a4a,.35,.2,{clearcoat:.8}),.12,-.62,0);bat.rotation.z=.17;g.add(bat);
  const dr=new T.Group();dr.position.set(-.06,.04,.26);const rim=P.mesh(new T.TorusGeometry(.17,.025,12,40),P.steel());const mem=P.mesh(new T.CircleGeometry(.16,40),P.mat(0xe0a526,.35,.6,{side:T.DoubleSide}));dr.add(rim,mem);dr.rotation.y=-.2;g.add(dr);g.driver=dr;g.mem=mem}
 return g}
// g'ilof (zaryad qutisi)
export function budCase(T,P){const g=new T.Group(),m=P.mat(0xf7f8fa,.2,0,{clearcoat:1,clearcoatRoughness:.08});
 g.add(P.box(1.3,.62,.62,.28,m,0,0,0));const lid=new T.Group();lid.position.set(0,.31,-.31);lid.add(P.box(1.3,.3,.62,.14,m,0,.12,.31));g.add(lid);g.lid=lid;
 g.add(P.mesh(new T.SphereGeometry(.035,16,12),new T.MeshBasicMaterial({color:0x39ff88,toneMapped:false}),0,-.05,.32));return g}
// to'lqin yoylari: n ta yoy, a dan b ga harakatlanadi. upd(t, a:Vector3, b:Vector3, k(0..1) kuch)
export function waves(T,P,G,n=6,col=0x5ee7ff){const os=[...Array(n)].map(()=>{const m=new T.MeshBasicMaterial({color:col,transparent:true,toneMapped:false,depthWrite:false,side:T.DoubleSide});const o=P.mesh(new T.TorusGeometry(.32,.03,10,48,Math.PI*.7),m);G.add(o);return o});
 return (t,a,b,k=1,sp=.5,cut=1)=>{const d=new T.Vector3().subVectors(b,a),ang=Math.atan2(d.y,d.x);os.forEach((o,i)=>{const f=((t*sp)+i/n)%1;o.visible=f<cut;o.position.copy(a).addScaledVector(d,f);o.rotation.set(0,0,ang-Math.PI*.35);const s=.5+.9*f;o.scale.setScalar(s);o.material.opacity=k*Math.sin(Math.PI*f)})}}
// telefon ekrani: musiqa pleyeri
export const player=(k=0,sub='Bluetooth: ulangan')=>(x,w,h)=>{const gr=x.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#1d2b64');gr.addColorStop(1,'#0b1020');x.fillStyle=gr;x.beginPath();x.roundRect(0,0,w,h,50);x.fill();
 const s=w*.62,cx=w/2,cy=h*.3;const g2=x.createLinearGradient(cx-s/2,cy-s/2,cx+s/2,cy+s/2);g2.addColorStop(0,'#ff6bb5');g2.addColorStop(1,'#5ee7ff');x.fillStyle=g2;x.beginPath();x.roundRect(cx-s/2,cy-s/2,s,s,40);x.fill();
 x.fillStyle='#fff';x.font='900 '+s*.55+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('♪',cx,cy+10);
 x.font='800 54px Arial';x.fillText('Musiqa',cx,h*.56);x.fillStyle='#5ee7ff';x.font='700 38px Arial';x.fillText(sub,cx,h*.62);
 x.fillStyle='rgba(255,255,255,.25)';x.fillRect(w*.12,h*.7,w*.76,10);x.fillStyle='#fff';x.fillRect(w*.12,h*.7,w*.76*k,10);x.beginPath();x.arc(w*.12+w*.76*k,h*.7+5,18,0,7);x.fill();
 x.beginPath();x.moveTo(cx-30,h*.79);x.lineTo(cx-30,h*.87);x.lineTo(cx+40,h*.83);x.closePath();x.fill();
 for(const dx of[-1,1]){x.fillRect(cx+dx*170-6,h*.8,12,h*.06)}};
