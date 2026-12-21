# Duckie Days • Update 1 • Companions, Minako and Osamu

## GitHub coding task

Implement the six companions and Momoko’s two parents in the existing Duckie Days game. Start by reading the repository instructions and tracing the real entry points. Compare the current branch with the requirements below. Reuse working code, complete missing paths, and add regression tests. Work on a development branch and present a reviewable diff. Leave deployment, live saves and Stage 3 activation untouched.

This is a portable task description. It does not depend on ChatGPT history, private links or a particular checkout. The optional ZIP contains the same requirements in smaller files, original art and three visual references. Extract it before use. If reading this as a single document, search for the numbered filenames. All text requirements are included here.

### Release boundary

| Include in Update 1 | Leave for Update 2 |
|---|---|
| Para-Para, Nemu-Nemu, Renji, Mimori, Mushi and Peepers | The 15 remaining new siblings and Travis |
| Minako and Osamu as independent discoverable NPCs, including Task Buddy and Bao Café profiles | Their wider family event pool, individual profiles, wardrobe rewards and new scenes |
| Two parent first reunions, four repeats, two special introductions, rewards and parent-specific progress | New shop gift suggestions and unapproved dialogue |
| Existing characters and encounter systems only where needed by the approved mechanics | Unrelated redesigns or changes to Moriko and existing romances |

Register each parent once. The later expansion must reuse those same identities, completion flags, inventory, cards, rewards and profile state. Family members mentioned in dialogue remain in the text. They do not need new registrations in this release.

### Read in this order

| File | Purpose |
|---|---|
| 01-Parents.md | Parent discovery, inventory boundaries, unlocks, exact six ordinary scripts and rewards |
| 02-Preferences.md | Confirmed parent gifts, duck colors and Bao Café choices |
| 03-Companions.md | Six profiles, gifting, art, all companion introductions, sibling events and hide-and-seek |
| 04-Combat.md | Ability math, encounter pools, Jackpot, fashion encounters, visuals and final overrides |
| 05-Saves-and-tests.md | Source map, transactions, test cases and historical verification issues |
| 06-Art.md | Source filenames and reference images |

**Precedence.** Apply this release boundary and the later playtest corrections below first. Within each file, final decisions override earlier specification text. Section numbers refer to the original baseline or final addendum. Historical observations, prototype details and unresolved questions are evidence only. Preserve every supplied spoken line, punctuation mark, speaker and expression. Do not improvise missing writing, preferences or art. The older assumption that the parents are prerequisites only is superseded. Both are now part of Update 1.

### Implementation and review sequence

1. **Inventory the branch.** Read local instructions, identify scripts loaded by the main game, Quest, Task Buddy iframe and Café, and locate existing definitions and tests. Report features as present, partial or missing. Compare file paths by function if names changed. Preserve the active branch and newer fixes. Do not install an old game archive over it.
2. **Protect saves first.** Exercise a pre-update fixture, a partially progressed fixture and a fresh profile. Preserve unrelated data, prior discovery, pending scenes and all balances. Plan for one durable commit per logical reward or gift. A failed write must not advance UI, consume inventory, reroll or duplicate a grant.
3. **Integrate the parents.** Register assets, exact scripts and rewards. Connect parent discovery to Task Buddy and Bao Café using existing NPC behavior. Reconcile earlier saves where a parent already met Momoko. Verify both parent chains independently before combining them.
4. **Integrate companion interactions.** Connect unlocks, inventory, placement, profiles, gifts, affection and reactions through the actual player menus. Verify starting and resuming all six paths.
5. **Integrate combat and rewards.** Trace the last active wrappers and real victory processing. Test deterministic outcomes at each tier, stacking order, rotation and interrupted victories. Preserve RNG order wherever no new approved roll applies.
6. **Verify and report.** Use existing repository commands and isolated test saves. Exercise actual browser flows where available. Report files changed, tests run and results, skipped tests, screenshots for visible changes, remaining inputs and any release blockers. A helper-only test does not prove the player can reach a feature.

### Acceptance checks specific to this release

