const D={
 points:12,maxStat:8,slots:8,sideMin:7,birthMax:12,
 stats:[["Strike","Melee and bullet power."],["Guard","Shield durability and body toughness."],["Agility","Move speed and dodge window."],["Reach","Range and projectile speed."],["Tactics","Utility efficiency and squad support."]],
 races:[
  {n:"Human",d:"Adaptable and quick to recover. No Aether bonus.",ab:0,horns:false,rec:-10},
  {n:"Riftborn",d:"Horned people from beyond the Gates. +2 Aether, but slower recovery.",ab:2,horns:true,rec:15}],
 skins:["#ffe0bd","#eac086","#cd9660","#a56e41","#805434","#603e28","#462d1e","#302018"],
 riftSkins:["#bec8d7","#7896c8","#966ebe","#c85a50","#5aa08c","#46465a","#dcc88c","#282837"],
 eyes:["#3a2a20","#1a1a1a","#4a90e2","#3cb371","#c0392b","#f1c40f"],
 hairStyles:["Bald","Low Fade","Waves","High-Top Fade","Afro","Curly Coils","Two-Strand Twists","Cornrows","Cornrows + Tails","Box Braids","Locs","Fro-Hawk","Top Bun","Spiky","Side-Swept","Messy Fringe","Long Ponytail","Taper Curls"],
 hairColors:["#0f0c0c","#2d1e16","#5f2d1e","#d7af50","#bebec8","#3c6edc","#c8323c","#f5f5f5","#8c46c8"],
 beards:["Clean","Stubble","Goatee","Full Beard"],
 hornStyles:["Ram Curl","Straight Pair","Swept Back","Crown","Single Horn","Branching","Short Nubs"],
 hornColors:["#e6dcc3","#19191e","#be4628","#a0d2eb","#d7b446","#46966e"],
 outfits:["#232d50","#1e1e1e","#962828","#286e46","#e6e6eb","#6e3c96"],
 accents:["#50c8ff","#78ffc8","#ffaa3c","#ff5aa0","#be78ff","#fff05a"],
 roles:[
  {n:"Vanguard",r:"Close",b:"Strike",d:"Front-line blade fighter. +1 Strike."},
  {n:"Gunner",r:"Mid",b:"Agility",d:"Mobile mid-range shooter. +1 Agility."},
  {n:"Barrager",r:"Mid",b:"Aether",d:"Splits big energy cubes into barrages. Reserve-hungry. +1 Aether."},
  {n:"Marksman",r:"Far",b:"Reach",d:"Long-range lance sniper. +1 Reach."},
  {n:"Snare Layer",r:"Support",b:"Tactics",d:"Trap specialist who controls space. +1 Tactics."},
  {n:"Coordinator",r:"Support",b:"Tactics",d:"Field controller who runs utility and squad support. +1 Tactics."}],
 triggers:[
  {n:"Edge Blade",t:"Melee",c:4,d:"Standard energy sword."},
  {n:"Twin Edge",t:"Melee",c:5,d:"Paired short blades. Fast combos."},
  {n:"Arc Bolt",t:"Bullet",c:3,d:"Quick single shot."},
  {n:"Prism Barrage",t:"Bullet",c:7,d:"Cube that splits into many shots."},
  {n:"Long Lance",t:"Sniper",c:6,d:"Piercing long-range beam."},
  {n:"Aegis Plate",t:"Defense",c:4,d:"Deployable shield."},
  {n:"Wall Panel",t:"Defense",c:5,d:"Large fixed barrier that blocks bullets."},
  {n:"Tripmine",t:"Trap",c:5,d:"Proximity explosive."},
  {n:"Snare Box",t:"Trap",c:6,d:"Places a trap that grabs enemies."},
  {n:"Veil",t:"Optional",c:5,d:"Visual camouflage. Radar still sees you."},
  {n:"Shroud",t:"Optional",c:4,d:"Hides you from radar. Not from eyes."},
  {n:"Blink",t:"Optional",c:4,d:"Short-range teleport."},
  {n:"Tether Wire",t:"Optional",c:3,d:"Stretching wires for traversal and snaring."},
  {n:"Decoy Beacon",t:"Optional",c:3,d:"Fake signal that confuses enemy radar."},
  {n:"Gale Step",t:"Optional",c:4,d:"Air-dash platforms."}],
 sides:[
  {n:"Pulse Sense",d:"Senses nearby enemies through walls."},
  {n:"Overclock",d:"Short burst of speed when hurt."},
  {n:"Phase Mend",d:"Slowly repairs your combat body."}],
 factions:[
  {n:"Hardliners",d:"Destroy every invader. No exceptions.",s:"You stand with the Hardliners, who believe an invader spared today becomes tomorrow's threat."},
  {n:"Moderates",d:"Protect the city and keep the peace where possible.",s:"You side with the Moderates, who believe not every visitor from beyond the Gates is an enemy."},
  {n:"Pathfinders",d:"Push beyond the Gates to learn the truth.",s:"You follow the Pathfinders, who want to cross the Gates and find where the invaders came from."}],
 origins:[
  {n:"Rift Survivor",d:"You grew up beside the first Gate breach.",s:"You were a child when the first Gate tore open over your street. You never forgot the sound it made."},
  {n:"Academy Prodigy",d:"Top of your training class.",s:"You topped every exam at the Watch Academy, and everyone expects great things from you."},
  {n:"Civilian Volunteer",d:"You signed up after a Gate hit your school.",s:"You were an ordinary student until a Gate opened near your school and you decided to help."},
  {n:"Gate-Born",d:"Nobody knows where you came from.",s:"Your earliest memory is stepping out of a closing Gate. The Watch took you in, and they still watch you closely."}]
};

