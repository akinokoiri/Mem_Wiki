### Orbiting Search & Collision Effects {#操作与环绕鬼火}

- Press the default key <kbd>G</kbd> to toggle **4** orbiting [鬼火] around yourself (rebindable under `ESC → Options → Mangem Mod Settings`).
- **Dynamic orbit search**: automatically scans for enemies within **14 units** and expands or contracts its orbit between **2.5 and 10 units** to ram the nearest target; the same orbit ring can hit a given target at most once every **0.5 seconds**.
- **Damage, detonation & slow**: each collision deals **10 damage** by default (scales with the "Ghost Fire Base Damage" server setting), **detonates** [魂魄刻印] on the target, and slows its movement speed by **10%** for **5 seconds** (stacking up to **4** times for **40%** slow).
- **Soul cost**: requires **≥ 5** current [灵魂值] to activate and immediately spends **1**; while active, <StatRate stat="soul">Soul drains <strong>0.5</strong> points per second</StatRate> by default, and each collision hit costs another **0.5** (both can be adjusted in [Server Settings](/en/mechanics/settings#灵魂与刻印) down to **0**; turns off automatically if Soul hits zero).
- **Dual rings in Head Out**: during [分头行动] or [身体力行], your head and body each gain **4** orbiting [鬼火]; per-second upkeep stays unchanged, while per-collision damage and collision Soul cost are each **halved**.



<MediaCard
  src="/box_sxlh.webp"
  caption="Maximum orbit radius of Soulfire Orbit"
  width="100%"
  :intrinsic-width="960"
  :intrinsic-height="498"
/>
