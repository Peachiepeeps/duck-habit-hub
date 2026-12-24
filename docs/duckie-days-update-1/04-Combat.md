# Combat and rewards

## Controlling reward decisions

## 2. Later consistency approvals: rewards, currency, persistence

### 2.1 Mushi — pre-award cap state (APPROVED)

At an eligible victorious battle, capture whether Shiyu is already at maximum level **before** awarding normal battle EXP. Normal boosted potential EXP uses all normally applicable modifiers and Mushi's multiplier once, rounded upward. Retain the independent fixed 50% sharing roll for positive potential EXP, even at cap.

- If she began the reward below maximum, award her normal boosted EXP up to the cap and, on sharing success, generate additional 50% of rounded boosted battle EXP (ceil). Even if that normal award brings her to maximum, the sharing branch for this reward remains 50%.
- Only a subsequent eligible reward beginning with Shiyu already at cap uses the 100% redirection branch. Do not grant her EXP at cap; on success share 100% of rounded potential.
- One uniform eligible recipient: unlocked playable characters including eligible humanoid NPCs, excluding Shiyu and those at cap. Apply recipient's applicable EXP modifiers once, ceil before cap; award what fits and convert remaining EXP 1:1 to shared Coins. With no eligible recipient convert the entire rounded sharing amount to shared Coins. No additional modifier/rounding on converted Coins, no recursive sharing or extra roll. Do not convert unrelated Shiyu normal-award overflow under this rule.
- Preserve Mushi's existing bonus presentation: success only, “Mushi's Bonus Rewards”, “[Character] gained +[Amount] EXP!” and “Received +[Amount] Coins!” as applicable, actual values, pale pink dashed border, original upper-half sprite max 48px, 12px padding/gap, 8px below defeat, centered. No new effects or changed timing. Profile amount switches at current cap; battle banner always fixed 50% Chance.

### 2.2 Mimori — active-only boss recharge (APPROVED)

Successful boss victory recharges Emergency Regeneration only if Mimori is active at the victory. If inactive, preserve her saved ready/used state exactly; no refill or delayed notification upon returning. Successful active boss victory that changes used → ready displays “Mimori's Emergency Regeneration is ready again!” once in the approved lower victory presentation (pale pink dashed border, original upper-half sprite max 48px, 12px padding/gap, 8px below defeat). Active already-ready does not notify. New-run recharge remains unchanged. No stacking; removal, re-placement, refresh, ordinary stage and affection changes do not restore a used charge. All baseline emergency/heal rules remain unchanged.

### 2.3 Peepers — pending Jackpot celebration (APPROVED)

An eligible victory uses the pre-rotation boost and active state; normal battle rewards first, then independent fixed 1% Jackpot when selected EXP or Coin. Persist the outcome (including failed rolls) and all actual rewards atomically with processed victory before celebration. A successful pending celebration remains pending until the player explicitly presses Next. Refresh, reopen or resume restores the same popup in its completed-animation state with the original saved breakdown, actual recipients, levels and Coins. No animation replay, reroll, recomputation from changed affection, duplicated award or lost award. Next immediately available, only dismissal, persists acknowledgment and returns to existing victory screen without advancing automatically. An acknowledged celebration never resurfaces. Retain exact headline “YOU HIT THE JACKPOT!”, “Today must be your lucky day!”, original sparkle/animation timing, original portraits and coin icon, no sparkle above EXP total, and separate “Converted from unused Jackpot levels” line when applicable.

### 2.4 Shared currency consistency (APPROVED)

Coins, regular Coins and Pink Coins refer to the same existing balance `save.coins` (Home Hub) / `hubSave.coins` (Duck Quest). This explicit decision supersedes baseline §10.2's wording “not Pink Coins” and any interpretation that Mushi overflow or Peepers rewards use a distinct wallet. No new wallet, global rename or change to unrelated rewards, prices or currencies.

- Mushi overflow/no-recipient conversion, Peepers eligible Coin Boost, Coin Jackpot, and unused EXP Jackpot level conversion all credit the shared balance. Preserve their separately approved amounts, modifiers, conditions and rounding.
- Peepers Coin Boost applies only to eligible normal battle Coins; it does NOT multiply every source of Pink Coins, ordinary minigames, shop transactions, Jackpot rewards or conversions. Existing Bakery gold/rose gold drops already credit the same balance; no new boost to those rewards.
- Task Bucks and Duck Bucks are not the target balance. No changes to them or any unrelated economy. Preserve UI wording as approved, e.g. “Coins” in companion notifications; use original `assets/ui/pink-coin.webp` for the approved Coin icon. Verify exact deployed path.

Jackpot amounts are unchanged: 50/60/70/85/100 EXP levels or 250,000/400,000/600,000/800,000/1,000,000 Coins. Peep first up to cap, then random uniform unlocked playable below-cap recipients including eligible NPCs, excluding Peep; continue allocating as many levels as fit. Preserve each recipient's fractional progress after ordinary rewards, floor relative to new EXP requirement; no unintended extra level. If no eligible recipient remains, convert unused levels using ceil(tier Coin Jackpot × unused levels / total awarded Jackpot-level entitlement). No EXP or Coin modifiers on Jackpot or conversion. Record actual recipients, old/new levels, total positive gains, Coins and overflow separately.

## Baseline mechanics

Use the shared coin wallet throughout. The controlling reward decisions above and final encounter rules below supersede conflicting baseline examples and outstanding questions.

## 4. Combat foundation and ordering

Only an unlocked companion placed in its designated owner's Home Hub can provide abilities, and only for that owner's eligible Duck Quest combat/reward processing. Do not apply bonuses to another playable OC or humanoid NPC merely because the companion is placed. The only explicit cross-character rewards are Mushi's sharing and Peepers' Jackpot redistribution. Use the existing combat engine, not a new independent simulated battle. Preserve all existing enemy/area/progression restrictions, normal rolls, moves, statuses, damage modifiers, reward tables, victory/defeat flow, animations, and standard damage/heal colors. All exact percentages below are earned companion contributions, not combined character totals. Positive whole-unit amounts use the specified rounding; do not double-apply bonuses. Percentage-point additions are distinct from multiplicative stat/reward percentages.

**Shared Momoko interaction rules:** Para's combined dodge is evaluated before Renji's counterattack; an enemy action already prevented by Sleep/Stun cannot produce a dodge/counterattack or Swift Momentum. A successful combined dodge cannot also trigger Renji's counterattack for that attack. Positive direct damage is required for Nemu's Sleep roll, so no Sleep from a fully dodged or countered attack. Existing harmful target statuses accompanying damaging attacks remain independently eligible except where Mimori explicitly cleanses/prevents them or an eligible status-only action is dodged. Mimori's regular end-round heal and emergency protection operate independently; counterattack itself does not trigger extra healing, consume emergency readiness, or recharge it. Enemy defeat from counterattack is an ordinary victory with full normal reward/credit/progression/scenes exactly once. Para's old Confusion never participates. **VERIFY** the existing engine's hooks and ordering for simultaneous statuses, multihit, status-only actions, damage prevention, HP transitions and boss/victory boundaries. Do not replace existing protections with an approximate formula.

