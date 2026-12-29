function drawVestEtc(c,S,p,bw,t){
 const L=S.layer,K=S.collar,coat=L===2,end=coat?840:598;
 const ex=y=>coat?Math.max(0,(y-600)*.1):0;
 if(L===5){
  for(const s of[-1,1]){c.beginPath();c.moveTo(180+s*20,262);c.lineTo(180+s*54,262);c.lineTo(180-s*18,580);c.lineTo(180-s*52,580);c.closePath();fo(c,shade(p.boot,.32),2);c.strokeStyle=rgba(p.metal,.8);c.lineWidth=1.4;c.stroke();}
  rr(c,180-50*bw,306,100*bw,98,18);let g=c.createLinearGradient(130,300,230,410);g.addColorStop(0,shade(p.plate,.2));g.addColorStop(1,shade(p.plate,-.25));fo(c,g,2.6);c.strokeStyle=p.ua;c.lineWidth=2;c.stroke();
  rr(c,180-38*bw,414,76*bw,64,10);fo(c,shade(p.plate,-.08),2.4);c.strokeStyle=rgba(p.ua,.8);c.stroke();
  for(const s of[-1,1]){ellP(c,180+s*(tw(300,bw)-6),302,7,7);fo(c,p.metal,1.6)}
  return}
 c.beginPath();smoothPath(c,torsoPts(254,end,bw,ex),true);
 let g=c.createLinearGradient(180-90,0,180+90,0);g.addColorStop(0,shade(p.out,.2));g.addColorStop(.45,p.out);g.addColorStop(1,shade(p.out,-.34));fo(c,g,2.6);
 c.save();c.clip();
 g=c.createLinearGradient(0,260,0,end);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.4)');c.fillStyle=g;c.fillRect(0,260,360,end-260);
 if(L===4||L===1){c.fillStyle=rgba('#000',.18);for(const s of[-1,1])c.fillRect(s<0?180-tw(400,bw):180+tw(400,bw)-16,300,16,end-300)}
 if(L===1){c.strokeStyle='rgba(0,0,0,.55)';c.lineWidth=2;for(const y of[338,404,470,536]){c.beginPath();c.moveTo(0,y);c.lineTo(360,y);c.stroke();c.strokeStyle=rgba(shade(p.out,.4),.25);c.beginPath();c.moveTo(0,y+3);c.lineTo(360,y+3);c.stroke();c.strokeStyle='rgba(0,0,0,.55)'}}
 if(L===4){for(const s of[-1,1]){const x=180+s*42-20;rr(c,x,384,40,44,5);c.fillStyle=p.plate;c.fill();c.strokeStyle='#07080d';c.lineWidth=1.8;c.stroke();c.fillStyle=shade(p.plate,-.2);c.fillRect(x,384,40,14);c.fillStyle=p.metal;c.fillRect(x+16,396,8,6)}
  for(const s of[-1,1]){const x=180+s*40-17;rr(c,x,500,34,40,5);c.fillStyle=shade(p.plate,-.05);c.fill();c.strokeStyle='#07080d';c.lineWidth=1.6;c.stroke();c.fillStyle=shade(p.plate,-.25);c.fillRect(x,500,34,12)}}
 if(L===0||L===3){c.strokeStyle='rgba(0,0,0,.4)';c.lineWidth=1.8;c.beginPath();c.moveTo(0,336);c.lineTo(360,336);c.stroke();for(const s of[-1,1]){c.beginPath();c.moveTo(180+s*58,470);c.lineTo(180+s*36,500);c.stroke()}}
 if(coat){c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2.4;c.beginPath();c.moveTo(180,600);c.lineTo(180,end);c.stroke();for(const s of[-1,1]){c.fillStyle=rgba(shade(p.out,-.3),.55);c.beginPath();c.moveTo(180+s*6,300);c.lineTo(180+s*50,300);c.lineTo(180+s*62,end);c.lineTo(180+s*8,end);c.closePath();c.fill();c.strokeStyle=rgba(p.ua,.7);c.lineWidth=1.6;c.stroke()}
  for(const y of[470,520]){rr(c,180-tw(y,bw)+2,y,tw(y,bw)*2-4,13,3);c.fillStyle=shade(p.out,-.45);c.fill();c.strokeStyle='#07080d';c.lineWidth=1.4;c.stroke();rr(c,172,y-2,16,17,3);c.fillStyle=p.metal;c.fill();c.stroke()}}
 if(L!==1&&!coat){c.strokeStyle=shade(p.out,-.55);c.lineWidth=2.4;c.beginPath();c.moveTo(180,262);c.lineTo(180,end);c.stroke();rr(c,176,300,8,14,2);c.fillStyle=p.metal;c.fill()}
 trimFull(c,S,p,bw,end);
 c.restore();
 if(L===3){for(const s of[-1,1]){ellP(c,180+s*(tw(296,bw)-14),292,7,7);fo(c,p.metal,1.6)}c.strokeStyle=p.metal;c.lineWidth=2;c.beginPath();c.moveTo(180-tw(296,bw)+14,292);c.quadraticCurveTo(180,318,180+tw(296,bw)-14,292);c.stroke()}}
