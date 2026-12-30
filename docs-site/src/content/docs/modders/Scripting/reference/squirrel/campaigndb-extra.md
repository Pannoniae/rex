---
title: "campaignDb.extra"
description: "41 further settings from the same file."
slug: modders/scripting/reference/squirrel/campaigndb-extra
titleCaseHeadings: false
---

41 further settings from the same file. Every one is a live database value: a write takes effect at the next read, and nothing caches any of them. NOT saved - re-apply after a load.

## Functions

### addInitialWithCaps

```
campaignDb.extra.addInitialWithCaps() -> bool
```

Grant a pool its initial stock when the capping building appears.

**Returns** `bool` — The current value.

### agentsCanHide

```
campaignDb.extra.agentsCanHide() -> bool
```

Agents may hide from enemy detection.

**Returns** `bool` — The current value.

### allowResourceForts

```
campaignDb.extra.allowResourceForts() -> bool
```

The AI may build forts on resource tiles.

**Returns** `bool` — The current value.

### alternativeReligiousUnrest

```
campaignDb.extra.alternativeReligiousUnrest() -> bool
```

Use the alternative religious-unrest formula.

**Returns** `bool` — The current value.

### altSettOrderColors

```
campaignDb.extra.altSettOrderColors() -> bool
```

Use the alternative public-order colour ramp on the settlement panel.

**Returns** `bool` — The current value.

### bribeToFamilyTree

```
campaignDb.extra.bribeToFamilyTree() -> bool
```

A bribed family member joins the briber's family tree instead of becoming a captain.

**Returns** `bool` — The current value.

### captiveRansomForSlave

```
campaignDb.extra.captiveRansomForSlave() -> bool
```

The rebel / slave faction may ransom captives.

**Returns** `bool` — The current value.

### chivalryDisplayThreshold

```
campaignDb.extra.chivalryDisplayThreshold() -> int
```

How far a chivalry score has to be from zero before the UI labels the character.

**Returns** `int` — The current value.

### clearPoolsWithCaps

```
campaignDb.extra.clearPoolsWithCaps() -> bool
```

Clear a recruitment pool when the settlement loses the building that capped it.

**Returns** `bool` — The current value.

### denounceChanceMin

```
campaignDb.extra.denounceChanceMin() -> int
```

Floor, in percent, on a denounce attempt's success chance.

**Returns** `int` — The current value.

### enableBananaRepublicCheat

```
campaignDb.extra.enableBananaRepublicCheat() -> bool
```

Enable the `bananarepublic` console cheat.

**Returns** `bool` — The current value.

### enableHotseatMessages

```
campaignDb.extra.enableHotseatMessages() -> bool
```

Show event messages in hotseat play.

**Returns** `bool` — The current value.

### enableUnitAccentOverrides

```
campaignDb.extra.enableUnitAccentOverrides() -> bool
```

Honour per-unit accent overrides in speech selection.

**Returns** `bool` — The current value.

### enemiesRejectGifts

```
campaignDb.extra.enemiesRejectGifts() -> bool
```

A faction at war refuses gifts outright.

**Returns** `bool` — The current value.

### forceClampToMax

```
campaignDb.extra.forceClampToMax() -> bool
```

Clamp a banked pool down when its maximum drops.

**Returns** `bool` — The current value.

### fortFortificationLevel

```
campaignDb.extra.fortFortificationLevel() -> int
```

The SETTLEMENT_FORTIFICATION_LEVEL a player-built fort gets.

**Returns** `int` — The current value.

### foundingConversionDefaultRate

```
campaignDb.extra.foundingConversionDefaultRate() -> float
```

Base conversion rate a region gets from the faction that founded its settlement.

**Returns** `float` — The current value.

### gateDefenceStrengthOilLevelModifier

```
campaignDb.extra.gateDefenceStrengthOilLevelModifier() -> float
```

Per-wall-level scale on a gate's boiling-oil strength in auto-resolve.

**Returns** `float` — The current value.

