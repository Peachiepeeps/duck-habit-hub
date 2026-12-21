/* Duckie Days Update 1 — Momoko's companions in combat (04-Combat.md).
   Wraps the existing engine functions; every hook is inert unless the active
   hero is Momoko and the companion is unlocked and placed. The math lives in
   ../companion-abilities.js. */
(function(){
  "use strict";
  const A=window.DuckieCompanionAbilities;
  if(!A||typeof performEnemyAttack!=="function") return;

  function companion(id){
    const rec=hubSave?.companions?.items?.[id];
    const ok=!!rec&&rec.unlocked===true&&rec.placement==="placed"&&rec.owner===activeCharacterId&&activeCharacterId==="momoko";
    return {active:ok,affection:ok?rec.affection:0};
  }
  function runFx(){
    if(!currentRun) return {momentum:false,emergencyUsed:false};
    if(!currentRun.companionFx) currentRun.companionFx={momentum:false,emergencyUsed:false};
    return currentRun.companionFx;
  }
  let skillCtx=null;
  let counterKill=false;
  let emergencyMessage="";

  const oldStats=peepStats;
  peepStats=function(){
    const s=oldStats.apply(this,arguments);
    if(activeCharacterId!=="momoko") return s;
    return {...s,attack:A.atkWithRenji(s.attack,companion("renji")),defense:A.defenseWithNemu(s.defense,companion("nemunemu"))};
  };

  async function dodgeAnimation(){
    const el=activeHeroVisual();
    if(!el) return;
    const prev=el.style.transition,prevT=el.style.transform;
    el.style.transition="transform 200ms ease";
    el.style.transform="translateX(-4px)";
    await sleep(200);
    el.style.transform=prevT||"";
    await sleep(200);
    el.style.transition=prev;
  }

  const oldAttack=performEnemyAttack;
  performEnemyAttack=async function(multiplier=1,label="",lifeDrainHeal=0){
    const para=companion("parapara"),renji=companion("renji");
    if(!currentEnemy||!currentRun||(!para.active&&!renji.active&&!companion("mimori").active)) return oldAttack.apply(this,arguments);
    let dodgeFailed=true;
    if(para.active){
      const roll=A.rollDodge(0,para,Math.random);
      if(roll.dodged){
        const refs=activeEnemyUi();
        setMessage(label||`${currentEnemy.name} attacks!`);
        refs.sprite?.classList.add("attack-pop");await sleep(300);refs.sprite?.classList.remove("attack-pop");
        setMessage("Thanks to Para-Para, Momoko dodged the attack!");
        await dodgeAnimation();
        const fx=runFx();
        if(A.earnsMomentum({dodged:true,para:roll.creditedToPara,actionPrevented:false,ongoingStatus:false,counterattack:false})&&!fx.momentum){
          fx.momentum=true;
          setMessage("Para-Para's Swift Momentum is ready!");
          await sleep(650);
        }
        return 0;
      }
      dodgeFailed=true;
    }
    if(A.rollCounterattack({renji,hp:currentRun.hp,maxHp:currentRun.maxHp,dodgeFailed,directDamaging:true},Math.random)){
      const refs=activeEnemyUi();
      setMessage(label||`${currentEnemy.name} attacks!`);
      refs.sprite?.classList.add("attack-pop");await sleep(300);
      const crit=Math.random()<.11;
      const dmg=A.counterDamage({calculatedAtk:peepStats().attack,crit,critMultiplier:1.5,generalModifier:1});
      const name=currentEnemy.name;
      currentEnemy.hpNow=Math.max(0,currentEnemy.hpNow-dmg);
      refs.sprite?.classList.remove("attack-pop");
      refs.sprite?.classList.add("hurt-pop");
      showFloat(`-${dmg}`,"damage","enemy");renderEnemyHp();
      setMessage(`Renji rushed to Momoko's defense and struck ${name} for ${dmg} damage!`);
      await sleep(700);
      refs.sprite?.classList.remove("hurt-pop");
      if(currentEnemy.hpNow<=0) counterKill=true;
      return 0;
    }
    emergencyMessage="";
    const result=await oldAttack.apply(this,arguments);
    if(emergencyMessage&&currentRun?.hp>0){
      setMessage(emergencyMessage);emergencyMessage="";
      await sleep(900);
    }
    return result;
  };

  // The engine calls this right after every enemy attack, so it is where a
  // Renji kill can end the enemy turn cleanly.
  const oldBurn=applyEnemyBurnTick;
  applyEnemyBurnTick=async function(){
    if(counterKill){
      counterKill=false;
      await enemyDefeated();
      return true;
    }
    return oldBurn.apply(this,arguments);
  };

  const oldEnemyTurn=enemyTurn;
  enemyTurn=async function(){
    if(currentEnemy&&currentEnemy.nemuSleepTurns>0){
      const t=A.tickSleep(currentEnemy.nemuSleepTurns);
      currentEnemy.nemuSleepTurns=t.remaining;
      setMessage(`${currentEnemy.name} is fast asleep!`);
      await sleep(650);
      if(t.wokeUp){setMessage(`${currentEnemy.name} woke up!`);await sleep(450);}
      tickEnemyBuddyEffects();
      setMessage(`${heroDisplayName()} is ready!`);
      return;
    }
    return oldEnemyTurn.apply(this,arguments);
  };

  const oldHurt=hurtEnemy;
  hurtEnemy=async function(dmg){
    if(!skillCtx||!currentEnemy) return oldHurt.apply(this,arguments);
    let amount=dmg;
    const para=companion("parapara");
    const fx=runFx();
    if(fx.momentum&&para.active&&!skillCtx.momentumApplied){
      const pct=A.swiftMomentumBonus(para.affection);
      amount=A.applyMomentumDamage(Math.max(1,Math.round(dmg)),pct);
      skillCtx.momentumApplied=true;
      setMessage(`Swift Momentum increased Momoko's damage by ${pct}%!`);
      await sleep(400);
    }
    const dealt=await oldHurt.call(this,amount);
    if(dealt>0) skillCtx.landed=true;
    return dealt;
  };

  function wrapSkill(name,fn){
    return async function(){
      if(activeCharacterId!=="momoko"||skillCtx) return fn.apply(this,arguments);
      const fx=runFx();
      if(fx.momentum&&!companion("parapara").active) fx.momentum=false;
      const ctx=skillCtx={landed:false,momentumApplied:false};
      try{
        return await fn.apply(this,arguments);
      }finally{
        skillCtx=null;
        if(ctx.momentumApplied&&ctx.landed) fx.momentum=false;
        const nemu=companion("nemunemu");
        if(ctx.landed&&currentEnemy&&currentEnemy.hpNow>0){
          const s=A.rollSleep({nemu,positiveDirectDamage:true,alreadyAsleep:currentEnemy.nemuSleepTurns>0},Math.random);
          if(s.slept){currentEnemy.nemuSleepTurns=s.duration;setMessage(`${currentEnemy.name} fell asleep!`);}
        }
      }
    };
  }
  const oldUseSkill=useSkill;useSkill=wrapSkill("useSkill",oldUseSkill);
  if(typeof useAllEnemySkill==="function"){const o=useAllEnemySkill;useAllEnemySkill=wrapSkill("useAllEnemySkill",o);}

  const oldSequence=enemyTurnSequence;
  enemyTurnSequence=async function(){
    const result=await oldSequence.apply(this,arguments);
    const mimori=companion("mimori");
    if(mimori.active&&currentRun?.hp>0&&currentEnemy&&currentEnemy.hpNow>0){
      const amount=A.regenAmount(currentRun.maxHp,currentRun.hp,mimori.affection);
      if(amount>0){
        currentRun.hp+=amount;renderPeepHp();showFloat(`+${amount}`,"heal","peep");
        setMessage(`Mimori restored ${amount} HP to ${heroDisplayName()}!`);
        await sleep(650);
      }
    }
    return result;
  };

  const oldEndRun=endRun;
  endRun=function(won){
    const mimori=companion("mimori");
    if(won===false&&mimori.active&&currentRun&&currentRun.hp<=0&&currentRun.mode!==undefined){
      const fx=runFx();
      if(!fx.emergencyUsed){
        fx.emergencyUsed=true;
        const hp=Math.min(currentRun.maxHp,A.emergencyAmount(currentRun.maxHp,mimori.affection));
        currentRun.hp=hp;
        Object.assign(skillState,{heroMissTurns:0,heroMissChance:0,heroAttackDownTurns:0,heroAttackDownMultiplier:1,heroStunTurns:0,heroSleepTurns:0,heroParalysisMoves:0,heroParalysisFailChance:0});
        renderPeepHp();showFloat(`+${hp}`,"heal","peep");
        emergencyMessage=`Mimori's Emergency Regeneration saved Momoko! She recovered ${hp} HP!`;
        setMessage(emergencyMessage);
        return;
      }
    }
    return oldEndRun.apply(this,arguments);
  };

  // --- Mushi (Shiyu) --------------------------------------------------------
  function mushiState(){
    const rec=hubSave?.companions?.items?.mushi;
    const ok=!!rec&&rec.unlocked===true&&rec.placement==="placed"&&activeCharacterId==="shiyu";
    return {active:ok,affection:ok?rec.affection:0};
  }
  function expRoom(progress){
    let room=0;
    for(let l=Math.max(1,progress.level);l<MAX_LEVEL;l++) room+=expNeeded(l)-(l===progress.level?progress.exp:0);
    return room;
  }
  function addExpTo(progress,amount){
    progress.exp+=amount;
    while(progress.level<MAX_LEVEL){
      const need=expNeeded(progress.level);
      if(progress.exp<need) break;
      progress.exp-=need;progress.level++;
      if(progress.level>=MAX_LEVEL){progress.exp=0;break;}
    }
  }
  function showMushiBox(lines){
    const host=ui.battlefield||document.querySelector("#battlefield")||document.body;
    const box=document.createElement("div");
    box.className="mushi-bonus-box";
    box.style.cssText="position:absolute;left:50%;bottom:8px;transform:translateX(-50%);z-index:60;background:rgba(255,255,255,.95);border:2px solid #f3a6c8;border-radius:12px;padding:8px 12px;font-size:13px;text-align:center;pointer-events:none";
    const title=document.createElement("strong");title.textContent="Mushi's Bonus Rewards";
    box.append(title);
    lines.forEach(t=>{const d=document.createElement("div");d.textContent=t;box.append(d);});
    host.append(box);
    setTimeout(()=>box.remove(),4500);
  }

  const oldApplyRewards=applyRewards;
  applyRewards=function(rewards){
    const mushi=mushiState();
    if(!mushi.active||!rewards||!(Number(rewards.exp)>0)) return oldApplyRewards.apply(this,arguments);
    const shiyuCapped=activeHeroProgress().level>=MAX_LEVEL;
    const base=Math.max(0,Number(rewards.exp)||0);
    rewards.exp=A.mushiBoost(base,mushi.affection);
    const result=oldApplyRewards.apply(this,arguments);
    const boosted=Math.max(0,Number(rewards.exp)||0);
    const lines=[`+${boosted-Math.round(base*affectionRewardMultiplier())} EXP for Shiyu`];
    const unlocked=Array.isArray(hubSave.unlockedCharacters)?hubSave.unlockedCharacters:[];
    const recipients=unlocked.filter(id=>id!=="shiyu"&&questSave[id]&&typeof questSave[id]==="object").map(id=>{
      const p=questSave[id];
      return {id,room:p.level>=MAX_LEVEL?0:expRoom(p),mult:affectionRewardMultiplier(id)};
    });
    const share=A.mushiShareAmount({boostedExp:boosted,shiyuCappedBefore:shiyuCapped});
    const out=A.distributeMushiShare(share,recipients,Math.random);
    if(out.recipient){
      addExpTo(questSave[out.recipient],out.exp);
      lines.push(`${QUEST_CHARACTER_NAMES[out.recipient]||out.recipient} +${out.exp} EXP`);
    }
    if(out.coins>0){
      hubSave.coins=Math.max(0,Number(hubSave.coins)||0)+out.coins;
      currentRun.coinsEarned+=out.coins;
      lines.push(`+${out.coins} Pink Coins`);
    }
    persistAll();renderMeta();
    showMushiBox(lines);
    return result;
  };

  const oldDefeated=enemyDefeated;
  enemyDefeated=async function(){
    const was=currentEnemy;
    const result=await oldDefeated.apply(this,arguments);
    if(was&&was.boss&&currentRun){
      const mimori=companion("mimori"),fx=runFx();
      const r=A.rechargeAfterBoss({active:mimori.active,ready:!fx.emergencyUsed});
      if(mimori.active&&fx.emergencyUsed){
        fx.emergencyUsed=!r.ready;
        if(r.notify) setMessage("Mimori's Emergency Regeneration is ready again!");
      }
    }
    return result;
  };
})();
