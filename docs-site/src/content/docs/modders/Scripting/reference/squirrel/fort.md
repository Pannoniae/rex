---
title: "Fort"
description: "A fort."
slug: modders/scripting/reference/squirrel/fort
titleCaseHeadings: false
---

A fort. Addressed by the tile it stands on - forts have no stable index.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `abandonmentTurns` (M2EX only) | `int`<br />read-only | Effective reset delay for the empty-fort countdown. |
| `abandonmentTurnsOverride` (M2EX only) | `int`<br />read/write | Reset policy for occupied forts: -1 uses campaign DB, 1..10000 sets a per-fort delay. Saved (M2, FORT v4). Resets the countdown if occupied; leaves an empty fort's saved countdown unchanged. |
| `army` | `Army?`<br />read/write | The garrison. |
| `characterCount` | `int`<br />read-only | Characters inside the fort. |
| `creatorCultureId` | `int`<br />read/write | Whose fort model is used. Writing it does what fort creation does: sets the culture, re-stamps the culture's fort description and pokes the aerial map for the fort's tile, so both renderers agree. |
| `creatorFactionId` | `int`<br />read/write | Who built the fort - read by the fort battle and the strat UI. This is NOT the owner; that is `owner`, and it is what the model is drawn for. |
| `destroyAfterTurns` (M2EX only) | `int`<br />read/write | Current empty-fort countdown (1..10000). Saved. Ignored for permanent forts or when native removal is disabled. |
| `displayName` | `string`<br />read-only | What the game calls this fort: the name it was given, or its region followed by the localised word Fort. Empty only if the fort has neither. |
| `fortificationLevel` | `int`<br />read/write | The fort's wall tier, -1 (none) to 4. Medieval II only. Read fresh wherever it is used: the battle's fortification plan, the siege holdout, the artillery breach test. |
| `fowVisible` | `bool`<br />read-only | Whether the map is drawing this fort right now - the same test the renderer uses. |
| `freeUpkeepSlots` (M2EX only) | `int`<br />read-only | Effective maximum free-upkeep slots; limited by actual garrison size. |
| `freeUpkeepSlotsOverride` (M2EX only) | `int`<br />read/write | Per-fort allowance of free-upkeep units. -1 uses native permanent/temporary setting, 0 disables, 1..1000 sets allowance. Saved (M2, FORT v4). |
| `gatesOpen` | `bool`<br />read/write | Whether the gates stand open at battle start. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `governor` | `Character?`<br />read-only | The garrison commander. |
| `holdoutTurns` | `int`<br />read-only | Nominal fort holdout: zero without a garrison. Base 3; on M2 fort_holdout_bonuses in descr_caps_ex adds wall tier + 1 and one turn per three commander piety points, unless holdoutTurnsOverride is set. RTW retains its original base 3. |
| `holdoutTurnsOverride` (M2EX only) | `int`<br />read/write | Nominal holdout for future sieges and the native pre-siege display. -1 uses the engine formula; 1..1000 overrides it. Does not change an active siege. Transient: reapply on load. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `initialSiegeDuration` (M2EX only) | `int`<br />read/write | Total duration of the active siege, including elapsed turns. Writable only during a siege: 1..1000 and greater than elapsed turns. Existing save field; does not change the elapsed clock or surrender flag. |
| `isHovered` | `bool`<br />read-only | Whether the cursor is currently over this fort (placeholder). |
| `isSelected` | `bool`<br />read-only | Whether this fort is the player's currently-selected one (placeholder). |
| `name` | `string`<br />read/write | Stored UTF-8 fort name; use fort for the native regional fallback. Saved. |
| `owner` | `Faction?`<br />read/write | Who holds the fort. Writing it runs the full residence transfer. |
| `permanent` (M2EX only) | `bool`<br />read/write | Permanent forts are exempt from native empty-fort removal. Saved. Also selects the native permanent-fort upkeep allowance. |
| `plagued` | `bool`<br />read/write | Whether the fort has the plague. Writing true infects it; writing false cures it the way the engine's own end-of-plague does, clearing the flag and plagueTurns together. |
| `plagueTurns` | `int`<br />read/write | Turns the plague has left to run here. The same GARRISON_RESIDENCE clock Settlement.plagueTurns reads; negatives are refused. |
| `readyToSurrender` | `bool`<br />read/write | Whether the garrison would surrender. The read is "no garrison OR this flag", and the flag is what you write - so setting it false does not stop an ungarrisoned fort reading as surrendering. |
| `rebelEntry` | `RebelFaction?`<br />read/write | The descr_rebel_factions entry a rebel-held fort carries - its localised name is the "(Brigands)" the map shows. Null when not rebel-held. |
| `regionId` | `int`<br />read-only | The region the fort is in. |
| `salliedOut` | `bool`<br />read/write | Whether the garrison already sallied this turn. |
| `siegeAttritionMultiplier` (M2EX only) | `float`<br />read/write | Scale the native per-turn siege garrison casualty percentage, 0..1. Zero disables it, 1 is native. Does not disable surrender, combat or other losses. Transient: reapply on load. |
| `siegeCount` | `int`<br />read-only | Armies besieging. |
| `siegeDuration` | `int`<br />read/write | How long the siege has run, in turns. A plain counter the end of round advances; negatives are refused. |
| `siegeTurnsRemaining` | `int`<br />read-only | Turns until the garrison surrenders - the counter the game prints, not a fresh recalculation. |
| `subFactionId` | `int`<br />read/write | The rebel sub-faction of the garrison. |
| `takenByCrusade` | `bool`<br />read-only | Taken by a crusade. Medieval II only. |
| `tradedFromId` | `int`<br />read/write | Faction id this fort was traded from, or -1 when it was not. An index past the last faction is refused. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `variant` (M2EX only) | `string`<br />read-only | Native package variant identifier. Read-only; changing package models live is not supported here. |
| `x` | `int`<br />read-only | The fort's tile x. |
| `y` | `int`<br />read-only | The fort's tile y. |

