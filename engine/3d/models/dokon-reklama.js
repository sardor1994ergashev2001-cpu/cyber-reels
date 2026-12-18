// 1-qadam: reklama — haddan tashqari arzon narx, "faqat bugun" bilan shoshiltiradi
import {shopScr} from '/e/models/dokon-lib.js';
export default({T,G,P})=>{const ph=P.phone(shopScr());ph.scale.setScalar(.88);ph.position.set(.55,0,0);G.add(ph);
 const tags=['-70%','-80%','-90%'].map((s,i)=>{const l=P.pill(s,.8,.32,'#fff','rgba(225,29,46,.95)');G.add(l);return l});
 const clk=new T.Group();clk.add(P.cyl(.38,.12,P.mat(0xf3f5f8,.3,.2,{clearcoat:1})));const face=P.label(.66,.66,(x,w,h)=>{x.fillStyle='#fff';x.beginPath();x.arc(w/2,h/2,w*.48,0,7);x.fill();x.strokeStyle='#111';x.lineWidth=8;for(let i=0;i<12;i++){const a=i*Math.PI/6;x.beginPath();x.moveTo(w/2+Math.cos(a)*w*.38,h/2+Math.sin(a)*h*.38);x.lineTo(w/2+Math.cos(a)*w*.44,h/2+Math.sin(a)*h*.44);x.stroke()}});face.position.z=.065;clk.add(face);
 const hm=P.mat(0xe11d2e,.4),hd=P.box(.04,.28,.02,.01,hm);hd.geometry.translate(0,.12,0);hd.position.z=.08;clk.add(hd);clk.position.set(-1.05,.6,.1);clk.rotation.y=.4;G.add(clk);
 const l=P.pill('"Faqat bugun!" — shoshiltiradi',2.4,.28,'#ffd23d');l.position.set(-.05,-1.02,.6);G.add(l);
 return t=>{tags.forEach((o,i)=>{const f=(t*.3+i/3)%1;o.position.set(-1.05+.3*Math.sin(i*2+t),-.75+.95*f,.3);o.scale.setScalar(Math.max(.001,Math.sin(f*Math.PI)))});hd.rotation.z=-t*4;clk.position.y=.6+.04*Math.sin(t*6);ph.rotation.y=-.25+.08*Math.sin(t*.8)}}