- [ ] Fresh save has no locked companion silhouettes or prematurely available parents. Meeting one parent opens only that parent’s Task Buddy and Café profiles. The other remains undiscovered.
- [ ] An existing first-reunion completion restores missing profile access without replaying dialogue, regranting rewards or changing the next repeat.
- [ ] A targeted Red Thread encounter selects the parent before its script. Mandatory bosses remain protected. First meetings cannot yield special introductions. Repeats alternate independently around introductions.
- [ ] Check all 32 ordinary parent lines, 24 parent introduction lines and 16 Mushi lines, plus the separate sibling prompts, Peepers messages and welcome popups.
- [ ] Test all four Momoko companions together, Shiyu and Peep independently, and switching away and back. A cap on daily affection never limits lifetime eligibility.
- [ ] Verify both parent profiles against 02-Preferences.md, including the liked defaults and Café options. No Update 2 registrations, extra NPCs or new gift assets.
- [ ] Test interrupted dialogue, reload before and after reward acknowledgment, rejected saves, stale writes, and a repeated Room visit. Verify no duplicate currencies, cards, outfits, unlocks or pending rewards.

## Six unlock paths

| Companion | Owner and trigger | Ability pair |
|---|---|---|
| Para-Para | Momoko · After Minako’s completed first ordinary reunion, 5% per subsequent eligible Minako encounter while locked | Speed Boost (dodge) and Swift Momentum |
| Nemu-Nemu | Momoko · 50 eligible lifetime taps on placed Para-Para | Defense Boost and Sleep |
| Renji | Momoko · Same independent rule with Osamu, regardless of Para-Para | Attack Boost and Protective Counterattack |
| Mimori | Momoko · 50 eligible lifetime taps on placed Renji | Regeneration and Emergency Regeneration |
| Mushi | Shiyu · Maximum Task Buddy affection with Yukine and living together, either move-in direction | EXP Boost and EXP Sharing |
| Peepers | Peep · One 5% opportunity per eligible Duck Quest run, then three saved hide-and-seek discoveries at home | Lucky Boost and SUPER Lucky Jackpot |

The parent selection uses the existing shared encounter opportunity. The conditional introduction roll is separate. Preserve mandatory bosses. A companion introduction grants only the corresponding companion. Normal placement is manual. Sibling “Stay Here” is an explicit placement choice. Four companions can coexist for Momoko. Abilities require the right owner and placement.

## High-priority decisions

- Each companion has a separate 1,000 affection cap. Earn +1 on up to 25 eligible taps daily, resetting at local midnight. Continue counting lifetime taps beyond the daily allowance. A sibling can therefore arrive on day one.
- Gifts are unlimited, even at cap. Confirm 1–10 identical copies within stock. Consume once and apply Favorite +5, Neutral +2 or Dislike +0 per copy. Canceling consumes nothing. Preserve all six profiles in Part I §2.2.
- Tier starts are 0, 250, 500, 750 and 1,000. Use only the highest reached tier. Para-Para has dodge and Momentum. Renji has attack and counterattack. Discard the early reversed assignments and Confusion.
- Mimori recharges a spent emergency use on a successful boss victory only when active. Preserve readiness while inactive. No deferred notification on replacement.
- Determine Mushi’s sharing branch before awarding Shiyu’s normal battle EXP. Crossing the cap during the award retains the below-cap branch for that reward.
- Peepers has thirteen rotating boosts. Keep the unlock chance, rotation, individual bonus and 1% eligible Jackpot separate. Preserve pre-rotation eligibility, actual rewards and the pending celebration until Next. Restore a completed celebration without rerolling or replaying animation. Use the single shared coin balance.
- Preserve the final twelve-family shared Rare encounter budget, protected outcomes and compatible wardrobe checks. The all-OC Sock Gremlin and Bownny rules belong to that feature. No unrelated wardrobe redesign.

## Later playtest corrections

These replace conflicting earlier prototype or planning details. The Repair 06 notes and cumulative log are historical evidence. Recheck transfer to any newer build.

| Area | Direction to retain | Verification still needed |
|---|---|---|
| Mushi introduction | Present the original 16 lines inside the actual shared Task Buddy Room. Support either roommate direction, saved line, Finish, 500 ms transition, welcome and acknowledgment. Preserve existing unlocks. Placement remains in Shiyu’s Home Hub. | Start from a fresh eligible disposable save in each direction. Confirm no replay on an unlocked save. |
| Home Hub placement | Keep Nemu at her arrival anchor without exchanging places with Renji. Layer Mimori behind Nemu. Preserve full scale and existing residents where safe. | Reload, remove and replace in a full room and on short screens. |
| Peepers hunt | Use top-left furniture, near or behind the book, and Peep’s right foot. Keep click priority local to the small hunt target. | Final spot passed in player testing. Retest the other revised targets and absent furniture. |
| Combat graphics | Keep cards clear of Attack and special encounters. Retain approved Para-Para and Mimori crops. Repair 06 tightened Mushi’s combat crop from 310 to 255 source pixels. Keep the accepted bonus portrait unchanged. | Check the final Mushi crop and responsive fit in the actual game. |
| Companions button | Keep the menu accessible. Later custom button art remains deferred. | Do not infer approval of a replacement design. |

