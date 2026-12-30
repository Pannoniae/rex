---
title: "game"
description: "The running game: where it is installed, what its databases say, what is on the map, and the campaign-script bridge."
slug: modders/scripting/reference/squirrel/game
titleCaseHeadings: false
---

The running game: where it is installed, what its databases say, what is on the map, and the campaign-script bridge.

## Functions

### armourUpgradePoints

```
game.armourUpgradePoints() -> int
```

Combat points granted per armour-upgrade level; vanilla is 2 in both ports. Same source, scope and Rome DataBuild caveat as weaponUpgradePoints.

**Returns** `int` — Points per level.

### campaign

```
game.campaign() -> Campaign
```

The campaign singleton - the faction list, diplomacy, crusades, weather. The reference is valid for the whole process; ask its `isOpen` whether a campaign is actually running. Same object the Lua skin serves as M2TW.campaign.

**Returns** `Campaign` — The campaign.

### climateCount

```
game.climateCount() -> int
```

How many climates the map declares.

**Returns** `int` — Climate count.

### climateId

```
game.climateId(name: string) -> int
```

A climate's index by name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Climate name. |

**Returns** `int` — The index, or -1.

### climateName

```
game.climateName(index: int) -> string
```

A climate's internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Climate index. |

**Returns** `string` — The name, or empty.

### copyFile

```
game.copyFile(from: string, to: string) -> bool
```

Copy a file or directory tree on the real filesystem, overwriting. OS paths, not VFS paths - this is for staging generated data next to the mod, and it is not sandboxed.

| Parameter | Type | Description |
| --- | --- | --- |
| `from` | `string` | Source path. |
| `to` | `string` | Destination path. |

**Returns** `bool` — True when the copy happened.

### cultureCount

```
game.cultureCount() -> int
```

How many cultures the data files declare.

**Returns** `int` — Culture count.

### cultureId

```
game.cultureId(name: string) -> int
```

A culture's index by name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Culture name. |

**Returns** `int` — The index, or -1.

### cultureName

```
game.cultureName(index: int) -> string
```

A culture's internal name, as spelled in descr_cultures.txt.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Culture index. |

**Returns** `string` — The name, or an empty string.

### evaluateCondition

```
game.evaluateCondition(condition: string) -> bool
```

Evaluate one campaign-script condition line against the event trigger currently in scope, or against a null trigger when there is none.

| Parameter | Type | Description |
| --- | --- | --- |
| `condition` | `string` | e.g. "I_TurnNumber > 5". |

**Returns** `bool` — The condition's value; false when it does not parse.

### eventCounter

```
game.eventCounter(name: string) -> int?
```

An event counter - the family `set_event_counter` writes and `I_EventCounter` tests. Null when there is no such counter, which is a different answer from 0.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Counter name. |

**Returns** `int?` — The value, or null.

### expansion

```
game.expansion() -> string
```

Which content set is running. Medieval answers "kingdoms" when the Kingdoms campaign folders and licence are both in place - which also selects the Kingdoms settlement fortification ladder - and "" otherwise. Rome answers "bi" or "alexander" for the expansion variants and "" for base Rome.

**Returns** `string` — "", "kingdoms", "bi" or "alexander".

### faction

```
game.faction(index: int) -> Faction?
```

A faction by its index in the campaign's faction list.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-based index. |

**Returns** `Faction?` — The faction, or null.

### factionCount

```
game.factionCount() -> int
```

How many factions are in the running campaign.

**Returns** `int` — Faction count.

### factionRecord

```
game.factionRecord(factionId: int) -> FactionRecord?
```