function drawShoulders(c,S,p,bw){const sh=S.shoulder;if(!sh)return;
 for(const s of[-1,1]){const x=180+s*(tw(300,bw)+2),y=298;c.save();c.translate(x,y);c.rotate(s*.45);
  const pl=(rx,ry,dy,col)=>{ellP(c,0,dy,rx,ry);const g=c.createLinearGradient(-rx,dy-ry,rx,dy+ry);g.addColorStop(0,shade(col,.22));g.addColorStop(1,shade(col,-.3));fo(c,g,2.4)};
  if(sh===1){pl(32*bw,18,0,p.plate);c.beginPath();c.ellipse(0,0,24*bw,11,0,Math.PI*1.05,Math.PI*1.95);c.strokeStyle=p.ua;c.lineWidth=2;c.stroke()}
  if(sh===2){pl(30*bw,16,26,shade(p.plate,-.18));pl(33*bw,17,14,shade(p.plate,-.08));pl(36*bw,18,0,p.plate);c.beginPath();c.ellipse(0,0,27*bw,11,0,Math.PI*1.05,Math.PI*1.95);c.strokeStyle=p.ua;c.lineWidth=2;c.stroke()}
  if(sh===3){if(s<0){pl(46*bw,28,6,p.plate);c.beginPath();c.moveTo(-36,-14);c.lineTo(-52,-34);c.lineTo(-20,-22);c.closePath();fo(c,p.metal,1.8);c.beginPath();c.ellipse(0,6,34*bw,17,0,Math.PI*1.05,Math.PI*1.95);c.strokeStyle=p.ua;c.lineWidth=2.4;c.stroke()}else pl(22*bw,13,2,shade(p.plate,-.12))}
  c.restore()}}
function drawCollarFull(c,S,p,bw){const L=S.layer,K=S.collar;if(L===5||L===1&&false)return;
 if(K===2){c.beginPath();c.moveTo(180-26,262);c.lineTo(180,322);c.lineTo(180+26,262);c.closePath();fo(c,shade(p.base,.05),2);
  for(const s of[-1,1]){c.beginPath();c.moveTo(180+s*24,256);c.lineTo(180+s*52,276);c.lineTo(180+s*4,336);c.lineTo(180+s*2,316);c.closePath();fo(c,shade(p.out,-.12),2);c.strokeStyle=p.ua;c.lineWidth=1.6;c.stroke()}return}
 const tall=K===0||K===3?30:16;
 for(const s of[-1,1]){c.beginPath();c.moveTo(180+s*50,286);c.lineTo(180+s*32,252-tall);c.lineTo(180+s*8,258-tall+8);c.lineTo(180+s*8,306);c.closePath();fo(c,shade(p.out,s<0?-.08:-.26),2.2);c.strokeStyle=p.ua;c.lineWidth=1.6;c.stroke()}
 if(K===3){c.save();for(const s of[-1,1]){ellP(c,180+s*26,312,13,11);c.fillStyle=rgba('#7be0ff',.5);c.fill();c.strokeStyle='#0b0d14';c.lineWidth=3;c.stroke();c.strokeStyle=p.metal;c.lineWidth=1;c.stroke()}c.strokeStyle='#0b0d14';c.lineWidth=3;c.beginPath();c.moveTo(180-14,310);c.lineTo(180+14,310);c.stroke();c.restore()}}
