---
title: "campaignDbSettlement"
description: "descr_campaign_db's <settlement> group - 19 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbsettlement
titleCaseHeadings: false
---

descr_campaign_db's `<settlement>` group - 19 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alternativeReligiousUnrest` | `bool`<br />read/write | descr_campaign_db `<settlement>/<alternative_religious_unrest>`. |
| `altRelAlliedModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<alt_rel_allied_modifier>`. |
| `altRelGovCoefficient` | `float`<br />read/write | descr_campaign_db `<settlement>/<alt_rel_gov_coefficient>`. |
| `altRelGovModifierBase` | `float`<br />read/write | descr_campaign_db `<settlement>/<alt_rel_gov_modifier_base>`. |
| `canBuildForts` | `bool`<br />read/write | descr_campaign_db `<settlement>/<can_build_forts>`, default false. |
| `chivSofModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<chiv_sof_modifier>`, default 1.0. |
| `chivSpfModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<chiv_spf_modifier>`, default 0.5. |
| `destroyEmptyForts` | `bool`<br />read/write | descr_campaign_db `<settlement>/<destroy_empty_forts>`, default false. |
| `destroyEmptyFortsTurns` | `int`<br />read/write | descr_campaign_db `<settlement>/<destroy_empty_forts_turns>`. |
| `dreadSofModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<dread_sof_modifier>`, default -0.5. |
| `exterminateMoneyModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<exterminate_money_modifier>`, default 0.8, clamped to [0.0f, 10000.0f]. |
| `fortFortificationLevel` | `int`<br />read/write | descr_campaign_db `<settlement>/<fort_fortification_level>`. A different enum from the settlement levels: -1 is no fortification, then 0 to 4. Default 0. |
| `gamesRacesCostModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<games_races_cost_modifier>`. |
| `heresyUnrestModifier` | `float`<br />read/write | Alias of `heresyUnrestNodifier`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `heresyUnrestNodifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<heresy_unrest_modifier>`, default 30.0. |
| `minTurnKeepRebelGarrison` | `int`<br />read/write | descr_campaign_db `<settlement>/<min_turn_keep_rebel_garrison>`, clamped to [0, 9999]. |
| `noTowersOnlyForCastleLevel` | `int`<br />read/write | descr_campaign_db `<settlement>/<no_towers_only_for_castle_level>`. Default 0. |
| `noTowersOnlyForCityLevel` | `int`<br />read/write | descr_campaign_db `<settlement>/<no_towers_only_for_city_level>`. The smallest city that still gets wall towers, as an ordinal. Default 5. |
| `pietyAdminSifModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<piety_admin_sif_modifier>`, default 1.5. |
| `pietyCorruptionModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<piety_cor_sif_modifier>`, default 2.0. |
| `pietyCorSifModifier` | `float`<br />read/write | Alias of `pietyCorruptionModifier`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `portToPortMpMin` | `float`<br />read/write | descr_campaign_db `<settlement>/<port_to_port_mp_min>`, default 100.0. |
| `raceGameCostsModifier` | `float`<br />read/write | EOP's spelling of `gamesRacesCostModifier`, same field. |
| `religionUnrestModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<religion_unrest_modifier>`, default 20.0. |
| `sackMoneyModifier` | `float`<br />read/write | descr_campaign_db `<settlement>/<sack_money_modifier>`, default 0.4, clamped to [0.0f, 10000.0f]. |
| `siegeGearRequiredForCastleLevel` | `int`<br />read/write | descr_campaign_db `<settlement>/<siege_gear_required_for_castle_level>`. Same ordinals, read as castle levels: 0 motte_and_bailey .. 5. Default 0. |
| `siegeGearRequiredForCityLevel` | `int`<br />read/write | descr_campaign_db `<settlement>/<siege_gear_required_for_city_level>`. The smallest city an attacker needs siege gear for, as a settlement-level ordinal: 0 village .. 5 huge_city. Default 5. |