The parsed descr_sm_factions record for a faction id: colours, banners, horde settings, custom-battle availability. Exists whether or not that faction is in the running campaign, which is what separates it from Faction. Nothing on it is saved - it is rebuilt from the data files on every load, so re-apply changes after loading.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` | Faction id. |

**Returns** `FactionRecord?` — The record, or null.

### factionRecordCount

```
game.factionRecordCount() -> int
```

How many faction records the data files declare. Not the number of factions in the campaign.

**Returns** `int` — Record count.

### groundMoveCost

```
game.groundMoveCost(groundType: int) -> float?
```

A strategic ground type's movement cost multiplier.

| Parameter | Type | Description |
| --- | --- | --- |
| `groundType` | `int` | Ground-type index. |

**Returns** `float?` — The cost, or null.

### isNetworkBattle

```
game.isNetworkBattle() -> bool
```

Whether the running battle is networked. Withdraw and AI-link are hard-disabled in multiplayer, so a hud greys them out rather than offering them.

**Returns** `bool` — True in a network battle.

### isTileFree

```
game.isTileFree(x: int, y: int) -> bool
```

Is a tile on the map, passable and unoccupied - the three things that make a spawn coordinate usable.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool` — True when the tile is usable.

### isTileVisible

```
game.isTileVisible(faction: Faction, x: int, y: int) -> bool?
```

Is a tile currently visible to a faction. Having been seen once does not count.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `Faction` | The faction. |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool?` — Visibility, or null for a dead faction or an off-map tile.

### khakiTextColour

```
game.khakiTextColour() -> int
```

The khaki text colour as 0xFFRRGGBB - the colour the native scrolls draw their stats and descriptions in: descr_ui_colour_db.txt's khaki_text, or whatever setKhakiTextColour last wrote.

**Returns** `int`

### load

```
game.load(path: string) -> bool
```

Load a campaign save. Queued: the swap happens at the top of the next frame, so the calling script runs to its end first. Same path rule as the save row, `.sav` included, so a name you saved under loads back.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Save name or path. |

**Returns** `bool` — True when the load was queued.

### localFaction

```
game.localFaction() -> Faction?
```

The Faction OBJECT the human is playing, resolved by id (game.faction is slot-indexed, so it cannot be looked up by faction id). Use it where a call wants a Faction, e.g. settlement.infoVisibleTo.

**Returns** `Faction?` — The local faction, or null when there is none.

### localFactionId

```
game.localFactionId() -> int
```

The faction the human is playing in the running campaign. Not the front-end selection - that one only means anything before the campaign starts.

**Returns** `int` — Faction id, or -1.

### log

```
game.log(message: string)
```

Write a line to the engine log under the script channel.

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | `string` | The line. |

### modName

```
game.modName() -> string
```

The last component of modPath().

**Returns** `string` — e.g. "bare_geomod".

### modPath

```
game.modPath() -> string
```

The active mod's directory: an absolute path, backslash-separated, cased as the directory really is on disk, with no trailing separator.

**Returns** `string` — The directory, or an empty string with no mod.

### playSound

```
game.playSound(soundEvent: int) -> bool
```

Play a sound event by its enum value.

| Parameter | Type | Description |
| --- | --- | --- |
| `soundEvent` | `int` | Sound event enum value. |

**Returns** `bool` — True when the event was dispatched.

### pluginPath

```
game.pluginPath() -> string
```

The directory the Lua entry script was loaded from. Of interest to a Squirrel mod only when it has to find files a Lua mod put there.

**Returns** `string` — Path with a trailing separator, or empty.

### regionOwner

```
game.regionOwner(regionId: int) -> Faction?
```

The faction that owns a region. The true owner, not the fog-of-war-filtered one.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionId` | `int` | Region id. |

**Returns** `Faction?` — The owner, or null.

### religionCount

```
game.religionCount() -> int
```

How many religions the data files declare: descr_religions on Medieval II, descr_beliefs on Rome (0 when the mod has none).

**Returns** `int` — Religion count.

### religionDisplayName

```
game.religionDisplayName(index: int) -> string
```

A religion's localised display name - the one the settlement scroll shows, not the internal name. On Rome, the descr_beliefs LABEL text, or the tag when that text is missing.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Religion index. |

**Returns** `string` — The display name, or an empty string.

### religionIcon

```
game.religionIcon(index: int) -> string
```

A religion's population-pip image path, resolved to a loadable path - draw it with UI.loadTexture + UI.image. On Rome, the descr_beliefs level pip as the file spells it.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Religion index. |

**Returns** `string` — The pip image path, or an empty string.

### religionId

```
game.religionId(name: string) -> int
```

A religion's index by name: a descr_religions name on Medieval II, a descr_beliefs tag on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Religion name. |

