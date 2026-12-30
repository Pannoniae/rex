---
title: "campaignDbRansom"
description: "descr_campaign_db's <ransom> group - 10 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbransom
titleCaseHeadings: false
---

descr_campaign_db's `<ransom>` group - 10 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `captiveRansomChanceBase` | `float`<br />read/write | descr_campaign_db `<ransom>/<captive_ransom_chance_base>`, default 40.0, clamped to [0.0f, 100.0f]. |
| `captiveRansomChanceChivMod` | `float`<br />read/write | descr_campaign_db `<ransom>/<captive_ransom_chance_chiv_mod>`, default 6.67, clamped to [-100.0f, 100.0f]. |
| `captiveRansomChanceMsmMod` | `float`<br />read/write | descr_campaign_db `<ransom>/<captive_ransom_chance_msm_mod>`, default 10.0, clamped to [-100.0f, 100.0f]. |
| `captiveRansomChanceTmMod` | `float`<br />read/write | descr_campaign_db `<ransom>/<captive_ransom_chance_tm_mod>`, default -10.0, clamped to [-100.0f, 100.0f]. |
| `captiveRansomForSlave` | `bool`<br />read/write | descr_campaign_db `<ransom>/<captive_ransom_for_slave>`, default false. |
| `captorRansomChanceBase` | `float`<br />read/write | descr_campaign_db `<ransom>/<captor_ransom_chance_base>`, default 60.0, clamped to [0.0f, 100.0f]. |
| `captorRansomChanceChivMod` | `float`<br />read/write | descr_campaign_db `<ransom>/<captor_ransom_chance_chiv_mod>`, default -5.0, clamped to [-100.0f, 100.0f]. |
| `captorRansomChanceTmMod` | `float`<br />read/write | descr_campaign_db `<ransom>/<captor_ransom_chance_tm_mod>`, default 10.0, clamped to [-100.0f, 100.0f]. |
| `captorReleaseChanceBase` | `float`<br />read/write | descr_campaign_db `<ransom>/<captor_release_chance_base>`, default 10.0, clamped to [0.0f, 100.0f]. |
| `captorReleaseChanceChivMod` | `float`<br />read/write | descr_campaign_db `<ransom>/<captor_release_chance_chiv_mod>`, default 12.0, clamped to [-100.0f, 100.0f]. |