## 5. Para-Para — Speed Boost and Swift Momentum (Momoko)

### 5.1 Speed Boost

At affection tiers 0–249/250–499/500–749/750–999/1,000: +5/6/7/8/10 percentage points of dodge chance. Add to existing combined dodge chance, cap at 100%; one combined roll per eligible enemy attack, never a second roll. Credit Para only when the same roll falls in the added probability beyond the existing other-source chance; other dodges use their normal presentation. Applicable to ordinary, rare, Mimic and boss enemies, one roll regardless of number of hits. A successful dodge prevents the entire attack's direct damage including all hits; accompanying harmful status effects remain eligible under existing rules. For an eligible status-only harmful move, one combined roll; successful dodge prevents its effects. Existing ongoing status damage does not roll dodge; no rolls for prevented enemy actions. No revival or retroactive cleansing. Preserve existing status/immunity rules. Effective earned tier changes immediately on affection increase.

On a successful dodge directly credited to Para, move Momoko's original idle sprite horizontally backward 4px over 200ms, then return over 200ms (400ms total). Preserve original facing, size, floor alignment and existing battle timing; no hopping, flipping, resizing or new art. Exact message once at animation start: “Thanks to Para-Para, Momoko dodged the attack!” Existing message placement, styling, duration and sequencing, no added delay. Other-source dodges retain ordinary messages and animation.

### 5.2 Swift Momentum — trigger, strength and calculation

- Any successful eligible Momoko dodge while Para is active (regardless of source, including eligible damaging and status-only attacks) earns one pending bonus. No separate activation roll. No trigger for ongoing status damage, Renji counterattack, enemy actions prevented by Sleep/Stun, unsuccessful dodge, or inactive Para. One pending bonus only; further successful dodges while pending do not stack/increase strength or repeat activation messages. No per-battle limit on earning another bonus after consumption.
- Earned damage bonus +25/30/35/40/50% at the five affection tiers. Highest only. Apply to Momoko's personally selected qualifying direct damaging move only, every direct damaging hit and every eligible target in that same move (multi-hit and AoE). Damaging moves with healing or status components qualify; boost direct damage only, not heal amount, status probabilities or ongoing damage. Non-damaging actions, items, Lil Guy attacks, Renji counterattack and unrelated automatic abilities neither receive nor consume the bonus.
- For each eligible positive direct hit, multiply normally calculated damage (after existing defense, critical damage and applicable modifiers) by 1 + earned percentage; round final positive damage upward to a whole number. Preserve immunity/damage-prevention rules and zero damage. Renji's Attack Boost is already in calculated ATK exactly once. Do not reapply it or any other existing modifier. Preserve normal multi-target/hit resolution and early defeat.
- Consume only if at least one eligible target receives positive direct damage from a qualifying move. Apply full bonus to every eligible hit/target of the move, then clear at move completion. If all hits/targets are dodged, blocked, immune or deal zero direct damage, retain. Cancelled/unexecuted moves do not consume. Do not boost unrelated automatic or ongoing damage.

### 5.3 Swift Momentum persistence and visual presentation

Carry unused pending bonus between stages and boss battles, including after successful boss victories, throughout same run. Clear when run ends or genuinely new run begins. Save pending/consumed readiness consistently with combat outcomes; refresh, close/reopen, resume same run restore exact state without duplicated/lost bonus. Removing Para from Momoko's Home Hub immediately clears pending bonus; placing him back requires a new eligible successful dodge. Neither ability benefits while inactive. Affection changes immediately update current earned bonus strength including pending bonus; preserve readiness and never create pending readiness from affection alone. Preserve independent affection/lifetime interactions.

On newly pending activation only: “Para-Para's Swift Momentum is ready!” On successful consumption, once per move with actual earned bonus: “Swift Momentum increased Momoko's damage by [value]%!” No repetitions for extra dodges while ready, per hit or failed attacks. Use existing message styling/placement/duration/sequencing; no added delays; preserve ordinary dodge/attack messages. The percentage is the earned modifier, not a measurement of overkill or rounding differences. No extra Swift Momentum animation, streaks, sparkles or effects; original sprites, attack animations and standard damage numbers only. Battle card “Dodge: +[value]%” / “Momentum: +[value]%”; only Momentum text at 45% opacity when not pending; restore full immediately when ready, using saved state. Profile Speed Boost +[value]% Dodge, “Increases Momoko's dodge chance.” Swift Momentum +[value]% DMG, “After dodging, strengthens her next successful damaging move.” Shared Active/Inactive, actual earned values even inactive, no temporary readiness in profile.

## 6. Nemu-Nemu — Defense Boost and Sleep (Momoko)

Defense Boost +5/6/7/8/10% applies as separate multiplier to normally calculated DEF, ceil resulting stat. It is not a flat percentage damage reduction. Only while active; highest tier only. Existing modifiers and defense calculation preserved.

Sleep independent roll at 10/12/14/16/20% after an eligible enemy attack completes, once per attack regardless of hit count, and only if at least one hit dealt positive direct damage to Momoko. Do not interrupt triggering attack. Fully dodged, countered, zero-direct-damage, status-only or ongoing status damage not eligible. All ordinary/rare/Mimic/boss categories; bypass Sleep immunity specifically for this application, not other immunities; never guaranteed. If already asleep, skip application rolls, no stack/refresh/extend. Duration uniform integer 1–4 enemy move opportunities (25% each), independent of affection. Prevent all enemy actions including healing, status and guarding, consume one duration unit per subsequent scheduled enemy action opportunity (triggering attack not consumed). When count reaches zero, remove Sleep; next scheduled action proceeds normally, no additional action. Damage does not wake or shorten Sleep. Other statuses coexist; normal ongoing damage remains, no roll for Confusion or other attack-triggered effects when action prevented. Verify existing status duration sequencing and do not double-consume on overlaps.

Pale blue #D6E9FA with periwinkle #7885C9 small Zzz icon alongside existing enemy indicators while asleep; remove immediately at expiration, no duplicates. On new application, three progressively larger periwinkle Zzz float upward/fade 600ms, concurrent with existing presentation, no delay or new artwork. Sleeping idle sprite unchanged. Exact messages: “Nemu-Nemu put [Enemy name] to sleep for [Sleep duration] [move/moves]!” once on application, proper singular/plural; “[Enemy name] is fast asleep!” once per prevented opportunity; “[Enemy name] woke up!” once at expiration if enemy alive and battle ongoing. Last blocked action stays blocked; no extra delay or animation. Battle card “DEF Boost: +[value]%” / “Sleep: [value]%”. Profile combined section Defense Boost earned %, Sleep Application earned chance and fixed 1–4 moves; shared Active/Inactive, visible inactive, no future tiers.

