---
title: "settlementStruct"
description: "A settlement - a city, a town or a castle."
slug: modders/scripting/reference/lua/settlementstruct
titleCaseHeadings: false
---

A settlement - a city, a town or a castle. Held as a generation-counted handle, so a reference to a settlement that has since been razed reads as nil rather than as freed memory.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AdminIncome` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.AdminIncome`. |
| `admiralsInRecruitmentQueue` | `int`<br />read/write | How many admirals are in the recruitment queue. Counted, not stored. Writing a smaller number cancels that many; a larger one is refused - see `spiesInRecruitmentQueue`. ⚠ Agent slot 3 is the ADMIRAL, not the princess - older documentation says otherwise. |
| `aiProductionController` | `aiProductionController?`<br />read/write | The AI assistant that manages this settlement, or nil when the owner has no controller for this region. A controller is addressed by (faction, region), which is why the write is refused - there is no other slot this settlement could point at. |
| `army` | `armyStruct?`<br />read/write | The garrison stack, or nil. Writing installs an existing stack as the garrison through the engine's own protocol: every named general and travelling character walks onto this tile first, then `install_new_garrison` attaches the stack, picks the governor and turns the rest into visitors. Refused for a navy, for a settlement that already has a garrison, for an army of another faction (that is a capture - use `changeOwner`), for an army already garrisoning somewhere else, and when the settlement has not got room for the units or the agents. |
| `assassinsInRecruitmentQueue` | `int`<br />read/write | How many assassins are in the recruitment queue. Counted, not stored. Writing a smaller number cancels that many; a larger one is refused - see `spiesInRecruitmentQueue`. |
| `bannerPosX` | `float`<br />read/write | The floating-point strat position the banner and the settlement model hang off. Cosmetic; the tile is `xCoord`/`yCoord`. |
| `bannerPosY` | `float`<br />read/write | The other horizontal component of the banner position. |
| `bannerPosZ` | `float`<br />read/write | Height component of the banner position. |
| `baseFertility` | `int`<br />read/write | The region's base farming rating as this settlement's mechanics see it. Recomputed at the start of a round from the region, so a write lasts until then. |
| `BuildingsIncome` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.BuildingsIncome`. |
| `buildingsNum` | `int`<br />read/write | How many buildings the settlement has. The write is refused: a building needs a chain and a level that a bare count cannot name, and the list is indexed by chain rather than by position. Use `createBuilding` and `destroyBuilding`. |
| `buildingsQueue` | `buildingsQueue`<br />read-only | The settlement's construction queue: `numBuildingsInQueue` plus `getBuildingInQueue(position)`. ⚠ The position is 1-based AND indexes entry `position`, so position 1 is the SECOND item in the queue. Kept for compatibility with scripts written against older versions. |
| `characterCount` | `int`<br />read-only | How many characters are inside the settlement, the garrison commander, the governor and the admiral included. |
| `ConstructionExpense` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.ConstructionExpense`. |
| `CorruptionExpense` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.CorruptionExpense`. |
| `creatorFactionID` | `int`<br />read/write | The faction whose town plan, fortification models and card art this settlement wears. Writable to the settlement's OWN owner, which re-skins the whole settlement to that culture through the engine's convert-town path (models, fog-of-war object and strat terrain all re-stamped). A third faction is refused: only that path writes the field, and another culture is not guaranteed to have a town plan at this settlement level. |
| `DemolitionIncome` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.DemolitionIncome`. |
| `DevastationExpense` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.DevastationExpense`. |
| `DiplomaticExpense` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.DiplomaticExpense`. |
| `DiplomaticIncome` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.DiplomaticIncome`. |
| `diplomatsInRecruitmentQueue` | `int`<br />read/write | How many diplomats are in the recruitment queue. Counted, not stored. Writing a smaller number cancels that many; a larger one is refused - see `spiesInRecruitmentQueue`. |
| `EntertainmentExpense` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.EntertainmentExpense`. |
| `fac_creatorNum` | `int`<br />read/write | Historical spelling of `creatorFactionID` - the same field and the same write. Kept for compatibility with scripts written against older versions. |
| `factionTradedFrom` | `int`<br />read/write | Faction id this settlement was traded from through diplomacy, or -1 when it was taken by force. |
| `FarmsIncome` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.FarmsIncome`. |
| `foundingConversionRate` | `float`<br />read/write | Religion conversion rate towards the founding faith. Medieval II only. |
| `freezeRecruitmentPool` | `int`<br />read/write | Stops the recruitment pools replenishing. Medieval II only. |
| `gatesAreOpened` | `bool`<br />read/write | Whether the gates are open for the next battle - what a successful spy infiltration sets. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `governor` | `character?`<br />read/write | The governing character, or nil. Writing appoints a new governor through the engine's own path; writing nil makes the current one leave the post. |
| `governorDuration` | `int`<br />read/write | Consecutive years the current governor has held the post. |
| `harvestSuccess` | `int`<br />read/write | Last turn's harvest status, 0 poor .. 3 excellent. A turn-boundary snapshot; writable, and it holds until the next end of round. Note the live harvest is a world-wide roll rather than a per-settlement one, so this is the only harvest value a script can move. Medieval II only. |
| `holdoutTurnsOverride` (M2EX only) | `int`<br />read/write | Nominal holdout for future sieges and the native pre-siege display. -1 uses the engine formula; 1..1000 overrides it. Does not change an active siege. Transient: reapply on load. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `initialSiegeDuration` (M2EX only) | `int`<br />read/write | Total duration of the active siege, including elapsed turns. Writable only during a siege: 1..1000 and greater than elapsed turns. Existing save field; does not change the elapsed clock or surrender flag. |
| `isCapital` | `bool`<br />read/write | Whether this is the owner's capital. Writing true moves the capital here through the faction's own setter (and fails for a settlement the faction does not own); writing false is refused - something has to be capital. |
| `isCastle` | `int`<br />read/write | 1 for a castle, 0 for a city. A NUMBER, not a boolean - EOP binds the raw struct BYTE and scripts both compare it to 1 and concatenate it into strings. Writing runs the real city<->castle conversion rather than flipping the flag. Medieval II only; reads 0 and refuses in Rome. |
| `isMinorSettlement` | `bool`<br />read/write | Whether this is a SECONDARY settlement - one standing in a region whose main settlement is somebody else. EOP calls it minor; same thing. The read is derived from the region's binding, so it can never disagree with what the region points at. The write is refused: the role is the region's binding, not a flag on the settlement. Promoting a secondary moves region ownership, the region's resources, its trade links and its listeners onto it, and demoting the main has to name the replacement. Found a secondary directly instead - the Squirrel api's `foundSettlement` takes the argument for it. |
| `isProvokedRebellion` | `bool`<br />read/write | Whether the settlement is rioting - the same byte EOP names this, which is the engine's riot flag rather than anything about who provoked it. It drives the revolt pip and the script conditions. Writing moves the flag only: no damage, no message, no trigger, and the engine recomputes it from public order at the end of the round. |
| `isTradeBlocked` | `bool`<br />read/write | Whether trade income is blocked (a blockade, a disaster). Cleared by the engine when the cause goes away. |
| `lastGovernor` | `character?`<br />read/write | Last year's governor, or nil. Read by the governor-promotion logic. |
| `lastHordeFaction` | `int`<br />read/write | Faction id of the last horde that resettled here, or -1. |
| `level` | `int`<br />read/write | 0 village .. 5 huge city. Writing UPWARDS runs the real upgrade for each tier (plan, models, construction queue, ET_SETTLEMENT_UPGRADED); an upgrade stopped short by the culture's maximum level reports how far it actually got. Writing downwards is refused - the engine's degrade path exists but is compiled out of release builds. |
| `localizedName` | `string`<br />read/write | The name shown to the player. |
| `LootingIncome` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.LootingIncome`. |
| `loyaltyLastTurn` | `int`<br />read/write | Last turn's PUBLIC ORDER, despite the name. A turn-boundary snapshot. Writable, and the value holds until the next end of round overwrites it; negatives are refused. |
| `maxHoldoutTurns` | `int`<br />read/write | The same value as `siegeHoldoutTurns` - both names address one value. Kept for compatibility with scripts written against older versions. |
| `merchantsInRecruitmentQueue` | `int`<br />read/write | How many merchants are in the recruitment queue. Counted, not stored. Writing a smaller number cancels that many; a larger one is refused - see `spiesInRecruitmentQueue`. |
| `MiningIncome` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.MiningIncome`. |
| `moneySpentConstruction` | `int`<br />read/write | Denarii spent on construction so far this turn. A this-turn accumulator that nothing derives from and nothing spends off, reset at the turn boundary. Writable; negatives are refused, since the field is money already spent. |
| `moneySpentRecruitment` | `int`<br />read/write | Denarii spent on recruitment so far this turn. As above. |
| `moneySpentTraining` | `int`<br />read/write | Denarii spent on training so far this turn. As above. |
| `name` | `string`<br />read/write | The internal (descr_strat) label, e.g. "London". ⚠ Writing renames the settlement in place - every data file and script that names the old one stops resolving, so it is logged loudly. |
| `ownerConversionRate` | `float`<br />read/write | Religion conversion rate towards the owner's faith. Medieval II only. |
| `ownerFaction` | `factionStruct`<br />read/write | The owning faction. Writing hands the settlement over through the real capture path - the garrison and the agents are evacuated, the fog of war and the shroud move, and the lost/taken triggers fire. That is correct and expected. |
| `plagueBaseDuration` (M2EX only) | `int`<br />read/write | Base epidemic duration in turns. |
| `plagueBaseMortality` (M2EX only) | `int`<br />read/write | Base civilian mortality percent per turn. |
| `plagued` | `bool`<br />read/write | Whether the plague is here. Writing sets the state; it does NOT run the spread roll against the neighbours (that is what the engine's transmit_plague does at the turn boundary). Clearing it also zeroes `plagueDuration`. |
| `plagueDeaths` | `int`<br />read/write | Civilians the plague has killed here. |
| `plagueDuration` | `int`<br />read/write | How many turns the plague has been here. |
| `plagueRemainingTurns` (M2EX only) | `int`<br />read-only | Remaining turns including current EDB modifiers. |
| `PopGrowthBaseFarm` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthBaseFarm`. |
| `PopGrowthBuildings` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthBuildings`. |
| `PopGrowthEntertainment` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthEntertainment`. |
| `PopGrowthFarms` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthFarms`. |
| `PopGrowthGovernorInfluence` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthGovernorInfluence`. |
| `PopGrowthHealth` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthHealth`. |
| `PopGrowthPlague` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthPlague`. |
| `PopGrowthSqualor` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthSqualor`. |
| `PopGrowthTaxBonus` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthTaxBonus`. |
| `PopGrowthTaxPenalty` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthTaxPenalty`. |
| `PopGrowthTrade` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PopGrowthTrade`. |
| `populationSiegeStart` | `int`<br />read/write | The population when the current siege began; the casualty share is measured against it. |
| `populationSize` | `int`<br />read/write | The population. Writing goes through the engine's setter, which clamps to the level minimum and posts the change to the faction's score. |
| `port` | `portStruct?`<br />read/write | The settlement's port, or nil. Writing attaches the port to this settlement and nil detaches it; the port keeps a back reference and the owning faction keeps a list, so both sides stay in step. Refused for a port another settlement already owns. |
| `portAdmiral` | `character?`<br />read/write | The admiral commanding the settlement's navy, or nil. |
| `previousOwner` | `int`<br />read/write | Faction id of the previous owner, or -1 when it has never changed hands. Writable - it is a plain record with nothing derived from it - but it only rewrites history; `changeOwner` performs a real handover and sets this as a side effect. |
| `priestsInRecruitmentQueue` | `int`<br />read/write | How many priests are in the recruitment queue. Counted, not stored. Writing a smaller number cancels that many; a larger one is refused - see `spiesInRecruitmentQueue`. |
| `publicHealth` | `int`<br />read/write | Not a separate value any more - reads 100 and the write is refused. Health is a public-order and growth pip now, computed from buildings. |
| `PublicOrder` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrder`. |
| `PublicOrderBesieged` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderBesieged`. |
| `PublicOrderBlockaded` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderBlockaded`. |
| `PublicOrderBuildingsEntertainment` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderBuildingsEntertainment`. |
| `PublicOrderCulturalUnrest` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderCulturalUnrest`. |
| `PublicOrderDistanceToCapital` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderDistanceToCapital`. |
| `PublicOrderEntertainment` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderEntertainment`. |
| `PublicOrderExcommunication` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderExcommunication`. |
| `PublicOrderFear` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderFear`. |
| `PublicOrderGarrison` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderGarrison`. |
| `PublicOrderGlory` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderGlory`. |
| `PublicOrderGovernorInfluence` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderGovernorInfluence`. |
| `PublicOrderHealth` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderHealth`. |
| `PublicOrderLaw` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderLaw`. |
| `PublicOrderNoGovernance` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderNoGovernance`. |
| `PublicOrderPopulationBoom` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderPopulationBoom`. |
| `PublicOrderSqualor` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderSqualor`. |
| `PublicOrderTaxBonus` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderTaxBonus`. |
| `PublicOrderTaxPenalty` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderTaxPenalty`. |
| `PublicOrderTriumph` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderTriumph`. |
| `PublicOrderUnrest` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.PublicOrderUnrest`. |
| `readyToSurrender` | `bool`<br />read/write | Whether the settlement will give up if the siege continues. |
| `rebelEntry` | `rebelFaction?`<br />read/write | The descr_rebel_factions entry this settlement revolts to - which band of rebels takes it and which unit types their garrison is raised from. Nil until it has one. Writing it leaves `subFactionID` alone, which is the same value read as an index; the two rows are the same field seen as an object and as a number. |
| `rebelFactionChance` | `int`<br />read/write | The settlement's rebelliousness, which feeds the revolt roll. |
| `recruitmentCapabilityNum` | `int`<br />read-only | How many pooled-unit recruitment capabilities this settlement has. Medieval II only; reads 0 in Rome, which has no recruitment pooling. |
| `RecruitmentExpense` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.RecruitmentExpense`. |
| `recruitmentPoolCount` | `int`<br />read/write | How many pooled-unit entries this settlement has banked. Writable to 0 only, which empties the pools the way a capture does - a pool entry is keyed by unit type, so adding one needs the unit and goes through `settlementRecruitmentPool.availablePool`. Medieval II only - Rome reads 0. |
| `regionID` | `int`<br />read/write | The region this settlement sits in. Read-only - the write is refused: the region holds the back-pointer and rewriting one side leaves both wrong. |
| `regionNumber` | `int`<br />read/write | Historical spelling of `regionID` - the same field and the same refused write. Kept for compatibility with scripts written against older versions. |
| `resourcesNum` | `int`<br />read/write | How many trade resources the settlement collects. The write is refused: a resource is a strat-map object on a tile, so it has to be named - attach or detach it from the resource itself. |
| `salliedOut` | `bool`<br />read/write | Whether the garrison has already sallied this turn. |
| `savedData` | `table?`<br />read/write | A script table of your own, one per settlement, that survives save and load. Reading it hands back the LIVE table - write into it and the writes are in the save; there is nothing to assign back. Assigning a table replaces the contents wholesale and assigning nil clears them. It is addressed by the settlement's region, so it follows the settlement through a rename and through a change of owner. Reads nil outside a campaign, and while a save is being written it will not create a table that was never used. |
| `scriptRebel` | `int`<br />read/write | Non-zero schedules a scripted rebellion at the next insurrection check. Setting it back to zero is refused: the settlement can raise the request but publishes nothing that withdraws it - only the insurrection check itself clears the flag. |
| `settlementStats` | `settlementStats`<br />read-only | This turn's growth, order and money breakdown - 53 numbers. A SNAPSHOT: the engine recomputes all of it every turn, so a write is refused with a diagnostic naming the key. The one exception is `population`, which is performed for real (and is the same write as `settlementStruct.populationSize`). ⚠ `pairs()` over this table yields nothing - it is a proxy table and this LuaJIT has no 5.2 `__pairs` hook. Index it by name; the keys are listed under `settlementStats`. |
| `settlementStatsLastTurn` | `settlementStats`<br />read-only | The same 53 numbers as they were last turn. Fully read-only - it is history. Same proxy, so `pairs()` yields nothing here either. |
| `settlementTaxLevel` | `int`<br />read/write | 0 low, 1 normal, 2 high, 3 extortionate. Writing re-runs the mechanics so the order and growth pips follow. |
| `siegeAttritionMultiplier` (M2EX only) | `float`<br />read/write | Scale the native per-turn siege garrison casualty percentage, 0..1. Zero disables it, 1 is native. Does not disable surrender, combat or other losses. Transient: reapply on load. |
| `siegeCasualties` | `int`<br />read/write | Civilians lost to the current siege. |
| `siegeDuration` | `int`<br />read/write | Turns the current siege has lasted. |
| `siegeHoldoutTurns` | `int`<br />read/write | Nominal holdout from settlement level, walls, governor piety, plague and food_reserves, or holdoutTurnsOverride on M2. Direct writes are refused. The same value as maxHoldoutTurns. |
| `siegesNum` | `int`<br />read/write | How many armies are besieging this settlement. The write is refused: a siege slot is a whole siege - a besieging army, a back pointer and an engine build queue - so start or break one from the besieging army instead. |
| `siegeTurnsRemaining` (M2EX only) | `int`<br />read-only | Remaining turns of the active siege, as shown by the native UI. |
| `spiesInRecruitmentQueue` | `int`<br />read/write | How many spies are in the recruitment queue. Counted from the queue itself, so it cannot drift from it. Writing a SMALLER number cancels that many of them, newest first, refunding each; a larger one is refused because queueing an agent needs a properly costed recruitment item. |
| `subFactionID` | `int`<br />read/write | The descr_rebel_factions index this settlement revolts to, or -1 when it has none. The same field `rebelEntry` hands back as an object - REBEL_FACTION_DESCRIPTION::m_index IS this index. Writing a valid index moves the settlement to that entry and leaves the sub-faction TYPE alone; writing anything negative clears it. |
| `takenByCrusade` | `crusadeStruct?`<br />read/write | The crusade that took this settlement, or nil. A settlement taken by a JIHAD reads nil - the engine hangs both off one pointer, so this tests the type. Writable: the swap moves the residence's listener registration with it, so it stops hearing from the old crusade and starts hearing from the new one. nil clears it, which is the state the crusade ending leaves behind. Medieval II only. |
| `TaxesIncome` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.TaxesIncome`. |
| `timeSinceLastRebellion` | `int`<br />read/write | Turns since this settlement last revolted; the revolt frequency limiter reads it. |
| `TotalIncomeWithoutAdmin` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.TotalIncomeWithoutAdmin`. |
| `TradeIncome` | `int`<br />read-only | Historical: this used to be a field of `settlementStruct` and now lives on `settlementStats`. Kept for compatibility with scripts written against older versions. The same number as `settlementStats.TradeIncome`. |
| `turmoil` | `int`<br />read/write | Extra turns of unrest, the same counter the `add_settlement_turmoil` campaign-script command adds to. Medieval II only; reads 0 in Rome. |
| `turnsOwned` | `int`<br />read/write | Turns the current owner has held it. Several unrest and revolt calculations read it. |
| `turnsSieged` | `int`<br />read/write | The same value as `siegeDuration` - both names address one value. Kept for compatibility with scripts written against older versions. |
| `unitInQueueCount` | `int`<br />read-only | How many items are in the recruitment queue. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `int`<br />read/write | The settlement's strat-map tile x. Read-only - the write is refused, and it is the single-axis shape that makes it impossible: writing x and then y would walk the settlement through the tile in between, re-stamping its road terminus, rally point, area of influence and region binding on a tile nobody asked for. There is no atomic move call to offer instead yet. |
| `yCoord` | `int`<br />read/write | The settlement's strat-map tile y. Same caveat as `xCoord`. |
| `yearFounded` | `int`<br />read/write | The year this settlement was founded. |

