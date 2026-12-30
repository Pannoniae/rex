---
title: "campaignDbExtra"
description: "41 of descr_campaign_db's settings, grouped by topic rather than in the file's own order."
slug: modders/scripting/reference/lua/campaigndbextra
titleCaseHeadings: false
---

41 of descr_campaign_db's settings, grouped by topic rather than in the file's own order. Every field is a live CampaignDB static: a write takes effect at the next read, and nothing caches any of them. Medieval II only - Rome has no descr_campaign_db and no CampaignDB class, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `addInitialWithCaps` | `bool`<br />read/write | Grant a pool its initial stock when the capping building appears. |
| `agentsCanHide` | `bool`<br />read/write | Agents may hide from enemy detection. |
| `allowResourceForts` | `bool`<br />read/write | The AI may build forts on resource tiles. |
| `alternativeReligiousUnrest` | `bool`<br />read/write | Use the alternative religious-unrest formula. |
| `altSettOrderColors` | `bool`<br />read/write | Use the alternative public-order colour ramp on the settlement panel. |
| `bribeToFamilyTree` | `bool`<br />read/write | A bribed family member joins the briber's family tree instead of becoming a captain. |
| `captiveRansomForSlave` | `bool`<br />read/write | The rebel / slave faction may ransom captives. |
| `chivalryDisplayThreshold` | `int`<br />read/write | How far a chivalry score has to be from zero before the UI labels the character. |
| `clearPoolsWithCaps` | `bool`<br />read/write | Clear a recruitment pool when the settlement loses the building that capped it. |
| `denounceChanceMin` | `int`<br />read/write | Floor, in percent, on a denounce attempt's success chance. |
| `enableBananaRepublicCheat` | `bool`<br />read/write | Enable the `bananarepublic` console cheat. |
| `enableHotseatMessages` | `bool`<br />read/write | Show event messages in hotseat play. |
| `enableUnitAccentOverrides` | `bool`<br />read/write | Honour per-unit accent overrides in speech selection. |
| `enemiesRejectGifts` | `bool`<br />read/write | A faction at war refuses gifts outright. |
| `forceClampToMax` | `bool`<br />read/write | Clamp a banked pool down when its maximum drops. |
| `fortFortificationLevel` | `int`<br />read/write | The SETTLEMENT_FORTIFICATION_LEVEL a player-built fort gets. |
| `foundingConversionDefaultRate` | `float`<br />read/write | Base conversion rate a region gets from the faction that founded its settlement. |
| `gateDefenceStrengthOilLevelModifier` | `float`<br />read/write | Per-wall-level scale on a gate's boiling-oil strength in auto-resolve. |
| `governorConversionRateModifier` | `float`<br />read/write | Piety multiplier in a governor's conversion contribution. |
| `governorConversionRateOffset` | `float`<br />read/write | Flat term in a governor's conversion contribution. |
| `inquisitorCrtChanceMin` | `float`<br />read/write | Floor on an inquisitor's chance to condemn a target. |
| `inquisitorTargetCrusades` | `bool`<br />read/write | Let inquisitors pick targets out of crusading armies. |
| `inquisitorTargetHeirs` | `bool`<br />read/write | Inquisitors may target faction heirs. |
| `inquisitorTargetLeaders` | `bool`<br />read/write | Inquisitors may target faction leaders. |
| `keepOriginalHereticPortraits` | `bool`<br />read/write | A character who turns heretic keeps the portrait he had. |
| `neighbourNormaliseWeight` | `float`<br />read/write | How strongly neighbouring regions pull a region's religion towards theirs. |
| `noTowersOnlyForCastleLevel` | `int`<br />read/write | The SETTLEMENT_LEVEL from which a castle always has wall towers. |
| `ownerConversionDefaultRate` | `float`<br />read/write | Base conversion rate a region gets from its current owner. |
| `recruitmentSortSimple` | `bool`<br />read/write | Sort the recruitment list by the simple order rather than by category. |
| `revoltAdditionalArmies` | `bool`<br />read/write | A revolt may spawn more than one stack. |
| `revoltCrusadingArmies` | `bool`<br />read/write | Crusading armies can revolt. |
| `separateGamesRaces` | `bool`<br />read/write | Show games and races as two entries rather than one. |
| `settDefenceStrengthNumDefaultAttacks` | `int`<br />read/write | How many default defensive attacks a settlement makes in auto-resolve. |
| `siegeGearRequiredForCastleLevel` | `int`<br />read/write | The SETTLEMENT_LEVEL from which a castle cannot be assaulted without siege gear. |
| `spyConversionRateForeignModifier` | `float`<br />read/write | Multiplier on a spy's conversion contribution in a foreign region. |
| `spyConversionRateModifier` | `float`<br />read/write | Multiplier on a spy's conversion contribution in a friendly region. |
| `spyConversionRateOffset` | `float`<br />read/write | Flat term in a spy's conversion contribution. |
| `spyRescaleChance` | `bool`<br />read/write | Rescale a spy's success chance across the min / max band instead of clamping to it. |
| `switchableDefenceExposed` | `bool`<br />read/write | Auto-resolve lets a settlement switch between exposed and protected defence. |
| `useBalanceOwed` | `bool`<br />read/write | Diplomacy tracks a running balance owed rather than settling each deal outright. |
| `witchConversionRateModifier` | `float`<br />read/write | Multiplier on a witch's religious conversion rate. |
