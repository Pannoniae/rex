---
title: "aiFaction"
description: "A faction's campaign AI controller - the container the long-term goal director and the production priorities hang off."
slug: modders/scripting/reference/lua/aifaction
titleCaseHeadings: false
---

A faction's campaign AI controller - the container the long-term goal director and the production priorities hang off. Held by faction id, so it stays usable outside `onAiTurn`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiPersonality` | `aiPersonality?`<br />read/write | This faction's global production controller. It holds the faction-wide build and recruit priorities and owns one `aiProductionController` per region. The write is refused for the same ownership reason as `LTGD`; the contents are writable. |
| `faction` | `factionStruct?`<br />read/write | The faction this AI controller belongs to. The write is refused - the AI object is created with its faction and reassigning the pointer would leave every controller under it pointing at the old one. |
| `factionID` | `int`<br />read/write | The faction's id. Same value as `faction.factionID`; refused for the same reason. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `LTGD` | `aiLongTermGoalDirector?`<br />read/write | This faction's long-term goal director - the component that decides who to invade, who to ally with and how hard to defend. nil for a faction whose AI has not been built. The write is refused: the AI faction OWNS this object and deletes it, so storing another faction's would leak one and double-free the other. Everything the director decides with is writable on the director itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
