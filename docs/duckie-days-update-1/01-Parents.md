# Minako and Osamu • Parent profiles

Only active Momoko can discover these encounters in any eligible world. Use the existing Demon-style discovery flow. Each parent’s first completed ordinary encounter permanently opens that parent in both Task Buddy and Bao Café. Use the existing safe completion point. Store independent identities, Happiness, gifts, discovery and order preferences. Completing one parent never unlocks the other. Preserve existing generic playable-character rules separately. Do not impose a ten-interaction wait on the two profile unlocks.

Keep the Task Buddy color duck, the collectible Minako or Osamu Duck and the companion unlock distinct. The parents receive only Task Buddy items and Task Buddy duck colors. Companion gifting uses its own approved inventory rules. Loading a card from a pack, owning an outfit or selecting a duck must never count as meeting a parent.

The following parent scripts and expressions apply to this update. Ordinarily use the available idle pair. Show an assigned expression for its line and return to idle afterward. Preserve original art, relative scale and orientation. Do not invent an extra greeting or substitute another relative’s dialogue.

## 3. Momoko — Minako and Osamu ordinary family encounters (APPROVED)

### 3.1 Selection and progression

Both parents join the existing shared ordinary loved-one encounter pool for Momoko in all existing eligible worlds. Use the established shared 5% encounter opportunity and existing Red Thread 3× targeting benefit; do not introduce two extra independent 5% parent appearance rolls or blanket 15% shared chance. Equal baseline weight for discovered/undiscovered eligible characters; select parent identity before selecting a scene. Preserve unrelated existing focus/target modifiers and encounters. Moriko and existing loved ones remain unchanged. Mandatory boss encounters protected.

For each parent separately, first ordinary reunion occurs once, then on completed ordinary repeats: randomly select the first repeat from the two scripts (equal baseline); subsequently alternate between those scripts. Save sequence per parent. A special introduction does not advance or reset either ordinary repeat sequence. No rerolling committed encounters on refresh/re-entry. The special introduction is independently eligible with 5% chance after that parent's first completed reunion, once per subsequent eligible encounter while corresponding companion still locked. Independent parents and unlock flags; never replaces/interrupts a mandatory boss. Keep ordinary first reunion distinct from companion introduction.

**SOURCE:** `love-interests-v326.js:1593` currently exposes only Momoko/Moriko scene IDs; `:1639–1655` Red Thread target weighting multiplies targeted scene weight by 3 and combines existing focus weighting. The 5% shared roll and the 3× target benefit are distinct. Implementation must map target identity to the selected parent appropriately and avoid multiplying scene weights by the number of available scripts. Do not treat current generic hyphenated pair-scene logic as sufficient parent registration.

### 3.2 Minako — first reunion: One More Hug!

| # | Speaker | Expression | Exact dialogue |
|---|---|---|---|
| 1 | Minako | Happy | Momo! Hello, dearie, how are you? |
| 2 | Momoko | Idle | Mom. Hey, is Dad here? |
| 3 | Minako | Happy | He's around somewhere. I'm sure he'd be happy to see you! Come hug your mother! |
| 4 | Momoko | Happy | Of course, mom... I missed you. |
| 5 | Minako | Happy | I missed you too! You're always welcome to come visit! Or even stay with us! |
| 6 | Momoko | Idle | I appreciate it. Can you make me some lunch? I'm hungry. |
| 7 | Minako | Happy | I am too, let's ask your dad to make us lunch so we can chit-chat! |
| 8 | Momoko | Happy | That works too. Sounds good! |

### 3.3 Minako — ordinary repeat 1

| # | Speaker | Expression | Exact dialogue |
|---|---|---|---|
| 1 | Minako | Happy | Momo! Have you been eating well? You're not skipping meals, are you? |
| 2 | Momoko | Idle | I'm eating just fine, Mom. |
| 3 | Minako | Happy | Good! Come by sometime and I'll have your papa make you something yummy! |
| 4 | Momoko | Happy | Hehe, you know I won't say no to that. |

### 3.4 Minako — ordinary repeat 2

| # | Speaker | Expression | Exact dialogue |
|---|---|---|---|
| 1 | Minako | Happy | Oh! There's my darling little girl! Come give me a hug! |
| 2 | Momoko | Idle | Mom... I'm not that little anymore. |
| 3 | Minako | Happy | You'll always be my little Momo, no matter how old you get! |
| 4 | Momoko | Happy | Hehe... Fine, come here. |

### 3.5 Osamu — first reunion: Daddy's Little Girl

| # | Speaker | Expression | Exact dialogue |
|---|---|---|---|
| 1 | Osamu | Idle | Ah, Momoko. There you are, sweetheart. How's my little girl doing? |
| 2 | Momoko | Happy | Dad! I'm good. I was hoping I'd run into you! |
| 3 | Osamu | Happy | Is that so? Well, I'm always happy to see my daughter. Come here. |
| 4 | Momoko | Happy | Hehe... I missed you, Dad. |
| 5 | Osamu | Happy | I missed you too, sweetheart. Have you been taking good care of yourself? |
| 6 | Momoko | Idle | Mhm! Oh, by the way... Mom said you could make us lunch. |
| 7 | Osamu | Happy | Haha! Did she now? Well, I suppose I can't say no, let's see if any of your other siblings are hungry, too. |
| 8 | Momoko | Happy | Yay! Thanks, Dad! Love you! |

### 3.6 Osamu — ordinary repeat 1

