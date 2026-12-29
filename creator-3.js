function drawBody(c,S,out,ua,acc,skin,t){
 const bp=()=>{c.beginPath();c.moveTo(34,520);c.lineTo(42,352);c.quadraticCurveTo(48,296,118,280);c.lineTo(160,268);c.lineTo(180,302);c.lineTo(200,268);c.lineTo(242,280);c.quadraticCurveTo(312,296,318,352);c.lineTo(326,520);c.closePath()};
 const L=[0,1,2,3,1,1][S.layer];
 if(L===3){const sw=Math.sin(t*1.4)*5;c.beginPath();c.moveTo(70,290);c.lineTo(10+sw,520);c.lineTo(350+sw,520);c.lineTo(290,290);c.closePath();
  const cg=c.createLinearGradient(0,290,0,520);cg.addColorStop(0,shade(out,-.25));cg.addColorStop(1,shade(out,-.6));c.fillStyle=cg;c.fill();c.strokeStyle=ua;c.lineWidth=2;c.stroke()}
 bp();c.fillStyle=L===1?shade(out,-.62):out;c.fill();
 let g=c.createLinearGradient(34,0,326,0);g.addColorStop(0,shade(out,.18));g.addColorStop(.5,out);g.addColorStop(1,shade(out,-.4));
 if(L!==1){c.fillStyle=g;c.fill()}
 c.save();bp();c.clip();
 if(L===1){c.beginPath();c.moveTo(86,282);c.lineTo(274,282);c.lineTo(268,520);c.lineTo(92,520);c.closePath();c.fillStyle=g;c.fill();c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2;c.stroke();
  for(const s of[-1,1]){rr(c,s<0?38:292,330,30,70,6);c.fillStyle=shade(out,-.2);c.fill();c.strokeStyle='rgba(0,0,0,.5)';c.stroke()}}
 g=c.createLinearGradient(0,270,0,520);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.38)');c.fillStyle=g;c.fillRect(0,270,W,250);
 if(L===2){for(const s of[-1,1]){c.beginPath();c.moveTo(180+s*4,302);c.lineTo(180+s*58,300);c.lineTo(180+s*48,520);c.lineTo(180+s*6,520);c.closePath();c.fillStyle=rgba(shade(out,-.3),.6);c.fill();c.strokeStyle=ua;c.lineWidth=1.6;c.stroke()}
  for(const y of[388,440]){rr(c,92,y,176,12,3);c.fillStyle=shade(out,-.45);c.fill();c.strokeStyle='rgba(0,0,0,.5)';c.stroke();rr(c,172,y-2,16,16,3);c.fillStyle='#10152a';c.fill();c.strokeStyle=ua;c.stroke()}}
 else{c.beginPath();c.moveTo(138,300);c.lineTo(222,300);c.lineTo(236,520);c.lineTo(124,520);c.closePath();c.fillStyle=rgba(shade(out,-.3),.5);c.fill();c.strokeStyle=rgba(ua,.5);c.lineWidth=1.4;c.stroke()}
 const T=S.trim;c.strokeStyle=ua;c.fillStyle=ua;
 if(T===0){c.lineWidth=2.4;c.beginPath();c.moveTo(70,330);c.lineTo(64,520);c.moveTo(290,330);c.lineTo(296,520);c.moveTo(180,302);c.lineTo(180,520);c.stroke()}
 else if(T===1){c.globalAlpha=.9;for(let k=0;k<3;k++){c.beginPath();c.moveTo(60+k*22,300+k*8);c.lineTo(84+k*22,300+k*8);c.lineTo(250+k*22,520);c.lineTo(226+k*22,520);c.closePath();c.fill()}c.globalAlpha=1}
 else if(T===2){c.lineWidth=4;c.lineJoin='round';for(let k=0;k<4;k++){c.beginPath();c.moveTo(128,420+k*22);c.lineTo(180,444+k*22);c.lineTo(232,420+k*22);c.stroke()}}
 else if(T===3){c.lineWidth=3;c.beginPath();c.moveTo(146,310);c.lineTo(138,520);c.moveTo(214,310);c.lineTo(222,520);c.stroke();c.lineWidth=1;c.setLineDash([3,4]);c.beginPath();c.moveTo(154,310);c.lineTo(146,520);c.moveTo(206,310);c.lineTo(214,520);c.stroke();c.setLineDash([])}
 else{c.lineWidth=3;for(let k=0;k<6;k++){c.beginPath();c.arc(222,330+k*32,9,0,6.3);c.stroke()}}
 c.restore();
 bp();c.strokeStyle='rgba(5,8,20,.9)';c.lineWidth=2.4;c.stroke();
 c.save();c.shadowColor=ua;c.shadowBlur=7;c.strokeStyle=ua;c.lineWidth=2;c.globalAlpha=.8;c.beginPath();c.moveTo(242,280);c.quadraticCurveTo(312,296,318,352);c.lineTo(326,520);c.stroke();c.restore();
 const big=L===1?48:42;
 for(const s of[-1,1]){c.save();c.translate(HX+s*100,304);c.rotate(s*.3);
  const pg=c.createLinearGradient(-42,-22,42,22);pg.addColorStop(0,shade(out,.22));pg.addColorStop(1,shade(out,-.32));
  c.beginPath();c.ellipse(0,0,big,L===1?27:23,0,0,6.3);c.fillStyle=pg;c.fill();c.strokeStyle='rgba(5,8,20,.9)';c.lineWidth=2;c.stroke();
  c.beginPath();c.ellipse(0,0,big-8,16,0,Math.PI*1.1,Math.PI*1.9);c.strokeStyle=ua;c.lineWidth=2;c.stroke();c.restore()}
 emblem(c,S.emb,HX-100,306,ua,out);
 rr(c,138,334,18,8,2);c.fillStyle=ua;c.fill();
 const K=S.collar,tall=K===0||K===3?18:K===1?8:0;
 c.beginPath();c.moveTo(130,274);c.lineTo(158,262-tall);c.lineTo(182,304);c.lineTo(158,296);c.closePath();c.fillStyle=shade(out,-.15);c.fill();c.strokeStyle=ua;c.lineWidth=1.6;c.stroke();
 c.beginPath();c.moveTo(230,274);c.lineTo(202,262-tall);c.lineTo(178,304);c.lineTo(202,296);c.closePath();c.fillStyle=shade(out,-.3);c.fill();c.stroke();
 if(K===3){c.beginPath();c.arc(146,292,9,0,6.3);c.arc(168,296,9,0,6.3);c.fillStyle='#1d2a2e';c.fill();c.strokeStyle=ua;c.lineWidth=1.6;c.stroke();c.beginPath();c.moveTo(137,292);c.quadraticCurveTo(156,308,177,296);c.stroke()}
 const cy=372,pulse=Math.sin(t*3);
 c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;const px=180+27*Math.cos(a),py=cy+27*Math.sin(a);if(k)c.lineTo(px,py);else c.moveTo(px,py)}
 c.closePath();c.fillStyle='#090d1e';c.fill();c.strokeStyle=acc;c.lineWidth=2;c.stroke();
 c.save();c.shadowColor=acc;c.shadowBlur=18+pulse*6;const cg=c.createRadialGradient(180,cy,1,180,cy,13);cg.addColorStop(0,'#ffffff');cg.addColorStop(.4,acc);cg.addColorStop(1,rgba(acc,.2));
 c.fillStyle=cg;c.beginPath();c.arc(180,cy,11+pulse*1.5,0,6.3);c.fill();c.restore();
 c.strokeStyle=acc;c.lineWidth=2;for(let k=0;k<3;k++){c.beginPath();c.arc(180,cy,19,t*1.3+k*2.09,t*1.3+k*2.09+1.2);c.stroke()}
}
function drawBg(c,acc,t){
 let g=c.createLinearGradient(0,0,0,H);g.addColorStop(0,'#070b1c');g.addColorStop(1,'#12183a');c.fillStyle=g;c.fillRect(0,0,W,H);
 g=c.createRadialGradient(180,230,10,180,230,290);g.addColorStop(0,rgba(acc,.4));g.addColorStop(1,rgba(acc,0));c.fillStyle=g;c.fillRect(0,0,W,H);
 c.save();c.globalAlpha=.08;c.strokeStyle=acc;c.lineWidth=1;
 for(let r=0;r<9;r++)for(let q=0;q<8;q++){const x=q*52+(r%2?26:0)-10,y=r*45;c.beginPath();for(let k=0;k<6;k++){const a=k*Math.PI/3+Math.PI/6;const px=x+30*Math.cos(a),py=y+30*Math.sin(a);if(k)c.lineTo(px,py);else c.moveTo(px,py)}c.closePath();c.stroke()}
 c.restore();
 for(let i=0;i<5;i++){c.save();c.globalAlpha=.05+.03*Math.sin(t*.8+i);c.fillStyle=acc;c.beginPath();c.moveTo(180+(i-2)*8,0);c.lineTo(180+(i-2)*90-40,H);c.lineTo(180+(i-2)*90+40,H);c.closePath();c.fill();c.restore()}
 c.fillStyle=acc;
 for(let i=0;i<30;i++){const x=(i*83.7)%W+Math.sin(t+i)*6,y=H-((t*14+i*47)%(H+20));c.globalAlpha=.15+.35*Math.abs(Math.sin(t*1.3+i));c.beginPath();c.arc(x,y,1+(i%3)*.7,0,6.3);c.fill()}
 c.globalAlpha=1;
}
function drawEye(c,s,t,rift,eye,skin){
 const ex=HX+s*30,ey=177;
 const top=()=>{c.moveTo(ex-13,ey+1);c.quadraticCurveTo(ex,ey-13,ex+13,ey+1)};
 if((t%4.3)<.13){c.beginPath();top();c.strokeStyle='#120d0c';c.lineWidth=3;c.lineCap='round';c.stroke();return}
 c.beginPath();top();c.quadraticCurveTo(ex,ey+9,ex-13,ey+1);c.closePath();
 if(rift){c.save();c.shadowColor=eye;c.shadowBlur=10+4*Math.sin(t*3);c.fillStyle=eye;c.fill();c.restore();
  c.save();c.clip();ellP(c,ex,ey,2.6,9);c.fillStyle='#050505';c.fill();ellP(c,ex-3,ey-3,1.6,1.6);c.fillStyle='#fff';c.fill();c.restore()}
 else{
  c.save();c.clip();c.fillStyle='#f4f4f7';c.fillRect(ex-14,ey-14,28,28);
  const ig=c.createRadialGradient(ex,ey,1,ex,ey,8.2);ig.addColorStop(0,shade(eye,.35));ig.addColorStop(.6,eye);ig.addColorStop(1,shade(eye,-.45));
  c.fillStyle=ig;c.beginPath();c.arc(ex,ey-.5,7.4,0,6.3);c.fill();
  c.fillStyle='#050505';c.beginPath();c.arc(ex,ey-.5,3.3,0,6.3);c.fill();
  const sh=c.createLinearGradient(0,ey-12,0,ey);sh.addColorStop(0,'rgba(0,0,0,.35)');sh.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=sh;c.fillRect(ex-14,ey-12,28,12);
  c.fillStyle='#fff';c.beginPath();c.arc(ex+2.6,ey-3.2,2.3,0,6.3);c.fill();
  c.globalAlpha=.8;c.beginPath();c.arc(ex-2.8,ey+2.6,1.1,0,6.3);c.fill();c.globalAlpha=1;c.restore()}
 c.lineCap='round';c.beginPath();top();c.strokeStyle='#120d0c';c.lineWidth=3.2;c.stroke();
 c.beginPath();c.moveTo(ex+s*12,ey);c.lineTo(ex+s*17,ey-3);c.lineWidth=2.4;c.stroke();
 c.beginPath();c.moveTo(ex-11,ey+3);c.quadraticCurveTo(ex,ey+9,ex+11,ey+3);c.strokeStyle='rgba(18,13,12,.35)';c.lineWidth=1;c.stroke();
 c.beginPath();c.moveTo(ex-13,ey-5);c.quadraticCurveTo(ex,ey-12,ex+13,ey-5);c.strokeStyle=rgba(shade(skin,-.3),.7);c.lineWidth=1.2;c.stroke();
}
function drawHead(c,skin){
 ellP(c,HX,HY,HRX,HRY);c.fillStyle=shade(skin,-.2);c.fill();
 c.save();ellP(c,HX,HY,HRX,HRY);c.clip();
 let g=c.createRadialGradient(HX-22,HY-30,6,HX-8,HY-8,110);g.addColorStop(0,shade(skin,.16));g.addColorStop(.55,skin);g.addColorStop(1,shade(skin,-.1));
 ellP(c,HX-8,HY-6,HRX+2,HRY+2);c.fillStyle=g;c.fill();
 g=c.createLinearGradient(0,205,0,250);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.22)');c.fillStyle=g;c.fillRect(0,205,W,60);
 g=c.createLinearGradient(0,100,0,140);g.addColorStop(0,'rgba(0,0,0,.18)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(0,100,W,40);
 for(const x of[148,212]){g=c.createRadialGradient(x,203,1,x,203,17);g.addColorStop(0,'rgba(255,110,120,.17)');g.addColorStop(1,'rgba(255,110,120,0)');c.fillStyle=g;c.fillRect(x-18,185,36,36)}
 c.restore();
 ellP(c,HX,HY,HRX,HRY);c.strokeStyle=shade(skin,-.55);c.lineWidth=2;c.stroke();
}
function drawFace(c,S,skin,hc,t,rift,eye){
 for(const s of[-1,1])drawEye(c,s,t,rift,eye,skin);
 const bc=S.hair===0?'#2d1e16':shade(hc,-.15);c.lineCap='round';c.strokeStyle=bc;c.lineWidth=4.4;
 const E=S.expr||0;for(const s of[-1,1]){const lift=(E===2&&s===1)?-7:0;const A=[[HX+s*12,161],[HX+s*30,148],[HX+s*47,156]],Bq=[[HX+s*12,167],[HX+s*30,152],[HX+s*47,147]],T=[[HX+s*12,155],[HX+s*30,151],[HX+s*47,163]];const q=E===1?Bq:E===3?T:A;const pts=bez([q[0][0],q[0][1]+lift],[q[1][0],q[1][1]+lift],[q[2][0],q[2][1]+lift],10);c.beginPath();pts.forEach((p,i)=>{if(i)c.lineTo(p[0],p[1]);else c.moveTo(p[0],p[1])});c.stroke()}
 c.beginPath();c.moveTo(177,184);c.quadraticCurveTo(171,199,177,205);c.quadraticCurveTo(180,207,184,205);c.strokeStyle=rgba(shade(skin,-.45),.75);c.lineWidth=2;c.stroke();
 ellP(c,185,192,2.4,6);c.fillStyle=rgba(shade(skin,.4),.4);c.fill();
}
function drawMouth(c,skin,E){E=E||0;
 const lip=mix(skin,'#a8454e',.45);
 if(E){c.lineCap='round';c.strokeStyle=shade(lip,-.55);c.lineWidth=3;c.beginPath();
  if(E===1){c.moveTo(166,221);c.quadraticCurveTo(180,219,194,221)}else if(E===2){c.moveTo(164,221);c.quadraticCurveTo(182,225,199,214)}else{c.moveTo(169,223);c.lineTo(191,223)}
  c.stroke();return}
 c.beginPath();c.moveTo(162,219);c.quadraticCurveTo(171,213,180,216);c.quadraticCurveTo(189,213,198,219);c.quadraticCurveTo(180,230,162,219);c.closePath();c.fillStyle=lip;c.fill();c.strokeStyle=shade(lip,-.5);c.lineWidth=1.6;c.stroke();
 c.beginPath();c.moveTo(163,219);c.quadraticCurveTo(180,223,197,219);c.strokeStyle=shade(lip,-.6);c.lineWidth=1.6;c.stroke();
 ellP(c,180,224,7,2);c.fillStyle='rgba(255,255,255,.25)';c.fill();
}

