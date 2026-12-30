---
title: "campaignDbAutoresolve"
description: "descr_campaign_db's <autoresolve> group - 29 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbautoresolve
titleCaseHeadings: false
---

descr_campaign_db's `<autoresolve>` group - 29 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `displayStrengthArrow` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<display_strength_arrow>`. |
| `displayStrengthDefault` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<display_strength_default>`. |
| `displayStrengthOil` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<display_strength_oil>`. |
| `gateDefenceNumArrowAttacks` | `int`<br />read/write | descr_campaign_db `<autoresolve>/<gate_defence_num_arrow_attacks>`. |
| `gateDefenceNumDefaultAttacks` | `int`<br />read/write | descr_campaign_db `<autoresolve>/<gate_defence_num_default_attacks>`. |
| `gateDefenceNumOilAttacks` | `int`<br />read/write | descr_campaign_db `<autoresolve>/<gate_defence_num_oil_attacks>`. |
| `gateDefenceStrengthArrowBase` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<gate_defence_strength_arrow_base>`. |
| `gateDefenceStrengthArrowLevelModifier` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<gate_defence_strength_arrow_level_modifier>`. |
| `gateDefenceStrengthDefaultBase` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<gate_defence_strength_default_base>`. |
| `gateDefenceStrengthDefaultLevelModifier` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<gate_defence_strength_default_level_modifier>`. |
| `gateDefenceStrengthOilBase` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<gate_defence_strength_oil_base>`. |
| `gateDefenceStrengthOilLevelModifier` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<gate_defence_strength_oil_level_modifier>`. |
| `lopsidedHnMod` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<lopsided_hn_mod>`. |
| `lopsidedThresh` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<lopsided_thresh>`. |
| `maxCapturePercent` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<max_capture_percent>`, clamped to [0.0f, 100.0f]. |
| `minCapturePercent` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<min_capture_percent>`, clamped to [0.0f, 100.0f]. |
| `navalSinkMax` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<naval_sink_max>`, clamped to [0.0f, 100.0f]. |
| `navalSinkModifier` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<naval_sink_modifier>`. |
| `navalSinkOffset` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<naval_sink_offset>`. |
| `sallyAtDefDrawDivisor` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<sally_att_def_draw_divisor>`, clamped to [0.01f, 100.0f]. |
| `sallyAttDefDrawDivisor` | `float`<br />read/write | Alias of `sallyAtDefDrawDivisor`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `separationMissileAdd` | `int`<br />read/write | descr_campaign_db `<autoresolve>/<separation_missile_add>`, clamped to [card32(0), card32(100)]. |
| `settDefenceNumArrowAttacks` | `int`<br />read/write | descr_campaign_db `<autoresolve>/<sett_defence_num_arrow_attacks>`. |
| `settDefenceNumDefaultAttacks` | `int`<br />read/write | descr_campaign_db `<autoresolve>/<sett_defence_num_default_attacks>`. |
| `settDefenceStrengthArrowBase` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<sett_defence_strength_arrow_base>`. |
| `settDefenceStrengthArrowLevelModifier` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<sett_defence_strength_arrow_level_modifier>`. |
| `settDefenceStrengthArrowModifier` | `float`<br />read/write | EOP's spelling of `settDefenceStrengthArrowLevelModifier`, same field. |
| `settDefenceStrengthDefaultBase` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<sett_defence_strength_default_base>`. |
| `settDefenceStrengthDefaultLevelModifier` | `float`<br />read/write | descr_campaign_db `<autoresolve>/<sett_defence_strength_default_level_modifier>`. |
| `settDefenceStrengthDefaultModifier` | `float`<br />read/write | EOP's spelling of `settDefenceStrengthDefaultLevelModifier`, same field. |
| `switchableDefenceExposed` | `bool`<br />read/write | descr_campaign_db `<autoresolve>/<switchable_defence_exposed>`. |
| `useNewSettAutoResolve` | `bool`<br />read/write | descr_campaign_db `<autoresolve>/<use_new_sett_autoresolve>`. |
| `useNewSettAutoresolve` | `bool`<br />read/write | Alias of `useNewSettAutoResolve`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
