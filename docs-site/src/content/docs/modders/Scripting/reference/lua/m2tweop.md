---
title: "M2TWEOP"
description: "The global grab-bag: mod paths, database access, engine switches, and the texture loader the ImGui.Image call takes its argument from."
slug: modders/scripting/reference/lua/m2tweop
titleCaseHeadings: false
---

The global grab-bag: mod paths, database access, engine switches, and the texture loader the ImGui.Image call takes its argument from.

## Functions

### addBanner

```
M2TWEOP.addBanner(name: string, filePath: string, topLeftX: float, topLeftY: float, bottomRightX: float, bottomRightY: float) -> bool
```

Register a banner symbol - a rectangle of a .tga - under a name, for `eopRebelFaction:setBannerSymbol` to name later. The four coordinates are fractions of the picture, 0 to 1, the same way descr_standards carves its symbol sheets into quarters.

The two calls may come in either order: a symbol name is resolved when a standard is drawn, not when it is set.

EOP only accepted a file the engine had already loaded; this one loads it, so a banner that is not mentioned in any data file now works.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The name to register it under. |
| `filePath` | `string` | Path to the tga, from the game folder. |
| `topLeftX` | `float` | Left edge, as a fraction of the picture width. |
| `topLeftY` | `float` | Top edge, as a fraction of the picture height. |
| `bottomRightX` | `float` | Right edge, as a fraction of the picture width. |
| `bottomRightY` | `float` | Bottom edge, as a fraction of the picture height. |

**Returns** `bool` — True when the texture loaded and the name was registered.

### addModelToGame

```
M2TWEOP.addModelToGame(path: string, modelId: int, isSettlement: bool?) -> bool
```

Register a .cas strategy-map model under a number of your choosing, for `setModel` and `stratmap.objects.startDrawModelAt` to use later. Registering the same number twice replaces it.

The file is not read until something draws it, so this is safe to call at campaign start before the map is up; a path that does not resolve is reported in the log at the first draw and the model simply does not appear.

`isSettlement` only changes how the model composites - a settlement model draws with alpha and can be clicked on. Pass it for anything standing in for a settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Path from the mod folder, e.g. "data/models_strat/x.CAS". |
| `modelId` | `int` | The number to use it by later. |
| `isSettlement` | `bool?` | Optional, default false. |

**Returns** `bool` — True when the id was registered.

### alwaysAbortLua

```
M2TWEOP.alwaysAbortLua(set: bool) -> bool
```

Abort the game on a Lua error. Accepted and ignored: every handler here already runs in its own protected call, so an error is contained and logged with its traceback instead of being left half-applied, which is the save corruption this was guarding against.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | Ignored. |

**Returns** `bool` — True.

### callConsole

```
M2TWEOP.callConsole(command: string, args: string?) -> string
```

Run one DEV CONSOLE command - the `?`-listed verbs, not campaign-script commands.

⚠ The return is the literal string "error" whenever the command wrote no message, which is the SUCCESS case for most verbs. Kept for compatibility with scripts written against older versions, which are calibrated against it.

| Parameter | Type | Description |
| --- | --- | --- |
| `command` | `string` | Verb name. |
| `args` | `string?` | The rest of the line. |

**Returns** `string` — The console's message, or "error" when it wrote none.

### changeGeneralPosition

```
M2TWEOP.changeGeneralPosition(set: bool) -> bool
```

Move the general and his officers out of the column beside their unit's block and into its front rank. Off by default. Applies to the square and phalanx formations, the ones that keep a separate column for them. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to put them in the block. |

**Returns** `bool` — True when the write happened.

### clearOffmapModel

```
M2TWEOP.clearOffmapModel(settlement: string, isPort: bool?) -> bool
```

Use the models in descr_offmap_models.txt again for the next battle.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `string` | Internal settlement label. |
| `isPort` | `bool?` | True for the port, false or omitted for the settlement. |

**Returns** `bool` — True if there was an override to clear.

### condition

```
M2TWEOP.condition(condition: string, eventData: any?) -> bool
```

Evaluate one campaign-script condition line.

The optional second argument is accepted and IGNORED: the payload a handler receives is a snapshot, not the live trigger, so there is nothing to hand the condition. It is evaluated against the trigger currently in scope instead, which inside an event handler is the trigger that fired it - the same answer for the common case.

| Parameter | Type | Description |
| --- | --- | --- |
| `condition` | `string` | e.g. "I_TurnNumber > 5". |
| `eventData` | `any?` | Accepted and ignored; pass the handler's argument or nothing. |

**Returns** `bool` — The condition's value; false when it does not parse.

### copyFile

```
M2TWEOP.copyFile(from: string, to: string) -> bool
```

Copy a file or directory tree on the real filesystem, overwriting. ⚠ Not resolved through the game's virtual filesystem and not sandboxed - both paths are plain OS paths.

| Parameter | Type | Description |
| --- | --- | --- |
| `from` | `string` | Source path. |
| `to` | `string` | Destination path. |

**Returns** `bool` — True when the copy happened.

### displayEnemyStats

```
M2TWEOP.displayEnemyStats(set: bool) -> bool
```

Show an enemy unit's full stats on its info scroll without needing a spy to have looked at it. Battle already shows them for both sides.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` |  |

**Returns** `bool` — True when the write happened.

### drawUnitCardOutline

```
M2TWEOP.drawUnitCardOutline(set: bool) -> bool
```