function P(S){const q=D.squads[S.squad],out=D.uniBase[S.ubase],ua=D.uniAcc[S.uacc];
 return {out,ua,metal:q.me,base:mix(out,'#04050a',.58),plate:shade(out,.16),dark:shade(out,-.35),boot:mix(out,'#030407',.72)}}
function smoothPath(c,pts,close){c.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length-1;i++){const m=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];c.quadraticCurveTo(pts[i][0],pts[i][1],m[0],m[1])}const l=pts[pts.length-1];c.lineTo(l[0],l[1]);if(close)c.closePath()}
function fo(c,col,lw){c.fillStyle=col;c.fill();c.strokeStyle='#07080d';c.lineWidth=lw||2.2;c.lineJoin='round';c.stroke()}
function limb(c,pts,w,col){c.lineCap='round';c.lineJoin='round';c.strokeStyle='#07080d';c.lineWidth=w+4.4;c.beginPath();pts.forEach((p,i)=>i?c.lineTo(p[0],p[1]):c.moveTo(p[0],p[1]));c.stroke();
 c.strokeStyle=col;c.lineWidth=w;c.stroke();c.strokeStyle=rgba(shade(col,.4),.3);c.lineWidth=Math.max(2,w*.2);c.beginPath();pts.forEach((p,i)=>{const q=[p[0]-w*.2,p[1]];i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])});c.stroke()}
