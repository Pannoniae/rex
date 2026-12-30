---
title: "FactionDiplomacy"
description: "What one faction thinks of another."
slug: modders/scripting/reference/squirrel/factiondiplomacy
titleCaseHeadings: false
---

What one faction thinks of another. Directed STORAGE - read both directions for the asymmetric fields - but about half the fields are a property of the relationship and writing one writes both cells.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `assistFailures` | `int`<br />read/write | Times aid was promised and not delivered. |
| `assists` | `int`<br />read/write | Times the first came to the second's aid. |
| `balance` | `int`<br />read/write | Net denari the second owes the first. The engine only offers a delta, so the setter applies the difference. |
| `emptyThreats` | `int`<br />read/write | Threats made and not followed through. 0-2: the engine clamps its own increment there and cannot bring a larger value down. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasMilitaryAccess` | `bool`<br />read/write | Whether the first may march through the second's territory. Writing also arms the escape window. |
| `hasTradeRights` | `bool`<br />read-only | Whether the two have trade rights. Set it with Campaign.setStance. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isKnown` | `bool`<br />read/write | Whether the two have met. Writable both ways; the meeting's other records are separate fields. Writes both cells. |
| `isProtectorate` | `bool`<br />read-only | Whether the first is the second's protectorate. Set it with Campaign.setStance. |
| `isTrustworthy` | `bool`<br />read/write | Whether the first still trusts the second. One-way in the ENGINE - it can be lost, not regained - but writable both ways here. Directed. |
| `lastMeetingSucceeded` | `bool`<br />read/write | Whether the last talks ended in agreement. This, turnsSinceLastMeeting and successfulMeetings move together when a real meeting ends; set all three to describe one. Writes both cells. |
| `leaveTerritoryTimer` | `int`<br />read/write | Turns left to leave the second's land after access was revoked; -1 means no window is open. Writing it lengthens or shortens a window but does not GRANT access - hasMilitaryAccess does, and re-arms the timer. |
| `previousState` | `int`<br />read/write | The stance before the current one: 0 allied, 100 suspicious, 200 neutral, 400 hostile, 600 at war. Pure history - nothing is derived from it. Writes both cells. |
| `protectoratePayment` | `int`<br />read/write | Protectorate denari paid this turn. |
| `standing` | `float`<br />read/write | How much the first likes the second, -1.0 to 1.0, clamped to the database's range on write. Medieval II only. |
| `state` | `int`<br />read/write | The current stance, same five values. Prefer Campaign.setStance - a write here moves the number without the message, the ally cascade or the AI's reaction. |
| `successfulMeetings` | `int`<br />read/write | Meetings that ended in agreement minus the ones that did not - ⚠ it really can go negative. Writes both cells. |
| `treatiesBroken` | `int`<br />read/write | How many treaties the first has BROKEN with the second. A running total the AI's trust model reads. |
| `tributePerTurn` | `int`<br />read/write | Denari of tribute received each turn. |
| `tributeTurnsLeft` | `int`<br />read/write | Turns of tribute left to pay. |
| `turnsAllied` | `int`<br />read/write | Total turns spent allied - a running total the engine adds to each round and never resets. Writes both cells. |
| `turnsAsProtectorate` | `int`<br />read/write | Turns as a protectorate. Medieval II only. ⚠ Zeroed at the end of any turn this is not a protectorate. Directed. |
| `turnsAtCurrentStance` | `int`<br />read/write | Turns at the current stance; reset to 0 whenever the stance moves. Medieval II only; 0 in Rome, which refuses the write. Writes both cells. |
| `turnsAtWar` | `int`<br />read/write | Total turns spent at war. Writes both cells. |
| `turnsSinceCeasefire` | `int`<br />read/write | Turns since an agreed ceasefire; -1 means there is none, and the counter only survives while the two are neutral. Writable from -1 up. Medieval II only. Writes both cells. |
| `turnsSinceLastMeeting` | `int`<br />read/write | Rounds since the two last talked - zeroed on a meeting, incremented each round, so a written value keeps counting up. Writes both cells. |
| `turnsSinceMapInfoTrade` | `int`<br />read/write | Rounds since the first last got map information from the second. Writable anywhere on the ramp: 0 means traded this turn, a large value means long overdue. Directed. |
| `turnsWithMilitaryAccess` | `int`<br />read/write | Turns with military access. Medieval II only. ⚠ Zeroed at the end of any turn the access flag is off. Directed. |
| `turnsWithTradeRights` | `int`<br />read/write | Turns with trade rights. Medieval II only. ⚠ Zeroed at the end of any turn the two are not trading. Writes both cells. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `validThreats` | `int`<br />read/write | Threats made and kept. 0-2, same clamp. ⚠ An empty threat zeroes this one. |
| `winsInBattle` | `int`<br />read/write | Battles the first has won against the second. Directed. |

## Methods

### isValid

```
FactionDiplomacy.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
