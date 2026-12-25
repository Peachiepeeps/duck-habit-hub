/* Duckie Days v24.424 — Task Buddy Room additions.
 * Additive module: preserves the existing beta room, dates, gifts, saves, and inventory.
 * Own localStorage key makes pending events resumable without migrating the v7 room save.
 */
(function(){
 'use strict';
 const KEY='duckieTaskBuddyEvents_v424';
 const APPROVED=Array.isArray(window.DuckieRoommateScriptsV424)?window.DuckieRoommateScriptsV424:[];
 const TYPES={sick:'Feeling Sick',delivery:'Special Delivery',gift:'Gift Request',activity:'Activity Request',conversation:'Roommate Conversation',thankyou:'Thank You'};
 const ICONS={sick:'💊',delivery:'💌',gift:'🎁',activity:'⭐',conversation:'💕',thankyou:'💝'};
 const RATES={sick:.02,delivery:.05,gift:.10,activity:.05,conversation:.05};
 const MAX_DELIVERIES=3;
 const GENERAL=[
  {title:'Food & Snacks',parts:['Would you like something to snack on?','That sounds good! What do you have?','We can pick something together.','Perfect. I could use a little break.']},
  {title:'Room Decorations',parts:['What do you think of the room today?','I like it! Maybe we could add something small.','Oh, like what?','We can choose it together later.']},
  {title:'Chores & Cleaning',parts:['Do you want to split the cleaning today?','Sure, which part do you want?','I can take the shelves if you take the floor.','Deal! That makes it easier for both of us.']},
  {title:'Hobbies & Games',parts:['Have you been playing anything fun lately?','A little! Want to try something together?','Sure, show me what you like.','Hehe, you might get hooked!']},
  {title:'Relaxing Together',parts:['It has been a long day, huh?','Yeah. Sitting here is nice, though.','Want to stay a little longer?','I would like that.']},
  {title:'Silly Moments',parts:['Did you hear that strange noise?','I did. Do you think it was something important?','...I think somebody dropped a spoon.','Well, that was a dramatic spoon.']}
 ];
 let state;
 try{state=JSON.parse(localStorage.getItem(KEY)||'null')}catch(e){state=null}
 if(!state||typeof state!=='object'||Array.isArray(state))state={};
 if(!Array.isArray(state.events))state.events=[];
 if(!Array.isArray(state.history))state.history=[];
 if(!state.greetings||typeof state.greetings!=='object')state.greetings={};
 if(!state.recency||typeof state.recency!=='object')state.recency={};
 if(!state.ui||typeof state.ui!=='object')state.ui={filter:'all',sort:'oldest',collapsed:{},selected:[]};
 if(!Array.isArray(state.ui.selected))state.ui.selected=[];
 if(!state.ui.collapsed||typeof state.ui.collapsed!=='object')state.ui.collapsed={};
 state.medicine=Math.max(0,Math.floor(Number(state.medicine)||0));
 let serial=Math.max(0,Number(state.serial)||0);
 let entryNumber=0;
 let rewardCallbacks=new Map();
 function uid(){serial++;state.serial=serial;return 'v424-'+Date.now()+'-'+serial}
 function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){console.warn('Buddy event save unavailable',e)}}
 function eNode(tag,cl,tx){const n=document.createElement(tag);if(cl)n.className=cl;if(tx!==undefined)n.textContent=tx;return n}
 function eBtn(label,fn,cl='small-action'){const b=eNode('button',cl,label);b.type='button';b.addEventListener('click',fn);return b}
 function key(a,b){return [String(a),String(b)].sort().join(':')}
 function rand(xs){return xs[Math.floor(Math.random()*xs.length)]}
 function available(id){return allChars.includes(id)&&angelDemonUnlocked(id)}
 function loved(id){const p=prefs.characters[id];return Array.isArray(p?.favorites)?p.favorites.filter(x=>giftKeys.includes(x)&&x!=='red-string'&&x!=='medicine'):[]}
 function party(){const result=[owner],friend=roommates[owner];if(friend&&available(friend)&&friend!==owner)result.push(friend);return result}
 function samePair(a,b){return !['angel:demon','momoko:moriko'].includes(key(a,b))&&(roommates[a]===b||roommates[b]===a)}
 function scriptsFor(a,b){return APPROVED.filter(s=>key(...s.pair)===key(a,b))}
 function fresh(e){return e&&e.status!=='finished'&&e.status!=='cancelled'}
 function participants(e){return e.type==='conversation'?[e.a,e.b]:(e.type==='delivery'||e.type==='thankyou')?[e.sender,e.recipient]:[e.buddy]}
 function relevant(e,id){return fresh(e)&&participants(e).includes(id)}
 function pending(id){return state.events.filter(e=>relevant(e,id))}
 function changeHappiness(ids,amount){for(const id of [...new Set(ids)]){if(!buddyProgress[id])continue;buddyProgress[id].happiness=Math.max(0,Math.min(100,Math.round(Number(buddyProgress[id].happiness)||0)+amount))}saveBuddyState()}
 function hearts(ids,amount){const stage=$('stage');if(!stage)return;for(const id of ids){const n=eNode('span','v424-heart-float','♡ +'+amount);n.style.left=(id===owner?'38%':'72%');stage.append(n);setTimeout(()=>n.remove(),1900)}}
 function notice(message){const n=eNode('div','v424-toast',message);document.body.append(n);setTimeout(()=>n.remove(),3800)}
 function updateIcons(){
  const stage=$('stage');if(!stage)return;
  stage.querySelectorAll('.v424-event-badge').forEach(n=>n.remove());
  const people=party();
  for(const id of people){if(!pending(id).length)continue;
   const b=eBtn('♥ !',()=>requestMenu(id),'v424-event-badge');b.dataset.buddy=id;b.title=`${names(id)} has pending events and requests`;
   b.setAttribute('aria-label',`${names(id)}: pending events and requests`);
   stage.append(b);
   const sprite=$(id===owner?'host-sprite':'guest-sprite');
   const spriteRect=sprite?.getBoundingClientRect();
   const stageRect=stage.getBoundingClientRect();
   if(sprite&&!sprite.hidden&&spriteRect?.width&&spriteRect.height){
    b.style.left=`${spriteRect.left-stageRect.left+spriteRect.width/2}px`;
    b.style.top=`${Math.max(0,spriteRect.top-stageRect.top-(b.offsetHeight||30)-5)}px`;
   }else{
    b.style.left=id===owner?'38%':'72%';
    b.style.top='1%';
   }
  }
 }
 function groups(){return Object.keys(characterConnections||{}).length?characterConnections:{}}
 function eligibleContacts(from){
  const base=groups();const group=base[from]||from;
  const out=allChars.filter(x=>x!==from&&available(x)&&x!=='demon'&&from!=='demon'&&!PARENT_NPCS.includes(x)&&!PARENT_NPCS.includes(from)&&(base[x]||x)===group);
  // Family pairs remain excluded from romantic roommate scenes; generic deliveries are friendly.
  return out.filter(x=>!(new Set(['momoko:moriko','angel:demon'])).has(key(x,from)));
 }
 function greetingFor(id){
  const p=buddyProgress[id];const h=Math.max(0,Number(p?.happiness)||0);
  const tier=h<25?0:h<50?1:h<75?2:3;
  const sig={bubble:['Oh, hello, my love!','Welcome back, dear.','Awww, it is lovely to see you!'],annika:['Oh, hello, dear!','It is so nice to see you!','Come in and make yourself comfortable!'],tamao:['Oh. You are here.','Hey. What is up?','Well? Come on in.'],shiyu:['Love!! You came back!','Hehehe! I missed you!','There you are, darling!']};
  const set=(sig[id]||['Hello!','Oh, hey there!','Welcome back!']);
  const tiers=[set,[`Oh, ${names(id)} is having a nicer day today!`,`There is always room for a little company.`,`It is good to have you around.`],[`I am glad we get to see each other again.`,`This place is starting to feel like home.`,`You always make visiting more fun.`],[`You are one of my favorite people to see.`,`Thank you for being here with me.`,`I hope we can spend more time together!`]];
  const g=state.greetings[id]||{tier:-1,last:-1};
  const list=tiers[tier];let idx;
  if(g.tier!==tier)idx=0;else idx=(Number(g.last)+1)%list.length;
  state.greetings[id]={tier,last:idx};persist();return `${names(id)}: “${list[idx]}”`;
 }
 function showGreeting(){const ps=party();if(!ps.length)return;const prev=state.lastGreetingSpeaker||'';const who=ps.length===2?(ps.find(x=>x!==prev)||ps[0]):ps[0];state.lastGreetingSpeaker=who;persist();say(greetingFor(who))}
 function cancelSeparated(){let changed=false;for(const ev of state.events){if(ev.type!=='conversation'||!fresh(ev))continue;if(!samePair(ev.a,ev.b)){ev.status='cancelled';changed=true}}
  if(changed){persist();updateIcons()}
 }
 function create(type,buddy=owner){
  const ev={id:uid(),type,buddy,status:type==='activity'?'offered':'pending',created:Date.now()};
  if(type==='sick')ev.description=`${names(buddy)} does not feel well.`;
  if(type==='gift'){
   const fav=loved(buddy);const avoid=new Set([...(prefs.characters[buddy]?.dislikes||[]),'red-string','medicine']);
   const neutrals=giftKeys.filter(x=>!avoid.has(x)&&!fav.includes(x));
   ev.item=rand(Math.random()<.75&&fav.length?fav:neutrals.length?neutrals:fav);
   if(!ev.item)return null;
  }
  if(type==='delivery'){
   const senders=eligibleContacts(buddy);if(!senders.length)return null;
   ev.sender=rand(senders);ev.recipient=buddy;
   const bank=[...loved(ev.sender),...loved(ev.recipient),...giftKeys.filter(x=>x!=='red-string'&&x!=='medicine')];
   ev.item=rand(bank);ev.rewardCoins=50+Math.floor(Math.random()*101);
   if(!ev.item)return null;
  }
  if(type==='conversation'){
   const x=roommates[owner];if(!x||!available(x)||!samePair(owner,x))return null;
   ev.a=owner;ev.b=x;ev.pair=key(owner,x);ev.status='pending';ev.index=0;ev.everOpened=false;
   const specials=scriptsFor(owner,x);const takeSpecial=specials.length&&Math.random()<.75;
   const keyLast='lastScript:'+ev.pair;
   const pool=takeSpecial?specials.map((s,i)=>({id:'special-'+i,scene:s})):GENERAL.map((g,i)=>({id:'general-'+i,scene:g}));
   const usable=pool.filter(x=>x.id!==state.recency[keyLast]);
   const selected=rand(usable.length?usable:pool);if(!selected)return null;
   ev.sceneTitle=selected.scene.title;
   ev.isSpecial=takeSpecial;
   ev.lineSource=selected.scene;
   ev.sceneId=selected.id;
   // Save the text in the event itself so a future release does not rewrite unfinished conversations.
   ev.lines=takeSpecial?selected.scene.lines: selected.scene.parts.map((t,i)=>({speaker:i%2?ev.b:ev.a,text:t}));
   ev.stage=selected.scene.stage||{};
   ev.expressions=selected.scene.expressions||{};
   state.recency[keyLast]=selected.id;
  }
  if(type==='activity'){
   const types=['tasks','pack','gift','date','room'];ev.activity=rand(types);
   ev.target=ev.activity==='tasks'?1+Math.floor(Math.random()*3):1;
   ev.progress=0;ev.description=({tasks:`Complete ${ev.target} real-life task${ev.target===1?'':'s'}`,pack:'Open a Trading Card Pack',gift:'Give a gift to another Task Buddy',date:'Go on a date with a loved one',room:'Customize the Buddy Room'})[ev.activity];
  }
  state.events.push(ev);state.recency['event:'+type]=entryNumber;
  if(state.events.length>500)state.events=state.events.filter(x=>fresh(x)||x.status==='claiming').concat(state.events.filter(x=>!fresh(x)).slice(-40));
  persist();updateIcons();return ev;
 }
 function onEntry(){entryNumber++;cancelSeparated();showGreeting();
  const who=rand(party());const candidates=[];
  for(const [type,rate] of Object.entries(RATES)){
   if(type==='conversation'&&!roommates[owner])continue;
   if(type==='delivery'&&state.events.filter(e=>e.type==='delivery'&&fresh(e)).length>=MAX_DELIVERIES)continue;
   if(Math.random()<rate)candidates.push(type);
  }
  if(candidates.length){candidates.sort((a,b)=>(Number(state.recency['event:'+a])||-9999)-(Number(state.recency['event:'+b])||-9999));
   const next=candidates[0];create(next,next==='conversation'?owner:who);
  }
  updateIcons();
 }
 function attachMenu(){
  const old=menu;
  menu=function(){old();const panel=$('modal-content');if(!panel)return;
   const all=state.events.filter(fresh).length;
   const b=eBtn(`💕 Events & Requests${all?' · '+all:''}`,()=>requestMenu(owner),'menu-tile v424-menu-option');
   const ico=eNode('span','menu-pixel','💌');b.prepend(ico);panel.prepend(b);
  };
  $('book').onclick=menu;
  const before=showRoom;
  showRoom=function(){before();onEntry()};
  // The initial showRoom() already ran before this script loaded.
  if(!$('room-screen').classList.contains('hidden'))onEntry();
 }
 window.addEventListener('resize',()=>requestAnimationFrame(updateIcons));
 function requestMenu(focus=owner){
  const c=eNode('div','v424-requests');
  const top=eNode('div','v424-menu-controls');
  const filter=eNode('select');for(const [id,label] of [['all','All requests'],['sick','Feeling Sick'],['delivery','Special Deliveries'],['gift','Gift Requests'],['activity','Activity Requests'],['conversation','Roommate Conversations'],['thankyou','Thank Yous']]){const x=new Option(label,id);filter.add(x)}filter.value=state.ui.filter||'all';filter.onchange=()=>{state.ui.filter=filter.value;persist();requestMenu(focus)};
  const sort=eNode('select');for(const [id,label] of [['oldest','Oldest'],['newest','Newest'],['closest','Closest to completion']])sort.add(new Option(label,id));sort.value=state.ui.sort||'oldest';sort.onchange=()=>{state.ui.sort=sort.value;persist();requestMenu(focus)};
  top.append(filter,sort);c.append(top);
  c.append(eNode('div','note',`Medicine in stock: ${state.medicine}. Pending requests do not expire. Canceling never lowers Happiness.`));
  const members=party();if(members.length>1){const all=eBtn('Both roommates',()=>requestMenu('all'),'v424-chip');c.append(all);}
  const choose=state.events.filter(ev=>fresh(ev)&&(focus==='all'||participants(ev).includes(focus))&&(state.ui.filter==='all'||ev.type===state.ui.filter));
  choose.sort((a,b)=>state.ui.sort==='newest'?b.created-a.created:state.ui.sort==='closest'?(b.progress||0)/(b.target||1)-(a.progress||0)/(a.target||1):a.created-b.created);
  const sections=new Map();for(const ev of choose){const label=TYPES[ev.type]||ev.type;if(!sections.has(label))sections.set(label,[]);sections.get(label).push(ev)}
  if(!choose.length)c.append(eNode('p','note','No pending events for this selection. New events may appear on later room visits.'));
  const bulk=eNode('div','v424-actions');
  bulk.append(eBtn('Select visible',()=>{state.ui.selected=[...new Set([...state.ui.selected,...choose.map(x=>x.id)])];persist();requestMenu(focus)}));
  bulk.append(eBtn('Clear selection',()=>{state.ui.selected=[];persist();requestMenu(focus)}));
  const selected=state.events.filter(ev=>fresh(ev)&&state.ui.selected.includes(ev.id));
  if(selected.length){bulk.append(eBtn(`Cancel selected (${selected.length})`,()=>{
   const grouped={};for(const ev of selected){const id=ev.buddy||ev.recipient||ev.a||owner;grouped[names(id)]=(grouped[names(id)]||0)+1}
   if(!window.confirm('Cancel these requests without Happiness penalty?\n'+Object.entries(grouped).map(([n,count])=>n+': '+count).join('\n')))return;
   for(const ev of selected){if(ev.type==='conversation'||ev.status==='claiming')continue;
    if(ev.type==='delivery'){inventory[ev.item]=(inventory[ev.item]||0)+1}
    ev.status='cancelled';
   }
   saveBuddyState();state.ui.selected=[];persist();updateIcons();requestMenu(focus);
  },'small-action'))}
  c.append(bulk);
  for(const [section,items] of sections){const wrap=eNode('section','v424-request-section');const isOpen=state.ui.collapsed[section]!==true;
   wrap.append(eBtn((isOpen?'▾ ':'▸ ')+section+` (${items.length})`,()=>{state.ui.collapsed[section]=!state.ui.collapsed[section];persist();requestMenu(focus)},'v424-section-toggle'));
   if(isOpen)for(const ev of items){const item=eNode('div','v424-request-card');const line=ev.type==='conversation'?`${names(ev.a)} & ${names(ev.b)} · ${ev.sceneTitle}`:ev.type==='delivery'?`${names(ev.sender)} → ${names(ev.recipient)}: ${itemName(ev.item)}`:ev.type==='thankyou'?`${names(ev.sender)} has a thank-you note`:ev.type==='gift'?`${names(ev.buddy)} wants ${itemName(ev.item)}`:`${names(ev.buddy)}: ${ev.description||ev.type}`;
    const check=eNode('input');check.type='checkbox';check.checked=state.ui.selected.includes(ev.id);check.setAttribute('aria-label',`Select ${line}`);
    check.addEventListener('change',()=>{state.ui.selected=check.checked?[...new Set([...state.ui.selected,ev.id])]:state.ui.selected.filter(id=>id!==ev.id);persist()});
    item.append(check,eNode('strong',null,(ICONS[ev.type]||'♡')+' '+line));
    if(ev.type==='activity'&&ev.status==='accepted')item.append(eNode('small',null,`Progress ${ev.progress||0}/${ev.target||1}`));
    const bar=eNode('div','v424-actions');bar.append(eBtn('Open',()=>openEvent(ev), 'small-action'));
    if(ev.type!=='conversation'&&ev.type!=='thankyou'&&ev.status!=='claiming')bar.append(eBtn('Cancel',()=>{ev.status='cancelled';persist();updateIcons();requestMenu(focus)},'small-action'));
    item.append(bar);wrap.append(item)}c.append(wrap)}
  if(state.history.length){c.append(eBtn('Completed history ('+state.history.length+')',()=>historyMenu(focus),'small-action'))}
  c.append(eBtn('Back to Task Buddy Menu',()=>menu(),'small-action'));
  showModal('Events & Requests',c);
 }
 function historyMenu(focus){const c=eNode('div','v424-requests');const rows=state.history.filter(e=>focus==='all'||participants(e).includes(focus)).slice(-20).reverse();for(const ev of rows)c.append(eNode('div','v424-request-card',`${TYPES[ev.type]}: ${ev.type==='conversation'?ev.sceneTitle:names(ev.buddy||ev.recipient)}`));c.append(eBtn('Back',()=>requestMenu(focus)));showModal('Recent Completed Events',c)}
 function finish(ev){ev.status='finished';state.history.push({...ev});state.history=state.history.slice(-20);persist();updateIcons();}
 function openEvent(ev){switch(ev.type){case'sick':return sickMenu(ev);case'delivery':return deliveryMenu(ev);case'gift':return giftMenuRequest(ev);case'activity':return activityMenu(ev);case'conversation':return conversationMenu(ev);case'thankyou':{const c=eNode('div','v424-event-body');c.append(eNode('p',null,`${names(ev.sender)} says: Thank you so much for ${itemName(ev.item)}! ♡`));c.append(eBtn('Aww, you’re welcome!',()=>{finish(ev);hideModal()},'shop-primary'));showModal('Thank You ♡',c);return}}}
 function sickMenu(ev){const c=eNode('div','v424-event-body');c.append(eNode('p',null,`${names(ev.buddy)} is feeling sick and could use some medicine.`));c.append(eNode('p','note',`Medicine in inventory: ${state.medicine} (stockpilable, only used for illness).`));
  const menuBar=eNode('div','v424-actions');
  const use=eBtn('Give Medicine · +10 Happiness',()=>{if(state.medicine<1)return;state.medicine--;changeHappiness([ev.buddy],10);hearts([ev.buddy],10);finish(ev);notice(`${names(ev.buddy)} feels better! +10 Happiness`);hideModal()},'shop-primary');use.disabled=state.medicine<1;menuBar.append(use);
  menuBar.append(eBtn('Buy Medicine for Stock · 2 Duck Bucks',()=>{spendBucks(2,(ok,reason)=>{if(!ok)return notice(reason||'Could not buy medicine.');state.medicine++;persist();sickMenu(ev)})}));
  menuBar.append(eBtn('Buy & Give · 2 Duck Bucks',()=>{spendBucks(2,(ok,reason)=>{if(!ok){notice(reason||'Could not buy medicine.');return;}changeHappiness([ev.buddy],10);hearts([ev.buddy],10);finish(ev);notice(`${names(ev.buddy)} feels better! +10 Happiness`);hideModal()})}));
  menuBar.append(eBtn('Ignore · no penalty',()=>{ev.status='cancelled';persist();updateIcons();hideModal()}));c.append(menuBar);showModal('Feeling Sick',c)
 }
 function rewardHost(ev,values,onDone){
  if(window.parent===window){if(ev.status==='claiming'){ev.status=ev.type==='activity'?'accepted':'pending';persist()}notice('Rewards require opening the Buddy Room from the main game.');return}
  const requestId=uid();rewardCallbacks.set(requestId,(ok,why)=>{if(!ok){if(ev.status==='claiming')ev.status=ev.type==='activity'?'accepted':'pending';persist();updateIcons();notice(why||'Could not award the reward.')}else onDone()});
  window.parent.postMessage({type:'duckie-buddy:reward',requestId,claimId:ev.id,duckBucks:values.bucks||0,coins:values.coins||0},location.origin);
 }
 window.addEventListener('message',event=>{if(event.source!==window.parent||event.origin!==location.origin)return;if(event.data?.type!=='duckie-buddy:rewarded')return;const cb=rewardCallbacks.get(event.data.requestId);rewardCallbacks.delete(event.data.requestId);cb?.(Boolean(event.data.ok),event.data.error)});
 function deliveryDone(ev,fromBatch=false){if(ev.status==='claiming')return;ev.status='claiming';persist();rewardHost(ev,{coins:ev.rewardCoins},()=>{changeHappiness([ev.sender,ev.recipient],5);hearts([ev.sender,ev.recipient],5);finish(ev);state.events.push({id:uid(),type:'thankyou',sender:ev.recipient,recipient:ev.sender,status:'pending',created:Date.now(),item:ev.item});persist();if(!fromBatch)notice(`${names(ev.recipient)}: Thank you! +5 Happiness each · +${ev.rewardCoins} Coins`);hideModal()})}
 function deliveryMenu(ev){const c=eNode('div','v424-event-body');c.append(eNode('p',null,`${names(ev.sender)} sent ${itemName(ev.item)} to ${names(ev.recipient)}. This gift is already paid for, and it never expires.`));c.append(eNode('p','note',`Complete the delivery for +5 Happiness to both and ${ev.rewardCoins} Pink Coins.`));const bar=eNode('div','v424-actions');bar.append(eBtn('Deliver Gift',()=>deliveryDone(ev),'shop-primary'));
  const other=state.events.filter(x=>x.type==='delivery'&&fresh(x)&&x.id!==ev.id&&x.recipient===ev.recipient);
  if(other.length)bar.append(eBtn('Deliver All ('+(other.length+1)+')',()=>deliverAll([ev,...other])));
  bar.append(eBtn('Cancel & Keep Gift',()=>{inventory[ev.item]=(inventory[ev.item]||0)+1;saveBuddyState();ev.status='cancelled';persist();updateIcons();notice(`${itemName(ev.item)} added to Task Inventory`);hideModal()}));c.append(bar);showModal('Special Delivery',c)
 }
 function deliverAll(group){let i=0,total=0;const run=()=>{const ev=group[i++];if(!ev){notice(`${group.length} deliveries completed! ${total} Coins; +5 Happiness per delivery to both buddies.`);hideModal();return}if(ev.status!=='pending')return run();ev.status='claiming';persist();rewardHost(ev,{coins:ev.rewardCoins},()=>{changeHappiness([ev.sender,ev.recipient],5);hearts([ev.sender,ev.recipient],5);finish(ev);state.events.push({id:uid(),type:'thankyou',sender:ev.recipient,recipient:ev.sender,status:'pending',created:Date.now(),item:ev.item});total+=ev.rewardCoins;run()})};run()}
 function giftDone(ev){if(ev.status!=='pending')return;const count=Math.max(0,Number(inventory[ev.item])||0);if(count<1){notice('That gift is not currently in your Task Inventory.');return}
  const giftGiver=owner;const result=awardGiftProgress(giftGiver,ev.buddy,ev.item,false,preference(ev.buddy,ev.item));
  // The normal gift is awarded above. The request bonus is separate.
  hearts([ev.buddy],5);notice(`${names(ev.buddy)}: Thanks for remembering! +5 request bonus Happiness.`);hideModal();
 }
 function giftMenuRequest(ev){const c=eNode('div','v424-event-body');c.append(eNode('p',null,`${names(ev.buddy)} would love a ${itemName(ev.item)}! Completing the request grants the usual gift reward and +5 bonus Happiness.`));
  c.append(eNode('p','note',`Owned: ${Math.max(0,Number(inventory[ev.item])||0)} · Task Shop gifts cost 2 Duck Bucks.`));
  const bar=eNode('div','v424-actions');const give=eBtn('Give One',()=>giftDone(ev),'shop-primary');give.disabled=!(inventory[ev.item]>0);bar.append(give);
  const all=state.events.filter(x=>x.type==='gift'&&fresh(x)&&x.buddy===ev.buddy&&x.item===ev.item);
  if(all.length>1)bar.append(eBtn('Give All Matching',()=>{const possible=Math.min(all.length,Math.max(0,Number(inventory[ev.item])||0));if(!possible)return;for(let i=0;i<possible;i++){const next=all[i];awardGiftProgress(owner,next.buddy,next.item,false,preference(next.buddy,next.item))}hearts([ev.buddy],5*possible);notice(`${possible} matching gift requests fulfilled`);hideModal()}));
  if(!inventory[ev.item]&&giftKeys.includes(ev.item))bar.append(eBtn('Buy Missing · 2 Duck Bucks',()=>{spendBucks(2,(ok,why)=>{if(!ok)return notice(why);inventory[ev.item]=(inventory[ev.item]||0)+1;saveBuddyState();giftMenuRequest(ev)})}));
  c.append(bar);showModal('Gift Request',c)
 }
 const nowDay=()=>{const d=new Date();return [d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-')};
 function taskCount(){return Math.max(0,Number(window.DuckieDaysTaskBoss?.getCompletedTasks?.())||0)}
 function packCount(){try{const h=JSON.parse(localStorage.getItem('duckHabitHubSave_v1')||'{}');return Math.max(0,Number(h.tradingCards?.stats?.packsOpened)||0)}catch(e){return 0}}
 function checkActivity(ev){if(ev.type!=='activity'||ev.status!=='accepted')return false;
  if(ev.activity==='tasks'){
   const current=taskCount();const before=ev.acceptedDay===nowDay()?ev.beforeTasks:0;
   const since=Math.max(0,current-before);ev.progress=(since>0&&current>=ev.target)?ev.target:Math.min(ev.target,since);
  }else if(ev.activity==='pack')ev.progress=Math.min(1,Math.max(0,packCount()-ev.beforePacks));
  else if(ev.activity==='room')ev.progress=JSON.stringify([roomColors[ev.roomOwner],furniturePlaced[ev.roomOwner],roomSlots[ev.roomOwner]])!==ev.beforeRoom?1:0;
  if(ev.progress>=ev.target){ev.status='claiming';persist();rewardHost(ev,{bucks:1},()=>{changeHappiness([ev.buddy],5);hearts([ev.buddy],5);finish(ev);notice(`${names(ev.buddy)}: Activity completed! +1 Duck Buck · +5 Happiness`);updateIcons();}) ;return true;}
  return false;
 }
 function acceptActivity(ev){ev.status='accepted';ev.acceptedAt=Date.now();ev.acceptedDay=nowDay();ev.beforeTasks=taskCount();ev.beforePacks=packCount();ev.roomOwner=owner;ev.beforeRoom=JSON.stringify([roomColors[owner],furniturePlaced[owner],roomSlots[owner]]);ev.progress=0;persist();activityMenu(ev)}
 function activityMenu(ev){const c=eNode('div','v424-event-body');c.append(eNode('p',null,`${names(ev.buddy)} asks: ${ev.description}.`));
  if(ev.status==='offered')c.append(eBtn('Accept Request',()=>acceptActivity(ev),'shop-primary'));
  if(ev.status==='accepted'){
   checkActivity(ev);if(ev.status==='finished')return hideModal();
   c.append(eNode('p','note',`Progress: ${ev.progress||0}/${ev.target}. Earn +1 Duck Buck and +5 Happiness on completion.`));
   const bar=eNode('div','v424-actions');
   if(ev.activity==='tasks')bar.append(eNode('p','note','Complete a real task in Your Tasks after accepting. Earlier tasks today may count toward the total, but at least one must be completed afterward.'));
   if(ev.activity==='gift')bar.append(eBtn('Gift Another Buddy',()=>giftMenu(false)));
   if(ev.activity==='date')bar.append(eBtn('Free Date with Random Loved One',()=>{const options=datePartnerOptions().filter(available);if(!options.length)return notice('No date partners are unlocked.');dateAdventure(rand(options))},'shop-primary'));
   if(ev.activity==='room')bar.append(eBtn('Decorate Buddy Room',()=>roomMakeover()));
   if(ev.activity==='pack')bar.append(eNode('p','note','Open a card pack in Duckipedia, then return. Your progress will be checked automatically.'));
   bar.append(eBtn('Refresh Progress',()=>{checkActivity(ev);activityMenu(ev)}));c.append(bar)
  }
  c.append(eBtn('Cancel with no penalty',()=>{ev.status='cancelled';persist();updateIcons();hideModal()}));showModal('Activity Request',c)
 }
 function noteAction(kind){for(const ev of state.events){if(ev.type!=='activity'||ev.status!=='accepted'||ev.activity!==kind)continue;ev.progress=Math.min(ev.target,ev.progress+1);checkActivity(ev)}persist()}
 function expression(id,descriptor,asSpeaker){
  const d=String(descriptor||'').toLowerCase();const art=reactions[id]||{};const lookup={flustered:['flustered','shy','blush'],sad:['sad','unhappy'],angry:['angry','annoyed'],happy:['happy','love','smile']};
  let bucket='happy';if(/angry|frustrat|irritat|defens|attac|suspicious/.test(d))bucket='angry';else if(/sad|tired|worried|concern|fright|uneasy/.test(d))bucket='sad';else if(/fluster|shy|blush|bashful|lovestruck/.test(d))bucket='flustered';
  for(const candidate of lookup[bucket]){const src=art.new?.[candidate]||art.fallback?.[candidate];if(src)return src}
  return (asSpeaker?art.new?.happy:art.fallback?.neutral)||art.fallback?.happy||art.new?.neutral||idleAsset(id,1);
 }
 function conversationMenu(ev){if(ev.status!=='pending')return;const c=eNode('div','v424-event-body');
  if(ev.everOpened&&ev.index>0){c.append(eNode('p',null,`Resume ${ev.sceneTitle} at line ${ev.index+1}, or start over from the beginning.`));
   c.append(eBtn('Resume',()=>playConversation(ev),'shop-primary'),eBtn('Start Over',()=>{ev.index=0;persist();playConversation(ev)}));
   showModal(ev.sceneTitle,c);return
  }
  playConversation(ev);
 }
 function playConversation(ev){if(ev.type!=='conversation')return;ev.everOpened=true;persist();
  const c=eNode('div','v424-scene');const actors=eNode('div','v424-actors');const art={};for(const id of [ev.a,ev.b]){const person=eNode('div','v424-actor');const who=eNode('img');who.alt=names(id);who.dataset.actor=id;art[id]=who;person.append(who,eNode('strong',null,names(id)));actors.append(person)}c.append(actors);
  const title=eNode('div','v424-scene-line'),step=eNode('small','note');c.append(title,step);const buttons=eNode('div','v424-actions');const next=eBtn('Next ▸',()=>{ev.index++;if(ev.index>=ev.lines.length){changeHappiness([ev.a,ev.b],2);hearts([ev.a,ev.b],2);finish(ev);hideModal();notice(`${names(ev.a)} & ${names(ev.b)} · +2 Happiness each! ♡`);return}persist();draw()},'shop-primary');buttons.append(next);c.append(buttons);
  function draw(){const i=Math.max(0,Math.min(ev.lines.length-1,ev.index));const current=ev.lines[i];if(ev.stage?.internalThoughtAt===i)title.textContent=`${names(current.speaker)} (thought): ${current.text}`;else title.textContent=`${names(current.speaker)}: “${current.text}”`;
   step.textContent=`${ev.sceneTitle} · ${i+1}/${ev.lines.length}${ev.isSpecial?' · Unique':' · General'}`;
   for(const id of [ev.a,ev.b]){
    const img=art[id];const ex=ev.expressions?.[id];const desc=Array.isArray(ex)?ex[Math.min(ex.length-1,Math.floor(i*ex.length/ev.lines.length))]:'';
    img.src=expression(id,desc,current.speaker===id);
    img.style.opacity=current.speaker===id?'1':'1';img.parentElement.classList.toggle('v424-speaker',current.speaker===id);
    if(id==='bubble'&&ev.stage?.attackSpeaker==='bubble'&&i>=ev.stage.attackFrom&&i<=ev.stage.attackThrough){
     // The installed game has no standalone attack PNG. Preserve the exact
     // approved timing, show a visible attack-state indicator with existing art.
     img.classList.add('v424-threat');img.src='duck-quest/assets/love-interests/bubble/Bubble-idle-1.png';
    }else{img.classList.remove('v424-threat')}
    if(id===ev.stage?.delayedEntrance)img.parentElement.hidden=i<ev.stage.entranceAt;else img.parentElement.hidden=false;
   }
   next.textContent=i===ev.lines.length-1?'Finish · +2 Happiness each':'Next ▸';
  }
  draw();showModal(ev.sceneTitle,c)
 }
 // Connect gameplay already present in the Buddy Room to accepted requests.
 const prevGiftAward=awardGiftProgress;
 awardGiftProgress=function(giver,receiver,gift,duo,mood){const outcome=prevGiftAward(giver,receiver,gift,duo,mood);
  const matched=state.events.find(ev=>ev.type==='gift'&&ev.status==='pending'&&ev.buddy===receiver&&ev.item===gift);if(matched){changeHappiness([receiver],5);finish(matched);notice(`${names(receiver)}'s gift request completed! +5 Happiness`)}
  noteAction('gift');return outcome;
 };
 const prevDate=dateAdventure;
 dateAdventure=function(partner){const ret=prevDate(partner);noteAction('date');return ret};
 const prevSaveBuddy=saveBuddyState;
 saveBuddyState=function(){const ret=prevSaveBuddy.apply(this,arguments);for(const ev of state.events)if(ev.type==='activity'&&ev.status==='accepted'&&ev.activity==='room')checkActivity(ev);return ret};
 function monitor(){for(const ev of state.events)if(ev.type==='activity'&&ev.status==='accepted'&&(ev.activity==='tasks'||ev.activity==='pack'||ev.activity==='room'))checkActivity(ev);updateIcons()}
 setInterval(monitor,2800);
 attachMenu();
 window.DuckieTaskBuddyEventsV424={approvedScripts:APPROVED.length,eventSummary:()=>({pending:state.events.filter(fresh).length,completed:state.history.length,medicine:state.medicine}),showRequests:requestMenu};
})();
