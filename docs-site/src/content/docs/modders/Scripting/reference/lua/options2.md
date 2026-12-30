---
title: "options2"
description: "The second settings block: resolution, audio, difficulty, camera and the hotseat switches."
slug: modders/scripting/reference/lua/options2
titleCaseHeadings: false
---

The second settings block: resolution, audio, difficulty, camera and the hotseat switches. Same rules as options1.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `addDateToLogs` | `bool`<br />read/write | Timestamp the log file name. |
| `advisorVerbosity` | `int`<br />read/write | Advisor verbosity, 0-3. The setter clamps. |
| `allowValidationFeatures` | `bool`<br />read/write | Hotseat: load a save even though its data checksums did not match. Rome never checksums a hotseat save, so there is no failure to allow and this refuses there. |
| `audioEnable` | `bool`<br />read/write | Sound on. Rome splits audio and music; this is the audio half. The write pushes the new state into the video player too, so it takes effect at once. |
| `autoresolveAllBattles` | `bool`<br />read/write | Hotseat: force every campaign battle to autoresolve, so an absent player does not stall the game. Rome has no such override and refuses. |
| `battleDifficulty` | `int`<br />read/write | Battle difficulty level (0-7). In a running campaign this reads/writes the local faction's saved value and changes subsequent battles; outside a campaign it uses the frontend preference. |
| `battleResolutionX` | `int`<br />read/write | Battle render width in pixels. |
| `battleResolutionY` | `int`<br />read/write | Battle render height in pixels. |
| `buildingDetail` | `int`<br />read/write | Building model detail tier. |
| `cameraMoveSpeed` | `int`<br />read/write | Camera movement speed. |
| `cameraRestrict` | `bool`<br />read/write | Restrict the battle camera. |
| `cameraRotateSpeed` | `int`<br />read/write | Camera rotation speed. |
| `cameraSmoothing` | `bool`<br />read/write | Smooth the campaign camera. Works in both ports. ⚠ NAME, NOT BYTE. Retail's field at this offset is a float in the camera-speed run - the camera FIELD OF VIEW, not a smoothing flag. We bind the name, because that is what a script author means by it, and the preference it names exists. A script calibrated against retail's raw float was writing degrees into something called `cameraSmoothing`. |
| `campaignDifficulty` | `int`<br />read/write | Campaign difficulty level. |
| `campaignResolutionX` | `int`<br />read/write | Campaign-map render width in pixels. |
| `campaignResolutionY` | `int`<br />read/write | Campaign-map render height in pixels. |
| `campaignSpeed` | `int`<br />read/write | Campaign-map game speed multiplier. 0 or less is REFUSED: it hangs the campaign map, and the engine's next preference pass would rewrite it to 5 anyway. |
| `chatMsgDuration` | `int`<br />read/write | Multiplayer chat message lifetime. |
| `defaultCameraInBattle` | `int`<br />read/write | Default battle camera mode. |
| `disableConsole` | `bool`<br />read/write | Hotseat: lock the dev console so an opponent cannot cheat with it. Rome gates its console on the command line only and refuses this. |
| `disablePapalElections` | `bool`<br />read/write | Hotseat: skip papal elections. Rome has no Pope and no College of Cardinals at all, so this refuses there - the missing piece is the papacy, not the hotseat. |
| `effectQuality` | `int`<br />read/write | Particle-effect quality tier. An out-of-range value is silently ignored by the engine; read it back to check. |
| `EnableCameraCampaignSmoothing` | `bool`<br />read/write | Smooth the campaign camera - and, unlike `cameraSmoothing`, this is the field retail actually kept it in. Both names reach the same preference here, so use whichever your script already has. |
| `eventCutscenes` | `bool`<br />read/write | Play event cutscenes. |
| `firstTimePlay` | `bool`<br />read/write | This is the first run on this profile. |
| `hotseatScroll` | `bool`<br />read/write | Show the end-of-turn handover scroll between hotseat players. Rome shows nothing at handover and refuses. |
| `hotseatTurns` | `bool`<br />read/write | Hotseat turn-order handling. Rome rotates the local player in faction order and offers no alternative, so this refuses there. |
| `isNormalHud` | `bool`<br />read/write | Full battle HUD rather than the minimal one - the same axis the `options1.radar` / `unitCards` / `sa_cards` / `buttons` component states sit on. Rome carries the same switch under its own preference name and reads it here; the write refuses there, because Rome builds its HUD once and has no rebuild path. |
| `labelSettlements` | `bool`<br />read/write | Draw settlement name labels. |
| `masterVolume` | `int`<br />read/write | Master volume, 0-100. |
| `maxSoldiersOnBattlefield` | `int`<br />read/write | Soldier cap for a battle. |
| `musicVolume` | `int`<br />read/write | Music volume, 0-100. |
| `passwords` | `bool`<br />read/write | Password-protect each hotseat player's turn. Rome hands the machine over with no challenge and has no password store, so this refuses there. |
| `playerFactionID` | `int`<br />read/write | The FRONT-END faction selection. For who the human is playing in a running campaign use M2TWEOP.getLocalFactionID() instead. |
| `saveGameSpyPassword` | `bool`<br />read/write | Remember the GameSpy password between sessions. Rome's online pages ask for one each time and store nothing, so this refuses there. |
| `savePrefs` | `bool`<br />read/write | Hotseat: store the per-player preferences that matter inside the save. Rome writes one preferences file for the machine and nothing per player, so this refuses there. |
| `scrollMaxZoom` | `int`<br />read/write | Maximum campaign-map scroll SPEED, in tiles per second, when the camera is fully zoomed OUT. Cfg `controls.campaign_scroll_max_zoom`; default 30. See `scrollMinZoom` - same units, same correction. |
| `scrollMinZoom` | `int`<br />read/write | Maximum campaign-map scroll SPEED, in tiles per second, when the camera is fully zoomed IN. Persisted as cfg `controls.campaign_scroll_min_zoom`; default 30. The camera interpolates between this and `scrollMaxZoom` by zoom level. Readable and writable in both ports; negatives are refused. ⚠ NOT a camera distance, and NOT a float, whatever the name suggests. An earlier version of this binding read the campaign camera's minimum DISTANCE here and refused the write on Medieval; both were wrong. |
| `sfxVolume` | `int`<br />read/write | Sound-effect volume, 0-100. |
| `showBanners` | `bool`<br />read/write | Draw unit banners in battle. |
| `showPackageLitter` | `bool`<br />read/write | Draw the litter props that come with battlefield packages - buildings, bridges, ground features. Rome builds every package with the default flags and has no litter switch, so this refuses there. |
| `showToolTips` | `bool`<br />read/write | Show UI tooltips. Rome's UI draws them unconditionally and has no preference to turn them off, so this refuses there. |
| `speechEnable` | `bool`<br />read/write | Unit speech on. |
| `speechVolume` | `int`<br />read/write | Speech volume, 0-100. |
| `splashes` | `bool`<br />read/write | Show the splash screens. |
| `stencilShadows` | `bool`<br />read/write | Stencil-buffer shadows. |
| `subFactionAccents` | `bool`<br />read/write | Give a rebel or slave army the accent of the faction it came from rather than the slave faction's own. Rome has no such remap - a rebel army speaks its own culture's voice and there is nothing to fall back from - so this refuses there. |
| `tgaAspect` | `float`<br />read/write | TGA capture aspect ratio. |
| `tgaInputScale` | `int`<br />read/write | TGA capture input scale. |
| `tgaWidth` | `int`<br />read/write | TGA capture width in pixels. |
| `toggleAutoSave` | `bool`<br />read/write | Autosave at the end of a turn. |
| `toggleFowState` | `bool`<br />read/write | Fog of war is on. |
| `uiAmmoCheck` | `bool`<br />read/write | Limited ammunition. |
| `uiIconBarCheck` | `bool`<br />read/write | Show the battle icon bar. |
| `uiRadarCheck` | `bool`<br />read/write | Radar on or off. ⚠ NOT the same setting as `options1.radar`, which is the minimal-HUD show/hide/slide state of the radar PANEL; an earlier version of this binding had both names pointing here. |
| `uiSupplyCheck` | `bool`<br />read/write | Siege supply is simulated. |
| `unitDetail` | `int`<br />read/write | Unit model detail tier. |
| `unitSize` | `int`<br />read/write | Unit size bucket: small, normal, large, huge. |
| `unitSizeMultiplierLarge` | `float`<br />read/write | Soldier-count multiplier of the third unit-size step. Same rules as `unitSizeMultiplierLow`. |
| `unitSizeMultiplierLow` | `float`<br />read/write | Soldier-count multiplier of the smallest unit-size step (descr_unit_sizes). Must be positive, same as the file itself accepts. ⚠ Writing it changes what the option will mean the NEXT time the step is picked; it does not resize anything already on the field, and it does not move the step's label. |
| `unitSizeMultiplierMedium` | `float`<br />read/write | Soldier-count multiplier of the second unit-size step. Same rules as `unitSizeMultiplierLow`. |
| `useFatigue` | `bool`<br />read/write | Fatigue is simulated in battle. |
| `useMorale` | `bool`<br />read/write | Morale is simulated in battle. |
| `validateDiplomacy` | `bool`<br />read/write | Hotseat: revalidate pending diplomatic proposals at the start of a turn, in case the world moved under them. A hotseat-only pass Medieval added; Rome never had it and refuses. |
| `vSync` | `bool`<br />read/write | Wait for vertical blank. |

## Methods

### isHotseatPlayer

```
options2:isHotseatPlayer(factionID: int) -> bool
```

Is this faction selected as a human player on the faction-select screen.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` | Faction id. |

**Returns** `bool` — True when the faction is human-controlled.

### setHotseatPlayer

```
options2:setHotseatPlayer(factionID: int, set: bool) -> bool
```

Select or deselect a faction as a human player. Rome derives its human factions from the hotseat MODE plus the one selected local faction rather than storing a per-faction mask, so there is no bit to set and this refuses there.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionID` | `int` | Faction id. |
| `set` | `bool` | True to select. |

**Returns** `bool` — True when the write happened.