## Methods

### buildingPresent

```
settlementStruct:buildingPresent(buildingName: string) -> building?
```

The settlement's building of a chain, or nil. ⚠ Despite the name, this hands back the building itself, not a boolean.

| Parameter | Type | Description |
| --- | --- | --- |
| `buildingName` | `string` | the chain, e.g. "hinterland_roads". |

**Returns** `building?`

### buildingPresentMinLevel

```
settlementStruct:buildingPresentMinLevel(buildingLevelName: string, exact: bool) -> bool
```

Whether the settlement has a building at (or above) a named level.

| Parameter | Type | Description |
| --- | --- | --- |
| `buildingLevelName` | `string` | e.g. "paved_roads". |
| `exact` | `bool` | true = exactly that level, false = that level or better. |

**Returns** `bool`

### canConstructBuilding

```
settlementStruct:canConstructBuilding(entry: edbEntry, level: int) -> bool
```

Whether this settlement satisfies a building level's build guard - the condition block in export_descr_buildings, not affordability.

| Parameter | Type | Description |
| --- | --- | --- |
| `entry` | `edbEntry` |  |
| `level` | `int` | level index within that record. |

**Returns** `bool`

### changeOwner

```
settlementStruct:changeOwner(newOwner: factionStruct, convertGarrison: bool) -> bool
```

