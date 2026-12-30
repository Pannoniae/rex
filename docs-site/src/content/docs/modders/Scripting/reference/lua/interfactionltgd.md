---
title: "interFactionLTGD"
description: "The campaign AI's picture of one faction's position relative to another: shared border, frontline strength and the two 'is this my strongest / weakest neighbour"
slug: modders/scripting/reference/lua/interfactionltgd
titleCaseHeadings: false
---

The campaign AI's picture of one faction's position relative to another: shared border, frontline strength and the two 'is this my strongest / weakest neighbour' flags. Not symmetric - (a, b) and (b, a) are different rows. Refilled at the end of each faction's turn.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `borderTiles` | `int`<br />read/write | Length of the border shared with the other faction, in tiles. |
| `frontLineBalance` | `int`<br />read/write | Free army strength sitting in provinces that border the other faction. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasAllianceAgainst` | `int`<br />read/write | Whether an alliance exists directed against the other faction. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isStrongestNeighbour` | `int`<br />read/write | Whether the other faction is the strongest of this one's neighbours. ⚠ Older versions had this and `isWeakestNeighbour` the wrong way round, so a script reading the two was reading them swapped; here they mean what they say. |
| `isWeakestNeighbour` | `int`<br />read/write | Whether the other faction is the weakest of this one's neighbours. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
