---
title: "BattleSideArmy"
description: "One army's slot on its side."
slug: modders/scripting/reference/squirrel/battlesidearmy
titleCaseHeadings: false
---

One army's slot on its side. Identified by the army, so it reads null the moment that army is gone. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `army` | `Army?`<br />read-only | The army this slot holds. Not writable: the army IS the slot's identity - this reference, the statistics entry, the deployment areas and the player seat are all keyed by that pointer. |
| `canWithdraw` | `bool`<br />read/write | Whether this army may withdraw from the battlefield. |
| `deploymentArea` | `DeploymentArea?`<br />read-only | Its first deployment area. |
| `deploymentAreaCount` | `int`<br />read-only | How many deployment areas it has. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isReinforcement` | `bool`<br />read/write | Whether it came on as a reinforcement. PROVENANCE, not list membership - which list an army is in is its slot, and one that has already marched on still reads true. Read live by the shared-deployment-zone opt-out, the control-style choice, the post-battle wrap-up and scripted-battle setup. MULTIPLAYER: the control-style reader is a simulation input, so a non-deterministic write desynchronises the battle. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### deploymentAreaAt

```
BattleSideArmy.deploymentAreaAt(index: int) -> DeploymentArea?
```

A deployment area by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `DeploymentArea?`

### isValid

```
BattleSideArmy.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
