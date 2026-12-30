---
title: "Enum.SelectMode"
description: "How unit:select folds a unit into the current selection."
slug: modders/scripting/reference/squirrel/enum-selectmode
titleCaseHeadings: false
---

How unit:select folds a unit into the current selection. The engine's own selection path reads the live ctrl/shift keys; a script click has none, so it says which it means.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `add` | `int`<br />constant | Keep the rest of the selection and add this one. |
| `replace` | `int`<br />constant | Drop the rest of the selection and select this one. |
| `toggle` | `int`<br />constant | Keep the rest of the selection and flip this one. |