Outline the SOLDIER-COUNT text on every unit card, not just on a named general's. Off by default, which is the retail behaviour. Takes effect on the next frame. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to outline every card's soldier count. |

**Returns** `bool` — True when the write happened.

### enableFamilyEventsWithoutTree

```
M2TWEOP.enableFamilyEventsWithoutTree(set: bool) -> bool
```

Let marriage offers and births happen for a faction whose data says it has no family tree, or a teutonic one. Off by default. Medieval only - Rome has no family trees and refuses. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to drop the family-tree requirement. |

**Returns** `bool` — True when the write happened.

### enableRangedWeaponUpg

```
M2TWEOP.enableRangedWeaponUpg(set: bool) -> bool
```

Let missile attacks pick up the weapon-upgrade bonus. The two ports start from opposite defaults - Medieval excludes missiles, Rome does not - so on Rome passing false imposes Medieval's rule. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to let missiles benefit from weapon upgrades. |

**Returns** `bool` — True when the write happened.

### generateSprite

```
M2TWEOP.generateSprite(modelName: string) -> bool
```

Render the unit sprite sheet for one battle model. Refuses a model the database does not have and a model marked `no_sprites`; Rome has no sprite generator and always refuses.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelName` | `string` | Battle model name. |

**Returns** `bool` — True when the sprites were generated.

### getAncillary

```
M2TWEOP.getAncillary(name: string) -> ancillary?
```

An ancillary record by its export_descr_ancillaries name. This is the DATABASE row, so writing one of its fields changes it for every holder in the game.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Ancillary name. |

**Returns** `ancillary?` — nil when no record carries that name.

### getAncillaryByIndex

```
M2TWEOP.getAncillaryByIndex(index: int) -> ancillary?
```

An ancillary record by index, 0-based. The same number the record reports as `index`, and the key a save writes for a held ancillary.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. getAncillaryCount()-1. |

**Returns** `ancillary?` — nil when out of range.

### getAncillaryCount

```
M2TWEOP.getAncillaryCount() -> int
```

How many ancillary records the data files declare.

**Returns** `int` — The count.

### getBattleCamCoords

```
M2TWEOP.getBattleCamCoords() -> battleCameraStruct?
```

Where the battle camera is, as a table of three keys: xCoord, yCoord, zCoord. A SNAPSHOT, not a live view - call it again for a fresh one.

nil outside a battle: the read is gated on a battle being constructed, so it never hands back stale coordinates from the last one.

**Returns** `battleCameraStruct?` — Table with xCoord / yCoord / zCoord, or nil.

### getBattleHoveredCoords

```
M2TWEOP.getBattleHoveredCoords() -> float, float, float
```

The battlefield world position under the mouse cursor.

**Returns** `float` — x, or 0 when the cursor hits nothing.

**Returns** `float` — y.

**Returns** `float` — z.

### getCampaignDb

```
M2TWEOP.getCampaignDb() -> campaignDb
```

descr_campaign_db. Every group the file defines is published here; each is a live view onto the CampaignDB statics, so a write takes effect at the next read.

**Returns** `campaignDb` — The database.

### getCampaignDbExtra

```
M2TWEOP.getCampaignDbExtra() -> campaignDbExtra
```

An extra campaign-database block - 41 of descr_campaign_db's settings, grouped differently from the way the file itself groups them. Fully readable and writable on Medieval II; every field refuses on Rome, which has no descr_campaign_db.

**Returns** `campaignDbExtra` — The block.

### getCampaignDifficulty1

```
M2TWEOP.getCampaignDifficulty1() -> campaignDifficulty1
```

The first campaign-difficulty modifier block. Readable, but every write on it refuses: the whole block is DERIVED from the difficulty level at the start of every faction turn rather than stored, so a write would revert within the turn. See the type's own doc.

**Returns** `campaignDifficulty1` — The block.

### getCampaignDifficulty2

```
M2TWEOP.getCampaignDifficulty2() -> campaignDifficulty2
```

The second campaign-difficulty modifier block. Same caveat as `getCampaignDifficulty1`.

**Returns** `campaignDifficulty2` — The block.

### getClimateID

```
M2TWEOP.getClimateID(name: string) -> int
```

A climate's index by name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Climate name. |

**Returns** `int` — The index, or -1.

### getClimateName

```
M2TWEOP.getClimateName(index: int) -> string
```

A climate's internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Climate index. |

**Returns** `string` — The name, or "".

### getCultureID

```
M2TWEOP.getCultureID(name: string) -> int
```

A culture's index by name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Culture name. |

**Returns** `int` — The index, or -1.

### getCultureName

```
M2TWEOP.getCultureName(index: int) -> string
```

A culture's internal name, as spelled in descr_cultures.txt.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Culture index. |

**Returns** `string` — The name, or "".

### getEopAiConfig

```
M2TWEOP.getEopAiConfig() -> eopAiConfig
```

The campaign-AI configuration object, registered as `eopAiConfig`. There is exactly one, so the reference never goes stale.

**Returns** `eopAiConfig` — The config.

### getExpandedString

```
M2TWEOP.getExpandedString(key: string) -> string
```

Look a key up in the expanded string table (expanded.txt on Medieval, expanded_bi.txt on Rome).

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |

**Returns** `string` — The text, or "" when the key is unknown.

### getFactionRecord

```
M2TWEOP.getFactionRecord(factionID: int) -> factionRecord?
```

The parsed descr_sm_factions record behind a faction, with its colours, banners, horde settings and custom-battle availability.

Addressed by FACTION ID, and the record exists whether or not that faction is in the running campaign - which is the difference between this and `factionStruct.factionRecord`. An id no record exists for reads nil; the bounds check is in the resolver, so a bad id is never an error.

Nothing on the record is saved: it is rebuilt from descr_sm_factions on every load, so a script that changes one has to re-apply the change after each load.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` | Faction id. |