Hand the settlement to another faction. Same path as writing `ownerFaction`.

| Parameter | Type | Description |
| --- | --- | --- |
| `newOwner` | `factionStruct` |  |
| `convertGarrison` | `bool` | accepted; the garrison is evacuated either way and the difference is logged. |

**Returns** `bool` — false for a null or unchanged faction.

### changeSettlementName

```
settlementStruct:changeSettlementName(newName: string) -> bool
```

**Deprecated.** localizedName

Historical: set the settlement's displayed name - the same write as assigning `localizedName`. Kept for compatibility with scripts written against older versions.

| Parameter | Type | Description |
| --- | --- | --- |
| `newName` | `string` | The new displayed name. |

**Returns** `bool` — False for a stale settlement.

### createArmyInSettlement

```
settlementStruct:createArmyInSettlement() -> armyStruct?
```

Create the garrison stack for an empty settlement, so units can be put in it. Hands back the existing one if there already is one - a residence has exactly one army object.

**Returns** `armyStruct?` — nil when creation failed.

### createBuilding

```
settlementStruct:createBuilding(buildingLevelName: string) -> building?
```

Create a building at an export_descr_buildings LEVEL, complete, right now - the same thing the construction system does when a queued item reaches 100%. The settlement's cached capabilities are recomputed afterwards. Refused when the settlement already has a building of that chain: one per chain is a structural invariant, not a gameplay rule.

