---
title: "rebelUnit"
description: "One unit type a rebel faction can raise, with the armour, weapon and size overrides its descr_rebel_factions line carries."
slug: modders/scripting/reference/lua/rebelunit
titleCaseHeadings: false
---

One unit type a rebel faction can raise, with the armour, weapon and size overrides its descr_rebel_factions line carries. Addressed as (record, category, slot).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `armour` | `int`<br />read/write | The armour upgrade level the raised unit starts with. |
| `category` | `int`<br />read/write | The row's own UNIT_CATEGORY tag. Writing it does NOT move the row into a different bucket - the bucket is half of this row's address - so a row whose tag and bucket disagree is still offered as its bucket's category. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `soldierCount` | `int`<br />read/write | How many men this row raises, or -1 for the unit type's own size. Clamped to the same 0-500 range the text parser enforces. |
| `unitName` | `string`<br />read/write | The export_descr_unit type this row names. The write is REFUSED for a name the unit database does not have: the revolt path looks the name up and indexes the result without checking for -1, so an unknown name is an out-of-bounds read the next time this faction revolts. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `weapon` | `int`<br />read/write | The weapon upgrade level the raised unit starts with. |