**Returns** `int` — The index, or -1.

### religionName

```
game.religionName(index: int) -> string
```

A religion's internal name: the descr_religions name on Medieval II, the descr_beliefs tag on Rome (empty when the mod has no beliefs).

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Religion index. |

**Returns** `string` — The name, or an empty string.

### reloadScripts

```
game.reloadScripts() -> bool
```

Restart the script world with validation: a candidate pair of VMs is built and `persistent` carried across, and the swap only happens on a clean load. Calling this from a script destroys the closure that called it, so it is the last thing that script does.

**Returns** `bool` — True when the new script world is live.

### resourceTypeIcon

```
game.resourceTypeIcon(type: int) -> string
```

A resource type's icon, the same path MapResource.image gives for a resource of that type, so it draws the same way - for a trade good no resource on the map stands for.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | An Enum.ResourceType value, as MapResource.id. |

**Returns** `string` — The icon path, or an empty string for a bad type.

### resourceTypeName

```
game.resourceTypeName(type: int) -> string
```

A resource type's name as the player sees it, the same text MapResource.displayName gives.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `int` | An Enum.ResourceType value, as MapResource.id. |

**Returns** `string` — The name, or an empty string for a bad type.

### runConsoleCommand

```
game.runConsoleCommand(command: string, args: string) -> string
```

Run one dev-console verb. Returns the console's message, EMPTY when it had nothing to say.

| Parameter | Type | Description |
| --- | --- | --- |
| `command` | `string` | Verb name. |
| `args` | `string` | The rest of the line; pass "" for none. |

**Returns** `string` — The console's message, or an empty string.

### runScriptCommand

```
game.runScriptCommand(command: string, args: string) -> bool
```

Run one campaign-script command through the engine's own parser and token table. A scope-opening command (if / while / monitor_event) always fails: its terminator is not on the line.

| Parameter | Type | Description |
| --- | --- | --- |
| `command` | `string` | The bare token, e.g. "set_event_counter". |
| `args` | `string` | The rest of the line; pass "" for none. |

**Returns** `bool` — True when the command parsed and ran.

### save

```
game.save(path: string) -> bool
```

Write a campaign save, synchronously. A bare name lands in the mod's saves folder; a path with a separator is used verbatim, relative to the game root. A `.sav` extension is added unless the name already ends in one (any case) - the load menu only lists files that end in `.sav`.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Save name or path. |

**Returns** `bool` — True when the file is on disk.

### setAlwaysOpenGates

```
game.setAlwaysOpenGates(always: bool) -> bool
```

Make every besieged settlement and fort start its battle with the gates open. Normally a per-siege roll against the besieger's spy presence; this forces it. It overrides the roll rather than any one settlement's state, so it applies to every siege until turned off. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `always` | `bool` | True to force gates open. |

**Returns** `bool` — True when the write happened.

### setAncillaryLimit

```
game.setAncillaryLimit(limit: int) -> bool
```

How many ancillaries one character may hold; the default is 8. The 127 ceiling is the save format's. Medieval only.

| Parameter | Type | Description |
| --- | --- | --- |
| `limit` | `int` | 0 to 127. |

**Returns** `bool` — True when the write happened.

### setArmourPiercingHalvesShield

```
game.setArmourPiercingHalvesShield(halves: bool) -> bool
```

Make an armour-piercing attack halve the defender's shield as well as his armour, in melee and at range and in autoresolve. Off by default. On Rome it stacks with a weapon's own shield-piercing flag rather than replacing it. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `halves` | `bool` | True to let armour-piercing halve shields. |

**Returns** `bool` — True when the write happened.

### setArmourUpgradePoints

```
game.setArmourUpgradePoints(points: int) -> bool
```

Combat points granted per armour-upgrade level; vanilla is 2 in both ports.

| Parameter | Type | Description |
| --- | --- | --- |
| `points` | `int` | Points per level. |

**Returns** `bool` — True when the write happened.

### setBodyguardSizeMax

```
game.setBodyguardSizeMax(men: int) -> bool
```

Ceiling on a general's bodyguard size. 0, the default, means no ceiling. Note the unit-size setting still caps the unit on top of this. Not saved - re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `men` | `int` | Maximum men, or 0 for no ceiling. |

