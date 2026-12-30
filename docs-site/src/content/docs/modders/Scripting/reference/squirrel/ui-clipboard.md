---
title: "UI.clipboard"
description: "The Windows clipboard, as UTF-8 text."
slug: modders/scripting/reference/squirrel/ui-clipboard
titleCaseHeadings: false
---

The Windows clipboard, as UTF-8 text.

## Functions

### get

```
UI.clipboard.get() -> string
```

The clipboard's text as UTF-8.

**Returns** `string` — Clipboard text, or "".

### set

```
UI.clipboard.set() -> bool
```

Publish UTF-8 text to the clipboard.

**Returns** `bool` — True when it was published.
