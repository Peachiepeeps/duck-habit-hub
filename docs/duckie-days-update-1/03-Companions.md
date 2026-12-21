# Companion profiles, interactions and scripts

Apply the playtest corrections in the opening guide. Final placement rules appear after the scripts.

## 1. Canonical companion roster and supersession

| Companion | Owner | Primary ability | Secondary ability |
|---|---|---|---|
| Para-Para | Momoko | Speed Boost: Dodge +5/6/7/8/10 percentage points | Swift Momentum: +25/30/35/40/50% direct damage |
| Nemu-Nemu | Momoko | Defense Boost: +5/6/7/8/10% DEF | Sleep: 10/12/14/16/20% chance, 1–4 moves |
| Renji | Momoko | Attack Boost: +5/6/7/8/10% ATK | Protective Counterattack: 15/18/21/24/30% chance |
| Mimori | Momoko | Regeneration: 5/6/7/8/10% max HP | Emergency Regeneration: 5/6/7/8/10% max HP |
| Mushi | Shiyu | EXP Boost: +10/12/14/16/20% | EXP Sharing: fixed 50% chance |
| Peepers | Peep | Lucky Boost: one of 13 rotating boosts | SUPER Lucky Jackpot: fixed 1% eligible victory chance |

The five values in each row correspond to affection 0–249, 250–499, 500–749, 750–999, and exactly 1,000 respectively. Highest earned tier only; never sum tiers. No additional milestone presents, currencies, or other rewards; ability upgrades only.

**Explicitly superseded:** Para-Para's original ATK Boost and all Confusion mechanics, icons, messages, profile descriptions, and Minako's outdated attack dialogue; Renji's original Speed Boost and its dodge-specific attribution/message. Transfer the previously approved dodge mechanics and animation to Para-Para. Renji retains his Protective Counterattack and its own animation/message independently; his ATK Boost is included once in the calculated Attack used for the counterattack and all normally applicable attacks. No Confusion functionality should be introduced for Para-Para, and no separate Speed Boost remains for Renji. Existing unrelated game Confusion/dodge systems must not be deleted. References in older counterattack requirements to Para-Para's ATK or Confusion are superseded, not additional triggers. Para's Swift Momentum never boosts/consumes on Renji's counterattack. All unrelated approvals remain in force.

## 2. Shared ownership, inventory, Home Hub and affection

- Hidden until unlocked; no locked silhouettes or visible locked companion entries. Permanent per-companion unlocks. Only the designated owner may place their companion. All four Momoko companions can be placed together; Shiyu and Peep have their own. Inventory companions retain all earned affection, lifetime taps, unlock state, gift preferences and daily allowance state, but provide no combat ability or eligible Jackpot while inactive. No cross-owner stat benefits.
- Independently persist placement for each companion. Switching OCs, navigating modules, refreshing or reopening restores placement; manually removing is the only ordinary way to unplace. Newly unlocked companions are not placed automatically except explicitly chosen Stay Here sibling reunion options. No duplicate sprites on load, re-entry, OC switching or scene cleanup. Reuse original Home Hub composition, furniture and room customization; original sprites near the owner’s feet, without covering UI or other companions. **VERIFY** exact approved offsets, sizes, layering and collision-safe arrangement against original sketches/assets and latest source; never substitute mockup coordinates.
- Maximum affection 1,000 per companion. An eligible interaction tap earns +1 up to a daily maximum of 25 affection-earning taps per companion, independent of all others. Daily tap-affection allowance resets at 12:00 AM in player's local time. Lifetime eligible taps are independently saved and never reset, including eligible taps after daily allowance is used. Lifetime tap thresholds are not affection thresholds. Tapping/gifting does not create abilities while inactive. No milestone rewards other than ability upgrades. At maximum affection, taps still react and lifetime counters continue, but affection cannot exceed the cap. **VERIFY** original eligible-tap cooldown/debounce behavior; maintain independently recorded lifetime taps.
- Unlimited daily gifts including at affection 1,000. Consume inventory even at cap. Favorite +5, Neutral +2, Dislike +0 per copy; cap 1,000 independently per companion. Give 1–10 identical copies per confirmed action, limited by owned quantity. No free item, no negative affection, no double consumption; cancel has no effect. Gifts never count as lifetime taps. Re-evaluate affection tiers immediately; preserve pending ability states per companion-specific rules.
- Placement activation, affection, daily counters, lifetime taps, unlock triggers, active abilities and pending unlock scenes must survive ordinary persistence/reload. Store by stable companion/owner IDs, not display names or transient UI state. Preserve existing save schema and migration compatibility. A daily reset cannot reset lifetime taps or other fields. This data shape is a requirement, not a newly approved storage implementation.

