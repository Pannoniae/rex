---
title: "campaignDbDiplomacy"
description: "descr_campaign_db's <diplomacy> group - 3 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbdiplomacy
titleCaseHeadings: false
---

descr_campaign_db's `<diplomacy>` group - 3 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `enemiesRejectGifts` | `bool`<br />read/write | descr_campaign_db `<diplomacy>/<enemies_reject_gifts>`, default false. |
| `maxDiplomacyItems` | `int`<br />read/write | descr_campaign_db `<diplomacy>/<max_diplomacy_items>`, default 8, clamped to [0, 100]. |
| `useBalanceOwed` | `bool`<br />read/write | descr_campaign_db `<diplomacy>/<use_balance_owed>`, default false. |
