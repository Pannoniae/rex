---
title: "Enum.MountClass"
description: "The broad class of a unit's mount."
slug: modders/scripting/reference/squirrel/enum-mountclass
titleCaseHeadings: false
---

The broad class of a unit's mount. WARNING: value 3 is EOP's `infantry`, but the engine's mount class 3 is the chariot.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `camel` | `int`<br />constant | Camel. |
| `elephant` | `int`<br />constant | Elephant. |
| `horse` | `int`<br />constant | Horse. |
| `infantry` | `int`<br />constant | EOP's name for "no mount". Reads as the engine's chariot class - see the ENUMS.md divergence table. |
