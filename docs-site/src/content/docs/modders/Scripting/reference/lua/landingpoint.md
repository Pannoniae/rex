---
title: "landingPoint"
description: "One place a fleet can put an army ashore in a region."
slug: modders/scripting/reference/lua/landingpoint
titleCaseHeadings: false
---

One place a fleet can put an army ashore in a region. Read-only snapshot; the two tiles are live references.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `landTile` | `tileStruct?`<br />read-only | The tile the army lands on. |
| `moveCost` | `float`<br />read-only | Movement cost to reach it. |
| `seaTile` | `tileStruct?`<br />read-only | The sea tile the fleet unloads from. |