function lerp2(a,b,t){return[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t]}
function tw(y,bw){let h;if(y<=262)h=30;else if(y<=300)h=30+(y-262)*(46/38);else if(y<=340)h=76+(y-300)*.05;else if(y<=520)h=78-(y-340)*.1;else h=60+(y-520)*.04;return h*bw}
function torsoPts(y0,y1,bw,ex){const L=[],R=[];for(let y=y0;y<=y1;y+=10){const h=tw(y,bw)+(ex?ex(y):0);L.push([180-h,y]);R.push([180+h,y])}return L.concat(R.reverse())}
function armPts(s,bw){const sx=180+s*(tw(300,bw)-4);return[[sx,302],[sx+s*8*bw,452],[sx+s*4*bw,590]]}
const LEGW={top:[58,66,62],knee:[46,60,50],ank:[38,54,30]};
function legGeom(s,bw,ps){const wT=LEGW.top[ps]*bw,wK=LEGW.knee[ps]*bw,wA=LEGW.ank[ps]*bw,cT=180+s*29*bw,cK=180+s*27*bw,cA=180+s*25*bw;return{wT,wK,wA,cT,cK,cA}}
function drawLeg(c,S,p,s,bw){const g=legGeom(s,bw,S.pants);
 c.beginPath();smoothPath(c,[[g.cT+s*g.wT/2,590],[g.cK+s*g.wK/2,790],[g.cA+s*g.wA/2,950],[g.cA-s*g.wA/2,950],[g.cK-s*g.wK/2,790],[g.cT-s*g.wT/2,590]],true);
 const gr=c.createLinearGradient(g.cT-g.wT/2,0,g.cT+g.wT/2,0);gr.addColorStop(0,shade(p.base,.1));gr.addColorStop(1,shade(p.base,-.25));fo(c,gr,2.4);
 c.save();c.clip();
 c.strokeStyle=rgba('#000',.4);c.lineWidth=2;c.beginPath();c.moveTo(g.cT-s*g.wT/2+1,600);c.lineTo(g.cK-s*g.wK/2+1,790);c.lineTo(g.cA-s*g.wA/2+1,950);c.stroke();
 if(S.pants===0){c.strokeStyle=rgba(p.ua,.35);c.lineWidth=1.6;c.beginPath();c.moveTo(g.cT+s*g.wT*.18,610);c.lineTo(g.cA+s*g.wA*.1,940);c.stroke()}
 if(S.pants===1){const px=g.cT+s*(g.wT/2-31),py=690;rr(c,px,py,26,38,3);c.fillStyle=shade(p.base,.12);c.fill();c.strokeStyle='#07080d';c.lineWidth=1.6;c.stroke();c.fillStyle=shade(p.base,.2);c.fillRect(px,py,26,12);c.strokeStyle=rgba(p.metal,.8);c.lineWidth=1.4;c.strokeRect(px+9,py+7,8,5)}
 if(S.pants===2){c.fillStyle=shade(p.base,.14);c.fillRect(g.cA-g.wA,918,g.wA*2,16);c.strokeStyle=rgba(p.ua,.7);c.lineWidth=1.4;c.strokeRect(g.cA-g.wA,918,g.wA*2,16)}
 c.restore()}
