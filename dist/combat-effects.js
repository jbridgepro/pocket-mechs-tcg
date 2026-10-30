/* Visual feedback only: game state remains authoritative. */
(function(){
'use strict';
const palettes={
  pyro:['#ff5722','🔥'],
  aqua:['#00b0ff','🌊'],
  lightning:['#ffd600','⚡'],
  arctic:['#00e5ff','❄️'],
  plant:['#00e676','🍃'],
  earth:['#ffab40','🪨'],
  aerial:['#1de9b6','🌪️'],
  toxic:['#aeea00','🧪'],
  cosmic:['#d500f9','✨'],
  shadow:['#7c4dff','🌑'],
  draconic:['#ff6e40','🐉'],
  combat:['#ff9100','💥'],
  fighting:['#ff9100','🥊'],
  beast:['#ffab91','🐾'],
  insect:['#76ff03','🪲']
};
let queue=[],timer=null,layer=null,token=0;

function board(mode){
  return document.querySelector(mode==='pvp'?'#matchContent .board-scroll':'#battle .board-scroll');
}

function capture(mode,unit){
  if(!unit)return null;
  const root=board(mode);
  if(!root)return null;
  const nodes=root.querySelectorAll(mode==='pvp'?'[data-unit]':'.mini');
  let node=[...nodes].find(n=>mode==='pvp'?n.dataset.unit===String(unit.uid):n.getAttribute('onclick')===`unitClick('${unit.uid}')`);
  if(!node){
    const row=(mode==='pvp'?unit.owner===(window.pvpVisualPlayer||0):unit.owner==='player')?1:0;
    node=root.querySelectorAll('.board-row')[row]?.children[unit.phase];
  }
  if(!node)return null;
  const r=node.getBoundingClientRect(),b=root.getBoundingClientRect();
  if(!r.width||!b.width)return null;
  return {
    x:r.left-b.left,
    y:r.top-b.top,
    w:r.width,
    h:r.height,
    html:node.matches('.mini,.pvp-unit')?node.cloneNode(true):null,
    node,
    uid:unit.uid,
    owner:unit.owner,
    name:unit.name,
    phase:unit.phase
  };
}

function enqueue(mode,event){
  if(!event||!board(mode))return;
  queue.push({mode,...event});
  if(!timer)next();
}

function cancel(){
  token++;
  queue=[];
  clearTimeout(timer);
  timer=null;
  if(layer)layer.remove();
  layer=null;
  document.querySelectorAll('.fx-lunge-up,.fx-lunge-down,.fx-surge,.mech-hit,.fx-board-shake').forEach(el=>{
    el.classList.remove('fx-lunge-up','fx-lunge-down','fx-surge','mech-hit','fx-board-shake');
  });
}

function esc(s){
  return String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}

function next(){
  if(!queue.length){timer=null;return}
  const e=queue.shift(),root=board(e.mode);
  if(!root||!root.closest('.screen.active')){next();return}
  window.GameAudio?.effect(e.kind,e.className);

  const b=root.getBoundingClientRect();
  layer=document.createElement('div');
  layer.className='combat-fx-layer';
  Object.assign(layer.style,{left:b.left+'px',top:b.top+'px',width:b.width+'px',height:b.height+'px'});
  layer.setAttribute('aria-hidden','true');
  document.body.appendChild(layer);

  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const palette=palettes[String(e.className||'').toLowerCase()]||['#00d2d3','✦'];
  const color=e.kind==='heal'?'#2ed573':(e.kind==='shield'||e.kind==='attach'?'#00d2d3':(e.kind==='status'?'#a55eea':palette[0]));
  layer.style.setProperty('--fx-color',color);

  // 1. Attacker animation (strike/lunge/surge)
  if(e.source&&e.source.node){
    const sNode=e.source.node;
    if(e.kind==='ability'||e.details?.attackType==='ability'||e.kind==='spore'||e.kind==='stomp'){
      sNode.classList.add('fx-surge');
      setTimeout(()=>sNode.classList.remove('fx-surge'),550);
    } else if(e.source.owner==='player'){
      sNode.classList.add('fx-lunge-up');
      setTimeout(()=>sNode.classList.remove('fx-lunge-up'),520);
    } else {
      sNode.classList.add('fx-lunge-down');
      setTimeout(()=>sNode.classList.remove('fx-lunge-down'),520);
    }
  }

  // 2. Ability Announcement Banner
  const isAbility=(e.kind==='ability'||e.details?.attackType==='ability'||e.kind==='spore'||e.kind==='stomp'||(e.details?.abilityName&&e.details.abilityName.length>0));
  if(isAbility){
    const abName=e.details?.abilityName||e.label||'SPECIAL ABILITY';
    const abDesc=e.details?.abilityText||'';
    const banner=document.createElement('div');
    banner.className='fx-ability-banner';
    banner.innerHTML=`<span class="fx-ability-kicker">✦ ABILITY ACTIVATION</span><b class="fx-ability-title">${palette[1]} ${esc(abName)}</b>${abDesc?`<small class="fx-ability-desc">${esc(abDesc)}</small>`:''}`;
    layer.appendChild(banner);
  }

  // 3. Projectile Beam (if different source and target)
  const hasProjectile=e.source&&e.target&&e.source!==e.target&&!reduced;
  if(hasProjectile){
    const x1=e.source.x+e.source.w/2,y1=e.source.y+e.source.h/2;
    const x2=e.target.x+e.target.w/2,y2=e.target.y+e.target.h/2;
    const dx=x2-x1,dy=y2-y1;
    const dist=Math.hypot(dx,dy);
    const angle=Math.atan2(dy,dx)*(180/Math.PI);

    const proj=document.createElement('div');
    proj.className='fx-projectile fx-'+(e.kind||'impact');
    Object.assign(proj.style,{
      left:x1+'px',
      top:y1+'px',
      '--dx':dx+'px',
      '--dy':dy+'px',
      '--angle':angle+'deg',
      '--dist':dist+'px'
    });
    proj.innerHTML=`<span class="fx-proj-trail"></span><span class="fx-proj-head">${e.kind==='spore'?'✿':e.kind==='stomp'?'🪨':palette[1]}</span>`;
    layer.appendChild(proj);
  }

  // 4. Target Impact and Floating Combat Text (FCT)
  const impactDelay=hasProjectile?220:0;
  setTimeout(()=>{
    if(token!==own)return;
    const targetPoint=e.target||e.source;
    if(!targetPoint)return;

    // Shake board slightly on kinetic hits
    if(!reduced&&(e.kind==='impact'||e.kind==='ability'||e.kind==='stomp')){
      root.classList.add('fx-board-shake');
      setTimeout(()=>root.classList.remove('fx-board-shake'),320);
    }

    // Shake defender node
    if(targetPoint.node){
      targetPoint.node.classList.add('mech-hit');
      setTimeout(()=>targetPoint.node?.classList.remove('mech-hit'),550);
    }

    // Impact burst visual
    const box=document.createElement('div');
    box.className='fx-point fx-'+(e.destroyed?'destroy':e.kind||'impact');
    Object.assign(box.style,{left:targetPoint.x+'px',top:targetPoint.y+'px',width:targetPoint.w+'px',height:targetPoint.h+'px'});
    if(e.destroyed&&targetPoint.html){
      const clone=targetPoint.html;
      clone.removeAttribute('id');
      clone.removeAttribute('onclick');
      clone.disabled=true;
      clone.tabIndex=-1;
      box.appendChild(clone);
    }
    const burst=document.createElement('span');
    burst.className='fx-burst';
    burst.textContent=e.kind==='spore'?'✿':e.kind==='stomp'?'💥':e.kind==='heal'?'✚':e.kind==='shield'||e.kind==='attach'?'⬡':e.kind==='status'?'◌':e.kind==='deploy'?'⌖':e.kind==='shift'?'⇄':palette[1];
    box.appendChild(burst);
    layer.appendChild(box);

    // Floating Combat Text Pills Container
    const fctGroup=document.createElement('div');
    fctGroup.className='fx-fct-group';
    Object.assign(fctGroup.style,{
      left:(targetPoint.x+targetPoint.w/2)+'px',
      top:(targetPoint.y+targetPoint.h*0.35)+'px'
    });

    if(e.details){
      const d=e.details;
      if(d.apLoss>0){
        const apPill=document.createElement('div');
        apPill.className='fct-pill fct-ap';
        apPill.innerHTML=`🛡️ −${d.apLoss} AP`;
        fctGroup.appendChild(apPill);
      }
      if(d.hpLoss>0){
        const hpPill=document.createElement('div');
        hpPill.className='fct-pill fct-hp';
        hpPill.innerHTML=`💥 −${d.hpLoss} HP`;
        fctGroup.appendChild(hpPill);
      }
      if(d.shieldBroken){
        const brk=document.createElement('div');
        brk.className='fct-pill fct-break';
        brk.innerHTML=`⚡ SHIELD BROKEN!`;
        fctGroup.appendChild(brk);
      }
      if(d.damage===0&&e.label==='BLOCKED'){
        const blk=document.createElement('div');
        blk.className='fct-pill fct-blocked';
        blk.innerHTML=`🛡️ BLOCKED`;
        fctGroup.appendChild(blk);
      }
      if(d.heal>0){
        const hl=document.createElement('div');
        hl.className='fct-pill fct-heal';
        hl.innerHTML=`💚 +${d.heal} ${esc(d.healStat||'HP')}`;
        fctGroup.appendChild(hl);
      }
      if(d.buff>0){
        const bf=document.createElement('div');
        bf.className='fct-pill fct-buff';
        bf.innerHTML=`⭐ +${d.buff} ${esc(d.buffStat||'ATK')}`;
        fctGroup.appendChild(bf);
      }
      if(d.status){
        const st=document.createElement('div');
        st.className='fct-pill fct-status';
        st.innerHTML=`⚡ ${esc(d.status)}`;
        fctGroup.appendChild(st);
      }
      if(e.destroyed){
        const des=document.createElement('div');
        des.className='fct-pill fct-destroy';
        des.innerHTML=`☠️ DESTROYED (+2 VP)`;
        fctGroup.appendChild(des);
      }
    } else if(e.label){
      const pill=document.createElement('div');
      pill.className='fct-pill fct-default';
      pill.textContent=e.label;
      fctGroup.appendChild(pill);
    }

    layer.appendChild(fctGroup);
  },impactDelay);

  const own=token;
  timer=setTimeout(()=>{
    if(own!==token)return;
    layer?.remove();
    layer=null;
    timer=null;
    next();
  },reduced?220:800);
}

document.addEventListener('click',e=>{
  if(e.target.closest('[data-screen],#pvpOpen,#pvpBack,#pvpDisconnect'))cancel();
});
window.addEventListener('resize',cancel);
window.CombatEffects={capture,enqueue,cancel};
})();
