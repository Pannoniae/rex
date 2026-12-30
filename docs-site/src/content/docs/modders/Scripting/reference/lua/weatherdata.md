---
title: "weatherData"
description: "The live weather block: the fog range, the wind strength and the current precipitation."
slug: modders/scripting/reference/lua/weatherdata
titleCaseHeadings: false
---

The live weather block: the fog range, the wind strength and the current precipitation. One per process, so this reference never goes stale.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `fogMax` | `float`<br />read/write | Distance at which fog is total. Medieval II only. Writable, must be above `fogMin`; same lifetime as `fogMin`. |
| `fogMin` | `float`<br />read/write | Distance at which fog starts. Medieval II only - Rome's weather block carries no authored fog range, so it reads 0 and refuses writes there. Writable in Medieval II and pushed straight into the live lighting; must be below `fogMax`. ⚠ Inside a battle the keyframer re-evaluates the pair every tick, so the value holds for the tick; outside one it holds until the next day setup. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `rainLevel` | `int`<br />read/write | How heavy the precipitation is: 0 dry, 1 drizzle, 2 light, 3 heavy, 4 torrential. Writable, same lifetime as `rainType`. |
| `rainType` | `int`<br />read/write | The current precipitation type: 0 none, 1 rain, 2 hail, 3 snow, 4 dust. Writable. ⚠ In Medieval II the weather keyframer re-evaluates it every battle tick, so inside a battle it holds for the tick; Rome re-stamps it at the next weather transition. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `windStrength` | `float`<br />read/write | Current wind strength - the interpolated result, which is the same number `campaignStruct.windSpeed` reports, not the authored per-period value. Writing it is the same operation as writing `campaignStruct.windSpeed`, and it holds until the next gust. |
