// Duckie Days v24.435 — Sock Gremlin / Bownny shared fashion data and rules.
// Loaded by both the hub and Duck Quest so eligibility is validated before the
// fashion gimmick is ever chosen. Pure functions; no DOM access.
(function(root,factory){
  const api=factory();
  if(typeof module==="object"&&module.exports)module.exports=api;
  if(root)root.DuckieSockFashionShared=api;
})(typeof window!=="undefined"?window:null,function(){
  "use strict";
  const TAG_LABELS={cozy:"Cozy",casual:"Casual",fancy:"Fancy",cool:"Cool",cute:"Cute",romantic:"Romantic",sporty:"Sporty",dark:"Dark",classic:"Classic",accessory:"Accessorized",formal:"Formal",bright:"Bright",silly:"Silly"};
    const TAGS={
    "top-button":["casual","classic"],"shirt-blouse":["fancy","romantic","classic"],"top-big-shirt":["cozy","casual","cute"],"top-hoodie":["cozy","casual","sporty"],"top-sweater":["cozy","cute","classic"],"outer-black-blazer":["fancy","formal","dark","cool"],
    "bottom-capris":["casual","classic"],"bottom-jeans":["casual","cool"],"bottom-boxers":["cozy","silly","cute"],"bottom-shorts":["casual","sporty"],"socks":["cozy","cute"],"socks-garter":["fancy","romantic"],"shoes-loafer":["classic","casual"],"shoes-fancy-loafers":["fancy","classic"],"belt":["accessory","classic"],"headband":["accessory","cute"],"hairpins-black":["accessory","dark","cool"],
    "lukio-hair-streak":["accessory","cool"],"lukio-hoodie":["cozy","cool","casual"],"lukio-shorts":["casual","sporty"],"lukio-socks":["cozy","cute"],"lukio-booties":["cozy","cool"],
    "shino-beret":["accessory","cute","classic"],"shino-sweater":["cozy","cute","classic"],"shino-jeans":["casual","cool"],"shino-boots":["cool","casual"],
    "cheryln-hairpin":["accessory","cute","bright"],"cheryln-sweater":["cozy","cute","bright"],"cheryln-shorts":["casual","cute"],"cheryln-tights":["cute","romantic"],"cheryln-boots":["cute","casual"],
    "hibiki-ribbon":["accessory","romantic","fancy"],"hibiki-coat":["fancy","romantic","cool"],"hibiki-shorts":["fancy","cool"],"hibiki-stockings":["romantic","fancy"],"hibiki-boots":["fancy","cool"],
    "devlin-vest":["fancy","formal","dark"],"devlin-tie":["accessory","formal","fancy"],"devlin-pants":["formal","dark","classic"],"devlin-belt":["accessory","formal"],"devlin-loafers":["formal","classic"],
    "yuzuru-shirt":["casual","sporty","cool"],"yuzuru-shorts":["sporty","casual"],"yuzuru-socks":["sporty","casual"],"yuzuru-shoes":["sporty","cool"],"yuzuru-bracelet":["accessory","sporty"],
    "westley-top":["cool","dark","casual"],"westley-jacket":["cool","dark","fancy"],"westley-pants":["cool","dark"],"westley-boots":["cool","dark"],"westley-face-makeup":["accessory","cool","dark"],
    "circe-tank-top":["romantic","dark","cool"],"circe-sweater":["romantic","fancy","dark"],"circe-shorts":["romantic","cool"],"circe-stockings":["romantic","fancy"],"circe-shoes":["fancy","dark"],"circe-choker":["accessory","romantic","dark"],
    "quin-shirt":["cool","casual","cute"],"quin-jacket":["cool","casual"],"quin-shorts":["casual","sporty"],"quin-boots":["cool","casual"],"quin-hairpins":["accessory","cute","cool"],
    "kiri-top":["cute","romantic","classic"],"kiri-capris":["casual","classic"],"kiri-socks":["cute","cozy"],"kiri-shoes":["classic","cute"],"kiri-hairpiece":["accessory","cute","romantic"],
    "midori-suit":["formal","dark","cool"],"midori-shorts":["formal","cool"],"midori-stockings":["dark","formal"],"midori-boots":["dark","cool"],"midori-scarf":["accessory","formal","dark"],"midori-low-ponytail":["accessory","cool"],
    "luka-shirt":["casual","cool"],"luka-jacket":["cool","casual"],"luka-jeans":["casual","cool"],"luka-sneakers":["casual","sporty"],"luka-back-hair":["cool"],"luka-bangs":["cool"],
    "cybil-shirt":["classic","formal"],"cybil-shorts":["classic","cute"],"cybil-stockings":["formal","romantic"],"cybil-boots":["classic","formal"],"cybil-ponytail":["accessory","classic"],
    "nico-shirt":["fancy","bright","cute"],"nico-jacket":["fancy","bright"],"nico-shorts":["fancy","cute"],"nico-socks":["cute","bright"],"nico-shoes":["fancy","classic"],"nico-hat":["accessory","fancy","bright"],"nico-back-bow":["accessory","cute","fancy"],
    "nene-shirt":["cute","romantic","casual"],"nene-sweater":["cozy","cute","romantic"],"nene-pants":["casual","cozy"],"nene-shoes":["cute","casual"],"nene-glasses":["accessory","classic","cute"],
    "moriko-hoodie":["cozy","casual","cool"],"moriko-pants":["casual","cool"],"moriko-shoes":["casual","cool"],"moriko-necklace":["accessory","cool"],"moriko-hair":["cool"],"moriko-bangs":["cool"],
    "jenson-top":["classic","formal","casual"],"jenson-pants":["classic","formal"],"jenson-shoes":["classic","formal"],"jenson-glasses":["accessory","classic","formal"],
    "daisy-crown":["accessory","cute","romantic"],"ocean-sunglasses":["accessory","cool","casual"],"halo":["accessory","cute","fancy"],"candy-hairclip":["accessory","cute","bright"]
  };
  const UNIVERSAL_STYLE_TAGS={
    "big-hoodie":["cozy","casual","cute"],"big-cardigan":["cozy","classic","cute"],
    "bow-dress":["cute","romantic","fancy"],
    "bunny-outfit":["cute","silly","cozy"],"maid-outfit":["classic","formal","cute"],
    "big-bow":["accessory","cute","romantic"],"r-bow":["accessory","cute"],
    "glasses":["accessory","classic"],"short-socks":["cozy","casual"],
    "knee-socks":["cute","classic"],"thigh-socks":["cute","fancy"]
  };
  const UNIVERSAL_KIND={"big-hoodie":"outer","big-cardigan":"outer","bow-dress":"dress","bunny-outfit":"dress","maid-outfit":"dress","big-bow":"extra","r-bow":"extra","glasses":"extra","short-socks":"socks","knee-socks":"socks","thigh-socks":"socks"};
    // Miko's Closet slot groups, limited to options that carry a style tag.
  const MIKO_SLOT_OPTIONS={"shirt":["top-button","shirt-blouse","top-big-shirt","westley-top","quin-shirt","circe-tank-top","yuzuru-shirt","kiri-top","luka-shirt","cybil-shirt","nico-shirt","nene-shirt","jenson-top"],"outer":["top-hoodie","top-sweater","outer-black-blazer","lukio-hoodie","shino-sweater","cheryln-sweater","hibiki-coat","devlin-vest","westley-jacket","circe-sweater","quin-jacket","midori-suit","luka-jacket","nico-jacket","nene-sweater","moriko-hoodie"],"bottom":["bottom-capris","bottom-jeans","bottom-boxers","bottom-shorts","lukio-shorts","shino-jeans","cheryln-shorts","hibiki-shorts","devlin-pants","yuzuru-shorts","westley-pants","circe-shorts","quin-shorts","kiri-capris","midori-shorts","luka-jeans","cybil-shorts","nico-shorts","nene-pants","moriko-pants","jenson-pants"],"socks":["socks","socks-garter","lukio-socks","cheryln-tights","hibiki-stockings","yuzuru-socks","circe-stockings","kiri-socks","midori-stockings","cybil-stockings","nico-socks"],"shoes":["shoes-loafer","shoes-fancy-loafers","lukio-booties","shino-boots","cheryln-boots","hibiki-boots","devlin-loafers","yuzuru-shoes","westley-boots","circe-shoes","quin-boots","kiri-shoes","midori-boots","luka-sneakers","cybil-boots","nico-shoes","nene-shoes","moriko-shoes","jenson-shoes"],"extras":["belt","headband","hairpins-black","lukio-hair-streak","shino-beret","cheryln-hairpin","hibiki-ribbon","westley-face-makeup","yuzuru-bracelet","devlin-belt","devlin-tie","circe-choker","quin-hairpins","kiri-hairpiece","midori-scarf","midori-low-ponytail","cybil-ponytail","nico-hat","nico-back-bow","nene-glasses","moriko-necklace","jenson-glasses","daisy-crown","ocean-sunglasses","halo","candy-hairclip"]};
  // Characters whose Closet and Universal Clothing rendering are fully supported.
  const SUPPORTED=["peep","io","miko","miho","annika"];
  const TAG_KEYS=Object.keys(TAG_LABELS);
  const BIT=Object.fromEntries(TAG_KEYS.map((t,i)=>[t,1<<i]));

  function mask(tags){let m=0;for(const t of tags||[])m|=BIT[t]||0;return m;}
  function bits(m){let n=0;while(m){n+=m&1;m>>=1;}return n;}
  function unmask(m){return TAG_KEYS.filter(t=>m&BIT[t]);}

  function ownedUniversalFamilies(save){
    const owned=new Set(),copies=save?.universalClothingV311?.copies||{};
    for(const id of Object.keys(UNIVERSAL_KIND)){
      if(Array.isArray(copies[id])&&copies[id].length){owned.add(id);continue;}
      if((Number(save?.inventory?.["uclothes-"+id])||0)>0)owned.add(id);
    }
    return owned;
  }

  // Each slot is a list of alternative tag masks (at most one may be worn).
  // A scenario is a list of slots; a dress scenario removes Miko's shirt/bottom.
  function scenarios(save,characterId){
    const universal=ownedUniversalFamilies(save);
    const fam=kind=>[...universal].filter(id=>UNIVERSAL_KIND[id]===kind);
    const slotFor=ids=>ids.map(id=>mask(UNIVERSAL_STYLE_TAGS[id])).filter(Boolean);
    const extraSlots=fam("extra").map(id=>[mask(UNIVERSAL_STYLE_TAGS[id])]);
    if(characterId!=="miko"){
      const slots=[slotFor(fam("dress")),slotFor(fam("outer")),slotFor(fam("socks")),...extraSlots].filter(s=>s.length);
      return [slots];
    }
    const owned=new Set(Array.isArray(save?.characterUnlockedItems?.miko)?save.characterUnlockedItems.miko:[]);
    const closet=group=>(MIKO_SLOT_OPTIONS[group]||[]).filter(id=>owned.has(id)&&TAGS[id]?.length).map(id=>mask(TAGS[id]));
    const closetExtras=(MIKO_SLOT_OPTIONS.extras||[]).filter(id=>owned.has(id)&&TAGS[id]?.length).map(id=>[mask(TAGS[id])]);
    const shared=[[...closet("outer"),...slotFor(fam("outer"))],[...closet("socks"),...slotFor(fam("socks"))],closet("shoes"),...closetExtras,...extraSlots];
    const out=[[closet("shirt"),closet("bottom"),...shared].filter(s=>s.length)];
    for(const id of fam("dress"))out.push([[mask(UNIVERSAL_STYLE_TAGS[id])],...shared].filter(s=>s.length));
    return out;
  }

  function reachable(slots){
    let states=new Set([0]);
    for(const slot of slots){
      const next=new Set(states);
      for(const s of states)for(const opt of slot)next.add(s|opt);
      states=next;
    }
    return states;
  }
  function reachableMasks(save,characterId){
    if(!SUPPORTED.includes(characterId))return [];
    const all=new Set();
    for(const slots of scenarios(save,characterId))for(const m of reachable(slots))if(bits(m)>=3)all.add(m);
    return [...all];
  }
  function achievable(save,characterId){return reachableMasks(save,characterId).length>0;}

  function shuffle(list,rng=Math.random){const out=[...list];for(let i=out.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[out[i],out[j]]=[out[j],out[i]];}return out;}
  // Three distinct real tags that can all be worn together; never fabricated.
  function generateCriteria(save,characterId,rng=Math.random){
    const masks=reachableMasks(save,characterId);
    if(!masks.length)return null;
    const pick=masks[Math.floor(rng()*masks.length)];
    return shuffle(unmask(pick),rng).slice(0,3).map(id=>({id,label:TAG_LABELS[id]||id}));
  }

  function universalWornFamilies(save,characterId){
    const state=save?.universalClothingV311,look=state?.loadouts?.[characterId];
    if(!look)return [];
    const worn=[look.dress,look.outer,...(Array.isArray(look.extras)?look.extras:[]),
      ...Object.keys(look.socks||{}).filter(id=>look.socks[id]&&look.socks[id]!=="OFF")].filter(Boolean);
    const byId=new Map();
    for(const copies of Object.values(state.copies||{}))if(Array.isArray(copies))for(const copy of copies)if(copy?.id&&copy.familyId)byId.set(copy.id,copy.familyId);
    return [...new Set(worn.map(id=>byId.get(id)).filter(Boolean))];
  }
  function wornTags(save,characterId){
    const tags=new Set(),families=universalWornFamilies(save,characterId);
    families.forEach(id=>(UNIVERSAL_STYLE_TAGS[id]||[]).forEach(t=>tags.add(t)));
    if(characterId==="miko"){
      const o=save?.characterOutfits?.miko||{},dress=families.some(id=>UNIVERSAL_KIND[id]==="dress");
      const ids=[dress?null:o.shirt,o.outer,dress?null:o.bottom,o.socks,o.shoes,o.bangsStyle,...(Array.isArray(o.extras)?o.extras:[])].filter(Boolean);
      ids.forEach(id=>(TAGS[id]||[]).forEach(t=>tags.add(t)));
    }
    return tags;
  }

  return {TAG_LABELS,TAGS,UNIVERSAL_STYLE_TAGS,SUPPORTED,ownedUniversalFamilies,achievable,generateCriteria,wornTags};
});
