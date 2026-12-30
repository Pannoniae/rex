---
title: Script reference
description: Every function, type and event scripts can use in REX and M2EX.
slug: modders/scripting/reference
sidebar:
  order: 0
titleCaseHeadings: false
---

**REX and M2EX.** This is everything a script can use, in one list for both games. These pages are made from the games themselves, so don't edit them by hand.

Entries without a note work in both games. Anything else says **REX only** or **M2EX only**.

There are two script languages. Squirrel is the games' own. Lua uses the same names as EOP, so existing EOP scripts keep working.

An object such as a character or army reads as `null` (Squirrel) or `nil` (Lua) once it's gone. Check `.valid` before you use one you kept.

## Squirrel

| Page | Kind | Games | What it is |
| --- | --- | --- | --- |
| [Ancillary](./squirrel/ancillary/) | type | both | One export_descr_ancillaries.txt record. |
| [animations](./squirrel/animations/) | namespace | M2EX | Script-registered battle animations: a packed motion (or a .cas clip), retimed, with combat parameters and optional select/hit hooks. |
| [Army](./squirrel/army/) | type | both | An army, navy or garrison stack. |
| [battle-namespace](./squirrel/battle-namespace/) | namespace | both | The battle. |
| [Battle-type](./squirrel/battle-type/) | type | both | The running battle. |
| [battle.selection](./squirrel/battle-selection/) | namespace | both | The units currently selected, and the orders the hud buttons give them. |
| [BattleAi](./squirrel/battleai/) | type | both | One side's grand tactical AI. |
| [BattleArmy](./squirrel/battlearmy/) | type | both | An army's battle statistics record. |
| [BattlefieldEngines](./squirrel/battlefieldengines/) | type | both | Every siege engine on the battlefield, crewed or abandoned. |
| [BattleObjective](./squirrel/battleobjective/) | type | both | One AI battle objective - a task with units allocated to it. |
| [BattleResidence](./squirrel/battleresidence/) | type | both | The settlement, fort or camp the battle is being fought over, and the list of its battle buildings. |
| [BattleSide](./squirrel/battleside/) | type | both | One side of the battle - what the engine calls an alliance. |
| [BattleSideArmy](./squirrel/battlesidearmy/) | type | both | One army's slot on its side. |
| [BattleSite](./squirrel/battlesite/) | type | both | A famous battle marker. |
| [BattleTile](./squirrel/battletile/) | type | both | One 2-metre battlefield tile. |
| [BattleUnit](./squirrel/battleunit/) | type | both | A unit's battle statistics record - the SAME unit as Unit, seen from the battle's side, so it dies with the unit. |
| [Building](./squirrel/building/) | type | both | One constructed building inside a settlement. |
| [BuildingBattle](./squirrel/buildingbattle/) | type | both | A building inside a settlement battle - a wall segment, a tower, a gate, a plaza building. |
| [BuildingCapability](./squirrel/buildingcapability/) | type | both | One capability line of a building level. |
| [BuildingConstruction](./squirrel/buildingconstruction/) | type | both | One entry in a settlement's construction queue, borrowed for the duration of the event that produced it (payload.priorBuild, payload.advisedBuild). |
| [BuildingInfoScroll](./squirrel/buildinginfoscroll/) | type | both | The building info scroll, while it is open. |
| [BuildingLevel](./squirrel/buildinglevel/) | type | both | One tier of a building chain. |
| [BuildingRecruitPool](./squirrel/buildingrecruitpool/) | type | both | A recruitment line of a building level. |
| [buildings](./squirrel/buildings/) | namespace | both | The buildings database. |
| [BuildingType](./squirrel/buildingtype/) | type | both | One building chain from the buildings database - market, hinterland_roads. |
| [Campaign](./squirrel/campaign/) | type | both | The campaign - the singleton the whole strategy game hangs off. |
| [campaignDb](./squirrel/campaigndb/) | namespace | both | descr_campaign_db, the campaign rules database. |
| [campaignDb.display](./squirrel/campaigndb-display/) | namespace | both | Display rules from descr_campaign_db. |
| [campaignDb.extra](./squirrel/campaigndb-extra/) | namespace | both | 41 further settings from the same file. |
| [campaignDb.settlement](./squirrel/campaigndb-settlement/) | namespace | both | Settlement rules from descr_campaign_db. |
| [campaignVoice](./squirrel/campaignvoice/) | namespace | M2EX | Compatibility entry point into the shared unitAudio clip registry. |
| [Cardinal](./squirrel/cardinal/) | type | both | One cardinal in the college, or one vote in the last election. |
| [Character](./squirrel/character/) | type | both | A character standing on the campaign map. |
| [CharacterRecord](./squirrel/characterrecord/) | type | both | The persistent half of a character: names, attributes, traits, ancillaries, family, life and death. |
| [CollegeOfCardinals](./squirrel/collegeofcardinals/) | type | both | The College of Cardinals. |
| [Crusade](./squirrel/crusade/) | type | both | The campaign's crusade slot. |
| [DeploymentArea](./squirrel/deploymentarea/) | type | both | A polygon a side's units may be placed in. |
| [difficulty](./squirrel/difficulty/) | namespace | both | What the campaign difficulty currently does. |
| [EngineRecord](./squirrel/enginerecord/) | type | both | One row of descr_engines: a ram, a ladder, a siege tower, a catapult. |
| [Enum](./squirrel/enum/) | namespace | both | Every named constant the engine exposes, one table per enum. |
| [Enum.AttackFlag](./squirrel/enum-attackflag/) | namespace | both | One boolean property of a weapon slot, for unitType.attackFlag and setAttackFlag. |
| [Enum.AttackSlot](./squirrel/enum-attackslot/) | namespace | both | Which weapon block a unit type's attack stats are read from. |
| [Enum.BattleAiObjective](./squirrel/enum-battleaiobjective/) | namespace | both | One concrete objective under the battle AI's plan. |
| [Enum.BattleAiPlan](./squirrel/enum-battleaiplan/) | namespace | both | The top-level plan the battle AI's group tactical analyser has settled on. |
| [Enum.BattleBuildingType](./squirrel/enum-battlebuildingtype/) | namespace | both | The kind of battlefield building an object is. |
| [Enum.BattleState](./squirrel/enum-battlestate/) | namespace | both | Which phase of a battle is running. |
| [Enum.BattleStatus](./squirrel/enum-battlestatus/) | namespace | both | What a unit is doing right now, as BIT values for the unit.battleStatus mask - more than one is true at a time. |
| [Enum.BattleSuccess](./squirrel/enum-battlesuccess/) | namespace | both | How decisive a battle result was. |
| [Enum.BattleType](./squirrel/enum-battletype/) | namespace | both | The kind of engagement a battle is. |
| [Enum.BuildingCapability](./squirrel/enum-buildingcapability/) | namespace | both, with differences | The effects a building can grant, as spelled in export_descr_buildings. |
| [Enum.CharacterAttribute](./squirrel/enum-characterattribute/) | namespace | both | Every attribute a character record carries, main and hidden. |
| [Enum.CharacterType](./squirrel/enum-charactertype/) | namespace | both, with differences | What kind of character an agent or general is. |
| [Enum.CombatStatus](./squirrel/enum-combatstatus/) | namespace | both | How a unit is faring in the melee it is currently in. |
| [Enum.ConstructionType](./squirrel/enum-constructiontype/) | namespace | both | What an entry in a settlement's construction queue is doing. |
| [Enum.DeathType](./squirrel/enum-deathtype/) | namespace | both | How a character left the game. |
| [Enum.DefendPolicy](./squirrel/enum-defendpolicy/) | namespace | both | How the campaign AI intends to defend against one particular enemy faction. |
| [Enum.DefendSlot](./squirrel/enum-defendslot/) | namespace | both | Which defence block a unit type's armour, defence and shield are read from. |
| [Enum.DiplomaticRelation](./squirrel/enum-diplomaticrelation/) | namespace | both | Diplomatic relation kinds, as campaign:checkDipStance and campaign:setDipStance take them. |
| [Enum.DiplomaticStance](./squirrel/enum-diplomaticstance/) | namespace | both | The 0-600 attitude ladder the AI keeps toward another faction, and the word the strat tooltips put in brackets after a settlement or army name. |
| [Enum.DisasterType](./squirrel/enum-disastertype/) | namespace | both | The values behind eventTrigger.disasterType. |
| [Enum.FieldConstruction](./squirrel/enum-fieldconstruction/) | namespace | both | Why a stack may or may not raise a fort or a watchtower where it stands, for army.fieldConstructionTest - the reason the native prints in the dead button's tool |
| [Enum.FormationType](./squirrel/enum-formationtype/) | namespace | both | The formation a unit is in. |
| [Enum.HdFeature](./squirrel/enum-hdfeature/) | namespace | both | The script-drawn UI features, for game.options.hdFeature / setHdFeature / failHdFeature. |
| [Enum.InvadePolicy](./squirrel/enum-invadepolicy/) | namespace | both | How the campaign AI intends to go after one particular enemy faction. |
| [Enum.ManagePolicy](./squirrel/enum-managepolicy/) | namespace | both | The management policy the campaign AI applies to a settlement it controls. |
| [Enum.MessageKind](./squirrel/enum-messagekind/) | namespace | both, with differences | Which icon an event message falls with, for ui.events - the same grouping the native uses to pick the sprite. |
| [Enum.MessageRow](./squirrel/enum-messagerow/) | namespace | both | Which family a row of an event message's body belongs to, for ui.events.body - the handful of shapes the ~29 data keywords collapse into, so a script writes one |
| [Enum.MissionSuccessLevel](./squirrel/enum-missionsuccesslevel/) | namespace | both | The values behind eventTrigger.missionSuccessLevel. |
| [Enum.MountClass](./squirrel/enum-mountclass/) | namespace | both | The broad class of a unit's mount. |
| [Enum.PathSearchType](./squirrel/enum-pathsearchtype/) | namespace | both | Which strategy-map pathfinding search to run - what the search is allowed to walk through and what it is looking for. |
| [Enum.PhysicalGroundType](./squirrel/enum-physicalgroundtype/) | namespace | both | The battle-map ground material under a point; drives footing, movement cost and footstep sounds. |
| [Enum.PortLevel](./squirrel/enum-portlevel/) | namespace | both | Port tier, as port.level reports it. |
| [Enum.PrebattleWithdraw](./squirrel/enum-prebattlewithdraw/) | namespace | both | Whether a stack may pull out of a campaign battle before it starts, for army.prebattleWithdraw. |
| [Enum.PrecipitationLevel](./squirrel/enum-precipitationlevel/) | namespace | both | How hard it is coming down. |
| [Enum.PrecipitationType](./squirrel/enum-precipitationtype/) | namespace | both | What is falling out of the sky. |
| [Enum.ProductionBias](./squirrel/enum-productionbias/) | namespace | both | A hint the campaign AI's global production controller pushes onto a settlement, biasing what it builds and recruits. |
| [Enum.ProjectileType](./squirrel/enum-projectiletype/) | namespace | both, with differences | The kind of shot a siege engine is loaded with, from unit.firingProjectileType - what a card needs to colour its ammo bar. |
| [Enum.RansomType](./squirrel/enum-ransomtype/) | namespace | both | The values behind eventTrigger.ransomType. |
| [Enum.ResourceType](./squirrel/enum-resourcetype/) | namespace | both | Trade resources, in vanilla Medieval II's descr_sm_resources order. |
| [Enum.SelectMode](./squirrel/enum-selectmode/) | namespace | both | How unit:select folds a unit into the current selection. |
| [Enum.SettlementLevel](./squirrel/enum-settlementlevel/) | namespace | both | Settlement size. |
| [Enum.SiegeEngineClass](./squirrel/enum-siegeengineclass/) | namespace | both | The class of a siege engine or siege machine. |
| [Enum.SpecialAbility](./squirrel/enum-specialability/) | namespace | both, with differences | The special ability a unit has, from unit.specialAbility - what a hud needs to pick the ability button's art. |
| [Enum.SpyInfo](./squirrel/enum-spyinfo/) | namespace | both | Spying-visibility categories, shared by every class's infoVisibleTo(faction, category) - Settlement, Character, Fort, Building, Army and Unit. |
| [Enum.StackSortKey](./squirrel/enum-stacksortkey/) | namespace | both | Sort keys for army:sortStack. |
| [Enum.StrategyGroundType](./squirrel/enum-strategygroundtype/) | namespace | both | The campaign-map terrain type of a tile; drives movement cost, farming and what can be built. |
| [Enum.StringTable](./squirrel/enum-stringtable/) | namespace | both | Localisation tables, for scripting.textTable / scripting.setTextTable. |
| [Enum.SupportOrder](./squirrel/enum-supportorder/) | namespace | both | The stance an allied AI support army holds, for armyStruct.supportOrder. |
| [Enum.TileVisibility](./squirrel/enum-tilevisibility/) | namespace | both | What a faction can currently see of one strategy-map tile. |
| [Enum.UiContext](./squirrel/enum-uicontext/) | namespace | both | Which UI surface is live, as BIT values for UI.context(). |
| [Enum.UnitActionStatus](./squirrel/enum-unitactionstatus/) | namespace | both | What a unit is visibly doing right now. |
| [Enum.UnitBattleProperty](./squirrel/enum-unitbattleproperty/) | namespace | both | Toggleable per-unit battle behaviour. |
| [Enum.UnitCategory](./squirrel/enum-unitcategory/) | namespace | both, with differences | A unit's broad category, as spelled in export_descr_unit. |
| [Enum.UnitCategoryClass](./squirrel/enum-unitcategoryclass/) | namespace | both, with differences | Category and class collapsed into one classification, which is how the AI reasons about a stack's composition. |
| [Enum.UnitClass](./squirrel/enum-unitclass/) | namespace | both | A unit's tactical class, orthogonal to its category. |
| [Enum.UnitCommand](./squirrel/enum-unitcommand/) | namespace | both | The orders a battle hud button gives, for unit.orderAllowed - which is what decides whether the button draws greyed out. |
| [Enum.UnitDiscipline](./squirrel/enum-unitdiscipline/) | namespace | both | How a unit reacts to orders and to friends breaking around it. |
| [Enum.UnitMorale](./squirrel/enum-unitmorale/) | namespace | both | A unit's morale band, in descending order of steadiness. |
| [Enum.UnitOrder](./squirrel/enum-unitorder/) | namespace | both | The order a unit is currently executing. |
| [Enum.UnitTraining](./squirrel/enum-unittraining/) | namespace | both | How well drilled a unit is; affects how tidily it holds and changes formation. |
| [Enum.WeaponTechType](./squirrel/enum-weapontechtype/) | namespace | both | The technology family a weapon belongs to; picks which building upgrade applies to it. |
| [Enum.WeaponType](./squirrel/enum-weapontype/) | namespace | both | How a weapon is used. |
| [events](./squirrel/events/) | namespace | both, with differences | Event registration. |
| [Faction](./squirrel/faction/) | type | both, with differences | A faction. |
| [FactionAi](./squirrel/factionai/) | type | both | A faction's campaign AI controller. |
| [FactionAiStats](./squirrel/factionaistats/) | type | both | The campaign AI's absolute picture of one faction. |
| [FactionAttitude](./squirrel/factionattitude/) | type | both | One faction's AI stance towards one other faction: postures, priorities, diplomacy wants and the point totals behind them. |
| [FactionDiplomacy](./squirrel/factiondiplomacy/) | type | both | What one faction thinks of another. |
| [FactionLtgd](./squirrel/factionltgd/) | type | both | A faction's long-term goal director. |
| [FactionPairAiStats](./squirrel/factionpairaistats/) | type | both | The campaign AI's picture of one faction's position relative to another. |
| [FactionProductionAi](./squirrel/factionproductionai/) | type | both | A faction's global production controller: the build and recruit priorities every region is seeded from, plus the per-region controllers. |
| [FactionRecord](./squirrel/factionrecord/) | type | both | A faction's descr_sm_factions record. |
| [FamilyLeaf](./squirrel/familyleaf/) | type | both | One person as the family scroll draws them: their record, which generation they are in, and who sits next to and under them. |
| [FamilyTree](./squirrel/familytree/) | type | both | The family tree the family scroll draws for one house. |
| [fbx](./squirrel/fbx/) | namespace | both | Runtime .fbx models and the props placed with them. |
| [FbxModel](./squirrel/fbxmodel/) | type | both | An .fbx file loaded at runtime. |
| [FbxObject](./squirrel/fbxobject/) | type | both | One placed instance of an FbxModel. |
| [Fort](./squirrel/fort/) | type | both, with differences | A fort. |
| [game](./squirrel/game/) | namespace | both | The running game: where it is installed, what its databases say, what is on the map, and the campaign-script bridge. |
| [game.camera](./squirrel/game-camera/) | namespace | both | The campaign-map camera. |
| [game.displayDb](./squirrel/game-displaydb/) | namespace | both | The two descr_campaign_db display numbers a script has a real use for. |
| [game.models](./squirrel/game-models/) | namespace | both | Extra .cas models on the campaign map, unit sprites and banner symbols. |
| [game.options](./squirrel/game-options/) | namespace | both | The preferences a script has any business touching. |
| [Guild](./squirrel/guild/) | type | both | One guild: which building chain it needs and its three level thresholds. |
| [Jihad](./squirrel/jihad/) | type | both | The campaign's jihad slot. |
| [LandMass](./squirrel/landmass/) | type | both | A continent or island: the regions reachable from each other by land. |
| [MapImage](./squirrel/mapimage/) | type | both | A strategy-map overlay: one colour per map tile, painted by region or by tile, then composited over a background image. |
| [mapImages](./squirrel/mapimages/) | namespace | both | Script-created strategy-map overlays. |
| [MapResource](./squirrel/mapresource/) | type | both, with differences | A trade resource standing on the map. |
| [mapText-namespace](./squirrel/maptext-namespace/) | namespace | both | Text drawn on the strategy map, anchored to a tile and sized in map tiles so it scales with the camera. |
| [MapText-type](./squirrel/maptext-type/) | type | both | A line of text pinned to a strategy-map position. |
| [MapTextFont](./squirrel/maptextfont/) | type | both | A font request. |
| [MercenaryPool](./squirrel/mercenarypool/) | type | both | A mercenary pool from descr_mercenaries.txt. |
| [MercenaryPoolUnit](./squirrel/mercenarypoolunit/) | type | both | One hireable entry in a mercenary pool. |
| [Mount](./squirrel/mount/) | type | both | One record of descr_mount.txt - the physical description of a mount. |
| [mounts](./squirrel/mounts/) | namespace | both | The descr_mount database: one record per horse, camel, elephant, chariot or scorpion cart the data files declare. |
| [MoveDigest](./squirrel/movedigest/) | type | both | Everything worth reaching inside a character's movement range, in one snapshot: the settlements, forts, resources, characters and armies the flood can get to or |
| [MoveDigestArmy](./squirrel/movedigestarmy/) | type | both | A field army inside a character's movement range. |
| [MoveDigestCharacter](./squirrel/movedigestcharacter/) | type | both | A character inside another character's movement range. |
| [MoveDigestFort](./squirrel/movedigestfort/) | type | both | A fort inside a character's movement range. |
| [MoveDigestResource](./squirrel/movedigestresource/) | type | both | A map resource a character can reach and stand on. |
| [MoveDigestSettlement](./squirrel/movedigestsettlement/) | type | both | A settlement inside a character's movement range. |
| [MoveDigestTile](./squirrel/movedigesttile/) | type | both | One tile a character can actually walk to. |
| [MovementExtents](./squirrel/movementextents/) | type | both | The pathfinder's answer to where a character can go: a rectangle of tiles with, for each one, what it costs to get there and how many turns it takes. |
| [NeighbourRegion](./squirrel/neighbourregion/) | type | both | A land frontier between two regions. |
| [options](./squirrel/options/) | namespace | both | Preferences that are not campaign state, so they answer in a battle and in the frontend as well as on the campaign map. |
| [Plaza](./squirrel/plaza/) | type | both | A capture point - what the engine calls a battle location. |
| [Port](./squirrel/port/) | type | both | A port's land section. |
| [RebelFaction](./squirrel/rebelfaction/) | type | both | One descr_rebel_factions entry. |
| [RebelFactionStyle](./squirrel/rebelfactionstyle/) | type | both | A rebel faction's look - banner colour, banner symbol, general models. |
| [rebels](./squirrel/rebels/) | namespace | both | The rebel factions database - who revolts where, with what, and what it looks like. |
| [RebelUnit](./squirrel/rebelunit/) | type | both | One unit row of one bucket. |
| [RebelUnitCategory](./squirrel/rebelunitcategory/) | type | both | One unit-category bucket of a rebel faction. |
| [RecruitmentItem](./squirrel/recruitmentitem/) | type | both | One entry on a settlement's recruitment queue, handed to the removeFromUnitQueue hook while it is being removed. |
| [Region](./squirrel/region/) | type | both | A region of the campaign map. |
| [RegionProductionAi](./squirrel/regionproductionai/) | type | both | What the AI intends to build and recruit in ONE region. |
| [religionUnrest](./squirrel/religionunrest/) | namespace | both | Runtime overrides for the EDB religious_unrest_bonus distribution described by &lt;religion_unrest> in descr_settlement_mechanics.xml. |
| [Road](./squirrel/road/) | type | both | A road on the strategy map. |
| [scripting](./squirrel/scripting/) | namespace | both | Information about the engine and the scripting API itself. |
| [SeaConnectedRegion](./squirrel/seaconnectedregion/) | type | both | A sea frontier: a region reachable by ship, and the trade it carries. |
| [Settlement](./squirrel/settlement/) | type | both, with differences | A settlement - a city, a town or a castle. |
| [SettlementInfoScroll](./squirrel/settlementinfoscroll/) | type | both | The settlement info scroll, while it is open. |
| [SiegeEngine](./squirrel/siegeengine/) | type | both | One siege engine. |
| [sound-namespace](./squirrel/sound-namespace/) | namespace | both | Script-loaded sound effects, played on the game's own channel pool so they obey the volume sliders and stop with everything else. |
| [Sound-type](./squirrel/sound-type/) | type | both | A sound file a script loaded. |
| [stratMap](./squirrel/stratmap/) | namespace | both, with differences | The strategy map: its dimensions and the roots of everything on it. |
| [stratMap.secondarySettlements](./squirrel/stratmap-secondarysettlements/) | namespace | both | How much economy a SECONDARY settlement - one that is not the main settlement of its region - gives its owner. |
| [syslog](./squirrel/syslog/) | namespace | both | The engine log as a live stream - the same lines system.log.txt gets, tapped where they are written rather than read back off disk. |
| [TerrainFeatures](./squirrel/terrainfeatures/) | type | both | The AI's read of the battlefield: the hills worth defending, the ridge lines that bound them, and the playable area's dimensions. |
| [TerrainHill](./squirrel/terrainhill/) | type | both | A hill the AI considers worth defending. |
| [TerrainLine](./squirrel/terrainline/) | type | both | One segment of a ridge line. |
| [Tile](./squirrel/tile/) | type | both | One tile of the strategy map. |
| [Trait](./squirrel/trait/) | type | both | One trait held by one character - a node of that character's trait list. |
| [TraitLevel](./squirrel/traitlevel/) | type | both | One level of one trait definition: its threshold, its localised strings and its attribute effects. |
| [TraitType](./squirrel/traittype/) | type | both | One export_descr_character_traits.txt trait definition, shared by every character who has the trait. |
| [UI-namespace-0_1](./squirrel/ui-namespace-0_1/) | namespace | both | Overlay UI for the main menu, campaign map and battle. |
| [ui-namespace-lc](./squirrel/ui-namespace-lc/) | namespace | both | The game's own UI: find an element, ask what is selected. |
| [UI.Align](./squirrel/ui-align/) | namespace | both | Cross-axis alignment for UI.align(handle, mode). |
| [UI.Cap](./squirrel/ui-cap/) | namespace | both | Style CAPABILITY tokens (0/1) for setStyle / pushStyle / setWidgetStyle. |
| [UI.clipboard](./squirrel/ui-clipboard/) | namespace | both | The Windows clipboard, as UTF-8 text. |
| [UI.Colour](./squirrel/ui-colour/) | namespace | both | Style COLOUR tokens for setStyle / pushStyle / getStyle. |
| [UI.CursorMode](./squirrel/ui-cursormode/) | namespace | both | Cursor modes - the contextual action the cursor is showing, as reported by UI.mouse.cursor().mode. |
| [UI.CursorType](./squirrel/ui-cursortype/) | namespace | both | Cursor types - which set of art the game's cursor is drawing from, as reported by UI.mouse.cursor().type. |
| [UI.Debug](./squirrel/ui-debug/) | namespace | both | Render debug overlay flags for UI.debug(...). |
| [UI.Dir](./squirrel/ui-dir/) | namespace | both | Directions. |
| [ui.events](./squirrel/ui-events/) | namespace | both | Event messages: the icons that fall down the left edge of the screen and the scroll one of them opens. |
| [UI.Filter](./squirrel/ui-filter/) | namespace | both | How an image is sampled, for UI.Metric.imageFilter. |
| [UI.Font](./squirrel/ui-font/) | namespace | both | Style FONT-role tokens for setStyle / pushStyle - a font id, or a face NAME string as UI.fonts() reports it (0 = widget default). |
| [UI.GroupFlag](./squirrel/ui-groupflag/) | namespace | both | Group config flags for UI.beginGroup(flags). |
| [UI.Hit](./squirrel/ui-hit/) | namespace | both | How a widget or an immediate item decides the cursor is over it. |
| [ui.hud](./squirrel/ui-hud/) | namespace | both, with differences | What a script-drawn HUD asks the engine for. |
| [UI.InputFlag](./squirrel/ui-inputflag/) | namespace | both | Text-field flags, read by UI.input AND UI.inputMultiline. |
| [UI.Key](./squirrel/ui-key/) | namespace | both | Key ids for the UI.keyboard. |
| [UI.keyboard](./squirrel/ui-keyboard/) | namespace | both | Keyboard state and shortcuts. |
| [UI.Metric](./squirrel/ui-metric/) | namespace | both | Style METRIC tokens for setStyle / pushStyle / getStyle. |
| [UI.Mod](./squirrel/ui-mod/) | namespace | both | Modifier bits to OR onto a UI.Key for UI.keyboard.chord. |
| [UI.mouse](./squirrel/ui-mouse/) | namespace | both | Mouse state. |
| [UI.movie](./squirrel/ui-movie/) | namespace | both | Video as an ordinary image. |
| [UI.PanelFlag](./squirrel/ui-panelflag/) | namespace | both | Container config flags for UI.panel(w, h, x, y, flags). |
| [UI.PopupFlag](./squirrel/ui-popupflag/) | namespace | both | Popup config flags for UI.popup(w, h, x, y, flags). |
| [UI.RadioFlag](./squirrel/ui-radioflag/) | namespace | both | Radio config flags for UI.radio(label, w, h, x, y, flags). |
| [UI.ResizeFlag](./squirrel/ui-resizeflag/) | namespace | both | Which axes and which grips UI.makeResizable attaches. |
| [UI.SelectableFlag](./squirrel/ui-selectableflag/) | namespace | both | Row flags for UI.selectable(label, w, h, x, y, flags) and UI.menuItem. |
| [UI.SelectFlag](./squirrel/ui-selectflag/) | namespace | both | Select config flags for UI.select(label, w, h, x, y, flags). |
| [UI.Shape](./squirrel/ui-shape/) | namespace | both | Which primitive UI.shape draws. |
| [UI.Slice](./squirrel/ui-slice/) | namespace | both | How the edges and centre of a 9-slice / 9-patch frame fill their space; corners are always drawn at their own size. |
| [UI.SliderFlag](./squirrel/ui-sliderflag/) | namespace | both | Slider config flags for UI.slider(label, lo, hi, step, w, h, x, y, flags). |
| [UI.Sort](./squirrel/ui-sort/) | namespace | both | Sort-indicator directions, for UI.tableSort and the second entry UI.tableSortGet answers with. |
| [UI.state](./squirrel/ui-state/) | namespace | both | Per-widget state predicates - UI.state.hover(handle) -> bool, and pressed/focus/drag/disabled/open/checked/active. |
| [UI.StepperFlag](./squirrel/ui-stepperflag/) | namespace | both | Stepper config flags. |
| [ui.StratList](./squirrel/ui-stratlist/) | namespace | both | Which campaign list scroll ui.toggleList raises. |
| [UI.Surface](./squirrel/ui-surface/) | namespace | both | Style SURFACE/background tokens for setStyle / pushStyle (colour or texture). |
| [UI.TableFlag](./squirrel/ui-tableflag/) | namespace | both | Table config flags for UI.table(w, h, x, y, flags). |
| [UI.TabsFlag](./squirrel/ui-tabsflag/) | namespace | both | Tabs config flags for UI.tabs(w, h, x, y, flags). |
| [UI.time-namespace-0_1](./squirrel/ui-time-namespace-0_1/) | namespace | both | The overlay's frame clock - the same one the key-repeat and double-click timers run on, so an animation stepped from delta() and a key repeating are moving by i |
| [ui.time-namespace-lc](./squirrel/ui-time-namespace-lc/) | namespace | both | The UI's frame clock: real time, the clock the input timing (key repeat, double-click) runs on. |
| [UI.TreeFlag](./squirrel/ui-treeflag/) | namespace | both | Tree AND collapse config flags - the two are the same header row wearing different geometry. |
| [UI.WindowFlag](./squirrel/ui-windowflag/) | namespace | both | Window config flags for UI.window(title, w, h, x, y, flags). |
| [UI.world](./squirrel/ui-world/) | namespace | both | Images drawn into the campaign map itself - camera-facing, sized in world units, and hidden behind the terrain and the models like anything else out there. |
| [UiCardManager](./squirrel/uicardmanager/) | type | both | What the player currently has selected, and the unit cards along the bottom of the screen. |
| [UiElement](./squirrel/uielement/) | type | both | A node in the game's own (non-ImGui) UI tree: a scroll, a frame, a button, a string. |
| [Unit](./squirrel/unit/) | type | both, with differences | One unit inside an army. |
| [UnitAiData](./squirrel/unitaidata/) | type | both | The battle AI's working notes on one unit: which objective has claimed it, whether the melee manager has taken it over, and where the AI wants it standing. |
| [unitAudio](./squirrel/unitaudio/) | namespace | M2EX | Shared clip sets and per-unit or named-character audio assignments for campaign and battle. |
| [UnitGroup](./squirrel/unitgroup/) | type | both | A battle unit group. |
| [UnitInfoScroll](./squirrel/unitinfoscroll/) | type | both | The unit info scroll, while it is open. |
| [units](./squirrel/units/) | namespace | both | The unit-type registry: look records up, and create new ones. |
| [UnitType](./squirrel/unittype/) | type | both, with differences | One record in export_descr_unit: the TYPE a unit is, not a unit. |
| [vnv](./squirrel/vnv/) | namespace | both | The traits and ancillaries databases (export_descr_character_traits.txt and export_descr_ancillaries.txt). |
| [Watchtower](./squirrel/watchtower/) | type | both | A watchtower. |
| [Weather](./squirrel/weather/) | type | both | The live weather block: the fog range, the wind strength and the current precipitation. |
| [WinCondition](./squirrel/wincondition/) | type | both | A faction's victory condition, as written in the campaign's victory-conditions file. |