D.uniBase=['#232d50','#1e1e1e','#962828','#286e46','#e6e6eb','#6e3c96','#2f3a45','#1f5f66','#3b2f2a','#2a3f7a','#5a2b2b','#8da7c9','#1c1e26','#4a505c'];
D.uniAcc=['#50c8ff','#78ffc8','#ffaa3c','#ff5aa0','#be78ff','#fff05a','#e8e8e8','#c9a24a','#ff6a3c','#7be0a0','#d9d2c0','#1b2a55','#b3222f','#7d8492'];
D.layers=['Short Jacket','Plated Vest','Long Coat','Caped Jacket','Zip Vest','Harness Vest'];
D.collars=['High Collar','Mandarin','Open V','Goggle Collar'];
D.trims=['Piping','Diagonal Stripe','Chevron','Vertical Seam','Ring Chain'];
D.emblems=['Flame','Wave','Bloom','Crescent','Lantern','Wing','Plain','Crown'];
D.squads=[
 {n:'Ashfall Company',d:'Charcoal and ember orange. Hard-hitting front-line squad.',ub:1,ua:8,layer:1,collar:0,trim:1,emb:0,me:'#e08a3c',kit:[0,2,2,2,1,1,2,0]},
 {n:'Tidewatch',d:'Deep teal and white. Calm, defensive specialists.',ub:7,ua:6,layer:0,collar:1,trim:2,emb:1,me:'#dfe8ea',kit:[1,1,1,1,0,0,0,1]},
 {n:'Ironbloom',d:'Forest green and gold. Scouts and trap-layers.',ub:3,ua:7,layer:4,collar:3,trim:0,emb:2,me:'#c9a24a',kit:[0,1,3,1,1,1,1,3]},
 {n:'Nightjar Unit',d:'Midnight purple and silver. Stealth and recon.',ub:5,ua:6,layer:2,collar:0,trim:3,emb:3,me:'#b9bfd0',kit:[2,0,1,2,2,2,1,0]},
 {n:'Crimson Lantern',d:'Crimson and cream. Fast strike team.',ub:2,ua:10,layer:0,collar:3,trim:1,emb:4,me:'#e9dfc3',kit:[0,1,1,0,1,0,0,2]},
 {n:'Skyline Wing',d:'Sky blue and navy. Snipers and air support.',ub:11,ua:11,layer:3,collar:2,trim:2,emb:5,me:'#e8eef7',kit:[1,3,0,1,0,2,0,1]},
 {n:'Obsidian Crown',d:'Near-black with thin red piping and gold crowns. Elite shock squad.',ub:12,ua:12,layer:4,collar:0,trim:0,emb:7,me:'#c9a24a',kit:[2,2,2,2,2,1,1,1]},
 {n:'Unaffiliated',d:'No squad yet: plain gray recruit kit. Join a squad to unlock its colors and crest.',ub:13,ua:13,layer:0,collar:2,trim:0,emb:6,me:'#8a8f99',kit:[0,0,0,0,0,0,0,0]}];
