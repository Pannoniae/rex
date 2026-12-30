---
title: "fbxModel"
description: "An .fbx file loaded by M2TWEOPFBX.addFbxModel."
slug: modders/scripting/reference/lua/fbxmodel
titleCaseHeadings: false
---

An .fbx file loaded by `M2TWEOPFBX.addFbxModel`. Place instances of it on the map with `M2TWEOPFBX.addFbxObject`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `boneCount` | `int`<br />read-only | Bones in the model's matrix palette. Bone 0 is always the identity, so an unskinned model reports 1. |
| `duration` | `float`<br />read-only | Length of the played animation in seconds; 0 when there is none. |
| `frameCount` | `int`<br />read-only | Sampled animation frames. 1 means the file has no animation, or its first animation never moves anything. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `id` | `int`<br />read-only | The model id the script chose when calling `addFbxModel`. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `modelPath` | `string`<br />read-only | The path the .fbx was loaded from. |
| `objectCount` | `int`<br />read-only | How many objects are currently placed with this model. |
| `texturePath` | `string`<br />read-only | The path of the .dds bound when the model draws. |
| `triangleCount` | `int`<br />read-only | Triangles in the imported mesh. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `vertexCount` | `int`<br />read-only | Vertices in the imported mesh, after welding. |
