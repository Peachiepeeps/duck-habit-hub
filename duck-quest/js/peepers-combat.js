/* Duckie Days Update 1 — Peepers' Lucky Boost for Peep (04-Combat.md §10).
   Implemented here: selection lifecycle, Attack / Defense / Max HP / Dodge /
   Regeneration / EXP / Coin boosts, the 1% SUPER Lucky Jackpot with a persisted
   celebration, and the battle banner.    Crit, Shiny, Mimic, Loot and Rare hooks are wired. */
(function(){
  "use strict";
  const A=window.DuckieCompanionAbilities;
  if(!A||typeof applyRewards!=="function") return;

  const NAMES={attack:"Attack",defense:"Defense",maxHp:"Maximum HP",dodge:"Dodge",critChance:"Critical Chance",
    critDamage:"Critical Damage",regeneration:"Regeneration",exp:"EXP",coin:"Coin",loot:"Loot",
    shiny:"Shiny Encounter",rare:"Rare Encounter",mimic:"Mimic Encounter"};

  function record(){
    const rec=hubSave?.companions?.items?.peepers;
    if(!rec) return null;
    if(!rec.flags||typeof rec.flags!=="object") rec.flags={};
    return rec;
  }
  function state(){
    const rec=record();
    const active=!!rec&&rec.unlocked===true&&rec.placement==="placed"&&activeCharacterId==="peep";
    return {rec,active,affection:rec?rec.affection:0,value:A.peepersStrength(rec?rec.affection:0)};
  }
  function runFx(){
    if(!currentRun) return null;
    if(!currentRun.companionFx) currentRun.companionFx={};
    const fx=currentRun.companionFx;
    if(!fx.runId) fx.runId=`${Date.now().toString(36)}${Math.random().toString(36).slice(2,8)}`;
    if(!Number.isInteger(fx.cycle)) fx.cycle=0;
    if(!Number.isInteger(fx.victories)) fx.victories=0;
    return fx;
  }

  // Selects once per boss cycle while Peepers is active; the saved selection
  // survives refresh and removal inside the same cycle.
  let planPick=null,pendingPick=null;
  function currentBoost(){
    const s=state();
    const fx=runFx();
    if(!s.active||!fx) return null;
    const sel=s.rec.flags.selection;
    if(sel&&sel.runId===fx.runId&&sel.cycle===fx.cycle) return sel.boost;
    const history=Array.isArray(s.rec.flags.history)?s.rec.flags.history:[];
    // A fresh run adopts the boost already used to generate its encounter plan.
    const adopt=pendingPick&&fx.cycle===0&&fx.victories===0?pendingPick.boost:null;
    pendingPick=null;
    const boost=adopt||A.selectBoost(s.affection,history,Math.random);
    s.rec.flags.history=[...history,boost].slice(-8);
    s.rec.flags.selection={boost,runId:fx.runId,cycle:fx.cycle};
    scaleMaxHp();
    persistAll();
    return boost;
  }
  let scaling=false;
  function scaleMaxHp(){
    if(!currentRun||scaling) return;
    scaling=true;
    try{
      const oldMax=currentRun.maxHp,next=peepStats().maxHp;
      if(next!==oldMax&&currentRun.hp>0){
        currentRun.hp=Math.min(next,Math.ceil(currentRun.hp/oldMax*next));
        currentRun.maxHp=next;
        renderPeepHp();
      }
    }finally{scaling=false;}
  }

  const oldStats=peepStats;
  peepStats=function(){
    const s=oldStats.apply(this,arguments);
    if(activeCharacterId!=="peep") return s;
    const st=state();
    const sel=st.active&&currentRun?st.rec.flags.selection:null;
    const fx=currentRun?.companionFx;
    if(!sel||!fx||sel.runId!==fx.runId||sel.cycle!==fx.cycle) return s;
    const mul=v=>Math.ceil(v*(1+st.value/100)-1e-9);
    if(sel.boost==="attack") return {...s,attack:mul(s.attack)};
    if(sel.boost==="defense") return {...s,defense:mul(s.defense)};
    if(sel.boost==="maxHp") return {...s,maxHp:mul(s.maxHp)};
    return s;
  };

  const oldBegin=beginRun;
  beginRun=function(){
    const result=oldBegin.apply(this,arguments);
    if(currentRun&&state().active){runFx();currentBoost();renderBanner();}
    return result;
  };
  const oldStart=startEncounter;
  startEncounter=function(){
    const result=oldStart.apply(this,arguments);
    currentBoost();
    renderBanner();
    return result;
  };

  const oldAttack=performEnemyAttack;
  performEnemyAttack=async function(){
    if(currentBoost()==="dodge"&&currentEnemy&&Math.random()<state().value/100){
      const refs=activeEnemyUi();
      setMessage(`${currentEnemy.name} attacks!`);
      refs.sprite?.classList.add("attack-pop");await sleep(300);refs.sprite?.classList.remove("attack-pop");
      setMessage("Peep dodged the attack!");
      await sleep(500);
      return 0;
    }
    return oldAttack.apply(this,arguments);
  };

  const oldSequence=enemyTurnSequence;
  enemyTurnSequence=async function(){
    const result=await oldSequence.apply(this,arguments);
    if(currentBoost()==="regeneration"&&currentRun?.hp>0&&currentEnemy&&currentEnemy.hpNow>0){
      const amount=Math.min(currentRun.maxHp-currentRun.hp,Math.ceil(currentRun.maxHp*state().value/100-1e-9));
      if(amount>0){
        currentRun.hp+=amount;renderPeepHp();showFloat(`+${amount}`,"heal","peep");
        await sleep(450);
      }
    }
    return result;
  };

  // --- Jackpot ---------------------------------------------------------------
  function levelRoom(p){return p.level>=MAX_LEVEL?0:MAX_LEVEL-p.level;}
  function raise(p,levels){
    const oldLevel=p.level,newLevel=Math.min(MAX_LEVEL,oldLevel+levels);
    p.exp=newLevel>=MAX_LEVEL?0:A.carryFraction(p.exp,expNeeded(oldLevel),expNeeded(newLevel));
    p.level=newLevel;
    return {from:oldLevel,to:newLevel,gained:newLevel-oldLevel};
  }

  function runJackpot(boost,st){
    const result={success:false,affection:st.affection,boost,grants:[],coins:0,overflowCoins:0,acknowledged:false};
    if(!A.jackpotRolls(boost,Math.random)) return result;
    result.success=true;
    if(boost==="coin"){
      result.coins=A.jackpotCoinAmount(st.affection);
      hubSave.coins=Math.max(0,Number(hubSave.coins)||0)+result.coins;
      return result;
    }
    const unlocked=Array.isArray(hubSave.unlockedCharacters)?hubSave.unlockedCharacters:[];
    const others=unlocked.filter(id=>id!=="peep"&&questSave[id]&&typeof questSave[id]==="object")
      .map(id=>({id,room:levelRoom(questSave[id])}));
    const plan=A.distributeJackpotLevels({affection:st.affection,peepRoom:levelRoom(activeHeroProgress()),others},Math.random);
    plan.grants.forEach(g=>{
      const p=g.id==="peep"?activeHeroProgress():questSave[g.id];
      const r=raise(p,g.levels);
      result.grants.push({id:g.id,name:QUEST_CHARACTER_NAMES[g.id]||g.id,from:r.from,to:r.to,gained:r.gained});
      if(g.id==="peep"&&currentRun){
        const levels=[];for(let l=r.from+1;l<=r.to;l++) levels.push(l);
        currentRun.levelsGained.push(...levels);
        try{unlockLevelIconBackgrounds(levels);}catch(e){}
      }
    });
    result.totalLevels=plan.total;
    result.overflowCoins=plan.overflowCoins;
    if(plan.overflowCoins>0) hubSave.coins=Math.max(0,Number(hubSave.coins)||0)+plan.overflowCoins;
    return result;
  }

  const oldApply=applyRewards;
  applyRewards=function(rewards){
    const st=state();
    const boost=st.active&&rewards?currentBoost():null;
    const fx=runFx();
    if(boost==="exp"&&rewards.exp>0) rewards.exp=Math.ceil(rewards.exp*(1+st.value/100)-1e-9);
    if(boost==="coin"&&rewards.coins>0) rewards.coins=Math.ceil(rewards.coins*(1+st.value/100)-1e-9);
    const result=oldApply.apply(this,arguments);
    if(boost&&fx){
      fx.victories++;
      const key=`${fx.runId}:${fx.victories}`;
      if(st.rec.flags.processedKey!==key){
        const jackpot=runJackpot(boost,st);
        st.rec.flags.processedKey=key;
        st.rec.flags.jackpot=jackpot;
        persistAll();
        renderMeta();
        if(jackpot.success) showCelebration(jackpot,false);
      }
    }
    return result;
  };

  const oldDefeated=enemyDefeated;
  enemyDefeated=async function(){
    const was=currentEnemy;
    const result=await oldDefeated.apply(this,arguments);
    const fx=currentRun?.companionFx;
    // The boost rotates when the next stage starts after a boss victory.
    if(was&&was.boss&&fx&&currentRun?.hp>0) fx.cycle++;
    return result;
  };

  // --- Celebration popup --------------------------------------------------------
  function showCelebration(jackpot,restored){
    if(document.getElementById("peepers-jackpot")) return;
    const wrap=document.createElement("div");
    wrap.id="peepers-jackpot";
    wrap.style.cssText="position:fixed;inset:0;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(40,24,10,.55);font-family:inherit";
    const card=document.createElement("div");
    card.style.cssText="position:relative;max-width:min(92vw,380px);max-height:90vh;overflow:auto;background:#fff8dc;border:4px solid #e0b43c;border-radius:18px;padding:18px;text-align:center;box-shadow:0 10px 30px rgba(0,0,0,.35)";
    const h=document.createElement("h2");h.textContent="YOU HIT THE JACKPOT!";h.style.cssText="margin:0 0 4px;color:#b07a10";
    const m=document.createElement("p");m.textContent="Today must be your lucky day!";m.style.margin="0 0 8px";
    const stage=document.createElement("div");stage.style.cssText="position:relative;height:150px;margin:6px 0";
    const sprite=document.createElement("img");
    sprite.src="assets/companions/Peeper.png";sprite.alt="Peepers";
    sprite.style.cssText="height:120px;position:absolute;left:50%;bottom:0;transform:translateX(-50%)";
    stage.append(sprite);
    card.append(h,m,stage);

    const totalLevels=jackpot.grants.reduce((n,g)=>n+g.gained,0);
    if(jackpot.boost==="exp"){
      const t=document.createElement("div");t.textContent=`+${totalLevels} Levels`;t.style.cssText="font-size:22px;font-weight:700;margin:6px 0";
      card.append(t);
      jackpot.grants.forEach(g=>{
        const row=document.createElement("div");row.style.cssText="display:flex;align-items:center;gap:8px;justify-content:center;margin:4px 0";
        const src=QUEST_NPC_HEROES[g.id]?.idle?.[0];
        if(src){const im=document.createElement("img");im.src=src;im.alt="";im.style.cssText="width:32px;height:32px;object-fit:contain";row.append(im);}
        const tx=document.createElement("span");tx.textContent=`${g.name}: Lv ${g.from} → Lv ${g.to} (+${g.gained})`;
        row.append(tx);card.append(row);
      });
    }
    const coinLine=(amount,label)=>{
      const box=document.createElement("div");box.style.cssText="margin:8px 0;font-weight:700";
      if(label){const l=document.createElement("div");l.textContent=label;l.style.cssText="font-size:12px;font-weight:400";box.append(l);}
      const im=document.createElement("img");im.src="../assets/ui/pink-coin.webp";im.alt="Coins";im.style.cssText="width:28px;height:28px;vertical-align:middle;margin-right:6px";
      box.append(im,document.createTextNode(`+${Number(amount).toLocaleString("en-US")} Coins`));
      card.append(box);
    };
    if(jackpot.coins>0) coinLine(jackpot.coins);
    if(jackpot.overflowCoins>0) coinLine(jackpot.overflowCoins,"Converted from unused Jackpot levels");

    const next=document.createElement("button");
    next.type="button";next.textContent="Next";next.style.cssText="margin-top:10px;padding:8px 26px;font-size:16px;border-radius:12px;border:2px solid #e0b43c;background:#ffe9a0;cursor:pointer";
    next.addEventListener("click",()=>{
      jackpot.acknowledged=true;
      const rec=record();if(rec){rec.flags.jackpot=jackpot;}
      persistAll();
      wrap.remove();
    });
    card.append(next);
    wrap.append(card);
    document.body.append(wrap);
    if(!restored) animate(stage,sprite);
    else sprite.src="assets/companions/Peepers-squish.png";
  }

  // Normal → Squish → Normal → Squish → Idle at 250ms, then 20 sparkles.
  function animate(stage,sprite){
    const frames=["Peepers-squish.png","Peeper.png","Peepers-squish.png","Peeper.png"];
    sprite.src="assets/companions/Peeper.png";
    frames.forEach((f,i)=>setTimeout(()=>{sprite.src=`assets/companions/${f}`;},250*(i+1)));
    const burst=(count,startMs,durMs,spread,size)=>{
      for(let i=0;i<count;i++) setTimeout(()=>{
        const s=document.createElement("div");
        const dir=(i%2?1:-1)*(0.25+Math.random()*spread);
        s.textContent="✦";
        s.style.cssText=`position:absolute;left:50%;top:30px;color:#f2b705;font-size:${size}px;pointer-events:none;transition:transform ${durMs}ms ease-out,opacity ${durMs}ms ease-in;opacity:1`;
        stage.append(s);
        requestAnimationFrame(()=>{
          s.style.transform=`translate(${dir*90}px,${40+Math.random()*30}px)`;
          s.style.opacity="0";
        });
        setTimeout(()=>s.remove(),durMs+50);
      },startMs);
    };
    burst(10,250,750,1.0,18);
    burst(6,450,550,0.8,12);
    burst(4,550,450,0.6,8);
  }

  function restorePending(){
    const rec=record();
    const j=rec?.flags?.jackpot;
    if(j&&j.success&&!j.acknowledged) showCelebration(j,true);
  }

  // --- Banner --------------------------------------------------------------------
  function bannerText(boost,v){
    if(boost==="mimic") return `Peeper's Ability: Mimic Encounter Boost! +${v/2}% / +${v}%`;
    return `Peeper's Ability: ${NAMES[boost]} Boost! +${v}%`;
  }
  function renderBanner(){
    let el=document.getElementById("peepers-banner");
    const st=state();
    const boost=st.active&&currentRun?currentBoost():null;
    if(!boost){el?.remove();return;}
    if(!el){
      el=document.createElement("div");el.id="peepers-banner";
      el.style.cssText="display:flex;align-items:center;gap:8px;margin:4px 0;padding:4px 8px;border-radius:10px;background:#FFFAEC;border:1.5px solid #DFC5A0;color:#9C7746;font-weight:700;font-size:13px";
      const im=document.createElement("img");im.alt="";im.style.cssText="width:28px;height:28px;object-fit:contain;border-radius:8px";
      if(window.DuckieTrimSprite) window.DuckieTrimSprite("assets/companions/Peeper.png","full",u=>{im.src=u;});
      else im.src="assets/companions/Peeper.png";
      const tx=document.createElement("span");tx.className="peepers-banner-text";
      el.append(im,tx);
      const anchor=ui.battleMessage;
      anchor?.parentNode?.insertBefore(el,anchor.nextSibling);
    }
    el.querySelector(".peepers-banner-text").textContent=bannerText(boost,st.value);
  }

  // Mimic Encounter Boost (§5.1/5.2): additive probability points as fractions, 0 unless
  // Peepers is active and Mimic is the selected boost for this cycle.
  function mimicBonus(full){
    if(currentBoost()!=="mimic") return 0;
    const v=state().value/100;
    return full?v:v/2;
  }
  window.DuckiePeepersMimic={half:()=>mimicBonus(false),full:()=>mimicBonus(true)};

  // Critical boosts (§10.2): chance is additive points, damage multiplies the crit multiplier once.
  window.DuckiePeepersCrit={
    chance:()=>currentBoost()==="critChance"?state().value/100:0,
    mult:()=>currentBoost()==="critDamage"?1+state().value/100:1
  };

  // Loot Boost: additive points on existing random battle loot rolls (item, card, bonus chest tokens/eggs); read at reward generation.
  window.DuckiePeepersLoot={bonus:()=>currentBoost()==="loot"?state().value/100:0};

  // Shiny Encounter Boost: every encounter shiny roll reads currentShinyRate(); hatching uses BASE_SHINY_RATE and is unaffected.
  if(typeof currentShinyRate==="function"){
    const oldShiny=currentShinyRate;
    currentShinyRate=function(){
      const r=oldShiny.apply(this,arguments);
      return currentBoost()==="shiny"?Math.min(1,r+state().value/100):r;
    };
  }

  // Rare Encounter Boost (§5.3): conversion happens while encounters are generated.
  // Stage plans are built before the run exists, so the boost is preselected there and
  // adopted by the new run's first currentBoost() call.
  const ANGEL_AREAS=["meadow","ocean","candy","cloud","city","spooky"];
  const planArea=()=>typeof selectedArea==="string"?selectedArea:"";
  function planExtraArea(area){
    const x=window.DuckieExtraContentV359;
    return !!(x&&Array.isArray(x.ids)&&x.ids.find(k=>x.specs?.[k]?.area===area));
  }
  function overwriteChance(area){
    const q1=["meadow","candy","city"].includes(area)?.38:0;
    const q2=planExtraArea(area)?.40:0;
    return 1-(1-q1)*(1-q2);
  }
  function rareValue(){
    if(planPick) return planPick.boost==="rare"?state().value:0;
    return currentBoost()==="rare"?state().value:0;
  }
  if(typeof makeEncounterPlan==="function"){
    const oldPlan=makeEncounterPlan;
    makeEncounterPlan=function(){
      const s=state();
      planPick=null;
      if(s.active){
        const history=Array.isArray(s.rec.flags.history)?s.rec.flags.history:[];
        planPick={boost:A.selectBoost(s.affection,history,Math.random)};
      }
      try{return oldPlan.apply(this,arguments);}
      finally{pendingPick=planPick;planPick=null;}
    };
  }
  if(typeof makeStageEncounter==="function"){
    const oldStage=makeStageEncounter;
    makeStageEncounter=function(){
      const v=rareValue();
      const G=window.DuckieGimmickRare;
      const cd=G?G.cooldown():0;
      const result=oldStage.apply(this,arguments);
      if(!(v>0)||!result||result.type!=="enemy"||result.enemyId==="porcupin"||result.enemyId==="plushbun") return result;
      const area=planArea();
      const wonder=window.DUCKIE_ENCOUNTER_FIXES_V289?.wonderRate?.()||.04;
      const conv=A.stageRareConversion({
        p:.07,
        a:activeCharacterId==="angel"&&ANGEL_AREAS.includes(area)?.05:0,
        gb:.05,m:1/50,
        g:G&&cd===0&&G.hasEligible()?G.rate():0,
        b:Math.max(0,wonder-.04),s:.06,q:overwriteChance(area),v
      });
      const roll=Math.random();
      if(roll<conv.porcupin){if(G)G.setCooldown(cd);return {type:"enemy",enemyId:"porcupin"};}
      if(roll<conv.porcupin+conv.plushbun){if(G)G.setCooldown(cd);return {type:"enemy",enemyId:"plushbun"};}
      if(roll<conv.porcupin+conv.plushbun+conv.gimmick&&G){const g=G.roll(A.RARE_FAMILY_WEIGHTS);if(g)return g;}
      return result;
    };
  }
  // Endless: Porcupin is the only rare outcome; 35 equal-weight entries in the endless pool.
  if(typeof buildEncounterFromPool==="function"){
    const oldBuild=buildEncounterFromPool;
    buildEncounterFromPool=function(pool,mode){
      const result=oldBuild.apply(this,arguments);
      if(mode!=="endless"||!result||result.type!=="enemy"||result.enemyId==="porcupin") return result;
      const v=currentBoost()==="rare"?state().value:0;
      if(!(v>0)) return result;
      const M=(1-1/50)*.67,r=M/35,o=M*34/35;
      const delta=Math.min(v/100,o,1-r);
      return Math.random()<delta/o?{type:"enemy",enemyId:"porcupin"}:result;
    };
  }

  restorePending();
})();
