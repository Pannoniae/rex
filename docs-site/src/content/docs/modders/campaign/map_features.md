---
title: map_features.tga
description: Rivers, fords, cliffs, volcanoes and land bridges on the campaign map, and how to draw land bridges of any shape.
---

`map_features.tga` puts rivers, fords, cliffs, volcanoes and land bridges on the campaign map. It's one pixel per campaign tile, the same size as `map_regions.tga`. The game reads it from the campaign's own map folder, or from `data/world/maps/base/` when the campaign has none. Black pixels are plain ground.

After you change it, the game rebuilds the campaign's cached `map.rwm` by itself the next time the map loads. You don't have to delete it.

## colours

| Colour | RGB | Feature |
|---|---|---|
| White | `255 255 255` | River source |
| Blue | `0 0 255` | River |
| Cyan | `0 255 255` | River ford |
| Yellow | `255 255 0` | Cliff |
| Red | `255 0 0` | Volcano |
| Green | `0 255 0` | Land bridge |

## land bridges

A land bridge is a sea crossing, usually a narrow strait, that armies and characters walk across like land. M2EX has them like the original game. REX has them too, but they're off unless the campaign's `descr_strat.txt` turns them on, see [descr_strat.txt](../descr_strat/#land-bridges).

### drawing one

Draw a path of green pixels from a land tile, over the sea, to a land tile:

- Each pixel touches the one before it, by a side or a corner. The path can be straight, have corners, or run diagonally, partly or all the way.
- The two end pixels are the **land ends**. Every pixel between them is a land bridge tile.
- The classic land bridge is three pixels in a row: land, sea, land.
- A long bridge drawn over many sea tiles is still one crossing.

How the game reads the green pixels:

- Each group of touching green pixels becomes a path between its two pixels furthest apart. The game prefers straight steps, so a corner you draw is kept rather than cut across diagonally.
- A group that branches, like a Y or a cross joining several shores, keeps every arm. The game takes the longest path first, then traces the arms left over, each starting from a land pixel.
- A straight line of three or more pixels is one land bridge, whatever lies under it.
- Any other path is cut at its land pixels. A path running over an island becomes two land bridges, and two land bridges that only touch at their land ends stay two.

### what the game leaves out

Pixels the game can't use are skipped, and `system.log.txt` says why, with the pixel's position counted from the image's top-left corner (as in an image editor):

```
warning: map_features.tga land bridge at pixel (412, 87): fewer than 3 green pixels, no land bridge
```

| Message | Cause |
|---|---|
| `fewer than 3 green pixels, no land bridge` | A group of one or two green pixels. |
| `too many touching green pixels, no land bridge` | A group of more than 256 touching green pixels. Split it up. |
| `land bridge on the map's edge left out` | A land bridge touching the edge of the map. |
| `green pixels off the land bridge's path left out` | Green pixels no path takes, like a stub off a corner. |

### on the campaign

- Armies and characters walk across a land bridge as if it were land. The AI plans with them too, and region links and choke points include them.
- An army can't end its move on a land bridge. When it can't reach the far shore this turn, it stops on the near shore.
- A bridge too long to cross in one turn is walked onto anyway. The character stops partway, and at the start of each of your turns he walks on by himself, using that turn's movement points. Until he's back on land he takes no orders: no moves, merges or unit exchanges. His move line shows the rest of the way.
- Forts can't be built next to a land bridge.
- Roads don't cross land bridges, unless `land_bridge_roads true` is set in `descr_ex.txt`. With it, roads between regions and from a capital to its port can lead over a land bridge and continue on the other side, fading into the water at each shore. Only roads built after loading change, so check the map's roads before turning it on.

## the campaign editor

Start the game with `-enable_editor` and open it from **Options** > **Editors**, or start straight in it with `-strat_ed:<campaign>`.

- **Features** > **Land Bridge** on a sea tile places a three-tile land bridge across it: horizontal, vertical or diagonal, whichever has land on both sides first. It needs to be at least two tiles from the map's edge.
- Any other feature on a land bridge tile removes the whole land bridge. **None** on a land end removes the land bridges ending there. Placing **Land Bridge** on a removed bridge's tile again puts it back as it was.
- **Heights** mode shows the land bridges with their green arrows.
- Saving writes the green pixels to `map_features.tga`.

The editor only places straight three-tile land bridges. Draw longer or bent ones in `map_features.tga` itself.

## how they look

Players pick how the campaign map shows land bridges with the **Land Bridges** row in the in-campaign **Extended Settings** (also in multiplayer). It's purely visual and applies at once. The row is the `CAMPAIGN_LAND_BRIDGES` section of [descr_toggles_ex.txt](../../descr_toggles_ex/#sections).

| Option | Look |
|---|---|
| **Classic** | A green arrow over each land bridge tile: the `sea_ford_highlight` of `descr_strat_sundries.txt`. |
| **Off** | Nothing. |
| **Enhanced** | A dotted line along each land bridge from shore to shore, rounding its corners, with a pier on each land end and two boats sailing to and fro over its water. The default. |

The line and the piers show in the fog of war too. Only the black of a map part nobody has explored yet (like the Americas in M2EX) hides them. The boats show once you've seen the land bridge. A campaign played without its land bridges shows none. The campaign editor always shows the arrows.

### the classic arrow

The arrow is the `sea_ford_highlight` entry of `data/descr_strat_sundries.txt`. REX ships it, M2EX uses the base game's:

```
type            sea_ford_highlight
model_rigid     data/models_strat/resource_arrow.CAS, opacity 0.3, texture_no_resize
```

### the landbridges section

**Enhanced** is only offered when `data/descr_aerial_map_ex.txt` has a `landbridges` section, even an empty one. Without it the option isn't offered, and a saved **Enhanced** shows **Classic**. Every setting is optional:

| Setting | Default | What it does |
|---|---|---|
| `scale` | `0.5` | The boats' model scale. |
| `speed` | `0.3` | The boats' speed, in tiles per second. |
| `colour` | `60 60 60` | The line's colour, `r g b` from 0 to 255. `color` works too. |
| `width` | `0.12` | The line's width in tiles, 0.02 to 0.5. It never gets thinner than a few pixels on screen as the camera rises. |
| `style` | `dotted` | `dotted` (square dots as long as the line is wide, with gaps as long), `dashed` (dashes three widths long, one-width gaps) or `solid`. |
| `pier` | none | `<model.cas> [winter model.cas]`: a model on each land end, just inland of where the line reaches the shore. Its +Z faces along the line toward the water. `pier none`, or no `pier` line, means no piers. |

Then `faction` blocks, as in the `trade` section (no climate blocks), set the boats:

- `faction <name> { ship <model.cas> [winter model.cas] }`: the boat sailing toward that faction's land. `<name>` is a faction of `descr_sm_factions.txt`, `slave` for the rebels, or `default` for every faction without its own block.
- `ship vanilla` uses the base game's boat, `terrain/aerial_map/ships/trade_boat.cas`. That's also the boat when no block has a `ship` line. Boat models face +Z with the bow, and can be animated or still, like the trade boats.
- Each boat is the boat of the faction owning the land end it first heads for.

REX's shipped section (M2EX's is the same, with a Venetian example):

```
landbridges
{
    scale         0.5
    speed         0.3
    colour        60 60 60
    width         0.12
    style         dotted
    pier          terrain/aerial_map/landbridge/landbridge_pier.cas

    faction default
    {
        ; no lines = the base game boat
        ;ship         terrain/aerial_map/ships/my_boat.cas
    }

    ; Example: Carthaginian galleys crossing toward carthage's land
    ; faction carthage
    ; {
    ;     ship        terrain/aerial_map/ships/carthage_galley.cas
    ; }
}
```

## scripting

Lua can read the land bridges in both games:

| Field | What it gives |
|---|---|
| `stratMap.landConnectionsNum` | How many land bridge tiles the map has. Read only. |
| `stratMap:getLandConnection(index)` | The coordinates of a land bridge tile, `index` from 0 to `landConnectionsNum - 1`. `nil` when out of range. |
| `tile.hasSeaCrossing` | `true` on a land bridge tile. |