function drawBoot(c,S,p,s,bw){const g=legGeom(s,bw,S.pants),x=g.cA,w2=g.wA/2+6,yt=[958,884,884][S.boots];
 c.beginPath();smoothPath(c,[[x-w2,yt],[x+w2,yt],[x+w2+1,975],[x+w2+11,998],[x+w2+7,1011],[x-w2-7,1011],[x-w2-11,998],[x-w2-1,975]],true);
 const gr=c.createLinearGradient(x-w2,0,x+w2,0);gr.addColorStop(0,shade(p.boot,.18));gr.addColorStop(1,shade(p.boot,-.1));fo(c,gr,2.4);
 c.save();c.clip();c.fillStyle='#050608';c.fillRect(x-w2-14,1003,w2*2+28,12);
 if(S.boots===0){c.strokeStyle=rgba(p.ua,.7);c.lineWidth=1.6;for(let k=0;k<3;k++){c.beginPath();c.moveTo(x-9,yt+10+k*9);c.lineTo(x+9,yt+14+k*9);c.stroke()}}
 if(S.boots===1){c.fillStyle=shade(p.boot,.22);c.fillRect(x-w2-2,yt,w2*2+4,15);c.strokeStyle='#07080d';c.lineWidth=1.4;c.strokeRect(x-w2-2,yt,w2*2+4,15);c.fillStyle=p.metal;c.fillRect(x-4,yt+3,8,9);
  c.strokeStyle=rgba(p.ua,.8);c.lineWidth=1.8;c.beginPath();c.moveTo(x-w2,yt+46);c.lineTo(x+w2,yt+50);c.stroke()}
 if(S.boots===2){rr(c,x-w2+3,yt+6,w2*2-6,66,8);c.fillStyle=p.plate;c.fill();c.strokeStyle=p.metal;c.lineWidth=1.8;c.stroke();c.beginPath();c.moveTo(x-w2+6,yt+30);c.lineTo(x+w2-6,yt+30);c.moveTo(x-w2+6,yt+52);c.lineTo(x+w2-6,yt+52);c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=1.4;c.stroke();
  ellP(c,x,1000,w2-1,10);c.fillStyle=p.plate;c.fill();c.strokeStyle=p.metal;c.lineWidth=1.6;c.stroke()}
 c.restore()}
