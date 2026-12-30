---
title: "campaignDbHorde"
description: "descr_campaign_db's <hordes> group - 7 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbhorde
titleCaseHeadings: false
---

descr_campaign_db's `<hordes>` group - 7 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `disbandingHordeBonus` | `int`<br />read/write | descr_campaign_db `<hordes>/<disbanding_horde_bonus>`, default -500. |
| `endTargetFactionBonus` | `int`<br />read/write | descr_campaign_db `<hordes>/<end_target_faction_bonus>`, default -300. |
| `farmingLevelBonus` | `int`<br />read/write | descr_campaign_db `<hordes>/<farming_level_bonus>`, default 60. |
| `hordeStartingRegionBonus` | `int`<br />read/write | descr_campaign_db `<hordes>/<starting_region_bonus>`, default -700. |
| `hordeTargetResourceBonus` | `int`<br />read/write | descr_campaign_db `<hordes>/<horde_target_resource_bonus>`, default 1000. |
| `sharedTargetBonus` | `int`<br />read/write | descr_campaign_db `<hordes>/<shared_target_bonus>`, default -1000. |
| `startingRegionBonus` | `int`<br />read/write | Alias of `hordeStartingRegionBonus`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `startTargetFactionBonus` | `int`<br />read/write | descr_campaign_db `<hordes>/<start_target_faction_bonus>`, default -500. |