function drawHeadgear(c,S,acc,p,skin){const h=S.head;if(!h)return;c.save();c.lineCap='round';
 if(h===1){c.beginPath();c.ellipse(HX,HY,HRX+7,HRY+7,0,Math.PI*1.03,Math.PI*1.97);c.strokeStyle='#10131f';c.lineWidth=6;c.stroke();c.strokeStyle=rgba(acc,.75);c.lineWidth=1.4;c.stroke();
  for(const s of[-1,1]){ellP(c,HX+s*(HRX+4),178,11,15);c.fillStyle='#10131f';c.fill();c.strokeStyle=p.metal;c.lineWidth=1.8;c.stroke();ellP(c,HX+s*(HRX+4),178,5,8);c.fillStyle=rgba(acc,.55);c.fill()}
  c.beginPath();c.moveTo(HX-HRX-6,190);c.quadraticCurveTo(HX-54,224,HX-26,220);c.strokeStyle='#10131f';c.lineWidth=3;c.stroke();c.shadowColor=acc;c.shadowBlur=8;c.fillStyle=acc;c.beginPath();c.arc(HX-26,220,3.2,0,6.3);c.fill()}
 if(h===2){rr(c,HX-70,158,140,38,17);c.fillStyle=rgba(acc,.2);c.fill();c.strokeStyle='#10131f';c.lineWidth=3.4;c.stroke();c.strokeStyle=rgba(acc,.8);c.lineWidth=1.2;c.stroke();
  c.strokeStyle=rgba('#fff',.4);c.lineWidth=2;c.beginPath();c.moveTo(HX-52,164);c.lineTo(HX-30,164);c.stroke();
  for(const s of[-1,1]){c.beginPath();c.moveTo(HX+s*70,172);c.lineTo(HX+s*(HRX+8),176);c.strokeStyle='#10131f';c.lineWidth=4;c.stroke()}}
 if(h===3){c.beginPath();c.ellipse(HX,HY-6,HRX+3,HRY-2,0,Math.PI*1.12,Math.PI*1.88);c.strokeStyle='#10131f';c.lineWidth=8;c.stroke();c.strokeStyle=p.metal;c.lineWidth=1.2;c.stroke();
  for(const s of[-1,1]){ellP(c,HX+s*25,104,18,16);c.fillStyle='#141824';c.fill();c.strokeStyle=p.metal;c.lineWidth=1.8;c.stroke();ellP(c,HX+s*25,104,12.5,11);c.fillStyle=rgba(acc,.6);c.fill();ellP(c,HX+s*21,100,4,3);c.fillStyle='rgba(255,255,255,.7)';c.fill()}
  c.beginPath();c.moveTo(HX-7,104);c.lineTo(HX+7,104);c.strokeStyle='#141824';c.lineWidth=5;c.stroke()}
 c.restore()}