function trimFull(c,S,p,bw,y1){const T=S.trim,u=p.ua;c.strokeStyle=u;c.fillStyle=u;c.lineJoin='round';
 if(T===0){c.lineWidth=2.4;c.beginPath();c.moveTo(180,262);c.lineTo(180,y1);c.moveTo(180-tw(330,bw)+8,310);c.lineTo(180-tw(560,bw)+6,y1);c.moveTo(180+tw(330,bw)-8,310);c.lineTo(180+tw(560,bw)-6,y1);c.stroke();c.fillRect(0,y1-7,360,3)}
 else if(T===1){c.globalAlpha=.92;for(let k=0;k<3;k++){c.beginPath();c.moveTo(98+k*28,430);c.lineTo(120+k*28,430);c.lineTo(214+k*28,y1);c.lineTo(192+k*28,y1);c.closePath();c.fill()}c.globalAlpha=1}
 else if(T===2){c.lineWidth=4.2;for(let k=0;k<4;k++){c.beginPath();c.moveTo(128,430+k*20);c.lineTo(180,454+k*20);c.lineTo(232,430+k*20);c.stroke()}}
 else if(T===3){c.lineWidth=3;c.beginPath();c.moveTo(146,300);c.lineTo(140,y1);c.moveTo(214,300);c.lineTo(220,y1);c.stroke();c.lineWidth=1.1;c.setLineDash([3,4]);c.beginPath();c.moveTo(154,300);c.lineTo(148,y1);c.moveTo(206,300);c.lineTo(212,y1);c.stroke();c.setLineDash([])}
 else{c.lineWidth=3;for(let y=334;y<y1-10;y+=30){c.beginPath();c.arc(180+tw(y,bw)-17,y,8,0,6.3);c.stroke()}}}
