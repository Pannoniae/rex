---
title: "campaignDbRecruitment"
description: "descr_campaign_db's <recruitment> group - 14 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbrecruitment
titleCaseHeadings: false
---

descr_campaign_db's `<recruitment>` group - 14 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `addDisbandNoCaps` | `bool`<br />read/write | descr_campaign_db `<recruitment>/<add_disband_no_caps>`, default true. |
| `addInitialWithCaps` | `bool`<br />read/write | descr_campaign_db `<recruitment>/<add_initial_with_caps>`, default true. |
| `clearPoolsWithCaps` | `bool`<br />read/write | descr_campaign_db `<recruitment>/<clear_pools_with_caps>`, default true. |
| `deplenishMultiplier` | `float`<br />read/write | descr_campaign_db `<recruitment>/<deplenish_multiplier>`, default 0.9, clamped to [0.0f, FLT_MAX]. |
| `deplenishOffset` | `float`<br />read/write | descr_campaign_db `<recruitment>/<deplenish_offset>`, default -0.2, clamped to [-FLT_MAX, 0.0f]. |
| `deplenishPoolsWithCaps` | `bool`<br />read/write | descr_campaign_db `<recruitment>/<deplenish_pools_with_caps>`, default false. |
| `forceClampToMax` | `bool`<br />read/write | descr_campaign_db `<recruitment>/<force_clamp_to_max>`, default false. |
| `maxAgentsPerTurn` | `int`<br />read/write | descr_campaign_db `<recruitment>/<max_agents_per_turn>`, default 1, clamped to [0, int32(CA_LIMITS&lt;int16>::max_val())]. |
| `percentagePoolReductionExterminate` | `int`<br />read/write | descr_campaign_db `<recruitment>/<percentage_pool_reduction_exterminate>`, default 100, clamped to [0, 100]. |
| `percentagePoolReductionLost` | `int`<br />read/write | descr_campaign_db `<recruitment>/<percentage_pool_reduction_lost>`, default 10, clamped to [0, 100]. |
| `percentagePoolReductionOccupy` | `int`<br />read/write | descr_campaign_db `<recruitment>/<percentage_pool_reduction_occupy>`, default 25, clamped to [0, 100]. |
| `percentagePoolReductionSack` | `int`<br />read/write | descr_campaign_db `<recruitment>/<percentage_pool_reduction_sack>`, default 75, clamped to [0, 100]. |
| `recruitmentSlots` | `int`<br />read/write | descr_campaign_db `<recruitment>/<recruitment_slots>`, default 1, clamped to [0, INT_MAX]. |
| `retrainingSlots` | `int`<br />read/write | descr_campaign_db `<recruitment>/<retraining_slots>`, default 2, clamped to [0, INT_MAX]. |
