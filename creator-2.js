function hairBack(c,S,hc){
 const st=S.hair;
 if(st===4){ellP(c,HX,112,102,100);c.fillStyle=hairGrad(c,hc);c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=2;c.stroke();
  const r=rng(7);c.fillStyle=shade(hc,.2);c.globalAlpha=.22;
  for(let i=0;i<80;i++){const a=r()*6.28,d=Math.sqrt(r())*92;ellP(c,HX+Math.cos(a)*d,112+Math.sin(a)*d*.95,4+r()*4,4+r()*4);c.fill()}c.globalAlpha=1}
 if(st===16){taper(c,bez([HX+34,66],[HX+128,60],[HX+104,230],26),28,8,hc,null)}
 if(st===9||st===10){ellP(c,HX,170,st===10?86:76,88);c.fillStyle=shade(hc,-.35);c.fill()}
}
function hairFront(c,S,hc,skin){
 const st=S.hair,r=rng(11),G=hairGrad(c,hc);
 switch(st){
 case 0:break;
 case 1:capFill(c,124,3,hc);sideburns(c,hc);break;
 case 2:capFill(c,124,3,hc);sideburns(c,hc);
  c.save();hairPath(c,124,3);c.clip();ellP(c,HX,HY,HRX+3,HRY+3);c.clip();
  c.strokeStyle=rgba(shade(hc,.45),.5);c.lineWidth=1.3;
  for(let i=1;i<=10;i++){c.beginPath();c.ellipse(HX,104,i*8.5,i*5.8,0,0,Math.PI*2);c.stroke()}
  c.restore();break;
 case 3:capFill(c,124,3,hc);sideburns(c,hc);rr(c,134,44,92,92,20);c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=2;c.stroke();
  c.strokeStyle=rgba(shade(hc,.4),.28);c.lineWidth=1;
  for(let i=1;i<6;i++){c.beginPath();c.moveTo(134+i*15,50);c.lineTo(134+i*15,130);c.stroke()}break;
 case 4:capFill(c,130,8,hc);c.fillStyle=shade(hc,.2);c.globalAlpha=.22;
  for(let i=0;i<34;i++){const x=HX-60+r()*120,y=70+r()*55;if(y<topY(x)+10||y<110){ellP(c,x,y,5,5);c.fill()}}c.globalAlpha=1;break;
 case 5:capFill(c,128,6,hc);
  for(const [rad,step] of [[62,.2],[48,.26],[34,.36],[20,.6]]){
   for(let a=Math.PI*1.03;a<Math.PI*1.98;a+=step){const x=HX+Math.cos(a)*rad,y=124+Math.sin(a)*rad*1.05;
    ellP(c,x,y,11,11);c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.5);c.lineWidth=1.3;c.stroke();
    ellP(c,x-3,y-3,4,3);c.fillStyle=rgba(shade(hc,.55),.4);c.fill()}}
  break;
 case 6:capFill(c,126,4,hc);
  for(let i=0;i<9;i++){const x=HX+(i-4)*13.5,top=64+Math.abs(i-4)*9;
   rr(c,x-6,top,12,126-top,6);c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=1.3;c.stroke();c.strokeStyle=rgba(shade(hc,.4),.5);c.lineWidth=1.1;
   for(let y=top+6;y<122;y+=7){c.beginPath();c.moveTo(x-6,y);c.lineTo(x+6,y+4);c.stroke()}}
  break;
 case 7:case 8:{
  c.save();hairPath(c,126,2);c.clip();ellP(c,HX,HY,HRX+2,HRY+2);c.fillStyle=shade(skin,-.3);c.fill();
  c.lineCap='round';
  for(let k=-4;k<=4;k++){const xe=HX+k*7,ye=topY(xe)+3,xs=HX+k*12.5;
   const pts=bez([xs,134],[HX+k*10,(134+ye)/2-4],[xe,ye],16);
   c.beginPath();pts.forEach((p,i)=>{if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});
   c.strokeStyle=shade(hc,-.5);c.lineWidth=10;c.stroke();c.strokeStyle=hc;c.lineWidth=8;c.stroke();c.strokeStyle=rgba(shade(hc,.5),.55);c.lineWidth=1.8;c.stroke()}
  ellP(c,HX,HY,HRX+2,HRY+2);c.strokeStyle=shade(hc,-.2);c.lineWidth=5;c.stroke();c.restore();break}
 case 9:capFill(c,124,5,hc);c.save();hairPath(c,124,5);c.clip();ellP(c,HX,HY,HRX+5,HRY+5);c.clip();
  c.strokeStyle=rgba(shade(skin,-.35),.9);c.lineWidth=1.4;
  for(let k=-5;k<=5;k++){c.beginPath();c.moveTo(HX+k*11,138);c.quadraticCurveTo(HX+k*7,96,HX+k*3,50);c.stroke()}c.restore();break;
 case 10:capFill(c,126,6,hc);
  for(let i=0;i<9;i++){const x=HX-50+i*12.5;loc(c,x,topY(x)+8,128+20+r()*20,11,hc,i)}break;
 case 11:capFill(c,124,3,hc);sideburns(c,hc);
  ellP(c,HX,70,30,52);c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=2;c.stroke();
  for(let i=0;i<14;i++){ellP(c,HX-18+r()*36,28+r()*86,6,6);c.fillStyle=rgba(shade(hc,.3),.35);c.fill()}break;
 case 12:capFill(c,124,3,hc);sideburns(c,hc);ellP(c,HX,62,26,24);c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=2;c.stroke();
  rr(c,160,78,40,8,3);c.fillStyle=shade(hc,-.5);c.fill();break;
 case 13:capFill(c,124,3,hc);sideburns(c,hc);
  for(let i=-4;i<=4;i++){const x=HX+i*14,by=topY(x)+10,tip=by-26-(4-Math.abs(i))*6;c.beginPath();c.moveTo(x-10,by);c.lineTo(x+i*2.4,tip);c.lineTo(x+10,by);c.closePath();c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=1.8;c.stroke()}
  for(const k of[-1,0,1]){const x=HX+k*26;c.beginPath();c.moveTo(x-13,98);c.lineTo(x+k*3,138-Math.abs(k)*8);c.lineTo(x+13,98);c.closePath();c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=1.8;c.stroke()}break;
 case 14:capFill(c,124,3,hc);sideburns(c,hc);c.beginPath();c.moveTo(HX+66,122);c.quadraticCurveTo(HX+44,56,HX-8,48);c.quadraticCurveTo(HX-62,54,HX-67,128);c.quadraticCurveTo(HX-44,98,HX-6,116);c.quadraticCurveTo(HX+34,128,HX+66,122);c.closePath();c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=2;c.stroke();
  c.strokeStyle=rgba(shade(hc,.45),.5);c.lineWidth=1.4;for(let k=0;k<5;k++){c.beginPath();c.moveTo(HX+50-k*20,110-k*2);c.quadraticCurveTo(HX+22-k*18,70-k*4,HX-10-k*10,56+k*5);c.stroke()}break;
 case 15:capFill(c,124,3,hc);sideburns(c,hc);
  for(let i=0;i<8;i++){const x=HX+(i-3.5)*16.5,len=34+(i*37%5)*7;c.beginPath();c.moveTo(x-11,86);c.lineTo(x+((i%2)?7:-7),94+len);c.lineTo(x+11,86);c.closePath();c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=1.8;c.stroke()}
  ellP(c,HX+10,76,40,28);c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=2;c.stroke();break;
 case 16:capFill(c,124,3,hc);sideburns(c,hc);c.beginPath();c.moveTo(HX-66,128);c.quadraticCurveTo(HX-40,92,HX,100);c.quadraticCurveTo(HX+40,92,HX+66,128);c.lineTo(HX+66,100);c.quadraticCurveTo(HX,40,HX-66,100);c.closePath();c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=2;c.stroke();
  rr(c,HX+24,56,18,13,4);c.fillStyle='#b3222f';c.fill();c.strokeStyle='#07080d';c.lineWidth=1.4;c.stroke();break;
 case 17:capFill(c,126,4,hc);sideburns(c,hc);
  for(const[rad,step]of[[58,.24],[42,.32],[26,.5]]){for(let a=Math.PI*1.04;a<Math.PI*1.97;a+=step){const x=HX+Math.cos(a)*rad,y=118+Math.sin(a)*rad*.98;ellP(c,x,y,9,9);c.fillStyle=G;c.fill();c.strokeStyle=shade(hc,-.5);c.lineWidth=1.2;c.stroke();ellP(c,x-2.5,y-2.5,3,2.4);c.fillStyle=rgba(shade(hc,.55),.4);c.fill()}}break;
 }
 gloss(c,hc,st);
}
function hairOver(c,S,hc){
 const st=S.hair;
 if(st===8){for(const s of[-1,1])for(let j=0;j<3;j++)braid(c,HX+s*(66+j*11),205,330+j*22,12,hc)}
 if(st===9){for(const s of[-1,1])for(let i=0;i<6;i++)braid(c,HX+s*(66+i*9),150+i*8,290+i*22,11,hc)}
 if(st===10){for(const s of[-1,1])for(let i=0;i<6;i++)loc(c,HX+s*(66+i*9),150+i*8,280+i*24,12,hc,i+s);
  const r=rng(5);for(let i=0;i<7;i++){const x=HX-45+i*15;loc(c,x,topY(x)+22,150+r()*8,10,hc,i)}}
}
function drawHorns(c,S,acc){
 const col=D.hornColors[S.hornColor];
 const once=(S.horn===3||S.horn===4);
 for(const s of(once?[1]:[-1,1])){
  const P=(dx,dy)=>[HX+s*dx,dy];
  switch(S.horn){
  case 0:{const pts=[];for(let i=0;i<=40;i++){const t=i/40,R=48*(1-.55*t),th=Math.PI+t*1.8*Math.PI;pts.push([HX+s*(90+R*Math.cos(th)),112+R*Math.sin(th)])}taper(c,pts,18,4,col,acc);break}
  case 1:taper(c,bez(P(40,112),P(62,70),P(80,18),24),16,3,col,acc);break;
  case 2:taper(c,bez(P(48,116),P(104,36),P(138,96),30),16,3,col,acc);break;
  case 3:for(let i=-2;i<=2;i++){const bx=HX+i*22,by=topY(bx)+8;taper(c,bez([bx,by],[bx+i*6,by-26],[bx+i*14,by-52+Math.abs(i)*10],14),12,2.5,col,acc)}break;
  case 4:taper(c,bez([HX,106],[HX+5,60],[HX+2,4],26),22,3,col,acc);break;
  case 5:{const m=bez(P(40,112),P(66,60),P(78,12),24);taper(c,m,16,3,col,acc);
   const a=m[11],b=m[18];
   taper(c,bez(a,[a[0]+s*22,a[1]-6],[a[0]+s*42,a[1]-34],12),9,2,col,acc);
   taper(c,bez(b,[b[0]+s*18,b[1]-4],[b[0]+s*34,b[1]-28],12),8,2,col,acc);break}
  case 6:taper(c,bez(P(44,106),P(52,88),P(58,70),10),22,7,col,acc);break;
  }
 }
}
function drawBeard(c,S,hc){
 if(S.beard===0)return;
 if(S.beard===1){c.save();ellP(c,HX,HY,HRX,HRY);c.clip();c.beginPath();c.rect(0,196,W,100);c.clip();
  c.globalAlpha=.3;c.fillStyle=hc;c.fillRect(0,196,W,100);c.globalAlpha=.55;const r=rng(3);
  for(let i=0;i<300;i++){c.fillRect(HX-62+r()*124,196+r()*50,1.6,1.6)}c.restore();c.globalAlpha=1;return}
 if(S.beard===2){ellP(c,HX,236,15,14);c.fillStyle=hairGrad(c,hc);c.fill();c.strokeStyle=shade(hc,-.5);c.lineWidth=1.3;c.stroke();
  c.beginPath();c.moveTo(156,208);c.quadraticCurveTo(180,198,204,208);c.quadraticCurveTo(180,214,156,208);c.fillStyle=hc;c.fill();return}
 c.beginPath();
 for(let a=0;a<=Math.PI;a+=.05){const x=HX+(HRX+4)*Math.cos(a),y=HY+(HRY+6)*Math.sin(a);if(a===0)c.moveTo(x,y);else c.lineTo(x,y)}
 c.lineTo(122,178);c.quadraticCurveTo(180,200,238,178);c.closePath();c.fillStyle=hairGrad(c,hc);c.fill();c.strokeStyle=shade(hc,-.55);c.lineWidth=1.6;c.stroke();
 const r=rng(9);c.strokeStyle=rgba(shade(hc,.35),.25);c.lineWidth=1;
 for(let i=0;i<30;i++){const x=HX-52+r()*104,y=200+r()*40;c.beginPath();c.moveTo(x,y);c.lineTo(x+(r()-.5)*6,y+8);c.stroke()}
 c.beginPath();c.moveTo(154,207);c.quadraticCurveTo(180,196,206,207);c.quadraticCurveTo(180,213,154,207);c.fillStyle=shade(hc,.12);c.fill();
}
function emblem(c,sh,x,y,col,base){
 c.save();c.translate(x,y);c.fillStyle='rgba(0,0,0,.5)';c.beginPath();c.arc(0,0,19,0,6.3);c.fill();c.strokeStyle=col;c.lineWidth=1.5;c.stroke();
 c.fillStyle=col;c.strokeStyle=col;c.lineWidth=2;c.beginPath();
 if(sh===0){c.moveTo(0,-14);c.quadraticCurveTo(14,2,0,14);c.quadraticCurveTo(-14,2,0,-14);c.fill()}
 else if(sh===1){c.arc(0,0,12,0,6.3);c.stroke();c.beginPath();c.moveTo(-9,2);c.quadraticCurveTo(-4.5,-4,0,2);c.quadraticCurveTo(4.5,8,9,2);c.stroke()}
 else if(sh===2){for(let k=0;k<6;k++){const a=k*Math.PI/3;c.beginPath();c.arc(Math.cos(a)*8,Math.sin(a)*8,5,0,6.3);c.fill()}c.beginPath();c.arc(0,0,4,0,6.3);c.fillStyle='rgba(0,0,0,.6)';c.fill()}
 else if(sh===3){c.arc(0,0,13,0,6.3);c.fill();c.beginPath();c.arc(6,-2,11,0,6.3);c.fillStyle='rgba(0,0,0,.85)';c.fill()}
 else if(sh===4){c.moveTo(0,-15);c.lineTo(11,0);c.lineTo(0,15);c.lineTo(-11,0);c.closePath();c.fill();c.fillStyle='rgba(0,0,0,.6)';c.fillRect(-3,-6,6,12)}
 else if(sh===5){c.moveTo(0,10);c.lineTo(-15,-8);c.lineTo(-4,-3);c.lineTo(0,-13);c.lineTo(4,-3);c.lineTo(15,-8);c.closePath();c.fill()}
 else if(sh===7){c.moveTo(-13,9);c.lineTo(-13,-6);c.lineTo(-6.5,1);c.lineTo(0,-11);c.lineTo(6.5,1);c.lineTo(13,-6);c.lineTo(13,9);c.closePath();c.fill()}
 else{c.arc(0,0,10,0,6.3);c.stroke();c.beginPath();c.arc(0,0,3,0,6.3);c.fill()}
 c.restore()}
