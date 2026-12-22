/* TEMPORARY test panel for companions. Only appears when the page URL has ?cmptest=1.
   Remove this file and its script tag in index.html before release. */
(function () {
  "use strict";
  // The app's update check rewrites the URL query, so remember the flag.
  // Use ?cmptest=0 to turn the panel off again.
  try {
    if (/[?&]cmptest=1\b/.test(location.search)) localStorage.setItem("cmptest", "1");
    if (/[?&]cmptest=0\b/.test(location.search)) localStorage.removeItem("cmptest");
    if (localStorage.getItem("cmptest") !== "1") return;
  } catch (e) { return; }
  const C = window.DuckieCompanions;
  if (!C || typeof save === "undefined") return;

  const CHARS = ["peep", "momoko", "shiyu"];
  const NAMES = { parapara: "Para-Para", nemunemu: "Nemu-Nemu", renji: "Renji", mimori: "Mimori", mushi: "Mushi", peepers: "Peepers" };

  const style = document.createElement("style");
  style.textContent = `
#cmpTestBtn{position:fixed;left:8px;top:8px;z-index:9999;width:38px;height:38px;border-radius:50%;border:2px solid #D95370;background:#fff;font-size:18px;padding:0}
#cmpTest{position:fixed;left:8px;top:52px;z-index:9999;width:min(300px,92vw);max-height:80vh;overflow:auto;background:#fff;border:2px solid #D95370;border-radius:14px;padding:10px;font:13px system-ui;color:#4a2a35;display:none}
#cmpTest.on{display:block}
#cmpTest h4{margin:8px 0 4px;font-size:13px}
#cmpTest .row{display:flex;gap:4px;flex-wrap:wrap;align-items:center;margin-bottom:4px}
#cmpTest button{border:1px solid #E8B8CB;background:#FFF1F6;border-radius:8px;padding:4px 8px;font-size:12px}
#cmpTest .name{flex:1 1 90px}`;
  document.head.appendChild(style);

  const btn = document.createElement("button"); btn.id = "cmpTestBtn"; btn.textContent = "🧪";
  const panel = document.createElement("div"); panel.id = "cmpTest";
  document.body.append(btn, panel);
  btn.addEventListener("click", () => { panel.classList.toggle("on"); render(); });

  function act(fn) { fn(); persist(); render(); }
  function add(parent, label, fn) {
    const b = document.createElement("button"); b.textContent = label;
    b.addEventListener("click", () => act(fn)); parent.appendChild(b); return b;
  }

  function render() {
    if (!panel.classList.contains("on")) return;
    panel.innerHTML = "";
    const h = document.createElement("h4"); h.textContent = "Switch OC (now: " + save.selectedCharacter + ")";
    panel.appendChild(h);
    const cr = document.createElement("div"); cr.className = "row"; panel.appendChild(cr);
    CHARS.forEach(id => add(cr, id, () => {
      if (!save.unlockedCharacters.includes(id)) save.unlockedCharacters.push(id);
      switchToProfileCharacter(id);
    }));
    const h2 = document.createElement("h4"); h2.textContent = "Companions"; panel.appendChild(h2);
    C.ensure(save);
    Object.keys(NAMES).forEach(id => {
      const r = C.get(save, id) || {};
      const row = document.createElement("div"); row.className = "row"; panel.appendChild(row);
      const n = document.createElement("span"); n.className = "name";
      n.textContent = NAMES[id] + " (" + (r.unlocked ? r.placement : "locked") + ")"; row.appendChild(n);
      add(row, "Unlock+Place", () => { C.unlock(save, id); C.setPlacement(save, id, "placed"); });
      add(row, "Inventory", () => { C.unlock(save, id); C.setPlacement(save, id, "inventory"); });
    });
    const h3 = document.createElement("h4"); h3.textContent = "Tools"; panel.appendChild(h3);
    const tr = document.createElement("div"); tr.className = "row"; panel.appendChild(tr);
    add(tr, "Affection 49/50 taps (Para)", () => { C.unlock(save, "parapara"); C.get(save, "parapara").lifetimeTaps = 49; });
    add(tr, "Replay Mushi scene (then open Shiyu's or Yukine's Buddy Room)", () => { localStorage.setItem("duckieMushiScene_force", "1"); });
    const replay = (parent, sib) => () => {
      C.unlock(save, parent); C.setPlacement(save, parent, "placed");
      window.DuckieReunionForce = parent;
      setTimeout(() => window.dispatchEvent(new CustomEvent("duckie:companion-sibling-ready", { detail: { from: parent } })), 50);
    };
    add(tr, "Replay Nemu-Nemu reunion (Momoko's Home Hub)", replay("parapara", "nemunemu"));
    add(tr, "Replay Mimori reunion (Momoko's Home Hub)", replay("renji", "mimori"));
    add(tr, "Replay Peepers hunt (Peep's Home Hub, test only)", () => { window.DuckieHuntForce = { n: 0 }; });
    add(tr, "Toggle test duck on top shelf ledge (display only, not saved)", () => {
      const old = document.getElementById("cmpTestShelfDuck");
      if (old) { old.remove(); return; }
      const p = SHELF_DUCK_PERCHES[0];
      const img = document.createElement("img");
      img.id = "cmpTestShelfDuck";
      img.src = DUCKS["lain-duck"].file;
      img.className = "furniture-perched-duck shelf-perched-duck";
      img.style.cssText = "left:" + p.left + "%;top:" + p.top + "%;width:" + p.width + "%";
      document.getElementById("furnitureDuckLayer").append(img);
    });
    add(tr, "Reset companions", () => { delete save.companions; C.ensure(save); });
  }
})();
