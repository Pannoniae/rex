---
title: "events"
description: "Event registration."
slug: modders/scripting/reference/squirrel/events
titleCaseHeadings: false
---

Event registration. `events.on(name, fn)` attaches a handler to one engine event; handlers compose, run in registration order, and one that throws is logged and does not stop the others. Two families share this table and a script author does not need to care which is which: the engine's own trigger events, which hand the handler a payload object whose fields are read by name, and the hand-placed lifecycle hooks, which have their own argument lists.

## Functions

### clear

```
events.clear()
```

Drops every handler registered on this table. Used by script_reload; a per-handler off() is WP3.0's design work.

### on

```
events.on(name: string, handler: function)
```

Registers a handler for one event. Throws on an unknown name - a typo is silence forever otherwise.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The event name, as listed on this page. Engine trigger tokens are spelled without an "on" prefix. |
| `handler` | `function` | Called with the event's arguments. A trigger event passes one payload object; a lifecycle hook passes its own arguments. |

## Events

### aiTurn

A faction's campaign AI has been initialised for the turn and is about to make its decisions. The AI object is handed over as a borrowed, writable view that dies when the handler returns.

### battleTick

One battle simulation tick. Hot: runs many times a second for the length of a battle.

### calculateLtgd

The long-term goal director has finished reading its per-turn parameters. Handed over as a borrowed, writable view that dies when the handler returns.

### calculateUnitValue

The engine is scoring how strong a unit type is for the campaign AI: recruitment choices, army strength, balance of power, the pre-battle odds text. Return a replacement value or nil. Not used by autoresolve.

### campaignMapLoaded

The campaign map is open and its models and textures are loaded. Fires EVERY time the strat map opens, including the return from a battle - anything stamped onto a model has to be restamped here.

### campaignTick

One campaign-map simulation tick. Hot: this runs many times a second while the campaign map is up, and does not run during a battle.

### characterClicked

The player clicked a campaign-map tile that has a character on it. Fires before clickAtTile, and fires whether or not the character is the one that ends up selected.

### characterDied

A campaign-map character is being destroyed, for any reason. The reference is still live inside the handler and dead immediately after.

### characterSwitchFaction

A character is about to change faction: bribery, defection, marriage, or a faction dying. The character still belongs to the old faction inside the handler.

### clickAtTile

The player clicked the campaign map; the arguments are the tile the click resolved to.

### createSaveFile

A campaign save is being written. Return an array of paths to files the handler has already written; their contents are embedded in the save and handed back to loadSaveFile.

### deviceLost

The graphics device is about to be reset or resized; drop anything holding a device resource.

### deviceReset

The graphics device has been reset or resized; device resources can be rebuilt.

### draw

Once per rendered frame, inside the open ImGui frame. The only place ImGui calls are legal.

### endSiege

A siege has ended, with any outcome. The arguments are the besieged place's map coordinates.

### exitToMenu

A campaign is being left for the main menu.

### factionDied

A faction has been eliminated. Fires before its armies and settlements are handed on.

### factionSymbolSelect

The player clicked a faction's symbol on the faction-selection screen.

### fortificationLevel

The engine is deciding what fortification a besieged settlement has, which is what decides the siege equipment the attacker can build. Return (level, isCastle) to override, nil to leave it. Only the level is consumed; the second value is accepted but has no effect.

### gameDbsRead

Legacy alias for unitDbParsed; fires immediately before it, at the same site. Both names are kept for scripts written against older versions.

### gameInit

The game has reached the main menu; every database has been read.

### loadingFonts

The ImGui backend has just (re)built its device objects and font atlas; add custom fonts here.

### loadSaveFile

A campaign save carrying embedded script files is being loaded. The argument is an array of paths to those files, extracted to a scratch directory; they are deleted after the handler returns, so read them now.

### newGameLoaded

A brand new campaign's world data has been built. Loading a save does not come through here - the GameReloaded trigger event is that path's signal.

### newGameStart

The Start Campaign button was pressed. Nothing is loaded yet - no world, no map, no factions.

