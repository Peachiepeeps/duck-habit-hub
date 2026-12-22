// Duckie Days v24.297 — Sock Gremlin Fashion Challenge (Hub / Closet)
// Tags, eligibility and scoring live in sock-fashion-shared.js (also used by Duck Quest).
(function(){
  "use strict";
  const VERSION="24.435";
  const KEY="sockGremlinChallengeV297";
  const Shared=window.DuckieSockFashionShared;
  function challenge(){return save?.[KEY];}
  function participantId(c){return c?.participantId||c?.activeCharacterId||"miko";}
  function participantName(c){const id=participantId(c);return CHARACTERS[id]?.name||id[0].toUpperCase()+id.slice(1);}
  function evaluate(criteria,c){const worn=Shared.wornTags(save,participantId(c));return(criteria||[]).map(item=>({...item,matched:worn.has(item.id)}));}
  function restoreHubCharacter(c){const previous=c?.previousHubCharacter;if(previous&&CHARACTERS[previous]&&save.unlockedCharacters?.includes(previous)){save.selectedCharacter=previous;try{syncSelectedCharacterRoom();}catch(error){}}}
  function addChallengeUi(c){
    const judge=c.source==='bownny'?'Bownny':'Sock Gremlin',name=participantName(c);
    document.body.classList.add("sock-fashion-mode-v297");const panel=document.querySelector("#closetPanel");if(!panel)return;document.querySelector("#closeCloset")?.classList.add("sock-fashion-close-hidden-v297");panel.querySelector("#sockFashionBannerV297")?.remove();
    const banner=document.createElement("section");banner.id="sockFashionBannerV297";banner.className="sock-fashion-banner-v297";banner.setAttribute("aria-label",`${judge} fashion challenge`);
    const eyebrow=document.createElement("span");eyebrow.className="sock-fashion-eyebrow-v297";eyebrow.textContent=`${judge.toUpperCase()} FASHION BATTLE`;
    const title=document.createElement("strong");title.textContent=`Dress ${name} to match all 3 prompts!`;
    const chips=document.createElement("div");chips.className="sock-fashion-chips-v297";(c.criteria||[]).forEach(item=>{const chip=document.createElement("span");chip.textContent=item.label;chips.append(chip);});
    const note=document.createElement("small");note.textContent="1–3 hearts are awarded based on how many prompts your finished outfit matches. More hearts = better rewards!";
    const done=document.createElement("button");done.type="button";done.className="sock-fashion-done-v297";done.textContent="Done! Judge My Outfit ♡";
    done.addEventListener("click",()=>{const state=challenge();if(!state||state.status!=="closet")return;const results=evaluate(state.criteria,state),matches=results.filter(item=>item.matched).length;state.criteria=results;state.score=Math.max(1,Math.min(3,matches));state.status="judging";state.completedAt=Date.now();state.outfitSnapshot=JSON.parse(JSON.stringify(save.characterOutfits?.[participantId(state)]||{}));restoreHubCharacter(state);persist();done.disabled=true;done.textContent=`Back to ${state.source==='bownny'?'Bownny':'Sock Gremlin'}…`;window.location.href="duck-quest/?sock-gremlin-return=1";});
    banner.append(eyebrow,title,chips,note,done);panel.insertBefore(banner,panel.querySelector("#closetOptions"));
  }
  function beginIfNeeded(){
    const params=new URLSearchParams(window.location.search),c=challenge();if(params.get("sock-gremlin")!=="1"||!c||c.status!=="closet")return;
    const pid=participantId(c);c.participantId=pid;
    if(!c.previousHubCharacter)c.previousHubCharacter=save.selectedCharacter||"peep";
    if(!Array.isArray(c.criteria)||c.criteria.length!==3){
      const criteria=Shared.generateCriteria(save,pid);
      if(!criteria){
        // Safety net only: Duck Quest validates achievability before offering the battle.
        c.criteria=[];c.score=1;c.status="judging";c.completedAt=Date.now();restoreHubCharacter(c);persist();window.location.href="duck-quest/?sock-gremlin-return=1";return;
      }
      c.criteria=criteria;save[KEY]=c;
    }
    if(save.selectedCharacter!==pid){save.selectedCharacter=pid;try{syncSelectedCharacterRoom();}catch(error){}}persist();try{renderPeep();renderRoom();renderClosetCategoryMenu();}catch(error){}openCloset();addChallengeUi(c);
  }
  window.DUCKIE_SOCK_GREMLIN_FASHION_V297=VERSION;setTimeout(beginIfNeeded,0);
})();
