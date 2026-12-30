---
title: "fortStruct"
description: "A fort on the strategy map."
slug: modders/scripting/reference/lua/fortstruct
titleCaseHeadings: false
---

A fort on the strategy map. Addressed by the tile it stands on, because forts have no stable index - the manager compacts its array when one is removed.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `abandonmentTurns` (M2EX only) | `int`<br />read-only | Effective reset delay for the empty-fort countdown. |
| `abandonmentTurnsOverride` (M2EX only) | `int`<br />read/write | Reset policy for occupied forts: -1 uses campaign DB, 1..10000 sets a per-fort delay. Saved (M2, FORT v4). Resets the countdown if occupied; leaves an empty fort's saved countdown unchanged. |
| `army` | `armyStruct?`<br />read/write | The garrison. Writing it goes through attach_army, which also tells the army it is garrisoned. |
| `bannerPosX` | `float`<br />read/write | Where the strat display draws the fort and its banner, in world space. Purely a display position - nothing gameplay-side reads it, the tile does that - and nothing re-derives it, because nothing moves a fort. So a nudge holds for the session. |
| `bannerPosY` | `float`<br />read/write | See `bannerPosX`. |
| `bannerPosZ` | `float`<br />read/write | See `bannerPosX`. |
| `characterCount` | `int`<br />read-only | How many characters are inside the fort. |
| `creatorCultureID` | `int`<br />read/write | The culture whose fort model is used. Writing it does what CULTURE_DB::create_fort does: it sets the culture, re-stamps the culture's fort description (which is what the strat display draws) and pokes the aerial map for the fort's tile, so both renderers agree. |
| `creatorFactionID` | `int`<br />read/write | Who built the fort - read by the fort battle and the strat UI's faction string. This is NOT the owner; that is `ownerFaction`, and it is what the fort's model is drawn for. |
| `destroyAfterTurns` (M2EX only) | `int`<br />read/write | Current empty-fort countdown (1..10000). Saved. Ignored for permanent forts or when native removal is disabled. |
| `displayName` | `string`<br />read-only | Localised display name with the native regional fallback. |
| `factionTradedFrom` | `int`<br />read/write | The faction this fort was traded from, or -1 for none. The same GARRISON_RESIDENCE field `settlementStruct.factionTradedFrom` reads; the capture path stamps it when the reason was diplomacy. Writing an index past the last faction is refused and logged. |
| `fortFortificationLevel` | `int`<br />read/write | The fort's wall tier, -1 (none) to 4. Medieval II only - Rome's forts take their walls from the creator faction, not a tier. Read fresh wherever it is used: the battle's fortification plan, the siege holdout and the artillery breach test. |
| `freeUpkeepSlots` (M2EX only) | `int`<br />read-only | Effective maximum free-upkeep slots; limited by actual garrison size. |
| `freeUpkeepSlotsOverride` (M2EX only) | `int`<br />read/write | Per-fort allowance of free-upkeep units. -1 uses native permanent/temporary setting, 0 disables, 1..1000 sets allowance. Saved (M2, FORT v4). |
| `gatesAreOpened` | `int`<br />read/write | Whether the gates stand open at battle start. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `governor` | `character?`<br />read-only | The character commanding the garrison, or nil. |
| `holdoutTurnsOverride` (M2EX only) | `int`<br />read/write | Nominal holdout for future sieges and the native pre-siege display. -1 uses the engine formula; 1..1000 overrides it. Does not change an active siege. Transient: reapply on load. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `initialSiegeDuration` (M2EX only) | `int`<br />read/write | Total duration of the active siege, including elapsed turns. Writable only during a siege: 1..1000 and greater than elapsed turns. Existing save field; does not change the elapsed clock or surrender flag. |
| `maxHoldoutTurns` | `int`<br />read/write | Nominal fort holdout: zero without a garrison. Base 3; on M2 fort_holdout_bonuses in descr_caps_ex adds wall tier + 1 and one turn per three commander piety points. Use holdoutTurnsOverride to replace it; direct writes are refused. RTW retains its original base 3. |
| `name` | `string`<br />read/write | Stored UTF-8 fort name; use fort for the native regional fallback. Saved. |
| `ownerFaction` | `factionStruct?`<br />read/write | Who holds the fort. Writing it runs the full residence transfer, garrison and all. |
| `permanent` (M2EX only) | `bool`<br />read/write | Permanent forts are exempt from native empty-fort removal. Saved. Also selects the native permanent-fort upkeep allowance. |
| `plagued` | `int`<br />read/write | Whether the fort has the plague. Writing true infects it; writing false cures it the way the engine's own end-of-plague does - the flag and `plagueDuration` are cleared together. |
| `plagueDuration` | `int`<br />read/write | How many turns of plague the fort still has to run - the clock the end of turn counts down. Writable; negatives are refused. Use `plagued` to test whether it has the plague at all. |
| `preSiegePopulation` | `int`<br />read/write | Always 0 - a fort has no population, so there is nothing to record before a siege. |
| `readyToSurrender` | `int`<br />read/write | Whether the garrison would surrender. The read is "no garrison OR this flag", and the flag is what you write here. ⚠ Because of that OR, setting it false does not stop an ungarrisoned fort reading as surrendering. |
| `rebelEntry` | `rebelFaction?`<br />read/write | The descr_rebel_factions entry behind this fort's rebel garrison, or nil. Writing it leaves `subFactionID` - which faction the rebels would become - alone. |
| `regionID` | `int`<br />read/write | The region the fort is in. The write is refused: it follows the tile the fort stands on and is also held in that region's own fort list, so the number on its own moves nothing. |
| `salliedOut` | `int`<br />read/write | Whether the garrison has already sallied this turn. |
| `siegeAttritionMultiplier` (M2EX only) | `float`<br />read/write | Scale the native per-turn siege garrison casualty percentage, 0..1. Zero disables it, 1 is native. Does not disable surrender, combat or other losses. Transient: reapply on load. |
| `siegeDuration` | `int`<br />read/write | How long the current siege has run, in turns. A plain counter: the end of round advances it and `under_siege_turns_remaining` subtracts it from the snapshot taken when the siege began. |
| `siegeNum` | `int`<br />read/write | How many armies are besieging. Kept in lockstep with the siege slots; the write is refused. |
| `siegeTurnsRemaining` (M2EX only) | `int`<br />read-only | Remaining turns of the active siege, as shown by the native UI. |
| `subFactionID` | `int`<br />read/write | The rebel sub-faction of the fort's garrison. |
| `takenByCrusade` | `bool`<br />read/write | Whether a crusade or jihad took this fort. Medieval II only; the write is refused because the engine stores which crusade, not a flag. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `variant` (M2EX only) | `string`<br />read-only | Native package variant identifier. Read-only; changing package models live is not supported here. |
| `xCoord` | `int`<br />read/write | The fort's tile x. The write is refused - use `moveTo(x, y)`. A fort's identity IS its tile, so writing one coordinate would invalidate your own handle before you could write the other. |
| `yCoord` | `int`<br />read/write | The fort's tile y. See `xCoord`. |