### 2.1 Menu and Profile (original sketch is authoritative)

Home Hub paw-print **Companions** button under the mirror opens inventory. Two-column grid of rounded-square original portraits with separate rounded nameplates; tapping portrait opens its profile. Locked companions hidden. During the two sibling reunions, temporarily replace that paw button with exact mirror speech bubble, then restore it. Use original compact profile: portrait on left, name and numeric affection /1,000 and proportional pastel bar on right; text-only “Come Home?” beneath portrait, “Give Gift” beneath affection. Come Home? confirmation Yes/No, correct-OC placement only; companion appears by owner's feet. Preserve previously approved removal/Nap behavior, no timer; use original controls rather than redesigning from later illustrative full-screen mockups. Ability section under affection bar with one shared Active/Inactive indicator, earned values visible even inactive, no future milestone values. See individual sections for conditions and precise content. Do not show temporary Mimori/Swift Momentum readiness in Profile. **VERIFY** original sketch, close controls, exact normal removal button/confirmation wording (later mockups show Take a Nap) and actual placements; no invented geometry or new UI.

### 2.2 Gift preferences (exact item display names; verify inventory IDs)

| Companion | Favorites (+5 each) | Dislikes (+0 each) |
|---|---|---|
| Para-Para | Gummy Bear; Teddy Bear; Pink Paint; Fruit Cup | Champagne |
| Nemu-Nemu | Sleep Mask; Cat Ears; Milk | Water; Mushroom; Pizza; Skateboard |
| Renji | Lemon; Lime; Knife; Eyebrows | Milk Tea; Milk; Fancy Milk Tea |
| Mimori | Champagne; Concha; Chocolate Brioche; Croissant; Milk | Pill; Ghost; Vampire Teeth |
| Mushi | Mushroom; Heart Locket; Teddy Bear; Flower | Burger; Pizza |
| Peepers | Bread Loaf; Croissant; Sunglasses | Lemon; Lime |

Everything else eligible in the established gift inventory is Neutral (+2). Preserve existing item art and names; do not silently introduce items or substitute lookalikes. Gift preferences are independent of OC/Task Buddy preferences.

### 2.3 Gift Selection, confirmation and acknowledgement

- Small centered Gift Selection popup, “Select a Gift”; three columns of small square cards using original inventory icons; nine-card visible viewport, vertical scrolling of cards only. Favorite first A–Z, then Neutral A–Z, then Dislike A–Z. Favorite #FAD6E7; Neutral #F1E1CF; Dislike #DCEAF9. Owned cards selectable in entirety, pink outline selected; tap again deselect. Out-of-stock ×0 cards remain visible, disabled. Reopening clears selection and resets scroll. Stationary “Choose a Gift” / “Selected: [Item Name]” label and separate Give Gift button; no automatic gifting when card selected.
- Narrow confirmation with circular X top right; bold gift name and quantity in confirmation sentence. Rounded-square minus/plus, starts at one, min one and max min(10, owned quantity). Centered Yes! confirmation. Do not consume anything before confirmed; validate quantity at commit. If already at 1,000 affection show soft rounded pastel box at top, no icon, exact “[Companion name]’s affection is already full, but you can still spoil them with gifts!” Nonblocking, still able to give gift. Return to same companion profile after completion; original companion acknowledgement artwork for all preferences including dislikes, even at maximum affection. **VERIFY** exact approved confirmation sentence and acknowledgement wording, full reference UI (including stationary controls), dismissal rules and artwork from original gift selection references; do not improvise if missing.

### 2.4 Original interaction artwork and timing

