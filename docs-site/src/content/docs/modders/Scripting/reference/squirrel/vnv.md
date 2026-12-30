---
title: "vnv"
description: "The traits and ancillaries databases (export_descr_character_traits.txt and export_descr_ancillaries.txt)."
slug: modders/scripting/reference/squirrel/vnv
titleCaseHeadings: false
---

The traits and ancillaries databases (export_descr_character_traits.txt and export_descr_ancillaries.txt). Process-lifetime records, not campaign state: an edit through one of these is NOT saved and has to be re-applied after a load.

## Functions

### ancillary

```
vnv.ancillary(name: string) -> Ancillary?
```

An ancillary record by its internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The ancillary name. |

**Returns** `Ancillary?` — The record, or null.

### ancillaryAt

```
vnv.ancillaryAt(index: int) -> Ancillary?
```

An ancillary record by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-based DB index. |

**Returns** `Ancillary?` — The record, or null.

### ancillaryCount

```
vnv.ancillaryCount() -> int
```

How many ancillary records the data files declare.

**Returns** `int` — Record count.

### trait

```
vnv.trait(name: string) -> TraitType?
```

A trait record by its internal name.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The trait name. |

**Returns** `TraitType?` — The record, or null.

### traitAt

```
vnv.traitAt(index: int) -> TraitType?
```

A trait record by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-based DB index. |

**Returns** `TraitType?` — The record, or null.

### traitCount

```
vnv.traitCount() -> int
```

How many trait records the data files declare.

**Returns** `int` — Record count.
