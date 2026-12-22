// 2-qadam: "himoya uchun" ilova o'rnatishni so'raydi — ekranni ulashishga ruxsat so'rovi
import {scr} from '/e/models/usb-lib.js';
export default({T,G,P})=>{const s=k=>scr([['"Himoya" ilovasi\no\'rnatilmoqda...','#fff','#111','700 50px Arial'],['Ekraningizni\nulashish va boshqarishga\nruxsat berasizmi?','#fff3c4','#111','800 46px Arial'],['Ruxsat berish',k?'#e5383b':'#1f6fd6','#fff','800 54px Arial'],['Rad etish','#d9dee6','#111','800 54px Arial']],'Ruxsat so\'rovi','#5b6472');
 const ph=P.phone(s(0));ph.scale.setScalar(.95);ph.position.set(-.45,.12,0);ph.rotation.y=.25;G.add(ph);
 const hd=P.hand(0x8a1a22);hd.scale.setScalar(.42);G.add(hd);
 const bar=P.label(1.0,.16,(x,w,h)=>{},1);
 const ap=P.box(.5,.5,.12,.12,P.mat(0xe5383b,.3,.1,{clearcoat:1}),1.25,.55,0);G.add(ap);const al=P.label(.4,.4,(x,w,h)=>{x.fillStyle='#fff';x.font='900 '+h*.7+'px Arial';x.textAlign='center';x.textBaseline='middle';x.fillText('⇄',w/2,h/2+4)},1);al.position.set(1.25,.55,.07);G.add(al);
 const tag=P.pill('Ekran firibgarga ochiladi',2.1,.28,'#ff6b6b');tag.position.set(.6,1.05,.5);G.add(tag);
 const l=P.pill('Begona ilova o\'rnatmang',2.1,.28,'#ffd23d');l.position.set(0,-1.05,.6);G.add(l);let lk=-1;
 return t=>{const u=t%6,k=P.ease(u,.6,1.0);hd.position.set(1.0-1.0*k,-.4+.4*k,.5);hd.rotation.z=1.0;const on=u>1.7?1:0;if(on!=lk){lk=on;ph.screen.redraw(s(on))}
  ap.rotation.y=.5*Math.sin(t*1.5);al.rotation.y=ap.rotation.y;tag.scale.setScalar(Math.max(.001,P.ease(u,1.9,.4)));l.scale.setScalar(Math.max(.001,P.ease(u,.3,.4)))}}
