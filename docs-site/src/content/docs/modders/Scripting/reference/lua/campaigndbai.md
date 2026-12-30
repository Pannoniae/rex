---
title: "campaignDbAi"
description: "descr_campaign_db's <ai> group - 13 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbai
titleCaseHeadings: false
---

descr_campaign_db's `<ai>` group - 13 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ambushAttStrModifier` | `float`<br />read/write | descr_campaign_db `<ai>/<ambush_att_str_modifier>`, clamped to [0.0f, 999.9f]. |
| `attStrModifier` | `float`<br />read/write | descr_campaign_db `<ai>/<att_str_modifier>`, clamped to [0.0f, 999.9f]. |
| `crusadeAttStrModifier` | `float`<br />read/write | descr_campaign_db `<ai>/<crusade_att_str_modifier>`, clamped to [0.0f, 999.9f]. |
| `priestHereseyMax` | `float`<br />read/write | Alias of `priestHeresyMax`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `priestHereseyMin` | `float`<br />read/write | Alias of `priestHeresyMin`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `priestHeresyMax` | `float`<br />read/write | descr_campaign_db `<ai>/<priest_heresey_max>`, default 0.3. |
| `priestHeresyMin` | `float`<br />read/write | descr_campaign_db `<ai>/<priest_heresey_min>`, default 0.05. |
| `priestMaxProdTurns` | `float`<br />read/write | descr_campaign_db `<ai>/<priest_max_prod_turns>`, default 5.0. |
| `priestReligionExport` | `float`<br />read/write | descr_campaign_db `<ai>/<priest_religion_export>`, default 0.5. |
| `priestReligionMax` | `float`<br />read/write | descr_campaign_db `<ai>/<priest_religion_max>`, default 0.6. |
| `priestReligionMin` | `float`<br />read/write | descr_campaign_db `<ai>/<priest_religion_min>`, default 0.5. |
| `sallyAttStrModifier` | `float`<br />read/write | descr_campaign_db `<ai>/<sally_att_str_modifier>`, default 0.75, clamped to [0.0f, 999.9f]. |
| `siegeAttStrModifier` | `float`<br />read/write | descr_campaign_db `<ai>/<siege_att_str_modifier>`, default 0.65, clamped to [0.0f, 999.9f]. |
| `strLimitStrong` | `float`<br />read/write | descr_campaign_db `<ai>/<str_limit_strong>`, clamped to [1.01f, 999.9f]. |
| `strLimitWeak` | `float`<br />read/write | descr_campaign_db `<ai>/<str_limit_weak>`, clamped to [0.0f, 0.99f]. |
