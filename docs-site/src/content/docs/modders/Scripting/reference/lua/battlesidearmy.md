---
title: "battleSideArmy"
description: "One army's slot on its side: the reinforcement and withdraw flags, and the deployment areas."
slug: modders/scripting/reference/lua/battlesidearmy
titleCaseHeadings: false
---

One army's slot on its side: the reinforcement and withdraw flags, and the deployment areas. Identified by the army itself, so it reads nil the moment that army is gone. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `army` | `armyStruct?`<br />read/write | The army this slot holds. It is the slot's identity; the write is refused. Not writable: the army IS the slot's identity - this reference, the statistics entry, the deployment areas and the player seat are all keyed by that pointer. |
| `canWithdraw` | `bool`<br />read/write | Whether this army may withdraw from the battlefield. Writable - the withdraw UI and the AI both read it fresh. |
| `deployAreaCount` | `int`<br />read-only | How many deployment areas this army has. |
| `deploymentArea` | `deploymentAreaS?`<br />read-only | The army's first deployment area. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isReinforcement` | `bool`<br />read/write | Whether this army came on as a reinforcement. Writable - it is PROVENANCE, not list membership: which list an army is in is its slot, and an army that has already marched on still reads true. Four things read it live: reinforcements are let out of the alliance's shared deployment zone, a non-AI reinforcement is handed to the player, the post-battle wrap-up stamps the army with it, and scripted-battle setup picks the first non-reinforcement army as the one to reinforce. MULTIPLAYER: the control-style reader is a simulation input, so writing this differently on two machines desynchronises the battle. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getDeployArea

```
battleSideArmy:getDeployArea(index: int) -> deploymentAreaS?
```

A deployment area by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. deployAreaCount-1. |

**Returns** `deploymentAreaS?` — nil when the index is out of range.