### governorConversionRateModifier

```
campaignDb.extra.governorConversionRateModifier() -> float
```

Piety multiplier in a governor's conversion contribution.

**Returns** `float` — The current value.

### governorConversionRateOffset

```
campaignDb.extra.governorConversionRateOffset() -> float
```

Flat term in a governor's conversion contribution.

**Returns** `float` — The current value.

### inquisitorCrtChanceMin

```
campaignDb.extra.inquisitorCrtChanceMin() -> float
```

Floor on an inquisitor's chance to condemn a target.

**Returns** `float` — The current value.

### inquisitorTargetCrusades

```
campaignDb.extra.inquisitorTargetCrusades() -> bool
```

Let inquisitors pick targets out of crusading armies.

**Returns** `bool` — The current value.

### inquisitorTargetHeirs

```
campaignDb.extra.inquisitorTargetHeirs() -> bool
```

Inquisitors may target faction heirs.

**Returns** `bool` — The current value.

### inquisitorTargetLeaders

```
campaignDb.extra.inquisitorTargetLeaders() -> bool
```

Inquisitors may target faction leaders.

**Returns** `bool` — The current value.

### keepOriginalHereticPortraits

```
campaignDb.extra.keepOriginalHereticPortraits() -> bool
```

A character who turns heretic keeps the portrait he had.

**Returns** `bool` — The current value.

### neighbourNormaliseWeight

```
campaignDb.extra.neighbourNormaliseWeight() -> float
```

How strongly neighbouring regions pull a region's religion towards theirs.

**Returns** `float` — The current value.

### noTowersOnlyForCastleLevel

```
campaignDb.extra.noTowersOnlyForCastleLevel() -> int
```

The SETTLEMENT_LEVEL from which a castle always has wall towers.

**Returns** `int` — The current value.

### ownerConversionDefaultRate

```
campaignDb.extra.ownerConversionDefaultRate() -> float
```

Base conversion rate a region gets from its current owner.

**Returns** `float` — The current value.

### recruitmentSortSimple

```
campaignDb.extra.recruitmentSortSimple() -> bool
```

Sort the recruitment list by the simple order rather than by category.

**Returns** `bool` — The current value.

### revoltAdditionalArmies

```
campaignDb.extra.revoltAdditionalArmies() -> bool
```

A revolt may spawn more than one stack.

**Returns** `bool` — The current value.

### revoltCrusadingArmies

```
campaignDb.extra.revoltCrusadingArmies() -> bool
```

Crusading armies can revolt.

**Returns** `bool` — The current value.

### separateGamesRaces

```
campaignDb.extra.separateGamesRaces() -> bool
```

Show games and races as two entries rather than one.

**Returns** `bool` — The current value.

### setAddInitialWithCaps

```
campaignDb.extra.setAddInitialWithCaps(value: bool) -> bool
```

Grant a pool its initial stock when the capping building appears.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setAgentsCanHide

```
campaignDb.extra.setAgentsCanHide(value: bool) -> bool
```

Agents may hide from enemy detection.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setAllowResourceForts

```
campaignDb.extra.setAllowResourceForts(value: bool) -> bool
```

The AI may build forts on resource tiles.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setAlternativeReligiousUnrest

```
campaignDb.extra.setAlternativeReligiousUnrest(value: bool) -> bool
```

Use the alternative religious-unrest formula.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setAltSettOrderColors

```
campaignDb.extra.setAltSettOrderColors(value: bool) -> bool
```

Use the alternative public-order colour ramp on the settlement panel.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setBribeToFamilyTree

```
campaignDb.extra.setBribeToFamilyTree(value: bool) -> bool
```

A bribed family member joins the briber's family tree instead of becoming a captain.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setCaptiveRansomForSlave

```
campaignDb.extra.setCaptiveRansomForSlave(value: bool) -> bool
```

The rebel / slave faction may ransom captives.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setChivalryDisplayThreshold

```
campaignDb.extra.setChivalryDisplayThreshold(value: int) -> bool
```