| Parameter | Type | Description |
| --- | --- | --- |
| `buildingLevelName` | `string` | e.g. "wooden_pallisade". |

**Returns** `building?` — nil for an unknown level or a duplicate chain.

### createPort

```
settlementStruct:createPort(xCoord: int, yCoord: int, recalculate: bool) -> bool
```

Give the settlement a port. ⚠ the coordinates are accepted and IGNORED: the engine's create_port picks the coastal tile from the settlement's own region, and pointing it somewhere else would put the dock in the wrong region. Hands back whether the port was built, not the port itself.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` | accepted and ignored. |
| `yCoord` | `int` | accepted and ignored. |
| `recalculate` | `bool` | re-run the settlement's economy afterwards. |

**Returns** `bool` — false when it already has one, or creation failed.

### destroyBuilding

```
settlementStruct:destroyBuilding(typeName: string, isReturnMoney: bool) -> bool
```

Destroy the settlement's building of a CHAIN, clearing the queue entries that referenced it.

| Parameter | Type | Description |
| --- | --- | --- |
| `typeName` | `string` | the building chain, e.g. "core_building". |
| `isReturnMoney` | `bool` | credit the owner as a manual demolition does. |

**Returns** `bool` — false for an unknown chain.

### getAgentCapability

```
settlementStruct:getAgentCapability(agentType: int) -> settlementCapability?
```

The recruitment capability for one agent type, as `{value, bonus}`. Slots are 0 spy, 1 assassin, 2 diplomat, 3 admiral, 4 merchant, 5 priest. ⚠ Slot 3 is the ADMIRAL, not the princess - older documentation says otherwise.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` |  |

