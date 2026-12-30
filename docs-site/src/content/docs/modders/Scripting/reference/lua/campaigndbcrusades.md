---
title: "campaignDbCrusades"
description: "descr_campaign_db's <crusades> group - 8 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbcrusades
titleCaseHeadings: false
---

descr_campaign_db's `<crusades>` group - 8 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `crusadeCalledStartTurn` | `int`<br />read/write | descr_campaign_db `<crusades>/<crusade_called_start_turn>`, default 500, clamped to [0, 9999]. |
| `disbandProgressWindow` | `int`<br />read/write | descr_campaign_db `<crusades>/<disband_progress_window>`, default 10, clamped to [card32(1), card32(MAX_CRUSADE_PROGRESS_WND)]. |
| `jihadCalledStartTurn` | `int`<br />read/write | descr_campaign_db `<crusades>/<jihad_called_start_turn>`, default 999, clamped to [0, 9999]. |
| `maxDisbandProgress` | `float`<br />read/write | descr_campaign_db `<crusades>/<max_disband_progress>`, default 5.0. |
| `merchantMinSurvivalAcquire` | `int`<br />read/write | descr_campaign_db `<crusades>/<merchant_min_survival_acquire>`. |
| `movementPointsModifier` | `float`<br />read/write | descr_campaign_db `<crusades>/<movement_points_modifier>`, default 1.75, clamped to [0.0f, 100.0f]. |
| `nearTargetNoDisbandDistance` | `float`<br />read/write | descr_campaign_db `<crusades>/<near_target_no_disband_distance>`, default 100.0. |
| `requiredJihadPiety` | `int`<br />read/write | descr_campaign_db `<crusades>/<required_jihad_piety>`, default 999. |
