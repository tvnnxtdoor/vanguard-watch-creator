function pick(n){return Math.floor(Math.random()*n)}
$('rand').onclick=()=>{S.race=pick(2);S.birth=1+pick(D.birthMax);S.skin=pick(8);S.eye=pick(6);S.hair=pick(D.hairStyles.length);
 S.hairColor=pick(9);S.beard=pick(4);S.horn=pick(7);S.hornColor=pick(6);applySquad(pick(D.squads.length-1));S.build=pick(3);S.expr=pick(4);S.under=pick(3);S.shoulder=pick(4);S.fore=pick(4);S.glove=pick(4);S.belt=pick(4);S.pants=pick(3);S.boots=pick(3);S.head=pick(4);S.layer=pick(6);S.collar=pick(4);S.trim=pick(5);
 S.blade=pick(5);S.guard=pick(6);S.wrap=pick(5);S.pommel=pick(4);S.sheath=pick(5);S.accent=pick(6);S.role=pick(6);S.origin=pick(4);S.faction=pick(3);
 S.alloc=[0,0,0,0,0];for(let i=0;i<D.points;i++){const k=pick(5);if(S.alloc[k]<D.maxStat)S.alloc[k]++}
 S.loadout=[];D.triggers.map((_,i)=>i).sort(()=>Math.random()-.5).forEach(i=>{if(S.loadout.length<D.slots&&cost()+D.triggers[i].c<=cap())S.loadout.push(i)});
 S.side=aether()>=D.sideMin?pick(4)-1:-1;update()};
$('png').onclick=()=>{const a=document.createElement('a');a.download=(S.name||'agent')+'.png';a.href=cv.toDataURL('image/png');a.click()};
const KEY='vanguard_watch_chars_v2';
$('vfull').onclick=()=>{S.view=0;update()};$('vbust').onclick=()=>{S.view=1;update()};
$('save').onclick=()=>{const all=JSON.parse(localStorage.getItem(KEY)||'{}');all[$('slot').value]=JSON.parse(JSON.stringify(S));localStorage.setItem(KEY,JSON.stringify(all));$('sum').textContent='Saved to slot '+$('slot').value};
$('load').onclick=()=>{const all=JSON.parse(localStorage.getItem(KEY)||'{}'),d=all[$('slot').value];if(!d){$('sum').textContent='Slot is empty';return}
 Object.assign(S,d);delete S.sideI;refs.name.value=S.name;update()};

let lines=[],li=0,typing=false,timer=null;
function storyLines(){const o=D.origins[S.origin],a=aether(),L=['Vanguard Watch Headquarters. The alarms have not stopped for three days.',o.s];
 if(race().horns)L.push('You are Riftborn. The horns mark you as someone who came through a Gate, and the scanners can barely measure your reserve.');
 L.push(D.factions[S.faction].s,`Commander Hale looks up from the map table. "So you're ${S.name}. A ${role().n}, I hear."`,
  `Your reserve reads Aether ${a}. After a broken body, expect about ${recov()} seconds to recover.`,
  `Your rank is Cadet. Earn 3,000 drill points with ${D.triggers[S.loadout[0]].n} to be promoted to Regular and form a squad.`);
 if(S.side>=0)L.push(`The medic frowns at your readings. "That reserve is rare. You carry a side-effect: ${D.sides[S.side].n}."`);
 L.push('"Gates are opening faster than we can close them. Report to the east district."','Chapter 1: The Eastern Breach begins. (More chapters, squads and combat come next.)');return L}
function showLine(){clearInterval(timer);if(li>=lines.length){$('story').classList.remove('show');return}
 const t=lines[li],el=$('stext');el.textContent='';let i=0;typing=true;
 timer=setInterval(()=>{el.textContent=t.slice(0,++i);if(i>=t.length){clearInterval(timer);typing=false}},22)}
function enlist(){if(S.name.trim().length<2){refs.err.textContent='Give your character a name (2+ letters).';showTab('p-id');return}
 if(!S.loadout.length){refs.err.textContent='Pick at least one trigger.';showTab('p-load');return}
 refs.err.textContent='';lines=storyLines();li=0;$('story').classList.add('show');showLine()}
$('snext').onclick=()=>{if(typing){clearInterval(timer);$('stext').textContent=lines[li];typing=false}else{li++;showLine()}};
$('sback').onclick=()=>{clearInterval(timer);$('story').classList.remove('show')};
build();showTab('p-id');update();
const scx=$('scv').getContext('2d'),wx=$('wcv').getContext('2d');
function loop(ms){const t=ms/1000;drawCharacter(cx,S,t);if($('p-blade').classList.contains('act'))drawWeapon(wx,S,t);if($('story').classList.contains('show'))drawCharacter(scx,S,t);requestAnimationFrame(loop)}
requestAnimationFrame(loop);

