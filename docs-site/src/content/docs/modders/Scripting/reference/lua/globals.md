---
title: "Globals"
description: "Globals in the Lua script API."
slug: modders/scripting/reference/lua/globals
titleCaseHeadings: false
---

## Events

### deinitDX

The graphics device is about to be reset or resized; drop anything holding a device resource.

### draw

Once per rendered frame, inside the open ImGui frame. The only place ImGui calls are legal.

### initDX

The graphics device has been reset or resized; device resources can be rebuilt.

### onAiTurn

A faction's campaign AI has been initialised for the turn and is about to make its decisions. The AI object is handed over as a borrowed, writable view that dies when the handler returns.

### onBattleTick

One battle simulation tick. Hot: runs many times a second for the length of a battle.

### onCalculateLTGD

The long-term goal director has finished reading its per-turn parameters. Handed over as a borrowed, writable view that dies when the handler returns.

### onCalculateUnitValue

The engine is scoring how strong a unit type is for the campaign AI: recruitment choices, army strength, balance of power, the pre-battle odds text. Return a replacement value or nil. Not used by autoresolve.

### onCampaignMapLoaded

The campaign map is open and its models and textures are loaded. Fires EVERY time the strat map opens, including the return from a battle - anything stamped onto a model has to be restamped here.

### onCampaignTick

One campaign-map simulation tick. Hot: this runs many times a second while the campaign map is up, and does not run during a battle.

### onChangeTurnNum

A new campaign turn has begun; the argument is the new turn number.

### onCharacterClicked

The player clicked a campaign-map tile that has a character on it. Fires before clickAtTile, and fires whether or not the character is the one that ends up selected.

### onCharacterDied

A campaign-map character is being destroyed, for any reason. The reference is still live inside the handler and dead immediately after.

### onCharacterSwitchFaction

A character is about to change faction: bribery, defection, marriage, or a faction dying. The character still belongs to the old faction inside the handler.

### onClickAtTile

The player clicked the campaign map; the arguments are the tile the click resolved to.

### onCreateSaveFile

A campaign save is being written. Return an array of paths to files the handler has already written; their contents are embedded in the save and handed back to loadSaveFile.

### onEduParsed

Every unit record has been read from export_descr_unit.txt and nothing derived from them has run yet. Register new unit types here: the buildings DB is parsed after this and resolves unit names against what this hook left behind.

### onEndSiege

A siege has ended, with any outcome. The arguments are the besieged place's map coordinates.

### onExitToMenu

A campaign is being left for the main menu.

### onFactionDied

A faction has been eliminated. Fires before its armies and settlements are handed on.

### onFactionSymbolSelect

The player clicked a faction's symbol on the faction-selection screen.

### onFamilyTreePanelOpenFunc

Pre-3.0.0 spelling. Still called, with the pre-3.0.0 positional arguments.

### onFortificationLevelS

The engine is deciding what fortification a besieged settlement has, which is what decides the siege equipment the attacker can build. Return (level, isCastle) to override, nil to leave it. Only the level is consumed; the second value is accepted but has no effect.

### onfortificationlevelS

Pre-restructure spelling of onFortificationLevelS. Still called, with the same arguments.

### onGameInit

The game has reached the main menu; every database has been read.

### onLoadingFonts

The ImGui backend has just (re)built its device objects and font atlas; add custom fonts here.

### onLoadSaveFile

A campaign save carrying embedded script files is being loaded. The argument is an array of paths to those files, extracted to a scratch directory; they are deleted after the handler returns, so read them now.

### onNewGameLoaded

A brand new campaign's world data has been built. Loading a save does not come through here - the GameReloaded trigger event is that path's signal.

### onNewGameStart

The Start Campaign button was pressed. Nothing is loaded yet - no world, no map, no factions.

### onPluginLoad

The scripting runtime has finished loading the entry script. Registries are in scope; there is no game yet.

### onReadGameDbsAtStart

Legacy alias for unitDbParsed; fires immediately before it, at the same site. Both names are kept for scripts written against older versions.

### onReligionUnrestBonus