**Returns** `bool` — True when the write happened.

### setBodyguardSizeMin

```
game.setBodyguardSizeMin(men: int) -> bool
```

Floor on a general's bodyguard size, applied after the leader/heir bonus and the character's own bodyguard attributes. 0, the default, means no floor. Not saved - re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `men` | `int` | Minimum men, or 0 for no floor. |

**Returns** `bool` — True when the write happened.

### setCastleConversionLevel

```
game.setCastleConversionLevel(castleLevel: int, cityLevel: int) -> bool
```

What level a castle lands on when it converts to a city, per source level. Pass 6 as the target to make that source level unconvertible. Medieval only. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `castleLevel` | `int` | Source castle level, 0 to 5. |
| `cityLevel` | `int` | Resulting city level 0 to 5, or 6 for 'cannot convert'. |

**Returns** `bool` — True when the write happened.

### setCityConversionLevel

```
game.setCityConversionLevel(cityLevel: int, castleLevel: int) -> bool
```

What level a city lands on when it converts to a castle, per source level. Pass 6 for 'cannot convert' - by default everything from city upwards already is. Medieval only. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `cityLevel` | `int` | Source city level, 0 to 5. |
| `castleLevel` | `int` | Resulting castle level 0 to 5, or 6 for 'cannot convert'. |

**Returns** `bool` — True when the write happened.

### setElephantThrownDamage

```
game.setElephantThrownDamage(damage: int) -> bool
```

Minimum damage a thrown weapon does to an elephant; the vanilla value is 4. It is a floor under the weapon's own damage, not a replacement, and 0 removes the bonus. The autoresolver reads the same number. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `damage` | `int` | Hit points, 0 or more. |

**Returns** `bool` — True when the write happened.

### setElephantThrownHitBonus

```
game.setElephantThrownHitBonus(points: int) -> bool
```

Hit bonus a thrown weapon gets against an elephant; the vanilla value is 10. The autoresolver reads the same number. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `points` | `int` | Hit-number bonus. |

**Returns** `bool` — True when the write happened.

### setEventCounter

```
game.setEventCounter(name: string, value: int) -> bool
```

Set an event counter, creating it when absent. Writes EVENT_MANAGER, so a monitor watching the counter fires.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Counter name. |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setFamilyEventsWithoutTree

```
game.setFamilyEventsWithoutTree(enabled: bool) -> bool
```

Let marriage offers and births happen for a faction whose data says it has no family tree, or a teutonic one. Off by default. Medieval only. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | True to drop the family-tree requirement. |

**Returns** `bool` — True when the write happened.

### setGeneralInBlock

```
game.setGeneralInBlock(inBlock: bool) -> bool
```

Move the general and his officers out of the column beside their unit's block and into its front rank. Off by default; affects the square and phalanx formations, the ones that keep a separate column for them. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `inBlock` | `bool` | True to put them in the block. |

**Returns** `bool` — True when the write happened.

### setGroundMoveCost

```
game.setGroundMoveCost(groundType: int, cost: float) -> bool
```

Set a ground type's movement cost. The pathfinder's precomputed per-tile entry costs are invalidated with it, so the change is visible on the next move.

| Parameter | Type | Description |
| --- | --- | --- |
| `groundType` | `int` | Ground-type index. |
| `cost` | `float` | New cost. |

**Returns** `bool` — True when the write happened.

### setGuildCooldown

```
game.setGuildCooldown(turns: int) -> bool
```

Turns a guild waits before offering again after the player declined it; the vanilla value is 10. Medieval only. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `turns` | `int` | Turns to wait. |

**Returns** `bool` — True when the write happened.

### setHeirBodyguardBonus

```
game.setHeirBodyguardBonus(men: int) -> bool
```

Extra bodyguard men the heir gets; the vanilla value is 4. Same timing as the leader bonus. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `men` | `int` | Extra men. |

**Returns** `bool` — True when the write happened.

### setHideUnknownUnitTooltips

```
game.setHideUnknownUnitTooltips(hide: bool) -> bool
```

Give an unidentified unit card no tooltip at all instead of the unknown-unit string. Off by default. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `hide` | `bool` | True to hide the tooltip. |

