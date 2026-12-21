// Hook: aeroport/vokzaldagi ommaviy USB zaryad stansiyasiga ulangan telefon
import {station,batt} from '/e/models/usb-lib.js';
export default({T,G,P})=>{const st=station(T,P);st.position.set(-.95,.15,0);st.rotation.y=.35;G.add(st);
 const ph=P.phone(batt(.2));ph.scale.setScalar(.8);ph.position.set(1.0,.1,.1);ph.rotation.y=-.3;G.add(ph);
 const cb=P.cable([[-1.12,.35,.3],[-.7,-.2,.6],[.1,-.75,.6],[.95,-.95,.35],[1.0,-.72,.15]],0x22262e,0xffd84d,9);G.add(cb);
 const w=P.pill('Xavfsizmi?',1.0,.3,'#ff6b6b');w.position.set(.1,.8,.6);G.add(w);let lk=-1;
 return t=>{const u=t%6;cb.flow(t);const k=Math.round((.2+.5*u/6)*20);if(k!=lk){lk=k;ph.screen.redraw(batt(k/20))}w.scale.setScalar(Math.max(.001,P.ease(u,1.5,.4))*(1+.06*Math.sin(t*8)));G.rotation.y=.06*Math.sin(t*.9)}}
