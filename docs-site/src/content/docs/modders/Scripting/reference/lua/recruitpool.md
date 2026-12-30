---
title: "recruitPool"
description: "A recruitment line of a building level."
slug: modders/scripting/reference/lua/recruitpool
titleCaseHeadings: false
---

A recruitment line of a building level. The same engine node as `capability`, with the pooling fields named. Note that the engine's list this comes from holds EVERY non-value capability, not only pools - agents, agent limits, ancillaries and unit limits are in here too, which is why the getters below check the type.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `agentAmount` | `int`<br />read/write | ⚠ The name is a misnomer: this reads the SAME field as `experience` and gates on the SAME type 5, so on a genuine agent line it reads -1 and on a pool it reads the experience. Kept for compatibility with scripts written against older versions. |
| `agentLimit` | `int`<br />read/write | ⚠ The name is a misnomer: this gates on category 4, which is ANCILLARY rather than agent limit, so it reads the level off an ancillary line and not off an agent-limit one. Kept for compatibility with scripts written against older versions. |
| `agentType` | `int`<br />read/write | ⚠ The name is a misnomer: this gates on categories 3 and 4, which are AGENT_LIMIT and ANCILLARY rather than AGENT and AGENT_LIMIT. Kept for compatibility with scripts written against older versions. |
| `capabilityType` | `int`<br />read/write | Same field as capability.capabilityType. 5 is a recruitment pool; anything else in this list is an agent, an agent limit, an ancillary or a unit limit. |
| `experience` | `int`<br />read/write | Starting experience of units from this pool; -1 when the line is not a pool. ⚠ The setter is UNGATED - it writes the shared level field whatever the line's type. Kept for compatibility with scripts written against older versions. |
| `gainPerTurn` | `float`<br />read/write | Replenishment per turn. Changing it does NOT retroactively adjust what a settlement has already banked - that is game state, not a cache. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `initialSize` | `float`<br />read/write | How many units the pool starts with when the building is built. Reads 0 and refuses writes on Rome, which has no recruitment pooling at all. |
| `maxSize` | `float`<br />read/write | Pool cap. Lowering it does not drain an already-banked surplus. |
| `unitID` | `int`<br />read/write | EDU record index of the unit this pool recruits; -1 when the line is not a pool. ⚠ The setter is ungated, the same way `experience`'s is. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
