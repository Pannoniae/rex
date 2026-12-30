---
title: "fbxObject"
description: "One placed instance of an fbxModel: a position, a size, and three flags."
slug: modders/scripting/reference/lua/fbxobject
titleCaseHeadings: false
---

One placed instance of an `fbxModel`: a position, a size, and three flags. Everything about it is also reachable through the `M2TWEOPFBX.*` functions.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `drawType` | `int`<br />read/write | Where the object is drawn: 1 strategy map, 2 battle map, 0 both. Default 1. Anything else is refused. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `id` | `int`<br />read-only | The object id the script chose when calling `addFbxObject`. ⚠ ids are not required to be unique - `getFbxObject` returns the first match. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isAnimate` | `bool`<br />read/write | Whether the file's animation plays. False freezes the pose at the first frame. Default true. |
| `isDraw` | `bool`<br />read/write | Whether the object is drawn at all. Default true. |
| `model` | `fbxModel?`<br />read-only | The model this object draws. |
| `size` | `float`<br />read/write | Uniform scale. Default 0.001. A zero or negative value is refused. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
