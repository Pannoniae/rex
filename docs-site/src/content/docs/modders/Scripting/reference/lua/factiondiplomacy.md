---
title: "factionDiplomacy"
description: "What one faction thinks of another."
slug: modders/scripting/reference/lua/factiondiplomacy
titleCaseHeadings: false
---

What one faction thinks of another. DIRECTED: the engine keeps (a,b) and (b,a) separately, so read both for the symmetric picture. Addressed by the faction pair, not by a pointer into the matrix - the matrix is resized when the faction count changes. ⚠ About half the fields are a property of the RELATIONSHIP rather than of one direction, and the engine asserts the two cells agree: the stance, the previous stance, `isKnown`, `lastDiplomaticResult`, `turnsSinceLastMeeting`, `diplomaticSuccess` and the ally / war / state / trade / ceasefire durations. Writing one of those writes BOTH cells for you.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `diplomaticBalance` | `int`<br />read/write | Net denari B owes A through diplomacy. Writable: the engine only offers a delta, so the setter applies the difference. |
| `diplomaticSuccess` | `int`<br />read/write | Meetings that ended in agreement, minus the ones that did not - ⚠ it really can go negative. Writable; writes both cells. |
| `factionStanding` | `float`<br />read/write | How much A likes B, -1.0 to 1.0. Writing clamps to the database's range. Medieval II only - Rome stores an integer aggression level on a different scale, so it reads 0 and refuses writes there. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasMilitaryAccess` | `bool`<br />read/write | Whether A may march through B's territory. Writing also arms the escape window, which is what lets an army already inside leave without it counting as an invasion. |
| `hasTradeRights` | `bool`<br />read-only | Whether the two have trade rights. Read-only - use `setDipStance(dipRelType.trade, ...)`, which toggles. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isKnown` | `bool`<br />read/write | Whether the two have met. Writable both ways - clearing it puts the pair back to "have not met", and the meeting's other records are separate fields with their own rows. Writes both cells. |
| `isProtectorate` | `bool`<br />read-only | Whether A is B's protectorate. Read-only - use `setDipStance(dipRelType.suzerain, ...)`. |
| `isTrustWorthy` | `bool`<br />read/write | Whether A still trusts B. One-way in the ENGINE - nothing wins the flag back - but writable both ways here. Directed: this is A's opinion of B, and the mirror cell is left alone. |
| `lastDiplomaticResult` | `bool`<br />read/write | Whether the last talks ended in agreement. Writable. The engine moves this, `turnsSinceLastMeeting` and `diplomaticSuccess` together when a real meeting ends; set all three to describe a whole meeting. Writes both cells. |
| `lastMapInfoTrade` | `int`<br />read/write | Rounds since A last got map information from B. Writable anywhere on the ramp: 0 means "traded this turn", a large value means long overdue. Directed. |
| `leaveTerritoryTimer` | `int`<br />read/write | Turns left for A's armies to leave B's land after access was revoked; -1 means no window is open. Writable - it lengthens or shortens a window that is already open - but it does not GRANT access. Write `hasMilitaryAccess` for that, which re-arms the timer. |
| `numAssistFailures` | `int`<br />read/write | Times A promised aid and did not come. Writable; a running total, never reset. |
| `numAssists` | `int`<br />read/write | Times A came to B's aid. Writable; a running total, never reset. |
| `numEmptyThreats` | `int`<br />read/write | Threats A made and did not follow through. Writable, 0-2 - the engine clamps its own increment at 2, so anything higher is a value it could never produce or bring back down. |
| `numTreaties` | `int`<br />read/write | ⚠ The name is a misnomer: this counts the treaties A has BROKEN with B, not the treaties between them. Kept for compatibility with scripts written against older versions. Writable - a running total the AI's trust model reads, never reset. |
| `numTurnsAccess` | `int`<br />read/write | Turns with military access. Medieval II only. Writable, but ⚠ the engine zeroes it at the end of any turn the access flag is off. Directed. |
| `numTurnsAllied` | `int`<br />read/write | Total turns spent allied. Writable; the engine adds one every round the two are allied and never resets it, so a written value carries on from there. Writes both cells. |
| `numTurnsCeasefire` | `int`<br />read/write | Turns since an agreed ceasefire; -1 means there is none. Writable from -1 up. ⚠ It only survives while the two are neutral - go to war and the next round puts it back to -1. Medieval II only. Writes both cells. |
| `numTurnsProtectorate` | `int`<br />read/write | Turns as a protectorate. Medieval II only. Writable, but ⚠ the engine zeroes it at the end of any turn this cell is not a protectorate. Directed. |
| `numTurnsState` | `int`<br />read/write | Turns at the current stance. Medieval II only; reads 0 and refuses writes in Rome, whose attitude keeps no such counter. Writable, and reset to 0 whenever the stance moves. Writes both cells. |
| `numTurnsTrade` | `int`<br />read/write | Turns with trade rights. Medieval II only. Writable, but ⚠ the engine ZEROES it at the end of any turn the two are not trading. Writes both cells. |
| `numTurnsWar` | `int`<br />read/write | Total turns spent at war. Writable, same shape as `numTurnsAllied`. Writes both cells. |
| `numValidThreats` | `int`<br />read/write | Threats A made and kept. Writable, 0-2, same clamp as `numEmptyThreats`. ⚠ An empty threat zeroes this one; setting this does not touch the empty count. |
| `previousState` | `int`<br />read/write | The stance before the current one: 0 allied, 100 suspicious, 200 neutral, 400 hostile, 600 at war. Writable - it is pure history and nothing is derived from it - and it holds until the stance next moves. Writes both cells. |
| `protectoratePayment` | `int`<br />read/write | Denari A pays B in protectorate money this turn. |
| `state` | `int`<br />read/write | The current stance, same five values. ⚠ Use `setDipStance` instead of writing this: a write here rolls the previous stance, resets the stance clock and drops military access, but not the message, the ally cascade or the pathfinder re-plan. Writes both cells. |
| `tributeAmount` | `int`<br />read/write | Denari of tribute A receives from B each turn. |
| `tributeDuration` | `int`<br />read/write | Turns of tribute left to pay. |
| `turnsSinceLastMeeting` | `int`<br />read/write | Rounds since the two last talked. Writable - the engine zeroes it on a meeting and adds one a round, so a written value keeps counting up from there. Writes both cells. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `winsInBattle` | `int`<br />read/write | Battles A has won against B. Writable; a running total, never reset. Directed. |