**Returns** `factionRecord?` — The record, or nil.

### getFactionRecordNum

```
M2TWEOP.getFactionRecordNum() -> int
```

How many faction records the data files declare. Not the same as the number of factions in the campaign.

**Returns** `int` — Record count.

### getGameTileCoordsWithCursor

```
M2TWEOP.getGameTileCoordsWithCursor() -> int, int
```

The same function as `getStratHoveredCoords` - both names are kept for compatibility with scripts written against older versions.

**Returns** `int` — Tile x, or -1.

**Returns** `int` — Tile y, or -1.

### getGameVersion

```
M2TWEOP.getGameVersion() -> int
```

Which retail build layout the game presents as: 1 for the disc build, 2 for the Steam build. Always answers 2, the layout the game ships against and the answer scripts doing disc-vs-Steam path fixups expect.

**Returns** `int` — Always 2.

### getGroundTypeMoveCost

```
M2TWEOP.getGroundTypeMoveCost(groundType: int) -> float?
```

The movement cost multiplier of a strategic ground type.

| Parameter | Type | Description |
| --- | --- | --- |
| `groundType` | `int` | Ground-type index. |

**Returns** `float?` — The cost, or nil for an unknown type.

### getLastCursorState

```
M2TWEOP.getLastCursorState() -> int
```

The cursor's current mode. ⚠ The NUMBERS are this engine's `CURSOR_MODE` enum and are not in M2TWEOP's order - a script comparing against a literal copied from an older guide will be comparing against the wrong cursor.

**Returns** `int` — A CURSOR_MODE value.

### getLocalFactionID

```
M2TWEOP.getLocalFactionID() -> int
```

The faction the human is playing in the running campaign.

**Returns** `int` — Faction id, or -1 when there is no local faction.

### getMinorSettlementBalance

```
M2TWEOP.getMinorSettlementBalance() -> minorSettlementBalance
```

The secondary-settlement modifier block, live in both ports. Its ten fields scale the income and the population growth of a settlement that is not the main settlement of its region, by how its owner stands with the region's owner. Read and WRITE them - `getMinorSettlementBalance().incomeModifierBase = 0.5`. The defaults are EOP's own, so changing nothing changes nothing.

⚠ Not saved: these are globals, not campaign state. Re-apply from a load handler.

**Returns** `minorSettlementBalance` — The block.

### getModFolderName

```
M2TWEOP.getModFolderName() -> string
```

The last component of getModPath().

**Returns** `string` — e.g. "bare_geomod".

### getModPath

```
M2TWEOP.getModPath() -> string
```

The active mod's directory relative to the game root.

**Returns** `string` — e.g. "mods/bare_geomod". Empty when no mod is active.

### getMount

```
M2TWEOP.getMount(name: string) -> mountStruct?
```

A descr_mount record by name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | As spelled in descr_mount.txt. |

**Returns** `mountStruct?` — nil when no record carries that name.

### getMountByIndex

```
M2TWEOP.getMountByIndex(index: int) -> mountStruct?
```

A descr_mount record by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. getMountCount()-1. |

**Returns** `mountStruct?` — nil when out of range.

### getMountCount

```
M2TWEOP.getMountCount() -> int
```

How many mount records descr_mount.txt declares.

**Returns** `int` — The count.

### getOptions1

```
M2TWEOP.getOptions1() -> options1
```

The first settings block.

**Returns** `options1` — The block.

### getOptions2

```
M2TWEOP.getOptions2() -> options2
```

The second settings block. `getOptions2().campaignSpeed = 99` is the usual way to speed the campaign map up.

**Returns** `options2` — The block.

### getPhalanxOptions

```
M2TWEOP.getPhalanxOptions() -> phalanxOptions
```

The phalanx knobs - brace depth, ready distance, when a pikeman draws his sidearm. A live view onto the engine's own spear-point settings, so a write takes effect on the next update.

**Returns** `phalanxOptions` — The block.

### getPluginPath

```
M2TWEOP.getPluginPath() -> string
```

The directory the Lua entry script was loaded from.

**Returns** `string` — Trailing separator included; empty when no mod shipped one.

### getRebelFaction

```
M2TWEOP.getRebelFaction(name: string) -> eopRebelFaction?
```

A rebel faction's LOOK - banner colour, banner symbol and the character models its generals use - by the faction's internal name from descr_rebel_factions.txt. Scripts commonly repaint it from `onCampaignMapLoaded`. Its `rebelEntry` member is the database record itself.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Rebel faction name, e.g. "Bandits". |

**Returns** `eopRebelFaction?` — Nil when no rebel faction carries that name.

### getRegionOwner

```
M2TWEOP.getRegionOwner(regionID: int) -> factionStruct?
```