## Historical checkpoints • verify against the current branch

**R85 and cumulative Repair 06** are prototype and playtest references. Prior player checks covered the parent introductions, placement, taps, gift reactions and consumption, persistence after refresh, both sibling arrivals and four simultaneous companions. The player saw Swift Momentum ready. Earlier testing also reported Mushi EXP effects and Peepers progress. Those observations do not establish every probability or damage formula. Low Queen Bee damage alone was inconclusive. Repair 06 reported 984 passing assertions across 92 suites in that environment.

**Selective integration through S2AK** is the latest saved cumulative archive identified for this handoff. The approved base is v24.424. Stage 1 recorded 25 PNG additions, parent ducks, wardrobe and cards R-188/R-189, six ordinary parent scripts plus two introduction scripts, and the Lucky/Healthy chest art correction. Later work includes companion rules, state, Hub and Room modules and guarded shared-save changes. S2AK addresses returning from the Room without overwriting newer state. It reports 866 active checks and 52 syntax checks, with four historical comparison failures also present on S2AJ. These are different test suites from Repair 06. Browser activation remained off in this snapshot. Later unsaved work cannot be certified from this archive.

**Before release** — identify the current working tree and compare it with the saved checkpoint. Keep Stage 3 disabled pending separate authorization. Do not apply R85 wholesale to the original game. Establish which gameplay paths actually load in the candidate build. Verify new and existing saves, cancellation, interruption, repeated reloads, Room close and return, concurrent tabs, rejected writes, one-time scenes and rewards, combat ordering and mobile UI. Use disposable test saves only. Preserve existing gameplay outside approved changes. Historical test results have not been rerun for this documentation handoff.

## Controlling decisions from the final addendum

| Original section / earlier proposal | Final controlling rule in this addendum |
|---|---|
| §§8, 14: inactive Mimori boss recharge unresolved | Only active Mimori recharges at successful boss victory; inactive preserves readiness. |
| §§9, 14: Mushi cap-crossing unresolved | Branch by Shiyu's level before normal battle EXP. |
| §§9–10, 13, 14, 16: regular Coins distinguished from Pink Coins | Same shared `save.coins` / `hubSave.coins` balance, no separate wallet. |
| §§10.3–10.4, 14: Jackpot resume visual state unresolved | Persist pending celebration until Next; restore completed animation state. |
| §§3.1, 3.3, 13: parent ordinary encounters assumed | Implement the complete approved Minako/Osamu ordinary family encounters, their distinct rewards and introductions. |
| §2.1: original sketches not recovered, placement Yes/No, removal wording unknown | Original sketches recovered; exact placement Yes!/Cancel/X and removal Take a Nap/Stay Here/X approved. |
| §§2, 2.4, 14: original Home Hub scale/offset unknown | All six 100% authored scale; position-only collision handling. Earlier 80% proposal rejected. |
| §10.2: Egg Mimic source uncertain | A Strange Egg → non-shiny Rotten Egg incubation battle branch; protected shiny outcomes. |
| §10.2: rare-enemy pool unclear; later Porcupin-only or two-family pool | Final expanded shared bonus across twelve approved encounter families; earlier two-family-only scope superseded. |
| Earlier rare expansion retained Miko-exclusive Sock Gremlin/Bownny | All playable OCs with achievable owned compatible wardrobe; safe exclusion if no valid challenge. |
| Earlier possible two full Rare bonuses | Rejected; one shared additive budget, never a second full gimmick bonus. |
| Earlier technical assumption that a normal save can restore any battle | Source inspection shows full saved-run restoration is an engineering dependency, not an existing verified facility. |

Not superseded: Para-Para's Speed Boost + Swift Momentum (no ATK/Confusion); Renji's Attack Boost + Protective Counterattack (no independent Speed Boost); independent 25 daily affection taps resetting local midnight and lifetime taps never reset; all original five affection tiers; no milestone presents; gift favorites and unlimited gifting; all thirteen Peepers boosts; existing art, exact scripts, banner palettes and responsive behavior. All unrelated mechanics remain protected.

