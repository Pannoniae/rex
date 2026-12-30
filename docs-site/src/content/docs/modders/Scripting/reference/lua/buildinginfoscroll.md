---
title: "buildingInfoScroll"
description: "The building info scroll, while it is open."
slug: modders/scripting/reference/lua/buildinginfoscroll
titleCaseHeadings: false
---

The building info scroll, while it is open. Reads nil when it is not.

Same two-case shape as the unit scroll: `building` for one that stands, `edbEntry` for one the player is only looking at. `settlement` answers in both cases.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `building` | `building?`<br />read-only | The building the open scroll is about, when it is one that already stands. Nil for a queue entry or a browser preview - read `edbEntry` then. |
| `edbEntry` | `edbEntry?`<br />read-only | The EDB record the open scroll is previewing. Nil whenever `building` answers. Answers for every preview the scroll can show: a construction-queue entry, a tech-tree entry, and the building browser's per-LEVEL preview - the last one names the whole chain, since a single level is not separately addressable. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `settlement` | `settlementStruct?`<br />read-only | The settlement the scroll is about - the one that owns the building, or the one whose construction options are being browsed. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