The faction that owns a region. The TRUE owner, not the fog-of-war-filtered one - a script is asking the world, not asking on behalf of a player.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionID` | `int` | Region id. |

**Returns** `factionStruct?` — The owner, or nil.

### getReligion

```
M2TWEOP.getReligion(name: string) -> int
```

A religion's index by name. On Rome, by descr_beliefs tag.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Religion name. |

**Returns** `int` — The index, or -1.

### getReligionCount

```
M2TWEOP.getReligionCount() -> int
```

How many religions the data files declare. On Rome, the descr_beliefs count.

**Returns** `int` — Religion count.

### getReligionName

```
M2TWEOP.getReligionName(index: int) -> string
```

A religion's internal name. On Rome, the descr_beliefs tag.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Religion index. |

**Returns** `string` — The name, or "".

### getScriptCounter

```
M2TWEOP.getScriptCounter(counterName: string) -> int
```

An event counter's value, or 0 when there is no such counter. This is the counter family `set_event_counter` writes and `I_EventCounter` tests, not the script-local `declare_counter` one.

| Parameter | Type | Description |
| --- | --- | --- |
| `counterName` | `string` | Counter name. |

**Returns** `int` — The value, or 0.

### getSettlementInfoScroll

```
M2TWEOP.getSettlementInfoScroll() -> settlementInfoScroll?
```

The settlement info scroll, or nil while it is closed.

**Returns** `settlementInfoScroll?` — The scroll, or nil.

### getStratHoveredCoords

```
M2TWEOP.getStratHoveredCoords() -> int, int
```

The campaign-map tile under the mouse cursor.

**Returns** `int` — Tile x, or -1 when the cursor is not over the map.

**Returns** `int` — Tile y, or -1.

### getStratString

```
M2TWEOP.getStratString(key: string) -> string
```

Look a key up in the strat-screen string table.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |

**Returns** `string` — The text, or "" when the key is unknown.

### getTileMoveCost

```
M2TWEOP.getTileMoveCost(originX: int, originY: int, targetX: int, targetY: int) -> float?
```

The movement cost of stepping between two ADJACENT tiles. Not a path solve - this is one edge of the pathfinder's graph.

| Parameter | Type | Description |
| --- | --- | --- |
| `originX` | `int` | From x. |
| `originY` | `int` | From y. |
| `targetX` | `int` | To x, adjacent. |
| `targetY` | `int` | To y, adjacent. |

**Returns** `float?` — The cost, or nil when either tile is off-map.

### getTileRegionID

```
M2TWEOP.getTileRegionID(x: int, y: int) -> int
```

The region a tile belongs to.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `int` — Region id, or -1 for an off-map tile.

### getTileVisibility

```
M2TWEOP.getTileVisibility(faction: factionStruct, xCoord: int, yCoord: int) -> bool?
```

The faction's fog-of-war state for a tile, as a bool - EOP's own reading, which is true for every state except "never seen (initial)", so a tile that was only seen once, or is merely known, also reads true. For "in sight now" test `factionStruct:getTileVisibility(x, y) >= tileVisibility.visible`.

| Parameter | Type | Description |
| --- | --- | --- |
| `faction` | `factionStruct` | The faction. |
| `xCoord` | `int` | Tile x. |
| `yCoord` | `int` | Tile y. |

**Returns** `bool?` — Visibility, or nil for a dead faction or an off-map tile.

### getTooltipActive

```
M2TWEOP.getTooltipActive() -> bool
```

Whether a tooltip is on screen right now.

**Returns** `bool`

### getTrait

```
M2TWEOP.getTrait(name: string) -> traitEntry?
```

A trait record by its export_descr_character_traits name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Trait name. |

**Returns** `traitEntry?` — nil when no record carries that name.

### getTraitByIndex

```
M2TWEOP.getTraitByIndex(index: int) -> traitEntry?
```

A trait record by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. getTraitCount()-1. |

**Returns** `traitEntry?` — nil when out of range.

### getTraitCount

```
M2TWEOP.getTraitCount() -> int
```

How many trait records the data files declare.

**Returns** `int` — The count.

### handleUnitCards

```
M2TWEOP.handleUnitCards(set: bool) -> bool
```

Prefer faction-specific unit card art - ui/units/&lt;faction>/&lt;card> and ui/unit_info/&lt;faction>/&lt;card> - over the shared art. Both ports already do this unconditionally, so passing true SUCCEEDS: it confirms a state that is already on, and there is nothing to switch.

Passing false is refused. There is no way to make the engine ignore a mod's own faction art, and the shared art it would have to fall back to may not exist.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to confirm faction-first lookup; false is refused. |

**Returns** `bool` — True when passed true.

### hideUnknownUnitTooltips

```
M2TWEOP.hideUnknownUnitTooltips(set: bool) -> bool
```

Give an unidentified unit card no tooltip at all instead of the unknown-unit string. Off by default. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to hide the tooltip. |

**Returns** `bool` — True when the write happened.

### ignoreOwnershipRecruitment

```
M2TWEOP.ignoreOwnershipRecruitment(set: bool) -> bool
```

Drop the ownership test from the recruitment filter, so a settlement may recruit a unit whose EDU `ownership` line does not name its faction. Really applied: a script that creates unit records at runtime cannot put a faction into a list the data files never declared.

SCOPE: the recruitment filter and the matching EDB recruit-line cross-check, nothing else. Custom-battle rosters, the editors, bribery, mercenaries, general and bodyguard selection, rebel spawns and the AI's production shortlist all still honour ownership. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to skip the recruitment ownership test. |

**Returns** `bool` — True when the write happened.

### isTileFree

```
M2TWEOP.isTileFree(x: int, y: int) -> bool
```

Is a tile on the map, passable, and unoccupied - the three things that make a spawn coordinate usable.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool` — True when the tile is usable.

### loadGame