const IND=7;
D.unders=['Crew Neck','High Neck','Layered Sleeves'];D.shoulders=['None','Light Plates','Segmented Pauldrons','Single Pauldron'];D.fores=['None','Bracers','Segmented Guards','Wrapped Guards'];
D.gloves=['None','Fingerless','Full Gloves','Armored Gloves'];D.belts=['Plain Belt','Pouch Belt','Sheath Belt','Utility Belt'];D.pantsN=['Fitted','Cargo','Tapered'];D.bootsN=['Low Boots','Tall Boots','Armored Boots'];
D.heads=['None','Headset','Visor','Goggles'];D.builds=['Lean','Average','Broad'];D.exprs=['Calm','Determined','Smirk','Tired'];D.carries=['Hip','Back','Hidden'];
D.blades=[{n:'Classic',L:330,cv:8,w:12},{n:'Curved',L:320,cv:26,w:12},{n:'Odachi',L:430,cv:18,w:13},{n:'Wakizashi',L:220,cv:10,w:12},{n:'Notched',L:300,cv:5,w:19}];
D.guards=['Round','Square','Crown','Four-Leaf','Disc','Flame'];D.pommels=['Round Cap','Flat Cap','Spiked','Ring'];
D.wraps=[{n:'Black and Red Diamond',a:'#14151a',b:'#b3222f'},{n:'Gold Wrap',a:'#b8923a',b:'#e8cf7a'},{n:'White Cord',a:'#e8e6e0',b:'#aaa596'},{n:'Plain Leather',a:'#5b3b26',b:'#7a5236'},{n:'Layered Steel Cord',a:'#2c3a4a',b:'#8da7c9'}];
D.sheaths=[{n:'Lacquer Black',c:'#15161b'},{n:'Dark Red',c:'#6e1a22'},{n:'Gunmetal',c:'#4a4f5c'},{n:'Deep Teal',c:'#17565e'},{n:'Wood',c:'#8a5a34'}];

const W=360,H=520,HX=180,HY=172,HRX=62,HRY=74;
function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
function hex2rgb(h){const n=parseInt(h.slice(1),16);return[n>>16&255,n>>8&255,n&255]}
function shade(h,a){const[r,g,b]=hex2rgb(h);const t=a<0?0:255,p=Math.abs(a);return'#'+[r,g,b].map(v=>Math.round(v+(t-v)*p).toString(16).padStart(2,'0')).join('')}
function mix(a,b,p){const x=hex2rgb(a),y=hex2rgb(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*p).toString(16).padStart(2,'0')).join('')}
function rgba(h,a){const[r,g,b]=hex2rgb(h);return'rgba('+r+','+g+','+b+','+a+')'}
function rr(c,x,y,w,h,r){c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()}
function ellP(c,x,y,rx,ry){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2)}
function topY(x){const d=Math.max(-1,Math.min(1,(x-HX)/HRX));return HY-HRY*Math.sqrt(1-d*d)}
function bez(p0,p1,p2,n){const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*p0[0]+2*u*t*p1[0]+t*t*p2[0],u*u*p0[1]+2*u*t*p1[1]+t*t*p2[1]])}return o}
function hairGrad(c,hc){const g=c.createLinearGradient(HX-70,30,HX+70,190);g.addColorStop(0,shade(hc,.24));g.addColorStop(.5,hc);g.addColorStop(1,shade(hc,-.3));return g}
function taper(c,pts,w0,w1,col,glow){
 const L=[],R=[],n=pts.length;
 for(let i=0;i<n;i++){const p=pts[i],a=pts[Math.max(0,i-1)],b=pts[Math.min(n-1,i+1)];
  let dx=b[0]-a[0],dy=b[1]-a[1];const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;
  const w=(w0+(w1-w0)*i/(n-1))/2;
  L.push([p[0]-dy*w,p[1]+dx*w]);R.push([p[0]+dy*w,p[1]-dx*w]);}
 const g=c.createLinearGradient(pts[0][0],pts[0][1],pts[n-1][0],pts[n-1][1]);
 g.addColorStop(0,shade(col,-.4));g.addColorStop(.5,col);g.addColorStop(1,shade(col,.3));
 c.beginPath();c.moveTo(L[0][0],L[0][1]);L.forEach(p=>c.lineTo(p[0],p[1]));
 for(let i=n-1;i>=0;i--)c.lineTo(R[i][0],R[i][1]);c.closePath();
 c.fillStyle=g;c.fill();c.strokeStyle=shade(col,-.6);c.lineWidth=1.6;c.stroke();
 c.strokeStyle=rgba(shade(col,-.5),.5);c.lineWidth=1;
 for(let i=3;i<n-2;i+=3){c.beginPath();c.moveTo(L[i][0],L[i][1]);c.lineTo(R[i][0],R[i][1]);c.stroke()}
 c.beginPath();pts.forEach((p,i)=>{const q=L[i],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(i)c.lineTo(m[0],m[1]);else c.moveTo(m[0],m[1])});
 c.strokeStyle=rgba(shade(col,.5),.7);c.lineWidth=1.8;c.stroke();
 if(glow){const p=pts[n-1];const rg=c.createRadialGradient(p[0],p[1],0,p[0],p[1],14);rg.addColorStop(0,rgba(glow,.9));rg.addColorStop(1,rgba(glow,0));c.fillStyle=rg;c.beginPath();c.arc(p[0],p[1],14,0,6.3);c.fill()}
}
function braid(c,x,y0,y1,w,col){const dk=shade(col,-.45),lt=shade(col,.22);
 for(let y=y0,i=0;y<y1;y+=8,i++){const o=(i%2?1:-1)*w*.22;ellP(c,x+o,y,w*.5,6);c.fillStyle=i%2?col:lt;c.fill();c.strokeStyle=dk;c.lineWidth=1;c.stroke();}
 ellP(c,x,y1,w*.3,5);c.fillStyle=dk;c.fill();}
