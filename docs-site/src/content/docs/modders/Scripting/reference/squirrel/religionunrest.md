---
title: "religionUnrest"
description: "Runtime overrides for the EDB religious_unrest_bonus distribution described by <religion_unrest> in descr_settlement_mechanics.xml."
slug: modders/scripting/reference/squirrel/religionunrest
titleCaseHeadings: false
---

Runtime overrides for the EDB religious_unrest_bonus distribution described by &lt;religion_unrest> in descr_settlement_mechanics.xml. set() wins over the file for this campaign and persists until cleared. Pass a religion name and/or a settlement label to override one belief or one settlement; leave both empty for the campaign-wide value.

## Functions

### clear

```
religionUnrest.clear(religion: string, settlement: string) -> bool
```

Clear runtime religion-unrest overrides: everything, one religion, or one settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `religion` | `string` | Belief name, or "". |
| `settlement` | `string` | Settlement label, or "". |

**Returns** `bool` — True when the clear was accepted.

### get

```
religionUnrest.get(field: string, religion: string, settlement: string) -> string
```

Read the effective religion-unrest field value after XML + runtime overrides.

| Parameter | Type | Description |
| --- | --- | --- |
| `field` | `string` | Field name. |
| `religion` | `string` | Belief name, or "". |
| `settlement` | `string` | Settlement label, or "". |

**Returns** `string` — Enum/boolean spelling, formatted number, or "" on error.

### listFields

```
religionUnrest.listFields() -> string
```

List the field names accepted by set()/get(), one per line.

**Returns** `string` — Newline-separated field names.

### set

```
religionUnrest.set(field: string, value: string, religion: string, settlement: string) -> bool
```

Set one religion-unrest field (global, per-religion or per-settlement).

| Parameter | Type | Description |
| --- | --- | --- |
| `field` | `string` | Field name; listFields() reports the accepted names. |
| `value` | `string` | Number, enum name (e.g. highest_first) or true/false. |
| `religion` | `string` | Belief name to override, or "" for global/per-settlement. |
| `settlement` | `string` | Settlement label to override, or "" for global/per-religion. |

**Returns** `bool` — True when the override was accepted.
