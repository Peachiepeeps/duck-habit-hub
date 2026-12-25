(function(){
  "use strict";
  const SAVE_KEY="duckHabitHubSave_v1";
  const order={common:1,uncommon:2,rare:3,fabled:4};
  const labels={common:"Common",uncommon:"Uncommon",rare:"Rare",fabled:"Fabled"};
  const templates={common:"card-common.png",uncommon:"card-uncommon.png",rare:"card-rare.png",fabled:"card-rare.png"};
  const stage={
    "cat-slime":"Meadow","bee":"Meadow","flower":"Meadow","mushroom-cat":"Meadow Boss","mimic":"Mystery Chest",
    "cool-seagull":"Ocean","sea-turtle":"Ocean","catfish":"Ocean","vampire-squid":"Ocean Boss",
    "acorn-mouse":"Forest","seaunicorn":"Forest","tree-squirrel":"Forest Boss","jellybun":"Forest Boss",
    "catterpillar":"Cloud Garden","sea-star":"Cloud Garden","star-mouse":"Cloud Garden","puff-fairy":"Cloud Garden","tulipa":"Cloud Garden","snoud":"Cloud Garden","cloud-bunny":"Cloud Garden","lunar-moth":"Cloud Garden","aries":"Cloud Garden Boss","cherub-duck":"Cloud Garden Boss",
    "apple-baby":"Candyland","gummy-worm":"Candyland","pudding-pig":"Candyland","gingerlolly":"Candyland","candycane-deer":"Candyland","gummy-shark":"Candyland Boss","cream-fox":"Candyland Boss"
  };
  const normal=[
    ["cat-slime","Cat Slime","enemies/cat-slime/base/idle-1-neutral.webp"],["bee","Bee","enemies/bee/base/idle-1-high.webp"],["flower","Flower","enemies/flower/base/idle-1.webp"],
    ["cool-seagull","Cool Seagull","enemies/cool-seagull/base/idle-1.webp"],["sea-turtle","Sea Turtle","enemies/sea-turtle/base/idle-1.webp"],["catfish","Cat-Fish","enemies/catfish/base/idle-1.webp"],
    ["acorn-mouse","Acorn Mouse","enemies/acorn-mouse/base/acorn-mouse-idle-1.webp"],["seaunicorn","Seaunicorn","enemies/seaunicorn/base/seaunicorn-idle-1.webp"],
    ["catterpillar","Catterpillar","enemies/catterpillar/base/idle-1.png"],["sea-star","Sea Star","enemies/sea-star/base/idle-1.png"],["star-mouse","Star Mouse","enemies/star-mouse/base/idle-1.png"],["puff-fairy","Puff Fairy","enemies/puff-fairy/base/idle-1.png"],["tulipa","Tulipa","enemies/tulipa/base/idle-1.png"],["snoud","Snoud","enemies/snoud/base/idle-1.png"],["cloud-bunny","Cloud Bunny","enemies/cloud-bunny/base/idle-1.png"],["lunar-moth","Lunar Moth","enemies/lunar-moth/base/idle-1.png"],
    ["apple-baby","Apple Baby","enemies/apple-baby/base/idle-1.webp"],["gummy-worm","Gummy Worm","enemies/gummy-worm/base/idle-1.webp"],["pudding-pig","Pudding Pig","enemies/pudding-pig/base/idle-1.webp"],["gingerlolly","Gingerlolly","enemies/gingerlolly/base/idle-1.webp"],["candycane-deer","Candycane Deer","enemies/candycane-deer/base/idle-1.webp"],
    ["mimic","Mimic","enemies/mimic/base/open-1.webp"]
  ];
  const bosses=[
    ["mushroom-cat","Big Mushroom Cat","bosses/mushroom-cat/base/idle-1.webp"],["vampire-squid","Vampire Squid","bosses/vampire-squid/base/idle-1.webp"],["tree-squirrel","Tree Squirrel","bosses/tree-squirrel/base/tree-squirrel-idle-1.webp"],["jellybun","Jellybun","bosses/jellybun/base/jellybun-idle-1.webp"],
    ["aries","Aries","bosses/aries/base/idle-1.png"],["cherub-duck","Cherub Duck","bosses/cherub-duck/base/idle-1.png"],["gummy-shark","Gummy Shark","bosses/gummy-shark/base/idle-1.webp"],["cream-fox","Cream Fox","bosses/cream-fox/base/idle-1.webp"]
  ];
  const ocs=[
    ["peep","Peep","characters/peep/base/idle-1.webp"],["miko","Miko","characters/miko/base/idle-1.webp"],["io","Io","characters/io/base/idle-1.webp"],["miho","Miho","characters/miho/base/idle-1.webp"],["annika","Annika","characters/annika/base/idle-1.webp"],
    ["shiyu","Shiyu","characters/shiyu/base/Shiyu-idle-1.png"],["angel","Angel","characters/angel/base/Angel-sprite-idle-1.png"],["momoko","Momoko","characters/momoko/base/Momoko-sprite-idle-1.png"]
  ];
  const shiny=[
    ["cat-slime","Rainbow Slime Kitty","shinies/rainbow-slime-kitty-idle-1.webp"],["bee","Sky Bee","shinies/sky-bee-idle-1.webp"],["flower","Midnight Bloom","shinies/midnight-bloom-idle-1.webp"],["mushroom-cat","Cocoa Mushroom Cat","shinies/cocoa-mushroom-cat-idle-1.webp"],["mimic","Amethyst Mimic","shinies/amethyst-mimic-idle-1.webp"],
    ["cool-seagull","Royal Seagull","shinies/royal-seagull-idle-1.webp"],["sea-turtle","Shiny Sea Turtle","enemies/sea-turtle/base/Sea-turtle-shiny-idle-1.png"],["catfish","Bubblegum Catfish","shinies/bubblegum-catfish-idle-1.webp"],["vampire-squid","Crimson Squid","shinies/crimson-squid-idle-1.webp"],
    ["acorn-mouse","Albino Acorn Mouse","shinies/albino-acorn-mouse-idle-1.webp"],["seaunicorn","Aurora Seaunicorn","shinies/aurora-seaunicorn-idle-1.webp"],["tree-squirrel","Sakura Tree Squirrel","shinies/sakura-tree-squirrel-idle-1.webp"],["jellybun","Rainbow Jellybun","shinies/rainbow-jellybun-idle-1.webp"],
    ["catterpillar","Shiny Catterpillar","enemies/catterpillar/base/shiny-idle-1.png"],["sea-star","Shiny Sea Star","enemies/sea-star/base/shiny-idle-1.png"],["star-mouse","Shiny Star Mouse","enemies/star-mouse/base/shiny-idle-1.png"],["puff-fairy","Shiny Puff Fairy","enemies/puff-fairy/base/shiny-idle-1.png"],["tulipa","Shiny Tulipa","enemies/tulipa/base/shiny-idle-1.png"],["snoud","Shiny Snoud","enemies/snoud/base/shiny-idle-1.png"],["cloud-bunny","Shiny Cloud Bunny","enemies/cloud-bunny/base/shiny-idle-1.png"],["lunar-moth","Shiny Lunar Moth","enemies/lunar-moth/base/shiny-idle-1.png"],["aries","Shiny Aries","bosses/aries/base/shiny-idle-1.png"],["cherub-duck","Shiny Cherub Duck","bosses/cherub-duck/base/shiny-idle-1.png"],
    ["apple-baby","Shiny Apple Baby","enemies/apple-baby/base/shiny-idle-1.webp"],["gummy-worm","Shiny Gummy Worm","enemies/gummy-worm/base/shiny-idle-1.webp"],["pudding-pig","Shiny Pudding Pig","enemies/pudding-pig/base/shiny-idle-1.webp"],["gingerlolly","Shiny Gingerlolly","enemies/gingerlolly/base/shiny-idle-1.webp"],["candycane-deer","Shiny Candycane Deer","enemies/candycane-deer/base/shiny-idle-1.webp"],["gummy-shark","Shiny Gummy Shark","bosses/gummy-shark/base/shiny-idle-1.webp"],["cream-fox","Shiny Cream Fox","bosses/cream-fox/base/shiny-idle-1.webp"]
  ];
  const fabled=[
    ["slime-kitty","Slime Kitty","trading-cards/fabled/F-slime-kitty.png","Fabled"],
    ["acorn-mouse","Acorn Mouse","trading-cards/fabled/F-acorn-mouse.png","Fabled"],
    ["bee","Bee","trading-cards/fabled/F-bee.png","Fabled"],
    ["flower","Flower","trading-cards/fabled/F-flower.png","Fabled"],
    ["mimic","Mimic","trading-cards/fabled/F-mimic.png","Fabled"],
    ["peep","Peep","trading-cards/fabled/F-peep.png","Fabled"],
    ["io","Io","trading-cards/fabled/F-io.png","Fabled"],
    ["annika","Annika","trading-cards/fabled/F-annika.png","Fabled"],
    ["miho","Miho","trading-cards/fabled/F-miho.png","Fabled"],
    ["shinobu-cheryln","Shinobu x Cheryln","trading-cards/fabled/F-shinobu-cheryln.png","Fabled"],

    ["wedding","Wedding","trading-cards/fabled/F-wedding.png","Fabled"],
    ["miss-wick","Miss Wick","trading-cards/fabled/F-miss-wick.png","Fabled"],
    ["rachel","Rachel","trading-cards/fabled/F-rachel.png","Fabled"],
    ["parfait","Parfait","trading-cards/fabled/F-parfait.png","Fabled"],
    ["parfait-x-frappe","Parfait x Frappe","trading-cards/fabled/F-parfait-x-frappe.png","Fabled"],
    ["ducky-x-ceruru","Ducky x Ceruru","trading-cards/fabled/F-ducky-x-ceruru.png","Fabled"],
    ["mushi","Mushi","trading-cards/fabled/F-mushi.png","Fabled"],
    ["hold-me","Hold Me","trading-cards/fabled/F-hold-me.png","Fabled"],
    ["shiyu-x-yukine","Shiyu x Yukine","trading-cards/fabled/F-shiyu-x-yukine.png","Fabled"],
    ["shiyu-x-yukine-2","Shiyu x Yukine 2","trading-cards/fabled/F-shiyu-x-yukine-2.png","Fabled"],
    ["io-transform","Io Transformation","trading-cards/fabled/F-io-transform.png","Fabled"],
    ["fuyu","Fuyu","trading-cards/fabled/F-fuyu.png","Fabled"],
    ["milkie-way","Milkie Way","trading-cards/fabled/F-milkie-way.png","Fabled"],
    ["io-2","Io II","trading-cards/fabled/F-io-2.png","Fabled"],
    ["stormy","Stormy","trading-cards/fabled/F-stormy.png","Fabled"],
    ["bean","Bean","trading-cards/fabled/F-bean.png","Fabled"],
    ["ribbi","Ribbi","trading-cards/fabled/F-ribbi.png","Fabled"],
    ["ichigo","Ichigo","trading-cards/fabled/F-ichigo.png","Fabled"],
    ["mocha","Mocha","trading-cards/fabled/F-mocha.png","Fabled"],
    ["pluto","Pluto","trading-cards/fabled/F-pluto.png","Fabled"],
    ["pippa","Pippa","trading-cards/fabled/F-pippa.png","Fabled"],
    ["lace-x-corduroy","Lace x Corduroy","trading-cards/fabled/F-lace-x-corduroy.png","Fabled"],
    ["lil-king","Lil King","trading-cards/fabled/F-lil-king.png","Fabled"],
    ["bearista","Bearista","trading-cards/fabled/F-bearista.png","Fabled"],
    ["pumpkitty","Pumpkitty","trading-cards/fabled/F-pumpkitty.png","Fabled"],
  ];
  const cards=[];
  normal.forEach((x,i)=>cards.push({id:`c-${x[0]}`,enemyId:x[0],name:x[1],art:x[2],rarity:"common",number:`C-${String(i+1).padStart(3,"0")}`,category:stage[x[0]]||"Duck Quest",hint:`Defeat ${x[1]} in Duck Quest, find it in a pack, or check the Daily Shop.`}));
  bosses.forEach((x,i)=>cards.push({id:`u-${x[0]}`,enemyId:x[0],name:x[1],art:x[2],rarity:"uncommon",number:`U-${String(i+1).padStart(3,"0")}`,category:stage[x[0]]||"Duck Quest Boss",hint:`Defeat ${x[1]} in Duck Quest, find it in a pack, or check the Daily Shop.`}));
  ocs.forEach((x,i)=>cards.push({id:`u-oc-${x[0]}`,characterId:x[0],name:x[1],art:x[2],rarity:"uncommon",number:`U-${String(bosses.length+i+1).padStart(3,"0")}`,category:"Playable OC",hint:"Find this character card in a Card Pack or the Daily Shop."}));
  shiny.forEach((x,i)=>cards.push({id:`r-${x[0]}`,enemyId:x[0],name:x[1],art:x[2],rarity:"rare",number:`R-${String(i+1).padStart(3,"0")}`,category:`${stage[x[0]]||"Duck Quest"} Shiny`,hint:`Encounter the shiny ${x[1]} in Duck Quest, or get very lucky with a pack or Daily Shop offer.`}));
  fabled.forEach((x,i)=>cards.push({id:`f-${x[0]}`,name:x[1],art:x[2],rarity:"fabled",number:`F-${String(i+1).padStart(3,"0")}`,category:x[3],hint:"Find this Fabled card in a Card Pack or as a very rare Daily Shop offer."}));
  cards.push({id:"r-love-lukio",characterId:"lukio",name:"Lukio",art:"love-interests/lukio/Lukio-idle-1.png",rarity:"rare",number:"R-031",category:"Miko Love Interest",hint:"Meet Lukio while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-shinobu",characterId:"shinobu",name:"Shinobu",art:"love-interests/shinobu/Shinobu-idle-1.png",rarity:"rare",number:"R-032",category:"Miko Love Interest",hint:"Witness Shinobu and Cheryln's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-cheryln",characterId:"cheryln",name:"Cheryln",art:"love-interests/cheryln/Cheryln-idle-1.png",rarity:"rare",number:"R-033",category:"Miko Love Interest",hint:"Witness Shinobu and Cheryln's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-hibiki",characterId:"hibiki",name:"Hibiki",art:"love-interests/hibiki/Hibiki-idle-1.png",rarity:"rare",number:"R-034",category:"Miko Love Interest",hint:"Witness Devlin and Hibiki's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-devlin",characterId:"devlin",name:"Devlin",art:"love-interests/devlin/Devlin-idle-1.png",rarity:"rare",number:"R-035",category:"Miko Love Interest",hint:"Witness Devlin and Hibiki's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-yuzuru",characterId:"yuzuru",name:"Yuzuru",art:"love-interests/yuzuru/Yuzuru-idle-1.png",rarity:"rare",number:"R-036",category:"Miko Love Interest",hint:"Witness Westley and Yuzuru's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-westley",characterId:"westley",name:"Westley",art:"love-interests/westley/Westley-idle-1.png",rarity:"rare",number:"R-037",category:"Miko Love Interest",hint:"Witness Westley and Yuzuru's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-circe",characterId:"circe",name:"Circe",art:"love-interests/circe/Circe-idle-1.png",rarity:"rare",number:"R-038",category:"Miko Love Interest",hint:"Witness Circe and Quin's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-quin",characterId:"quin",name:"Quin",art:"love-interests/quin/Quin-idle-1.png",rarity:"rare",number:"R-039",category:"Miko Love Interest",hint:"Witness Circe and Quin's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-kiri",characterId:"kiri",name:"Kiri",art:"love-interests/kiri/Kiri-idle-1.png",rarity:"rare",number:"R-050",category:"Miko Love Interest",hint:"Witness Kiri and Midori's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-midori",characterId:"midori",name:"Midori",art:"love-interests/midori/Midori-opened.png",rarity:"rare",number:"R-051",category:"Miko Love Interest",hint:"Witness Kiri and Midori's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-luka",characterId:"luka",name:"Luka",art:"love-interests/luka/Luka-idle-1.png",rarity:"rare",number:"R-052",category:"Miko Love Interest",hint:"Witness Luka and Cybil's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-cybil",characterId:"cybil",name:"Cybil",art:"love-interests/cybil/Cybil-idle-1.png",rarity:"rare",number:"R-053",category:"Miko Love Interest",hint:"Witness Luka and Cybil's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-nico",characterId:"nico",name:"Nico",art:"love-interests/nico/Nico-idle-1.png",rarity:"rare",number:"R-054",category:"Miko Love Interest",hint:"Witness Nico and Nene's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-nene",characterId:"nene",name:"Nene",art:"love-interests/nene/Nene-idle-1.png",rarity:"rare",number:"R-055",category:"Miko Love Interest",hint:"Witness Nico and Nene's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-moriko",characterId:"moriko",name:"Moriko",art:"love-interests/moriko/Moriko-idle-1.png",rarity:"rare",number:"R-056",category:"Miko Love Interest",hint:"Witness Moriko and Jenson's reunion while exploring Duck Quest as Miko."});
  cards.push({id:"r-love-jenson",characterId:"jenson",name:"Jenson",art:"love-interests/jenson/Jenson-Sprite-idle-1.png",rarity:"rare",number:"R-057",category:"Miko Love Interest",hint:"Witness Moriko and Jenson's reunion while exploring Duck Quest as Miko."});
  cards.push({id:'r-love-shin',characterId:'shin',name:'Shin',art:'love-interests/shin/Shin-idle-1.png',rarity:'rare',number:'R-058',category:'Annika Love Interest',hint:'Meet Shin while playing Duck Quest as Annika.'});
  cards.push({id:'r-love-bubble',characterId:'bubble',name:'Bubble',art:'love-interests/bubble/Bubble-idle-1.png',rarity:'rare',number:'R-059',category:'Annika Love Interest',hint:'Meet Bubble while playing Duck Quest as Annika.'});
  cards.push({id:'r-love-lain',characterId:'lain',name:'Lain',art:'love-interests/lain/Lain-idle-1.png',rarity:'rare',number:'R-060',category:'Annika Love Interest',hint:'Meet Lain as Annika.'});
  cards.push({id:'r-love-tamao',characterId:'tamao',name:'Tamao',art:'love-interests/tamao/Tamao-idle-1.png',rarity:'rare',number:'R-061',category:'Annika Love Interest',hint:'Meet Tamao as Annika.'});
  cards.push({id:'r-love-ranger',characterId:'ranger',name:'Ranger',art:'love-interests/ranger/Ranger-idle-1.png',rarity:'rare',number:'R-180',category:'Miho Love Interest',hint:'Meet Ranger while exploring Duck Quest as Miho, then meet him again to earn his trading card.'});
  cards.push({id:'r-love-lovell',characterId:'lovell',name:'Lovell',art:'love-interests/lovell/Lovell-idle-1.png',rarity:'rare',number:'R-181',category:'Miho Love Interest',hint:'Meet Lovell while exploring Duck Quest as Miho, then meet him again to earn his trading card.'});
  cards.push({id:'r-love-collin',characterId:'collin',name:'Collin',art:'love-interests/collin/Collin-idle-1.png',rarity:'rare',number:'R-182',category:'Miho Love Interest',hint:'Meet Collin while exploring Duck Quest as Miho, then meet him again to earn his trading card.'});
  cards.push({id:'r-love-beau',characterId:'beau',name:'Beau',art:'love-interests/beau/Beau-idle-1.png',rarity:'rare',number:'R-183',category:'Miho Love Interest',hint:'Meet Beau while exploring Duck Quest as Miho, then meet him again to earn his trading card.'});
  cards.push({id:'r-love-ein',characterId:'ein',name:'Ein',art:'love-interests/ein/Ein-idle-1.png',rarity:'rare',number:'R-184',category:'Miho Love Interest',hint:'Meet Ein while exploring Duck Quest as Miho, then meet him again to earn his trading card.'});
  cards.push({id:'r-love-ideno',characterId:'ideno',name:'Ideno',art:'love-interests/ideno/Ideno-idle-1.png',rarity:'rare',number:'R-185',category:'Miho Love Interest',hint:'Meet Ideno while exploring Duck Quest as Miho, then meet him again to earn his trading card.'});
  cards.push({id:'r-love-hinaru',characterId:'hinaru',name:'Hinaru',art:'love-interests/hinaru/Hinaru-idle-1.png',rarity:'rare',number:'R-186',category:'Miho Love Interest',hint:'Meet Hinaru while exploring Duck Quest as Miho, then meet him again to earn his trading card.'});
  cards.push({id:'r-love-yukine',characterId:'yukine',name:'Yukine',art:'love-interests/yukine/Yukine-idle-1.png',rarity:'rare',number:'R-187',category:'Shiyu Love Interest',hint:'Meet Yukine again while exploring Duck Quest as Shiyu.'});
  cards.push({id:'r-love-minako',characterId:'minako',name:'Minako',art:'love-interests/minako/Minako-idle-1.png',rarity:'rare',number:'R-188',category:'Momoko Family',hint:'Meet Minako while exploring Duck Quest as Momoko.'});
  cards.push({id:'r-love-osamu',characterId:'osamu',name:'Osamu',art:'love-interests/osamu/Osamu-idle-1.png',rarity:'rare',number:'R-189',category:'Momoko Family',hint:'Meet Osamu while exploring Duck Quest as Momoko.'});
  cards.push({id:'r-bownny',name:'Bownny',art:'gimmicks/bownny/base/idle-1.png',rarity:'rare',number:'R-062',category:'Gimmick Encounter',hint:'Meet Bownny in Duck Quest.'});
  // City Streets and newly introduced boss/enemy cards. Add at the end so
  // all existing IDs/numbers and saved quantities remain unchanged.
  const additionalCardFamilies=[
    ['chonk','Chonk','City Streets',false],
    ['feathertail','Feathertail','Meadow',false],
    ['puffer','Puffer','Ocean',false],
    ['shrimpie','Shrimpie','Ocean',false],
    ['licorunt','Licorunt','Candyland',false],
    ['pretzette','Pretzette','Candyland',false],
    ['asterfox','AsterFox','Cloud Garden',false],
    ['star-glider','Star Glider','Cloud Garden',false],
    ['skater-squirrel','Skater Squirrel','City Streets',false],
    ['bearista','Bearista','City Streets',false],
    ['cool-dee','Cool-dee','City Streets',false],
    ['traffic-cone-witch','Traffic Cone Witch','City Streets',false],
    ['horse','Horse','Cloud Garden',false],
    ['three-mice-trench-coat','Three Mice in a Trench Coat','City Streets',true],
    ['stoplight-owl','Stoplight Owl','City Streets',true],
    ['lil-king','Lil King','City Streets',true],
    ['scarrie','Scarrie','Meadow',true],
    ['bottle-fairy','Bottle Fairy','Ocean',true],
    ['pumpkitty','Pumpkitty','Spooky Forest',false],
    ['webby','Webby','Spooky Forest',false],
    ['voodoo-dollie','Voodoo Dollie','Spooky Forest',false],
    ['vampire-bat','Vampire Bat','Spooky Forest',false],
    ['dizzy-mushie','Dizzy Mushie','Spooky Forest',false],
    ['nurse-boo-boo','Nurse Boo Boo','Spooky Forest',false],
    ['miss-wick','Miss Wick','Spooky Forest',true],
    ['spider-maid','Spider Maid','Spooky Forest',true],
    ['pumpkin-knight','Pumpkin Knight','Spooky Forest',true]
  ];
  additionalCardFamilies.push(
    ['strawbunny','Strawbunny','Meadow / Candyland',false],
    ['pudding-snatcher','Pudding Snatcher','City Streets / Candyland',false],
    ['pancake-ray','Pancake Ray','Ocean / Candyland',true]
  );
  additionalCardFamilies.push(['trashcat','Trashcat','City Streets',false],['jellybeanie','Jellybeanie','Candyland',false],['whispurr','Whispurr','Cloud Garden',false],['flame-spirit','Flame Spirit','Spooky Forest',false]);
  additionalCardFamilies.forEach(([enemyId,name,area,boss],index)=>{
    const rarity=boss?'uncommon':'common';
    const folder=boss?'bosses':'enemies';
    const art=`${folder}/${enemyId}/base/idle-1.${area==='Spooky Forest'||['strawbunny','pudding-snatcher','pancake-ray','trashcat','jellybeanie','whispurr','flame-spirit'].includes(enemyId)?'webp':'png'}`;
    const cardId=(boss?'u-':'c-')+enemyId;
    if(!cards.some(c=>c.id===cardId))cards.push({
      id:cardId,enemyId,name,art,rarity,
      number:`${boss?'U':'C'}-${String(100+index).padStart(3,'0')}`,
      category:area+(boss?' Boss':''),hint:`Meet ${name} in Duck Quest or find it in a Card Pack.`
    });
    const shinyId='r-'+enemyId;
    if(!cards.some(c=>c.id===shinyId))cards.push({
      id:shinyId,enemyId,name:'Shiny '+name,
      art:`${folder}/${enemyId}/base/shiny-idle-1.${area==='Spooky Forest'||['strawbunny','pudding-snatcher','pancake-ray','trashcat','jellybeanie','whispurr','flame-spirit'].includes(enemyId)?'webp':'png'}`,
      rarity:'rare',number:`R-${String(100+index).padStart(3,'0')}`,
      category:area+' Shiny',hint:`Find Shiny ${name} in Duck Quest or a Card Pack.`
    });
    if(boss && !bosses.some(x=>x[0]===enemyId))bosses.push([enemyId,name,art]);
  });
  const byId=Object.fromEntries(cards.map(card=>[card.id,card]));
  function basePrefix(){return /\/(duck-quest|memory-game|crane-game)\//.test(location.pathname)?"../":"";}
  function asset(path){return `${basePrefix()}${path}`;}
  function cardArt(card){return asset(`duck-quest/assets/${card.art}`);}
  function template(card){return asset(`assets/trading-cards/${templates[card.rarity]||templates.rare}`);}
  function packAsset(name){return asset(`assets/trading-cards/${name}`);}
  function ensureState(data){
    if(!data || typeof data!=="object") return null;
    if(!data.tradingCards || typeof data.tradingCards!=="object" || Array.isArray(data.tradingCards)) data.tradingCards={};
    const state=data.tradingCards;
    if(!state.owned || typeof state.owned!=="object" || Array.isArray(state.owned)) state.owned={};
    if(state.variantCards&&typeof state.variantCards==='object')for(const [id,v] of Object.entries(state.variantCards)){
      if(v&&byId[v.baseId]&&!byId[id])installVariantCard(v.baseId,v.variantId,v.art);
    }
    if(!Array.isArray(state.favorites)) state.favorites=[];
    if(!Array.isArray(state.unseen)) state.unseen=[];
    state.unopenedPacks=Math.max(0,Math.floor(Number(state.unopenedPacks)||0));
    state.starterPackGranted=Boolean(state.starterPackGranted);
    if(!state.dailyShop || typeof state.dailyShop!=="object") state.dailyShop={dayKey:"",offers:[]};
    if(!Array.isArray(state.dailyShop.offers)) state.dailyShop.offers=[];
    if(!state.stats || typeof state.stats!=="object") state.stats={packsOpened:0};
    state.stats.packsOpened=Math.max(0,Math.floor(Number(state.stats.packsOpened)||0));
    if(!state.stats.shinyQuestDrops || typeof state.stats.shinyQuestDrops!=="object") state.stats.shinyQuestDrops={};
    return state;
  }
  function readSave(){try{const raw=localStorage.getItem(SAVE_KEY);const data=raw?JSON.parse(raw):{};ensureState(data);return data;}catch(e){const data={};ensureState(data);return data;}}
  function writeSave(data){ensureState(data);localStorage.setItem(SAVE_KEY,JSON.stringify(data));}
  function installVariantCard(baseId,variantId,art){
    const base=byId[baseId];if(!base)return null;
    const variant=String(variantId||'base').toLowerCase();
    if(!variant||variant==='base'||variant==='default'||variant==='shiny')return base;
    const id=`${baseId}--${variant.replace(/[^a-z0-9-]/g,'')}`;
    if(byId[id])return byId[id];
    const label=variant.split('-').map(s=>s.charAt(0).toUpperCase()+s.slice(1)).join(' ');
    const card={...base,id,name:`${label} ${base.name}`,art:art||base.art,number:base.number,variantId:variant,category:`${base.category} · ${label}`,hint:`Find the ${label} variant in Duck Quest.`};
    byId[id]=card;cards.push(card);return card;
  }
  function grantCard(data,id,qty=1,opts={}){
    const state=ensureState(data);if(!state||!byId[id])return null;
    const variant=String(opts?.variantId||'base').toLowerCase();
    const base=byId[id];const art=String(opts?.art||'').replace(/^assets\//,'');
    const card=(base.enemyId&&base.rarity!=='rare')?installVariantCard(id,variant,art):base;
    if(!card)return null;
    if(card!==base){if(!state.variantCards||typeof state.variantCards!=='object')state.variantCards={};state.variantCards[card.id]={baseId:id,variantId:variant,art:card.art};}
    const before=Math.max(0,Math.floor(Number(state.owned[card.id])||0));const after=before+Math.max(1,Math.floor(Number(qty)||1));state.owned[card.id]=after;
    if(before===0&&!state.unseen.includes(card.id))state.unseen.push(card.id);
    return {card,before,after,isNew:before===0,variantIsNew:before===0,variantId:variant};
  }
  function grantPack(data,qty=1){const state=ensureState(data);if(!state)return 0;state.unopenedPacks+=Math.max(1,Math.floor(Number(qty)||1));return state.unopenedPacks;}
  function pick(list){return list[Math.floor(Math.random()*list.length)];}
  function byRarity(rarity){return cards.filter(card=>card.rarity===rarity);}
  function rollRarity(weights={common:.795,uncommon:.18,rare:.02,fabled:.005}){let roll=Math.random(),last="common";for(const [rarity,chance] of Object.entries(weights)){last=rarity;roll-=chance;if(roll<=0)return rarity;}return last;}
  function rollCard(rarity){return pick(byRarity(rarity)||byRarity("common"));}
  function rollPack(){return [rollCard("common"),rollCard("common"),rollCard(rollRarity({common:.695,uncommon:.25,rare:.05,fabled:.005}))];}
  function cardIdForEnemy(enemy){if(!enemy)return null;const id=String(enemy.id||enemy.enemyId||"");if(!id)return null;if(enemy.shiny||enemy.forceShiny||enemy.isShiny)return `r-${id}`;if(enemy.boss||bosses.some(x=>x[0]===id))return `u-${id}`;return byId[`c-${id}`]?`c-${id}`:null;}
  function createFace(cardOrId,opts={}){
    const card=typeof cardOrId==="string"?byId[cardOrId]:cardOrId;if(!card)return document.createElement("div");
    const locked=Boolean(opts.locked),face=document.createElement("div");face.className=`tc-face tc-${card.rarity}${locked?" tc-locked":""}`;face.dataset.cardId=card.id;
    if(card.rarity==="fabled"){
      face.classList.add("tc-fabled-full");
      const full=document.createElement("img");
      full.className="tc-fabled-image";
      full.src=cardArt(card);
      full.alt=locked?`${card.name} Fabled card, not yet collected`:`${card.name} Fabled card`;
      face.append(full);
      return face;
    }
    const frame=document.createElement("img");frame.className="tc-frame";frame.src=template(card);frame.alt="";
    const art=document.createElement("img");art.className="tc-art";art.src=cardArt(card);art.alt=locked?"Hidden card":card.name;
    const top=document.createElement("strong");top.className="tc-name tc-name-top";top.textContent=locked?"???":card.name;
    const bottom=document.createElement("strong");bottom.className="tc-name tc-name-bottom";bottom.textContent=locked?"???":card.name;
    const num=document.createElement("span");num.className="tc-number";num.textContent=card.number;
    face.append(art,frame,top,bottom,num);if(card.rarity==="rare"){const shine=document.createElement("i");shine.className="tc-shine";face.append(shine);}return face;
  }
  window.DuckieTradingCards={SAVE_KEY,cards,byId,labels,order,asset,cardArt,template,packAsset,ensureState,readSave,writeSave,grantCard,grantPack,byRarity,rollRarity,rollCard,rollPack,cardIdForEnemy,createFace};
})();