**Returns** `settlementCapability?`

### getAgentLimitCapability

```
settlementStruct:getAgentLimitCapability(agentType: int) -> settlementCapability?
```

⚠ The name is a misnomer: this returns the agent RECRUITMENT capability, not the limit. Kept for compatibility with scripts written against older versions, which are calibrated against it. The Squirrel API's `agentLimit` is the real one.

| Parameter | Type | Description |
| --- | --- | --- |
| `agentType` | `int` |  |

**Returns** `settlementCapability?`

### getBuilding

```
settlementStruct:getBuilding(number: int) -> building?
```

A building by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `number` | `int` | 0 .. buildingsNum-1. |

**Returns** `building?` — nil when out of range.

### getBuildingUpkeep

```
settlementStruct:getBuildingUpkeep() -> int
```

Current building maintenance per turn. Medieval II only; 0 on Rome.

**Returns** `int`

### getCharacter

```
settlementStruct:getCharacter(index: int) -> character?
```

A character inside the settlement by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. characterCount-1. |

**Returns** `character?` — nil when out of range.

### getConstructionOptions

```
settlementStruct:getConstructionOptions() -> constructionOptions?
```

What this settlement could start building right now. The returned table carries `buildingNum`, `totalCost`, `totalTime` and `getConstructionOption(index)`, 0-based. Each option is a `buildingInQueue` table with an `addBuildingToQueue()`.