function headStack(c,S,p,hc,skin,acc,t,race,eye){
 for(const s of[-1,1]){c.beginPath();
  if(race.horns){c.moveTo(HX+s*(HRX-2),166);c.lineTo(HX+s*(HRX+34),136);c.lineTo(HX+s*(HRX-2),194)}
  else c.ellipse(HX+s*(HRX+1),178,10,17,0,0,6.3);
  c.fillStyle=shade(skin,-.08);c.fill();c.strokeStyle=shade(skin,-.5);c.lineWidth=1.6;c.stroke();
  if(race.horns){c.beginPath();c.moveTo(HX+s*(HRX+2),168);c.lineTo(HX+s*(HRX+22),145);c.lineTo(HX+s*(HRX+2),186);c.fillStyle=shade(skin,-.22);c.fill()}
  else{ellP(c,HX+s*(HRX+1),178,5,10);c.fillStyle=shade(skin,-.2);c.fill()}}
 drawHead(c,skin);drawFace(c,S,skin,hc,t,race.horns,eye);drawBeard(c,S,hc);drawMouth(c,skin,S.expr);
 if(race.horns){c.save();c.shadowColor=acc;c.shadowBlur=10;c.strokeStyle=acc;c.lineWidth=2;c.lineCap='round';c.globalAlpha=.7+.3*Math.sin(t*3);
  for(const s of[-1,1])for(let i=0;i<3;i++){c.beginPath();c.moveTo(HX+s*(24+i*6),194+i*3);c.lineTo(HX+s*(34+i*6),204+i*3);c.stroke()}c.restore()}
 if(S.role===1){c.save();c.strokeStyle=acc;c.shadowColor=acc;c.shadowBlur=10;c.lineWidth=2;c.beginPath();c.arc(HX+30,177,15,0,6.3);c.stroke();
  c.beginPath();c.moveTo(HX+30,158);c.lineTo(HX+30,164);c.moveTo(HX+30,190);c.lineTo(HX+30,196);c.moveTo(HX+45,177);c.lineTo(HX+51,177);c.stroke();
  c.beginPath();c.moveTo(HX+45,171);c.lineTo(HX+HRX-2,166);c.stroke();c.restore()}
 if(race.horns)drawHorns(c,S,acc);
 hairFront(c,S,hc,skin);hairOver(c,S,hc);
 if(S.role===5&&S.head!==1){c.save();c.lineCap='round';c.beginPath();c.ellipse(HX,HY,HRX+7,HRY+7,0,Math.PI*1.03,Math.PI*1.97);c.strokeStyle='#12162a';c.lineWidth=5;c.stroke();c.strokeStyle=rgba(acc,.7);c.lineWidth=1.4;c.stroke();
  ellP(c,HX-HRX-5,178,10,13);c.fillStyle='#12162a';c.fill();c.strokeStyle=acc;c.lineWidth=1.8;c.stroke();
  c.beginPath();c.moveTo(HX-HRX-8,188);c.quadraticCurveTo(HX-52,222,HX-24,218);c.strokeStyle='#12162a';c.lineWidth=3;c.stroke();
  c.shadowColor=acc;c.shadowBlur=8;c.fillStyle=acc;c.beginPath();c.arc(HX-24,218,3.2,0,6.3);c.fill();c.restore()}
 drawHeadgear(c,S,acc,p,skin)}
function guardShape(c,i,r){c.beginPath();
 if(i===0){c.arc(0,0,r,0,6.3)}
 else if(i===1){rr(c,-r*.85,-r*.85,r*1.7,r*1.7,r*.25)}
 else if(i===2){const n=6;for(let k=0;k<n*2;k++){const a=-Math.PI/2+k*Math.PI/n,rad=k%2?r*.7:r*1.2;const x=Math.cos(a)*rad,y=Math.sin(a)*rad;k?c.lineTo(x,y):c.moveTo(x,y)}c.closePath()}
 else if(i===3){for(let k=0;k<4;k++){const a=k*Math.PI/2,cx0=Math.cos(a)*r*.52,cy0=Math.sin(a)*r*.52;c.moveTo(cx0+r*.56,cy0);c.arc(cx0,cy0,r*.56,0,6.3)}}
 else if(i===4){c.ellipse(0,0,r*.85,r*1.1,0,0,6.3)}
 else{const n=9;for(let k=0;k<n*2;k++){const a=-Math.PI/2+k*Math.PI/n,rad=k%2?r*.6:r*(1.05+.28*((k>>1)%2));const x=Math.cos(a)*rad,y=Math.sin(a)*rad;k?c.lineTo(x,y):c.moveTo(x,y)}c.closePath()}}
