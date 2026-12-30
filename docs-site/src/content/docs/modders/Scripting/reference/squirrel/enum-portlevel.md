---
title: "Enum.PortLevel"
description: "Port tier, as port.level reports it."
slug: modders/scripting/reference/squirrel/enum-portlevel
titleCaseHeadings: false
---

Port tier, as port.level reports it. The level tracks the port BUILDING's own level, and only a fishing village is without a dock object.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `dockyard` | `int`<br />constant | A dockyard. |
| `fishingVillage` | `int`<br />constant | A free fishing village. Every coastal settlement starts with one and it has no dock object. |
| `seaPort` | `int`<br />constant | A sea port. |
| `shipwright` | `int`<br />constant | A shipwright. |
