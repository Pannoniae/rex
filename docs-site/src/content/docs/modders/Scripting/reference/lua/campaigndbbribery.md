---
title: "campaignDbBribery"
description: "descr_campaign_db's <bribery> group - 14 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbbribery
titleCaseHeadings: false
---

descr_campaign_db's `<bribery>` group - 14 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `armySizeModifier` | `float`<br />read/write | descr_campaign_db `<bribery>/<army_size_modifier>`, default 0.035, clamped to [0.0f, 10.0f]. |
| `baseCharacterChance` | `float`<br />read/write | descr_campaign_db `<bribery>/<base_character_chance>`, default 0.1, clamped to [0.0f, 10.0f]. |
| `baseSettlementChance` | `float`<br />read/write | descr_campaign_db `<bribery>/<base_settlement_chance>`, default 0.0, clamped to [0.0f, 10.0f]. |
| `bribeChanceModifier` | `float`<br />read/write | descr_campaign_db `<bribery>/<bribe_chance_modifier>`, default 0.0, clamped to [0.0f, 999.9f]. |
| `bribeeAttributeDivisor` | `float`<br />read/write | descr_campaign_db `<bribery>/<bribee_attribute_divisor>`, default 3.0, clamped to [0.0f, 999.9f]. |
| `briberAttributeDivisor` | `float`<br />read/write | descr_campaign_db `<bribery>/<briber_attribute_divisor>`, default 3.0, clamped to [0.0f, 999.9f]. |
| `bribeToFamilyTree` | `bool`<br />read/write | descr_campaign_db `<bribery>/<bribe_to_family_tree>`, default false. |
| `combinedAttributeModifier` | `float`<br />read/write | descr_campaign_db `<bribery>/<combined_attribute_modifier>`, default 0.2, clamped to [0.0f, 10.0f]. |
| `factionStandingDivisor` | `float`<br />read/write | descr_campaign_db `<bribery>/<faction_standing_divisor>`, default 10.0, clamped to [0.0f, 999.9f]. |
| `maxBribeChance` | `float`<br />read/write | descr_campaign_db `<bribery>/<max_bribe_chance>`, default 0.0, clamped to [0.0f, 100.0f]. |
| `minBribeChance` | `float`<br />read/write | descr_campaign_db `<bribery>/<min_bribe_chance>`, default 0.0, clamped to [0.0f, 100.0f]. |
| `religionModifier` | `float`<br />read/write | descr_campaign_db `<bribery>/<religion_modifier>`, default 0.88, clamped to [0.0f, 999.9f]. |
| `settlementLoyaltyModifier` | `float`<br />read/write | descr_campaign_db `<bribery>/<settlement_loyalty_modifier>`, default 0.001, clamped to [0.0f, 10.0f]. |
| `settlementPopulationModifier` | `float`<br />read/write | descr_campaign_db `<bribery>/<settlement_population_modifier>`, default 0.0001, clamped to [0.0f, 10.0f]. |