## 7. Renji — Attack Boost and Protective Counterattack (Momoko)

Attack Boost replaces old Speed Boost. +5/6/7/8/10% multiplier to normally calculated ATK, ceil resulting stat, highest tier only, active-only. Use calculated ATK once for all applicable moves, including Renji's own counterattack. No independent dodge bonus from Renji.

Protective Counterattack: while active and Momoko alive at 30% HP or below, independent 15/18/21/24/30% roll after failed combined dodge against eligible damaging enemy attack. All ordinary/rare/Mimic/boss categories, one roll per attack regardless of hits, no cooldown/activation cap. Success prevents all direct damage from that attack (including all hits) and performs exactly one counterattack. Base damage 200% of Momoko's calculated Attack, including Renji's own ATK Boost once; bypass enemy DEF, guard and incoming damage reduction. Existing applicable general outgoing damage modifiers not already included apply once; exclude move-specific/ability-only modifiers. Independent normal critical roll and applicable crit multiplier; ceil final damage. No Para Swift Momentum boost or consumption, no removed Confusion roll. Harmful target statuses accompanying triggering enemy attack still normally eligible on Momoko; no cleanse, redirection, ongoing damage immunity or attacker-benefit changes. Existing statuses unchanged. Sleep not triggered by prevented damage. Mimori works independently with no extra heal, consume or recharge due to counterattack itself. Enemy defeat ordinary full rewards/credit/progression/scenes once.

Animation: previously approved 4px backward dodge-style Momoko movement (200ms out, 200ms return) and existing enemy reaction/standard floating damage numbers on successful counterattack only; no added shield, sparkle, slash, effect or new art. Preserve original sprite positions, floor alignment, facing, timing. Exact “Renji rushed to Momoko's defense and struck [Enemy name] for [Damage] damage!” once on success, actual resolved values, existing placement/style/duration/sequencing, no extra delay. This is separate from Para's credited dodge animation/message. Battle card “ATK Boost: +[value]%” / “Counterattack: [value]%”. Profile Attack Boost +[value]% ATK, “Increases Momoko's Attack stat.” Protective Counterattack [value]% Chance, “At 30% HP or below.” and “200% ATK base damage.” Shared Active/Inactive, actual values even inactive. No outdated Speed Boost label.

## 8. Mimori — Regeneration and Emergency Regeneration (Momoko)

Regular Regeneration at 5/6/7/8/10% of Momoko's current maximum HP once per completed combat round, ceil. Independent after existing end-round healing, not affected by healing modifiers, cap at max HP, discard excess, no stored healing/shield. Alive-only; no revival, no cleanse. Positive actual heal only: normal green floating +[actual HP restored] HP above Momoko, rises/fades 600ms concurrent, existing sprites and layout, no delay; exact “Mimori restored [actual HP restored] HP to Momoko!” at the same time, normal message style/duration.

Emergency Regeneration: immediately when Momoko reaches 0 HP from any combat damage (including status), while active and ready, restore ceil(max HP × 5/6/7/8/10%). Prevent remaining direct damage of the same triggering attack, including multi-hit; cleanse existing harmful statuses, preserve beneficial; prevent new harmful statuses from that same attack including pending ones, no later immunity. Normal round heal may still occur if alive; no extra independent heal. One activation between start of genuinely new run and successful boss victory recharge; cannot stack charges. Save ready/used state across refresh, reopen, resume, ordinary stages, removal/replacement and affection changes. Do not reset by unequipping. Recharge only after successful boss victory or new run as approved. **VERIFY** whether successful boss while Mimori inactive recharges the saved readiness; notification explicitly requires active Mimori and previously used readiness; do not infer the inactive case without confirming the earlier decision. At active boss victory that restores used readiness, show exact “Mimori's Emergency Regeneration is ready again!” in lower victory area below defeat message: pale pink dashed border, original upper-half sprite max48px, padding12px, gap12px, 8px below defeat, vertically centered, preserve aspect ratio/transparency. Existing victory unchanged; no extra reward claims or delays.

Emergency actual heal green floating +[actual HP restored] HP immediately, 600ms rise/fade; exact “Mimori's Emergency Regeneration saved Momoko! She recovered [actual HP restored] HP!” once on success, normal message style/duration, no extra animation, original assets. Battle card “Regeneration: [value]%” / “Emergency HP: [value]%”. Only Emergency HP text at 45% opacity while unavailable, full immediately on recharge, no other changes. Profile combined Regeneration earned %, “Every completed combat round”, Emergency healing earned %, shared Active/Inactive, no readiness indicator or future tiers.

## 9. Mushi — EXP Boost and EXP Sharing (Shiyu)

EXP Boost +10/12/14/16/20% personal battle EXP multiplier after existing applicable battle reward calculation, ceil, Shiyu receives full boosted EXP subject to existing cap. Does not modify other players' normal EXP. Independent fixed 50% sharing roll after each battle awarding positive EXP (including positive potential EXP at level cap). Preserve existing reward eligibility; one roll per battle, not per hit, per enemy or per recipient. No recursive sharing.

- Shiyu below cap: calculate normal boosted rounded battle EXP, award Shiyu full earned EXP subject to cap; sharing on success generates additional 50% of boosted rounded battle EXP, ceil. Choose uniformly at random one other unlocked playable character (including eligible humanoid NPCs), excluding Shiyu and characters at cap. Apply recipient's applicable EXP multipliers, ceil before cap; give what fits, convert remaining EXP to regular Coins 1:1, no extra multipliers or rounding. If no eligible recipient, convert rounded shared EXP directly to regular Coins 1:1.
- Shiyu already at max level: calculate positive potential boosted rounded EXP using normal applicable modifiers and Mushi once; no EXP awarded to Shiyu. Same fixed 50% roll; successful share redirects 100% of potential EXP to one eligible other character under the same recipient modifier/cap/overflow rules. If none eligible, convert 100% potential directly 1:1 to regular Coins. No extra roll. **VERIFY** exact pre/post-normal reward cap-state evaluation for a battle where Shiyu reaches cap mid-award; below-cap vs already-cap distinction is approved, but the boundary needs source/earlier approval confirmation before coding.
- Success only: existing lower cream victory area directly beneath defeat message, title “Mushi's Bonus Rewards”; actual “[Character] gained +[Amount] EXP!” and “Received +[Amount] Coins!” if applicable (both if both positive). Pale pink dashed border, no hearts/icons/gradients, original upper-half sprite max48px, padding12px gap12px, 8px below defeat, vertically centered; preserve aspect/transparency. No success notification if inactive or failed roll. Do not rearrange other victory controls, scene/sprites, chest/Mimic handling, animations, reward timing, progression. Soft Coral banner palette does not recolor this independently approved pink notification. Persist rewards consistently with processed battle (verify existing reward commit mechanism; no replay duplication).
- Full-width banner exact “Mushi's Ability: EXP Boost! +[value]% EXP | EXP Sharing! 50% Chance” with vertical divider (not literal pipe if visual divider), regardless of Shiyu level. Profile combined EXP Boost actual %, EXP Sharing “50% chance · 50% EXP” below max / “50% chance · 100% EXP” at max, shared Active/Inactive, values visible inactive. No extra banner status or redirect label. See responsive fallback in §12.

