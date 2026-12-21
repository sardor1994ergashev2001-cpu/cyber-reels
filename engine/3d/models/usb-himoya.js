// Himoya: o'z adapteringizni rozetkaga ulang yoki powerbank
import {batt} from '/e/models/usb-lib.js';
export default({T,G,P})=>{const wall=P.grp(P.box(.8,1.0,.12,.1,P.mat(0xf3f5f8,.35,0,{clearcoat:.5})),P.cyl(.27,.06,P.mat(0xe4e8ee,.3),0,0,.07));wall.position.set(-1.35,.35,-.2);wall.rotation.y=.35;G.add(wall);
 const ad=P.grp(P.box(.38,.42,.28,.07,P.mat(0xffffff,.3,0,{clearcoat:.6})));ad.position.set(-1.28,.35,.05);ad.rotation.y=.35;G.add(ad);
 const ph=P.phone(batt(.3));ph.scale.setScalar(.75);ph.position.set(.35,.12,0);ph.rotation.y=-.25;G.add(ph);
 const cb=P.cable([[-1.2,.13,.2],[-1.0,-.55,.4],[-.3,-.7,.45],[.25,-.85,.3],[.35,-.68,.1]],0x22262e,0xffd84d,8);G.add(cb);
 const sh=P.shield(0x22a565);sh.scale.setScalar(.6);sh.position.set(1.45,.35,.2);G.add(sh);
 const ok=P.label(.6,.6,(x,w,h)=>{x.strokeStyle='#fff';x.lineWidth=w*.12;x.lineCap='round';x.beginPath();x.moveTo(w*.22,h*.52);x.lineTo(w*.42,h*.72);x.lineTo(w*.78,h*.3);x.stroke()},1);ok.position.set(1.45,.35,.42);ok.scale.setScalar(.7);G.add(ok);
 const l=P.pill('O\'z adapteringiz bilan rozetkaga ulang',2.9,.28,'#ffd23d');l.position.set(0,-1.12,.6);G.add(l);let lk=-1;
 return t=>{const u=t%6;cb.flow(t);const k=Math.round((.3+.6*u/6)*20);if(k!=lk){lk=k;ph.screen.redraw(batt(k/20))}sh.rotation.y=.3*Math.sin(t*1.5);ok.rotation.y=sh.rotation.y;const s=.6*(.001+P.ease(u,.6,.5));sh.scale.setScalar(s);ok.scale.setScalar(s/.6*.7)}}
