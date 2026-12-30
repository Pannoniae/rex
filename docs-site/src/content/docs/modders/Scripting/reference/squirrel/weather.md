---
title: "Weather"
description: "The live weather block: the fog range, the wind strength and the current precipitation."
slug: modders/scripting/reference/squirrel/weather
titleCaseHeadings: false
---

The live weather block: the fog range, the wind strength and the current precipitation.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `fogMax` | `float`<br />read/write | Distance at which fog is total. Medieval II only. Must be above fogMin. |
| `fogMin` | `float`<br />read/write | Distance at which fog starts. Medieval II only; 0 in Rome, whose weather block carries no authored fog range and refuses the write. Must be below fogMax - the renderer caches 1/(end-start) beside the pair. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `rainLevel` | `int`<br />read/write | How heavy the precipitation is: 0 dry, 1 drizzle, 2 light, 3 heavy, 4 torrential. |
| `rainType` | `int`<br />read/write | The current precipitation type: 0 none, 1 rain, 2 hail, 3 snow, 4 dust. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `windStrength` | `float`<br />read/write | Current wind strength - the same number Campaign.windSpeed reports. Writing it rebuilds the wind velocity too, and holds until the next gust. |

## Methods

### isValid

```
Weather.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
