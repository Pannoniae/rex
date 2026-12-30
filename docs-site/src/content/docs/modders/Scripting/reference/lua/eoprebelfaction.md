---
title: "eopRebelFaction"
description: "A rebel faction's LOOK: banner colour, banner symbol and the character models its generals use."
slug: modders/scripting/reference/lua/eoprebelfaction
titleCaseHeadings: false
---

A rebel faction's LOOK: banner colour, banner symbol and the character models its generals use. Held index-parallel to the rebel record and read at the banner draw itself. Get one with `M2TWEOP.getRebelFaction(name)`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `bannerBlue` | `int`<br />read/write | Blue channel of the banner colour, 0-255. |
| `bannerGreen` | `int`<br />read/write | Green channel of the banner colour, 0-255. |
| `bannerRed` | `int`<br />read/write | Red channel of the banner colour, 0-255. Out-of-range writes are refused. |
| `bannerSet` | `bool`<br />read/write | Whether the three channels above are used. False - the default - means a stack of this rebel faction flies the slave faction's own colour, which is the engine's behaviour. An army that sets its OWN `armyStruct.bannerSet` still wins over this. |
| `bannerSymbol` | `string`<br />read-only | The banner symbol name last passed to `setBannerSymbol`, or empty. |
| `characterModelNum` | `int`<br />read-only | How many character models this rebel faction has been given. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `name` | `string`<br />read/write | The rebel faction's internal name - the same string as `rebelEntry.name`. Writing it renames the record for real, with the same region re-key as `rebelFaction.name`. |
| `rebelEntry` | `rebelFaction?`<br />read/write | The descr_rebel_factions record this look belongs to. The write is refused - the two tables are index-parallel, so re-pointing one would produce two script objects that disagree about which record they describe. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### addCharacterModel

```
eopRebelFaction:addCharacterModel(modelName: string) -> bool
```

Add a strategy-map model this rebel faction's generals may use. Appends to the list. Every rebel general of this faction ALREADY ON THE MAP is re-stamped immediately, so calling this from `onCampaignMapLoaded` takes effect at once. Which model a given general gets is a hash of his own id, so it is stable for his lifetime rather than reshuffling each turn.

| Parameter | Type | Description |
| --- | --- | --- |
| `modelName` | `string` | A strat model name. |

**Returns** `bool` — False for an empty name.

### clearCharacterModels

```
eopRebelFaction:clearCharacterModels() -> bool
```

Drop every character model. `addCharacterModel` appends, so a script that runs its setup twice ends up with each model listed twice - clear the list first.

**Returns** `bool` — Always true.

### getCharacterModel

```
eopRebelFaction:getCharacterModel(index: int) -> string
```

One character model by position.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 to characterModelNum-1. |

**Returns** `string` — Empty when the index is out of range.

### setBannerSymbol

```
eopRebelFaction:setBannerSymbol(bannerName: string) -> bool
```

Set the symbol shown on this rebel faction's standards, by the name it was registered under with `M2TWEOP.addBanner`. The two calls may come in either order - the name is resolved when a standard is drawn, not when it is set. A name nothing is registered under leaves the stack on its culture's rebel standard.

| Parameter | Type | Description |
| --- | --- | --- |
| `bannerName` | `string` | As passed to M2TWEOP.addBanner. |

**Returns** `bool` — True - the name is always recorded.
