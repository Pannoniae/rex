---
title: "campaignDbMisc"
description: "descr_campaign_db's <misc> group - 11 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbmisc
titleCaseHeadings: false
---

descr_campaign_db's `<misc>` group - 11 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `allowEnemyForts` | `bool`<br />read/write | descr_campaign_db `<misc>/<allow_enemy_forts>`. |
| `allowResourceForts` | `bool`<br />read/write | descr_campaign_db `<misc>/<allow_resource_forts>`, default true. |
| `armyDevastationDistance` | `int`<br />read/write | descr_campaign_db `<misc>/<army_devastation_distance>`, default 25. |
| `armyDevastationModifier` | `float`<br />read/write | descr_campaign_db `<misc>/<army_devastation_modifier>`, default 1.5. |
| `cavalryMovementPointsModifier` | `float`<br />read/write | descr_campaign_db `<misc>/<cavalry_movement_points_modifier>`, default 1.75, clamped to [0.0f, 100.0f]. |
| `enableBananaRepublicCheat` | `bool`<br />read/write | descr_campaign_db `<misc>/<enable_banana_republic_cheat>`. |
| `enableHotseatMessages` | `bool`<br />read/write | descr_campaign_db `<misc>/<enable_hotseat_messages>`, default true. |
| `enableUnitAccentOverrides` | `bool`<br />read/write | descr_campaign_db `<misc>/<enable_unit_accent_overrides>`, default true. |
| `fortDevastationDistance` | `int`<br />read/write | descr_campaign_db `<misc>/<fort_devastation_distance>`, default 5. |
| `fortDevastationModifier` | `float`<br />read/write | descr_campaign_db `<misc>/<fort_devastation_modifier>`, default 0.0. |
| `siegeMovementPointsModifier` | `float`<br />read/write | descr_campaign_db `<misc>/<siege_movement_points_modifier>`, default 1.0, clamped to [0.0f, 100.0f]. |
