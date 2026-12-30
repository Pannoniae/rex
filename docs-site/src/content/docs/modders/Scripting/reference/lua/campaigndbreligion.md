---
title: "campaignDbReligion"
description: "descr_campaign_db's <religion> group - 28 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbreligion
titleCaseHeadings: false
---

descr_campaign_db's `<religion>` group - 28 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `convertToHereticBaseModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<convert_to_heretic_base_modifier>`, default 0.0, clamped to [0.0f, 100.0f]. |
| `convertToHereticUnorthodoxModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<convert_to_heretic_unorthodox_modifier>`, default 0.0, clamped to [0.0f, 999.9f]. |
| `foundingConversionDefaultRate` | `float`<br />read/write | descr_campaign_db `<religion>/<founding_conversion_default_rate>`, default 0.000, clamped to [0.0f, 0.5f]. |
| `governorConversionRateModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<governor_conversion_rate_modifier>`, default 0.002, clamped to [0.0f, 0.1f]. |
| `governorConversionRateOffset` | `float`<br />read/write | descr_campaign_db `<religion>/<governor_conversion_rate_offset>`, default 0.003, clamped to [0.0f, 0.1f]. |
| `hereticChanceModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<heretic_creation_modifier>`. Multiplies the chance a heretic spawns. Vanilla asks for 0.4. |
| `hereticConversionRateModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<heretic_conversion_rate_modifier>`, default 0.0, clamped to [0.0f, 0.1f]. |
| `hereticConversionRateOffset` | `float`<br />read/write | descr_campaign_db `<religion>/<heretic_conversion_rate_offset>`, default 0.0, clamped to [0.0f, 0.1f]. |
| `inquisitorChanceModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<inquisitor_creation_modifier>`. Multiplies the chance an inquisitor spawns. Vanilla asks for 0.3. |
| `inquisitorConversionRateModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<inquisitor_conversion_rate_modifier>`, default 0.010, clamped to [0.0f, 0.1f]. |
| `inquisitorConversionRateOffset` | `float`<br />read/write | descr_campaign_db `<religion>/<inquisitor_conversion_rate_offset>`, default 0.04, clamped to [0.0f, 0.1f]. |
| `inquisitorTargetCrusades` | `bool`<br />read/write | descr_campaign_db `<religion>/<inquisitor_target_crusades>`, default false. |
| `inquisitorTurnStart` | `int`<br />read/write | descr_campaign_db `<religion>/<inquisitor_turn_start>`, default 999, clamped to [0, INT_MAX]. |
| `maxHeretics` | `int`<br />read/write | descr_campaign_db `<religion>/<max_heretics>`, default 0, clamped to [0, INT_MAX]. |
| `maxHereticsConversionModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<max_heretics_conversion_modifier>`, default 0.0, clamped to [0.0f, 1.0f]. |
| `maxHereticsPerRegion` | `int`<br />read/write | descr_campaign_db `<religion>/<max_heretics_per_region>`, default 0, clamped to [0, INT_MAX]. |
| `maxInquisitors` | `int`<br />read/write | descr_campaign_db `<religion>/<max_inquisitors>`, default 0, clamped to [0, INT_MAX]. |
| `maxInquisitorsPerRegion` | `int`<br />read/write | descr_campaign_db `<religion>/<max_inquisitors_per_region>`, default 0, clamped to [0, INT_MAX]. |
| `maxWitches` | `int`<br />read/write | descr_campaign_db `<religion>/<max_witches>`, default 0, clamped to [0, INT_MAX]. |
| `maxWitchesPerRegion` | `int`<br />read/write | descr_campaign_db `<religion>/<max_witches_per_region>`, default 0, clamped to [0, INT_MAX]. |
| `minCardinalPiety` | `int`<br />read/write | descr_campaign_db `<religion>/<min_cardinal_piety>`, default 5, clamped to [0, INT_MAX]. |
| `neighbourNormaliseWeight` | `float`<br />read/write | descr_campaign_db `<religion>/<neighbour_normalise_weight>`, default 0.002, clamped to [0.0f, 0.5f]. |
| `ownerConversionDefaultRate` | `float`<br />read/write | descr_campaign_db `<religion>/<owner_conversion_default_rate>`, default 0.002, clamped to [0.0f, 0.5f]. |
| `priestConversionRateModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<priest_conversion_rate_modifier>`, default 0.004, clamped to [0.0f, 0.1f]. |
| `priestConversionRateOffset` | `float`<br />read/write | descr_campaign_db `<religion>/<priest_conversion_rate_offset>`, default 0.015, clamped to [0.0f, 0.1f]. |
| `spyConversionRateForeignModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<spy_conversion_rate_foreign_modifier>`, default 2.5, clamped to [0.0f, 10.0f]. |
| `spyConversionRateModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<spy_conversion_rate_modifier>`, default 0.00025, clamped to [0.0f, 0.1f]. |
| `spyConversionRateOffset` | `float`<br />read/write | descr_campaign_db `<religion>/<spy_conversion_rate_offset>`, default 0.0005, clamped to [0.0f, 0.1f]. |
| `witchChanceModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<witch_creation_modifier>`. Multiplies the chance a witch spawns. Default 1.0. |
| `witchConversionRateModifier` | `float`<br />read/write | descr_campaign_db `<religion>/<witch_conversion_rate_modifier>`, default 0.0, clamped to [0.0f, 0.1f]. |
| `witchConversionRateOffset` | `float`<br />read/write | descr_campaign_db `<religion>/<witch_conversion_rate_offset>`, default 0.0, clamped to [0.0f, 0.1f]. |