| Companion | Normal asset (archive-verified basename) | Alternate asset (archive-verified basename) | Approved sequence |
|---|---|---|---|
| Para-Para | `Para-Para.png` | `Para-para-bounce.png` | Normal → Bounce → Normal → Bounce → Idle |
| Nemu-Nemu | `Nemu-Nemu.png` | `Nemu-nemu-bounce.png` | Same bounce |
| Renji | `Renji.png` | `Renji-neutral.png` | Normal → Alternate → Idle |
| Mimori | `Mimori.png` | `Mimori-laugh.png` | Same alternate |
| Mushi | `Mushi.png` | `Mushi-pout.png` | Same alternate |
| Peepers | `Peeper.png` | `Peepers-squish.png` | Normal → Squish → Normal → Squish → Idle |

Bounce/squish: four initial frames at 250ms each, return to idle at 1,000ms. Alternate reaction: Normal 250ms, alternate 1,000ms, return idle at 1,250ms. Use original image swaps, no synthetic deforming or generated replacement artwork. Preserve original aspect ratio, transparency and floor alignment. Check asset capitalization (normal Peepers image is singular `Peeper.png`, alternate plural `Peepers-squish.png`); do not use the archive's `__MACOSX` metadata files. Exact deployed paths still need verification. Original portraits also used in battle cards, inventory, profiles, unlock/acknowledgement popups, reward notifications and Jackpot where applicable.

## 3. Unlocks and scene scripts

### 3.1 Para-Para — Minako introduction (Momoko)

One-time permanent unlock; first encounter with Minako is not eligible. After at least one previous Minako encounter as Momoko, independent 5% roll per subsequent eligible Minako encounter, not per run. Any eligible area except boss battle locations; never interrupt/replace a mandatory boss. Preserve existing family encounter layout, sprite heights, positions, facing and feet alignment, player-controlled Next/Finish. Assigned expression only during line, other character idle; return to original idle after line.

| # | Speaker / expression | Exact dialogue |
|---|---|---|
| 1 | Momoko / idle | Hello, mom. |
| 2 | Minako / idle | Oh, Momo! There you are! Your papa is worried about you wandering around. |
| 3 | Momoko / idle | I'm fine, really. |
| 4 | Minako / happy | I know, dearie. But I got you something to help. He's a little demon, and is super cute! |
| 5 | Momoko / idle | A demon? |
| 6 | Minako / idle | Some demons are more like a familiar! This one has been bored and lonely. |
| 7 | Minako / idle | Would you mind taking care of him? |
| 8 | Momoko / idle | Oh. Yeah, sure. |
| 9 | Minako / happy | Great! Demon familiars can help a lot! This little guy helps you move faster and dodge attacks when he's with you. |
| 10 | Minako / happy | Surely, your father will feel more better now! |
| 11 | Momoko / happy | I hope so too. Thanks, Mom! |
| 12 | Minako / happy | You're very welcome. Now common, I'll introduce you! |

Preserve wording verbatim, including grammar. “End!” is not spoken. Assets: `Momoko-sprite-idle-1.png`, `Momoko-sprite-happy.png`, `Minako-idle-1.png`, `Minako-happy.png`. After Finish, both idle for 500ms, then centered **Welcome Home, Para-Para!** popup with large original sprite and exact body “Para-Para can now join Momoko in her Home Hub! Choose him from your inventory to welcome him home!” Universal companion popup style (consistent Mushi); circular top-right X or centered Okay! only, no auto/outside dismissal. Permanent inventory unlock without auto placement; clear temporary sprites, resume same run normally. No duplication.

### 3.2 Nemu-Nemu — sibling reunion

Trigger once upon 50 eligible lifetime taps on equipped Para-Para; unlock Nemu permanently, independent of affection/daily tap quota. Exact popup “Para Para called over his sister to come meet you!” Temporarily replace Companions paw button under mirror with speech bubble “Can I come in?”; follow approved reunion sequence, Nemu appears near Momoko's feet. Exact welcome popup “Nemu has joined your home! Would you like her to go take a nap, or stay here?” Buttons **Take a Nap** / **Stay Here**. Nap stores in Companion Inventory with no timer; Stay Here places her with Momoko. Para stays where he was. Restore paw button; save event progress and prevent repeated trigger/duplicate sprites. **VERIFY** exact scene trigger timing, intermediate placements and close behavior against earlier approved references; preserve these, not an invented new popup.

