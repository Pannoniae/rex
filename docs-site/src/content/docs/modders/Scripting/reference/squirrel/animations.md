---
title: "animations"
description: "Script-registered battle animations: a packed motion (or a .cas clip), retimed, with combat parameters and optional select/hit hooks."
slug: modders/scripting/reference/squirrel/animations
titleCaseHeadings: false
---

**M2EX only.**

Script-registered battle animations: a packed motion (or a .cas clip), retimed, with combat parameters and optional select/hit hooks. Registrations take effect at the next battle start.

## Functions

### actions

```
animations.actions() -> array
```

Retired with Soldier Control (04/11): kept so old scripts load.

**Returns** `array` — Always empty.

### bones

```
animations.bones(skeleton: string) -> array
```

Bone names of a loaded rig in native index order; empty for an unknown rig.

| Parameter | Type | Description |
| --- | --- | --- |
| `skeleton` | `string` | Loaded skeleton name. |

**Returns** `array` — Bone names.

### callback

```
animations.callback(definition: table) -> bool
```

Register a hook function for select or hit fields. The function receives a context table (actor, target, tick, time, dt, phase, action, skeleton, unitType, unitCategory, targetUnitType, targetCategory, targetSkeleton, position, velocity, targetPosition, facing, a deterministic seed/random, and choices for select) and returns null to keep the native result, or a table: select {action, accept} where action is one of choices; hit {accept, damageMultiplier, knockbackMultiplier}. Hooks are stateless and may not change the game; keep any memory in your own tables keyed by actor. A hook that errors or returns invalid output is disabled for the rest of the battle.

| Parameter | Type | Description |
| --- | --- | --- |
| `definition` | `table` | module, name and the function under the key ["function"]. |

**Returns** `bool` — True on success.

### clips

```
animations.clips(skeleton: string) -> array
```

Animation names playable on a loaded rig: its packed animations and the registered animations built for it.

| Parameter | Type | Description |
| --- | --- | --- |
| `skeleton` | `string` | Loaded skeleton name. |

**Returns** `array` — Animation names.

### get

```
animations.get(id: string) -> any
```

A copy of a registered definition, or null.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Registered animation id. |

**Returns** `any` — Definition table, or null.

### list

```
animations.list() -> array
```

Registered animation ids in sorted order.

**Returns** `array` — Animation ids.

### register

```
animations.register(definition: table) -> table
```

Register a new animation. It is baked onto every loaded rig that has one of its sources at the next battle start; definitions that fail on a rig (missing .cas, bad impact frame) are reported in the log and skipped there. Fields: id (namespace:name, required); role (idle, move, attack, defend, death, missile, siege or other; default attack); source (a packed animation name from descr_skeleton) or sources (ordered alternatives, the first one a rig has is used); clip (optional .cas with the same bone hierarchy, replacing the source's keys; the source still supplies events and metadata); skeleton (restrict to one rig); impactFrame; impact [x,y,z]; tags (any of missile_release, direct_control_only, siege_attack, gate_attack, grab_victim, throw_victim, swimming, debug_melee_area, guard_shield, guard_weapon, guard_evade). The clip also inherits its source's own classification (attack direction, knockback, idle ...). Actor filter: unitType (EDU name), unitCategory (infantry, cavalry, siege, noncombatant, ship, handler, monster). Victim filter: targetUnitTypes, targetCategories (also building), targetSkeletons; empty lists allow any victim. Motion: playbackRate [0.1, 10], travelScale [0, 10], blendSeconds, turnDegreesPerSecond, acceleration, deceleration, interruptible, moveDuringAttack. Attack: selectionWeight, minRange, maxRange, directionDegrees, heightTolerance, activeBefore, activeAfter, damageMultiplier, knockbackMultiplier, splashRadius, splashBodyScale, splashFalloff, splashOrigin (impact or actor), splashForwardScale, meleeArea (a melee_aoe_* attribute replacing radial splash), contactReachScale, activeBeforeImpactFraction, respectsGuard, nonlethal, bodyStrike, maxStrikes, followUpTicks, followUpBlend, followUps, allowRepeatedFollowUp, followUpPoseCheck. Guard: guardRadius, guardDegrees. Third person: actionLabel, actionBinding. Hooks: select and hit, each {module, name} of a function registered with animations.callback.

| Parameter | Type | Description |
| --- | --- | --- |
| `definition` | `table` | The animation definition. |

**Returns** `table` — The stored definition.

### registerThirdPersonAttack

```
animations.registerThirdPersonAttack(animation: table, unitId: string, abilityName: string) -> table
```

Register a direct-control melee attack for one EDU unit type, shown in the third-person attack selector under abilityName. Same fields as register; role, unitType, actionLabel and the direct_control_only tag are set for you.

| Parameter | Type | Description |
| --- | --- | --- |
| `animation` | `table` | Animation definition. |
| `unitId` | `string` | Exact EDU unit type name. |
| `abilityName` | `string` | Visible name in the third-person attack selector. |

**Returns** `table` — The stored definition.

### remove

```
animations.remove(id: string) -> bool
```

Remove a registered animation from the next battle on.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Registered animation id. |

**Returns** `bool` — True on success; an unknown id throws.

### rigs

```
animations.rigs() -> array
```

Loaded skeleton names. Available once battle assets are loaded.

**Returns** `array` — Skeleton names.

### selectAction

```
animations.selectAction(id: string) -> bool
```

Retired with Soldier Control (04/11): kept so old scripts load. There is never a controlled actor, so it always throws.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | Registered animation id, or empty. |

**Returns** `bool` — Never returns; always throws.

### update

```
animations.update(definition: table) -> table
```

Change fields of a registered animation; omitted fields keep their values.

| Parameter | Type | Description |
| --- | --- | --- |
| `definition` | `table` | id plus the fields to change. |

**Returns** `table` — The stored definition.