function bladePath(c,B,x0,w,tipK,tip){const n=28,a=[],b=[];for(let i=0;i<=n;i++){const u=i/n,x=x0+(B.L-x0)*u,y=-B.cv*u*u,hw=w/2*(1-tipK*u);a.push([x,y-hw]);b.push([x,y+hw])}
 const ex=B.L+tip,ey=-B.cv+(w/2)*(1-tipK)*.3;c.beginPath();a.forEach((q,i)=>i?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1]));c.lineTo(ex,ey);for(let i=n;i>=0;i--)c.lineTo(b[i][0],b[i][1]);c.closePath();return{a,b}}
function drawKatana(c,S,sheathed,p,glow){
 const B=D.blades[S.blade],wr=D.wraps[S.wrap],shc=D.sheaths[S.sheath].c,me=p.metal,hl=74,x0=hl+8,ol='#07080d';
 c.save();c.lineJoin='round';
 if(sheathed){const w=B.w+8;const{a,b}=bladePath(c,B,x0,w,.12,3);const g=c.createLinearGradient(0,-w,0,w);g.addColorStop(0,shade(shc,.3));g.addColorStop(.5,shc);g.addColorStop(1,shade(shc,-.4));c.fillStyle=g;c.fill();c.strokeStyle=ol;c.lineWidth=2;c.stroke();
  c.strokeStyle=rgba('#fff',.22);c.lineWidth=1.6;c.beginPath();for(let i=2;i<a.length-2;i++){const q=[a[i][0],a[i][1]+3];i>2?c.lineTo(q[0],q[1]):c.moveTo(q[0],q[1])}c.stroke();
  rr(c,x0-2,-w/2-2,13,w+4,2);fo(c,me,1.6);const e=b.length-1;ellP(c,B.L-1,-B.cv,7,w/2+1);fo(c,me,1.6);
  c.fillStyle=p.ua;rr(c,x0+44,-w/2-1,7,w+2,2);c.fill();c.strokeStyle=ol;c.lineWidth=1.2;c.stroke()}
 else{const w=B.w;const{a,b}=bladePath(c,B,x0-4,w,.3,16);const g=c.createLinearGradient(0,-w/2,0,w/2);g.addColorStop(0,'#f5f8fc');g.addColorStop(.5,'#b4bfd0');g.addColorStop(1,'#e8eef7');c.fillStyle=g;c.fill();c.strokeStyle=ol;c.lineWidth=1.8;c.stroke();
  c.save();c.shadowColor=glow;c.shadowBlur=9;c.strokeStyle=rgba(glow,.95);c.lineWidth=1.6;c.beginPath();for(let i=0;i<b.length;i++){i?c.lineTo(b[i][0],b[i][1]-.8):c.moveTo(b[i][0],b[i][1]-.8)}c.stroke();c.restore();
  c.strokeStyle='rgba(60,70,90,.55)';c.lineWidth=1;c.beginPath();for(let i=3;i<a.length-2;i++){const y=(a[i][1]+b[i][1])/2+B.w*.14+Math.sin(i*1.1)*1.1;i>3?c.lineTo(a[i][0],y):c.moveTo(a[i][0],y)}c.stroke();
  if(S.blade===4){c.fillStyle='#0c1018';for(let i=10;i<=22;i+=3){const x=a[i][0],y=a[i][1];c.beginPath();c.moveTo(x-4,y-.5);c.lineTo(x,y+6);c.lineTo(x+4,y-.5);c.closePath();c.fill()}}}
 // handle
 c.save();rr(c,0,-6.8,hl+2,13.6,3);c.fillStyle=wr.a;c.fill();c.clip();c.strokeStyle=wr.b;c.lineWidth=2;
 if(S.wrap===3){for(let x=6;x<hl;x+=9){c.beginPath();c.moveTo(x,-7);c.lineTo(x,7);c.stroke()}}
 else{for(let x=-8;x<hl+6;x+=11){c.beginPath();c.moveTo(x,-7);c.lineTo(x+13,7);c.moveTo(x+13,-7);c.lineTo(x,7);c.stroke()}}
 c.restore();rr(c,0,-6.8,hl+2,13.6,3);c.strokeStyle=ol;c.lineWidth=2;c.stroke();
 rr(c,hl-8,-8.5,11,17,2);fo(c,me,1.6);
 // pommel
 const pm=S.pommel;c.beginPath();if(pm===0)c.arc(-2,0,8,0,6.3);else if(pm===1)rr(c,-9,-8.5,10,17,2);else if(pm===2){c.moveTo(1,-8);c.lineTo(-7,-8);c.lineTo(-16,0);c.lineTo(-7,8);c.lineTo(1,8);c.closePath()}else c.arc(-7,0,7.5,0,6.3);
 if(pm===3){c.strokeStyle=ol;c.lineWidth=5.6;c.stroke();c.strokeStyle=me;c.lineWidth=3;c.stroke()}else fo(c,me,1.8);
 // guard
 c.save();c.translate(hl+4,0);c.scale(.34,1);guardShape(c,S.guard,19);const gg=c.createLinearGradient(-19,-19,19,19);gg.addColorStop(0,shade(me,.3));gg.addColorStop(1,shade(me,-.45));c.fillStyle=gg;c.fill();c.strokeStyle=ol;c.lineWidth=3;c.stroke();c.restore();
 c.restore()}
