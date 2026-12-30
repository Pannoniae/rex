---
title: "campaignDbMissions"
description: "descr_campaign_db's <missions> group - 1 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbmissions
titleCaseHeadings: false
---

descr_campaign_db's `<missions>` group - 1 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `nullMissionScore` | `float`<br />read/write | descr_campaign_db `<missions>/<null_mission_score>`, default 25.0, clamped to [0.0f, FLT_MAX]. |