## 10. Peepers — Lucky Boost (Peep)

### 10.1 Selection, lifecycle and probabilities

One of 13 distinct boost identities per eligible boss cycle, only active for Peep while Peepers is placed in Peep's Home Hub. Select at start of eligible Peep run, retain through all stages INCLUDING the boss battle and its victory rewards. Rotate only when entering next stage after successful boss victory, repeat each cycle; not on boss encounter, defeat alone before rewards, or every stage. First placement during ongoing run without current-cycle selection: select one eligible boost and activate for remainder of cycle. Save selection identity and current boss-cycle progression with run; restore same on refresh/reopen/resume, no extra roll/history entry. Save transitions consistently to avoid duplicates or lost progression. Genuinely new run selects anew if eligible, retains historical consecutive-selection state across adventures.

Base selection probability for Shiny Encounter is 5/5.75/6.5/7.25/8% at the five affection tiers; each other boost shares remaining probability equally (unrounded). At most two consecutive identical actual selections, across runs. On would-be third selection, exclude that identity entirely and proportionally renormalize remaining base probabilities; equivalently exclude prior identity if last two are identical before sampling. No other alteration of weights. Count actual selections only, not stages, refresh, reactivation or battles. If only one previous selection, all 13 eligible. History remains across removal, runs, reload. Do not count failed/inactive opportunities.

Removal: suspend selected boost and hide entire banner; all benefits and Jackpot eligibility disabled. Same cycle replacement restores saved identity without reroll/history increment. On new boss cycle while inactive, expire suspended prior identity, make no new selection while inactive; return home in new cycle selects one eligible boost once, adds history. If several inactive cycles pass, only select on reactivation, not retrospectively. Affection changes immediately update strength and applicable Jackpot amounts without changing identity, history, or reroll. Next actual selection uses current base weights. No retroactive completed rewards. For Max HP, follow §10.2 transitions.

### 10.2 All thirteen boost calculations

For all except specified half-strength Mimics, earned strength v = 10/12/14/16/20% at the five tiers, highest only. Always preserve underlying eligible event and original mechanics. “Percentage points” means additive probability, not multiplication of existing chance. Cap individual probabilities at 100% with existing exclusivity/protection rules.

| Boost | Approved calculation |
|---|---|
| Attack | Multiply normally calculated ATK by 1 + v/100, ceil stat. Separate multiplier; no double application. |
| Defense | Multiply normally calculated DEF by 1 + v/100, ceil stat; not direct damage reduction. |
| Max HP | Multiply normally calculated max HP by 1 + v/100, ceil. Outside full-health transitions preserve existing HP fraction (ceil), clamp to new max, do not revive dead. Full HP after each battle as previously established; next stage starts full. Consecutive same boost does not stack. On change/removal/affection update apply transition once. |
| Dodge | Add v percentage points to eligible existing dodge chance, cap 100%, retain existing roll. |
| Critical Chance | Add v percentage points to eligible existing crit chance, cap 100%, retain existing roll. |
| Critical Damage | Multiply applicable crit multiplier by 1 + v/100 once, only successful crit; no change to normal damage or crit chance, preserve existing rounding. |
| Regeneration | Once per completed combat round, heal ceil(max HP × v/100), alive-only, independent after normal end-round heal, unaffected by healing modifiers, clamp to max, discard excess; no revival/cleanse/shield. Full postbattle HP unchanged. |
| EXP | Multiply final existing applicable personal Peep battle EXP by 1 + v/100, ceil. Preserve eligibility, caps, modifiers and reward flow, boss before rotation. |
| Coin | Multiply final existing applicable regular battle Coins by 1 + v/100, ceil; not Pink Coins/Task Bucks. Preserve other rewards and boss before rotation. |
| Loot | Add v percentage points once to each existing eligible random battle loot probability, cap 100%. Includes eligible random item/Trading Card/bonus chest/boss-exclusive random loot rolls. Preserve rarity weights, guaranteed rewards, quantities, eligibility/exclusive requirements. No new loot opportunities, EXP/Coin/encounter changes or new chest-frequency roll. Distinguish existing bonus-chest loot chance from encounter/spawn frequency. |
| Shiny Encounter | Add v percentage points once to each existing eligible shiny encounter roll, cap 100%. Ordinary/rare/boss/Mimic where naturally supported; no new variants, bypassed restrictions, spawn frequency or reward changes. Distinct from Shiny Boost selection probability. |
| Rare Encounter | Add v percentage points to existing eligible rare encounter probability within current area, cap 100%; preserve area/stage/progression/enemy restrictions, mandatory bosses, relative enemy weights and rewards. |
| Mimic Encounter | Lucky and Healthy +v/2 percentage points; Gift Box and Egg +v percentage points. Follow shared/separate pool rules below. |

Mimic exact half strengths 5/6/7/8/10 points for Lucky and Healthy; full 10/12/14/16/20 for Gift Box and Egg. If mutually exclusive shared pool, preserve original base probabilities, take only added probability from replaceable non-Mimic outcomes proportionally. Apply full bonuses if available; if insufficient replaceable mass, proportionally reduce added bonuses among eligible outcomes preserving 1:1:2:2 intended ratio. Mandatory/protected encounters/eligibility unchanged. Separate existing rolls: add earned points to each eligible existing roll capped at 100%, preserve original order/exclusivity. No new rolls or chest encounter frequency changes. **VERIFY** whether actual source uses independent rolls or exclusive pools, and exact eligible outcomes, including Shiny/Rare interaction and reward pools; do not infer distribution from mockups. Test normalization and protection of mandatory bosses. Similar care for Rare/Loot probability structures if they use shared categorical tables instead of independent rolls.

### 10.3 SUPER Lucky Jackpot — rewards and eligibility

Not a fourteenth boost. Independent fixed 1% roll after each victorious battle ONLY while active Peepers and selected EXP or Coin Boost. Other eleven boost identities no roll. Boss victory uses pre-rotation identity. Normal boosted battle rewards first, then extra corresponding Jackpot if successful. Affection affects amount, never chance. Exactly one roll per eligible victorious battle; persist failed as well as successful result.

| Affection | EXP Jackpot levels | Coin Jackpot regular Coins |
|---|---:|---:|
| 0–249 | 50 | 250,000 |
| 250–499 | 60 | 400,000 |
| 500–749 | 70 | 600,000 |
| 750–999 | 85 | 800,000 |
| 1,000 | 100 | 1,000,000 |