How far a chivalry score has to be from zero before the UI labels the character.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setClearPoolsWithCaps

```
campaignDb.extra.setClearPoolsWithCaps(value: bool) -> bool
```

Clear a recruitment pool when the settlement loses the building that capped it.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setDenounceChanceMin

```
campaignDb.extra.setDenounceChanceMin(value: int) -> bool
```

Floor, in percent, on a denounce attempt's success chance.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setEnableBananaRepublicCheat

```
campaignDb.extra.setEnableBananaRepublicCheat(value: bool) -> bool
```

Enable the `bananarepublic` console cheat.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setEnableHotseatMessages

```
campaignDb.extra.setEnableHotseatMessages(value: bool) -> bool
```

Show event messages in hotseat play.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setEnableUnitAccentOverrides

```
campaignDb.extra.setEnableUnitAccentOverrides(value: bool) -> bool
```

Honour per-unit accent overrides in speech selection.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setEnemiesRejectGifts

```
campaignDb.extra.setEnemiesRejectGifts(value: bool) -> bool
```

A faction at war refuses gifts outright.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setForceClampToMax

```
campaignDb.extra.setForceClampToMax(value: bool) -> bool
```

Clamp a banked pool down when its maximum drops.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setFortFortificationLevel

```
campaignDb.extra.setFortFortificationLevel(value: int) -> bool
```

The SETTLEMENT_FORTIFICATION_LEVEL a player-built fort gets.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setFoundingConversionDefaultRate

```
campaignDb.extra.setFoundingConversionDefaultRate(value: float) -> bool
```

Base conversion rate a region gets from the faction that founded its settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setGateDefenceStrengthOilLevelModifier

```
campaignDb.extra.setGateDefenceStrengthOilLevelModifier(value: float) -> bool
```

Per-wall-level scale on a gate's boiling-oil strength in auto-resolve.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setGovernorConversionRateModifier

```
campaignDb.extra.setGovernorConversionRateModifier(value: float) -> bool
```

Piety multiplier in a governor's conversion contribution.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setGovernorConversionRateOffset

```
campaignDb.extra.setGovernorConversionRateOffset(value: float) -> bool
```

Flat term in a governor's conversion contribution.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setInquisitorCrtChanceMin

```
campaignDb.extra.setInquisitorCrtChanceMin(value: float) -> bool
```

Floor on an inquisitor's chance to condemn a target.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setInquisitorTargetCrusades

```
campaignDb.extra.setInquisitorTargetCrusades(value: bool) -> bool
```

Let inquisitors pick targets out of crusading armies.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setInquisitorTargetHeirs

```
campaignDb.extra.setInquisitorTargetHeirs(value: bool) -> bool
```

Inquisitors may target faction heirs.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setInquisitorTargetLeaders

```
campaignDb.extra.setInquisitorTargetLeaders(value: bool) -> bool
```

Inquisitors may target faction leaders.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setKeepOriginalHereticPortraits

```
campaignDb.extra.setKeepOriginalHereticPortraits(value: bool) -> bool
```

A character who turns heretic keeps the portrait he had.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setNeighbourNormaliseWeight

```
campaignDb.extra.setNeighbourNormaliseWeight(value: float) -> bool
```

How strongly neighbouring regions pull a region's religion towards theirs.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setNoTowersOnlyForCastleLevel

```
campaignDb.extra.setNoTowersOnlyForCastleLevel(value: int) -> bool
```

The SETTLEMENT_LEVEL from which a castle always has wall towers.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setOwnerConversionDefaultRate

```
campaignDb.extra.setOwnerConversionDefaultRate(value: float) -> bool
```

Base conversion rate a region gets from its current owner.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setRecruitmentSortSimple

```
campaignDb.extra.setRecruitmentSortSimple(value: bool) -> bool
```

Sort the recruitment list by the simple order rather than by category.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setRevoltAdditionalArmies

```
campaignDb.extra.setRevoltAdditionalArmies(value: bool) -> bool
```

