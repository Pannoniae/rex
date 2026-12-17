---
title: Naval recruitment
description: Ships train in their own naval queue in REX and M2EX, next to the land units, and blockades can slow ship building and raid sea trade.
---

In REX and M2EX, a port settlement builds its ships in a separate **naval queue**, next to the units in its normal recruitment queue. A settlement can train soldiers and build ships at the same time, and the computer-run factions do the same.

## The Naval tab

The settlement scroll has a **Naval** tab between **Recruitment** and **Repair**:

- Ships are listed on the Naval tab, and no longer on the Recruitment tab.
- The Naval tab shows the naval queue: its ships, how many turns each needs, and lets you remove and reorder them.
- Retraining (refitting) ships also goes into the naval queue.
- The tab is greyed out when the settlement can't build ships.

Each queue has its own length limit and trains its own items every turn, so a long list of ships doesn't hold up your soldiers, and the other way round.

Saves from before the naval queue still load: ships waiting in the recruitment queue move into the naval queue.

## How many ships train at once

By default the naval queue gets the same capacity as the land queue. A mod can give it its own with `default_naval_recruitment_slots` in `descr_caps_ex.txt`:

| Value | What it does |
|---|---|
| `shared` (default) | The naval queue gets as much as the land queue: `default_recruitment_slots` plus the buildings' `recruitment_slots`. |
| a number, like `1` | The naval queue gets its own that many slots, plus the buildings' `naval_recruitment_slots`. The buildings' `recruitment_slots` no longer count for it. |

Buildings can add naval slots with the `naval_recruitment_slots` capability in `export_descr_buildings.txt`, written like `recruitment_slots`. It always adds to the naval queue, whatever `default_naval_recruitment_slots` is set to:

```
capability
{
    naval_recruitment_slots bonus 1
}
```

In REX, slots are recruitment points: more points train more of the queue per turn. In M2EX, slots are how many items of the queue train at the same time.

## Blockades

A port is blockaded when an enemy fleet sits at its dock or an enemy army stands on the port. Two `descr_caps_ex.txt` settings decide what a blockade does to the port:

| Setting | Values | What it does |
|---|---|---|
| `blockade_ship_building` | `default`, `stop`, `double_time` | `default`: ships keep training as normal (the original behaviour). `stop`: the naval queue pauses until the blockade lifts. `double_time`: ships take twice as long to build. |
| `blockade_sea_trade` | `stop`, `raid` | `stop`: the port's sea trade stops (the original behaviour). `raid`: it stops, and each turn the blockading faction takes what the port's own trade fleets would have earned. |

With `double_time`, the queue and the tooltips show the doubled time, including for ships that were already training when the blockade started. When the blockade lifts, they go back to their normal time and keep the progress they made.

With `raid`, the blockader's money shows up as **Looting** in the end of turn report and the finance scroll. Only the blockaded port's own trade is taken, not the trade other ports send to it.

A blockade also hurts public order: the settlement scroll shows the **Blockaded** unrest, which grows each turn the blockade lasts.

For example, to make blockades really hurt:

```
blockade_ship_building  double_time
blockade_sea_trade      raid
```

## The computer-run factions

The AI fills both queues, so it can build ships while it trains soldiers. `ai_naval_recruitment_weight` in `descr_ex.txt` sets how much it likes ships:

| Setting | Values | Default | What it does |
|---|---|---|---|
| `ai_naval_recruitment_weight` | 0-10 | 1.0 | Higher values make AI settlements choose ships more often. Raise it for a seafaring mod and lower it if the AI builds too many fleets. `0` stops ordinary ship building, but ships for a planned sea invasion are still ordered. |

## Console commands and scripts

- [`process_rq`](../console_commands/#process_nq) completes the recruitment queue, and no longer finishes ships.
- [`process_nq`](../console_commands/#process_nq) completes the naval queue. It takes the same arguments: `process_nq [faction] <settlement | all> [amount]`.
- Scripts see both queues as one list, the land queue first, then the naval queue.