## Methods

### changeOwner

```
Fort.changeOwner(faction: Faction, convertGarrison: bool) -> bool
```

Hand the fort to another faction. The garrison always goes with it.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` |  |
| `convertGarrison` | `bool` | accepted and ignored. |

**Returns** `bool`

### characterAt

```
Fort.characterAt(index: int) -> Character?
```

A character inside, by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Character?`

### createGarrisonArmy

```
Fort.createGarrisonArmy() -> Army?
```

Return the existing garrison or create an empty one via the native engine. On Rome it only returns an existing one.

**Returns** `Army?` — null when the fort has no owner.

### infoVisibleTo

```
Fort.infoVisibleTo(faction: Faction, category: int) -> bool
```

Whether `faction` may see a category of this fort's info under the spying rules (owner sees all). `category` is an Enum.SpyInfo value - for a fort the ones that matter are numbers, experience, upgrades, stats, armyLoyalty and fatigue of its garrison.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` | the viewing faction. |
| `category` | `int` | An Enum.SpyInfo value. |

**Returns** `bool` — whether that category is visible to `faction`.

### isAllyTo

```
Fort.isAllyTo(factionId: int) -> bool
```

Whether the owner is allied to a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### isEnemyTo

```
Fort.isEnemyTo(factionId: int) -> bool
```

Whether the owner is at war with a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `bool`

### isValid

```
Fort.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### moveTo

```
Fort.moveTo(x: int, y: int) -> bool
```

Move the fort to another tile, carrying the tile flags, the region's fort list, the fog of war, the area of influence and the aerial map. Refused when the fort has a garrison, is under siege or has characters inside - those are separate objects on the same tile and would not follow it. A `Fort` is keyed on the fort's TILE, so the one you are holding names the old tile after this returns.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — false when the move was refused.

### refreshInfoVisibleTo

```
Fort.refreshInfoVisibleTo(faction: Faction) -> bool
```

Works out what `faction` knows of this fort this turn from its spies, generals, settlements and watchtowers in sight, as opening the game's fort scroll does. Call it once when the fort is shown, not every frame.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` | the viewing faction. |

**Returns** `bool` — true when something of `faction`'s has the fort in sight; false for its owner.

### select

```
Fort.select() -> bool
```

Select this fort on the strat map, as clicking it would - without the click path's hooks or voice-over. Only the player's own can be selected; anyone else's is refused.

**Returns** `bool` — True if it was selected.

### siege

```
Fort.siege(index: int) -> Army?
```

A besieging stack by index, 0-based. The siege's own numbers live on the army.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. siegeCount-1. |

**Returns** `Army?` — null when out of range.

### visitingAgents

```
Fort.visitingAgents(faction: Faction?) -> int
```

How many agents are sitting inside. Anyone who cannot command a land army counts, so generals and family members do not - this is the number the native HUD lights its agents tab from.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction?` | null counts every faction's agents. |

**Returns** `int`