function loc(c,x,y0,y1,w,col,ph){c.lineCap='round';
 const path=o=>{c.beginPath();for(let y=y0;y<=y1;y+=4){const xx=x+o+Math.sin(y*.05+ph)*3;if(y===y0)c.moveTo(xx,y);else c.lineTo(xx,y)}};
 path(0);c.strokeStyle=shade(col,-.5);c.lineWidth=w+2;c.stroke();
 path(0);c.strokeStyle=col;c.lineWidth=w;c.stroke();
 path(-w*.2);c.strokeStyle=rgba(shade(col,.4),.55);c.lineWidth=w*.22;c.stroke();
 c.strokeStyle=shade(col,-.45);c.lineWidth=1;
 for(let y=y0+8;y<y1;y+=11){const xx=x+Math.sin(y*.05+ph)*3;c.beginPath();c.moveTo(xx-w/2,y);c.lineTo(xx+w/2,y+3);c.stroke()}}
function hairPath(c,yCut,e){
 const xw=(HRX+e)*Math.sqrt(Math.max(0,1-Math.pow((yCut-HY)/(HRY+e),2)));
 c.beginPath();c.moveTo(0,0);c.lineTo(W,0);c.lineTo(W,yCut+4);c.lineTo(HX+xw+2,yCut+4);c.quadraticCurveTo(HX,yCut+18,HX-xw-2,yCut+4);c.lineTo(0,yCut+4);c.closePath();
 return xw}
function capFill(c,yCut,e,col){
 c.save();const xw=hairPath(c,yCut,e);c.clip();
 ellP(c,HX,HY,HRX+e,HRY+e);c.fillStyle=hairGrad(c,col);c.fill();c.strokeStyle=shade(col,-.55);c.lineWidth=2;c.stroke();c.restore();
 c.beginPath();c.moveTo(HX+xw+2,yCut+4);c.quadraticCurveTo(HX,yCut+18,HX-xw-2,yCut+4);c.strokeStyle=rgba(shade(col,-.55),.85);c.lineWidth=1.6;c.stroke();
 c.save();ellP(c,HX,HY,HRX,HRY);c.clip();c.beginPath();c.moveTo(HX+xw,yCut+8);c.quadraticCurveTo(HX,yCut+22,HX-xw,yCut+8);c.strokeStyle='rgba(0,0,0,.14)';c.lineWidth=7;c.stroke();c.restore()}
function sideburns(c,col){c.globalAlpha=.6;c.fillStyle=col;rr(c,HX-HRX+1,124,9,50,4);c.fill();rr(c,HX+HRX-10,124,9,50,4);c.fill();c.globalAlpha=1}
function gloss(c,hc,st){
 if(st===0)return;
 c.save();c.lineCap='round';c.strokeStyle=rgba(shade(hc,.7),.5);c.lineWidth=4;c.beginPath();
 if(st===4)c.ellipse(HX-10,112,82,80,0,-2.7,-1.75);
 else if(st===3)c.ellipse(HX-6,96,38,40,0,-2.9,-1.9);
 else if(st===11)c.ellipse(HX-4,70,22,44,0,-2.8,-1.9);
 else if(st===12)c.ellipse(HX-4,62,18,16,0,-2.9,-2.0);
 else c.ellipse(HX-8,HY-6,HRX-4,HRY-8,0,-2.55,-1.85);
 c.stroke();c.restore()}
