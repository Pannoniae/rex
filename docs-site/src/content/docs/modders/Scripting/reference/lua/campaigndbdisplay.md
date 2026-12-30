---
title: "campaignDbDisplay"
description: "descr_campaign_db's display group."
slug: modders/scripting/reference/lua/campaigndbdisplay
titleCaseHeadings: false
---

descr_campaign_db's `display` group. Rome has no campaign database at all: every field reads zero and every write refuses there.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `altSettOrderColors` | `bool`<br />read/write | descr_campaign_db `<display>/<alt_sett_order_colours>`, default false. |
| `altSettOrderColours` | `bool`<br />read/write | Alias of `altSettOrderColors`, spelled as descr_campaign_db spells the token. EOP publishes only the other spelling. |
| `characterSelectionHeight` | `float`<br />read/write | Click height of a character. |
| `characterSelectionHeightCrouching` | `float`<br />read/write | Click height of a crouching character. |
| `characterSelectionRadius` | `float`<br />read/write | Click radius around a character on the campaign map. |
| `chivalryDisplayThreshold` | `int`<br />read/write | descr_campaign_db `<display>/<chivalry_display_threshold>`. |
| `clearBattleModelsOnNewFaction` | `bool`<br />read/write | Drop cached battle models when a new faction appears. |
| `diplomacyScrollHeight` | `int`<br />read/write | Height of the diplomacy scroll. |
| `enableRadarZoom` | `bool`<br />read/write | descr_campaign_db `<display>/<enable_radar_zoom>`, default true. |
| `factionStandingMax` | `float`<br />read/write | Highest displayable faction standing. |
| `factionStandingMin` | `float`<br />read/write | Lowest displayable faction standing. |
| `hudTabTextOffset` | `int`<br />read/write | Vertical text offset on HUD tabs. |
| `keepOriginalHereticPortraits` | `bool`<br />read/write | descr_campaign_db `<display>/<keep_original_heretic_portraits>`, default false. |
| `recruitmentSortSimple` | `bool`<br />read/write | descr_campaign_db `<display>/<recruitment_sort_simple>`, default true. |
| `separateGamesRaces` | `bool`<br />read/write | descr_campaign_db `<display>/<separate_games_races>`. |
| `showBuildingBrowserCastles` | `bool`<br />read/write | descr_campaign_db `<display>/<show_building_browser_castles>`, default true. |
| `showSlaveReligion` | `bool`<br />read/write | descr_campaign_db `<display>/<show_slave_religion>`, default true. |
| `standardSoldierLevelScale` | `int`<br />read/write | Soldiers per strength-bar level. Scripts flip this between 50 and 50000 to hide and show the army strength display. |
| `standardSoldierLimit` | `int`<br />read/write | Soldier count above which the army strength bar switches scale. |
| `useFactionCreatorSettModels` | `bool`<br />read/write | A settlement uses the models of the faction that built it. |
| `UseOrigRebelFactionModels` | `bool`<br />read/write | Rebels use the original faction's models. ⚠ Note the leading capital U in the name; kept for compatibility with scripts written against older versions. |