function drawFull(c,S,t){
 t=t||0;const race=D.races[S.race],skin=(race.horns?D.riftSkins:D.skins)[S.skin],hc=D.hairColors[S.hairColor],acc=D.accents[S.accent],eye=D.eyes[S.eye];
 skinCache=skin;const p=P(S),bw=[.9,1,1.12][S.build];
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,W,H);drawBg(c,acc,t);
 c.save();c.translate(93.6,16+Math.sin(t*1.7)*1.2);c.scale(.48,.48);
 ellP(c,180,1012,150,17);c.fillStyle='rgba(0,0,0,.5)';c.fill();c.strokeStyle=rgba(acc,.55);c.lineWidth=3;ellP(c,180,1012,130,12);c.stroke();
 if(S.role===3)gearBack(c,S,p.out,acc,t);
 if(S.layer===3)drawCape(c,S,p,bw,t);
 hairBack(c,S,hc);
 if(S.carry===1){c.save();c.translate(262,204);c.rotate(2.0);c.scale(.95,.95);drawKatana(c,S,true,p,acc);c.restore()}
 let g=c.createLinearGradient(0,225,0,300);g.addColorStop(0,shade(skin,-.25));g.addColorStop(1,shade(skin,-.4));c.fillStyle=g;c.fillRect(158,225,44,56);
 for(const s of[-1,1])drawLeg(c,S,p,s,bw);
 for(const s of[-1,1])drawBoot(c,S,p,s,bw);
 drawUnder(c,S,p,bw);
 drawVestEtc(c,S,p,bw,t);
 drawBelt(c,S,p,bw);
 if(S.carry===0){c.save();c.translate(180+tw(596,bw)-34,586);c.rotate(1.36);c.scale(.8,.8);drawKatana(c,S,true,p,acc);c.restore()}
 bodyArms(c,S,p,bw);
 drawShoulders(c,S,p,bw);
 drawCollarFull(c,S,p,bw);
 if(S.squad!==IND){c.save();c.translate(180-40*bw,346);c.scale(.76,.76);emblem(c,S.emb,0,0,p.metal,p.out);c.restore()}
 if(S.role===2||S.role===4)gearFront(c,S,p.out,acc,t);
 headStack(c,S,p,hc,skin,acc,t,race,eye);
 c.restore();
 const vg=c.createRadialGradient(180,260,150,180,260,340);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=vg;c.fillRect(0,0,W,H)}
