---
title: "mounts"
description: "The descr_mount database: one record per horse, camel, elephant, chariot or scorpion cart the data files declare."
slug: modders/scripting/reference/squirrel/mounts
titleCaseHeadings: false
---

The descr_mount database: one record per horse, camel, elephant, chariot or scorpion cart the data files declare. Process-lifetime, not campaign state - an edit is NOT saved and has to be re-applied after a load.

## Functions

### at

```
mounts.at(index: int) -> Mount?
```

A mount record by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-based record index. |

**Returns** `Mount?` — The record, or null.

### byName

```
mounts.byName(name: string) -> Mount?
```

A mount record by its internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | As spelled in descr_mount.txt. |

**Returns** `Mount?` — The record, or null when undeclared.

### count

```
mounts.count() -> int
```

How many mount records descr_mount.txt declares.

**Returns** `int` — Record count; 0 before load.

### ofUnitType

```
mounts.ofUnitType(type: UnitType) -> Mount?
```

The mount a unit type rides.

| Parameter | Type | Description |
| --- | --- | --- |
| `type` | `UnitType` | The unit type. |

**Returns** `Mount?` — The record, or null when it rides none.
