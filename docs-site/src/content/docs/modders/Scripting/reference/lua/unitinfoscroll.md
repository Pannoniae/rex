---
title: "unitInfoScroll"
description: "The unit info scroll, while it is open."
slug: modders/scripting/reference/lua/unitinfoscroll
titleCaseHeadings: false
---

The unit info scroll, while it is open. Reads nil when it is not.

It shows one of two things and the two rows below say which: a unit that exists, or the TYPE of one nobody has recruited yet - a queue entry, a mercenary on offer, a browser preview. Exactly one of `unit` and `eduEntry` answers.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `eduEntry` | `eduEntry?`<br />read-only | The EDU record the open scroll is previewing. Nil whenever `unit` answers: a unit that exists carries its own type, and filling both in would leave a script unable to tell the two cases apart. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `mercenary` | `mercPoolUnit?`<br />read-only | The mercenary offer the open scroll is previewing. Nil unless the scroll was opened from a mercenary panel. |
| `recruitmentItem` | `table?`<br />read-only | The recruitment queue entry the open scroll is previewing, shaped like a `unitInQueue`. Nil unless the scroll was opened from a queue or an options item. ⚠ READ-ONLY, unlike the settlement's own `unitInQueue`: that one is addressed by settlement and index and a write goes back through those, while the scroll hands out the item alone with no owner behind it. |
| `unit` | `unit?`<br />read-only | The unit the open scroll is about. Nil when the scroll is previewing a type rather than showing a unit - read `eduEntry` then. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
