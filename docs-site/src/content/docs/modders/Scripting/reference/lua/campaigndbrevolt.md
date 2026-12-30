---
title: "campaignDbRevolt"
description: "descr_campaign_db's <revolt> group - 17 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbrevolt
titleCaseHeadings: false
---

descr_campaign_db's `<revolt>` group - 17 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiRevoltModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<ai_revolt_modifier>`, default 0.3. |
| `captainModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<captain_modifier>`, default 0.20. |
| `endTurnModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<end_turn_modifier>`, default 1. |
| `excommunicatedModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<excommunicated_modifier>`, default 10. |
| `maxEffectiveLoyalty` | `float`<br />read/write | descr_campaign_db `<revolt>/<max_effective_loyalty>`, default 7.0. |
| `maxRevoltChance` | `float`<br />read/write | descr_campaign_db `<revolt>/<max_revolt_chance>`, default 70.0. |
| `minRevoltChance` | `float`<br />read/write | descr_campaign_db `<revolt>/<min_revolt_chance>`, default 0.0. |
| `newLeaderModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<new_leader_modifier>`, default 20. |
| `numUnitsModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<num_units_modifier>`, default 1.05. |
| `rebelBorderModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<rebel_border_modifier>`, default 1.1. |
| `rebelRegionModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<rebel_region_modifier>`, default 2.0. |
| `revoltAdditionalArmies` | `bool`<br />read/write | descr_campaign_db `<revolt>/<revolt_additional_armies>`, default false. |
| `revoltCrusadingArmies` | `bool`<br />read/write | descr_campaign_db `<revolt>/<revolt_crusading_armies>`, default false. |
| `shadowAuthorityModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<shadow_authority_modifier>`. |
| `shadowAuthorityModifierSett` | `float`<br />read/write | descr_campaign_db `<revolt>/<shadow_authority_modifier_sett>`. |
| `shadowBorderModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<shadow_border_modifier>`, default 1.1. |
| `shadowRegionModifier` | `float`<br />read/write | descr_campaign_db `<revolt>/<shadow_region_modifier>`, default 2.0. |
