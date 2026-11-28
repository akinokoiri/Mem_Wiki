### Working in Beast Form {#兽化工作效果}

- While in [兽化], you can perform **`Chop / Mine / Hammer / Dig`** barehanded.
- Each `Chop / Mine / Hammer` swing works at **40%** of normal effectiveness, independent of action frequency.
- Every successful work action consumes `Hunger`; canceled or unsuccessful chops, mines, and hammers do not cost Hunger.
- Chop: <DST icon="hunger">-0.05</DST>; Mine/Hammer: <DST icon="hunger">-0.25</DST>; Dig: <DST icon="hunger">-1</DST>.
- `Chop / Mine / Hammer` executes at a fixed **7-frame** interval (about **4.3 actions/sec**), unaffected by Classic/Modern combat mode.
- Moving can cancel the current animation, but cannot bypass the **7-frame** interval to speed up work.
- `Dig` remains a separate **2.0-second** action and does not use this cadence; picking and collecting are also unaffected.
- Holding Space prioritizes closer Chop, Mine, and Hammer targets within **3 units** (or **two units** while walking with directional controls), preventing farther pick-up or harvest targets from blocking work; ties keep vanilla priority.

### Commanding the Body to Work in Beast Form {#兽化指挥身体工作}

- While simultaneously in [兽化] and [分头行动] (*excluding the special Hands-On detachment*), you can command your body to work.
- Hovering over a workable entity shows [去把这个当目标！].
- Executing it orders the body to perform the matching job.
- The body can perform **`Pick / Collect / Dig / Chop / Mine / Hammer`** tasks.
- The body's `Chop / Mine / Hammer` uses the same cadence as your main body; it is unaffected by Classic/Modern combat mode and cannot be accelerated by canceling. Digging, picking, and collecting use their own cadences.
- Once ordered, it performs the same job on **matching** entities within range.
- While the body is working, right-click yourself with [别捣鼓了，回来！] to cancel its task.
- For commanded work, the body's **maximum operating radius** scaled by the player's `Sanity` is **twice** the default.

### Faster Jumps {#跳跃加速}

- [跳跃] airtime is reduced by **40%**; flight speed for the same distance increases accordingly.
- This also shortens the super-armor window, but makes [跳跃] much more agile.
- Over certain distances, leaping takes less time than running by holding `W`.

### Food Hole Duration {#土坑持续时间}

- Holes dug with [藏食物] last up to 2 days instead of 1 day.
- Does not affect holes dug before learning this skill.