### pluginLoad

The scripting runtime has finished loading the entry script. Registries are in scope; there is no game yet.

### religionUnrestBonus

A settlement's religious_unrest_bonus token is about to be applied to its belief unrest. Return a distribution mode (0 highest_first, 1 equal_split, 2 proportional, 3 relative, 4 weighted, 5 lowest_first) or nil to keep the descr_settlement_mechanics.xml mode. Called per settlement recalculation, so keep it cheap.

### religionUnrestDistribution

A settlement's religious_unrest_bonus token has been distributed. Return an array of per-row adjustments in order pips (index = belief row, positive reduces unrest, negative adds it) or nil to leave the result untouched. Rows are clipped at 0; a short array pads with 0.

### removeFromBuildingQueue

Something was taken off a settlement's construction queue (cancelled by the player or the AI); the argument is the settlement. Fires after the queue changed.

### removeFromUnitQueue

A unit is being taken off a settlement's recruitment queue, for any reason. The item is a borrowed view and is gone by the time the handler returns.

### selectWorldpkgdesc

The engine has picked a battle-map settlement package. Return a different package name to override it, or nil to leave it. A name outside the chosen package's group is ignored.

### setProductionControllers

A faction's production priorities are computed and about to be pushed to its per-region production controllers. Borrowed, writable view; dies when the handler returns.

### spawnArmy

An army has been created by the spawn_army campaign-script command.

### startSiege

A siege has begun. The arguments are the besieged place's map coordinates.

### turnChanged

A new campaign turn has begun; the argument is the new turn number.

### unitDbParsed

Every unit record has been read from export_descr_unit.txt and nothing derived from them has run yet. Register new unit types here: the buildings DB is parsed after this and resolves unit names against what this hook left behind.

### unloadCampaign

The world has just been torn down: exiting to the menu, starting a new campaign, or loading a save. Every reference a script is holding is dead after this.

## Trigger events

Engine trigger event. The handler takes one payload argument; the fields this event carries are readable off it by name, and a field it does not carry reads null.