```
M2TWEOP.loadGame(path: string) -> bool
```

Load a campaign save. QUEUED: the engine swaps handlers at the top of the next frame, so the calling script runs to its end first. Same path rule as saveGame, `.sav` included, so a name you saved under loads back.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Save name or path. |

**Returns** `bool` — True when the load was queued.

### loadTexture

```
M2TWEOP.loadTexture(path: string) -> int, int, any
```

Load an image off disk and return its size and an opaque handle for ImGui.Image. Supports .dds, .tga, .hdr, and anything WIC reads (.bmp, .dib, .jpg, .png). Prefer .dds at the size it will be drawn - decode and rescale are paid at load. The path is an OS path; a path inside a mounted .pack works too.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Full path, e.g. M2TWEOP.getModPath() .. "/tex/a.dds". |

**Returns** `int` — Width in pixels, 0 on failure.

**Returns** `int` — Height in pixels, 0 on failure.

**Returns** `any` — Opaque handle, or nil on failure - test it rather than assuming the load succeeded.

### logGame

```
M2TWEOP.logGame(message: string)
```

Write a line to the engine log under the script channel.

| Parameter | Type | Description |
| --- | --- | --- |
| `message` | `string` | The line. |

### modelExists

```
M2TWEOP.modelExists(modelName: string) -> bool
```

Does a BATTLE model of this name exist - a `type` out of descr_model_battle, not one of the strategy models `addModelToGame` registers. EOP files it here rather than with the unit rows, so it stays here.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelName` | `string` | Battle model name. |

**Returns** `bool` — True when the model database has it.

### noAiMissileLooseFormation

```
M2TWEOP.noAiMissileLooseFormation(set: bool) -> bool
```

Stop AI units spreading into loose formation when they come under missile, artillery, fire or gunpowder attack. The AI still remembers being shot; it just holds its formation.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` |  |

**Returns** `bool` — True when the write happened.

### noMovementResetOnFlee

```
M2TWEOP.noMovementResetOnFlee(set: bool) -> bool
```

Let a character that fled keep the movement points it had left, instead of being stranded where it landed for the rest of the turn. Applies to the character, its units and anyone travelling with it.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` |  |

**Returns** `bool` — True when the write happened.

### openGateOnStratMap

```
M2TWEOP.openGateOnStratMap(set: bool) -> bool
```

Make every besieged settlement and fort start its battle with the gates open. Normally that is a per-siege roll against the besieger's spy presence; this forces it to succeed. Off by default, and it overrides the roll rather than any one settlement's saved gate state, so it applies to every siege until turned off. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to force gates open. |

**Returns** `bool` — True when the write happened.

### playGameSound

```
M2TWEOP.playGameSound(sound: int) -> bool
```

Play a sound event by its enum value.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `int` | Sound event enum value. |

**Returns** `bool` — True when the event was dispatched.

### reloadScript

```
M2TWEOP.reloadScript() -> bool
```

Restart the script world. Restart-WITH-VALIDATION: a candidate pair of VMs is built and `persistent` carried across, and the swap only happens on a clean load - a failure leaves the running scripts untouched.

**Returns** `bool` — True when the new script world is live.

### resetTooltipText

```
M2TWEOP.resetTooltipText(text: string) -> bool
```

Replace the text of the tooltip that is CURRENTLY SHOWING, without re-triggering its sound. Refused when none is - test `getTooltipActive()` first.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` | The new text. |

**Returns** `bool` — False when no tooltip was up.

### restartLua

```
M2TWEOP.restartLua() -> bool
```

The same operation as `reloadScript`. Kept for compatibility with scripts written against older versions.

**Returns** `bool` — True when the new script world is live.

### saveGame

```
M2TWEOP.saveGame(path: string) -> bool
```

Write a campaign save through the engine's normal save path, synchronously. A path with no separator is a save NAME and lands in the mod's saves folder; anything with a separator is taken verbatim, relative to the game root.

A `.sav` extension is added unless the name already ends in one (any case). The load menu only lists files that end in `.sav`, so a save written without it could never be picked from the UI.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Save name or path. |

**Returns** `bool` — True when the file is on disk.

### scriptCommand

```
M2TWEOP.scriptCommand(command: string, args: string?) -> bool
```

Run one CAMPAIGN-SCRIPT command through the engine's own parser and token table - `set_event_counter`, `spawn_army`, `historic_event` and the rest of the descr_strat command set.

A scope-opening command (if / while / monitor_event) always fails: its terminator is not on the line.

| Parameter | Type | Description |
| --- | --- | --- |
| `command` | `string` | The bare token, e.g. "set_event_counter". |
| `args` | `string?` | The rest of the line, e.g. "my_counter 3". |

**Returns** `bool` — True when the command parsed and ran.

### setAdvancedSettlementInfoScrollFrameSize

```
M2TWEOP.setAdvancedSettlementInfoScrollFrameSize(width: int, height: int) -> bool
```

Override the size of your own settlement's detail scroll. 0 for either keeps the size this engine works out from the resolution, which is the default and usually what you want - M2TWEOP's fixed 442x479 existed because the retail scroll could not size itself. ⚠ Read when the scroll is built.

| Parameter | Type | Description |
| --- | --- | --- |
| `width` | `int` | Width, or 0 to leave it automatic. |
| `height` | `int` | Height, or 0 to leave it automatic. |

**Returns** `bool` — False for a negative size.

### setAncillariesLimit

```
M2TWEOP.setAncillariesLimit(newLimit: int) -> bool
```