### 3.3 Renji — Osamu introduction (Momoko)

Independent of Para-Para unlock; at least one previous Osamu encounter as Momoko, then independent 5% per subsequent eligible Osamu encounter in any existing eligible area, never interrupt/replace boss battles. Permanent one-time introduction. Exact script and expressions:

| # | Speaker / expression | Exact dialogue |
|---|---|---|
| 1 | Momoko / Happy | Papa! |
| 2 | Osamu / Happy | Hi dear, Have you been taking care of yourself? |
| 3 | Momoko / Idle | Of course. You don't have to worry so much. |
| 4 | Osamu / Idle | You're my daughter. I'll always worry about you. |
| 5 | Osamu / Idle | Actually, there's someone I'd like you to take with you. |
| 6 | Momoko / Idle | Someone? |
| 7 | Osamu / Happy | His name is Renji. He's quite strong for such a little guy. |
| 8 | Osamu / Idle | He'll help strengthen your attacks and protect you when you're in danger. |
| 9 | Momoko / Idle | Oh? I don't mind, if you think that's best. |
| 10 | Osamu / Happy | I do. Take good care of him, and he'll take good care of you. |
| 11 | Momoko / Happy | I will. Thanks, Papa! |
| 12 | Osamu / Happy | Anything for you, sweetheart. I love you. |

Use existing family encounter layout, heights, positions, facing, floor alignment, original sprite assets. Speaker expression only for own line, other character original idle, return to idle after each line. Asset archive verifies `Osamu-idle-1.png`, `Osamu-happy.png`; confirm live scene paths. Existing Next/Finish controls. Finish → both idle 500ms → centered universal pastel pink #FAD6E7/#D95370/#A53E5C popup **Welcome Home, Renji!**, large original sprite, exact body “Renji can now join Momoko in her Home Hub! Choose him from your inventory to welcome him home!” Circular X top-right, centered Okay!, only these dismiss; no auto/outside dismissal. Unlock in inventory, no auto placement. Clean temporary sprites, resume same run normally, prevent duplicates. Yellow/gold banner palette is not the welcome popup palette.

### 3.4 Mimori — sibling reunion

Once upon 50 eligible lifetime taps on equipped Renji; permanent unlock, not based on affection or daily quota. Exact “Someone has come looking for Renji!” Mirror speech bubble “Can I visit?” Exact “Mimori has joined your home! Would you like her to go take a nap, or stay here?” Buttons Take a Nap / Stay Here. Same approved sibling reunion and inventory/no-timer rules as Nemu; Renji stays placed. Restore Companions paw button, save and prevent repeat/duplicates. **VERIFY** original placement and UI reference.

### 3.5 Mushi — Shiyu and Yukine scene

Prerequisite: Shiyu–Yukine maximum Task Buddy affection and living together. One-time permanent unlock. Use existing family/reunion-style scene in the actual shared Task Buddy Room, owner usual side, guest opposite facing owner, original relative heights/floor alignment. Customized room remains unchanged, no blur/dim. Player-controlled existing Duck Quest-style Next/Finish. Assigned expression for line only, other idle; return to idle after each line. Exact script:

| # | Speaker / expression | Exact dialogue |
|---|---|---|
| 1 | Shiyu / Anger | Yukine, who was that girl sleeping in the other room? |
| 2 | Yukine / hurt | Ah! Shiyu, I can explain! |
| 3 | Shiyu / Anger | You had drinks last night, did you make a new AI to replace me!? |
| 4 | Yukine / hurt | Wait, no! Shiyu, let me tell you! |
| 5 | Shiyu / idle-1 | Go ahead.... |
| 6 | Yukine / thinking, idle-1 | I...don't wanna tell her I was drunk and accidentally made a new AI based on her data... |
| 7 | Yukine / idle-1 | She's uh... Made by me. |
| 8 | Shiyu / Anger | Made by you? Why? You have me. |
| 9 | Yukine / hurt | T-that's the thing. She's...kind of a child of ours? I made her code, but I used yours as a base. |
| 10 | Shiyu / idle-1 | She's...our child? We have a child together? |
| 11 | Yukine / idle-1 | Yes? |
| 12 | Shiyu / idle-1 | ..... |
| 13 | Shiyu / fawn | That's so cute!!! Oh my goodness, I can't wait until she wakes up! I wanna meet her! |
| 14 | Yukine / idle-1 | L-Let her rest! Her name is Mushi, let's take good care of her. |
| 15 | Shiyu / Love | Of course! I love you! |
| 16 | Yukine / happy | Love you too... |