| # | Speaker | Expression | Exact dialogue |
|---|---|---|---|
| 1 | Osamu | Happy | Ah, sweetheart! Have you been staying out of trouble? |
| 2 | Momoko | Idle | Mostly. |
| 3 | Osamu | Idle | Mostly? Should I be worried? |
| 4 | Momoko | Happy | I'm kidding, Papa. I'm fine! |

### 3.7 Osamu — ordinary repeat 2

| # | Speaker | Expression | Exact dialogue |
|---|---|---|---|
| 1 | Momoko | Happy | Papa! What are you making for dinner tonight? |
| 2 | Osamu | Happy | Oh? Is there something my little girl wants to eat? |
| 3 | Momoko | Idle | Anything you make is good. Can I come over? |
| 4 | Osamu | Happy | Of course, sweetheart. You never have to ask. |

Preserve every word, punctuation and expression; do not restore the removed “Hehe” in Osamu repeat 1 line 4. Use existing Next/Finish scene controls and timing; only the current speaker displays assigned expression, other remains original idle; return both to idle on completion. For introductions retain their separately approved 500ms idle pause and welcome popup. Exact introduction scripts and other original unlock text reproduced in Appendix A from baseline §§3.1–3.6; no rewriting.

### 3.8 First and repeat rewards

| Parent | First completed ordinary reunion (once) | Each completed ordinary repeat | Special introduction (once) |
|---|---|---|---|
| Minako | Unlock Minako Duck, ensure at least one owned copy; unlock complete Momoko Yukata, Hairpin, Sandals; one Minako Rare Trading Card | +1 Minako Duck and +1 Minako Rare Trading Card | Permanent Para-Para unlock ONLY |
| Osamu | Unlock Osamu Duck, ensure at least one owned copy; unlock complete Momoko Sweater, Shorts; one Osamu Rare Trading Card | +1 Osamu Duck and +1 Osamu Rare Trading Card | Permanent Renji unlock ONLY |

- First duck/outfit ownership grants are nonduplicating unlocks; first Rare card is one copy even if already obtained via another source. Do not grant outfits on repeats; no auto-equip, no unrelated OC wardrobe changes. Ordinary rewards use existing OBTAINED presentation with Continue. All reward state, discovery/completion and sequence advancement persist exactly once. No grant on partial/abandoned dialogue; preserve pending scene and resolve correctly on resume.
- Special introductions grant only permanent companion unlock. No additional parent Duck, Trading Card, outfit pieces or ordinary OBTAINED popup; no advancement of ordinary repeat sequence. Use their existing universal pink welcome popup, no auto-placement, resume same adventure. Independently track introduction completion and companion unlock.
- Register `Minako` and `Osamu` as independent **Rare** Trading Cards, one rarity only each, original idle artwork, existing card template and duplicate collection mechanics. No alternate rarities. Both are eligible for all existing normal acquisition sources for eligible Rare cards, including random packs and rotating daily Card Shop. Preserve rarity probabilities, unrelated eligibility, prices, shop refresh rules and quantity mechanics.

### 3.9 Original asset mapping and scene positioning

| Asset purpose | Exact basename |
|---|---|
| Momoko scene expressions | `Momoko-sprite-idle-1.png`, `Momoko-sprite-happy.png` |
| Minako expressions and idle card art | `Minako-idle-1.png`, `Minako-happy.png` |
| Osamu expressions and idle card art | `Osamu-idle-1.png`, `Osamu-happy.png` |
| Ducks | `Minako-duck.png`, `Osamu-duck.png` |
| Minako outfit components | `Momoko-Minako-outfit-yukata.png`, `Momoko-Minako-outfit-hairpin.png`, `Momoko-Minako-outfit-sandals.png` |
| Osamu outfit components | `Momoko-outfit-Osamu-sweater.png`, `Momoko-outfit-Osamu-shorts.png` |
| Outfit references (not wearable substitutes) | `Momoko-Minako-outfit-reference.png`, `Momoko-outfit-Osamu-Reference.png` |

APPROVED: common source-pixel scale without individual enlargement/stretching; natural relative heights; Momoko left, parent right, existing facing conventions; visible feet on appropriate existing battlefield floor with transparent-padding compensation as needed. Applies to all first/repeat reunions and both introduction scenes. Correct sizing CSS override **only for the new parent scenes**, preserve unrelated encounter rendering. No arbitrary universal floor offset. Verify all eligible worlds, responsive widths and original expressions. Cleanup temporary sprites after completion without modifying permanent art.

Earlier original-art comparison measured Momoko canvas 75×96 (visible height 86px), Minako 71×96 (79px), Osamu 67×102 (94px). Minako naturally shorter, Osamu taller. Illustrations `sprite_orientation_check.png`, `parent_sprite_position_comparison.png` and `meadow_floor_reference.png` are static comparisons, not approved universal CSS coordinates. Source touchpoints: `love-interests-v326.js:1241–1279` sizing/adjustments; `love-interests-v252.css` `width:auto!important`/`height:auto!important` override; `fixes-v290.css` existing facing flip. Confirm actual effective scale and padding for each frame. No independent parent enlargement permitted.

**VERIFY:** generic playable-NPC 10-interaction progression should remain intact wherever already applicable. The recovered explicit parent approvals do not establish a new separate parent playable-unlock rule or whether special introductions count toward it. Check original requirements and existing parent/NPC progression conventions; do not silently award or suppress new playable characters, or count a refresh as an interaction. Existing unrelated NPC unlocks must be unaffected.

