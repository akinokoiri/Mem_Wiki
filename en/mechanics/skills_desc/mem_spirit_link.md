<div class="rich-text">

[魂魄逸散] provides hit protection, a [鬼火] counterattack after losing Soul, and a special [分头行动] — [身体力行]. During Hands-On, **the player controls the body while the head stays in place as a follower**; many combat, equipment, and range rules change accordingly.

### Protection after Taking a Hit {#受击保护}

While this skill is active, the detached body in [分头行动] and the player in [身体力行] open a **1-second** protection window upon taking the first hit. **The first hit is not reduced**, while subsequent hits during the window take **80%** less damage.

Hits during the window do not extend that second; only a new hit after the window ends starts the next protection window. This effect applies to body damage converted into [灵魂值] loss.

### Ghost Fire Counterattack after Soul Loss {#损失灵魂后的鬼火反击}

While this skill is active, every actual point of [灵魂值] lost is accumulated. Once the total reaches **30 points**, your next attack hitting its primary target fires a [鬼火] at it.

- Only **one** counterattack is stored at a time; losing more Soul does not bank multiple shots.
- Firing resets the accumulated total to zero, including any amount beyond 30.
- Splash targets of the same area attack do not each trigger an extra Ghost Fire.

### Hands-On {#意识转移}

Use [身体力行] on yourself to separate your body and head. Like normal [分头行动], it reclaims [闪萤] on reattach and automatically reattaches and returns gear on disconnect (ordinary disconnects resolve as forced/imperfect reattaches), except you control the **body**.

#### Activation & Ongoing Costs {#开启与持续消耗}

- Activation requires current [灵魂值] **≥ 15** and immediately costs <DST icon="soul">10 Soul</DST> and <DST icon="hunger">5 Hunger</DST>.
- By default drains <DST icon="soul">0.5 Soul</DST> per second (adjustable in [Server Settings: Head Out Drain Rate](/en/mechanics/settings#灵魂与刻印); can be set to 0); also applies a **−60 Sanity/min (−1/s)** continuous modifier offset by a positive sanity aura from the grounded head within **10 units** (nearly lossless up close, approaching −60/min the farther away you move). All [灵魂值] recovery received during the state is halved.
- You cannot mount creatures during Hands-On; [怨灵光轮] is automatically hidden while active.

#### Head & Body Roles {#头部与身体的分工}

<ComparisonTable labelId="头部与身体的分工">

| Aspect | Body (Player) | Head (Follower) |
| --- | --- | --- |
| Control & movement | Controlled by the player | Stays in place; cannot move or attack |
| Taking damage | Does not lose `Health` directly; damage deducts the player's [灵魂值] and benefits from the hit protection above | All damage transfers to the player's `Health`; the head itself takes no direct HP loss |
| Headgear & collar | Native and supported headgear extensions plus the worn [封印项圈] transfer to the grounded head; clicking the player's collar-slot button with an empty cursor unequips remotely, while **clicking with a held collar swaps collars directly** (passive Soul regen on [恐惧具象·封印项圈] pauses during Hands-On) | Holds the player's native and supported headgear extensions plus the real collar; as long as the collar remains equipped, the player does not enter [怨灵] |
| Gear & form effects | Keeps hand and body gear; transferred gear returns to its original empty slot first on reattach or true death | Fully inherits Mangem's form effects, such as [兽化] damage reduction and [怨灵] incoming-damage multiplier |
| Eating & speech | The headless body cannot eat directly | You can feed the grounded head directly, counting as the player eating with no eating animation lock |

</ComparisonTable>

#### Distance Thresholds & Shadow Watchers {#距离阈值与暗影观察者}

- **Distance < 8 units**: no distance-based [暗影观察者] interference.
- **Distance 8–20 units**: distance interference grows stronger with distance, peaking at 20–25 units; when active alongside Wraith heartbeat interference, the stronger effect is shown.
- **Distance > 25 units**: **forced reattach** with a 10-point grogginess penalty.

#### The Body's Combat Rules {#身体的战斗规则}

- The body **cannot be hit-stunned**, and its attack multiplier is halved.
- Beast Form unarmed attacks use [the player's attack cadence](/en/mechanics/core#beast-combat) rather than the body's auto-attack cadence from normal Head Out; barehanded work uses [Beastly Constitution's work cadence](/en/mechanics/skilltree#mem_skill_instinct_beastly).
- Landing a hit creates a splash radius matching the hit range upon entering [身体力行] (**2.0 units** normally; in Beast Form unarmed, **2.6 units** in Classic mode / **2.1 units** in Modern mode); the primary target must be hit first for area damage to trigger.
- When hitting multiple targets, the number receiving special effects is capped by [Body: Effect Limit](/en/mechanics/settings#灵魂与刻印) (default 1; for example, set to 3, hitting 5 targets applies [魂魄刻印] to only 3 of them).
- The body's [嘲讽] range is halved.

#### Detection Range & Vision {#察觉范围与视野}

- Enemy detection range against the body shrinks to **8 units**, and further to **4.8 units** in [捕猎姿态]. For comparison, a `Clockwork Bishop` looks for targets within 12 units.
- After learning [幽灵体质], the detached body's detection range shrinks to **5 units** and still stacks with [捕猎姿态].
- While **out of combat**, the head is not detected by any creature. If either head or body enters combat, both count as in combat.

#### Ending & Reattaching {#结束与合体}

Right-click the **grounded head** or press the [灵魂出窍] key (default <kbd>C</kbd>) to end [身体力行] and reattach.

- Voluntary reattachment costs <DST icon="soul">10 Soul</DST>; Soul must remain positive after payment (i.e. **> 10** before acting) to panic nearby creatures; having **exactly 10** depletes it completely and triggers a Soul-depletion forced reattach first.
- Failing to pay Soul, spending an exact 10 Soul down to empty, exceeding **25 units** of distance, or running out of [灵魂值] forces reattachment with a **10-point grogginess** penalty.
- Remaining [闪萤] stacks on the duplicate merge back onto the main body on reattach; disconnecting or switching characters automatically reattaches and returns gear (ordinary disconnects resolve as forced/imperfect reattaches).

### Calculating the Awakening Condition {#觉醒条件的计算}

When [技能局内觉醒] is enabled, you must lose Soul equal to your **current maximum Soul** within **5 seconds**.

Max-Soul penalties such as [灵魂裂痕] or [灵魂震荡] lower the actual amount required. For example, with a base cap of 100 and a 25% reduction, losing **75 points** within 5 seconds satisfies the condition.

Type `/mem sd` or `/mem hpys` in-game to check your challenge progress.

</div>
