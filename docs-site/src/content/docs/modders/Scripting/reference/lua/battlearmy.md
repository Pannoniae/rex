---
title: "battleArmy"
description: "An army's battle statistics record."
slug: modders/scripting/reference/lua/battlearmy
titleCaseHeadings: false
---

An army's battle statistics record. Every field is engine bookkeeping that the next casualty or the end of the battle rewrites, so every write is refused. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `army` | `armyStruct?`<br />read/write | The army these statistics are for. |
| `battleOdds` | `float`<br />read/write | The odds the army was given of winning. |
| `character` | `character?`<br />read/write | The army's general, or nil when it has none. |
| `generalHPRatioLost` | `float`<br />read/write | The fraction of the general's hitpoints lost. |
| `generalNumKillsBattle` | `int`<br />read/write | How many enemies the general killed personally. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `initialStrength` | `float`<br />read/write | The army's strength when it deployed. |
| `numKilledGenerals` | `int`<br />read/write | How many enemy generals this army killed. |
| `unitCount` | `int`<br />read/write | How many units have statistics records in this army. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getBattleUnit

```
battleArmy:getBattleUnit(index: int) -> battleUnit?
```

A unit's battle statistics record by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. unitCount-1. |

**Returns** `battleUnit?` — nil when the index is out of range.