Exact assets verified by basename in base source archive: `Shiyu-Anger.png`, `Shiyu-idle-1.png`, `Shiyu-fawn.png`, `Shiyu-Love.png`; `Yukine-hurt.png`, `Yukine-idle-1.png`, `Yukine-happy.png`. Use proper in-game variants. Finish → 500ms idle pause → centered **Welcome Home, Mushi!** original large sprite, body “Mushi can now join Shiyu in her Home Hub! Choose her from your inventory to welcome her home!” Circular X / centered Okay! only, no auto/outside dismissal. Permanent inventory unlock, no automatic placement. Restore pre-scene room occupants/customization; no stuck or duplicate sprites. **VERIFY** exact safe prerequisite check trigger (room entry/event handling), and thinking-line rendering using existing conventions.

### 3.6 Peepers — encounter and hide-and-seek (Peep)

One independent 5% opportunity per eligible Peep Duck Quest run, at a safe moment; not per battle, stage, refresh or every return home. Exact hint “Did I see something going towards home…? Maybe I should go check…” Return to Peep's Home Hub for saved, one-time hide-and-seek with three discoveries; no timer. Furniture-safe spots reviewed: top-left furniture, near or behind the book, Peep’s right foot (preserve room customization and use safe placements if furniture absent). First two discoveries exact “You spotted Peepers! But it escaped.” Third exact “Peepers had fun, and decided to stay!” Permanently unlock, then normal customizable companion placement per approved unlock flow; do not invent automatic placement. Save event roll/progress and prevent duplicate discovery/repeat unlock. **VERIFY** original safe-moment hook, exact hiding order/position/fallback geometry, final placement behavior and whether additional acknowledgement/close controls were approved. The 5% unlock encounter roll is unrelated to Peepers' Shiny Boost selection chance or Jackpot.

## Final placement and confirmation rules

## 4. Home Hub original references and finalized placement (APPROVED)

### 4.1 Original sketches are authoritative

Recovered original files: `compan.webp` (Companion Menu), `idea.webp` (Companion Profile), uploaded December 9 local time (December 10 UTC). The originals, not later mockups, determine the layout. Red sketch outlines are annotations, not a mandate for a new color palette. Later approved label “Give Gift” supersedes sketch “Give Gift?”.

- Small paw-print Companions button under mirror, own hit area; temporarily replace it with the approved sibling speech bubble, restore on completion. Respect blocked menus and non-room displays; do not open Closet accidentally.
- Two-column rounded-square portrait grid, separate rounded nameplates, tap to open profile; hidden until unlocked. Compact profile: original portrait on left, name and numeric affection /1,000 with proportional pastel bar on right; text-only Come Home? below portrait, Give Gift below affection. Existing close/navigation behavior and approved combined ability section under affection remain. Shared Active/Inactive; earned values visible inactive; no temporary Momentum/Mimori readiness in profile. Peepers separate golden Jackpot section, no current boost identity/selection odds. Preserve baseline §2.3 gift UI and §11–12 palettes and banners.
- Do not use the sketch as literal CSS pixel measurements. Exact dialog geometry, text wrapping and control size verified in real supported viewports.

### 4.2 Sprite sizes, ownership, anchoring and layering

Retain **100% of original authored display scale for all six**: Para-Para, Nemu-Nemu, Renji, Mimori, Mushi and Peepers. No 80% scaling, automatic shrinking, aspect distortion or redesign. All originals are 1080×1920 transparent canvases with visible art near the bottom; the visible-artwork measurements from earlier static review are below (reference units, not screen CSS px).