function drawBust(c,S,t){
 t=t||0;const race=D.races[S.race],skin=(race.horns?D.riftSkins:D.skins)[S.skin],hc=D.hairColors[S.hairColor],acc=D.accents[S.accent],eye=D.eyes[S.eye];
 const p=P(S),out=p.out,ua=p.ua;skinCache=skin;
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,W,H);drawBg(c,acc,t);
 c.save();c.translate(0,Math.sin(t*1.7)*1.6);
 gearBack(c,S,out,acc,t);
 if(S.carry===1){c.save();c.translate(300,262);c.rotate(2.05);c.scale(1.05,1.05);drawKatana(c,S,true,p,acc);c.restore()}
 hairBack(c,S,hc);
 let g=c.createLinearGradient(0,225,0,300);g.addColorStop(0,shade(skin,-.25));g.addColorStop(1,shade(skin,-.4));c.fillStyle=g;c.fillRect(158,225,44,80);
 g=c.createLinearGradient(0,240,0,275);g.addColorStop(0,'rgba(0,0,0,.4)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(158,240,44,40);
 drawBody(c,S,out,ua,acc,skin,t);
 gearFront(c,S,out,acc,t);
 headStack(c,S,p,hc,skin,acc,t,race,eye);
 c.restore();
 const vg=c.createRadialGradient(180,260,150,180,260,340);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,.55)');c.fillStyle=vg;c.fillRect(0,0,W,H)}
function drawCharacter(c,S,t){if(S.view===1)drawBust(c,S,t);else drawFull(c,S,t)}
function drawWeapon(c,S,t){
 const p=P(S),acc=D.accents[S.accent],B=D.blades[S.blade];
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,360,200);
 let g=c.createLinearGradient(0,0,0,200);g.addColorStop(0,'#0a0e22');g.addColorStop(1,'#151b3c');c.fillStyle=g;c.fillRect(0,0,360,200);
 g=c.createRadialGradient(150,70,5,150,70,200);g.addColorStop(0,rgba(acc,.25));g.addColorStop(1,rgba(acc,0));c.fillStyle=g;c.fillRect(0,0,360,200);
 const sc=Math.min(.86,300/(B.L+24));
 c.save();c.translate(34,48);c.scale(sc,sc);drawKatana(c,S,false,p,acc);c.restore();
 c.save();c.translate(34,112);c.scale(sc,sc);drawKatana(c,S,true,p,acc);c.restore();
 c.save();c.translate(322,168);c.beginPath();c.arc(0,0,26,0,6.3);c.fillStyle='rgba(0,0,0,.45)';c.fill();c.strokeStyle=rgba(p.metal,.6);c.lineWidth=1.2;c.stroke();
 guardShape(c,S.guard,17);const gg=c.createLinearGradient(-17,-17,17,17);gg.addColorStop(0,shade(p.metal,.3));gg.addColorStop(1,shade(p.metal,-.4));c.fillStyle=gg;c.fill();c.strokeStyle='#07080d';c.lineWidth=2;c.stroke();ellP(c,0,0,3,3);c.fillStyle='#07080d';c.fill();c.restore();
 c.fillStyle='rgba(255,255,255,.55)';c.font='10px sans-serif';c.fillText('Drawn',34,24);c.fillText('Sheathed',34,92);c.fillText('Guard',302,146)}
