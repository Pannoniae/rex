---
title: "campaignDbCharacters"
description: "descr_campaign_db's <characters> group - 2 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbcharacters
titleCaseHeadings: false
---

descr_campaign_db's `<characters>` group - 2 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `agentsCanHide` | `bool`<br />read/write | descr_campaign_db `<characters>/<agents_can_hide>`, default false. |
| `maxNumberOfAncillaries` | `int`<br />read/write | descr_campaign_db `<characters>/<max_number_of_ancillaries>`. |