function drawCape(c,S,p,bw,t){const sw=Math.sin(t*1.4)*6;c.beginPath();c.moveTo(180-tw(290,bw)+6,284);c.lineTo(180+tw(290,bw)-6,284);c.quadraticCurveTo(180+tw(290,bw)+60+sw,520,180+tw(290,bw)+74+sw,800);c.lineTo(180-tw(290,bw)-74+sw,800);c.quadraticCurveTo(180-tw(290,bw)-60+sw,520,180-tw(290,bw)+6,284);c.closePath();
 const g=c.createLinearGradient(0,284,0,800);g.addColorStop(0,shade(p.out,-.2));g.addColorStop(1,shade(p.out,-.62));fo(c,g,2.4);c.save();c.clip();c.strokeStyle=rgba(p.ua,.9);c.lineWidth=5;c.beginPath();c.moveTo(0,796);c.lineTo(360,796);c.stroke();
 c.strokeStyle='rgba(0,0,0,.28)';c.lineWidth=2;for(let k=-3;k<=3;k++){c.beginPath();c.moveTo(180+k*18,300);c.lineTo(180+k*40+sw,800);c.stroke()}c.restore()}
function drawUnder(c,S,p,bw){
 c.beginPath();c.moveTo(0,0);const pts=torsoPts(256,600,bw);smoothPath(c,pts,true);const g=c.createLinearGradient(100,0,260,0);g.addColorStop(0,shade(p.base,.12));g.addColorStop(1,shade(p.base,-.2));fo(c,g,2.4);
 if(S.under===1){c.beginPath();smoothPath(c,[[180-26,226],[180+26,226],[180+34,276],[180-34,276]],true);fo(c,shade(p.base,.06),2);c.strokeStyle=rgba(p.ua,.6);c.lineWidth=1.4;c.beginPath();c.moveTo(150,244);c.lineTo(210,244);c.stroke()}
 else{c.beginPath();c.moveTo(180-30,266);c.quadraticCurveTo(180,292,180+30,266);c.strokeStyle='#07080d';c.lineWidth=2.4;c.stroke();c.fillStyle=skinCache;c.fill()}}