Coin jackpot adds exact amount to regular Coins after normal reward, no multipliers. EXP jackpot awards exact level gains after normal boosted rewards. Give Peep as many earned levels as fit existing cap; then distribute remaining level gains among other unlocked playable characters including humanoid NPCs, excluding Peep and capped recipients. Uniform random eligible character; selected character receives as many remaining levels as can fit; repeat with remaining eligible until exhausted/no eligible. No duplicate grants, no caps exceeded, no additional EXP/level/reward multipliers, including recipient modifiers. If no eligible recipient remains, convert unused levels to regular Coins = ceil(tier Coin Jackpot × unused levels / total earned Jackpot levels). No extra multipliers. Preserve all normal level-based unlock/progression rules; do not grant unsupported content or extra levels.

Each receiving character independently preserves fractional progress toward next level after normal battle rewards, before Jackpot levels: new unspent EXP = floor(old fraction × new level EXP requirement), without unintended extra level. Respect cap and existing capped-level representation (if no next level, do not invent progress or exceed cap). Exact awarded levels remain exact, including redistributed levels. EXP requirement per level is the game's existing rule, `80 + (level−1)×25` (`expNeeded` in `duck-quest/js/game-v96.js`), with max level 999 (no next level at cap). Example values from that rule: level 50 needs 1,305 EXP; level 100 needs 2,555. Do not use the earlier illustrative 1,000/4,000 EXP thresholds or assumed level 125. **VERIFY** side effects and integer precision.

### 10.4 Atomic reward and celebration

Atomically persist Jackpot roll outcome (success/failure), selected recipients, actual awarded levels/Coins and processed victory reward state before celebration. Refresh/close/reopen/resume never reroll a processed battle, duplicate or lose rewards. Automatic award; no Claim button. Only success opens dedicated centered popup; preserve original victory screen beneath/after. Exact heading “YOU HIT THE JACKPOT!” and message “Today must be your lucky day!” Large original Peepers squished sprite, golden sparkles, prominent actual total level gains and actual regular Coins with comma separators. Breakdown Option C: original character portraits, name, actual previous → new levels, actual positive gains; only positive recipients. Coin-only no EXP list. Separate gold overflow Coins section exact “Converted from unused Jackpot levels” if applicable. No sparkle above total EXP gain; original in-game Coin icon above Coin rewards including overflow. Preserve approved popup design, colors and original assets; banner Marshmallow palette does not recolor it.

Animation exactly once: Normal → Squish → Normal → Squish → Idle, 250ms each initial four frames, total 1,000ms. 20 golden sparkles in three-layer fountain: at 250ms ten main sparkles from upper sprite edge, including two outer sparkles one each side arcing up then falling alongside sprite; at 450ms six smaller trailing sparkles over 550ms; at 550ms four extra tiny sparkles over 450ms, shorter arcs drifting downward alongside lower left/right. All originate upper edge, fade completely by 1,000ms; no sparkles beneath Peepers; no loop/synthetic deforming. Original `Peeper.png` and `Peepers-squish.png` assets. Next immediately available, only dismissal control, skip animation permitted; no X/outside-click/auto dismissal. Clean remaining effects and return to existing victory screen without auto advance, altered controls or duplicate rewards. **VERIFY** behavior of an already awarded but not yet dismissed popup across refresh using saved victory state; award idempotency is mandatory, exact celebration replay policy was not established in the consolidated record.

### 10.5 Profile and banner

Profile compact Option A: one combined ability section with Lucky Boost current earned strength, “Randomly selects 1 of 13 abilities.” and half-strength Lucky & Healthy Mimic bonus. No current boost identity, no selection-probability details. Separate golden “SUPER Lucky Jackpot!” section showing fixed 1% eligible victory chance with EXP or Coin Boost and both current potential EXP level and regular Coin amounts, even inactive. One shared Active/Inactive indicator. Preserve original layout, artwork, affection bar and buttons; exact profile palette from original design, don't treat banner palette as approval to recolor unrelated elements.

Full-width battle banner exact possessive “Peeper's Ability: [Boost Name] Boost!” plus simplified earned value, without repeating stat names. Boost names Attack, Defense, Maximum HP (source naming verify), Dodge, Critical Chance, Critical Damage, Regeneration, EXP, Coin, Loot, Shiny Encounter, Rare Encounter, Mimic Encounter. Plus percentage for most boosts; Regeneration [value]% as previewed; Mimic Encounter “+[half bonus]% / +[full bonus]%” (half first). Banner shows actual selected boost/current earned strength, not combined total. Update banner on rotation; no separate boost popup. See §12.

## 11. Approved visual palettes and profile scope

These exact palettes apply to battle ability banners only. Preserve independently approved profile, victory, gift and popup styling. The normal game battle damage and heal colors are not changed.

| Companion | Palette | Background | Border/divider | Bold text |
|---|---|---|---|---|
| Para-Para | Pink/red | #FAD6E7 | #D95370 | #A53E5C |
| Nemu-Nemu | Blue/periwinkle | #D6E9FA | #7885C9 | #4C5796 |
| Renji | Pale yellow/gold | #FFF3CB | #E6C461 | #957832 |
| Mimori | Lilac Magenta | #EDD5F2 | #B979B5 | #863B80 |
| Mushi | Soft Coral | #FFD1C2 | #E6947F | #A44935 |
| Peepers | Marshmallow | #FFFAEC | #DFC5A0 | #9C7746 |

Use original rounded portraits, preserve transparency and aspect ratio. Darker bold text per companion. Do not generate replacement sprites, recolor the source art, or apply color filters to the entire battle interface. Renji's originally approved profile signature palette includes white #FFFFFF; his welcome popup is universal pink. Mimori and Mushi victory notifications are the independently approved pale pink dashed designs, not their battle-card colors. Peepers' Jackpot stays golden. Earlier mockup palettes and suggested green/cream alternatives are superseded by this table.

## 12. Battle UI layout and responsive behavior

All active abilities use persistent compact display immediately below the existing battle message and immediately above Attack. No separate recurring boost popup, no companion grid scroll. Keep original Attack height; recover vertical space by evenly reducing the four smaller battle buttons (Buddy, Item, Switch Lil Guy, Escape) when needed, preserving usable touch targets, labels/subtitles, existing styling, layout and behavior. Hide inactive companion cards completely. When no active ability, remove section/gaps and restore original battle button layout. Do not move or resize battle scene, HP bars or sprites unnecessarily. All dimensions here are design targets, not actual measurements.

### Momoko — final two-column cards

