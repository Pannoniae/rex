---
title: "settlementInfoScroll"
description: "The settlement info scroll, while it is open."
slug: modders/scripting/reference/lua/settlementinfoscroll
titleCaseHeadings: false
---

The settlement info scroll, while it is open. Reads nil when it is not.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `character` | `character?`<br />read-only | The character the scroll's governor panel shows: the one it was opened for, else the settlement's governor; nil when neither. An M2EX addition: the original EOP has no such field, so a script that must also run under EOP should check it for nil. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `settlement` | `settlementStruct?`<br />read-only | The settlement the open scroll is showing. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getUIStrings

```
settlementInfoScroll:getUIStrings() -> table
```

The block of eight scroll text strings and their colours.

⚠ INERT. The settlement scroll has no fixed per-string colour block - the text is built from the layout and coloured from the font and colour tables - so there is nothing behind these eight names. The table is returned with the right shape and the right keys so that existing scripts keep running, but writing a colour into it changes nothing on screen.

**Returns** `table` — An inert eight-key colour block: incomeString, incomeValue, publicOrderString, publicOrderValue, populationString, populationValue, populationGrowthString, populationGrowthValue, each with thickness/red/green/blue.
