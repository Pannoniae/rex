---
title: "recruitmentCapability"
description: "One pooled-unit recruitment capability - the recruit_pool line."
slug: modders/scripting/reference/lua/recruitmentcapability
titleCaseHeadings: false
---

One pooled-unit recruitment capability - the recruit_pool line. A read-only snapshot; the EDB record behind it is writable through `edbEntry`. Medieval II only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `eduIndex` | `int`<br />read-only | The unit type's index, in the numbering scripts use elsewhere. |
| `initialSize` | `float`<br />read-only | Pool size when the building completes. |
| `maxSize` | `float`<br />read-only | Pool cap. |
| `replenishRate` | `float`<br />read-only | Pool growth per turn. |
| `retrainOnly` | `bool`<br />read-only | Whether the line only allows retraining. |
| `xp` | `int`<br />read-only | Experience the pool's units start with. |
