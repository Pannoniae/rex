---
title: "ui.time"
description: "The UI's frame clock: real time, the clock the input timing (key repeat, double-click) runs on."
slug: modders/scripting/reference/squirrel/ui-time-namespace-lc
titleCaseHeadings: false
---

The UI's frame clock: real time, the clock the input timing (key repeat, double-click) runs on.

## Functions

### delta

```
ui.time.delta() -> float
```

Seconds the last frame took, clamped to 0.001 - 0.25 so a load pause cannot make one frame huge.

**Returns** `float` — Frame time in seconds.

### fps

```
ui.time.fps() -> float
```

Frames per second, averaged over the last 120 frames.

**Returns** `float` — Averaged frames per second.

### ms

```
ui.time.ms() -> int
```

Whole milliseconds since the clock's first frame, the same for every read in one frame. A duration is the difference of two reads.

**Returns** `int` — Milliseconds.