A revolt may spawn more than one stack.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setRevoltCrusadingArmies

```
campaignDb.extra.setRevoltCrusadingArmies(value: bool) -> bool
```

Crusading armies can revolt.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setSeparateGamesRaces

```
campaignDb.extra.setSeparateGamesRaces(value: bool) -> bool
```

Show games and races as two entries rather than one.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setSettDefenceStrengthNumDefaultAttacks

```
campaignDb.extra.setSettDefenceStrengthNumDefaultAttacks(value: int) -> bool
```

How many default defensive attacks a settlement makes in auto-resolve.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setSiegeGearRequiredForCastleLevel

```
campaignDb.extra.setSiegeGearRequiredForCastleLevel(value: int) -> bool
```

The SETTLEMENT_LEVEL from which a castle cannot be assaulted without siege gear.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setSpyConversionRateForeignModifier

```
campaignDb.extra.setSpyConversionRateForeignModifier(value: float) -> bool
```

Multiplier on a spy's conversion contribution in a foreign region.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setSpyConversionRateModifier

```
campaignDb.extra.setSpyConversionRateModifier(value: float) -> bool
```

Multiplier on a spy's conversion contribution in a friendly region.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setSpyConversionRateOffset

```
campaignDb.extra.setSpyConversionRateOffset(value: float) -> bool
```

Flat term in a spy's conversion contribution.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setSpyRescaleChance

```
campaignDb.extra.setSpyRescaleChance(value: bool) -> bool
```

Rescale a spy's success chance across the min / max band instead of clamping to it.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setSwitchableDefenceExposed

```
campaignDb.extra.setSwitchableDefenceExposed(value: bool) -> bool
```

Auto-resolve lets a settlement switch between exposed and protected defence.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### settDefenceStrengthNumDefaultAttacks

```
campaignDb.extra.settDefenceStrengthNumDefaultAttacks() -> int
```

How many default defensive attacks a settlement makes in auto-resolve.

**Returns** `int` — The current value.

### setUseBalanceOwed

```
campaignDb.extra.setUseBalanceOwed(value: bool) -> bool
```

Diplomacy tracks a running balance owed rather than settling each deal outright.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setWitchConversionRateModifier

```
campaignDb.extra.setWitchConversionRateModifier(value: float) -> bool
```

Multiplier on a witch's religious conversion rate.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### siegeGearRequiredForCastleLevel

```
campaignDb.extra.siegeGearRequiredForCastleLevel() -> int
```

The SETTLEMENT_LEVEL from which a castle cannot be assaulted without siege gear.

**Returns** `int` — The current value.

### spyConversionRateForeignModifier

```
campaignDb.extra.spyConversionRateForeignModifier() -> float
```

Multiplier on a spy's conversion contribution in a foreign region.

**Returns** `float` — The current value.

### spyConversionRateModifier

```
campaignDb.extra.spyConversionRateModifier() -> float
```

Multiplier on a spy's conversion contribution in a friendly region.

**Returns** `float` — The current value.

### spyConversionRateOffset

```
campaignDb.extra.spyConversionRateOffset() -> float
```

Flat term in a spy's conversion contribution.

**Returns** `float` — The current value.

### spyRescaleChance

```
campaignDb.extra.spyRescaleChance() -> bool
```

Rescale a spy's success chance across the min / max band instead of clamping to it.

**Returns** `bool` — The current value.

### switchableDefenceExposed

```
campaignDb.extra.switchableDefenceExposed() -> bool
```

Auto-resolve lets a settlement switch between exposed and protected defence.

**Returns** `bool` — The current value.

### useBalanceOwed

```
campaignDb.extra.useBalanceOwed() -> bool
```

Diplomacy tracks a running balance owed rather than settling each deal outright.

**Returns** `bool` — The current value.

### witchConversionRateModifier

```
campaignDb.extra.witchConversionRateModifier() -> float
```

Multiplier on a witch's religious conversion rate.

**Returns** `float` — The current value.
