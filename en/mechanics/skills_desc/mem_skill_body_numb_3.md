### Sanity Effects {#理智值效果}

- Reduces all continuous **Sanity auras** and [理智值修正] by **45%**; both **positive recovery and negative drain** are scaled down proportionally.
- For example, if a `Sanity aura` would change Sanity by **60** points per minute, Mangem's <StatRate stat="sanity">Sanity shifts <strong>33</strong> points per minute</StatRate>.
- Does not affect **instant Sanity changes** (such as eating dishes that restore Sanity immediately).

### Damage-Taken & Attack Multipliers {#承伤和攻击倍率效果}

- Raises the maximum low-Sanity attack and damage-taken multipliers in [怨灵] (at **0** Sanity) from **1.5×** to **1.95×** (interpolated linearly by missing Sanity ratio).
- For example, at **50%** Sanity, both multipliers rise from `1 + 0.5 × 0.5 = 1.25×` (unlearned) to `1 + 0.95 × 0.5 = 1.475×`.

### Interaction with Highly Flammable and Explosive {#与易燃易爆的联动}

This rank also increases [易燃易爆]'s meat-return chance per roll by **+5 percentage points**; all three ranks in the same branch count separately. See [易燃易爆] for the full corpse's six independent rolls, when the probability is recorded, and freshness.
