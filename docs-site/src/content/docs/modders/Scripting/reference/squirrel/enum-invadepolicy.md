---
title: "Enum.InvadePolicy"
description: "How the campaign AI intends to go after one particular enemy faction."
slug: modders/scripting/reference/squirrel/enum-invadepolicy
titleCaseHeadings: false
---

How the campaign AI intends to go after one particular enemy faction.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `buildup` | `int`<br />constant | Build up to maximum force, then attack. |
| `immediate` | `int`<br />constant | Attack immediately and hard. |
| `none` | `int`<br />constant | Do not invade this faction. |
| `opportunistic` | `int`<br />constant | Take and hold one particular region. |
| `raids` | `int`<br />constant | Raid only - damage and withdraw. |
| `start` | `int`<br />constant | Do not invade yet; move troops towards the border. |
