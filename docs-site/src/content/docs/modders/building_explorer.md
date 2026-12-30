---
title: Building Explorer
description: The tree view of a settlement's buildings, and how it reads export_descr_buildings.txt in REX and M2EX.
---

**REX and M2EX.** The Building Explorer shows a settlement's building chains as trees, with branches side by side. It opens in place of the original building browser. It's off by default.

## Turning it on

Tick **Building Explorer (tree view)** in the campaign options.

## What it shows

The list of chains is at the top, and the chosen chain's tree is below it. Each building is a picture, and how faded it is tells you its state:

| Picture | Meaning |
|---|---|
| Full | Built, or on the way to what is built. |
| Almost full | You can build it now. |
| Half | It only needs the building before it, or a bigger settlement. |
| Faint | Its requirements aren't met here. |

- Point at a building for its cost, time, requirements and effects.
- Right-click it for the original building scroll.
- In M2EX, **City** and **Castle** tabs show what each type of settlement can have. The Castle tab needs `show_building_browser_castles` in `descr_campaign_db.xml`. REX has no castles, so it has no tabs.

## How it reads your buildings file

The tree follows the `upgrades { }` lists in `export_descr_buildings.txt`, not the order of the file.

- A level's row is its smallest number of upgrades from the start of the chain. A level you can reach in two ways shows once.
- When a level has several upgrades, they become columns, with the longest branch on the left.
- A level this faction or settlement can't see isn't drawn, but keeps its place, so the rows below don't move up.

### Things that may surprise you

| What you write | What the game does | What the explorer shows |
|---|---|---|
| A level above the first that no `upgrades` list names | Nobody can ever build it. | Nothing |
| `construction 0` on an upgrade | It's offered but never finishes, unless a bonus to build time raises it to one turn. | "0 turns" |
| `construction 0` on the first level | It's never offered. Only `descr_strat.txt` or a script can place it. | Nothing, if it also has no effects |
| An upgrade with its own `requires` | It's only offered while that holds. | The branch fades when it doesn't hold |
| `city` or `castle` on a level | This is checked for new buildings and when a settlement is converted, but **not for upgrades**. | The level, on its own tab |
| A built level whose `requires` no longer holds | It stays, but can't be built again. | Built |
| `hide` on an effect | The effect works. | Nothing in the tooltip |
| Port chains | They need a port you control. | Faint without one |
| Guild chains | Only the guild system gives them out. | Like any other chain |

### Cities and castles (M2EX)

`convert_to` on the chain and on each level says what a building becomes when a settlement is converted. A level without one is lost. In the original game, for example, an Abbey, Cathedral or Huge Cathedral has no matching chapel. Each tooltip says what its level turns into.

## Tips for a clear tree

- Start every chain at its first level, and reach all the others through `upgrades`.
- Give every upgrade at least one turn.
- Put a condition in the level's `requires` if players should see it. A condition on the upgrade itself doesn't show in the tooltip.
- In chains that mix city and castle levels, add conditions to upgrades that shouldn't cross over. The game doesn't stop them.