## Methods

### changeOwner

```
fortStruct:changeOwner(faction: factionStruct, convertGarrison: bool) -> bool
```

Hand the fort to another faction. The garrison always goes with it - the engine has no half-transfer - so `convertGarrison` is accepted and ignored rather than faked.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `factionStruct` |  |
| `convertGarrison` | `bool` | accepted and ignored. |

**Returns** `bool` — whether it changed hands.

### createArmyInFort

```
fortStruct:createArmyInFort() -> armyStruct?
```

The fort's garrison army, creating an empty one if it has none. Hands back the existing garrison rather than making a second - one residence has one army. Use it to put units in a fort nobody walked into.

**Returns** `armyStruct?` — The garrison, or nil when the fort has no owner.

### getCharacter

```
fortStruct:getCharacter(index: int) -> character?
```

A character inside the fort by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. characterCount-1. |

**Returns** `character?` — nil when out of range.

### getSiege

```
fortStruct:getSiege(index: int) -> armyStruct?
```

A siege against this fort, by index, 0-based. Every `siegeStruct` member lives on `armyStruct`, so what comes back is the besieging stack.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. siegesNum-1. |

**Returns** `armyStruct?` — nil when the index is out of range.

### isAllyToFaction

```
fortStruct:isAllyToFaction(factionID: int) -> bool
```

Whether the fort's owner is allied to a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### isEnemyToFaction

```
fortStruct:isEnemyToFaction(factionID: int) -> bool
```

Whether the fort's owner is at war with a faction.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` |  |

**Returns** `bool`

### moveTo

```
fortStruct:moveTo(x: int, y: int) -> bool
```

Move the fort to another tile, carrying the tile flags, the region's fort list, the fog of war, the area of influence and the aerial map. Refused when the fort has a garrison, is under siege or has characters inside - those are separate objects on the same tile and would not follow it. Any `fortStruct` you are holding is keyed on the fort's TILE, so it names the old tile after this returns; re-fetch it.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — false when the move was refused.

### select

```
fortStruct:select() -> bool
```

Select this fort when it belongs to the local player.

**Returns** `bool`
