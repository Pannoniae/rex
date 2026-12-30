---
title: "eopSound"
description: "A sound a script loaded with M2TWEOPSounds.createEOPSound."
slug: modders/scripting/reference/lua/eopsound
titleCaseHeadings: false
---

A sound a script loaded with `M2TWEOPSounds.createEOPSound`. Opaque: pass it back to the other `M2TWEOPSounds` functions. Reads nil once it has been deleted, and ids are never reused, so a stale one can never turn into somebody else's sound.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
