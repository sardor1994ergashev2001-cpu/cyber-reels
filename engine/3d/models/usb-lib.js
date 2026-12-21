// "Ommaviy USB zaryad" roligi uchun umumiy: zaryad stansiyasi, telefon ekranlari
export function station(T,P,glass=0){const g=new T.Group();const bm=P.mat(0x2b3442,.35,.55,{transparent:true,opacity:glass?.35:1,depthWrite:!glass});
 g.add(P.box(1.3,1.7,.5,.08,bm));const hd=P.label(1.2,.32,(x,w,h)=>{x.fillStyle='#1fbf6a';x.beginPath();x.roundRect(0,0,w,h,24);x.fill();x.fillStyle='#fff';x.font='900 '+h*.55+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('⚡ ZARYAD',w/2,h/2+3)},1);hd.position.set(0,.62,.26);g.add(hd);
 g.ports=[];for(let i=0;i<4;i++){const y=.22-i*.27;const pt=P.grp(P.box(.36,.15,.04,.02,P.steel()),P.box(.28,.07,.03,.01,P.mat(0x06080b,.6),0,0,.02));pt.position.set(-.25,y,.26);g.add(pt);g.ports.push(pt);
  const led=P.mesh(new T.CircleGeometry(.04,16),new T.MeshBasicMaterial({color:0x3dff8a,toneMapped:false}));led.position.set(.25,y,.26);g.add(led)}
 return g}
export const scr=(lines,head='Telefon',hc='#1f6fd6')=>(x,w,h)=>{x.fillStyle='#eef1f6';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();x.fillStyle=hc;x.fillRect(0,0,w,h*.12);x.fillStyle='#fff';x.font='800 50px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(head,w/2,h*.07);
 let y=h*.17;for(const[s,bg,fg,f]of lines){x.font=f||'700 52px Arial';const ls=s.split('\n');let fs=parseInt(x.font.match(/(\d+)px/)[1]);const mw=Math.max(...ls.map(l=>x.measureText(l).width));if(mw>w*.8){fs=Math.floor(fs*w*.8/mw);x.font=x.font.replace(/\d+px/,fs+'px')}
  const lh=fs*1.25,bh=ls.length*lh+34;x.fillStyle=bg||'#fff';x.beginPath();x.roundRect(w*.06,y,w*.88,bh,28);x.fill();x.fillStyle=fg||'#111';x.textAlign='center';ls.forEach((l,i)=>x.fillText(l,w/2,y+17+lh*.55+i*lh));y+=bh+26}};
export const batt=k=>(x,w,h)=>{x.fillStyle='#0d1117';x.beginPath();x.roundRect(0,0,w,h,50);x.fill();const bw=w*.5,bh=h*.42,bx=(w-bw)/2,by=h*.22;x.strokeStyle='#fff';x.lineWidth=14;x.beginPath();x.roundRect(bx,by,bw,bh,26);x.stroke();x.fillStyle='#fff';x.fillRect(w/2-bw*.2,by-30,bw*.4,26);
 const f=bh-36;x.fillStyle='#3dff8a';x.fillRect(bx+18,by+18+f*(1-k),bw-36,f*k);x.fillStyle='#fff';x.font='900 120px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText(Math.round(k*100)+'%',w/2,h*.76)};
