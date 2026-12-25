/* Duckie Days Update 1 — Peepers encounter roll (03-Companions.md §3.6).
   One independent 5% roll per Peep run, taken when the run's result screen is
   shown (the run is over, nothing is in progress). The hide-and-seek itself
   plays in the Home Hub. */
(function(){
  "use strict";
  const C=window.DuckieCompanions;
  if(!C||typeof renderResult!=="function") return;
  const HINT="Did I see something going towards home…? Maybe I should go check…";

  function showHint(){
    let box=document.querySelector("#peepersHuntHint");
    if(!box){
      box=document.createElement("div");
      box.id="peepersHuntHint";
      box.className="level-up-notice";
      const anchor=document.querySelector("#levelUpNotice");
      if(anchor) anchor.insertAdjacentElement("afterend",box);
      else document.querySelector(".result-card")?.appendChild(box);
    }
    box.textContent=HINT;
    box.classList.remove("hidden");
  }

  const old=renderResult;
  renderResult=function(){
    const out=old.apply(this,arguments);
    document.querySelector("#peepersHuntHint")?.classList.add("hidden");
    try{
      if(activeCharacterId==="peep"&&currentRun&&!currentRun.peepersHuntRolled){
        currentRun.peepersHuntRolled=true;
        if(C.rollPeepersHunt(hubSave)){
          currentRun.peepersHuntHinted=true;
          persistAll();
          showHint();
        }else{
          persistAll();
        }
      }else if(activeCharacterId==="peep"&&currentRun&&currentRun.peepersHuntHinted){
        showHint();
      }
    }catch(e){console.warn("Peepers hunt roll skipped",e);}
    return out;
  };
})();
