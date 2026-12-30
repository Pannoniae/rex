---
title: "eopAiConfig"
description: "The global knobs for an alternative campaign AI, reached through M2TWEOP.getEopAiConfig()."
slug: modders/scripting/reference/lua/eopaiconfig
titleCaseHeadings: false
---

The global knobs for an alternative campaign AI, reached through `M2TWEOP.getEopAiConfig()`. Stored and read back; no game system consumes these values yet - the game runs its own campaign AI. The first write logs one line saying so.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aggressionFactor` | `float`<br />read/write | Attack weighting. Stored and read back; no game system consumes these values yet. |
| `aidFactor` | `float`<br />read/write | Ally-support weighting. Stored and read back; no game system consumes these values yet. |
| `defenseFactor` | `float`<br />read/write | Defence weighting. Stored and read back; no game system consumes these values yet. |
| `enabled` | `bool`<br />read/write | Whether that AI would run. Stored and read back; no game system consumes these values yet. |
| `enableLogging` | `bool`<br />read/write | Whether that AI would log its decisions. Stored and read back; no game system consumes these values yet. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `invadePriorityFactor` | `float`<br />read/write | Scale applied to invade priorities. Stored and read back; no game system consumes these values yet. |
| `maxTurnSearchCount` | `int`<br />read/write | How many turns ahead that AI would plan. Stored and read back; no game system consumes these values yet. |
| `moveCostFactor` | `float`<br />read/write | Distance penalty. Stored and read back; no game system consumes these values yet. |
| `nonBorderFactor` | `float`<br />read/write | Weighting for targets that do not border the faction. Stored and read back; no game system consumes these values yet. |
| `powerFactor` | `float`<br />read/write | Relative-strength weighting. Stored and read back; no game system consumes these values yet. |
| `residenceFactor` | `float`<br />read/write | Home-region weighting. Stored and read back; no game system consumes these values yet. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getFactionData

```
eopAiConfig:getFactionData(fac: factionStruct) -> aiFactionData?
```

The per-faction weighting block for one faction. ⚠ Existing scripts call this with a DOT rather than a colon; both work.

| Parameter | Type | Description |
| --- | --- | --- |
| `fac` | `factionStruct` |  |

**Returns** `aiFactionData?` — nil for a dead or null faction reference.

### getProductionHelper

```
eopAiConfig:getProductionHelper() -> eopProductionHelper
```

EOP's AI production helper. ⚠ Called with a DOT rather than a colon; both work.

**Returns** `eopProductionHelper` — The helper.