let skinCache='#c8946a';
function bodyArms(c,S,p,bw){
 const sl=[0,2,3].includes(S.layer)?p.out:p.base;
 for(const s of[-1,1]){const A=armPts(s,bw),aw=32*bw;limb(c,[A[0],A[1]],aw,sl);limb(c,[A[1],A[2]],aw*.88,sl);
  if(S.under===2||[0,2,3].includes(S.layer)){const a=lerp2(A[1],A[2],.78),b=lerp2(A[1],A[2],.97);limb(c,[a,b],aw*.88+3,[0,2,3].includes(S.layer)?shade(p.out,-.28):shade(p.base,.16));
   c.strokeStyle=rgba([0,2,3].includes(S.layer)?p.ua:p.metal,.85);c.lineWidth=2;c.beginPath();const m=lerp2(a,b,.1);c.moveTo(m[0]-aw*.42,m[1]);c.lineTo(m[0]+aw*.42,m[1]);c.stroke()}
  if(S.under===2&&![0,2,3].includes(S.layer)){const a=lerp2(A[0],A[1],.7),b=lerp2(A[0],A[1],.9);limb(c,[a,b],aw+2,shade(p.base,.14))}
  const F=S.fore;const e=A[1],w=A[2],fw=aw*.88;
  if(F===1){const a=lerp2(e,w,.52),b=lerp2(e,w,.94);limb(c,[a,b],fw+7,p.plate);c.strokeStyle=p.metal;c.lineWidth=1.8;for(const t of[.55,.9]){const m=lerp2(e,w,t);c.beginPath();c.moveTo(m[0]-fw/2-3,m[1]);c.lineTo(m[0]+fw/2+3,m[1]);c.stroke()}}
  if(F===2){for(const[t0,t1]of[[.14,.38],[.4,.64],[.66,.92]]){const a=lerp2(e,w,t0),b=lerp2(e,w,t1);limb(c,[a,b],fw+8,t0>.5?p.plate:shade(p.plate,-.1));c.strokeStyle=rgba(p.ua,.85);c.lineWidth=1.6;const m=lerp2(a,b,.5);c.beginPath();c.moveTo(m[0]-fw/2-3,m[1]);c.lineTo(m[0]+fw/2+3,m[1]);c.stroke()}}
  if(F===3){const a=lerp2(e,w,.3),b=lerp2(e,w,.95);limb(c,[a,b],fw+4,shade(p.base,.08));c.strokeStyle=rgba(p.metal,.7);c.lineWidth=2;for(let t=.34;t<.94;t+=.08){const m=lerp2(e,w,t);c.beginPath();c.moveTo(m[0]-fw/2-2,m[1]-5);c.lineTo(m[0]+fw/2+2,m[1]+5);c.stroke()}}
  const hc=[w[0]+s*1,w[1]+24];const gv=S.glove,gc=shade(p.boot,.1);
  c.beginPath();rr(c,hc[0]-15*bw,hc[1]-18,30*bw,40,11);fo(c,gv===0?skinCache:gc,2.2);
  if(gv===1){c.save();c.clip();c.fillStyle=skinCache;c.fillRect(hc[0]-20,hc[1]+8,40,20);c.restore();c.strokeStyle='#07080d';c.lineWidth=1.4;c.beginPath();for(const k of[-5,0,5]){c.moveTo(hc[0]+k*bw,hc[1]+8);c.lineTo(hc[0]+k*bw,hc[1]+20)}c.stroke()}
  if(gv===3){rr(c,hc[0]-11*bw,hc[1]-16,22*bw,22,6);fo(c,p.plate,1.8);c.strokeStyle=p.metal;c.lineWidth=1.4;c.stroke()}
  if(gv===0||gv===2){c.strokeStyle='rgba(0,0,0,.45)';c.lineWidth=1.3;c.beginPath();for(const k of[-5,0,5]){c.moveTo(hc[0]+k*bw,hc[1]+6);c.lineTo(hc[0]+k*bw,hc[1]+19)}c.stroke()}}}