**Returns** `constructionOptions?` — nil for a stale settlement.

### getFortificationLevel

```
settlementStruct:getFortificationLevel() -> int
```

The settlement's current wall tier.

**Returns** `int`

### getGuildResourceAvailable

```
settlementStruct:getGuildResourceAvailable(guildId: int) -> int
```

Standing with one guild, less outstanding guild offers. Medieval II only; 0 on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `guildId` | `int` |  |

**Returns** `int`

### getGuildResourceCost

```
settlementStruct:getGuildResourceCost(guildId: int, level: int, resourceId: int) -> int
```

What a guild building level costs in standing with one guild. Medieval II only; -1 on Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `guildId` | `int` | Whose building. |
| `level` | `int` | Building level, 0-based. |
| `resourceId` | `int` | The guild whose standing is spent. |

**Returns** `int` — 0 when that guild is not part of the cost, -1 on invalid input.

### getGuildStanding

```
settlementStruct:getGuildStanding(guild_id: int) -> int
```

This settlement's standing points with one guild. Medieval II only; reads 0 in Rome, which has no guilds.

| Parameter | Type | Description |
| --- | --- | --- |
| `guild_id` | `int` | descr_guilds order, from 0. |

**Returns** `int`

### getRecruitmentCapability

```
settlementStruct:getRecruitmentCapability(index: int) -> recruitmentCapability?
```

