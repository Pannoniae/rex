---
title: "guild"
description: "One guild from descr_guilds.txt: which building it needs and what its three level thresholds are."
slug: modders/scripting/reference/lua/guild
titleCaseHeadings: false
---

One guild from descr_guilds.txt: which building it needs and what its three level thresholds are. Medieval II only - Rome has no guild system, so every guild accessor there reads empty.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `entry` | `edbEntry`<br />read/write | The building chain this guild is built as. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `id` | `int`<br />read/write | The guild handle. Read-only - the write is refused with a log line, because the handle is the guild's position in the database and settlements store it. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `level1` | `int`<br />read/write | Points needed for the first guild level. Takes effect on the next evaluation; there is nothing cached against it. |
| `level2` | `int`<br />read/write | Points needed for the second guild level. |
| `level3` | `int`<br />read/write | Points needed for the third guild level. |
| `name` | `string`<br />read/write | The guild's internal name, e.g. "assassins_guild". |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
