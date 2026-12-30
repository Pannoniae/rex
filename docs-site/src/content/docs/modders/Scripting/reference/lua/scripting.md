---
title: "scripting"
description: "Information about the engine and the scripting API itself."
slug: modders/scripting/reference/lua/scripting
titleCaseHeadings: false
---

Information about the engine and the scripting API itself. Available in every phase, before any game exists.

## Functions

### apiVersion

```
scripting.apiVersion() -> int
```

The scripting API version this build presents. Bumped when a published name changes meaning, never for additions.

**Returns** `int` — Monotonically increasing API version.

### engineVersion

```
scripting.engineVersion() -> string
```

The build identifier of the running engine. Free-form; useful in a bug report, not something to parse.

**Returns** `string` — Build watermark, e.g. "development x64 a1b2c3d".

### port

```
scripting.port() -> string
```

Which game this is. A mod that supports both has to branch somewhere; branch on this rather than on whether some accessor happens to exist.

**Returns** `string` — "medieval2" or "romans".