Fixed canonical order Para-Para, Nemu-Nemu, Renji, Mimori, filtered to active only and packed row-major, no empty placeholder slots. Two columns for 2 or 4; final unpaired card half-width and centered for 1 or 3. Target each card 34px high, 3px horizontal and vertical gaps; full 2-row grid target 71px, 1-row target 34px. Each card one original rounded companion portrait left, two bold darker-colored ability-value lines right, thin horizontal divider matching border color between the two lines that does not cross portrait. Keep portrait proportions, no repeated companion name/Ability label. Exact text at earned values:

| Card | First line | Second line |
|---|---|---|
| Para-Para | Dodge: +[value]% | Momentum: +[value]% |
| Nemu-Nemu | DEF Boost: +[value]% | Sleep: [value]% |
| Renji | ATK Boost: +[value]% | Counterattack: [value]% |
| Mimori | Regeneration: [value]% | Emergency HP: [value]% |

Regeneration spelled out, not Regen. Only Para Momentum text and Mimori Emergency HP text dim to 45% when their corresponding ability is unavailable; immediately restore full when ready, not entire card, portrait, divider or primary ability. Use saved readiness state. No other temporary ability labels or status badges. On narrower screens maintain target height and two columns, slightly adapt text/portrait sizes while preserving readability; allow height increase only as fallback to prevent clipping/unreadably small text. Maintain centered unpaired cards, exact wording and 3px gaps. Never introduce horizontal overflow or scroll in the companion grid. Actual typography and available vertical room must be measured in-game.

### Shiyu and Peep — full-width banners

Mushi: one rounded original portrait, exact possessive and first ability “Mushi's Ability: EXP Boost! +[value]% EXP”, vertical divider, second “EXP Sharing! 50% Chance”. Preserve single-line layout where readable. Two-line fallback only when needed, same one portrait, first and second abilities separate lines with matching horizontal divider instead of vertical. No dynamic max-level label. Peepers: one rounded original portrait, “Peeper's Ability: [Boost Name] Boost!” and actual simplified percentage; Mimic half/full value as in §10.5. Single line wherever readable; compact two-line fallback when necessary, preserve exact words/portrait. No new popups. Banner updates immediately for selected identity/current earned values, not combined stats; hidden when inactive/no selection. Preserve original Attack height and usable lower controls. Verify actual long labels (especially Mimic Encounter, Critical Damage, Mushi paired strings), widths and height behavior rather than fixing illustrative mockup font sizes.

## Final encounter rules

## 5. Peepers — final encounter source mappings (APPROVED)

Preserve the original selection lifecycle, tier strengths, maximum two consecutive actual selections across runs, Shiny Boost selection weighting and all thirteen boost identities in baseline §10. No fourteenth boost. At any time only one selected Lucky Boost is active; no simultaneous Rare and Mimic boost. At start of eligible Peep run or entering next stage after a successful boss, select as approved. Boss battle and reward use prior identity. Same-cycle suspension/restoration and inactive-cycle expiry remain. Affection changes strength immediately, not identity. Never reroll an already committed encounter or processed reward.

### 5.1 Mimic Encounter Boost — finalized mapping

Earned full strength v = 10/12/14/16/20 percentage points; half v/2 = 5/6/7/8/10 points. These are additive probabilities, not multipliers. Apply only while Peepers active and Mimic Encounter Boost selected, within existing eligible reveal branches; preserve encounter/chest appearance probability, order, original variant/reward logic, protected outcomes and eligibility. No new rolls. Source-specific existing conditional checks:

| Existing encounter | Baseline conditional reveal | Earned increment | At 1,000 affection |
|---|---:|---:|---:|
| Lucky Mimic (gold chest) | 25% | v/2 | 35% |
| Healthy Mimic (green chest) | 20% | v/2 | 30% |
| Gift Box Mimic | 25% | v | 45% |
| Rotten Egg (total incubation battle probability) | 47% | v | 67% |
| Regular Mimic | Existing guaranteed reveal in its own encounter branch | 0 | Unchanged |
| Amethyst Mimic (mystery chest) | 2.5% | 0 | Unchanged |

Separate rolls keep separate original opportunities, cap at 100%. If another applicable existing shared mutually exclusive pool exists, use baseline normalization: preserve base probabilities; subtract only added mass from replaceable non-Mimic outcomes proportionally; if insufficient, reduce added eligible bonuses proportionally using 1:1:2:2 full allocation ratio; protect mandatory outcomes. Specific approved Rotten Egg mapping below takes precedence over generic shared-pool rule for its own incubation. Do not modify unrelated Mimics. No bonus to shiny checks or general chance to encounter a chest.

### 5.2 Egg Mimic = existing Rotten Egg incubation (Option A)

The approved Egg Mimic terminology maps to the existing `rotten-egg` encounter, in-game title “A Strange Egg” and enemy Rotten Egg. No renaming. `gimmick-encounters-v288.js:135–139` verifies the single original incubation outcome roll (50/44/3/3) and the existing separate 20% non-shiny rare variant roll. `Leave it!` grants one Common Egg safely, unchanged.

| Affection | v | Friendly Buddy | Non-shiny Rotten Egg battle | Shiny Egg item | Shiny Rotten Egg battle | Total battle |
|---|---:|---:|---:|---:|---:|---:|
| Unboosted | 0 | 50% | 44% | 3% | 3% | 47% |
| 0–249 | 10 | 40% | 54% | 3% | 3% | 57% |
| 250–499 | 12 | 38% | 56% | 3% | 3% | 59% |
| 500–749 | 14 | 36% | 58% | 3% | 3% | 61% |
| 750–999 | 16 | 34% | 60% | 3% | 3% | 63% |
| 1,000 | 20 | 30% | 64% | 3% | 3% | 67% |

Use existing roll; subtract v from 50% friendly branch, add exactly v to 44% non-shiny battle branch, preserve both 3% shiny branches. Under source threshold implementation, first boundary becomes `(50-v)/100`, later boundaries .94 and .97 unchanged; preserve internal 80:20 base-to-rare non-shiny distribution and existing variant roll. No extra outcome roll, rounding or increased frequency of A Strange Egg from Mimic Boost. Friendly branch retains existing availability/no-result behavior; no new guarantee. Leave it!, reward mechanics, original art under `duck-quest/assets/gimmicks/rotten-egg/`, gimmick cooldown and all other Mimic bonuses unchanged.

### 5.3 Expanded Rare Encounter Boost — twelve families, one shared bonus (latest Option A)

This supersedes the earlier Porcupin/Plushbun-only approval and the intermediate eight-gimmick expansion retaining Miko exclusivity. Final eligibility list:

| Category | Eligible existing family | Restrictions preserved |
|---|---|---|
| Enemy | Porcupin | Existing area/stage/progression and Endless eligibility |
| Enemy | Plushbun | Existing wandering replacement eligibility; absent from effective Endless pool |
| Rare Gimmick | UFONO | Existing eligible gimmick pool |
| Rare Gimmick | Lucky Cat | Same |
| Rare Gimmick | Ghost Girl | Same |
| Rare Gimmick | Pippa | Same |
| Rare Gimmick | Artist Friend | Same |
| Rare Gimmick | Angy Duck | Same |
| Rare Gimmick | Quackers | Same |
| Rare Gimmick | Strange Egg (`rotten-egg`) | Appearance only; incubation unaffected by Rare Boost |
| Rare Gimmick | Sock Gremlin | All playable OCs, achievable owned compatible wardrobe required |
| Rare Gimmick | Bownny | Same |

