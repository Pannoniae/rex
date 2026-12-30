---
title: "UI.GroupFlag"
description: "Group config flags for UI.beginGroup(flags)."
slug: modders/scripting/reference/squirrel/ui-groupflag
titleCaseHeadings: false
---

Group config flags for UI.beginGroup(flags).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `layout` | `int`<br />constant | The group OWNS its members and lays them out itself, then occupies ONE box in the enclosing flow - so UI.sameLine() after endGroup() puts the next widget beside the WHOLE group instead of beside its last row, and an opacity or a transform on the group is one subtree effect rather than a per-member one that double-blends where two members overlap. |