**Returns** `bool` — True when the write happened.

### setIgnoreRecruitmentOwnership

```
game.setIgnoreRecruitmentOwnership(ignore: bool) -> bool
```

Skip the EDU ownership test in the recruitment filter, so a settlement may recruit a unit whose ownership line does not name its faction. For mods that build their roster at runtime.

Scope: the recruitment filter and the EDB recruit-line cross-check only. Custom battles, the editors, bribery, mercenaries, bodyguards, rebel spawns and the AI's production shortlist all still honour ownership. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `ignore` | `bool` | True to skip the test. |

**Returns** `bool` — True when the write happened.

### setKhakiTextColour

```
game.setKhakiTextColour(r: int, g: int, b: int) -> bool
```

Recolour the khaki text colour, which most scroll and tooltip body text is drawn in. The default is 128, 119, 97. Takes effect on the next interface element built, not on what is already on screen. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `r` | `int` | Red, 0 to 255. |
| `g` | `int` | Green, 0 to 255. |
| `b` | `int` | Blue, 0 to 255. |

**Returns** `bool` — True when the write happened.

### setLeaderBodyguardBonus

```
game.setLeaderBodyguardBonus(men: int) -> bool
```

Extra bodyguard men the faction leader gets over the unit's data-file count; the vanilla value is 6. Does not stack with the heir bonus. Applied when a bodyguard is created and as it replenishes, not to men already in the field. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `men` | `int` | Extra men. |

**Returns** `bool` — True when the write happened.

### setMissileWeaponUpgrades

```
game.setMissileWeaponUpgrades(enabled: bool) -> bool
```

Whether missile attacks pick up the weapon-upgrade bonus. The ports differ by default: Medieval excludes missiles, Rome does not. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | True to let missiles benefit. |

**Returns** `bool` — True when the write happened.

### setOutlineAllCardNumbers

```
game.setOutlineAllCardNumbers(outline: bool) -> bool
```

Outline the soldier-count text on every unit card instead of only on a named general's. Off by default, which is the retail look. Takes effect on the next frame. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `outline` | `bool` | True to outline every card. |

**Returns** `bool` — True when the write happened.

### setPerfectSpy

```
game.setPerfectSpy(perfect: bool) -> bool
```

Make every spy see everything and every spy mission succeed - both the passive spying range and chance and the active mission roll. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `perfect` | `bool` | True to make spying infallible. |

**Returns** `bool` — True when the write happened.

### setPhalanxMissileDefence

```
game.setPhalanxMissileDefence(points: int) -> bool
```

Missile defence a phalanx grants; the vanilla value is 4. A shot at a unit in phalanx has its hit number reduced by this much, so a negative value makes the formation easier to hit. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `points` | `int` | Defence points. |

**Returns** `bool` — True when the write happened.

### setSchiltromMissileDefence

```
game.setSchiltromMissileDefence(points: int) -> bool
```

Missile defence a schiltrom grants; the vanilla value is 1. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `points` | `int` | Defence points. |

**Returns** `bool` — True when the write happened.

### setShieldWallMissileDefence

```
game.setShieldWallMissileDefence(points: int) -> bool
```

Missile defence a shield wall grants. The default is 0 - the formation never had any - so setting this gives it one for the first time. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `points` | `int` | Defence points. |

**Returns** `bool` — True when the write happened.

### setSiegeEquipmentCost

```
game.setSiegeEquipmentCost(equipment: int, cost: int) -> bool
```

Build-point cost of assembling one piece of siege equipment: 0 ram, 1 ladder, 2 siege tower, 3 sap point, defaulting to 50, 15, 65 and 75. The besieging army's engineer discount still applies on top. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `equipment` | `int` | 0 ram, 1 ladder, 2 siege tower, 3 sap point. |
| `cost` | `int` | Build points. |

**Returns** `bool` — True when the write happened.

### setStratText

```
game.setStratText(key: string, value: string) -> bool
```

Replace an existing strat-screen string. That table's key space is frozen at compile time, so a new key cannot be added.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |
| `value` | `string` | The new text. |

**Returns** `bool` — True when the key existed and was rewritten.

