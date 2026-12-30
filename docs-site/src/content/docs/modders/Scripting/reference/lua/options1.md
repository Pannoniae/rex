---
title: "options1"
description: "The first settings block."
slug: modders/scripting/reference/lua/options1
titleCaseHeadings: false
---

The first settings block. Every field is one of the game's preferences, so a write runs the game's own clamping and derivation rather than poking the struct. A field the game has no preference for refuses the write and logs which one is missing.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `advancedStatsAlways` | `bool`<br />read/write | Always show the advanced settlement statistics panel. |
| `allUsers` | `bool`<br />read/write | Are preferences and saves shared between Windows users, or kept per user. Set by the cfg loader and the command line and pushed into the OS path layer during startup. Read-only ON BOTH PORTS, and this is the reason rather than a port gap: the directory choice has already been made and acted on before any script runs, so a later write would only send the NEXT read to a different file than the one this session loaded. Rome reads false, which is accurate - it never turns the shared-directory mode on. |
| `antiAliasMode` | `int`<br />read/write | Anti-aliasing quality tier (the AA_MODE enum). |
| `arcadeBattles` | `bool`<br />read/write | Arcade battle rules. |
| `blindAdvisor` | `bool`<br />read/write | Suppress the advisor's text. The same storage the game calls no-advisor-text; the name here is the cfg key, `game.blind_advisor`. |
| `buttons` | `int`<br />read/write | Button-bar visibility state: 0 show, 1 hide, 2 slide. Rome's button bar is always drawn and the write refuses there. |
| `campaignMapSpeedUp` | `bool`<br />read/write | Fast-forward AI turns on the campaign map. |
| `campaignNumTimesPlay` | `int`<br />read/write | How many campaigns have been started on this profile. Persisted as cfg `game.campaign_num_time_play` and bumped once per campaign start; the campaign-script layer can test it too. Negative values are refused. Rome keeps no such counter - no preference, no cfg key, nothing that counts campaign starts - so it reads 0 and the write refuses there. |
| `closeAfterSave` | `bool`<br />read/write | Quit the game after a hotseat save, so the next player can start it. Medieval-only plumbing; Rome refuses. |
| `disableArrowMarkers` | `bool`<br />read/write | Suppress the battle arrow markers. |
| `disableEvents` | `bool`<br />read/write | Suppress historic events. |
| `disableVnVs` | `bool`<br />read/write | Master switch for traits and ancillaries: with it on, every award path in the character-record layer returns without granting anything. Live - it is tested per award, not read once. ⚠ ROME REFUSES, and NOT because it has no traits: it has both traits and ancillaries. It has no switch - none of its award paths is gated. |
| `email` | `bool`<br />read/write | Hotseat play-by-email mode. Medieval's front end only; Rome has no email settings and refuses the write. |
| `english` | `bool`<br />read/write | Force the English localisation. |
| `graphicsAdaptor` | `int`<br />read/write | Display adapter index, persisted as cfg `video.graphics_adapter`. ⚠ LOAD-TIME ONLY. It is read while the device and the core window are created, before the first frame; there is no runtime adapter switch. A write is honoured and does persist, so it takes effect on the NEXT launch. Negative indices are refused. Rome creates its device on adapter 0 unconditionally and has no such preference: it reads 0 and refuses the write. |
| `hideCampaign` | `bool`<br />read/write | Start the campaign with the WHOLE map under black shroud, rather than seeding the never-seen state from the map image. Nothing to do with the UI, whatever the name suggests. Read while the fog table is built, so writing it mid-campaign changes nothing until the next one. ⚠ ROME READS TRUE and refuses the write. Its fog table blacks the entire map unconditionally and has no map-image seed to choose instead, so the behaviour this preference selects is simply always on there. |
| `hotseatAutosave` | `bool`<br />read/write | Autosave when the hotseat local player changes. ⚠ ROME REFUSES, and not because it lacks hotseat - it has hotseat, and `isHotseatEnabled` works there. What Rome lacks is the MANAGEMENT layer Medieval grew for Kingdoms: this autosave, passwords, the config xml, the email flow, the validation passes, the console lock. Every one of those rows refuses on Rome and says which piece is missing. |
| `isHotseatEnabled` | `int`<br />read/write | Hotseat mode. A TRI-state, not a bool: 0 off, 1 all factions, 2 playable factions only. |
| `isPlayingDlc` | `bool`<br />read/write | Is expansion content what is running. On Medieval that is Kingdoms, set when the launch path is one of the four Kingdoms campaign folders and the licence check passes; it selects the Kingdoms settlement fortification ladder, so it is a gameplay switch and not a label. On Rome, which has no DLC, it reports whether a -bi / -alx expansion variant is active. WRITABLE ON MEDIEVAL, and that is the point: the launch-path test only knows the four VANILLA Kingdoms folders, so a Kingdoms-engine third-party mod reads false and gets vanilla walls unless it says otherwise here. Set it in your earliest event. The write takes effect immediately - the ladder is consulted per battle - and is not saved, so re-apply on load. Rome refuses the write: the variant already picked the data root. |
| `isPrologue` | `bool`<br />read/write | Is the prologue campaign running. World state rather than a setting, and the write is the campaign-script `declare_prologue` / `terminate_prologue` pair - setting it true also re-arms the advice threads and lifts advice suppression, as declaring the prologue always has. ⚠ The prologue MAP flag the engine sets alongside it never clears again this session. |
| `isScenario` | `bool`<br />read/write | Is the running campaign a side one - neither the grand campaign the command line names nor the prologue. There is no engine flag called `scenario`; this is derived from the world script the game was launched with, which is the question the name is asking. Only meaningful during a campaign. Read-only: the write is refused because there is no stored flag to write. |
| `keysetUsed` | `int`<br />read/write | Index of the active keyset in descr_shortcuts.txt's keyset list. Persisted by the game itself, in both ports. ⚠ Reads -1 until the shortcuts file has been read and the saved choice (or the `fps` default) resolved. An index outside the loaded list is REFUSED rather than clamped - selecting keyset 0 silently because a script asked for 7 would hide the mistake. |
| `labelCharacters` | `bool`<br />read/write | Draw name labels on characters. |
| `microManageAllSettlements` | `bool`<br />read/write | Manage every settlement by hand rather than letting the governor do it. |
| `muteAdvisor` | `bool`<br />read/write | Mute the advisor's speech. |
| `noBackGroundFmv` | `bool`<br />read/write | Suppress the menu background movie. |
| `noBattleTimeLimit` | `bool`<br />read/write | Campaign battles run without a time limit. |
| `radar` | `int`<br />read/write | Minimal-HUD visibility state of the RADAR PANEL: 0 show, 1 hide, 2 slide. The same three-valued setting as `unitCards`, `sa_cards` and `buttons`, and persisted as cfg `ui.radar`. ⚠ NOT the radar on/off switch, despite the name - that one is `options2.uiRadarCheck`, a bool. This field is four bytes wide and lives in the component-state run; an earlier version of this binding pointed it at the on/off bool, which meant `radar = true` turned the radar ON where the same line under M2TWEOP wrote 1 = hide. It now matches M2TWEOP. Rome has no minimal-HUD selector: reads 0, refuses the write. |
| `sa_cards` | `int`<br />read/write | The army/navy summary panel's visibility state: 0 show, 1 hide, 2 slide. ⚠ The one snake_case name on this block; kept for compatibility with scripts written against older versions. Rome has no such panel and refuses the write. |
| `saveConfig` | `bool`<br />read/write | Write the hotseat config xml beside each hotseat autosave. Rome has neither the file nor the autosave, and refuses. |
| `showDemeanour` | `bool`<br />read/write | Show the numeric diplomatic demeanour value in the UI. Rome's diplomacy has no demeanour at all, so there is no number to show and the write refuses. |
| `skipAiFactions` | `int`<br />read/write | Whether the camera follows AI factions on their turn. An enum, not a bool: 0 follow, 1 skip. |
| `subtitles` | `bool`<br />read/write | Show subtitles on speech. |
| `terrainQuality` | `int`<br />read/write | Battlefield terrain detail tier. |
| `tgaReserveSpace` | `bool`<br />read/write | Reserve disk space for TGA capture. |
| `tutorialBattlePlayed` | `bool`<br />read/write | Has the tutorial battle been played on this profile. Persisted as cfg `game.tutorial_battle_played`; the front end reads it to decide whether to offer the tutorial again. Rome has no tutorial BATTLE - its tutorial is the prologue campaign, which is world state (`isPrologue`), not a profile flag - so this refuses there. |
| `uiWinConditions` | `bool`<br />read/write | Play the SHORT victory condition rather than the long one - the front end's win-condition toggle on the faction-select screen, not a UI visibility switch, whatever the name suggests. ⚠ A FRONT-END SETTING. It is read once, while descr_win_conditions.txt is parsed at campaign start, and the faction keeps whichever condition it picked. Writing it mid-campaign changes nothing about the running game; it takes effect on the next campaign started. Not saved: re-apply on load. |
| `unitCards` | `int`<br />read/write | Unit-card panel visibility state: 0 show, 1 hide, 2 slide. Anything else is refused. Rome has no minimal-HUD selector and refuses the write. |
| `unlimitedMenOnBattlefield` | `bool`<br />read/write | Ignore the soldier cap on the battlefield. |
| `updateAiCamera` | `bool`<br />read/write | Hotseat: keep the camera following the map during an AI turn. Rome's only control over that is `skipAiFactions`, so this refuses there. |
| `useNewCursorActions` | `bool`<br />read/write | Use the modern cursor-action and mouse-control scheme rather than the classic one. The engine stores the opposite sense - a `classic controls` preference - so this is its negation, and a script written against retail's raw byte reads inverted here. ⚠ NOT fully live. The cursor-action DATABASE (descr_cursor_actions.txt vs descr_cursor_actions_classic.txt) is loaded once at startup, so a mid-session write does not reload it. What the write does move is the mouse-control scheme, chosen fresh each time the battle or campaign UI is built - the next battle, the next entry to the campaign map. Not saved: re-apply on load. |
| `useQuickChat` | `bool`<br />read/write | Multiplayer quick-chat menu. |
| `validateData` | `bool`<br />read/write | Compare data checksums between hotseat players. Rome checksums nothing between players and refuses. |
| `vegetationQuality` | `int`<br />read/write | Battlefield vegetation detail TIER, not the on/off switch. |
| `widescreen` | `bool`<br />read/write | Widescreen UI layout. |
