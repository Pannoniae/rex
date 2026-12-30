---
title: "decisionValuesLTGD"
description: "One faction's whole AI stance towards one other faction: the defensive and invasion postures, their priorities, the diplomacy wants and the point totals behind "
slug: modders/scripting/reference/lua/decisionvaluesltgd
titleCaseHeadings: false
---

One faction's whole AI stance towards one other faction: the defensive and invasion postures, their priorities, the diplomacy wants and the point totals behind them. Held as (owner, target) faction ids, so it stays usable for the campaign; writing during `onCalculateLTGD` is the intended way to steer the campaign AI.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `allianceAgainst` | `int`<br />read/write | How much the faction wants an alliance directed AGAINST this one. |
| `atWar` | `bool`<br />read/write | The AI's own record of being at war with this faction. Rewritten from the diplomacy state on every assessment, so a write biases the current pass rather than declaring anything. |
| `canForceInvade` | `bool`<br />read/write | Whether a naval or forced invasion is allowed to overwrite the computed invasion stance. Medieval II only; reads false and refuses writes in Rome, whose attitude carries a betrayal flag in that slot instead. |
| `defendPriority` | `int`<br />read/write | How badly it wants that defensive posture. Unclamped. |
| `defendType` | `int`<br />read/write | How the faction intends to defend against this one: 0 minimal, 1 normal, 2 raid, 3 frontline, 4 fortified, 5 defend in depth. |
| `forceInvade` | `bool`<br />read/write | Set when the invasion must happen this turn regardless of the strength test. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `invadePriority` | `int`<br />read/write | How badly it wants to invade. The organic band is roughly 250-800; the global strategy director gives its single attack slot to the highest, so pinning this very high starves everything else. |
| `invasionType` | `int`<br />read/write | How the faction intends to attack this one: 0 build up then crush, 1 immediate, 2 raids, 3 opportunistic, 4 start planning, 5 do not invade. Anything below 5 counts as an invasion intent. |
| `pointsDefense` | `int`<br />read/write | Points total for how likely this faction is to succeed in invading us. `defendType` is derived from this. |
| `pointsInvasion` | `int`<br />read/write | Points total for how good an idea invading looks. `invasionType` is derived from this. |
| `ptsAlliance` | `int`<br />read/write | Points total for how much it wants to be allied with this faction. |
| `ptsDesire` | `int`<br />read/write | Points total for how much it wants this faction's territory. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `wantAlly` | `bool`<br />read/write | Whether it wants an alliance. |
| `wantBeProtect` | `bool`<br />read/write | Whether it wants to become this faction's protectorate. |
| `wantOfferProtect` | `bool`<br />read/write | Whether it wants to offer protectorate status to this faction. |
| `wantPeace` | `bool`<br />read/write | Whether the faction wants a ceasefire with this one. |