### setText

```
game.setText(key: string, value: string) -> bool
```

Replace an EXISTING key's text, in memory, for the rest of the session. Not saved: re-apply on load. An unknown key is refused rather than inserted.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |
| `value` | `string` | The new text. |

**Returns** `bool` — True when the key existed and was rewritten.

### setUnitSizeRange

```
game.setUnitSizeRange(min: int, max: int) -> bool
```

The window a unit type's soldier count from the data file is clamped into; the default is 1 to 600. Only read while the unit database parses, so this has to be called at plugin load. The maximum cannot go past 600 - that ceiling sizes fixed-length arrays and the horde formation art needs a pixel per man. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `min` | `int` | Minimum soldiers per unit type, at least 1. |
| `max` | `int` | Maximum soldiers per unit type, at most 600. |

**Returns** `bool` — True when the write happened.

### setWatchtowerRange

```
game.setWatchtowerRange(tiles: int) -> bool
```

Watchtower sight range in tiles; the vanilla value is 10. Every existing watchtower's fog of war is recomputed on the spot, so the change shows immediately. Range 0 to 64. Not saved - re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `tiles` | `int` | Sight range, 0 to 64. |

**Returns** `bool` — True when the write happened.

### setWeaponUpgradePoints

```
game.setWeaponUpgradePoints(points: int) -> bool
```

Combat points granted per weapon-upgrade level; the vanilla value is 3 on Medieval and 2 on Rome. Combat, the unit card, the tooltips and the AI's strength evaluation all read the same number, so they move together.

| Parameter | Type | Description |
| --- | --- | --- |
| `points` | `int` | Points per level. |

**Returns** `bool` — True when the write happened.

### showHistoricEvent

```
game.showHistoricEvent(picture: string, title: string, body: string) -> bool
```

Show a historic-event message to the player. The title and body are given directly; nothing is looked up in historic_events.txt.

| Parameter | Type | Description |
| --- | --- | --- |
| `picture` | `string` | Event picture name. |
| `title` | `string` | Message title. |
| `body` | `string` | Message body. |

**Returns** `bool` — True when the message was raised.

### stratText

```
game.stratText(key: string) -> string
```

Look a key up in the strat-screen string table.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |

**Returns** `string` — The text, or an empty string.

### text

```
game.text(key: string) -> string
```

Look a key up in the expanded string table (expanded.txt on Medieval, expanded_bi.txt on Rome).

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |

**Returns** `string` — The text, or an empty string.

### tileMoveCost

```
game.tileMoveCost(fromX: int, fromY: int, toX: int, toY: int) -> float?
```

The movement cost of stepping between two ADJACENT tiles. One edge of the pathfinder's graph, not a path solve.

| Parameter | Type | Description |
| --- | --- | --- |
| `fromX` | `int` | From x. |
| `fromY` | `int` | From y. |
| `toX` | `int` | To x, adjacent. |
| `toY` | `int` | To y, adjacent. |

**Returns** `float?` — The cost, or null when either tile is off-map.

### tileRegionId

```
game.tileRegionId(x: int, y: int) -> int?
```

The region a tile belongs to.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `int?` — Region id, or null for an off-map tile.

### toggleConsole

```
game.toggleConsole() -> bool
```

Show or hide the in-game console.

**Returns** `bool` — Always true.

### weaponUpgradePoints

```
game.weaponUpgradePoints() -> int
```

Combat points granted per weapon-upgrade level, as it stands right now: the descr_caps_ex.txt value, the compiled-in vanilla default when the mod ships no caps file - 3 on Medieval, 2 on Rome - or whatever setWeaponUpgradePoints last wrote. Process-wide, never saved, so a campaign load does not restore it.

Rome parses descr_caps_ex.txt AFTER the script runtime comes up, so a read during the DataBuild phase there answers the compiled default and misses the mod's value. Medieval parses it first and answers correctly at every phase.

**Returns** `int` — Points per level.

### wonderTooltip

```
game.wonderTooltip() -> string
```

The tooltip the settlement panel shows on the wonder pip, read from the landmarks text file; "Wonders" when the file has no entry.

**Returns** `string` — The tooltip text.
