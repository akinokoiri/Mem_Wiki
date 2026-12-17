<div class="rich-text">

[魂魄逸散] provides hit protection, a [鬼火] counterattack after losing Soul, and a special [分头行动] — [身体力行]. During Hands-On, **the player controls the body while the head stays in place as a follower**; many combat, equipment, and range rules change accordingly.

### Protection after Taking a Hit {#受击保护}

While this skill is active, the headless body in [分头行动] or [身体力行] opens a **1-second** protection window upon taking the first hit (hits on the stationary head do not apply). **The first hit is not reduced**, while subsequent hits during the window take **80%** less damage.

Hits during the window do not extend that second; only a new hit after the window ends starts the next protection window. This effect applies to body damage converted into [灵魂值] loss.

### Ghost Fire Counterattack after Soul Loss {#损失灵魂后的鬼火反击}

While this skill is active, every actual point of [灵魂值] spent or lost from abilities or hits is accumulated. Once the total reaches **30 points**, the next attack landed **by the character you control directly** (including the body during [身体力行], excluding the auto-fighting body during standard [分头行动]) fires a [鬼火] at that target (area attacks trigger only on the first target hit).

- Only **one** counterattack is stored at a time; losing more Soul does not bank multiple shots.
- Firing resets the accumulated total to zero, including any amount beyond 30.
- Splash targets of the same area attack do not each trigger an extra Ghost Fire.

### Hands-On {#意识转移}

Right-click yourself with [身体力行] to leave your head behind and pilot the headless body directly (see [Equipment: Head Out](/en/mechanics/equipment#head-out) for shared detachment and gear-transfer rules).

#### Activation & Ongoing Costs {#开启与持续消耗}

- Activation requires current [灵魂值] **≥ 15** and immediately costs **10** Soul and **5** Hunger.
- By default, <StatRate stat="soul">Soul drains <strong>0.5</strong> per second</StatRate> (adjustable in [Server Settings: Head Out Drain Rate](/en/mechanics/settings#灵魂与刻印); can be set to **0**), and all [灵魂值] recovery received during the state is halved.
- <StatRate stat="sanity">Sanity drops <strong>60</strong> points per minute</StatRate> (**1** point per second); the grounded head's positive Sanity aura offsets this drain within **10 units**, leaving nearly zero loss up close and approaching **60** points per minute farther away.
- You cannot mount creatures during Hands-On; [怨灵光轮] is automatically hidden while active.

#### Head & Body Roles {#头部与身体的分工}

<ComparisonTable labelId="头部与身体的分工">

| Aspect | Body (Player) | Head (Follower) |
| --- | --- | --- |
| Control & movement | Controlled by the player | Stays in place; cannot move or attack |
| Taking damage | Does not lose Health directly; damage deducts the player's [灵魂值] and benefits from the hit protection above | All damage transfers to the player's Health; the head itself takes no direct HP loss |
| Headgear & collar | Headgear and your equipped [封印项圈] transfer to the grounded head; clicking the collar-slot button with an empty cursor unequips remotely, while **clicking with a held collar swaps collars directly** (Sanity-draining Soul recovery on [恐惧具象·封印项圈] pauses during Hands-On) | Wears your headgear and [封印项圈] on your behalf; as long as the collar remains equipped, you do not enter [怨灵] |
| Gear & form effects | Keeps hand and body gear; on reattach or full death, gear held by the head returns to its matching empty slot first | Fully inherits Mangem's form effects, such as [兽化] damage reduction and [怨灵] incoming-damage multiplier |
| Eating & speech | The headless body cannot eat directly and does not speak character lines | You can feed the stationary head directly (counts as the player eating with no eating animation lock) |

</ComparisonTable>

#### Distance Thresholds & Shadow Watchers {#距离阈值与暗影观察者}

- **Distance < 8 units**: no distance-based [暗影观察者] interference.
- **Distance 8–20 units**: distance interference grows stronger with distance, peaking at 20–25 units; when active alongside Wraith heartbeat interference, the stronger effect is shown.
- **Distance > 25 units**: **forced reattach** with a 10-point grogginess penalty.

#### The Body's Combat Rules {#身体的战斗规则}

- The body **cannot be hit-stunned**, and its **physical damage** multiplier is halved from your current character multiplier (for example, human form outside Wraith Mode drops from **0.5×** to **0.25×**, and Beast Form outside Wraith Mode drops from **1.0×** to **0.5×**; planar damage is unaffected).
- Beast Form unarmed attacks use [the player's attack cadence](/en/mechanics/core#beast-combat) rather than the body's auto-attack cadence from normal Head Out; barehanded work uses [Beastly Constitution's work cadence](/en/mechanics/skilltree#mem_skill_instinct_beastly).
- Hitting a primary target deals equal splash damage to surrounding enemies (sparing allies; splash radius locks to your attack hit range upon entering [身体力行]: **2.0 units** in human form, or **2.6 units** in Classic mode / **2.1 units** in Modern mode for unarmed Beast Form).
- When hitting multiple targets, the number receiving special effects is capped by [Body: Effect Limit](/en/mechanics/settings#灵魂与刻印) (default 1; for example, set to 3, hitting 5 targets applies [魂魄刻印] to only 3 of them).
- The body's [嘲讽] range is halved (from **20 units** to **10 units** without [幽灵体质], or from **8 units** to **4 units** with [幽灵体质]; standard [分头行动] shares the same halving).

#### Detection Range & Vision {#察觉范围与视野}

- Enemy detection range against the body shrinks to **8 units**, and further to **4.8 units** in [捕猎姿态]. For comparison, a `Clockwork Bishop` looks for targets within 12 units.
- After learning [幽灵体质], the detached body's detection range shrinks to **5 units**, and further to **3 units** (×**60%**) in [捕猎姿态].
- While **out of combat**, the head is not detected by any creature. If either head or body enters combat, both count as in combat.

#### Ending & Reattaching {#结束与合体}

Right-click the **grounded head** or press the [灵魂出窍] key (default <kbd>C</kbd>) to end [身体力行] and reattach.

- **Voluntary safe reattachment**: costs **10** [灵魂值]; you must have more than **10** Soul before acting (so Soul remains positive after paying) to panic panicable creatures within **10 units** for **3 seconds** on reattach.
- **Forced reattachment penalty**: acting with **10** or less Soul (under **10** spends no Soul; an exact **10** empties Soul first), running out of Soul, exceeding **25 units** between head and body, or an ordinary disconnect triggers forced reattachment and inflicts **10 grogginess**.
- **Stacks & gear return**: remaining [闪萤] stacks merge back onto the main body on reattach, and gear held by the head returns automatically.

### Calculating the Awakening Condition {#觉醒条件的计算}

When [技能局内觉醒] is enabled, you must lose Soul equal to your **current maximum Soul** within **5 seconds**.

Max-Soul penalties such as [灵魂裂痕] or [灵魂震荡] lower the actual amount required. For example, with a base cap of 100 and a 25% reduction, losing **75 points** within 5 seconds satisfies the condition.

</div>
