---
title: "Enum.RansomType"
description: "The values behind eventTrigger.ransomType."
slug: modders/scripting/reference/squirrel/enum-ransomtype
titleCaseHeadings: false
---

The values behind `eventTrigger.ransomType`. The EOP skin turns these into strings; the Squirrel payload keeps the integer, so this is how a Squirrel handler names one.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `cannotPayRansom` | `int`<br />constant | The captor's offer could not be paid. |
| `execute` | `int`<br />constant | The prisoners were executed. |
| `ransom` | `int`<br />constant | The prisoners were ransomed. |
| `release` | `int`<br />constant | The prisoners were released. |