All twelve are potentially eligible, not guaranteed simultaneously in every pool. Preserve each existing path, including cooldown, Wardrobe validation, area/stage/progression, and original character-specific restrictions **except** the specifically approved removal of Miko-only restriction for the two fashion wanderers. No Rare Gimmicks or Plushbun added to effective Endless Run generation. Peepers belongs to Peep only; all-OC fashion eligibility is an independent gameplay change, not shared companion powers.

**One shared additive budget:** apply earned 10/12/14/16/20 percentage points once to the effective combined eligible rare-outcome probability, capped at 100% and by actually available replaceable ordinary-enemy probability. Allocate additional probability proportionally to the original effective eligible rare-outcome weights; subtract only available replaceable ordinary enemy mass proportionally. Exclude unavailable outcomes before normalization. Preserve all protected encounter-category probabilities and normal relative weights. Do not give every family the full bonus or add a second full bonus to the gimmick selector. Preserve underlying relative enemy weights, equal gimmick selection weights among currently eligible gimmicks, original variant distributions, separate shiny rolls, original rewards and pity counters. Double-enemy encounters receive the bonus once on the probability of containing an eligible rare enemy; preserve distinct enemy rules, original conditional combinations and encounter-type probability. No double counting rare enemies in an already rare double encounter. No new opportunities or new encounters in ineligible pools.

**ENGINEERING math illustration** (not measured current game rates): if a conditional effective pool has 10% rare enemy outcomes, 4% eligible gimmicks, 70% replaceable ordinary enemies and 16% protected, then v=20 gives 24.285714…% rare enemies, 9.714285…% gimmicks, 50% ordinary, 16% protected. Combined rare mass 14% → 34%, not 54%. In an actual mutually exclusive distribution define r_i as effective eligible rare outcome masses, R=sum(r_i), O=sum(replaceable ordinary masses), and delta=min(v/100,O,1−R). With R>0 and O>0, add delta*r_i/R to each rare outcome and subtract delta*o_j/O from each replaceable ordinary outcome. Preserve all protected outcomes. Do not apply this illustrative formula blindly to raw nested roll probabilities; use effective conditional pool respecting existing encounter category boundaries, cooldown, later replacements, and independent protected events. If no eligible positive-weight rare outcome or no replaceable mass, no extra rare chance; never manufacture eligibility. Keep full precision internally. When gimmicks on cooldown or unavailable, use only remaining eligible rare outcomes; no cooldown shortening, no postponed accumulated bonus. Do not alter already committed outcomes.

### 5.4 Source evidence and protected outcomes

- `gimmick-encounters-v288.js:5–16,355–360`: 4% base shared gimmick replacement chance, Wonder Charm-adjusted baseline up to 10%, 4 eligible ordinary-result cooldown, ten-item gimmick list, existing Miko-only filtering of two fashion wanderers. Original equal `pick(pool)` weighting. Wonder Charm levels reported as 4/5/6/8/10% (none/bronze/silver/gold/rose gold); verify effective later `fixes-v289.js` replacements and actual charm data. Do not add the boost twice if multiple wrappers use the same category. Save generation cooldown and relevant selection state. Check when cooldown decreases and when it is consumed; retain semantics. Invalid fashion wardrobe excluded before selection/cooldown as safe-fallback implementation proposal (§6).
- `game-v96.js:5537–5539`: Porcupin dedicated 7% stage check; `special-encounters-v326.js:196–205`: Plushbun dedicated 6% replacement check. These are raw source checks, not final overall probabilities; later enemy-family replacements can overwrite earlier selections. `shared-families-v356.js:42–55`, `extra-content-v359.js:36–47`, `spooky-forest-v354.js:51–62`, and `new-enemies-v313.js` must be traced together, protecting unrelated category probabilities. Earlier analysis reported applicable 38% and 40% replacements; do not equate them to rare-enemy masses without complete effective-path calculation.
- `new-enemies-v313.js:518–527`: final Endless-specific generator bypasses earlier stage wrapper; no rare gimmick/Plushbun introduction. Existing single/double pools, mystery/rare chest, Mimic, situation and boss categories protected. Earlier pool count reported 35 distinct families; do not assume uniform per-family effective weights from count alone, or use earlier illustrative 1/35 or 2/35 estimates without verifying `pickEncounterEnemy` / `pickEncounterEnemies` and later scripts.
- Original non-shiny variant weights reported: Porcupin Base45/White20/Black15/Green13/Gold7; Plushbun Default40/Pink15/Mint15/Purple15/Red15. Preserve actual variant distribution, separate shiny checks and card rules; verify source names/case and final variant selector. Rare enemy boost does not directly make rare colors or elite recolors more common within a selected family.
- Family reunions, merchants, Bao Café, unrelated NPCs, assistance, nonapproved gimmicks, treasure/chest appearance, Mimic reveal chances, shiny chances, mandatory bosses and progression gates remain unchanged. Rare Trading Card classification alone is not eligibility. Earlier blanket exclusion of “all gimmicks” is superseded only for the ten named Rare Gimmicks. Wonder Charm baseline preserved, not protected from the specifically authorized shared Rare bonus on eligible outcomes. Do not alter unrelated Wonder effects.
- Rare Boost affects Strange Egg appearance only; Mimic Boost changes incubation only (§5.2). Single selected boost prevents stacking.

### 5.5 Other encounter/loot verification (unchanged approved rules)

- Shiny: base ordinary 1/500; source review reported Shimmer denominators 400/300/200/100 for successive charm tiers. Add earned points to eligible actual shiny encounter rolls, cap 100%. No effect on forced variants, unsupported enemies, nonbattle shiny-item/hatching rolls, or Peepers' own boost selection weights. Verify custom variant paths and effective charm values. Earlier percentages were examples conditional on these denominators, not universal rates.
- Loot: existing random eligible battle items/cards/bonus-chest loot/boss-exclusive random rewards only, additive once per eligible probability, cap 100%, no new opportunities, guaranteed quantities or rarity changes. Example source review: ordinary item 38%, eligible card 6%, boss/uncommon 18%, subsequent shiny card 20%; guaranteed first shiny card/boss item remains guaranteed, not duplicated. Inspect actual context and modifiers before applying. No change to chest spawn, minigame reward system, normal EXP/Coin, rarity weights or exclusive eligibility. No silent broadening to every minigame drop.
- Encounter plans: stage plans generated in advance, Endless selection on demand. Coordinate approved live strength and boost lifecycle at legitimate generation/commit boundaries, do not retroactively reroll committed encounters. Exact commit boundary and preservation of future uncommitted stage slots require implementation design and tests, not a new roll on refresh.

