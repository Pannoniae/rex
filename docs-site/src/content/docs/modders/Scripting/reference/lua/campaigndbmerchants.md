---
title: "campaignDbMerchants"
description: "descr_campaign_db's <merchants> group - 2 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbmerchants
titleCaseHeadings: false
---

descr_campaign_db's `<merchants>` group - 2 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `baseIncomeModifier` | `float`<br />read/write | descr_campaign_db `<merchants>/<base_income_modifier>`, default 1.8. |
| `tradeBonusOffset` | `float`<br />read/write | descr_campaign_db `<merchants>/<trade_bonus_offset>`, default 2.0. |
