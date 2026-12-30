---
title: Religion affinity (descr_religions.txt)
description: Let some religions bother a ruler less than others in M2EX.
---

**M2EX only.** Normally every religion other than the ruler's causes the same religious unrest. The `religion_affinity` block lets a mod change that, so a close religion causes less unrest than a distant one.

This guide is based on the one Ousiarch wrote for the feature.

## The block

Add it to `data/descr_religions.txt`, **after** the `religions` block:

```
religion_affinity
{
    catholic   0.5   orthodox, jacobite
    catholic   1.5   armenian, melkite
    orthodox   0.5   catholic
    islam      1.25  catholic, orthodox
}
```

Each line has three parts:

| Part | What it is |
|---|---|
| Ruler's religion | The religion of the faction that owns the settlement. |
| Factor | 0 or more. 1.0 is the original, lower is less unrest, higher is more, and 0 is none at all. |
| Other religions | One or more religions that get this factor. Commas are optional. |

- Use as many lines per ruler's religion as you need.
- Lines work one way. `catholic 0.5 orthodox` doesn't change how orthodox rulers see catholics.
- Pairs you don't list keep 1.0.
- Use the names from the `religions` block.

## How it changes unrest

When less than 95% of the people share the ruler's religion, the game turns the rest into religious unrest. With this block, each religion's share is first multiplied by its factor.

For example, a catholic ruler owns a settlement that is 60% catholic, 30% orthodox and 10% armenian. With the block above:

| | Counts towards unrest |
|---|---|
| Original | 30% + 10% = **40%** |
| With the block | 30% x 0.5 + 10% x 1.5 = **30%** |

The factors also work with `ALTERNATIVE_RELIGIOUS_UNREST` in the campaign settings.

## Mistakes

These stop the game from loading, and `system.log.txt` names the line:

- a religion that isn't in the `religions` block
- a religion paired with itself
- a factor that isn't a number of 0 or more
- a line with fewer than three parts
- the block placed before the `religions` block

If a pair is listed twice, the log warns you and the last one counts. When all is well, the log says `religion_affinity: N pairs loaded`.

Saves aren't affected, because the factors are read each time the game loads. Older versions of M2EX don't know the block and refuse to load it.
