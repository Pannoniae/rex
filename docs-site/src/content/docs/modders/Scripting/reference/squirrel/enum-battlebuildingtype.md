---
title: "Enum.BattleBuildingType"
description: "The kind of battlefield building an object is."
slug: modders/scripting/reference/squirrel/enum-battlebuildingtype
titleCaseHeadings: false
---

The kind of battlefield building an object is. Sparse on purpose: EOP names only the four values its callers test for, and the engine's enum has more.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ambient` | `int`<br />constant | An ambient building - scenery that can be entered or knocked down. |
| `gate` | `int`<br />constant | A settlement gate. |
| `tower` | `int`<br />constant | A wall tower. |
| `wall` | `int`<br />constant | A wall section. |
