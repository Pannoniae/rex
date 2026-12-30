---
title: "Enum.StackSortKey"
description: "Sort keys for army:sortStack."
slug: modders/scripting/reference/squirrel/enum-stacksortkey
titleCaseHeadings: false
---

Sort keys for `army:sortStack`. Plugin-defined ordering, not an engine enum; 0 is reserved as "no further key" so the first key can never be 0.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiUnitValue` | `int`<br />constant | Sort by the AI's own valuation of the unit. |
| `category` | `int`<br />constant | Sort by unit category (infantry, cavalry, siege...). |
| `categoryClass` | `int`<br />constant | Sort by the combined category-and-class classification. |
| `class` | `int`<br />constant | Sort by unit class (heavy, light, skirmish...). |
| `eduType` | `int`<br />constant | Sort by the unit's entry in export_descr_unit. |
| `experience` | `int`<br />constant | Sort by experience chevrons. |
| `soldierCount` | `int`<br />constant | Sort by the number of soldiers left in the unit. |
