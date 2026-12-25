/* Duckie Days Update 1 — Mushi introduction scene (Shiyu & Yukine).
 * Plays once in the shared Task Buddy Room when Shiyu and Yukine live together at maximum affection.
 * Finishing permanently unlocks Mushi in the Home Hub inventory; it never auto-places her.
 */
(function(){
 'use strict';
 const DONE_KEY='duckieMushiScene_v425';
 const HUB_KEY='duckHabitHubSave_v1';
 const SH='assets/shiyu/small/Shiyu-',YU='duck-quest/assets/love-interests/yukine/Yukine-';
 const ART={
  shiyu:{idle:SH+'idle-1.png',anger:SH+'Anger.png',fawn:SH+'fawn.png',love:SH+'Love.png'},
  yukine:{idle:YU+'idle-1.png',hurt:YU+'hurt.png',happy:YU+'happy.png'}
 };
 const LINES=[
  ['shiyu','anger','Yukine, who was that girl sleeping in the other room?'],
  ['yukine','hurt','Ah! Shiyu, I can explain!'],
  ['shiyu','anger','You had drinks last night, did you make a new AI to replace me!?'],
  ['yukine','hurt','Wait, no! Shiyu, let me tell you!'],
  ['shiyu','idle','Go ahead....'],
  ['yukine','idle','I...don\'t wanna tell her I was drunk and accidentally made a new AI based on her data...',true],
  ['yukine','idle','She\'s uh... Made by me.'],
  ['shiyu','anger','Made by you? Why? You have me.'],
  ['yukine','hurt','T-that\'s the thing. She\'s...kind of a child of ours? I made her code, but I used yours as a base.'],
  ['shiyu','idle','She\'s...our child? We have a child together?'],
  ['yukine','idle','Yes?'],
  ['shiyu','idle','.....'],
  ['shiyu','fawn','That\'s so cute!!! Oh my goodness, I can\'t wait until she wakes up! I wanna meet her!'],
  ['yukine','idle','L-Let her rest! Her name is Mushi, let\'s take good care of her.'],
  ['shiyu','love','Of course! I love you!'],
  ['yukine','happy','Love you too...']
 ];
 let active=false;

 function hubSave(){try{return JSON.parse(localStorage.getItem(HUB_KEY)||'{}')}catch(e){return {}}}
 function done(){
  if(localStorage.getItem(DONE_KEY)==='1')return true;
  const m=hubSave().companions?.mushi;
  return !!(m&&m.unlocked);
 }
 function el(tag,cl,tx){const n=document.createElement(tag);if(cl)n.className=cl;if(tx!==undefined)n.textContent=tx;return n}
 function happiness(id){return Number(buddyProgress?.[id]?.happiness)||0}
 function eligible(){
  if(active)return false;
  const force=localStorage.getItem('duckieMushiScene_force')==='1';
  if(!force&&done())return false;
  if(owner!=='shiyu'&&owner!=='yukine')return false;
  const other=owner==='shiyu'?'yukine':'shiyu';
  if(!force&&roommates[owner]!==other)return false;
  if(!force&&(happiness('shiyu')<100||happiness('yukine')<100))return false;
  if(typeof reacting!=='undefined'&&reacting)return false;
  if(typeof angelDemonGiftInProgress!=='undefined'&&angelDemonGiftInProgress)return false;
  const roomScreen=$('room-screen'),overlay=$('overlay');
  if(!roomScreen||roomScreen.classList.contains('hidden')||(overlay&&!overlay.hidden))return false;
  return !document.querySelector('.v424-toast');
 }
 function unlockMushi(){
  localStorage.setItem(DONE_KEY,'1');
  if(window.parent!==window){window.parent.postMessage({type:'duckie-buddy:mushi-unlock'},location.origin);return}
  try{
   const data=hubSave();
   if(window.DuckieCompanions){window.DuckieCompanions.unlock(data,'mushi');localStorage.setItem(HUB_KEY,JSON.stringify(data))}
  }catch(e){console.warn('Mushi unlock skipped',e)}
 }
 function popup(){
  const back=el('div','mushi-welcome-back');
  const box=el('div','mushi-welcome');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');
  const x=el('button','mushi-x','×');x.type='button';x.setAttribute('aria-label','Close');
  const img=el('canvas');img.setAttribute('role','img');img.setAttribute('aria-label','Mushi');
  const src=new Image();src.onload=()=>{
   const w=src.naturalWidth,h=src.naturalHeight,k=Math.min(1,480/h),sw=Math.round(w*k),sh=Math.round(h*k);
   const tmp=document.createElement('canvas');tmp.width=sw;tmp.height=sh;const t=tmp.getContext('2d');t.drawImage(src,0,0,sw,sh);
   const d=t.getImageData(0,0,sw,sh).data;let x0=sw,y0=sh,x1=0,y1=0;
   for(let y=0;y<sh;y++)for(let x=0;x<sw;x++)if(d[(y*sw+x)*4+3]>16){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y}
   if(x1<x0)return;
   const cw=x1-x0+1,ch=y1-y0+1,S=240,k2=S*0.84/Math.max(cw,ch);img.width=S;img.height=S;
   img.getContext('2d').drawImage(tmp,x0,y0,cw,ch,(S-cw*k2)/2,(S-ch*k2)/2+0.06*S,cw*k2,ch*k2);
  };src.src='assets/companions/Mushi.png';
  const h=el('h2',null,'Welcome Home, Mushi!');
  const p=el('p',null,'Mushi can now join Shiyu in her Home Hub! Choose her from your inventory to welcome her home!');
  const ok=el('button','mushi-ok','Okay!');ok.type='button';
  const close=()=>back.remove();
  x.onclick=close;ok.onclick=close;
  box.append(x,img,h,p,ok);back.append(box);document.body.append(back);
 }
 function play(){
  active=true;localStorage.removeItem('duckieMushiScene_force');
  const other=owner==='shiyu'?'yukine':'shiyu';
  const host=$('host-sprite'),guest=$('guest-sprite'),book=$('book');
  const stage=$('stage');
  host.classList.add('with-guest');guest.hidden=false;guest.style.setProperty('right','24%','important');
  host.dataset.character=owner;guest.dataset.character=other;
  const box=el('div','mushi-scene-box');
  const name=el('strong'),text=el('p');
  const next=el('button','mushi-next');next.type='button';
  box.append(name,text,next);stage.insertAdjacentElement('afterend',box);
  if(book)book.style.pointerEvents='none';
  let i=0;
  const art=(id,key)=>ART[id][key]||ART[id].idle;
  function draw(){
   const [who,ex,line,thought]=LINES[i];
   name.textContent=who==='shiyu'?'Shiyu':'Yukine';if(thought)name.append(el('em',null,' *thinking*'));
   text.textContent=thought?line:'“'+line+'”';text.style.fontStyle=thought?'italic':'';
   next.textContent=i===LINES.length-1?'Finish':'Next ▸';
   for(const id of [owner,other]){
    const img=id===owner?host:guest;
    img.src=id===who?art(id,ex):art(id,'idle');
   }
  }
  function finish(){
   next.disabled=true;
   host.src=art(owner,'idle');guest.src=art(other,'idle');
   setTimeout(()=>{
    box.remove();
    unlockMushi();
    if(book)book.style.pointerEvents='';guest.style.removeProperty('right');
    if(typeof resetScene==='function')resetScene();
    active=false;
    popup();
   },500);
  }
  let maxH=0;
  for(i=0;i<LINES.length;i++){draw();  maxH=Math.max(maxH,box.offsetHeight,box.scrollHeight)}
    i=0;box.style.height=(maxH+18)+'px';box.style.boxSizing='border-box';
  next.onclick=()=>{if(i>=LINES.length-1){finish();return}i++;draw()};
  draw();
 }
 const css=el('style');
 css.textContent=`
.mushi-scene-box{position:relative;margin-top:8px;padding-right:84px!important;min-height:58px;background:#fff4fb;border:2px solid #e2bfdc;border-radius:14px;padding:8px 12px;color:#584660;text-align:left;box-shadow:0 2px 8px rgba(0,0,0,.15)}
.mushi-scene-box strong{display:block;font-size:13px}
.mushi-scene-box p{margin:3px 0 4px;font-size:13px;line-height:1.3}
.mushi-scene-box small{opacity:.7;font-size:10px}
.mushi-next{position:absolute;right:8px;bottom:8px;background:#aa68af;color:#fff;border:0;border-radius:999px;padding:3px 12px;font-size:12px;font-weight:700;line-height:1.3}
.mushi-welcome-back{position:fixed;inset:0;z-index:500;display:flex;align-items:center;justify-content:center}
.mushi-welcome{position:relative;width:min(86%,320px);background:#FAD6E7;border:3px solid #D95370;border-radius:18px;color:#A53E5C;text-align:center;padding:18px 16px 14px;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.mushi-welcome canvas{width:120px;height:120px;display:block;margin:0 auto;border-radius:20px;border:2px solid #E8B8CB;background:#FFF1F6}
.mushi-welcome h2{margin:6px 0;font-size:19px}
.mushi-welcome p{margin:0 0 10px;font-size:13px;line-height:1.35}
.mushi-x{position:absolute;top:6px;right:6px;width:28px;height:28px;border-radius:50%;border:2px solid #D95370;background:#fff;color:#A53E5C;font-size:18px;line-height:1;padding:0}
.mushi-ok{background:#D95370;color:#fff;border:0;border-radius:999px;padding:7px 24px;font-weight:700}`;
 document.head.append(css);
 setInterval(()=>{try{if(eligible())play()}catch(e){}},1500);
})();
