---
title: "campaignDb.display"
description: "Display rules from descr_campaign_db."
slug: modders/scripting/reference/squirrel/campaigndb-display
titleCaseHeadings: false
---

Display rules from descr_campaign_db. Values are live and are not saved; re-apply them after loading a campaign.

## Functions

### setShowSlaveReligion

```
campaignDb.display.setShowSlaveReligion(value: bool) -> bool
```

Show or hide the rebels' religion in the settlement panel's religion breakdown.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened; false on Rome.

### showSlaveReligion

```
campaignDb.display.showSlaveReligion() -> bool
```

Whether the settlement panel's religion breakdown lists the rebels' religion.

**Returns** `bool` — The current value.
