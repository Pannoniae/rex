---
title: "capability"
description: "One capability line of a building level - what the line DOES, as opposed to when it applies."
slug: modders/scripting/reference/lua/capability
titleCaseHeadings: false
---

One capability line of a building level - what the line DOES, as opposed to when it applies. The same engine node is also presented as a `recruitPool`; the two tables differ only in which of its fields they name.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `bonus` | `int`<br />read/write | The line's additive bonus - the `bonus N` form in the EDB. Base values are max-stacked across buildings and bonuses are summed, which is why a negative capability has to use this half. |
| `capabilityID` | `int`<br />read/write | The line's subject, whatever capabilityType says that is: a capability type, an agent type, an ancillary, or a unit index. One union, so writing it under the wrong capabilityType produces a line the engine reads as something else. |
| `capabilityLvl` | `int`<br />read/write | The line's base value - the bare number in the EDB. -1 means the line contributes through `bonus` instead. ⚠ Reported as an integer: the value is stored as a float, so an EDB that gave it a fraction loses the fraction here. |
| `capabilityType` | `int`<br />read/write | Which KIND of capability this line is (the engine's CAPABILITY_CATEGORY): 0 a plain value, 1 recruit, 2 agent, 3 agent limit, 4 ancillary, 5 recruitment pool. Deciding this decides which of capabilityID / unitID / agentType actually means anything - they are one union. Writing it does not convert the line, it reinterprets it. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