function drawBelt(c,S,p,bw){const hw=tw(596,bw)+2;rr(c,180-hw,584,hw*2,24,4);const g=c.createLinearGradient(0,584,0,608);g.addColorStop(0,shade(p.boot,.28));g.addColorStop(1,p.boot);fo(c,g,2.2);
 rr(c,180-14,586,28,20,4);fo(c,p.metal,1.8);rr(c,180-6,591,12,10,2);c.fillStyle='#07080d';c.fill();
 const B=S.belt;
 if(B===1){for(const s of[-1,1]){rr(c,180+s*(hw-34)-(s>0?0:0)-17,596,34,46,6);fo(c,p.plate,2);c.fillStyle=shade(p.plate,-.2);c.fillRect(180+s*(hw-34)-17,596,34,13);c.strokeStyle=p.metal;c.lineWidth=1.4;c.strokeRect(180+s*(hw-34)-4,602,8,8)}}
 if(B===2){c.strokeStyle=shade(p.boot,.3);c.lineWidth=7;c.lineCap='round';c.beginPath();c.moveTo(180+hw-30,596);c.lineTo(180+hw-6,650);c.stroke();rr(c,180+hw-26,640,22,16,4);fo(c,p.metal,1.8)}
 if(B===3){for(const s of[-1,1]){rr(c,180+s*(hw-26)-14,598,28,36,5);fo(c,shade(p.out,-.1),2);}
  c.strokeStyle=rgba(p.ua,.9);c.lineWidth=2.4;c.beginPath();c.moveTo(180-hw+8,606);c.lineTo(180-hw+4,690);c.stroke();rr(c,180-hw-2,684,14,18,3);fo(c,p.metal,1.6)}}