function gearBack(c,S,out,acc,t){
 const k=S.role;
 if(k===3){c.save();c.translate(86,330);c.rotate(-.2);rr(c,-7,-280,14,290,5);c.fillStyle='#161a2b';c.fill();c.strokeStyle=rgba(acc,.8);c.lineWidth=1.5;c.stroke();
  rr(c,-10,-170,20,44,6);c.fillStyle='#202640';c.fill();c.strokeStyle=acc;c.stroke();
  c.shadowColor=acc;c.shadowBlur=10;c.fillStyle=acc;c.beginPath();c.arc(0,-282,5,0,6.3);c.fill();c.restore()}
}
function gearFront(c,S,out,acc,t){
 const k=S.role;
 if(k===2){const cx0=306,cy0=236+Math.sin(t*2)*5;c.save();c.shadowColor=acc;c.shadowBlur=14;c.lineWidth=1.5;c.strokeStyle=acc;
  const face=(pts,a)=>{c.beginPath();pts.forEach((p,i)=>{if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});c.closePath();c.fillStyle=rgba(acc,a);c.fill();c.stroke()};
  face([[cx0,cy0-16],[cx0+16,cy0-8],[cx0,cy0],[cx0-16,cy0-8]],.55);
  face([[cx0-16,cy0-8],[cx0,cy0],[cx0,cy0+20],[cx0-16,cy0+12]],.25);
  face([[cx0+16,cy0-8],[cx0,cy0],[cx0,cy0+20],[cx0+16,cy0+12]],.4);c.restore()}
 if(k===4){c.save();c.strokeStyle=acc;c.shadowColor=acc;c.shadowBlur=6;c.lineWidth=2.4;
  for(let i=0;i<4;i++){c.beginPath();c.ellipse(292,290+i*6,24-i*2,8,0,0,6.3);c.stroke()}
  c.beginPath();c.moveTo(314,296);c.quadraticCurveTo(330,330,312,372);c.stroke();c.restore()}
}
