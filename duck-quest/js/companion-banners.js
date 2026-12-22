/* Duckie Days Update 1 — companion battle banners and victory notes (04-Combat.md §10.5, §11, §12).
   Momoko: two-column cards for active companions. Shiyu: Mushi's full-width banner.
   (Peepers' banner is drawn by peepers-combat.js.) Also exposes the pale pink dashed
   victory note used by Mushi and Mimori. Purely presentational; all state is read-only. */
(function(){
  "use strict";
  const A=window.DuckieCompanionAbilities;
  if(!A||typeof document==="undefined") return;

  const PALETTE={
    parapara:{bg:"#FAD6E7",border:"#D95370",text:"#A53E5C",img:"assets/companions/Para-Para.png"},
    nemunemu:{bg:"#D6E9FA",border:"#7885C9",text:"#4C5796",img:"assets/companions/Nemu-Nemu.png"},
    renji:{bg:"#FFF3CB",border:"#E6C461",text:"#957832",img:"assets/companions/Renji.png"},
    mimori:{bg:"#EDD5F2",border:"#B979B5",text:"#863B80",img:"assets/companions/Mimori.png"},
    mushi:{bg:"#FFD1C2",border:"#E6947F",text:"#A44935",img:"assets/companions/Mushi.png"}
  };
  const ORDER=["parapara","nemunemu","renji","mimori"];
  const T=A.TABLES;

  function rec(id,owner){
    const r=hubSave?.companions?.items?.[id];
    return r&&r.unlocked===true&&r.placement==="placed"&&r.owner===owner?r:null;
  }
  function fx(){return currentRun?.companionFx||{};}

  // Each card: [first line, second line, dimSecond]
  function cardLines(id,aff){
    const p=A.pick;
    if(id==="parapara") return [`Dodge: +${p(T.speedBoostDodgePoints,aff)}%`,`Momentum: +${A.swiftMomentumBonus(aff)}%`,!fx().momentum];
    if(id==="nemunemu") return [`DEF Boost: +${p(T.nemuDefPct,aff)}%`,`Sleep: ${p(T.nemuSleepChance,aff)}%`,false];
    if(id==="renji") return [`ATK Boost: +${p(T.renjiAtkPct,aff)}%`,`Counterattack: ${p(T.renjiCounterChance,aff)}%`,false];
    return [`Regeneration: ${p(T.mimoriRegenPct,aff)}%`,`Emergency HP: ${p(T.mimoriEmergencyPct,aff)}%`,!!fx().emergencyUsed];
  }

  // Source art is a full-canvas sheet with the companion in a corner, so crop to opaque pixels.
  const trimCache={};
  function trimmed(src,part,cb){
    const key=src+"|"+part;
    if(trimCache[key]) return cb(trimCache[key]);
    const im=new Image();
    im.onload=()=>{
      try{
        const w=im.naturalWidth,h=im.naturalHeight,c=document.createElement("canvas");
        c.width=w;c.height=h;const x=c.getContext("2d");x.drawImage(im,0,0);
        const d=x.getImageData(0,0,w,h).data;
        let x0=w,y0=h,x1=-1,y1=-1;
        for(let y=0;y<h;y++)for(let xx=0;xx<w;xx++)if(d[(y*w+xx)*4+3]>16){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(y<y0)y0=y;if(y>y1)y1=y;}
        if(x1<0) return;
        const bw=x1-x0+1,bh=y1-y0+1;
        // Icons show head and upper body filling a square, so every portrait shares one shape.
        const o=document.createElement("canvas");
        if(part==="icon"){
          const ch=Math.ceil(bh*0.62);
          if(bw>ch){
            // Wide, low sprites (sleeping Nemu) keep the whole creature centered in the square.
            const s=Math.max(bw,bh);o.width=s;o.height=s;
            o.getContext("2d").drawImage(im,x0,y0,bw,bh,Math.round((s-bw)/2),Math.round((s-bh)/2),bw,bh);
          }else{
            const s=Math.min(bw,ch),sx=x0+Math.round((bw-s)/2);
            o.width=s;o.height=s;
            o.getContext("2d").drawImage(im,sx,y0,s,s,0,0,s,s);
          }
        }else{
          o.width=bw;o.height=bh;o.getContext("2d").drawImage(im,x0,y0,bw,bh,0,0,bw,bh);
        }
        cb(trimCache[key]=o.toDataURL());
      }catch(e){}
    };
    im.src=src;
  }

  function portrait(pal){
    const im=document.createElement("img");
    im.alt="";im.className="cb-portrait";trimmed(pal.img,"icon",u=>{im.src=u;});
    return im;
  }
  function momokoCards(){
    const cards=[];
    for(const id of ORDER){
      const r=rec(id,"momoko");
      if(r) cards.push({id,aff:r.affection});
    }
    return cards;
  }
  function mushiActive(){return activeCharacterId==="shiyu"&&rec("mushi","shiyu");}

  function signature(){
    if(!currentRun) return "";
    if(activeCharacterId==="momoko"){
      return "m:"+momokoCards().map(c=>`${c.id}${c.aff}${cardLines(c.id,c.aff)[2]?1:0}`).join(",");
    }
    const m=mushiActive();
    return m?`s:${m.affection}`:"";
  }

  function build(){
    const host=document.createElement("div");
    host.id="companionBanners";host.className="cb-host";
    if(activeCharacterId==="momoko"){
      host.classList.add("cb-grid");
      const cards=momokoCards();
      cards.forEach((c,i)=>{
        const pal=PALETTE[c.id],[l1,l2,dim]=cardLines(c.id,c.aff);
        const card=document.createElement("div");
        card.className="cb-card";card.dataset.companion=c.id;
        card.style.cssText=`background:${pal.bg};border-color:${pal.border};color:${pal.text}`;
        // The last unpaired card is half-width and centered by the grid.
        if(cards.length%2===1&&i===cards.length-1) card.classList.add("cb-odd");
        const txt=document.createElement("div");txt.className="cb-lines";
        const a=document.createElement("span");a.textContent=l1;
        const hr=document.createElement("i");hr.style.background=pal.border;
        const b=document.createElement("span");b.textContent=l2;
        if(dim) b.classList.add("cb-dim");
        txt.append(a,hr,b);card.append(portrait(pal),txt);host.append(card);
      });
      return cards.length?host:null;
    }
    const m=mushiActive();
    if(!m) return null;
    const pal=PALETTE.mushi;
    host.classList.add("cb-mushi");
    host.style.cssText=`background:${pal.bg};border-color:${pal.border};color:${pal.text}`;
    const a=document.createElement("span");a.textContent=`Mushi's Ability: EXP Boost! +${A.pick(T.mushiExpPct,m.affection)}% EXP`;
    const d=document.createElement("i");d.className="cb-divider";d.style.background=pal.border;
    const b=document.createElement("span");b.textContent="EXP Sharing! 50% Chance";
    const wrap=document.createElement("div");wrap.className="cb-lines cb-mushi-lines";wrap.append(a,d,b);
    host.append(portrait(pal),wrap);
    return host;
  }

  // Two-line fallback only when the single line does not fit.
  function fit(host){
    const lines=host?.querySelector(".cb-mushi-lines");
    if(!lines) return;
    host.classList.remove("cb-two-line");
    if(lines.scrollWidth>lines.clientWidth+1) host.classList.add("cb-two-line");
  }

  function syncHeight(){
    const h=document.getElementById("companionBanners")?.offsetHeight||0;
    document.documentElement.style.setProperty("--cb-h",h+"px");
  }

  let lastSig=null,lastRun=null;
  function render(){
    const anchor=document.getElementById("battleMessage");
    if(!anchor) return;
    const sig=signature();
    const old=document.getElementById("companionBanners");
    if(currentRun!==lastRun){lastRun=currentRun;clearNote();}
    if(sig===lastSig&&(sig===""||old)) return;
    lastSig=sig;old?.remove();
    if(!sig){syncHeight();return;}
    const el=build();
    if(!el) return;
    const note=document.getElementById("companionNote");
    (note||anchor).after(el);
    fit(el);
    syncHeight();
  }

  // --- Victory notes (Mushi / Mimori) ---------------------------------------------------
  function clearNote(){document.getElementById("companionNote")?.remove();}
  function showNote({title,lines,img}){
    clearNote();
    const anchor=document.getElementById("battleMessage");
    if(!anchor) return;
    const box=document.createElement("div");
    box.id="companionNote";box.className="cb-note";box.setAttribute("role","status");
    const crop=document.createElement("div");crop.className="cb-note-sprite";
    const im=document.createElement("img");im.alt="";crop.append(im);trimmed(img,"icon",u=>{im.src=u;});
    const txt=document.createElement("div");txt.className="cb-note-text";
    if(title){const t=document.createElement("strong");t.textContent=title;txt.append(t);}
    for(const l of lines){const d=document.createElement("div");d.textContent=l;txt.append(d);}
    box.append(crop,txt);
    anchor.after(box);
    // Banners sit below the note.
    const banners=document.getElementById("companionBanners");
    if(banners) box.after(banners);
  }
  window.DuckieTrimSprite=trimmed;
  window.DuckieCompanionNotes={
    mushi:lines=>showNote({title:"Mushi's Bonus Rewards",lines,img:PALETTE.mushi.img}),
    mimoriReady:()=>showNote({title:"",lines:["Mimori's Emergency Regeneration is ready again!"],img:PALETTE.mimori.img}),
    clear:clearNote
  };

  for(const id of ["continueButton","leaveEndlessButton"])
    document.getElementById(id)?.addEventListener("click",clearNote);
  window.addEventListener("resize",()=>fit(document.getElementById("companionBanners")));
  setInterval(render,350);
})();
