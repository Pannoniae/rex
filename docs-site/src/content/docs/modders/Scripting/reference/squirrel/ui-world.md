---
title: "UI.world"
description: "Images drawn into the campaign map itself - camera-facing, sized in world units, and hidden behind the terrain and the models like anything else out there."
slug: modders/scripting/reference/squirrel/ui-world
titleCaseHeadings: false
---

Images drawn into the campaign map itself - camera-facing, sized in world units, and hidden behind the terrain and the models like anything else out there.

## Functions

### drawImage

```
UI.world.drawImage() -> bool
```

Draw a loaded image as a camera-facing quad standing in the world. w and h are the quad's size in world units - one unit is one tile - so it shrinks with distance and is hidden by anything in front of it. x and y are map tiles and take fractions; z is height above the ground. Queued for this frame only, so call it again next frame.

**Returns** `bool` — True when it was queued.
