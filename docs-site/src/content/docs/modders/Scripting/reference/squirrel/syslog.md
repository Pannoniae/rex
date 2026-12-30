---
title: "syslog"
description: "The engine log as a live stream - the same lines system.log.txt gets, tapped where they are written rather than read back off disk."
slug: modders/scripting/reference/squirrel/syslog
titleCaseHeadings: false
---

The engine log as a live stream - the same lines system.log.txt gets, tapped where they are written rather than read back off disk. start() seeds from the tail of the existing file so you keep the startup history, then goes live; poll() drains what has arrived since. Capture stays live: over 2000 lines/second it throttles (drops the rest of that second, then recovers), and the buffer holds at most 50000 lines, dropping the oldest past that.

## Functions

### active

```
syslog.active() -> bool
```

Is capture running? Stays true until stop() - the rate/buffer limits throttle and ring rather than stopping it.

**Returns** `bool` — True while capturing.

### captured

```
syslog.captured() -> int
```

Lines taken since start().

**Returns** `int` — Lines captured.

### overflow

```
syslog.overflow() -> string|null
```

Legacy: capture no longer stops itself, so this is null unless a future hard stop sets a reason.

**Returns** `string|null` — The reason, or null.

### pending

```
syslog.pending() -> int
```

Lines waiting to be polled.

**Returns** `int` — Queue length.

### poll

```
syslog.poll() -> array
```

Take up to max buffered lines, oldest first, and remove them from the queue. Anything over max stays for the next call.

**Returns** `array` — The lines, as strings.

### start

```
syslog.start() -> bool
```

Begin capturing. Seeds the last 2000 lines (at most 512 KB) of system.log.txt first unless you pass false - a log that has grown to a gigabyte is read from its tail, never whole, and a seed that fails or takes too long is skipped rather than blocking. False means capture was already running.

**Returns** `bool` — True if this call started it.

### stop

```
syslog.stop()
```

Detach. Buffered lines stay readable.