A settlement's religious_unrest_bonus token is about to be applied to its belief unrest. Return a distribution mode (0 highest_first, 1 equal_split, 2 proportional, 3 relative, 4 weighted, 5 lowest_first) or nil to keep the descr_settlement_mechanics.xml mode. Called per settlement recalculation, so keep it cheap.

### onReligionUnrestDistribution

A settlement's religious_unrest_bonus token has been distributed. Return an array of per-row adjustments in order pips (index = belief row, positive reduces unrest, negative adds it) or nil to leave the result untouched. Rows are clipped at 0; a short array pads with 0.

### onRemoveFromBuildingQueue

Something was taken off a settlement's construction queue (cancelled by the player or the AI); the argument is the settlement. Fires after the queue changed.

### onRemoveFromUnitQueue

A unit is being taken off a settlement's recruitment queue, for any reason. The item is a borrowed view and is gone by the time the handler returns.

### onSelectWorldpkgdesc

The engine has picked a battle-map settlement package. Return a different package name to override it, or nil to leave it. A name outside the chosen package's group is ignored.

### onSetProductionControllers

A faction's production priorities are computed and about to be pushed to its per-region production controllers. Borrowed, writable view; dies when the handler returns.

### onSpawnArmy

An army has been created by the spawn_army campaign-script command.

### onStartSiege

A siege has begun. The arguments are the besieged place's map coordinates.

### onUnloadCampaign

The world has just been torn down: exiting to the menu, starting a new campaign, or loading a save. Every reference a script is holding is dead after this.

## Trigger events

Engine trigger event. Define a global function of this name; it is called with one event object, and a field this event does not carry reads nil. A handler whose first parameter is not named `eventData` is called the pre-3.0.0 way instead, with EOP's positional arguments.

