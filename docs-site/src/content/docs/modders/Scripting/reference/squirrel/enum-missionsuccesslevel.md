---
title: "Enum.MissionSuccessLevel"
description: "The values behind eventTrigger.missionSuccessLevel."
slug: modders/scripting/reference/squirrel/enum-missionsuccesslevel
titleCaseHeadings: false
---

The values behind `eventTrigger.missionSuccessLevel`. The EOP skin turns these into strings; the Squirrel payload keeps the integer, so this is how a Squirrel handler names one.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `highlySuccessful` | `int`<br />constant | The mission was highly successful. |
| `notSuccessful` | `int`<br />constant | The mission failed. |
| `partlySuccessful` | `int`<br />constant | The mission was partly successful. |
| `slightlySuccessful` | `int`<br />constant | The mission was slightly successful. |