How many ancillaries one character may hold. Default 8, ceiling 127 - the ceiling is the save format's, not an arbitrary limit.

| Parameter | Type | Description |
| --- | --- | --- |
| `newLimit` | `int` | 0-127. |

**Returns** `bool` — True when the write happened.

### setApIsShieldPiercing

```
M2TWEOP.setApIsShieldPiercing(set: bool) -> bool
```

Make an armour-piercing attack halve the defender's shield as well as his armour, in melee and at range, in fought battles and in autoresolve. Off by default. On Rome this stacks with a weapon's own shield-piercing flag rather than replacing it. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to let armour-piercing halve shields. |

**Returns** `bool` — True when the write happened.

### setArmourUpgradeModifier

```
M2TWEOP.setArmourUpgradeModifier(modifier: int) -> bool
```

Combat points granted per armour-upgrade level, default 2. Really applied, same as the weapon one.

| Parameter | Type | Description |
| --- | --- | --- |
| `modifier` | `int` | Points per level. |

**Returns** `bool` — True when the write happened.

### setBuildingChainLimit

```
M2TWEOP.setBuildingChainLimit(limit: int) -> bool
```

Raise the building-chain ceiling. There is no ceiling on building chains either, so this is accepted and ignored.

| Parameter | Type | Description |
| --- | --- | --- |
| `limit` | `int` | Ignored. |

**Returns** `bool` — True.

### setConversionLvlFromCastle

```
M2TWEOP.setConversionLvlFromCastle(castleLvl: int, convertToLvl: int) -> bool
```

What level a castle lands on when it converts to a city, per source level. Pass 6 as the target to make that source level unconvertible. Medieval only - Rome has no castle/city split and refuses. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `castleLvl` | `int` | Source castle level, 0 to 5. |
| `convertToLvl` | `int` | Resulting city level 0 to 5, or 6 for 'cannot convert'. |

**Returns** `bool` — True when the write happened.

### setConversionLvlFromCity

```
M2TWEOP.setConversionLvlFromCity(cityLvl: int, convertToLvl: int) -> bool
```

What level a city lands on when it converts to a castle, per source level. Pass 6 as the target to make that source level unconvertible - by default everything from city upwards already is. Medieval only. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `cityLvl` | `int` | Source city level, 0 to 5. |
| `convertToLvl` | `int` | Resulting castle level 0 to 5, or 6 for 'cannot convert'. |

**Returns** `bool` — True when the write happened.

### setEDUUnitsSize

```
M2TWEOP.setEDUUnitsSize(minSize: int, maxSize: int) -> bool
```

The window an EDU `soldiers` line is clamped into, default 1 to 600. Only read while the EDU is parsed, so this has to be called at plugin load - later is too late. The maximum cannot exceed 600: that ceiling sizes fixed-length arrays in the unit and formation code and the horde formation art needs a pixel per man, so asking for more is refused. This is the per-unit-type count from the data file; the unit-size setting still scales it. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `minSize` | `int` | Minimum soldiers per unit type, at least 1. |
| `maxSize` | `int` | Maximum soldiers per unit type, at most 600. |

**Returns** `bool` — True when the write happened.

### setElephantHitpointDamage

```
M2TWEOP.setElephantHitpointDamage(damage: int) -> bool
```

Minimum damage a thrown weapon does to an elephant, default 4 - a floor under the weapon's own damage, not a replacement for it. The autoresolver uses the same number. 0 removes the bonus. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `damage` | `int` | Hit points, 0 or more. |

**Returns** `bool` — True when the write happened.

### setElephantJavBonus

```
M2TWEOP.setElephantJavBonus(bonus: int) -> bool
```

Hit bonus a thrown weapon gets against an elephant, default 10. The autoresolver uses the same number. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `bonus` | `int` | Hit-number bonus. |

**Returns** `bool` — True when the write happened.

### setEnemyArmyUnitsScrollParameters

```
M2TWEOP.setEnemyArmyUnitsScrollParameters(maxSlots: int, maxSlotsInLine: int, iconWidth: int, iconHeight: int) -> bool
```

The card grid on the enemy army, garrison and agent displays. ⚠ Read when each scroll is first built, so set it before one opens. The agent row takes half the slots, as it does by default.

| Parameter | Type | Description |
| --- | --- | --- |
| `maxSlots` | `int` | Cards in the display. Default 20. |
| `maxSlotsInLine` | `int` | Cards per row. Default 10. |
| `iconWidth` | `int` | Card width. Default 36. |
| `iconHeight` | `int` | Card height. Default 46. |

**Returns** `bool` — False when any of the four is below 1.

### setEquipmentCosts

```
M2TWEOP.setEquipmentCosts(equipmentType: int, newCost: int) -> bool
```

Build-point cost of assembling a piece of siege equipment: 0 ram, 1 ladder, 2 siege tower, 3 sap point. Defaults 50, 15, 65, 75. The besieging army's engineer discount still applies on top. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `equipmentType` | `int` | 0 ram, 1 ladder, 2 siege tower, 3 sap point. |
| `newCost` | `int` | Build points. |

**Returns** `bool` — True when the write happened.

### setExpandedString

```
M2TWEOP.setExpandedString(key: string, value: string) -> bool
```

Replace an EXISTING key's text in the expanded string table, in memory. Not saved: re-apply it on load. An unknown key is refused rather than inserted, so a typo is a diagnostic and not a silent no-op.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |
| `value` | `string` | The new text. |

