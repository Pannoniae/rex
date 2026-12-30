---
title: "Enum.ProductionBias"
description: "A hint the campaign AI's global production controller pushes onto a settlement, biasing what it builds and recruits."
slug: modders/scripting/reference/squirrel/enum-productionbias
titleCaseHeadings: false
---

A hint the campaign AI's global production controller pushes onto a settlement, biasing what it builds and recruits.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `abandon` | `int`<br />constant | Likely to be lost; do not invest. |
| `assassins` | `int`<br />constant | Recruit assassins. |
| `buildStrengthLimit` | `int`<br />constant | Do not build units weaker than this threshold. |
| `conflict` | `int`<br />constant | Likely to be attacked soon. |
| `diplomats` | `int`<br />constant | Recruit diplomats. |
| `frontier` | `int`<br />constant | A frontier province, but not under immediate threat. |
| `frontline` | `int`<br />constant | On the front line and in the fighting. |
| `increaseGarrison` | `int`<br />constant | Garrison is too small - build troops. |
| `merchants` | `int`<br />constant | Recruit merchants. |
| `priests` | `int`<br />constant | Recruit priests. |
| `qualityUnits` | `int`<br />constant | Favour tough units over cost-efficient ones. |
| `ships` | `int`<br />constant | Build ships. |
| `spies` | `int`<br />constant | Recruit spies. |
| `tax` | `int`<br />constant | Large population, poor connectivity - build for tax. |
| `trade` | `int`<br />constant | Well connected - build for trade. |