One pooled-unit recruitment capability - the recruit_pool line - as a read-only table. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. recruitmentCapabilityNum-1. |

**Returns** `recruitmentCapability?`

### getRecruitmentOptions

```
settlementStruct:getRecruitmentOptions() -> recruitmentOptions?
```

What this settlement could recruit right now. `unitNum`, `totalCost`, `totalTime` and `getRecruitmentOption(index)`, 0-based. Each option is a `unitInQueue` table with an `addUnitToQueue()`.

**Returns** `recruitmentOptions?` — nil for a stale settlement.

### getReligion

```
settlementStruct:getReligion(religionID: int) -> float?
```

The share of the population following one religion, 0.0 to 1.0. In Medieval II this is the REGION's histogram, which is where the settlement's own pips are copied from; in Rome it is the settlement's belief profile.

| Parameter | Type | Description |
| --- | --- | --- |
| `religionID` | `int` | descr_religions order, from 0. |

**Returns** `float?` — nil for an unknown religion.

### getResource

```
settlementStruct:getResource(number: int) -> tradeResource?
```

A trade resource this settlement collects, by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `number` | `int` | 0 .. resourcesNum-1. |

**Returns** `tradeResource?` — nil when the index is out of range.

### getSettlementCapability

```
settlementStruct:getSettlementCapability(capabilityType: int) -> settlementCapability?
```