| Event | Game |
| --- | --- |
| `AbandonShowMe` | REX and M2EX |
| `AcceptBribe` | REX and M2EX |
| `AcquiredAncillary` | REX and M2EX |
| `AcquisitionMission` | M2EX |
| `AddedToBuildingQueue` | M2EX |
| `AddedToTrainingQueue` | M2EX |
| `AdviceSupressed` | REX and M2EX |
| `AdvisorAudioStopped` | REX |
| `AdvisorOpened` | REX |
| `AgentCreated` | REX and M2EX |
| `AgentHubOpened` | REX |
| `AgentListPopulated` | REX |
| `AgentSelected` | REX |
| `AmbushMode` | REX |
| `ArmyTakesCrusadeTarget` | M2EX |
| `AssassinationMission` | REX and M2EX |
| `AssassinCaughtAttackingPope` | M2EX |
| `AssassinSelected` | REX |
| `BattleAiCommenced` | REX and M2EX |
| `BattleArmyHalfDestroyed` | M2EX |
| `BattleArmyRouted` | REX and M2EX |
| `BattleArmyTired` | M2EX |
| `BattleBattleGatesDestroyedByEngine` | REX and M2EX |
| `BattleConflictPhaseCommenced` | REX and M2EX |
| `BattleDelayPhaseCommenced` | REX and M2EX |
| `BattleDeploymentPhaseCommenced` | REX and M2EX |
| `BattleDominatingPlaza` | M2EX |
| `BattleEnemyArmyHalfDestroyed` | M2EX |
| `BattleEnemyAttacksSettlementBuilding` | REX and M2EX |
| `BattleEnemySiegeEngineDestroyed` | REX and M2EX |
| `BattleEnemyUnitAttacksPlayerUnit` | REX and M2EX |
| `BattleEnemyUnitGoesBerserk` | REX and M2EX |
| `BattleEnemyUnitRouts` | REX and M2EX |
| `BattleEngineUnmanned` | M2EX |
| `BattleFinished` | REX and M2EX |
| `BattleGatesAttackedByEnemyEngine` | REX and M2EX |
| `BattleGatesAttackedByEngine` | REX and M2EX |
| `BattleGatesAttackedByPlayerEngine` | REX and M2EX |
| `BattleGeneralKilled` | REX and M2EX |
| `BattleGeneralRouted` | REX and M2EX |
| `BattleMapGesture` | REX |
| `BattleMinimapAction` | REX |
| `BattleNewsTabOpened` | REX |
| `BattlePlayerArmyHalfDestroyed` | M2EX |
| `BattlePlayerAttacksSettlementBuilding` | REX and M2EX |
| `BattlePlayerSiegeEngineDestroyed` | REX and M2EX |
| `BattlePlayerUnderAttackIdle` | M2EX |
| `BattlePlayerUnitAttacksEnemyUnit` | REX and M2EX |
| `BattlePlayerUnitGoesBerserk` | REX and M2EX |
| `BattlePlayerUnitRouts` | REX and M2EX |
| `BattlePlayerUnitSelected` | REX |
| `BattleReinforcementsArrive` | REX and M2EX |
| `BattleReinforcementsHack` | REX |
| `BattleSiegeEngineDestroyed` | REX and M2EX |
| `BattleSiegeEngineDocksWall` | REX and M2EX |
| `BattleSpySuccess` | M2EX |
| `BattleStopsWinningPlaza` | M2EX |
| `BattleTideofBattle` | M2EX |
| `BattleToggleMenu` | REX |
| `BattleUnitGoesBerserk` | REX and M2EX |
| `BattleUnitRouts` | REX and M2EX |
| `BattleWallsBreachedByEngine` | REX and M2EX |
| `BattleWallsCaptured` | REX and M2EX |
| `BattleWinningCombat` | M2EX |
| `BattleWinningPlaza` | M2EX |
| `BecomeAedile` | REX |
| `BecomeCensor` | REX |
| `BecomeConsul` | REX |
| `BecomePontifexMaximus` | REX |
| `BecomePraetor` | REX |
| `BecomeQuaestor` | REX |
| `BecomeSenateOfficer` | REX |
| `BecomesFactionHeir` | REX and M2EX |
| `BecomesFactionLeader` | REX and M2EX |
| `Birth` | REX and M2EX |
| `BriberyMission` | REX and M2EX |
| `BrotherAdopted` | REX and M2EX |
| `BuildingCompleted` | REX and M2EX |
| `BuildingDestroyed` | REX and M2EX |
| `ButtonPressed` | REX and M2EX |
| `CampaignDoingBadly` | REX |
| `CampaignHudShown` | REX |
| `CampaignMapGesture` | REX |
| `CapturedCharacterRansomed` | M2EX |
| `CapturedCharacterReleased` | M2EX |
| `CapturedLegionaryEagle` | REX |
| `CardinalPromoted` | M2EX |
| `CardinalRemoved` | M2EX |
| `CeasedAedile` | REX |
| `CeasedCensor` | REX |
| `CeasedConsul` | REX |
| `CeasedFactionHeir` | REX and M2EX |
| `CeasedFactionLeader` | REX and M2EX |
| `CeasedPontifexMaximus` | REX |
| `CeasedPraetor` | REX |
| `CeasedQuaestor` | REX |
| `CeasedSenateOfficer` | REX |
| `CharacterAttacksCrusadingGeneral` | M2EX |
| `CharacterBecomesAFather` | REX and M2EX |
| `CharacterComesOfAge` | REX and M2EX |
| `CharacterDamagedByDisaster` | REX and M2EX |
| `CharacterInfoScreen` | REX |
| `CharacterMarries` | REX and M2EX |
| `CharacterMarriesPrincess` | M2EX |
| `CharacterNearHeretic` | M2EX |
| `CharacterNearWitch` | M2EX |
| `CharacterPanelOpen` | REX and M2EX |
| `CharacterSelected` | REX and M2EX |
| `CharacterTurnEnd` | REX and M2EX |
| `CharacterTurnEndInSettlement` | REX and M2EX |
| `CharacterTurnStart` | REX and M2EX |
| `CityRebels` | REX and M2EX |
| `CityRiots` | REX and M2EX |
| `CitySacked` | REX and M2EX |
| `CollegeOfCardinalsPanelOpen` | M2EX |
| `ConstructionItemClicked` | REX |
| `ConstructionPanelOpen` | REX and M2EX |
| `ConstructionPopulated` | REX |
| `ContextPopupInteraction` | REX |
| `CrusadeCalled` | M2EX |
| `CrusadeEnds` | M2EX |
| `DeclineAutomatedSettlementManagement` | REX and M2EX |
| `Demeanour` | M2EX |
| `DenouncementMission` | M2EX |
| `DiplomacyConstructingCounterOffer` | REX |
| `DiplomacyConstructingOffer` | REX |
| `DiplomacyMission` | REX and M2EX |
| `DiplomacyOpponentPresentsCounterOffer` | REX |
| `DiplomacyOpponentPresentsOffer` | REX |
| `DiplomacyPanelOpen` | REX and M2EX |
| `DiplomacyScrollPopulated` | REX |
| `DiplomaticStandingPanelOpen` | REX and M2EX |
| `DiplomaticStandingShown` | REX |
| `DiplomatSelected` | REX and M2EX |
| `Disaster` | REX and M2EX |
| `DishonestTransgression` | M2EX |
| `ElectionResults` | REX |
| `EmbargoIsAvailable` | REX |
| `EnemyCharacterSelected` | M2EX |
| `EnemySettlementSelected` | REX |
| `EnslavePopulation` | REX |
| `EnteredBattle` | REX |
| `EnteredCityView` | REX |
| `EnterTacticalMode` | REX |
| `EscPressed` | REX and M2EX |
| `EventCounter` | REX and M2EX |
| `ExecutesAnAssassinOnAMission` | REX and M2EX |
| `ExecutesASpyOnAMission` | REX and M2EX |
| `ExterminatePopulation` | REX and M2EX |
| `FactionAllianceDeclared` | M2EX |
| `FactionBreakAlliance` | M2EX |
| `FactionDestroyed` | REX and M2EX |
| `FactionDetails` | REX |
| `FactionExcommunicated` | M2EX |
| `FactionFactions` | REX |
| `FactionFamilyTree` | REX |
| `FactionFinancesShown` | REX |
| `FactionLeaderPrisonersRansomedCaptive` | M2EX |
| `FactionLeaderPrisonersRansomedCaptor` | M2EX |
| `FactionLists` | REX |
| `FactionNewCapital` | M2EX |
| `FactionRankings` | REX |
| `FactionSenate` | REX |
| `FactionSenateFloor` | REX |
| `FactionSenateMissions` | REX |
| `FactionSenateOfficials` | REX |
| `FactionSenatePolicy` | REX |
| `FactionSummary` | REX |
| `FactionSummaryPanelOpen` | REX and M2EX |
| `FactionTradeAgreementMade` | M2EX |
| `FactionTurnEnd` | REX and M2EX |
| `FactionTurnStart` | REX and M2EX |
| `FactionWarDeclared` | REX and M2EX |
| `FailedToEndTurn` | REX |
| `FamilyTreePanelOpen` | REX and M2EX |
| `FamilyTreeShown` | REX |
| `FatherDiesNatural` | M2EX |
| `FeralNewsVisible` | REX |
| `FinancesPanelOpen` | REX and M2EX |
| `FirstStratUpdates` | REX |
| `FleetSelected` | REX |
| `Forgiveness` | M2EX |
| `FormationTypesShown` | REX |
| `FriendlyCharacterSelected` | REX |
| `FriendlySettlementSelected` | REX |
| `GameReloaded` | REX and M2EX |
| `GeneralAbandonCrusade` | M2EX |
| `GeneralArrivesCrusadeTargetRegion` | M2EX |
| `GeneralAssaultsGeneral` | M2EX |
| `GeneralAssaultsResidence` | REX and M2EX |
| `GeneralCaptureResidence` | REX and M2EX |
| `GeneralCaptureSettlement` | REX and M2EX |
| `GeneralCaptureWonder` | REX |
| `GeneralDevastatesTile` | REX and M2EX |
| `GeneralJoinCrusade` | M2EX |
| `GeneralPrisonersRansomedCaptive` | M2EX |
| `GeneralPrisonersRansomedCaptor` | M2EX |
| `GeneralTakesCrusadeTarget` | M2EX |
| `GiveMoney` | M2EX |
| `GiveSettlement` | M2EX |
| `GovernorAgentCreated` | REX and M2EX |
| `GovernorBuildingCompleted` | REX and M2EX |
| `GovernorBuildingDestroyed` | REX and M2EX |
| `GovernorCityRebels` | REX and M2EX |
| `GovernorCityRiots` | REX and M2EX |
| `GovernorPlugInCompleted` | REX and M2EX |
| `GovernorThrowGames` | REX and M2EX |
| `GovernorThrowRaces` | REX and M2EX |
| `GovernorUnitTrained` | REX and M2EX |
| `GuildDeclined` | M2EX |
| `GuildDestroyed` | M2EX |
| `GuildUpgraded` | M2EX |
| `HideBattleUI` | REX |
| `HighTaxesCauseDisorder` | REX |
| `HireMercenaries` | REX and M2EX |
| `HireMercenariesPanelOpen` | REX and M2EX |
| `HordeFormed` | REX and M2EX |
| `Idle` | REX and M2EX |
| `IncomingMessage` | REX and M2EX |
| `InquisitorAppointed` | M2EX |
| `Insurrection` | REX and M2EX |
| `InterFactionMarriage` | M2EX |
| `ItemDeselected` | REX |
| `LeaderDestroyedFaction` | REX and M2EX |
| `LeaderMissionFailed` | M2EX |
| `LeaderMissionSuccess` | M2EX |
| `LeaderOrderedAssassination` | REX and M2EX |
| `LeaderOrderedBribery` | REX and M2EX |
| `LeaderOrderedDiplomacy` | REX and M2EX |
| `LeaderOrderedSabotage` | REX and M2EX |
| `LeaderOrderedSpyingMission` | REX and M2EX |
| `LeaderSenateMissionFailed` | REX |
| `LeaderSenateMissionSuccess` | REX |
| `LeaveOffice` | REX |
| `LesserGeneralOfferedForAdoption` | REX and M2EX |
| `LostLegionaryEagle` | REX |
| `MapOverlayOpened` | REX |
| `MarriageAllianceOffered` | M2EX |
| `MarriageAlliancePossible` | M2EX |
| `MarriageMission` | M2EX |
| `MerchantSelected` | REX |
| `MergeArmiesOpened` | REX |
| `MessageClosed` | M2EX |
| `MessageOpen` | REX and M2EX |
| `MissionFinished` | M2EX |
| `MissionSelected` | REX |
| `MoveRetinueAncillaryDeselected` | REX |
| `MoveRetinueAncillarySelected` | REX |
| `MoveRetinueOpened` | REX |
| `MoveRetinuePopulated` | REX |
| `MoveRetinuePressed` | REX |
| `MovieStopped` | REX |
| `MultiTurnMove` | REX and M2EX |
| `NavalAutoResolvePanelOpen` | REX and M2EX |
| `NavalCombatStarted` | REX |
| `NavalPreBattleScrollAdviceRequested` | REX and M2EX |
| `NewAdmiralCreated` | REX and M2EX |
| `NewsTabClosed` | REX |
| `NewsTabOpened` | REX |
| `NewTurnStart` | REX and M2EX |
| `ObjSeen` | M2EX |
| `OccupySettlement` | M2EX |
| `OfferedForAdoption` | REX and M2EX |
| `OfferedForMarriage` | REX and M2EX |
| `OwnFactionDetailsOpened` | REX |
| `PlugInCompleted` | REX and M2EX |
| `PopeAcceptsCrusadeTarget` | M2EX |
| `PopeElected` | M2EX |
| `PopeRejectsCrusadeTarget` | M2EX |
| `PopularSupportForOverthrow` | REX |
| `PostBattle` | REX and M2EX |
| `PostBattleScreen` | REX |
| `PreBattle` | REX and M2EX |
| `PreBattlePanelOpen` | REX and M2EX |
| `PreBattleScreen` | REX |
| `PreBattleScrollAdviceRequested` | REX and M2EX |
| `PreBattleWithdrawal` | REX and M2EX |
| `PreFactionTurnStart` | M2EX |
| `PriestBecomesHeretic` | M2EX |
| `QuaestorInvestigation` | REX |
| `QuaestorInvestigationMajor` | REX |
| `QuaestorInvestigationMinor` | REX |
| `QuickListsOpened` | REX |
| `RebelCharacterSelected` | REX |
| `RecapturedLegionaryEagle` | REX |
| `RecruitmentItemClicked` | REX |
| `RecruitmentPanelOpen` | REX and M2EX |
| `RecruitmentPopulated` | REX |
| `RefuseBribe` | REX and M2EX |
| `RequestBuildingAdvice` | REX and M2EX |
| `RequestMercenariesAdvice` | REX and M2EX |
| `RequestTrainingAdvice` | REX and M2EX |
| `RoutesBlockaded` | REX |
| `SabotageMission` | REX and M2EX |
| `SackSettlement` | M2EX |
| `ScriptedAdvice` | REX and M2EX |
| `ScriptPromptCallback` | REX |
| `ScrollAdviceRequested` | REX and M2EX |
| `ScrollClosed` | REX and M2EX |
| `ScrollDidOpen` | REX |
| `ScrollOpened` | REX and M2EX |
| `SelectionAssistPossible` | REX |
| `SenateExposure` | REX |
| `SenateMissionsPanelOpen` | REX |
| `SenateOfficesPanelOpen` | REX |
| `SenateOutlawsFaction` | REX |
| `SenateReadyToOutlawFaction` | REX |
| `SendAgentPanel` | REX |
| `SettlementButtonPressed` | REX |
| `SettlementCharacter` | REX |
| `SettlementConverted` | M2EX |
| `SettlementDetailsShown` | REX |
| `SettlementOverview` | REX |
| `SettlementPanelOpen` | REX and M2EX |
| `SettlementScrollAdviceRequested` | REX and M2EX |
| `SettlementSelected` | REX and M2EX |
| `SettlementTrade` | REX |
| `SettlementTurnEnd` | REX and M2EX |
| `SettlementTurnStart` | REX and M2EX |
| `SettlementUpgraded` | M2EX |
| `ShortcutTriggered` | REX and M2EX |
| `SiegeDetailsShown` | REX |
| `SiegeEquipmentCompleted` | M2EX |
| `SpyMission` | REX and M2EX |
| `SpySelected` | REX |
| `SufferAcquisitionAttempt` | M2EX |
| `SufferAssassinationAttempt` | REX and M2EX |
| `SufferDenouncementAttempt` | M2EX |
| `SufferMarriageAttempt` | M2EX |
| `TacticalMapShown` | REX |
| `TakeOffice` | REX |
| `TileSeen` | M2EX |
| `TradePanelOpen` | REX and M2EX |
| `Transgression` | M2EX |
| `UIElementVisible` | M2EX |
| `UngarrisonedFort` | REX and M2EX |
| `UngarrisonedSettlement` | REX and M2EX |
| `UnitDisbanded` | M2EX |
| `UnitHasRouted` | REX |
| `UnitInfoOpened` | REX |
| `UnitsDesertCrusade` | M2EX |
| `UnitsGrouped` | REX |
| `UnitTrained` | REX and M2EX |
| `UpdateAttitude` | M2EX |
| `VotedForPope` | M2EX |
| `WorldScriptTerminate` | REX |
