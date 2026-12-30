---
title: "eopProductionHelper"
description: "The unit-buying helper for an alternative campaign AI, reached through eopAiConfig.getProductionHelper()."
slug: modders/scripting/reference/lua/eopproductionhelper
titleCaseHeadings: false
---

The unit-buying helper for an alternative campaign AI, reached through `eopAiConfig.getProductionHelper()`. Stored and read back; no game system consumes these values yet - this engine's own production AI decides what a faction builds.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `costMultiplier` | `float`<br />read/write | A unit's cost is multiplied by this before being compared against the treasury, so a higher number is more cautious. The amount actually spent is unaffected. Default 2.0. |
| `enabled` | `int`<br />read/write | Whether that helper would run. Default true. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `logProduction` | `bool`<br />read/write | Whether it would log each unit it bought. Default true. |
| `minMoney` | `int`<br />read/write | Treasury below which that AI would not buy at all. Default 1000. |
| `upkeepTurns` | `int`<br />read/write | How many turns of a unit's upkeep the treasury must cover before that AI would consider buying it. Default 8. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
