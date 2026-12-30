---
title: "game.displayDb"
description: "The two descr_campaign_db display numbers a script has a real use for."
slug: modders/scripting/reference/squirrel/game-displaydb
titleCaseHeadings: false
---

The two descr_campaign_db display numbers a script has a real use for. Medieval only - Rome has no campaign database, and both rows refuse there.

## Functions

### setSoldierBarLimit

```
game.displayDb.setSoldierBarLimit(limit: int) -> bool
```

Set the army strength bar's scale-switch point.

| Parameter | Type | Description |
| --- | --- | --- |
| `limit` | `int` | New limit. |

**Returns** `bool` — True when the write happened.

### setSoldierBarScale

```
game.displayDb.setSoldierBarScale(scale: int) -> bool
```

Set the soldiers-per-strength-bar-level count.

| Parameter | Type | Description |
| --- | --- | --- |
| `scale` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### soldierBarLimit

```
game.displayDb.soldierBarLimit() -> int
```

Soldier count above which the army strength bar switches scale.

**Returns** `int` — The limit.

### soldierBarScale

```
game.displayDb.soldierBarScale() -> int
```

Soldiers per army-strength-bar level. Setting it absurdly high is how mods hide the strength display entirely.

**Returns** `int` — Soldiers per level.