| Event | Game |
| --- | --- |
| `onAbandonShowMe` | REX and M2EX |
| `onAcceptBribe` | REX and M2EX |
| `onAcquiredAncillary` | REX and M2EX |
| `onAcquisitionMission` | M2EX |
| `onAddedToBuildingQueue` | M2EX |
| `onAddedToTrainingQueue` | M2EX |
| `onAdviceSupressed` | REX and M2EX |
| `onAdvisorAudioStopped` | REX |
| `onAdvisorOpened` | REX |
| `onAgentCreated` | REX and M2EX |
| `onAgentHubOpened` | REX |
| `onAgentListPopulated` | REX |
| `onAgentSelected` | REX |
| `onAmbushMode` | REX |
| `onArmyTakesCrusadeTarget` | M2EX |
| `onAssassinationMission` | REX and M2EX |
| `onAssassinCaughtAttackingPope` | M2EX |
| `onAssassinSelected` | REX |
| `onBattleAiCommenced` | REX and M2EX |
| `onBattleArmyHalfDestroyed` | M2EX |
| `onBattleArmyRouted` | REX and M2EX |
| `onBattleArmyTired` | M2EX |
| `onBattleBattleGatesDestroyedByEngine` | REX |
| `onBattleConflictPhaseCommenced` | REX and M2EX |
| `onBattleDelayPhaseCommenced` | REX and M2EX |
| `onBattleDeploymentPhaseCommenced` | REX and M2EX |
| `onBattleDominatingPlaza` | M2EX |
| `onBattleEnemyAttacksSettlementBuilding` | REX and M2EX |
| `onBattleEnemySiegeEngineDestroyed` | REX |
| `onBattleEnemyUnitAttacksPlayerUnit` | REX and M2EX |
| `onBattleEnemyUnitGoesBerserk` | REX and M2EX |
| `onBattleEnemyUnitRouts` | REX |
| `onBattleFinished` | REX and M2EX |
| `onBattleGatesAttackedByEnemyEngine` | REX and M2EX |
| `onBattleGatesAttackedByEngine` | REX and M2EX |
| `onBattleGatesAttackedByPlayerEngine` | REX and M2EX |
| `onBattleGatesDestroyedByEngine` | M2EX |
| `onBattleGeneralKilled` | REX and M2EX |
| `onBattleGeneralRouted` | REX and M2EX |
| `onBattleMapGesture` | REX |
| `onBattleMinimapAction` | REX |
| `onBattleNewsTabOpened` | REX |
| `onBattlePlayerArmyHalfDestroyed` | M2EX |
| `onBattlePlayerAttacksSettlementBuilding` | REX and M2EX |
| `onBattlePlayerSiegeEngineDestroyed` | REX and M2EX |
| `onBattlePlayerUnderAttackIdle` | M2EX |
| `onBattlePlayerUnitAttacksEnemyUnit` | REX and M2EX |
| `onBattlePlayerUnitGoesBerserk` | REX and M2EX |
| `onBattlePlayerUnitRouts` | REX and M2EX |
| `onBattlePlayerUnitSelected` | REX |
| `onBattleReinforcementsArrive` | REX and M2EX |
| `onBattleReinforcementsHack` | REX |
| `onBattleSiegeEngineDestroyed` | REX and M2EX |
| `onBattleSiegeEngineDocksWall` | REX and M2EX |
| `onBattleSpySuccess` | M2EX |
| `onBattleStopsWinningPlaza` | M2EX |
| `onBattleTideofBattle` | M2EX |
| `onBattleToggleMenu` | REX |
| `onBattleUnitGoesBerserk` | REX and M2EX |
| `onBattleUnitRouts` | REX and M2EX |
| `onBattleWallsBreachedByEngine` | REX and M2EX |
| `onBattleWallsCaptured` | REX and M2EX |
| `onBattleWinningCombat` | M2EX |
| `onBattleWinningPlaza` | M2EX |
| `onBattnemyArmyHalfDestroyed` | M2EX |
| `onBattnemySiegeEngineDestroyed` | M2EX |
| `onBattnemyUnitRouts` | M2EX |
| `onBattngineUnmanned` | M2EX |
| `onBecomeAedile` | REX |
| `onBecomeCensor` | REX |
| `onBecomeConsul` | REX |
| `onBecomePontifexMaximus` | REX |
| `onBecomePraetor` | REX |
| `onBecomeQuaestor` | REX |
| `onBecomeSenateOfficer` | REX |
| `onBecomesFactionHeir` | REX and M2EX |
| `onBecomesFactionLeader` | REX and M2EX |
| `onBirth` | REX and M2EX |
| `onBriberyMission` | REX and M2EX |
| `onBrotherAdopted` | REX and M2EX |
| `onBuildingCompleted` | REX and M2EX |
| `onBuildingDestroyed` | REX and M2EX |
| `onButtonPressed` | REX and M2EX |
| `onCampaignDoingBadly` | REX |
| `onCampaignHudShown` | REX |
| `onCampaignMapGesture` | REX |
| `onCapturedCharacterRansomed` | M2EX |
| `onCapturedCharacterReleased` | M2EX |
| `onCapturedLegionaryEagle` | REX |
| `onCardinalPromoted` | M2EX |
| `onCardinalRemoved` | M2EX |
| `onCeasedAedile` | REX |
| `onCeasedCensor` | REX |
| `onCeasedConsul` | REX |
| `onCeasedFactionHeir` | REX and M2EX |
| `onCeasedFactionLeader` | REX and M2EX |
| `onCeasedPontifexMaximus` | REX |
| `onCeasedPraetor` | REX |
| `onCeasedQuaestor` | REX |
| `onCeasedSenateOfficer` | REX |
| `onCharacterAttacksCrusadingGeneral` | M2EX |
| `onCharacterBecomesAFather` | REX and M2EX |
| `onCharacterComesOfAge` | REX and M2EX |
| `onCharacterDamagedByDisaster` | REX and M2EX |
| `onCharacterInfoScreen` | REX |
| `onCharacterMarries` | REX and M2EX |
| `onCharacterMarriesPrincess` | M2EX |
| `onCharacterNearHeretic` | M2EX |
| `onCharacterNearWitch` | M2EX |
| `onCharacterPanelOpen` | REX and M2EX |
| `onCharacterSelected` | REX and M2EX |
| `onCharacterTurnEnd` | REX and M2EX |
| `onCharacterTurnEndInSettlement` | REX and M2EX |
| `onCharacterTurnStart` | REX and M2EX |
| `onCityRebels` | REX and M2EX |
| `onCityRiots` | REX and M2EX |
| `onCitySacked` | REX and M2EX |
| `onCollegeOfCardinalsPanelOpen` | M2EX |
| `onConstructionItemClicked` | REX |
| `onConstructionPanelOpen` | REX and M2EX |
| `onConstructionPopulated` | REX |
| `onContextPopupInteraction` | REX |
| `onCrusadeCalled` | M2EX |
| `onCrusadeEnds` | M2EX |
| `onDeclineAutomatedSettlementManagement` | REX and M2EX |
| `onDemeanour` | M2EX |
| `onDenouncementMission` | M2EX |
| `onDiplomacyConstructingCounterOffer` | REX |
| `onDiplomacyConstructingOffer` | REX |
| `onDiplomacyMission` | REX and M2EX |
| `onDiplomacyOpponentPresentsCounterOffer` | REX |
| `onDiplomacyOpponentPresentsOffer` | REX |
| `onDiplomacyPanelOpen` | REX and M2EX |
| `onDiplomacyScrollPopulated` | REX |
| `onDiplomaticStandingPanelOpen` | REX and M2EX |
| `onDiplomaticStandingShown` | REX |
| `onDiplomatSelected` | REX and M2EX |
| `onDisaster` | REX and M2EX |
| `onDishonestTransgression` | M2EX |
| `onElectionResults` | REX |
| `onEmbargoIsAvailable` | REX |
| `onEnemyCharacterSelected` | M2EX |
| `onEnemySettlementSelected` | REX |
| `onEnslavePopulation` | REX |
| `onEnteredBattle` | REX |
| `onEnteredCityView` | REX |
| `onEnterTacticalMode` | REX |
| `onEscPressed` | REX and M2EX |
| `onEventCounter` | REX and M2EX |
| `onExecutesAnAssassinOnAMission` | REX and M2EX |
| `onExecutesASpyOnAMission` | REX and M2EX |
| `onExterminatePopulation` | REX and M2EX |
| `onFactionAllianceDeclared` | M2EX |
| `onFactionBreakAlliance` | M2EX |
| `onFactionDestroyed` | REX and M2EX |
| `onFactionDetails` | REX |
| `onFactionExcommunicated` | M2EX |
| `onFactionFactions` | REX |
| `onFactionFamilyTree` | REX |
| `onFactionFinancesShown` | REX |
| `onFactionLeaderPrisonersRansomedCaptive` | M2EX |
| `onFactionLeaderPrisonersRansomedCaptor` | M2EX |
| `onFactionLists` | REX |
| `onFactionNewCapital` | M2EX |
| `onFactionRankings` | REX |
| `onFactionSenate` | REX |
| `onFactionSenateFloor` | REX |
| `onFactionSenateMissions` | REX |
| `onFactionSenateOfficials` | REX |
| `onFactionSenatePolicy` | REX |
| `onFactionSummary` | REX |
| `onFactionSummaryPanelOpen` | REX and M2EX |
| `onFactionTradeAgreementMade` | M2EX |
| `onFactionTurnEnd` | REX and M2EX |
| `onFactionTurnStart` | REX and M2EX |
| `onFactionWarDeclared` | REX and M2EX |
| `onFailedToEndTurn` | REX |
| `onFamilyTreePanelOpen` | REX and M2EX |
| `onFamilyTreeShown` | REX |
| `onFatherDiesNatural` | M2EX |
| `onFeralNewsVisible` | REX |
| `onFinancesPanelOpen` | REX and M2EX |
| `onFirstStratUpdates` | REX |
| `onFleetSelected` | REX |
| `onForgiveness` | M2EX |
| `onFormationTypesShown` | REX |
| `onFriendlyCharacterSelected` | REX |
| `onFriendlySettlementSelected` | REX |
| `onGameReloaded` | REX and M2EX |
| `onGeneralAbandonCrusade` | M2EX |
| `onGeneralArrivesCrusadeTargetRegion` | M2EX |
| `onGeneralAssaultsGeneral` | M2EX |
| `onGeneralAssaultsResidence` | REX and M2EX |
| `onGeneralCaptureResidence` | REX and M2EX |
| `onGeneralCaptureSettlement` | REX and M2EX |
| `onGeneralCaptureWonder` | REX |
| `onGeneralDevastatesTile` | REX and M2EX |
| `onGeneralJoinCrusade` | M2EX |
| `onGeneralPrisonersRansomedCaptive` | M2EX |
| `onGeneralPrisonersRansomedCaptor` | M2EX |
| `onGeneralTakesCrusadeTarget` | M2EX |
| `onGiveMoney` | M2EX |
| `onGiveSettlement` | M2EX |
| `onGovernorAgentCreated` | REX and M2EX |
| `onGovernorBuildingCompleted` | REX and M2EX |
| `onGovernorBuildingDestroyed` | REX and M2EX |
| `onGovernorCityRebels` | REX and M2EX |
| `onGovernorCityRiots` | REX and M2EX |
| `onGovernorPlugInCompleted` | REX and M2EX |
| `onGovernorThrowGames` | REX and M2EX |
| `onGovernorThrowRaces` | REX and M2EX |
| `onGovernorUnitTrained` | REX and M2EX |
| `onGuildDeclined` | M2EX |
| `onGuildDestroyed` | M2EX |
| `onGuildUpgraded` | M2EX |
| `onHideBattleUI` | REX |
| `onHighTaxesCauseDisorder` | REX |
| `onHireMercenaries` | REX and M2EX |
| `onHireMercenariesPanelOpen` | REX and M2EX |
| `onHordeFormed` | REX and M2EX |
| `onIdle` | REX and M2EX |
| `onIncomingMessage` | REX and M2EX |
| `onInquisitorAppointed` | M2EX |
| `onInsurrection` | REX and M2EX |
| `onInterFactionMarriage` | M2EX |
| `onItemDeselected` | REX |
| `onLeaderDestroyedFaction` | REX and M2EX |
| `onLeaderMissionFailed` | M2EX |
| `onLeaderMissionSuccess` | M2EX |
| `onLeaderOrderedAssassination` | REX and M2EX |
| `onLeaderOrderedBribery` | REX and M2EX |
| `onLeaderOrderedDiplomacy` | REX and M2EX |
| `onLeaderOrderedSabotage` | REX and M2EX |
| `onLeaderOrderedSpyingMission` | REX and M2EX |
| `onLeaderSenateMissionFailed` | REX |
| `onLeaderSenateMissionSuccess` | REX |
| `onLeaveOffice` | REX |
| `onLesserGeneralOfferedForAdoption` | REX and M2EX |
| `onLostLegionaryEagle` | REX |
| `onMapOverlayOpened` | REX |
| `onMarriageAllianceOffered` | M2EX |
| `onMarriageAlliancePossible` | M2EX |
| `onMarriageMission` | M2EX |
| `onMerchantSelected` | REX |
| `onMergeArmiesOpened` | REX |
| `onMessageClosed` | M2EX |
| `onMessageOpen` | REX and M2EX |
| `onMissionFinished` | M2EX |
| `onMissionSelected` | REX |
| `onMoveRetinueAncillaryDeselected` | REX |
| `onMoveRetinueAncillarySelected` | REX |
| `onMoveRetinueOpened` | REX |
| `onMoveRetinuePopulated` | REX |
| `onMoveRetinuePressed` | REX |
| `onMovieStopped` | REX |
| `onMultiTurnMove` | REX and M2EX |
| `onNavalAutoResolvePanelOpen` | REX and M2EX |
| `onNavalCombatStarted` | REX |
| `onNavalPreBattleScrollAdviceRequested` | REX and M2EX |
| `onNewAdmiralCreated` | REX and M2EX |
| `onNewsTabClosed` | REX |
| `onNewsTabOpened` | REX |
| `onNewTurnStart` | REX and M2EX |
| `onObjSeen` | M2EX |
| `onOccupySettlement` | M2EX |
| `onOfferedForAdoption` | REX and M2EX |
| `onOfferedForMarriage` | REX and M2EX |
| `onOwnFactionDetailsOpened` | REX |
| `onPlugInCompleted` | REX and M2EX |
| `onPopeAcceptsCrusadeTarget` | M2EX |
| `onPopeElected` | M2EX |
| `onPopeRejectsCrusadeTarget` | M2EX |
| `onPopularSupportForOverthrow` | REX |
| `onPostBattle` | REX and M2EX |
| `onPostBattleScreen` | REX |
| `onPreBattle` | REX and M2EX |
| `onPreBattlePanelOpen` | REX and M2EX |
| `onPreBattleScreen` | REX |
| `onPreBattleScrollAdviceRequested` | REX and M2EX |
| `onPreBattleWithdrawal` | REX and M2EX |
| `onPreFactionTurnStart` | M2EX |
| `onPriestBecomesHeretic` | M2EX |
| `onQuaestorInvestigation` | REX |
| `onQuaestorInvestigationMajor` | REX |
| `onQuaestorInvestigationMinor` | REX |
| `onQuickListsOpened` | REX |
| `onRebelCharacterSelected` | REX |
| `onRecapturedLegionaryEagle` | REX |
| `onRecruitmentItemClicked` | REX |
| `onRecruitmentPanelOpen` | REX and M2EX |
| `onRecruitmentPopulated` | REX |
| `onRefuseBribe` | REX and M2EX |
| `onRequestBuildingAdvice` | REX and M2EX |
| `onRequestMercenariesAdvice` | REX and M2EX |
| `onRequestTrainingAdvice` | REX and M2EX |
| `onRoutesBlockaded` | REX |
| `onSabotageMission` | REX and M2EX |
| `onSackSettlement` | M2EX |
| `onScriptedAdvice` | REX and M2EX |
| `onScriptPromptCallback` | REX |
| `onScrollAdviceRequested` | REX and M2EX |
| `onScrollClosed` | REX and M2EX |
| `onScrollDidOpen` | REX |
| `onScrollOpened` | REX and M2EX |
| `onSelectionAssistPossible` | REX |
| `onSenateExposure` | REX |
| `onSenateMissionsPanelOpen` | REX |
| `onSenateOfficesPanelOpen` | REX |
| `onSenateOutlawsFaction` | REX |
| `onSenateReadyToOutlawFaction` | REX |
| `onSendAgentPanel` | REX |
| `onSettlementButtonPressed` | REX |
| `onSettlementCharacter` | REX |
| `onSettlementConverted` | M2EX |
| `onSettlementDetailsShown` | REX |
| `onSettlementOverview` | REX |
| `onSettlementPanelOpen` | REX and M2EX |
| `onSettlementScrollAdviceRequested` | REX and M2EX |
| `onSettlementSelected` | REX and M2EX |
| `onSettlementTrade` | REX |
| `onSettlementTurnEnd` | REX and M2EX |
| `onSettlementTurnStart` | REX and M2EX |
| `onSettlementUpgraded` | M2EX |
| `onShortcutTriggered` | REX and M2EX |
| `onSiegeDetailsShown` | REX |
| `onSiegeEquipmentCompleted` | M2EX |
| `onSpyMission` | REX and M2EX |
| `onSpySelected` | REX |
| `onSufferAcquisitionAttempt` | M2EX |
| `onSufferAssassinationAttempt` | REX and M2EX |
| `onSufferDenouncementAttempt` | M2EX |
| `onSufferMarriageAttempt` | M2EX |
| `onTacticalMapShown` | REX |
| `onTakeOffice` | REX |
| `onTileSeen` | M2EX |
| `onTradePanelOpen` | REX and M2EX |
| `onTransgression` | M2EX |
| `onUIElementVisible` | M2EX |
| `onUngarrisonedFort` | REX and M2EX |
| `onUngarrisonedSettlement` | REX and M2EX |
| `onUnitDisbanded` | M2EX |
| `onUnitHasRouted` | REX |
| `onUnitInfoOpened` | REX |
| `onUnitsDesertCrusade` | M2EX |
| `onUnitsGrouped` | REX |
| `onUnitTrained` | REX and M2EX |
| `onUpdateAttitude` | M2EX |
| `onVotedForPope` | M2EX |
| `onWorldScriptTerminate` | REX |
