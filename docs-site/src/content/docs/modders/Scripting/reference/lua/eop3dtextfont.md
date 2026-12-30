---
title: "eop3dTextFont"
description: "A font request made with M2TWEOP3dObjects.makeTextFont."
slug: modders/scripting/reference/lua/eop3dtextfont
titleCaseHeadings: false
---

A font request made with `M2TWEOP3dObjects.makeTextFont`. Opaque; pass it to `make3dText`. ⚠ The name, weight and italic flag are recorded and then ignored - arbitrary system fonts are not rasterised at runtime, so all map text draws in the built-in font.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
