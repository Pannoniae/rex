---
title: "mapImages"
description: "Script-created strategy-map overlays."
slug: modders/scripting/reference/squirrel/mapimages
titleCaseHeadings: false
---

Script-created strategy-map overlays. An overlay is one colour per map TILE; `makeTexture` is what turns it into something drawable.

## Functions

### create

```
mapImages.create() -> MapImage?
```

Create an overlay sized to the strategy map that is currently open.

**Returns** `MapImage?` — null when no campaign is running, or when 256 overlays are already live and none has been released.

### liveCount

```
mapImages.liveCount() -> int
```

How many overlays exist right now. A leak check: this should be a small constant, not a number that climbs with the turn counter.

**Returns** `int`