## 6. Sock Gremlin and Bownny — all-OC wardrobe compatibility

### 6.1 Explicit user approval

Remove Miko-only restriction for both encounters; allow all playable OCs to encounter them. Generate fashion challenges from the participating OC's owned, compatible clothing/accessories, with achievable requested combinations; safely skip an opportunity if no valid challenge can be generated, without disturbing unrelated encounter mechanics. Preserve original artwork, dialogue, minigame mechanics, rewards, cooldown, Trading Cards, pity counters and selection weights. Include both eligible wanderers in expanded Rare Boost. This does not create a separate new wardrobe, extra fashion rewards or allow Peepers to assist other OCs.

### 6.2 Actual source findings

Both use shared fashion minigame and shared reward handler. Direct reinspection in addendum pass confirmed:

| File | Observed dependency |
|---|---|
| `duck-quest/js/gimmick-encounters-v288.js:359` | Pool filter excludes both unless activeCharacterId is miko; cooldown set before selection. |
| `duck-quest/js/sock-gremlin-v297.js:16–21` | Additional Miko-only guard, Miko Closet references, challenge start. One menu string uses literal interpolation syntax in double quotes; preserve intended text rather than showing literal code. |
| `sock-gremlin-fashion-v297.js:40–62` | Universal loadout `.miko`, Miko unlock list, MIKO_CLOSET group-specific generation, Miko outfit IDs, fallback adds style tags even when not achievable. |
| `sock-gremlin-fashion-v297.js:63–80` | Miko heading and forced selectedCharacter, Miko outfit snapshot and return navigation; minigame close control hidden. |
| `duck-quest/js/sock-gremlin-v297.js:26–38,47–56` | Reward and judged status, `rewardGranted`, Miko-specific judge text and fallback active character, Buddy Pon interface. |

Earlier read-only review also identified `sock-gremlin-fashion-fix-v312.js:42–172` Miko-only temporary isolation/recovery, including potential reset on reinitialization; `app.js:4854–4863,5048–5066,6447–6580,7238–7259` existing wardrobe access and visible outfit layers; `universal-clothing-v311.js:339–351,597–628` compatibility/rendering branches; `special-catch-v298.js:11–61` transient catch attempt state. Revalidate all effective later wrappers before edits. Do not treat static inspection as runtime proof.

### 6.3 Implementation requirements and proposals

- Generalize by stable participating OC ID, not selected Home Hub character at a later time. Use existing wardrobe accessors for Peep, Miko, Io, Miho, Annika, Angel, Shiyu, Momoko; support other OCs when existing compatible Closet exists. Playable humanoid NPCs without a usable Closet follow safe insufficient-wardrobe fallback, not accidental substitution with Peep/Miko or a new unsupported Closet. No new lore restriction. Verify actual availability.
- Before selecting eligible fashion gimmicks, validate at least one achievable combination of **three distinct existing style tags** from owned usable compatible outfit options (starter/unlocked character clothing, valid universal copies and accessories). No purchase requirement, no imaginary borrowed or locked garments, no fallback inserting unsupported prompt tags. Respect slots, one-piece dress visibility, mutually exclusive choices, layering and ownership. Select only valid sets using existing style-selection conventions where possible; no new style category. If none, omit fashion encounters from that opportunity without consuming cooldown or impacting unrelated selection. This preselection validation is the prior review's engineering interpretation of the approved safe fallback. Validate again if needed without rerolling committed challenge; handle stale/invalid state safely.
- Existing style categories are **thirteen**, not fourteen: Cozy, Casual, Fancy, Cool, Cute, Romantic, Sporty, Dark, Classic, Accessorized, Formal, Bright, Silly (`TAG_LABELS`, source line 6). Complete style-tag mapping for non-Miko clothing remains implementation work; don't invent mappings as finalized user choices. Preserve current tags and existing minigame scoring, evaluate actual effective worn items, not remembered hidden clothing (e.g. top/skirt suppressed by a dress). Verify universal clothing copy/family compatibility including newer OCs and exact visible layer rules; no new universal unlock or asset.
- Challenge uses three prompts; actual matches scored with original minimum one heart and max three hearts. Keep existing banner, judging flow, original artwork and button “Done! Judge My Outfit ♡”. Replace Miko-specific references with actual participant name and corresponding appropriate grammatical reference only where necessary; preserve original lines, wanderer identity, dialogue tone and UI otherwise. Do not rewrite unrelated dialogues or change rewards. Source uses “Dress Miko to match all 3 prompts!”; dynamic owner version is necessary. Correct literal interpolation bug as part of identity substitution, not a redesign.
- Snapshot original participating OC everyday outfit and universal loadout plus previous selected Home Hub character; use isolated saved temporary outfit during challenge. Refresh/close/reopen restores the same temporary outfit and prompts, not reset them. Judging evaluates temp outfit and persists result before restoring exact everyday appearance and previous Hub character; other OC appearances unchanged. Preserve legacy Miko recovery for old affected saves. Restore correct saved adventuring OC, run, encounter, effects, companion selection/cooldown and progression on return; no fallback to wrong OC. Treat cross-module navigation as continuation, not new adventure.
- Reward result, consumption of any Buddy Pon, catch result/attempt and continuation must be idempotent. Preserve original minigame rewards/odds, reward source and catch rules. Save reward identity and original outcome before showing; no repeated payout, catch reroll/free attempts or lost rewards on refresh. Protect existing pity counters, including other gimmicks; prior review did not find a separate fashion-specific pity counter in shared reward function, so don't invent one. This requirement does not add fashion minigame rewards to ordinary victorious-battle companion eligibility.

### 6.4 Existing fashion reward reference (SOURCE; unchanged, not a new reward design)

| Hearts | Rating | Normal Coins | Normal universal clothing chance | Normal Rare card chance | EXP candy |
|---:|---|---:|---:|---:|---|
| 1 | Cute Try! | 30–50 | 10% | 4% | None in listed score branch |
| 2 | Stylish! | 70–100 | 22% | 12% | 35% Small |
| 3 | PERFECT! | 130–170 | 40% | 30% | Guaranteed, 80% Small/20% Large |

Shiny wanderer: existing rounded 1.5× Coins, +15 pp clothing (existing .80 cap), +20 pp card (existing .75 cap); actual item availability gates and original reward pool unchanged. Separate `r-bownny` and `r-sock-gremlin` card IDs, original normal/shiny appearance and Buddy Pon opportunity. Use existing shared Coins balance. Original reward handler, not this table alone, is authoritative for all reward details and conditional branches. No new payout, probability change, or reroll. `rewardGranted` is useful existing guard but not sufficient alone to protect separate catch state across refresh.

