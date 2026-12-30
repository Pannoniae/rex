---
title: "MoveDigest"
description: "Everything worth reaching inside a character's movement range, in one snapshot: the settlements, forts, resources, characters and armies the flood can get to or"
slug: modders/scripting/reference/squirrel/movedigest
titleCaseHeadings: false
---

Everything worth reaching inside a character's movement range, in one snapshot: the settlements, forts, resources, characters and armies the flood can get to or get NEXT to, plus the reachable tiles themselves.

The only thing on Character that is a SNAPSHOT rather than a live view. Nothing keeps it in step with the map - build it, use it, drop it inside the same turn. Every list is a plain array sorted by `moveCost`, cheapest first, so `sort` re-orders it by anything else: `d.armies.sort(@(a, b) b.strength <=> a.strength)`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `armies` | `MoveDigestArmy[]`<br />read-only | The stacks those characters COMMAND. A garrison sitting inside a settlement is not here; it is that settlement row's `strength`. |
| `character` | `Character?`<br />read-only | The character this was built for. |
| `characters` | `MoveDigestCharacter[]`<br />read-only | Characters in range, this one excluded. |
| `extents` | `MovementExtents?`<br />read-only | The flood itself, for per-tile questions the lists do not answer. ⚠ a live view, not part of the snapshot - reading it re-asks the pathfinder. |
| `forts` | `MoveDigestFort[]`<br />read-only | Forts in range. |
| `movePoints` | `float`<br />read-only | The pool the costs were charged against - the character's own points plus its army's. |
| `resources` | `MoveDigestResource[]`<br />read-only | Map resources whose OWN tile is reachable - a resource is worked by standing on it, so there is no next-to fallback here. |
| `searchType` | `int`<br />read-only | The zone-of-control rules the flood was run under, as asked for. |
| `settlements` | `MoveDigestSettlement[]`<br />read-only | Settlements in range. |
| `tiles` | `MoveDigestTile[]`<br />read-only | Every tile reachable within `turns`, the character's own excluded. This is the long one - a few turns of cavalry is thousands of entries. |
| `turns` | `int`<br />read-only | The turn budget, as asked for. Every list is filtered to it, `tiles` included. |
| `x` | `int`<br />read-only | Where that character was standing. |
| `y` | `int`<br />read-only | Where that character was standing. |
