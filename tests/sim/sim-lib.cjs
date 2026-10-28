// Seeded AI-vs-AI matches through PocketPvp.apply, with invariant checks and per-card statistics.
// The policy is a one-step greedy lookahead: try every candidate action on a copy, keep the best-scoring one.
const fs=require('fs'),path=require('path'),vm=require('vm');
const dist=path.join(__dirname,'../../dist');
const {create,apply,market}=require(dist+'/pvp-engine.js');
const Abilities=require(dist+'/rules/abilities.js'),Status=require(dist+'/rules/status.js'),Phase=require(dist+'/deploy-policy.js'),Defs=require(dist+'/rules/card-defs.js');
const ctx={};vm.createContext(ctx);vm.runInContext(fs.readFileSync(dist+'/asset-mechs.js','utf8')+';this.cards=assetMechs',ctx);
const CARDS=ctx.cards;
const PILOTS=['Crimson','Cobalt','Flint','Lorelei','Don Giovanni'];
const MAX_ROUNDS=40,MAX_ACTIONS=40;

function rngFrom(seed){let a=seed>>>0;return()=>{a+=0x6D2B79F5;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const pick=(arr,rng)=>arr[Math.floor(rng()*arr.length)];
// Rule errors are expected from probing; only these indicate a bug.
const isCrash=e=>e instanceof TypeError||e instanceof ReferenceError||e instanceof RangeError||e instanceof SyntaxError;

function checkState(g,problems,tag){
  const bad=m=>problems.push(tag+': '+m);
  for(const u of g.units){
    for(const k of ['hpNow','apNow','epNow','atk','hp','phase','roundBuff'])if(!Number.isFinite(u[k]))bad(u.name+' '+k+' is '+u[k]);
    if(u.hpNow<=0)bad(u.name+' alive with hpNow '+u.hpNow);
    if(u.epNow<0||u.epNow>10)bad(u.name+' EP '+u.epNow);
    if(u.apNow<0||u.apNow>25)bad(u.name+' AP '+u.apNow);
    if(u.hpNow>16||u.hp>16)bad(u.name+' HP '+u.hpNow+'/'+u.hp);
    if(!Number.isInteger(u.phase)||u.phase<0||u.phase>4)bad(u.name+' phase '+u.phase);
    if(u.atk<0)bad(u.name+' ATK '+u.atk);
  }
  for(const o of [0,1]){
    const mine=g.units.filter(u=>u.owner===o);
    if(mine.length>5)bad('player '+o+' has '+mine.length+' units');
    if(new Set(mine.map(u=>u.phase)).size!==mine.length)bad('player '+o+' has two units in one phase');
    const p=g.players[o];
    if(p.vp<0||!Number.isFinite(p.vp))bad('vp '+p.vp);
    if(p.scrap<0||p.scrap>30||!Number.isFinite(p.scrap))bad('scrap '+p.scrap);
    if(p.hand.length>11)bad('hand '+p.hand.length);
  }
  if(g.stage==='finished'&&!(g.winner===0||g.winner===1))bad('finished without a winner');
  if(g.stage==='finished'&&g.players[g.winner].vp<15)bad('winner has '+g.players[g.winner].vp+' VP');
}

function score(g,who){
  const val=u=>u.hpNow+0.5*Phase.effectiveAP(u)+0.1*u.epNow+0.3*Phase.effectiveAttack(u)+(u.status?.length?-1.5*u.status.length:0);
  let s=12*(g.players[who].vp-g.players[1-who].vp);
  for(const u of g.units){
    const sign=u.owner===who?1:-1;
    s+=sign*val(u);
    s+=sign*((u.tags?.length||0)+(u.burrowFrom!=null?4:0)+(u.form?3:0)+2*(u.coat||0)+(u.shell?2:0)+(u.tempAP||0)*0.5);
    for(const h of g.hazards||[])if(h.phase===u.phase&&h.exceptClass!==u.class)s-=sign*h.dmg*h.rounds;   // standing in a zone is bad for whoever stands there
  }
  s+=0.4*(g.players[who].scrap-g.players[1-who].scrap);
  return s;
}
const weakest=(a,b)=>a.hpNow+a.apNow-b.hpNow-b.apNow;

function candidates(g,who,rng){
  const out=[],mine=g.units.filter(u=>u.owner===who),foes=g.units.filter(u=>u.owner!==who);
  for(const u of mine){
    // standard attack on the weakest reachable enemy (the engine rejects illegal ones)
    const reachable=foes.filter(t=>Abilities.reach(g,u,t,1,true)&&Abilities.canTarget(g,u,t,true)).sort(weakest);
    if(reachable[0])out.push({type:'attack',attacker:u.uid,target:reachable[0].uid});
    for(let slot=1;slot<=Abilities.list(u).length;slot++){
      const a=Abilities.get(u,slot);if(!a||a.passive||!Abilities.canUse(g,u,slot).ok)continue;
      let sets;
      if(a.target==='self'||a.count==='all')sets=[[]];
      else{
        const legal=g.units.filter(t=>Abilities.targets(g,u,slot).includes(t.uid));
        const ordered=a.side==='ally'?legal.sort((x,y)=>(x.hp-x.hpNow)-(y.hp-y.hpNow)).reverse():legal.sort(weakest);
        sets=ordered.slice(0,2).map(t=>[t.uid]);
      }
      for(const ids of sets){
        const qs=Abilities.questions(g,u,slot,ids),base={type:'ability',attacker:u.uid,slot,targets:ids};
        if(!qs.length){out.push(base);continue}
        for(const opt of qs[0].options.slice(0,3))out.push({...base,choices:{[qs[0].key]:opt.value}});
      }
    }
  }
  out.push({type:'pilot-boost'});
  return out;
}

const blank=()=>({drafted:0,draftedWins:0,deployed:0,deployedWins:0,attacks:0,attackDmg:0,abil:{}});
const cardStats=(stats,id)=>stats.cards[id]||(stats.cards[id]=blank());

function playMatch(seed,stats){
  const rng=rngFrom(seed),problems=[],tag='seed '+seed;
  let g=create(CARDS,rng),applies=0;
  const fail=(why,e)=>{problems.push(tag+': '+why+(e?(isCrash(e)?' [crash] '+e.stack.split('\n').slice(0,4).join(' | '):' '+e.message):''));return {problems,winner:null,rounds:g.round,applies}};
  // a Mech under a blocking status must never get an action through
  const step=(who,a)=>{
    const unit=a.attacker&&g.units.find(u=>u.uid===a.attacker),before=g,next=apply(g,who,a);applies++;
    const kind=a.type==='attack'?'attack':a.type==='ability'?'ability':a.type==='shift'?'move':null,stop=unit&&kind&&Status.blocker(unit,kind);
    if(stop)problems.push(tag+': '+unit.name+' acted ('+a.type+') while '+stop);
    g=next;return before;
  };
  const record=(a,before)=>{
    const unit=a.attacker&&before.units.find(u=>u.uid===a.attacker);if(!unit)return;
    const ev=g.events||[],dealt=ev.filter(e=>e.type==='damage'&&e.source===unit.uid).reduce((n,e)=>n+e.amount,0),c=cardStats(stats,unit.id);
    if(a.type==='attack'){c.attacks++;c.attackDmg+=dealt}
    else if(a.type==='ability'){const x=c.abil[a.slot]||(c.abil[a.slot]={uses:0,dmg:0,kills:0});x.uses++;x.dmg+=dealt;x.kills+=ev.filter(e=>e.type==='destroyed').length}
  };
  try{
    for(const who of [0,1])step(who,{type:'draft',ids:[...g.players[who].draft].sort(()=>rng()-.5).slice(0,3).map(c=>c.id)});
  }catch(e){return fail('draft failed',e)}
  if(g.stage!=='play')return fail('draft did not reach play');
  const kept=[0,1].map(w=>g.players[w].hand.map(c=>c.id)),deployed=[new Set(),new Set()],bought=[[],[]],piloted=[false,false],plan=[rng()<0.5?'buy':'none',rng()<0.5?'buy':'none'];   // game-level coin flip: buyers vs non-buyers
  for(const w of [0,1])for(const id of kept[w])cardStats(stats,id).drafted++;
  let turns=0;
  while(g.stage==='play'&&g.round<=MAX_ROUNDS){
    const who=g.turn;turns++;
    try{
      if(!piloted[who]){piloted[who]=true;step(who,{type:'pilot',name:pick(PILOTS,rng)})}
      // deploy as much as affordable, most expensive first
      for(const c of [...g.players[who].hand].sort((a,b)=>b.cost-a.cost)){
        if(g.units.filter(u=>u.owner===who).length>=5)break;
        if(g.players[who].scrap<(c.freeDeploy?0:c.cost))continue;
        step(who,{type:'deploy',id:c.id,phase:Phase.suggested(c,g.units,who)});deployed[who].add(c.id);cardStats(stats,c.id).deployed++;
      }
      // Buyers purchase a random affordable item on half of their turns; non-buyers never do.
      if(plan[who]==='buy'){
        const sc=g.players[who].scrap,hosts=g.units.filter(u=>u.owner===who);
        const keys=Object.keys(market).filter(k=>sc>=market[k].cost||(market[k].kind==='support'&&(g.players[who].freeDrones||[]).includes(k)));
        if(hosts.length&&keys.length){
          if(rng()<0.5){
            const key=pick(keys,rng);
            try{step(who,{type:'attach',host:pick(hosts,rng).uid,item:key});(stats.items[key]||(stats.items[key]={bought:0,wins:0})).bought++;bought[who].push(key)}catch(e){if(isCrash(e))throw e}
          }
        }
      }
      for(let k=0;k<MAX_ACTIONS&&g.stage==='play';k++){
        const base=score(g,who);let best=null;
        for(const a of candidates(g,who,rng)){
          try{const g2=apply(g,who,a);applies++;const sc=score(g2,who);if(sc>base+0.01&&(!best||sc>best.sc))best={a,sc}}
          catch(e){if(isCrash(e))return fail('crash on '+JSON.stringify(best&&best.a||a),e)}
        }
        if(!best)break;
        const before=step(who,best.a);record(best.a,before);checkState(g,problems,tag+' r'+g.round);
      }
      if(g.stage==='play'){step(who,{type:'end'});checkState(g,problems,tag+' r'+g.round)}
    }catch(e){return fail(isCrash(e)?'crash':'unexpected rule error',e)}
  }
  const finished=g.stage==='finished';
  if(!finished)problems.push(tag+': no winner after '+MAX_ROUNDS+' rounds (vp '+g.players[0].vp+'-'+g.players[1].vp+')');
  for(const who of [0,1]){
    stats.groups[plan[who]].players++;if(finished&&g.winner===who)stats.groups[plan[who]].wins++;
    if(!(finished&&g.winner===who))continue;
    for(const id of kept[who])cardStats(stats,id).draftedWins++;
    for(const id of deployed[who])cardStats(stats,id).deployedWins++;
    for(const key of bought[who])stats.items[key].wins++;
  }
  return {problems,winner:finished?g.winner:null,rounds:g.round,applies,vp:[g.players[0].vp,g.players[1].vp],turns};
}
module.exports={playMatch,rngFrom,CARDS,Defs,checkState,blank,newStats:()=>({cards:{},items:{},groups:{buy:{players:0,wins:0},none:{players:0,wins:0}}})};