## Lua

| Page | Kind | Games | What it is |
| --- | --- | --- | --- |
| [_globals](./lua/globals/) | globals | both, with differences | Globals in the Lua script API. |
| [aiFaction](./lua/aifaction/) | type | both | A faction's campaign AI controller - the container the long-term goal director and the production priorities hang off. |
| [aiFactionData](./lua/aifactiondata/) | type | both | Per-faction weightings for an alternative campaign AI. |
| [aiFactionValues](./lua/aifactionvalues/) | type | both | The campaign AI's absolute picture of one faction: population, territory, fleets, armies, free strength. |
| [aiLongTermGoalDirector](./lua/ailongtermgoaldirector/) | type | both | A faction's long-term goal director: who it wants to fight, who it wants to ally with, how hard it defends and whether it is planning a landing. |
| [aiObjective](./lua/aiobjective/) | namespace | both | One concrete objective under the battle AI's plan. |
| [aiPersonality](./lua/aipersonality/) | type | both | A faction's global production controller: the build and recruit priorities every one of its regions is seeded from, plus the list of per-region controllers. |
| [aiPlan](./lua/aiplan/) | namespace | both | The top-level plan the battle AI's group tactical analyser has settled on. |
| [aiProductionController](./lua/aiproductioncontroller/) | type | both | What the AI intends to build and recruit in ONE region. |
| [ancillary](./lua/ancillary/) | type | both | One export_descr_ancillaries.txt record. |
| [armyStruct](./lua/armystruct/) | type | both | An army or navy - the stack a character leads, an unled garrison force, or a fleet. |
| [attackStats](./lua/attackstats/) | type | both | One weapon on a unit type: its attack value, its charge, its ammunition and the flags that decide how the battle resolver treats it. |
| [battleAI](./lua/battleai/) | type | both | One side's grand tactical AI. |
| [battleArmy](./lua/battlearmy/) | type | both | An army's battle statistics record. |
| [battleBuildingStats](./lua/battlebuildingstats/) | type | both | A battle building's descr_walls record. |
| [battleBuildingType](./lua/battlebuildingtype/) | namespace | both | The kind of battlefield building an object is. |
| [battleCameraStruct](./lua/battlecamerastruct/) | type | both | Where the battle camera is, as a read-only table of three keys. |
| [battlefieldEngines](./lua/battlefieldengines/) | type | both | Every siege engine on the battlefield, whether crewed or abandoned. |
| [battleObjective](./lua/battleobjective/) | type | both | One AI battle objective - a task with units allocated to it. |
| [battlePos](./lua/battlepos/) | type | both | A battlefield position, as a read-only table with two keys. |
| [battleResidence](./lua/battleresidence/) | type | both | The settlement, fort or camp the battle is being fought over. |
| [battleSide](./lua/battleside/) | type | both | One side of the battle - what the engine calls an alliance. |
| [battleSideArmy](./lua/battlesidearmy/) | type | both | One army's slot on its side: the reinforcement and withdraw flags, and the deployment areas. |
| [battleState](./lua/battlestate/) | namespace | both | Which phase of a battle is running. |
| [battleStrengthStruct](./lua/battlestrengthstruct/) | type | both | One side's strength as the battle AI tallies it, field for field. |
| [battleStruct](./lua/battlestruct/) | type | both | The battle struct. |
| [battleSuccess](./lua/battlesuccess/) | namespace | both | How decisive a battle result was. |
| [battleTile](./lua/battletile/) | type | both | One 2-metre battlefield tile. |
| [battleType](./lua/battletype/) | namespace | both | The kind of engagement a battle is. |
| [battleUnit](./lua/battleunit/) | type | both | A unit's battle statistics record. |
| [building](./lua/building/) | type | both | One constructed building INSIDE a settlement. |
| [buildingBattle](./lua/buildingbattle/) | type | both | A building inside a settlement battle - a wall segment, a tower, a gate, a plaza building. |
| [buildingCapability](./lua/buildingcapability/) | namespace | both, with differences | The effects a building can grant, as spelled in export_descr_buildings. |
| [BuildingConstruction](./lua/buildingconstruction/) | type | both | One entry in a settlement's construction queue, borrowed for the duration of the event that produced it (eventData.priorBuild, eventData.advisedBuild). |
| [buildingInfoScroll](./lua/buildinginfoscroll/) | type | both | The building info scroll, while it is open. |
| [buildingInQueue](./lua/buildinginqueue/) | type | both | A construction item - one type for both the live queue and the options list. |
| [buildingLevel](./lua/buildinglevel/) | type | both | One tier of a building chain - wooden_wall inside hinterland_walls. |
| [buildingsQueue](./lua/buildingsqueue/) | type | both | A settlement's construction queue. |
| [campaignDb](./lua/campaigndb/) | type | both | descr_campaign_db. |
| [campaignDbAgents](./lua/campaigndbagents/) | type | both | descr_campaign_db's &lt;agents> group - 49 live CampaignDB settings. |
| [campaignDbAi](./lua/campaigndbai/) | type | both | descr_campaign_db's &lt;ai> group - 13 live CampaignDB settings. |
| [campaignDbAutoresolve](./lua/campaigndbautoresolve/) | type | both | descr_campaign_db's &lt;autoresolve> group - 29 live CampaignDB settings. |
| [campaignDbBribery](./lua/campaigndbbribery/) | type | both | descr_campaign_db's &lt;bribery> group - 14 live CampaignDB settings. |
| [campaignDbCharacters](./lua/campaigndbcharacters/) | type | both | descr_campaign_db's &lt;characters> group - 2 live CampaignDB settings. |
| [campaignDbCrusades](./lua/campaigndbcrusades/) | type | both | descr_campaign_db's &lt;crusades> group - 8 live CampaignDB settings. |
| [campaignDbDiplomacy](./lua/campaigndbdiplomacy/) | type | both | descr_campaign_db's &lt;diplomacy> group - 3 live CampaignDB settings. |
| [campaignDbDisplay](./lua/campaigndbdisplay/) | type | both | descr_campaign_db's display group. |
| [campaignDbExtra](./lua/campaigndbextra/) | type | both | 41 of descr_campaign_db's settings, grouped by topic rather than in the file's own order. |
| [campaignDbFamilyTree](./lua/campaigndbfamilytree/) | type | both | descr_campaign_db's &lt;family_tree> group - 17 live CampaignDB settings. |
| [campaignDbHorde](./lua/campaigndbhorde/) | type | both | descr_campaign_db's &lt;hordes> group - 7 live CampaignDB settings. |
| [campaignDbMerchants](./lua/campaigndbmerchants/) | type | both | descr_campaign_db's &lt;merchants> group - 2 live CampaignDB settings. |
| [campaignDbMisc](./lua/campaigndbmisc/) | type | both | descr_campaign_db's &lt;misc> group - 11 live CampaignDB settings. |
| [campaignDbMissions](./lua/campaigndbmissions/) | type | both | descr_campaign_db's &lt;missions> group - 1 live CampaignDB settings. |
| [campaignDbRansom](./lua/campaigndbransom/) | type | both | descr_campaign_db's &lt;ransom> group - 10 live CampaignDB settings. |
| [campaignDbRecruitment](./lua/campaigndbrecruitment/) | type | both | descr_campaign_db's &lt;recruitment> group - 14 live CampaignDB settings. |
| [campaignDbReligion](./lua/campaigndbreligion/) | type | both | descr_campaign_db's &lt;religion> group - 28 live CampaignDB settings. |
| [campaignDbRevolt](./lua/campaigndbrevolt/) | type | both | descr_campaign_db's &lt;revolt> group - 17 live CampaignDB settings. |
| [campaignDbSettlement](./lua/campaigndbsettlement/) | type | both | descr_campaign_db's &lt;settlement> group - 19 live CampaignDB settings. |
| [campaignDifficulty1](./lua/campaigndifficulty1/) | type | both | The first campaign-difficulty modifier block. |
| [campaignDifficulty2](./lua/campaigndifficulty2/) | type | both | The second campaign-difficulty modifier block. |
| [campaignStruct](./lua/campaignstruct/) | type | both | The campaign - the singleton the whole strategy game hangs off. |
| [capability](./lua/capability/) | type | both | One capability line of a building level - what the line DOES, as opposed to when it applies. |
| [cardinal](./lua/cardinal/) | type | both | One cardinal in the college, or one vote in the last election. |
| [character](./lua/character/) | type | both | A character as it exists on the strategy map: a general, an agent, a family member who is on the map right now. |
| [characterAttr](./lua/characterattr/) | namespace | both | Every attribute a character record carries, main and hidden. |
| [characterMoveData](./lua/charactermovedata/) | type | both | Everything worth reaching inside a character's movement range, in one snapshot: the settlements, forts, resources, characters and armies the flood can get to or |
| [characterMovementExtents](./lua/charactermovementextents/) | type | both | The pathfinder's answer to "where can this character go". |
| [characterRecord](./lua/characterrecord/) | type | both | The persistent half of a character: names, attributes, traits, ancillaries, family, life and death. |
| [characterType](./lua/charactertype/) | namespace | both, with differences | What kind of character an agent or general is. |
| [collegeOfCardinals](./lua/collegeofcardinals/) | type | both | The College of Cardinals. |
| [combatStatus](./lua/combatstatus/) | namespace | both | How a unit is faring in the melee it is currently in. |
| [constructionOptions](./lua/constructionoptions/) | type | both | What a settlement could start building now. |
| [constructionType](./lua/constructiontype/) | namespace | both | What an entry in a settlement's construction queue is doing. |
| [coordPair](./lua/coordpair/) | type | both | A strategy-map tile coordinate, as a read-only table with two keys. |
| [crusadeReward](./lua/crusadereward/) | type | both | What one faction gets for winning a crusade or jihad. |
| [crusadeStruct](./lua/crusadestruct/) | type | both | The campaign's crusade slot. |
| [deathType](./lua/deathtype/) | namespace | both | How a character left the game. |
| [decisionValuesLTGD](./lua/decisionvaluesltgd/) | type | both | One faction's whole AI stance towards one other faction: the defensive and invasion postures, their priorities, the diplomacy wants and the point totals behind  |
| [defendType](./lua/defendtype/) | namespace | both | How the campaign AI intends to defend against one particular enemy faction. |
| [defenseStats](./lua/defensestats/) | type | both | One defence block on a unit type: armour, parry skill and shield. |
| [deploymentAreaS](./lua/deploymentareas/) | type | both | A polygon a side's units may be placed in. |
| [dipRelType](./lua/dipreltype/) | namespace | both | Diplomatic relation kinds, as campaign:checkDipStance and campaign:setDipStance take them. |
| [EDB](./lua/edb/) | namespace | both | The buildings database. |
| [edbEntry](./lua/edbentry/) | type | both | One building CHAIN from export_descr_buildings.txt - market, hinterland_roads. |
| [eduEntry](./lua/eduentry/) | type | both | One record in export_descr_unit: the TYPE a unit is, not a unit. |
| [engineRecord](./lua/enginerecord/) | type | both | One row of descr_engines: a ram, a ladder, a siege tower, a catapult. |
| [engineType](./lua/enginetype/) | namespace | both | The class of a siege engine or siege machine. |
| [eop3dText](./lua/eop3dtext/) | type | both | A line of text pinned to a position on the strategy map. |
| [eop3dTextFont](./lua/eop3dtextfont/) | type | both | A font request made with M2TWEOP3dObjects.makeTextFont. |
| [eopAiConfig](./lua/eopaiconfig/) | type | both | The global knobs for an alternative campaign AI, reached through M2TWEOP.getEopAiConfig(). |
| [eopProductionHelper](./lua/eopproductionhelper/) | type | both | The unit-buying helper for an alternative campaign AI, reached through eopAiConfig.getProductionHelper(). |
| [eopRebelFaction](./lua/eoprebelfaction/) | type | both | A rebel faction's LOOK: banner colour, banner symbol and the character models its generals use. |
| [eopSound](./lua/eopsound/) | type | both | A sound a script loaded with M2TWEOPSounds.createEOPSound. |
| [factionDiplomacy](./lua/factiondiplomacy/) | type | both | What one faction thinks of another. |
| [factionRecord](./lua/factionrecord/) | type | both | A faction's descr_sm_factions record. |
| [factionStruct](./lua/factionstruct/) | type | both, with differences | A faction. |
| [fbxModel](./lua/fbxmodel/) | type | both | An .fbx file loaded by M2TWEOPFBX.addFbxModel. |
| [fbxObject](./lua/fbxobject/) | type | both | One placed instance of an fbxModel: a position, a size, and three flags. |
| [formationType](./lua/formationtype/) | namespace | both | The formation a unit is in. |
| [fortBattleInfo](./lua/fortbattleinfo/) | type | both | The fort in a battle. |
| [fortStruct](./lua/fortstruct/) | type | both, with differences | A fort on the strategy map. |
| [gameDataAll](./lua/gamedataall/) | namespace | both | The older root object. |
| [gameSTDUI](./lua/gamestdui/) | namespace | both | A handle onto the game's own UI element tree. |
| [guild](./lua/guild/) | type | both | One guild from descr_guilds.txt: which building it needs and what its three level thresholds are. |
| [holdRegionsWinCondition](./lua/holdregionswincondition/) | type | both | A faction's victory condition. |
| [ImDrawList](./lua/imdrawlist/) | type | both | A window's raw drawing buffer. |
| [ImFont](./lua/imfont/) | type | both | A loaded font, as returned by ImGuiIO.Fonts:AddFontFromFileTTF(). |
| [ImFontAtlas](./lua/imfontatlas/) | type | both | The font atlas behind ImGuiIO.Fonts. |
| [ImGui](./lua/imgui/) | namespace | both | Dear ImGui, the immediate-mode UI that scripts build their in-game panels on. |
| [ImGuiButtonFlags](./lua/imguibuttonflags/) | namespace | both | Which mouse buttons an InvisibleButton() reacts to. |
| [ImGuiChildFlags](./lua/imguichildflags/) | namespace | both | Flags for BeginChild(): borders, auto-resize, frame styling. |
| [ImGuiCol](./lua/imguicol/) | namespace | both | An entry in the style colour table. |
| [ImGuiColorEditFlags](./lua/imguicoloreditflags/) | namespace | both | Flags for ColorEdit / ColorPicker / ColorButton: which pickers, which display format, which components. |
| [ImGuiComboFlags](./lua/imguicomboflags/) | namespace | both | Flags for BeginCombo() and Combo(). |
| [ImGuiCond](./lua/imguicond/) | namespace | both | When a Set() call is allowed to take effect: always, once, on first use, or only when the window has no saved state. |
| [ImGuiDir](./lua/imguidir/) | namespace | both | A cardinal direction. |
| [ImGuiFocusedFlags](./lua/imguifocusedflags/) | namespace | both | Flags for IsWindowFocused(): which windows count as focused. |
| [ImGuiHoveredFlags](./lua/imguihoveredflags/) | namespace | both | Flags for IsWindowHovered() and IsItemHovered(): what blocks a hover and how long the mouse has to sit still. |
| [ImGuiInputTextFlags](./lua/imguiinputtextflags/) | namespace | both | Flags for the InputText family: character filters, edit behaviour. |
| [ImGuiIO](./lua/imguiio/) | type | both | Dear ImGui's input and configuration block. |
| [ImGuiKey](./lua/imguikey/) | namespace | both | A key code, for IsKeyDown / IsKeyPressed / IsKeyReleased. |
| [ImGuiMod](./lua/imguimod/) | namespace | both | Keyboard modifier bits, OR-ed into an ImGuiKey for a chord. |
| [ImGuiMouseButton](./lua/imguimousebutton/) | namespace | both | Mouse button index. |
| [ImGuiMouseCursor](./lua/imguimousecursor/) | namespace | both | A cursor shape, for SetMouseCursor(). |
| [ImGuiPopupFlags](./lua/imguipopupflags/) | namespace | both | Flags for OpenPopup and the BeginPopupContext calls: which mouse button, and how an already-open popup is treated. |
| [ImGuiSelectableFlags](./lua/imguiselectableflags/) | namespace | both | Flags for Selectable(). |
| [ImGuiSliderFlags](./lua/imguisliderflags/) | namespace | both | Flags for the drag and slider families: clamping, logarithmic scale, whether CTRL+click turns the widget into an input box. |
| [ImGuiSortDirection](./lua/imguisortdirection/) | namespace | both | Ascending / descending, as reported by a table sort spec. |
| [ImGuiStyle](./lua/imguistyle/) | type | both | The live style block. |
| [ImGuiStyleVar](./lua/imguistylevar/) | namespace | both | An entry in the style variable table. |
| [ImGuiTabBarFlags](./lua/imguitabbarflags/) | namespace | both | Flags for BeginTabBar(). |
| [ImGuiTabItemFlags](./lua/imguitabitemflags/) | namespace | both | Flags for BeginTabItem() and SetTabItemClosed(). |
| [ImGuiTableFlags](./lua/imguitableflags/) | namespace | both | Flags for BeginTable(): resizing, reordering, sorting, borders, scrolling, sizing policy and padding. |
| [ImGuiTableSortSpecs](./lua/imguitablesortspecs/) | type | both | Sort state of a sortable table, from TableGetSortSpecs(). |
| [ImGuiTreeNodeFlags](./lua/imguitreenodeflags/) | namespace | both | Flags for TreeNode / TreeNodeEx / CollapsingHeader. |
| [ImGuiWindowFlags](./lua/imguiwindowflags/) | namespace | both | Flags for Begin() and the child/popup calls built on it. |
| [ImVec2](./lua/imvec2/) | type | both | A two-component vector: a position, a size or an alignment. |
| [ImVec4](./lua/imvec4/) | type | both | A four-component vector: a colour with components in 0..1, or a rectangle. |
| [interFactionLTGD](./lua/interfactionltgd/) | type | both | The campaign AI's picture of one faction's position relative to another: shared border, frontline strength and the two 'is this my strongest / weakest neighbour |
| [invadeType](./lua/invadetype/) | namespace | both | How the campaign AI intends to go after one particular enemy faction. |
| [jihadStruct](./lua/jihadstruct/) | type | both | The campaign's jihad slot. |
| [landingPoint](./lua/landingpoint/) | type | both | One place a fleet can put an army ashore in a region. |
| [landingTile](./lua/landingtile/) | type | both | A landing tile on a sea-connected frontier. |
| [landMass](./lua/landmass/) | type | both | A collection of regions reachable from each other by land: a continent or an island. |
| [lineData](./lua/linedata/) | type | both | A defensive line. |
| [M2TW](./lua/m2tw/) | namespace | both | The root object, with five read-only fields: M2TW.campaign, .battle, .stratMap, .selectionInfo and .uiCardManager. |
| [M2TWEOP](./lua/m2tweop/) | namespace | both | The global grab-bag: mod paths, database access, engine switches, and the texture loader the ImGui.Image call takes its argument from. |
| [M2TWEOP3dObjects](./lua/m2tweop3dobjects/) | namespace | both | Text drawn on the strategy map. |
| [M2TWEOPDU](./lua/m2tweopdu/) | namespace | both | The unit-type registry: look records up, and create new ones. |
| [M2TWEOPFBX](./lua/m2tweopfbx/) | namespace | both | Load .fbx models at runtime and place them on the map. |
| [M2TWEOPSounds](./lua/m2tweopsounds/) | namespace | both | Script-loaded sound effects. |
| [M2TWEOPVideos](./lua/m2tweopvideos/) | namespace | both | Play a video from a script. |
| [managePolicy](./lua/managepolicy/) | namespace | both | The management policy the campaign AI applies to a settlement it controls. |
| [mapImageStruct](./lua/mapimagestruct/) | type | both | A strategy-map overlay: one colour per map TILE, painted by region or by tile, then turned into a texture ImGui.Image can draw. |
| [mercPool](./lua/mercpool/) | type | both | A mercenary pool from descr_mercenaries.txt. |
| [mercPoolUnit](./lua/mercpoolunit/) | type | both | One hireable entry in a mercenary pool. |
| [minorSettlementBalance](./lua/minorsettlementbalance/) | type | both | Income and growth modifiers for SECONDARY settlements - the ones that are not the main settlement of their region. |
| [moraleStatus](./lua/moralestatus/) | namespace | both | A unit's morale band, in descending order of steadiness. |
| [mountClass](./lua/mountclass/) | namespace | both | The broad class of a unit's mount. |
| [mountStruct](./lua/mountstruct/) | type | both | One record of descr_mount.txt - the physical description of a horse, camel, elephant, chariot or scorpion cart. |
| [moveDataArmy](./lua/movedataarmy/) | type | both | A field army inside a character's movement range. |
| [moveDataCharacter](./lua/movedatacharacter/) | type | both | A character inside another character's movement range. |
| [moveDataFort](./lua/movedatafort/) | type | both | A fort inside a character's movement range. |
| [moveDataResource](./lua/movedataresource/) | type | both | A map resource a character can reach and stand on. |
| [moveDataSettlement](./lua/movedatasettlement/) | type | both | A settlement inside a character's movement range. |
| [moveDataTile](./lua/movedatatile/) | type | both | One tile a character can actually walk to. |
| [movementExtentTile](./lua/movementextenttile/) | type | both | What a movement flood found at one tile. |
| [neighbourRegion](./lua/neighbourregion/) | type | both | A land frontier between two regions. |
| [options1](./lua/options1/) | type | both | The first settings block. |
| [options2](./lua/options2/) | type | both | The second settings block: resolution, audio, difficulty, camera and the hotseat switches. |
| [perimeterBuildings](./lua/perimeterbuildings/) | type | both | One wall ring of a residence. |
| [phalanxOptions](./lua/phalanxoptions/) | type | both | The phalanx knobs. |
| [physicalGroundType](./lua/physicalgroundtype/) | namespace | both | The battle-map ground material under a point; drives footing, movement cost and footstep sounds. |
| [plazaData](./lua/plazadata/) | type | both | The capture point at the centre of a settlement - what the engine calls a battle location. |
| [portStruct](./lua/portstruct/) | type | both | A port's land section. |
| [productionBias](./lua/productionbias/) | namespace | both | A hint the campaign AI's global production controller pushes onto a settlement, biasing what it builds and recruits. |
| [projectileStruct](./lua/projectilestruct/) | type | both | The projectile an attack slot fires - one record from descr_projectile. |
| [rainLevel](./lua/rainlevel/) | namespace | both | How hard it is coming down. |
| [rainType](./lua/raintype/) | namespace | both | What is falling out of the sky. |
| [rebelCategory](./lua/rebelcategory/) | type | both | One unit-category bucket of a rebel faction - the infantry, cavalry, siege (and so on) unit types a revolt of this faction may raise. |
| [rebelFaction](./lua/rebelfaction/) | type | both | One descr_rebel_factions.txt entry: a named band of rebels, its category, its spawn weight and its six buckets of unit types. |
| [rebelUnit](./lua/rebelunit/) | type | both | One unit type a rebel faction can raise, with the armour, weapon and size overrides its descr_rebel_factions line carries. |
| [recruitmentCapability](./lua/recruitmentcapability/) | type | both | One pooled-unit recruitment capability - the recruit_pool line. |
| [RecruitmentItem](./lua/recruitmentitem/) | type | both | One entry on a settlement's recruitment queue, handed to the removeFromUnitQueue hook while it is being removed. |
| [recruitmentOptions](./lua/recruitmentoptions/) | type | both | What a settlement could recruit now. |
| [recruitPool](./lua/recruitpool/) | type | both | A recruitment line of a building level. |
| [regionStruct](./lua/regionstruct/) | type | both | A region of the campaign map. |
| [religionUnrest](./lua/religionunrest/) | namespace | both | Runtime overrides for the EDB religious_unrest_bonus distribution described by &lt;religion_unrest> in descr_settlement_mechanics.xml. |
| [resourceType](./lua/resourcetype/) | namespace | both | Trade resources, in vanilla Medieval II's descr_sm_resources order. |
| [roadStruct](./lua/roadstruct/) | type | both | A road on the strategy map - either a region's internal road or one crossing a frontier. |
| [scripting](./lua/scripting/) | namespace | both | Information about the engine and the scripting API itself. |
| [seaConnectedRegion](./lua/seaconnectedregion/) | type | both | A sea frontier: a region this one can reach by ship, with the trade it carries. |
| [searchType](./lua/searchtype/) | namespace | both | Which strategy-map pathfinding search to run - what the search is allowed to walk through and what it is looking for. |
| [selectionInfo](./lua/selectioninfo/) | type | both | What the player currently has selected, split in two: the selected rows answer for the player's own objects and the selectedEnemy rows for everybody else's. |
| [settlementCapability](./lua/settlementcapability/) | type | both | One capability level. |
| [settlementInfoScroll](./lua/settlementinfoscroll/) | type | both | The settlement info scroll, while it is open. |
| [settlementRecruitmentPool](./lua/settlementrecruitmentpool/) | type | both | One banked recruitment pool entry. |
| [settlementStats](./lua/settlementstats/) | type | both | A settlement's growth, order and money breakdown - 53 numbers. |
| [settlementStruct](./lua/settlementstruct/) | type | both, with differences | A settlement - a city, a town or a castle. |
| [siegeEngineStruct](./lua/siegeenginestruct/) | type | both | One siege engine: a ram, a ladder, a tower, an artillery piece. |
| [sortType](./lua/sorttype/) | namespace | both | Sort keys for army:sortStack. |
| [strategyGroundType](./lua/strategygroundtype/) | namespace | both | The campaign-map terrain type of a tile; drives movement cost, farming and what can be built. |
| [stratmap-namespace](./lua/stratmap-namespace/) | namespace | both | The legacy campaign-map table, from the generation before everything moved onto M2TWEOP. |
| [stratMap-type](./lua/stratmap-type/) | type | both, with differences | The strategy map. |
| [stratmap.camera](./lua/stratmap-camera/) | namespace | both | The campaign-map camera. |
| [stratmap.game](./lua/stratmap-game/) | namespace | both | The legacy campaign table. |
| [stratmap.objects](./lua/stratmap-objects/) | namespace | both | Extra models and custom battle maps on the campaign map. |
| [stratMovePath](./lua/stratmovepath/) | type | both | One route between two tiles. |
| [streetPosition](./lua/streetposition/) | type | both | A street deployment slot inside a settlement. |
| [terrainFeatureHill](./lua/terrainfeaturehill/) | type | both | A hill the AI considers worth defending. |
| [terrainFeatures](./lua/terrainfeatures/) | type | both | The AI's read of the battlefield: the hills worth defending and the ridge lines that bound them, plus the playable area's dimensions. |
| [terrainLine](./lua/terrainline/) | type | both | One segment of a ridge line. |
| [tileStruct](./lua/tilestruct/) | type | both | One tile of the strategy map. |
| [tileVisibility](./lua/tilevisibility/) | namespace | both | What a faction can currently see of one strategy-map tile. |
| [towerAttackStats](./lua/towerattackstats/) | type | both | The weapon a tower or gatehouse level shoots with - EOP's towerStats.stats. |
| [towerStats](./lua/towerstats/) | type | both | One firing level of a tower or gatehouse. |
| [tradeResource](./lua/traderesource/) | type | both, with differences | A trade resource standing on the map. |
| [traitContainer](./lua/traitcontainer/) | type | both | One trait held by one character - a node of that character's trait list. |
| [traitEntry](./lua/traitentry/) | type | both | One export_descr_character_traits.txt trait definition, shared by every character who has the trait. |
| [traitLevel](./lua/traitlevel/) | type | both | One level of one trait definition: its threshold, its localised strings and its attribute effects. |
| [uiCardManager](./lua/uicardmanager/) | type | both | The card manager: what the player currently has selected, and the unit cards along the bottom of the screen. |
| [uiElementStruct](./lua/uielementstruct/) | type | both | A node in the game's own (non-ImGui) UI tree: a scroll, a frame, a button, a string. |
| [uiFamilyLeaf](./lua/uifamilyleaf/) | type | both | One person as the family scroll draws them: their record, which generation they are in, and who sits next to and under them. |
| [uiFamilyTree](./lua/uifamilytree/) | type | both | The family tree the family scroll draws for one house. |
| [unit](./lua/unit/) | type | both | One unit inside an army. |
| [unitAction](./lua/unitaction/) | namespace | both | The order a unit is currently executing. |
| [unitAiGroupData](./lua/unitaigroupdata/) | type | both | The battle AI's working notes on one unit. |
| [unitBattleProperties](./lua/unitbattleproperties/) | namespace | both | Toggleable per-unit battle behaviour. |
| [unitCategory](./lua/unitcategory/) | namespace | both, with differences | A unit's broad category, as spelled in export_descr_unit. |
| [unitCategoryClass](./lua/unitcategoryclass/) | namespace | both, with differences | Category and class collapsed into one classification, which is how the AI reasons about a stack's composition. |
| [unitClass](./lua/unitclass/) | namespace | both | A unit's tactical class, orthogonal to its category. |
| [unitDiscipline](./lua/unitdiscipline/) | namespace | both | How a unit reacts to orders and to friends breaking around it. |
| [unitGroup](./lua/unitgroup/) | type | both | A battle unit group. |
| [unitInfoScroll](./lua/unitinfoscroll/) | type | both | The unit info scroll, while it is open. |
| [unitInQueue](./lua/unitinqueue/) | type | both | A recruitment item - one type for both the live queue and the options list. |
| [unitStatus](./lua/unitstatus/) | namespace | both | What a unit is visibly doing right now. |
| [unitTraining](./lua/unittraining/) | namespace | both | How well drilled a unit is; affects how tidily it holds and changes formation. |
| [watchtowerStruct](./lua/watchtowerstruct/) | type | both | A watchtower. |
| [weaponTechType](./lua/weapontechtype/) | namespace | both | The technology family a weapon belongs to; picks which building upgrade applies to it. |
| [weaponType](./lua/weapontype/) | namespace | both | How a weapon is used. |
| [weatherData](./lua/weatherdata/) | type | both | The live weather block: the fog range, the wind strength and the current precipitation. |