**Returns** `bool` — True when the key existed and was rewritten.

### setExtraHeirSoldiers

```
M2TWEOP.setExtraHeirSoldiers(newSize: int) -> bool
```

Extra bodyguard men the heir gets over the unit's EDU count, default 4. Same timing as the leader bonus. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `newSize` | `int` | Extra men. |

**Returns** `bool` — True when the write happened.

### setExtraLeaderSoldiers

```
M2TWEOP.setExtraLeaderSoldiers(newSize: int) -> bool
```

Extra bodyguard men the faction leader gets over the unit's EDU count, default 6. Does not stack with the heir bonus. Applied when a bodyguard is created and when it replenishes, not to men already in the field. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `newSize` | `int` | Extra men. |

**Returns** `bool` — True when the write happened.

### setGroundTypeMoveCost

```
M2TWEOP.setGroundTypeMoveCost(groundType: int, moveCost: float) -> bool
```

Set a ground type's movement cost. The pathfinder's precomputed per-tile entry costs are invalidated with it, so the change is visible on the next move rather than several turns later.

| Parameter | Type | Description |
| --- | --- | --- |
| `groundType` | `int` | Ground-type index. |
| `moveCost` | `float` | New cost. |

**Returns** `bool` — True when the write happened.

### setGuildCooldown

```
M2TWEOP.setGuildCooldown(turns: int) -> bool
```

Turns a guild waits before offering again after the player declined it, default 10. Medieval only - Rome has no guilds and refuses. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `turns` | `int` | Turns to wait. |

**Returns** `bool` — True when the write happened.

### setKhakiTextColor

```
M2TWEOP.setKhakiTextColor(r: int, g: int, b: int) -> bool
```

Recolour the khaki UI text colour, which most scroll and tooltip body text is drawn in. Default 128, 119, 97. Takes effect on the next UI element built, not on what is already on screen. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `r` | `int` | Red, 0 to 255. |
| `g` | `int` | Green, 0 to 255. |
| `b` | `int` | Blue, 0 to 255. |

**Returns** `bool` — True when the write happened.

### setMaxBgSize

```
M2TWEOP.setMaxBgSize(newSize: int) -> bool
```

Ceiling on a general's bodyguard size, applied after the leader/heir bonus and the character's own bodyguard attributes. 0 means no ceiling, which is the default. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `newSize` | `int` | Maximum men, or 0 for no ceiling. |

**Returns** `bool` — True when the write happened.

### setMercsScrollNumOfLines

```
M2TWEOP.setMercsScrollNumOfLines(line: int) -> bool
```

Accepted and ignored. This set the row count of the retail recruitment panel's fixed slot grid; the panel here sizes itself from the number of cards and scrolls, so it already shows everything on offer.

| Parameter | Type | Description |
| --- | --- | --- |
| `line` | `int` | Ignored. |

**Returns** `bool` — True.

### setMercsScrollParameters

```
M2TWEOP.setMercsScrollParameters(maxSlots: int, maxSlotsInLine: int, maxSlots2: int, maxSlotsInLine2: int, traitsHeight: int) -> bool
```

Accepted and ignored, for the same reason as `setMercsScrollNumOfLines`.

| Parameter | Type | Description |
| --- | --- | --- |
| `maxSlots` | `int` | Ignored. |
| `maxSlotsInLine` | `int` | Ignored. |
| `maxSlots2` | `int` | Ignored. |
| `maxSlotsInLine2` | `int` | Ignored. |
| `traitsHeight` | `int` | Ignored. |

**Returns** `bool` — True.

### setMinBgSize

```
M2TWEOP.setMinBgSize(newSize: int) -> bool
```

Floor on a general's bodyguard size. 0 means no floor, which is the default. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `newSize` | `int` | Minimum men, or 0 for no floor. |

**Returns** `bool` — True when the write happened.

### setModel

```
M2TWEOP.setModel(xCoord: int, yCoord: int, modelId: int, modelId2: int?) -> bool
```

Put a registered model on whatever stands on a tile - a settlement, a fort and its walls, a port and its dock, a watchtower or a resource. Both the three- and the four-argument form are accepted; the three-argument one uses the same model for both slots.

