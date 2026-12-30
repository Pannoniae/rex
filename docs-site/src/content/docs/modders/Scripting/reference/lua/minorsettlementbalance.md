---
title: "minorSettlementBalance"
description: "Income and growth modifiers for SECONDARY settlements - the ones that are not the main settlement of their region."
slug: modders/scripting/reference/lua/minorsettlementbalance
titleCaseHeadings: false
---

Income and growth modifiers for SECONDARY settlements - the ones that are not the main settlement of their region. The block is live: a secondary's farm, trade and mining income, its devastation expense and its population growth are scaled by how its owner stands with the REGION's owner, and these ten numbers are that scale. Taxes are deliberately NOT scaled.

Every default is EOP's, so an unscripted campaign behaves exactly as EOP's balanceMinorSettStats patch did. ⚠ NOT SAVED - these are globals, not campaign state, so re-apply a change from a load handler.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `growthModifierAllianceOffset` | `float`<br />read/write | Added to `growthModifierBase` when the two factions are ALLIED. Default 0.40. May be negative. |
| `growthModifierBase` | `float`<br />read/write | Population-growth multiplier in the same case. Default 0.25. Must be >= 0. |
| `growthModifierNeutralOffset` | `float`<br />read/write | Added to `growthModifierBase` in the same case. Default 0.20. May be negative. |
| `growthModifierOwnFaction` | `float`<br />read/write | Growth multiplier in the same case, again replacing the base rather than adding to it. Default 0.75. In Medieval II this scales three population pips (farming level, farms built, trade); Rome has no trade population factor, so there it scales two. Must be >= 0. |
| `growthModifierTradeRightsOffset` | `float`<br />read/write | The growth half of the trade-rights offset. Default 0.15. May be negative. |
| `incomeModifierAllianceOffset` | `float`<br />read/write | Added to `incomeModifierBase` when the two factions are ALLIED. Default 0.30. Additive, so a negative value is allowed and means an allied enclave earns less than a neutral one. |
| `incomeModifierBase` | `float`<br />read/write | Income multiplier for a secondary whose owner is not the region's owner, before the diplomatic offsets below are added. Default 0.0 - a foreign enclave earns its owner nothing unless a treaty says otherwise. Must be >= 0. |
| `incomeModifierNeutralOffset` | `float`<br />read/write | Added to `incomeModifierBase` when the two factions are not allied and not at war. Default 0.15. May be negative. |
| `incomeModifierOwnFaction` | `float`<br />read/write | Income multiplier for a secondary whose owner IS the region's owner - the ordinary case of a second town in your own province. Not an offset: it replaces the base entirely. Default 0.75. Must be >= 0. |
| `incomeModifierTradeRightsOffset` | `float`<br />read/write | Added on top when the two factions have TRADE RIGHTS, whichever stance they are in - it stacks with the alliance or neutral offset. Default 0.30. May be negative. |
