---
title: "campaignDbFamilyTree"
description: "descr_campaign_db's <family_tree> group - 17 live CampaignDB settings."
slug: modders/scripting/reference/lua/campaigndbfamilytree
titleCaseHeadings: false
---

descr_campaign_db's `<family_tree>` group - 17 live CampaignDB settings. Medieval II only: Rome has no descr_campaign_db, so every field reads a neutral value and refuses the write there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ageDifferenceMax` | `int`<br />read/write | descr_campaign_db `<family_tree>/<age_difference_max>`, default 30. |
| `ageDifferenceMin` | `int`<br />read/write | descr_campaign_db `<family_tree>/<age_difference_min>`, default -10. |
| `ageOfManhood` | `int`<br />read/write | descr_campaign_db `<family_tree>/<age_of_manhood>`, default 16, clamped to [0, INT_MAX]. |
| `ageOfManhoodClose` | `int`<br />read/write | descr_campaign_db `<family_tree>/<age_of_manhood_close>`, default 14, clamped to [0, INT_MAX]. |
| `daughtersAgeOfConsent` | `int`<br />read/write | descr_campaign_db `<family_tree>/<daughters_age_of_consent>`, default 16, clamped to [0, INT_MAX]. |
| `daughtersRetirementAge` | `int`<br />read/write | descr_campaign_db `<family_tree>/<daughters_retirement_age>`, default 130, clamped to [0, INT_MAX]. |
| `maxAdoptionAge` | `int`<br />read/write | descr_campaign_db `<family_tree>/<max_adoption_age>`, default 18, clamped to [0, INT_MAX]. |
| `maxAge` | `int`<br />read/write | descr_campaign_db `<family_tree>/<max_age>`, default 225, clamped to [0, INT_MAX]. |
| `maxAgeBeforeDeath` | `int`<br />read/write | descr_campaign_db `<family_tree>/<max_age_before_death>`, default 180, clamped to [CampaignDB::FT_DB_MAX_AGE, INT_MAX]. |
| `maxAgeForConception` | `int`<br />read/write | descr_campaign_db `<family_tree>/<max_age_for_conception>`, default 90, clamped to [0, INT_MAX]. |
| `maxAgeForMarriageForFemale` | `int`<br />read/write | descr_campaign_db `<family_tree>/<max_age_for_marriage_for_female>`, default 125, clamped to [0, INT_MAX]. |
| `maxAgeForMarriageForMale` | `int`<br />read/write | Alias of `maxAgeForMarriageMale`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `maxAgeForMarriageMale` | `int`<br />read/write | descr_campaign_db `<family_tree>/<max_age_for_marriage_for_male>`, default 125, clamped to [0, INT_MAX]. |
| `maxAgeOfChild` | `int`<br />read/write | descr_campaign_db `<family_tree>/<max_age_of_child>`, default 10, clamped to [0, INT_MAX]. |
| `maxNumberOfChildren` | `int`<br />read/write | descr_campaign_db `<family_tree>/<max_number_of_children>`, default 4, clamped to [card32(0), MAX_NUM_CHILDREN]. |
| `minAdoptionAge` | `int`<br />read/write | descr_campaign_db `<family_tree>/<min_adoption_age>`, default 16, clamped to [0, INT_MAX]. |
| `oldAge` | `int`<br />read/write | descr_campaign_db `<family_tree>/<old_age>`, default 150, clamped to [0, INT_MAX]. |
| `parentToChildMinAgeDiff` | `int`<br />read/write | descr_campaign_db `<family_tree>/<parent_to_child_min_age_diff>`, default 12, clamped to [0, INT_MAX]. |
