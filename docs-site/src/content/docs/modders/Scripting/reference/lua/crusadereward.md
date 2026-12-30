---
title: "crusadeReward"
description: "What one faction gets for winning a crusade or jihad."
slug: modders/scripting/reference/lua/crusadereward
titleCaseHeadings: false
---

What one faction gets for winning a crusade or jihad. A live view: assigning to `money` or `experience` writes through to the holy war it came from.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `experience` | `int`<br />read/write | ⚠ The name is a misnomer: this is how many of the faction's units get the experience bonus - a unit COUNT, not a chevron level. Kept for compatibility with scripts written against older versions. |
| `money` | `int`<br />read/write | Denari the faction is paid when the holy war succeeds. |
