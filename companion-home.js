/* Duckie Days Update 1 — Home Hub companions (03-Companions.md §2, §4).
   Paw button, inventory, profile, gifts, placement and tap reactions.
   Layout follows the original compan.webp / idea.webp sketches; all state lives
   in save.companions through window.DuckieCompanions. Loaded after app.js. */
(function(){
  "use strict";
  const C = window.DuckieCompanions;
  const A = window.DuckieCompanionAbilities;
  if (!C || !A || typeof save === "undefined") return;

  const ART = "assets/companions/";
  const INFO = {
    parapara: { name: "Para-Para", normal: "Para-Para.png", alt: "Para-para-bounce.png", mode: "bounce", size: [235, 228], slot: [0.30, 0.012] },
    nemunemu: { name: "Nemu-Nemu", normal: "Nemu-Nemu.png", alt: "Nemu-nemu-bounce.png", mode: "bounce", size: [247, 159], slot: [0.62, 0.03] },
    renji:    { name: "Renji",     normal: "Renji.png",     alt: "Renji-neutral.png",     mode: "alt",    size: [153, 250],     slot: [0.43, 0.035] },
    mimori:   { name: "Mimori",    normal: "Mimori.png",    alt: "Mimori-laugh.png",      mode: "alt",    size: [264, 199], slot: [0.80, 0.012] },
    mushi:    { name: "Mushi",     normal: "Mushi.png",     alt: "Mushi-pout.png",        mode: "alt",    size: [359, 295], slot: [0.34, 0.012] },
    peepers:  { name: "Peepers",   normal: "Peeper.png",    alt: "Peepers-squish.png",    mode: "bounce", size: [83, 82],   slot: [0.35, 0.012] }
  };
  const ORDER = ["parapara", "nemunemu", "renji", "mimori", "mushi", "peepers"];

  // Item ids for the exact display names in 03-Companions.md §2.2.
  const PREFS = {
    parapara: { fav: ["gummy-bear", "teddy-bear", "pink-paint", "fruit-cup"], dis: ["champagne"] },
    nemunemu: { fav: ["sleep-mask", "cat-ears", "milk"], dis: ["water", "mushroom", "pizza", "skateboard"] },
    renji:    { fav: ["lemon", "lime", "knife", "eyebrows"], dis: ["milk-tea", "milk", "fancy-milk-tea"] },
    mimori:   { fav: ["champagne", "concha", "chocolate-brioche", "croissant", "milk"], dis: ["pill", "ghost", "vampire-teeth"] },
    mushi:    { fav: ["mushroom", "heart-locket", "teddy-bear", "flower"], dis: ["burger", "pizza"] },
    peepers:  { fav: ["bread-loaf", "croissant", "sunglasses"], dis: ["lemon", "lime"] }
  };
  const POINTS = { fav: 5, neu: 2, dis: 0 };
  const COLORS = { fav: "#FAD6E7", neu: "#F1E1CF", dis: "#DCEAF9" };
  const RANK = { fav: 0, neu: 1, dis: 2 };

  const rec = id => C.get(save, id);
  // TEMP test-only: unlock every companion on the test site (path contains duck-habit-hub-test). Remove before release.
  const isTestSite = window.location.pathname.includes("duck-habit-hub-test");
  if (isTestSite && (!rec("peepers") || !rec("peepers").flags.testAllUnlocked)) {
    ORDER.forEach(id => { if (rec(id)) C.unlock(save, id); });
    if (rec("peepers")) rec("peepers").flags.testAllUnlocked = true;
    if (typeof persist === "function") persist();
  }
  if (isTestSite && rec("peepers") && !rec("peepers").flags.testAllPlaced) {
    ORDER.forEach(id => { if (rec(id)) C.setPlacement(save, id, "placed"); });
    rec("peepers").flags.testAllPlaced = true;
    if (typeof persist === "function") persist();
  }
  const owned = () => ORDER.filter(id => rec(id) && rec(id).unlocked);
  const placed = id => rec(id).placement === "placed";
  const prefOf = (cid, itemId) => PREFS[cid].fav.includes(itemId) ? "fav" : PREFS[cid].dis.includes(itemId) ? "dis" : "neu";
  const owner = id => C.ROSTER[id].owner;
  const fmt = n => Number(n).toLocaleString("en-US");
  const el = (tag, cls, text) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; };

  // ---- artwork bounds ----------------------------------------------------
  const boxCache = {};
  function fallbackBox(id) {
    const [w, h] = INFO[id].size;
    const fw = w / 1080, fh = h / 1920;
    return { x0: 0.5 - fw / 2, x1: 0.5 + fw / 2, y0: 0.95 - fh, y1: 0.95 };
  }
  function loadBox(id) {
    if (boxCache[id]) return Promise.resolve(boxCache[id]);
    return new Promise(resolve => {
      const img = new Image();
      img.onload = () => {
        let box = fallbackBox(id);
        try {
          const s = 1, cw = Math.round(img.naturalWidth / s), ch = Math.round(img.naturalHeight / s);
          const cv = document.createElement("canvas");
          cv.width = cw; cv.height = ch;
          const ctx = cv.getContext("2d");
          ctx.drawImage(img, 0, 0, cw, ch);
          const d = ctx.getImageData(0, 0, cw, ch).data;
          let x0 = cw, x1 = -1, y0 = ch, y1 = -1;
          for (let y = 0; y < ch; y++) for (let x = 0; x < cw; x++) {
            if (d[(y * cw + x) * 4 + 3] > 20) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
          }
          if (x1 >= 0) box = { x0: x0 / cw, x1: (x1 + 1) / cw, y0: y0 / ch, y1: (y1 + 1) / ch };
        } catch (e) { /* tainted canvas: keep spec-sized fallback */ }
        boxCache[id] = box;
        resolve(box);
      };
      img.onerror = () => resolve(fallbackBox(id));
      img.src = ART + INFO[id].normal;
    });
  }

  // ---- reaction animation (§2.4) -------------------------------------------
  function frames(id) {
    const i = INFO[id], n = ART + i.normal, a = ART + i.alt;
    return i.mode === "bounce"
      ? [[0, n], [250, a], [500, n], [750, a], [1000, n]]
      : [[0, n], [250, a], [1250, n]];
  }
  function animate(id, setFrame, done) {
    frames(id).forEach(([t, src], idx, arr) => setTimeout(() => { setFrame(src); if (idx === arr.length - 1 && done) done(); }, t));
  }

  // ---- stage sprites ------------------------------------------------------
  const style = document.createElement("style");
  style.textContent = `
  #companionLayer{position:absolute;inset:0;z-index:25;pointer-events:none}
  .cmp-sprite{position:absolute;inset:0;pointer-events:none}
  .cmp-sprite img{position:absolute;inset:0;width:100%;height:100%;object-fit:fill;pointer-events:none;user-select:none;-webkit-user-drag:none}
  .cmp-sprite button{position:absolute;pointer-events:auto;background:transparent;border:0;padding:0;cursor:pointer;min-width:44px;min-height:44px;transform:translate(var(--tx,0),var(--ty,0))}
  #companionPaw{position:absolute;z-index:91;left:86%;top:69%;width:9.5%;aspect-ratio:1;border-radius:50%;border:2px solid #E8B8CB;background:#FFF1F6;font-size:clamp(14px,4.5vw,22px);cursor:pointer;display:none;padding:0}
  #companionPaw.on{display:block}
  #cmpOverlay{position:absolute;inset:0;z-index:320;background:rgba(80,50,60,.35);display:none;align-items:center;justify-content:center}
  #cmpOverlay.on{display:flex}
  .cmp-card{position:relative;width:88%;max-height:86%;overflow:auto;background:#FFF1F6;border:2px solid #F0C4D6;border-radius:22px;padding:14px;color:#6B3F52;font-family:inherit;box-sizing:border-box}
  .cmp-x{position:absolute;top:8px;right:8px;width:30px;height:30px;border-radius:50%;border:0;background:#F6CFDD;color:#8A4A63;font-weight:700;cursor:pointer;line-height:1}
  .cmp-title{text-align:center;font-weight:800;font-size:20px;margin:2px 40px 12px;letter-spacing:.06em;color:#B04A73;background:#fff;border:2px solid #F0C4D6;border-radius:16px;padding:1px 8px;box-shadow:0 2px 0 #F0C4D6,0 0 0 3px #FFE3EE}
  .cmp-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px 12px}
  .cmp-tile{display:flex;flex-direction:column;align-items:center;gap:6px;background:none;border:0;padding:0;cursor:pointer;color:inherit}
  .cmp-portrait{width:100%;aspect-ratio:1;border-radius:20px;border:2px solid #E8B8CB;background:#fff;display:block}
  .cmp-name{width:88%;text-align:center;border:2px solid #E8B8CB;border-radius:14px;background:#fff;font-weight:700;font-size:13px;padding:3px 4px;box-sizing:border-box}
  .cmp-prof{display:grid;grid-template-columns:45% 1fr;gap:12px;align-items:start}
  .cmp-prof h3{margin:0 0 6px;font-size:18px;text-align:center}
  .cmp-name-h{margin:0 40px 12px;text-align:center;font-size:22px;font-weight:800;letter-spacing:.03em;color:#B04A73;background:#fff;border:2px solid #F0C4D6;border-radius:16px;padding:5px 8px;box-shadow:0 2px 0 #F0C4D6,0 0 0 3px #FFE3EE}
  .cmp-bar{height:14px;border-radius:9px;background:#fff;border:1px solid #E8B8CB;overflow:hidden}
  .cmp-bar i{display:block;height:100%;background:#EE8FB0}
  .cmp-link{display:block;width:100%;margin:8px auto 0;border:2px solid #F0C4D6;border-radius:14px;background:#FFF8EC;color:#B04A73;font-weight:700;font-size:14px;cursor:pointer;text-align:center;padding:7px 6px;box-sizing:border-box;box-shadow:0 2px 0 #F0C4D6}
  .cmp-link[disabled]{opacity:.4;cursor:default}
  .cmp-aff{white-space:nowrap;font-size:13px;font-weight:700;margin-bottom:4px;text-align:center}
  .cmp-pwrap{position:relative}
  .cmp-badge{position:absolute;left:6px;top:6px;font-size:10px;font-weight:800;padding:2px 8px;border-radius:999px;border:1.5px solid;line-height:1.3}
  .cmp-badge.on{color:#2F7A4C;background:#E4F6EA;border-color:#A9DDBB}
  .cmp-badge.off{color:#8d7c83;background:#F1EBEE;border-color:#D8CCD1}
  .cmp-abil{margin-top:14px;display:flex;flex-direction:column;gap:8px;font-size:14px;line-height:1.35}
  .cmp-ab-item{background:#fff;border:2px solid #F6D3E0;border-radius:14px;padding:10px 12px}
  .cmp-ab-item b{display:block;color:#B04A73;font-size:14px}
  .cmp-ab-item span{display:block;margin-top:3px;font-size:13px;color:#7a5565}
  .cmp-jack{margin-top:10px;background:#FFF3C4;border:1px solid #E6C461;border-radius:14px;padding:10px;font-size:13px;color:#7A5F1B}
  .cmp-jack b{display:block;margin-bottom:3px}
  .cmp-gifts{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-height:290px;overflow-y:auto}
  .cmp-gift{border:2px solid transparent;border-radius:12px;padding:4px;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:10px;font-weight:700;cursor:pointer;color:#5b3b48}
  .cmp-gift .ic{width:42px;height:42px;display:flex;align-items:center;justify-content:center}
  .cmp-gift .ic img{max-width:100%;max-height:100%}
  .cmp-gift.sel{border-color:#E86F9C}
  .cmp-gift[disabled]{opacity:.45;cursor:default}
  .cmp-btn{display:block;margin:10px auto 0;border:0;border-radius:16px;background:#F29BBA;color:#fff;font-weight:800;padding:9px 22px;cursor:pointer;font-size:14px}
  .cmp-btn.alt{background:#fff;color:#B04A73;border:2px solid #F0C4D6}
  .cmp-btn[disabled]{opacity:.45;cursor:default}
  .cmp-row{display:flex;gap:10px;justify-content:center}
  .cmp-qty{display:flex;align-items:center;justify-content:center;gap:14px;margin:10px 0}
  .cmp-qty button{width:34px;height:34px;border-radius:10px;border:2px solid #F0C4D6;background:#fff;font-size:18px;font-weight:700;cursor:pointer}
  .cmp-note{position:absolute;top:8px;left:50%;transform:translateX(-50%);z-index:330;width:80%;background:#FFE9F1;border:1px solid #F0C4D6;color:#8A4A63;border-radius:14px;padding:8px 10px;font-size:12px;text-align:center}
  .cmp-pop{text-align:center;font-size:15px;margin:8px 0}
  .cmp-pop canvas{display:block;margin:0 auto;width:42%;aspect-ratio:1;border-radius:18px;background:#fff;border:2px solid #E8B8CB}
  #cmpBubble{position:absolute;z-index:91;right:3%;max-width:30%;padding:7px 10px;border-radius:16px;background:#fff;border:2px solid #E8B8CB;color:#8A4A63;font-weight:800;font-size:13px;line-height:1.2;cursor:pointer;display:none;box-shadow:0 2px 0 #F0C4D6;font-family:inherit}
  #cmpBubble.on{display:block}
  .cmp-hunting .hotspot,.cmp-hunting .peep-hotspot,.cmp-hunting #taskShelfButton,.cmp-hunting #wingDuckSlots,.cmp-hunting #wingDuckSlots *{pointer-events:none!important}
  #cmpBubble::after{content:"";position:absolute;right:18px;bottom:-9px;width:14px;height:14px;background:#fff;border-right:2px solid #E8B8CB;border-bottom:2px solid #E8B8CB;transform:rotate(45deg)}
  `;
  document.head.appendChild(style);

  const stage = document.querySelector("#stage");
  const layer = el("div"); layer.id = "companionLayer"; stage.appendChild(layer);
  const sprites = {};

  function spriteVisible(id) {
    if (!((isTestSite || owner(id) === save.selectedCharacter) && currentRoomView === "main")) return false;
    const sc = window.DuckieCompanionScene;
    if (sc && sc.show === id) return true;
    return rec(id).unlocked && placed(id);
  }

  // The owner's canvas has ~6% transparent padding under the shoes, so the
  // floor line is measured from the live owner layer, not a fixed room fraction.
  const FEET_PAD = 0.06;
  function feetFraction() {
    const layers = document.querySelector("#peepLayers");
    if (!layers) return 0.9;
    const s = stage.getBoundingClientRect(), l = layers.getBoundingClientRect();
    if (!s.height || !l.height) return 0.9;
    return (l.bottom - l.height * FEET_PAD - s.top) / s.height;
  }
  // Companions stand on the same line as the 0/50 lock badge when it is visible.
  function lockLineFraction() {
    const lock = document.querySelector("#taskShelfLock");
    if (!lock || !lock.offsetParent) return null;
    const s = stage.getBoundingClientRect(), l = lock.getBoundingClientRect();
    if (!s.height || !l.height) return null;
    return (l.top + l.height / 2 - s.top) / s.height;
  }
  function placeSprite(id, wrap) {
    const box = wrap._box, [sx, off] = INFO[id].slot;
    const base = lockLineFraction() ?? feetFraction();
    const dx = sx - (box.x0 + box.x1) / 2, dy = base + off - box.y1;
    wrap.style.transform = `translate(${dx * 100}%,${dy * 100}%)`;
  }

  async function mountSprite(id) {
    const box = await loadBox(id);
    if (sprites[id] || !spriteVisible(id)) return;
    const wrap = el("div", "cmp-sprite");
    wrap._box = box;
    if (id === "nemunemu") wrap.style.zIndex = 1;
    if (id === "mimori") wrap.style.zIndex = 2;
    placeSprite(id, wrap);
    const img = el("img"); img.alt = ""; img.src = ART + INFO[id].normal;
    const btn = el("button"); btn.type = "button"; btn.setAttribute("aria-label", "Pet " + INFO[id].name);
    btn.style.left = box.x0 * 100 + "%"; btn.style.top = box.y0 * 100 + "%";
    btn.style.width = (box.x1 - box.x0) * 100 + "%"; btn.style.height = (box.y1 - box.y0) * 100 + "%";
    let busy = false;
    btn.addEventListener("click", ev => {
      ev.stopPropagation();
      if (busy) return;
      busy = true;
      animate(id, src => { img.src = src; }, () => { busy = false; });
      const r = C.registerTap(save, id);
      persist();
      if (r.siblingReady) window.dispatchEvent(new CustomEvent("duckie:companion-sibling-ready", { detail: { from: id, sibling: r.siblingReady } }));
    });
    wrap.append(img, btn);
    layer.appendChild(wrap);
    sprites[id] = wrap;
  }

  function syncSprites() {
    ORDER.forEach(id => {
      const want = spriteVisible(id);
      if (want && !sprites[id]) { sprites[id] = null; mountSprite(id).catch(() => {}); }
      if (!want && sprites[id]) { sprites[id].remove(); delete sprites[id]; }
      if (!want && id in sprites && !sprites[id]) delete sprites[id];
      if (want && sprites[id]) placeSprite(id, sprites[id]);
    });
  }

  // ---- paw button ---------------------------------------------------------
  const paw = el("button"); paw.id = "companionPaw"; paw.type = "button"; paw.textContent = "🐾";
  paw.setAttribute("aria-label", "Companions");
  stage.appendChild(paw);
  const overlay = el("div"); overlay.id = "cmpOverlay"; stage.appendChild(overlay);
  const bubble = el("button"); bubble.id = "cmpBubble"; bubble.type = "button"; stage.appendChild(bubble);

  // ---- sibling reunions (§3.2 / §3.4) -----------------------------------------
  const REUNION = {
    parapara: { sib: "nemunemu", intro: "Para Para called over his sister to come meet you!", bubble: "Can I come in?", welcome: "Nemu has joined your home! Would you like her to go take a nap, or stay here?" },
    renji:    { sib: "mimori",   intro: "Someone has come looking for Renji!",                 bubble: "Can I visit?",   welcome: "Mimori has joined your home! Would you like her to go take a nap, or stay here?" }
  };
  function startReunion(from) {
    const cfg = REUNION[from], force = window.DuckieReunionForce === from;
    if (!cfg || window.DuckieCompanionScene || (!force && rec(cfg.sib).unlocked)) return;
    if ((!force && !rec(from).flags.siblingReunionPending) || owner(from) !== save.selectedCharacter || currentRoomView !== "main") return;
    window.DuckieReunionForce = null;
    window.DuckieCompanionScene = { from, sib: cfg.sib, step: "intro", show: null, replay: force };
    open({ name: "reunion-intro", from });
  }
  function checkReunions() { Object.keys(REUNION).forEach(startReunion); }
  window.addEventListener("duckie:companion-sibling-ready", ev => setTimeout(() => startReunion(ev.detail.from), 0));
  bubble.addEventListener("click", ev => {
    ev.stopPropagation();
    const sc = window.DuckieCompanionScene;
    if (!sc || sc.step !== "bubble") return;
    sc.step = "welcome"; sc.show = sc.sib;
    syncSprites(); syncPaw();
    setTimeout(() => open({ name: "reunion-welcome", from: sc.from }), 700);
  });
  function finishReunion(from, nap) {
    const replay = window.DuckieCompanionScene && window.DuckieCompanionScene.replay;
    C.completeSiblingReunion(save, from, nap);
    if (replay) C.setPlacement(save, REUNION[from].sib, nap ? "inventory" : "placed");
    persist();
    window.DuckieCompanionScene = null;
    closeAll();
    syncSprites(); syncPaw();
  }
  function renderReunionIntro(from) {
    const card = el("div", "cmp-card");
    card.appendChild(el("div", "cmp-pop", REUNION[from].intro));
    const ok = el("button", "cmp-btn", "Okay!"); ok.type = "button";
    ok.addEventListener("click", () => {
      const sc = window.DuckieCompanionScene; if (!sc) return;
      sc.step = "bubble"; bubble.textContent = REUNION[from].bubble;
      closeAll();
    });
    card.appendChild(ok);
    return card;
  }
  function renderReunionWelcome(from) {
    const cfg = REUNION[from], card = el("div", "cmp-card");
    card.appendChild(el("div", "cmp-pop")).appendChild(portrait(cfg.sib, ""));
    card.appendChild(el("div", "cmp-pop", cfg.welcome));
    const row = el("div", "cmp-row");
    const nap = el("button", "cmp-btn alt", "Take a Nap"), stay = el("button", "cmp-btn", "Stay Here");
    nap.type = stay.type = "button";
    nap.addEventListener("click", () => finishReunion(from, true));
    stay.addEventListener("click", () => finishReunion(from, false));
    row.append(nap, stay);
    card.appendChild(row);
    return card;
  }

  // ---- Peepers hide-and-seek (§3.6) ---------------------------------------------
  // Spots (user-directed): 1 behind Peep's foot, 2 almost fully behind the menu book,
  // 3 on the left shelf unit (behind anything placed there). While Peepers is visible, every
  // other clickable room item is disabled (.cmp-hunting) so only Peepers can be tapped.
  const HUNT_MSG = ["You spotted Peepers! But it escaped.", "You spotted Peepers! But it escaped.", "Peepers had fun, and decided to stay!"];
  let hunt = null;
  function huntSpot(n) {
    const s = stage.getBoundingClientRect();
    if (!s.width || !s.height) return null;
    if (n === 0) {
      const l = document.querySelector("#peepLayers"), r = l && l.getBoundingClientRect();
      const cx = r && r.width ? (r.left + r.width / 2 - s.left) / s.width : 0.5;
      return { x: Math.max(0.06, cx - 0.069), y: feetFraction(), z: 19, view: "main", parent: stage };
    }
    if (n === 1) {
      const b = document.querySelector("#roomBookImage"), r = b && b.getBoundingClientRect();
      if (!r || !r.width) return null;
      return { x: (r.left + r.width / 2 - s.left) / s.width + 0.105, y: (r.bottom - s.top) / s.height - 0.01, z: 7, view: "main", parent: stage };
    }
    // Align with the first shelf perch (same math the perched ducks use) so a placed duck sits right over him.
    const dl = document.querySelector("#furnitureDuckLayer"), lr = dl && dl.getBoundingClientRect();
    if (!lr || !lr.width) return { x: 0.117, y: 0.395, z: 12, view: "main", parent: stage };
    const pp = SHELF_DUCK_PERCHES[0];
    return {
      x: (lr.left + lr.width * pp.left / 100 - s.left) / s.width + 0.032,
      y: (lr.top + lr.height * pp.top / 100 + lr.width * pp.width / 200 - s.top) / s.height,
      z: 12, view: "main", parent: stage
    };
  }
  function huntOn() {
    return (window.DuckieHuntForce || C.huntActive(save)) && save.selectedCharacter === "peep" && !window.DuckieCompanionScene && view.name === "closed";
  }
  function huntClear() {
    if (hunt) { hunt.art.remove(); hunt.hit.remove(); hunt = null; }
    stage.classList.remove("cmp-hunting");
  }
  async function syncHunt() {
    if (!huntOn()) { huntClear(); return; }
    const n = window.DuckieHuntForce ? window.DuckieHuntForce.n : C.huntProgress(save), spot = huntSpot(n);
    if (!spot || currentRoomView !== spot.view || !spot.parent) { huntClear(); return; }
    if (hunt && (hunt.n !== n || hunt.parent !== spot.parent)) huntClear();
    if (!hunt) {
      const box = await loadBox("peepers");
      if (hunt || !huntOn()) return;
      const art = el("div", "cmp-sprite"); art.style.zIndex = spot.z;
      const img = el("img"); img.alt = ""; img.src = ART + INFO.peepers.normal;
      art.appendChild(img);
      const hit = el("div", "cmp-sprite"); hit.style.zIndex = 120;
      const btn = el("button"); btn.type = "button"; btn.setAttribute("aria-label", "Something is hiding here");
      btn.style.left = box.x0 * 100 + "%"; btn.style.top = box.y0 * 100 + "%";
      btn.style.width = (box.x1 - box.x0) * 100 + "%"; btn.style.height = (box.y1 - box.y0) * 100 + "%";
      let taken = false;
      btn.addEventListener("click", ev => {
        ev.stopPropagation();
        const force = window.DuckieHuntForce;
        if (taken || (!force && !C.huntActive(save))) return;
        taken = true;
        let r;
        if (force) { force.n += 1; r = { count: force.n, final: force.n >= C.HUNT_DISCOVERIES }; if (r.final) window.DuckieHuntForce = null; }
        else { r = C.registerHuntDiscovery(save); if (!r) return; persist(); }
        huntClear();
        open({ name: "reunion-hunt", count: r.count, final: r.final });
        syncSprites(); syncPaw();
      });
      hit.appendChild(btn);
      spot.parent.appendChild(art);
      stage.appendChild(hit);
      hunt = { art, hit, box, n, parent: spot.parent };
    }
    const dx = spot.x - (hunt.box.x0 + hunt.box.x1) / 2, dy = spot.y - hunt.box.y1;
    const t = `translate(${dx * 100}%,${dy * 100}%)`;
    hunt.art.style.transform = t; hunt.hit.style.transform = t;
    stage.classList.add("cmp-hunting");
  }
  function renderHuntFound(v) {
    const card = el("div", "cmp-card");
    card.appendChild(el("div", "cmp-pop")).appendChild(portrait("peepers", ""));
    card.appendChild(el("div", "cmp-pop", HUNT_MSG[v.count - 1]));
    const ok = el("button", "cmp-btn", "Okay!"); ok.type = "button";
    ok.addEventListener("click", () => { closeAll(); syncSprites(); syncPaw(); });
    card.appendChild(ok);
    return card;
  }

  function syncPaw() {
    const interactive = typeof isHomeRoomInteractive === "function" ? isHomeRoomInteractive() : currentRoomView === "main";
    paw.classList.toggle("on", owned().length > 0 && (interactive || overlay.classList.contains("on")) && !window.DuckieCompanionScene);
    placePaw();
    bubble.classList.toggle("on", !!(window.DuckieCompanionScene && window.DuckieCompanionScene.step === "bubble"));
    bubble.style.top = (parseFloat(paw.style.top) || 0) - bubble.offsetHeight + paw.offsetHeight * 0.4 + 16 + "px";
  }

  // Sits just under the mirror art (which is anchored to the room image, not the
  // stage) and is kept clear of the bottom-right shelf/arrow controls.
  function placePaw() {
    const room = document.querySelector("#roomImage");
    const s = stage.getBoundingClientRect();
    if (!room || !s.height) return;
    const r = room.getBoundingClientRect(), pawH = paw.offsetHeight || s.width * 0.095;
    let top = r.top + r.height * 0.785 - s.top;
    const shelf = document.querySelector("#taskShelfButton");
    if (shelf && shelf.offsetParent) {
      // The lock badge sits on top of the arrow, so clear whichever is higher.
      const lock = shelf.querySelector("#taskShelfLock"), b = shelf.getBoundingClientRect();
      const topEdge = lock && lock.offsetParent ? Math.min(b.top, lock.getBoundingClientRect().top) : b.top;
      const pawW = paw.offsetWidth || pawH;
      // Centre above the right arrow, leaving a gap so the two are not hit by accident.
      top = Math.min(top, topEdge - s.top - pawH - 4 + 3);
      paw.style.left = Math.round(b.left + b.width / 2 - s.left - pawW / 2) + "px";
    } else {
      paw.style.left = "";
    }
    paw.style.top = Math.round(top) + "px";
  }

  // ---- portraits ----------------------------------------------------------
  const PORT = { parapara: { s: 0.94, dy: 0.07 }, renji: { dy: 0.06 }, mushi: { dy: 0.06 }, nemunemu: { bottom: 0.05 }, mimori: { dy: 0.04 }, peepers: { s: 0.6, bottom: 0.05 } };
  async function drawPortrait(canvas, id, src) {
    const box = await loadBox(id);
    const img = new Image();
    img.onload = () => {
      const W = img.naturalWidth, H = img.naturalHeight;
      const sw = (box.x1 - box.x0) * W, sh = (box.y1 - box.y0) * H;
      const size = 240; canvas.width = size; canvas.height = size;
      const adj = PORT[id] || {};
      const k = Math.min((size * 0.84) / sw, (size * 0.84) / sh) * (adj.s || 1);
      const ctx = canvas.getContext("2d");
      ctx.clearRect(0, 0, size, size);
      let dy = (size - sh * k) / 2 + (adj.dy || 0) * size;
      if (adj.bottom != null) dy = size - sh * k - adj.bottom * size;
      ctx.drawImage(img, box.x0 * W, box.y0 * H, sw, sh, (size - sw * k) / 2, dy, sw * k, sh * k);
    };
    img.src = src || ART + INFO[id].normal;
  }
  const portrait = (id, cls) => { const c = el("canvas", cls || "cmp-portrait"); drawPortrait(c, id); return c; };

  // ---- views ----------------------------------------------------------------
  let view = { name: "closed" };
  const open = v => { view = v; render(); };
  const closeAll = () => { view = { name: "closed" }; render(); };
  const xBtn = fn => { const b = el("button", "cmp-x", "×"); b.type = "button"; b.setAttribute("aria-label", "Close"); b.addEventListener("click", fn); return b; };

  function abilityLines(id, aff) {
    const T = A.TABLES, p = t => A.pick(T[t], aff);
    switch (id) {
      case "parapara": return [`Speed Boost +${p("speedBoostDodgePoints")}% Dodge — Increases Momoko's dodge chance.`, `Swift Momentum +${p("swiftMomentumPct")}% DMG — After dodging, strengthens her next successful damaging move.`];
      case "nemunemu": return [`Defense Boost +${p("nemuDefPct")}%`, `Sleep Application ${p("nemuSleepChance")}% chance · 1–4 moves`];
      case "renji": return [`Attack Boost +${p("renjiAtkPct")}% ATK — Increases Momoko's Attack stat.`, `Protective Counterattack ${p("renjiCounterChance")}% Chance — At 30% HP or below. 200% ATK base damage.`];
      case "mimori": return [`Regeneration ${p("mimoriRegenPct")}% — Every completed combat round`, `Emergency Healing ${p("mimoriEmergencyPct")}%`];
      case "mushi": return [`EXP Boost +${p("mushiExpPct")}%`, `EXP Sharing 50% chance · 50% EXP (100% at max level)`];
      case "peepers": { const m = A.mimicStrength(aff); return [`Lucky Boost +${A.peepersStrength(aff)}%`, "Randomly selects 1 of 13 abilities.", `Lucky & Healthy Mimic +${m.half}%`]; }
    }
    return [];
  }

  function renderMenu() {
    const card = el("div", "cmp-card");
    card.append(xBtn(closeAll), el("div", "cmp-title", "COMPANIONS"));
    const grid = el("div", "cmp-grid");
    owned().forEach(id => {
      const t = el("button", "cmp-tile"); t.type = "button";
      t.append(portrait(id), el("span", "cmp-name", INFO[id].name));
      t.addEventListener("click", () => open({ name: "profile", id }));
      grid.appendChild(t);
    });
    card.appendChild(grid);
    return card;
  }

  function renderProfile(id) {
    const r = rec(id), isPlaced = placed(id), canPlace = owner(id) === save.selectedCharacter;
    const card = el("div", "cmp-card");
    card.appendChild(xBtn(() => open({ name: "menu" })));
    card.appendChild(el("div", "cmp-name-h", INFO[id].name));
    const top = el("div", "cmp-prof");
    const left = el("div", "cmp-pwrap");
    const pc = portrait(id); left.appendChild(pc);
    left.appendChild(el("span", "cmp-badge " + (isPlaced ? "on" : "off"), isPlaced ? "● Active" : "● Inactive"));
    const home = el("button", "cmp-link", isPlaced ? "Take a Nap" : "Come Home?"); home.type = "button";
    home.disabled = !isPlaced && !canPlace;
    if (home.disabled) home.title = "Only this companion's owner can invite them home.";
    home.addEventListener("click", () => open({ name: isPlaced ? "remove" : "place", id }));
    const right = el("div");
    right.append(el("div", "cmp-aff", `Affection: ${fmt(r.affection)}/${fmt(C.MAX_AFFECTION)}`));
    const bar = el("div", "cmp-bar"); const fill = el("i"); fill.style.width = (r.affection / C.MAX_AFFECTION * 100) + "%"; bar.appendChild(fill);
    right.appendChild(bar);
    const give = el("button", "cmp-link", "Give Gift"); give.type = "button";
    give.addEventListener("click", () => open({ name: "gift", id, sel: null }));
    right.append(give, home);
    top.append(left, right);
    card.appendChild(top);
    const ab = el("div", "cmp-abil");
    abilityLines(id, r.affection).forEach(t => {
      const [head, ...rest] = t.split(" — ");
      const item = el("div", "cmp-ab-item");
      item.appendChild(el("b", "", head));
      if (rest.length) item.appendChild(el("span", "", rest.join(" — ")));
      ab.appendChild(item);
    });
    card.appendChild(ab);
    if (id === "peepers") {
      const j = el("div", "cmp-jack"), tbl = A.TABLES, aff = r.affection;
      j.append(el("b", "", "SUPER Lucky Jackpot!"),
        el("div", "", "1% chance on eligible victories with EXP or Coin Boost."),
        el("div", "", `Up to +${A.pick(tbl.jackpotLevels, aff)} levels · ${fmt(A.pick(tbl.jackpotCoins, aff))} Coins`));
      card.appendChild(j);
    }
    profileCanvas = pc;
    return card;
  }
  let profileCanvas = null;

  function confirmCard(id, text, yesLabel, noLabel, onYes, backName) {
    const card = el("div", "cmp-card");
    card.appendChild(xBtn(() => open({ name: backName, id })));
    card.appendChild(el("div", "cmp-pop")).appendChild(portrait(id, ""));
    card.appendChild(el("div", "cmp-pop", text));
    const row = el("div", "cmp-row");
    const yes = el("button", "cmp-btn", yesLabel); yes.type = "button"; yes.addEventListener("click", onYes);
    const no = el("button", "cmp-btn alt", noLabel); no.type = "button"; no.addEventListener("click", () => open({ name: backName, id }));
    row.append(yes, no);
    card.appendChild(row);
    return card;
  }

  function giftPool(id) {
    const ids = new Set();
    Object.keys(ITEMS).forEach(k => { if (ITEMS[k].giftable) ids.add(k); });
    PREFS[id].fav.concat(PREFS[id].dis).forEach(k => { if (ITEMS[k]) ids.add(k); });
    return Array.from(ids).map(k => ({ id: k, pref: prefOf(id, k), name: ITEMS[k].name, qty: inventoryQuantity(k) }))
      .sort((a, b) => RANK[a.pref] - RANK[b.pref] || a.name.localeCompare(b.name));
  }

  function renderGift(id, sel) {
    const card = el("div", "cmp-card");
    card.appendChild(xBtn(() => open({ name: "profile", id })));
    card.appendChild(el("div", "cmp-title", "Select a Gift"));
    const grid = el("div", "cmp-gifts");
    const label = el("div", "cmp-pop", "Choose a Gift");
    const give = el("button", "cmp-btn", "Give Gift"); give.type = "button"; give.disabled = !sel;
    giftPool(id).forEach(g => {
      const b = el("button", "cmp-gift" + (g.id === sel ? " sel" : "")); b.type = "button";
      b.style.background = COLORS[g.pref]; b.disabled = g.qty < 1;
      const ic = el("span", "ic"); renderItemArtwork(ic, ITEMS[g.id]);
      b.append(ic, el("span", "", g.name), el("span", "", "×" + g.qty));
      b.addEventListener("click", () => open({ name: "gift", id, sel: g.id === sel ? null : g.id }));
      grid.appendChild(b);
    });
    if (sel) label.textContent = "Selected: " + ITEMS[sel].name;
    give.addEventListener("click", () => open({ name: "qty", id, item: sel, qty: 1 }));
    card.append(grid, label, give);
    return card;
  }

  function renderQty(v) {
    const { id, item } = v, item0 = ITEMS[item];
    const max = Math.max(1, Math.min(10, inventoryQuantity(item)));
    const card = el("div", "cmp-card");
    card.appendChild(xBtn(() => open({ name: "gift", id, sel: item })));
    if (rec(id).affection >= C.MAX_AFFECTION) {
      const n = el("div", "cmp-note", `${INFO[id].name}’s affection is already full, but you can still spoil them with gifts!`);
      card.appendChild(n);
      card.style.paddingTop = "52px";
    }
    const q = Math.min(v.qty, max);
    const p = el("div", "cmp-pop");
    p.append("Give ", Object.assign(el("b"), { textContent: `${item0.name} ×${q}` }), ` to ${INFO[id].name}?`);
    const row = el("div", "cmp-qty");
    const minus = el("button", "", "−"), plus = el("button", "", "+");
    minus.type = plus.type = "button"; minus.disabled = q <= 1; plus.disabled = q >= max;
    minus.addEventListener("click", () => open({ name: "qty", id, item, qty: q - 1 }));
    plus.addEventListener("click", () => open({ name: "qty", id, item, qty: q + 1 }));
    row.append(minus, el("b", "", String(q)), plus);
    const yes = el("button", "cmp-btn", "Yes!"); yes.type = "button";
    yes.addEventListener("click", () => commitGift(id, item, q));
    card.append(p, row, yes);
    return card;
  }

  function commitGift(id, itemId, qty) {
    const n = Math.max(1, Math.min(10, inventoryQuantity(itemId), qty));
    if (inventoryQuantity(itemId) < 1 || !removeInventoryItem(itemId, n)) { open({ name: "gift", id, sel: null }); return; }
    const r = rec(id);
    r.affection = Math.min(C.MAX_AFFECTION, r.affection + POINTS[prefOf(id, itemId)] * n);
    persist();
    open({ name: "profile", id });
    if (profileCanvas) animate(id, src => drawPortrait(profileCanvas, id, src));
  }

  function doPlacement(id, to) {
    // TEMP test-only: owner gate skipped on the test site so any companion can be activated.
    if (!window.location.pathname.includes("duck-habit-hub-test") && owner(id) !== save.selectedCharacter && to === "placed") { open({ name: "profile", id }); return; }
    C.setPlacement(save, id, to);
    persist();
    syncSprites();
    open({ name: "profile", id });
  }

  function render() {
    overlay.innerHTML = "";
    overlay.classList.toggle("on", view.name !== "closed");
    if (view.name === "closed") { syncPaw(); return; }
    let card;
    if (view.name === "menu") card = renderMenu();
    else if (view.name === "profile") card = renderProfile(view.id);
    else if (view.name === "gift") card = renderGift(view.id, view.sel);
    else if (view.name === "qty") card = renderQty(view);
    else if (view.name === "place") card = confirmCard(view.id, `Would you like ${INFO[view.id].name} to join your Home Hub?`, "Yes!", "Cancel", () => doPlacement(view.id, "placed"), "profile");
    else if (view.name === "remove") card = confirmCard(view.id, `Would you like ${INFO[view.id].name} to go take a nap?`, "Take a Nap", "Stay Here", () => doPlacement(view.id, "inventory"), "profile");
    else if (view.name === "reunion-intro") card = renderReunionIntro(view.from);
    else if (view.name === "reunion-welcome") card = renderReunionWelcome(view.from);
    else if (view.name === "reunion-hunt") card = renderHuntFound(view);
    overlay.appendChild(card);
  }

  paw.addEventListener("click", ev => { ev.stopPropagation(); if (owned().length) open({ name: "menu" }); });
  overlay.addEventListener("click", ev => { if (ev.target === overlay && !view.name.startsWith("reunion")) closeAll(); });

  setInterval(() => { checkReunions(); syncSprites(); syncHunt().catch(() => {}); syncPaw(); if (view.name !== "closed" && !view.name.startsWith("reunion") && !owned().length) closeAll(); }, 400);
  syncSprites(); syncPaw();

  window.DuckieCompanionHome = { open: () => open({ name: "menu" }), sync: () => { syncSprites(); syncHunt().catch(() => {}); syncPaw(); }, PREFS };
})();
