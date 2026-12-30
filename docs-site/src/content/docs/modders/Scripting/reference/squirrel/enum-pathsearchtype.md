---
title: "Enum.PathSearchType"
description: "Which strategy-map pathfinding search to run - what the search is allowed to walk through and what it is looking for."
slug: modders/scripting/reference/squirrel/enum-pathsearchtype
titleCaseHeadings: false
---

Which strategy-map pathfinding search to run - what the search is allowed to walk through and what it is looking for.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `avoidZoc` | `int`<br />constant | Route around enemy zones of control. |
| `direct` | `int`<br />constant | Direct route, ignoring most constraints. |
| `ignoreZoc` | `int`<br />constant | Ignore zones of control. |
| `landingPoints` | `int`<br />constant | Find places a fleet can land an army. |
| `militaryAccess` | `int`<br />constant | Route that respects military access rights. |
| `region` | `int`<br />constant | Search constrained to one region. |
| `strategic` | `int`<br />constant | Long-range strategic route. |
