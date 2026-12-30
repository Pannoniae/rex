---
title: "scripting"
description: "Information about the engine and the scripting API itself."
slug: modders/scripting/reference/squirrel/scripting
titleCaseHeadings: false
---

Information about the engine and the scripting API itself. Available in every phase, before any game exists.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `devBuild` | `bool`<br />constant | True in a developer build, false in a shipped (FINAL_RELEASE) one. Fixed for the life of the process. Use it to load a module only while developing. |
| `scriptConsole` | `bool`<br />constant | The player's console preference (`game.script_console` in medieval2.preference.cfg, `SCRIPT_CONSOLE` in Rome's preferences). True asks for a console made by a script, false for the native one. The shipped scripts have no console of their own, so the native one keeps the console key unless a mod adds one and checks this. Read when scripts start; a change applies on restart. |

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

### listModules

```
scripting.listModules(prefix: string) -> array
```

Every module one level under a require prefix, as require names, sorted. Takes and returns require names rather than paths, so the result goes straight back into require. `mods/x.nut` answers as "mods.x"; a `mods/x/` folder answers as "mods.x.main" and only when it holds a main.nut, so the helpers a mod requires for itself are never offered as entries. Reads the VFS, so a mod works packed or loose, and the prefix cannot climb out of the script root.

| Parameter | Type | Description |
| --- | --- | --- |
| `prefix` | `string` | A require prefix, e.g. "mods". |

**Returns** `array` — Require names, as strings.

### port

```
scripting.port() -> string
```

Which game this is. A mod that supports both has to branch somewhere; branch on this rather than on whether some accessor happens to exist.

**Returns** `string` — "medieval2" or "romans".

### setTextTable

```
scripting.setTextTable(key: string, value: string, table: int) -> bool
```

Rewrite an EXISTING key in any localisation table, in memory, for the rest of the session. Not saved: re-apply on load. An unknown key is refused rather than added.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |
| `value` | `string` | The new text. |
| `table` | `int` | A StringTable.* id. |

**Returns** `bool` — True when the key existed and was rewritten.

### textTable

```
scripting.textTable(key: string, table: int) -> string
```

Look a key up in any localisation table - the generic form of game.text / game.stratText. Pass a StringTable.* id. A table this game does not have reads empty.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The key. |
| `table` | `int` | A StringTable.* id. |

**Returns** `string` — The text, or an empty string.
