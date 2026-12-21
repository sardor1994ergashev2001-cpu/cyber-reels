// 1-qadam: USB kabel orqali tok ham, ma'lumot ham o'tadi (ikki yo'nalish)
import {batt} from '/e/models/usb-lib.js';
export default({T,G,P})=>{const ph=P.phone(batt(.5));ph.scale.setScalar(.75);ph.position.set(1.25,.15,0);ph.rotation.y=-.35;G.add(ph);
 const port=P.grp(P.box(.7,.9,.3,.06,P.mat(0x2b3442,.35,.55)),P.box(.36,.15,.04,.02,P.steel(),0,0,.16));port.position.set(-1.45,.2,0);port.rotation.y=.4;G.add(port);
 const cb=P.cable([[-1.35,.2,.25],[-.8,.55,.4],[0,-.35,.45],[.7,-.45,.3],[1.2,-.62,.1]],0x22262e,0xffd84d,8);G.add(cb);
 const pk=[...Array(6)].map(()=>{const o=P.packet('01',"#ff4d4d","#fff");o.scale.setScalar(.45);G.add(o);return o});
 const a=P.pill('⚡ Tok',.8,.26,'#ffd23d');a.position.set(-.25,.75,.5);G.add(a);const b=P.pill('Ma\'lumot',1.0,.26,'#ff8a8a');b.position.set(-.9,-.35,.6);G.add(b);
 const l=P.pill('Bitta simdan tok ham, ma\'lumot ham o\'tadi',3.0,.28,'#ffd23d');l.position.set(0,-1.12,.6);G.add(l);
 return t=>{cb.flow(t);pk.forEach((o,i)=>{const k=1-((t*.3+i/6)%1);const p=cb.curve.getPoint(k);o.position.set(p.x,p.y+.12,p.z+.1)});G.rotation.y=.05*Math.sin(t*.9)}}