The override is remembered against the TILE, so it survives a settlement upgrade, a culture conversion and a save/load - but it is not itself saved, so re-apply it after loading like any other script state.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` | Tile x. |
| `yCoord` | `int` | Tile y. |
| `modelId` | `int` | Settlement / fort / port / watchtower / resource model. |
| `modelId2` | `int?` | Fort wall or port dock model. |

**Returns** `bool` — True when the tile and the model id are both valid.

### setOffmapModel

```
M2TWEOP.setOffmapModel(settlement: string, path: string, scale: float, isPort: bool?) -> bool
```

Override a settlement or its port on the horizon in the next battle. Reapply after loading a save.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `string` | Internal settlement label. |
| `path` | `string` | Path to a .cas asset from the mod folder. |
| `scale` | `float` | Positive size multiplier, as in descr_offmap_models.txt. |
| `isPort` | `bool?` | True for the port, false or omitted for the settlement. |

**Returns** `bool` — True if the override was recorded.

### setPerfectSpy

```
M2TWEOP.setPerfectSpy(set: bool) -> bool
```

Make every spy mission succeed and every spy see everything. Covers both the passive spying range and chance and the active mission roll. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | True to make spying infallible. |

**Returns** `bool` — True when the write happened.

### setPhalanxMissileDefense

```
M2TWEOP.setPhalanxMissileDefense(bonus: int) -> bool
```

Missile defence a phalanx grants, default 4. A shot at a unit in phalanx has its hit number reduced by this much. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `bonus` | `int` | Defence points; negative makes the formation easier to hit. |

**Returns** `bool` — True when the write happened.

### setReligionsLimit

```
M2TWEOP.setReligionsLimit(newLimit: int) -> bool
```

Raise the religion-count ceiling. There is no ceiling - descr_religions sizes the database - so this is accepted and ignored.

| Parameter | Type | Description |
| --- | --- | --- |
| `newLimit` | `int` | Ignored. |

**Returns** `bool` — True.

### setSchiltromMissileDefense

```
M2TWEOP.setSchiltromMissileDefense(bonus: int) -> bool
```

Missile defence a schiltrom grants, default 1. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `bonus` | `int` | Defence points; negative makes the formation easier to hit. |

**Returns** `bool` — True when the write happened.

### setScriptCounter

```
M2TWEOP.setScriptCounter(counterName: string, value: int) -> bool
```

Set an event counter, creating it when absent. Writes EVENT_MANAGER so a monitor watching the counter fires. Both games.

| Parameter | Type | Description |
| --- | --- | --- |
| `counterName` | `string` | Counter name. |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setShieldWallMissileDefense

```
M2TWEOP.setShieldWallMissileDefense(bonus: int) -> bool
```

Missile defence a shield wall grants, default 0 - the formation never had one, so setting this gives it one for the first time. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `bonus` | `int` | Defence points. |

**Returns** `bool` — True when the write happened.

### setStratString

```
M2TWEOP.setStratString(key: string, value: string) -> bool
```

Replace an EXISTING key's text in the strat-screen string table. The key space there is frozen at compile time, so a new key cannot be added and is refused.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |
| `value` | `string` | The new text. |

**Returns** `bool` — True when the key existed and was rewritten.

### setTextureCacheSize

```
M2TWEOP.setTextureCacheSize(size: int?) -> bool
```

The texture pool's byte budget. There is no fixed texture pool: residency follows what the frame actually references, so there is no budget to set. Returns false.

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | `int?` | Optional and ignored - EOP takes no argument here. |

**Returns** `bool` — False.

### setWatchTowerRange

```
M2TWEOP.setWatchTowerRange(newRange: int) -> bool
```

Watchtower sight range, in tiles. Really applied: every existing watchtower's fog of war is recomputed on the spot, so the change is visible immediately. Range 0-64; anything outside is refused. Not saved: re-apply on load.

| Parameter | Type | Description |
| --- | --- | --- |
| `newRange` | `int` | Sight range in tiles, 0 to 64. |

**Returns** `bool` — True when the write happened.

### setWeaponBonusModifier

```
M2TWEOP.setWeaponBonusModifier(modifier: int) -> bool
```

Combat points granted per weapon-upgrade level, default 3. Really applied: it backs the upgrade multiplier, so combat, the unit card, tooltips and the AI strength evaluation all move with it.

| Parameter | Type | Description |
| --- | --- | --- |
| `modifier` | `int` | Points per level. |

**Returns** `bool` — True when the write happened.

### toggleConsole

```
M2TWEOP.toggleConsole() -> bool
```

Show or hide the in-game console.

**Returns** `bool` — Always true.

### toggleDeveloperMode

```
M2TWEOP.toggleDeveloperMode() -> bool
```

Not implemented; returns false. EOP's developer mode is its own ImGui inspector - an interactive strat-map tile viewer and a battle-map object (worldpkgdesc) overrider. Neither tool exists here. The engine's text developer console is `toggleConsole`, and there are a strat editor and a battle editor besides.

**Returns** `bool` — Always false.

### toggleUnitsBMapHighlight

```
M2TWEOP.toggleUnitsBMapHighlight() -> bool
```

Flip whether holding the waypoint shortcut also highlights every unit on the battle map. On by default. This toggles rather than sets, so calling it twice restores the previous state. Not saved: re-apply on load.

**Returns** `bool` — True.

### unloadTexture

```
M2TWEOP.unloadTexture(image: any) -> bool
```

Release a texture loaded by loadTexture. Unloading twice, or unloading something that was never a handle, is a no-op rather than an error.

| Parameter | Type | Description |
| --- | --- | --- |
| `image` | `any` | The third return of loadTexture. |

**Returns** `bool` — True if this call was the one that freed it.

### unlockGameConsoleCommands

```
M2TWEOP.unlockGameConsoleCommands() -> bool
```

Unlock the dev console's command set. There is no release-mode gate to lift - `control` and the rest are always available - so this only confirms the unlocked state and succeeds.

**Returns** `bool` — Always true.

### unlockWeaponLimit

```
M2TWEOP.unlockWeaponLimit() -> bool
```

Unlock the third weapon-upgrade level. All three levels are already live, so this is accepted and ignored.

**Returns** `bool` — True.

### useEopFrontiers

```
M2TWEOP.useEopFrontiers(set: bool) -> bool
```

Not implemented; returns false. Nothing to do with drawing: EOP's flag replaces the CAMPAIGN AI's frontier, ambush and deep-frontier tile sets with ones its own code recomputes after the campaign map loads. This engine computes the same sets itself and bakes them into map.rwm, so swapping the algorithm from a script is not offered.

| Parameter | Type | Description |
| --- | --- | --- |
| `set` | `bool` | Ignored. |

**Returns** `bool` — False.
