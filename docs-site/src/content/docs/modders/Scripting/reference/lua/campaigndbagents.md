---
title: "campaignDbAgents"
description: "descr_campaign_db's <agents> group - 49 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbagents
titleCaseHeadings: false
---

descr_campaign_db's `<agents>` group - 49 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `acquisitionAttackTradeRightsModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<acquisition_attack_trade_rights_modifier>`, default 1.3. |
| `acquisitionBaseChance` | `float`<br />read/write | descr_campaign_db `<agents>/<acquisition_base_chance>`, default 40.0. |
| `acquisitionChanceMax` | `int`<br />read/write | descr_campaign_db `<agents>/<acquisition_chance_max>`, default 95. |
| `acquisitionChanceMin` | `int`<br />read/write | descr_campaign_db `<agents>/<acquisition_chance_min>`, default 5. |
| `acquisitionDefenceTradeRightsModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<acquisition_defence_trade_rights_modifier>`, default 0.7. |
| `acquisitionLevelModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<acquisition_level_modifier>`, default 5.0. |
| `assassinateAgentModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<assassinate_agent_modifier>`, default 0.0. |
| `assassinateAssassinateAttrModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<assassinate_assassinate_attr_modifier>`, default 0.0. |
| `assassinateAttackModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<assassinate_attack_modifier>`, default 0.0. |
| `assassinateBaseChance` | `float`<br />read/write | descr_campaign_db `<agents>/<assassinate_base_chance>`, default 100.0. |
| `assassinateChanceMax` | `int`<br />read/write | descr_campaign_db `<agents>/<assassinate_chance_max>`, default 100.0. |
| `assassinateChanceMin` | `int`<br />read/write | descr_campaign_db `<agents>/<assassinate_chance_min>`, default 100.0. |
| `assassinateCounterSpyModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<assassinate_counter_spy_modifier>`, default 0.0. |
| `assassinateDefenceModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<assassinate_defence_modifier>`, default 0.0. |
| `assassinateOwnRegionModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<assassinate_own_region_modifier>`, default 0.0. |
| `assassinatePersonalModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<assassinate_personal_modifier>`, default 0.0. |
| `assassinatePublicModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<assassinate_public_modifier>`, default 0.0. |
| `denounceAttackModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<denounce_attack_modifier>`, default 1.0. |
| `denounceChanceMax` | `int`<br />read/write | descr_campaign_db `<agents>/<denounce_chance_max>`, default 95. |
| `denounceChanceMin` | `int`<br />read/write | descr_campaign_db `<agents>/<denounce_chance_min>`, default 5. |
| `denounceCharacterAttempModifier` | `float`<br />read/write | Alias of `denounceCharacterAttemptModifier`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `denounceCharacterAttemptModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<denounce_character_attemp_modifier>`, default 0.5. |
| `denounceDefenceModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<denounce_defence_modifier>`, default 1.0. |
| `denounceHereticAttempModifier` | `float`<br />read/write | Alias of `denounceHereticAttemptModifier`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `denounceHereticAttemptModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<denounce_heretic_attemp_modifier>`, default 1.5. |
| `denounceInquisitorBaseChance` | `float`<br />read/write | descr_campaign_db `<agents>/<denounce_inquisitor_base_chance>`, default 25.0. |
| `DenouncePriestBaseChance` | `float`<br />read/write | descr_campaign_db `<agents>/<denounce_priest_base_chance>`, default 30.0. |
| `denouncePriestBaseChance` | `float`<br />read/write | Alias of `DenouncePriestBaseChance`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `inquisitorCrtChanceMax` | `float`<br />read/write | descr_campaign_db `<agents>/<inquisitor_crt_chance_max>`, default 0.1. |
| `inquisitorCrtChanceMin` | `float`<br />read/write | descr_campaign_db `<agents>/<inquisitor_crt_chance_min>`, default 0.0. |
| `inquisitorCrtHeresyDivisor` | `float`<br />read/write | descr_campaign_db `<agents>/<inquisitor_crt_heresy_divisor>`, default 1.0. |
| `inquisitorCrtPfpModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<inquisitor_crt_pfp_modifier>`, default 0.5. |
| `inquisitorCrtPfpModifierMax` | `float`<br />read/write | descr_campaign_db `<agents>/<inquisitor_crt_pfp_modifier_max>`, default 1.0. |
| `inquisitorCrtPfpModifierMin` | `float`<br />read/write | descr_campaign_db `<agents>/<inquisitor_crt_pfp_modifier_min>`, default 0.0. |
| `inquisitorTargetHeirs` | `bool`<br />read/write | descr_campaign_db `<agents>/<inquisitor_target_heirs>`, default false. |
| `inquisitorTargetLeaders` | `bool`<br />read/write | descr_campaign_db `<agents>/<inquisitor_target_leaders>`, default false. |
| `notSpyLevelModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<not_spy_level_modifier>`, default 0.1. |
| `spyAllianceModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_alliance_modifier>`, default 2.0. |
| `spyBaseChance` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_base_chance>`, default 50.0. |
| `spyChanceMax` | `int`<br />read/write | descr_campaign_db `<agents>/<spy_chance_max>`, default 100. |
| `spyChanceMin` | `int`<br />read/write | descr_campaign_db `<agents>/<spy_chance_min>`, default 10. |
| `spyCounterSpyModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_counter_spy_modifier>`, default 1.0. |
| `spyDistanceModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_distance_modifier>`, default 1.5, clamped to [0.1f, FLT_MAX]. |
| `spyInOwnRegionModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_in_own_region_modifier>`, default 2.0. |
| `spyInSettlementModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_in_settlement_modifier>`, default 5.0. |
| `spyLevelModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_level_modifier>`, default 2.0. |
| `spyPublicModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_public_modifier>`, default 0.2. |
| `spyRescaleChance` | `bool`<br />read/write | descr_campaign_db `<agents>/<spy_rescale_chance>`, default false. |
| `spySecretAgentTargetModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_secret_agent_target_modifier>`, default 0.5. |
| `spySedentaryTurnsModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_sedentary_turns_modifier>`, default 0.8. |
| `spyTargetEngagedModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_target_engaged_modifier>`, default 3.0. |
| `spyWatchtowerModifier` | `float`<br />read/write | descr_campaign_db `<agents>/<spy_watchtower_modifier>`, default 2.5. |
