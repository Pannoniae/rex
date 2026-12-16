---
title: Small mods (packs and items)
description: A mod's animation packs, skeleton packs and descr_items.txt only need what the mod adds or changes.
---

**REX and M2EX.** A mod used to have to ship every skeleton, every animation and every building item of the base game, even ones it never touched. Now the game reads the base game's files first and the mod's on top of them, so a mod only ships what it adds or changes.

## animation and skeleton packs

The packs are `data/animations/pack.dat` / `pack.idx` (the animations) and `data/animations/skeletons.dat` / `skeletons.idx` (the skeletons). Build them with your usual pack tools, holding only the mod's new and changed skeletons and animations:

```
my_mod/data/animations/pack.dat         ; 20 animations
my_mod/data/animations/pack.idx
my_mod/data/animations/skeletons.dat    ; 3 skeletons
my_mod/data/animations/skeletons.idx
```

The game reads the packs in layers, and the higher layer wins:

1. the mod's own packs,
2. the packs of the mods it is built on (a mod inside another mod's folder, like `mods/my_campaign/my_mod`),
3. the base game's packs.

- A skeleton or animation with the same name as one in a lower layer replaces it. A replaced skeleton is replaced whole, with its full list of animations, but the animations on that list can still be the base game's.
- A skeleton can use the animations of any layer: a new skeleton in the mod's pack can be made of the base game's animations.
- A mod without packs of its own uses the base game's, as before.

The log says how many layers were read: `animation packs: 2 anim and 2 skeleton layers, ...`.

## descr_items.txt

The buildings' models in battle come from `descr_items.txt` and its include files in `data/descr_items/`. The game turns each item into an `.item` file in `data/items/` the first time it is used.

A mod with a `descr_items.txt` of its own:

- still lists every item it uses, the base game's ones too, but its include files may come from the base game. An `include di_spot_items.txt` the mod doesn't ship reads the base game's `data/descr_items/di_spot_items.txt`.
- keeps its `descr_items.db` in its own `data` folder.
- shares the base game's `.item` files. An item the base game defines the same way, from the same models, is read from the base game's `data/items/`.
- builds only its new and changed items, into its own `data/items/` folder. So does an item whose models the mod ships itself, or one the base game hasn't built yet. The base game's folder is never written to.

This works whichever `items_source` is set in `descr_caps_ex.txt`. The log says how many items are shared: `descr_items: <n> items of the base (...) share their .item files with the mod`.

A mod without a `descr_items.txt` of its own uses the base game's, as before.