One of the settlement's capability values as a `{value, bonus}` table. The settlement's cached capabilities plus the governor's, which is the set the settlement scroll shows.

| Parameter | Type | Description |
| --- | --- | --- |
| `capabilityType` | `int` | a buildingCapability enum value. |

**Returns** `settlementCapability?` — nil for an out-of-range type.

### getSettlementRecruitmentPool

```
settlementStruct:getSettlementRecruitmentPool(index: int) -> settlementRecruitmentPool?
```

One banked recruitment pool entry as a read-only table (`eduIndex`, `availablePool`), plus a `setAvailablePool(value)` that performs the write. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. recruitmentPoolCount-1. |

**Returns** `settlementRecruitmentPool?`

### getSiege

```
settlementStruct:getSiege(siegeIdx: int) -> armyStruct?
```

One of the sieges on this settlement, by index, 0-based. Every siege value lives on `armyStruct`, so what comes back is the besieging stack: `sett:getSiege(0).siegeTurns` reads the siege's turn count.

| Parameter | Type | Description |
| --- | --- | --- |
| `siegeIdx` | `int` | 0 .. siegesNum-1. |

**Returns** `armyStruct?` — nil when the index is out of range.

### getUnitInQueue

```
settlementStruct:getUnitInQueue(index: int) -> unitInQueue?
```

An item in the recruitment queue, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. unitInQueueCount-1. |

**Returns** `unitInQueue?` — nil when out of range.

### setGuildStanding

```
settlementStruct:setGuildStanding(guild_id: int, standing: int) -> bool
```

Set (not add) this settlement's standing with one guild. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `guild_id` | `int` |  |
| `standing` | `int` |  |

**Returns** `bool`

### setReligion

```
settlementStruct:setReligion(religionID: int, religionValue: float) -> bool
```

Set one religion's share. The rest of the histogram is rescaled so it still sums to 1 - every reader assumes that - and the settlement's mechanics are recalculated. Both ports: the write lands on the REGION's histogram, which is the durable state the settlement's own pips are derived from. In Rome the settlement's derived copy is stepped toward the region's over a turn rather than snapped to it, so a read straight back may not match exactly.

| Parameter | Type | Description |
| --- | --- | --- |
| `religionID` | `int` |  |
| `religionValue` | `float` | 0.0 to 1.0. |

**Returns** `bool` — whether it was applied.

### upgrade

```
settlementStruct:upgrade() -> bool
```

Upgrade the settlement one level through the real path. Returns false when the culture's maximum level stops it.

**Returns** `bool`