| Companion | Owner | Normal basename | Reaction basename | Visible normal art (approx. px) |
|---|---|---|---|---:|
| Para-Para | Momoko | `Para-Para.png` | `Para-para-bounce.png` | 235×228 |
| Nemu-Nemu | Momoko | `Nemu-Nemu.png` | `Nemu-nemu-bounce.png` | 247×159 |
| Renji | Momoko | `Renji.png` | `Renji-neutral.png` | 153×250 |
| Mimori | Momoko | `Mimori.png` | `Mimori-laugh.png` | 264×199 |
| Mushi | Shiyu | `Mushi.png` | `Mushi-pout.png` | 359×295 |
| Peepers | Peep | `Peeper.png` | `Peepers-squish.png` | 83×82 |

Adjust position only for collision-safe placement near designated owner's feet, using consistent anchor for normal/reaction frame changes; preserve independent placement of all four Momoko companions simultaneously. Responsive owner-relative floor anchors; exact offsets, individual stacking order and fallback positions tested with actual owner/furniture/clothing bounds across screen sizes. Earlier 80% staggered preview was not approved as final geometry. Static comparisons are visual evidence of crowding, not authoritative placements. Preserve existing furniture-perched and floor Ducks, mirror, Book, HUD, owner interactions and clothing layering. Dedicated companion layer and individual visible-artwork-based touch targets; do not make an entire transparent canvas intercept taps. Provide accessible target for tiny Peepers without stealing adjacent interactions; verify safe positioning when no nominal slot fits. No shrink fallback authorized; if requirements cannot coexist in a supported configuration, surface the conflict rather than reducing scale or hiding a companion.

No new auto-placement except explicit Stay Here sibling choice. Unlocks and placement independent; active only for corresponding owner when placed. Preserve across navigation, OC switches and reopening; no duplicate sprites. Original reaction timing baseline §2.4 unchanged (250ms ×4 → idle for bounce/squish; 250ms Normal + 1,000ms alternate → idle for others). No synthetic art or stretching.

### 4.3 General placement confirmation — Option B

Opened by **Come Home?** on the inactive companion's profile. Compact pastel pink, original companion artwork, circular top-right X. Exact dynamic text:

> Would you like [Companion name] to join your Home Hub?

Buttons **Yes!** and **Cancel**. Only Yes! confirms placement; Cancel and X leave state unchanged. Validate designated ownership and persistence at confirmation; update ability activation as already approved. No auto-placement from opening popup. Supersedes earlier Yes/No or Come Home!/Not Yet proposals.

### 4.4 General removal confirmation — Option A

Compact pastel pink, original companion artwork, circular top-right X. Exact dynamic text:

> Would you like [Companion name] to go take a nap?

Buttons **Take a Nap** and **Stay Here**. Only Take a Nap confirms removal to inventory; Stay Here and X cancel. No nap timer, no loss of affection, lifetime taps, daily allowance or permanent unlock. Ability-specific state transitions remain (e.g. clear Para's pending Momentum on removal; preserve Mimori readiness; suspend Peepers boost in same cycle). This is separate from original sibling reunion prompts, which remain verbatim. Do not add a universal new close/outside-click/auto-dismiss behavior where not approved.

### 4.5 Unchanged gifts and tap rules

Five affection tiers 0–249, 250–499, 500–749, 750–999, 1,000; max 1,000, +1 each eligible tap, per-companion 25 daily affection-earning taps reset local 00:00; lifetime eligible taps continue after daily cap or affection cap, never reset. Sibling unlock at 50 equipped lifetime taps (not affection). Gifts unlimited, 1–10 identical copies per action limited by inventory, favorite +5/neutral +2/dislike +0, consume even at cap, no taps from gifts, no milestone presents. Preserve all baseline §2.2 exact preferences. Gift Selection nine visible cards in three columns, sort favorite/neutral/dislike A–Z within each, original icons and approved colors; out-of-stock visible disabled; reset scroll/selection; stationary label and separate Give Gift button; narrow qty confirmation with X and Yes!, nonblocking exact full-affection banner, original acknowledgement. Exact confirmation/acknowledgement sentence not recovered beyond baseline known strings; retain original reference, do not fabricate.

