---
title: "Enhanced senate: Hellenic League"
description: An example mod for the REX senate system, with a Hellenic League senate next to the Roman one in the imperial campaign.
---

**REX only.** The Hellenic League mod adds a second senate to the imperial campaign: the Greek cities lead a League council over Macedon, the Seleucids and Thrace, next to the Roman senate. It's a small, readable example of what the [senate system](../../modders/campaign/descr_senate_ex/) can do, and a test bed to start your own from.

**[Download hellenic_league.zip](../../example_mods/hellenic_league.zip)** (64 KB)

## install and run

1. Extract the archive into your Rome folder (the one with `REX.exe`), so you get `Rome - Total War\hellenic_league\data\...`.
2. Run it with `REX.exe -mod:hellenic_league`, or with the REX mod launcher `.bat` with `MODFOLDER` set to `hellenic_league` (see [Running Mods](../../gettingstarted/running-mods/)).
3. Start an imperial campaign.

Greek Cities, Macedon and the Seleucids are playable on the League's side, and the Julii, Brutii, Scipii and the Roman senate on Rome's.

## what it does

### two senates, two rivals

| | Roman senate | Hellenic League |
|---|---|---|
| Superfaction | `romans_senate` | `greek_cities` |
| Members | Julii, Brutii, Scipii | Macedon, Seleucids, Thrace |
| Capital for 'imperator' | Rome | Sparta |
| Superfaction plays as a normal faction | yes (`active`) | yes (`active`) |
| Superfaction sits in its own senate | no | yes: it has standings, is in the rankings and stands for office |
| Senate outlives its superfaction | yes | yes |
| Superfaction may outlaw its members | no | yes |
| Standing targets | slave, Gauls, Greek Cities, Carthage | slave, all four Roman factions |
| Senate scroll video | the original senate video | none: the `senate_mission` picture |

The two senates are rivals: their factions may attack each other from the very start (`protection_from_rival_senates no`), while everyone else needs at least 1 region before attacking either.

Both superfactions are playable. Play the Greek cities and you run a faction that fights its own wars, sits on the League council and can cast out a member by declaring war on it.

### the League's offices

Eight offices of the League's own, none of them Roman:

| Office | Seats | Term | Needs | Trait while in office | Investigates |
|---|---|---|---|---|---|
| Tamias (treasurer) | 3 | 8 | | +1 Management, +1 Tax Collection | the quaestor's fines |
| Agoranomos (markets) | 2 | 8 | Tamias | +1 Trading, +1 Law | |
| Hipparchos (cavalry) | 1 | 6 | Agoranomos | +2 Cavalry Command, +1 Command | |
| Strategos (general) | 2 | 6 | Agoranomos | +2 Command, +1 Troop Morale | |
| Nauarchos (admiral) | 1 | 6, not twice in a row | Strategos | +3 Naval Command, +1 Influence | |
| Archon Eponymos | 1 | 8, not twice in a row | Strategos | +2 Influence, +2 Law | |
| Nomophylax (laws) | 1 | 8 | Archon Eponymos | +3 Law, +1 Personal Security | the censor's investigations |
| Archiereus (high priest) | 1 | 8 | Strategos | +3 Influence, +1 Popular Standing | |

- Each office gives its trait through the `BecomeSenateOfficer` event and a `Condition SenateOffice <slot>` trigger. On leaving office the trait turns into a "Former ..." trait with a smaller bonus, through `CeasedSenateOfficer`.
- A faction holding the Tamias office isn't fined by the quaestor, one holding the Nomophylax isn't investigated by the censor, and an Archon or Archiereus is never the victim of the censor's family investigation.

### the League's own rules

Compared with Rome, the League:

- forgives sooner and its favour fades sooner (8 and 6 turns instead of 10 and 10),
- lets a member challenge it with less popular backing (`imperium_threshold 60`, Rome 66), and counts a quarter of the map as a full territory,
- never orders a leader to kill himself, and doesn't mind armies crossing allied lands,
- has members put forward their two best men for an office, not three,
- hands its elite units out less often, likes conquest more and losses less, and hates assassinations more,
- pays more cash (12,000 / 6,000 / 1,500 denarii instead of 10,000 / 5,000 / 1,000), and pays better for the head of a rival.

### its own rewards and wording

- Mercenaries and ships instead of Roman units: Cretan archers, Rhodian slingers, Greek hoplites, Bastarnae, quinquiremes and more. A campaign script line `set_event_counter hellenic_hegemony 1` adds war elephants to the units it hands its favourites.
- Its own text, through `prefix SMT_HELLENIC_`: the League council, its people, its messages and outlaw notices.

### a campaign set up for it

`descr_strat.txt` has a [superfaction setup](../../modders/campaign/descr_strat/#superfaction-setup) block for each senate. The League's factions get their own first missions instead of Rome's:

| Faction | First missions |
|---|---|
| Macedon | take Apollonia, then Athens |
| Seleucids | take Halicarnasus, then map info on Egypt |
| Thrace | take Byzantium |

Macedon, the Seleucids and Thrace win with 'imperator', like the Roman families.

## things to try

- Play Macedon and win an office: your general gets the office's trait, and "Former ..." when his term ends.
- Play the Greek cities and declare war on Thrace: Thrace is outlawed, and the League announces it in its own words.
- Compare the senate screens as a Roman and as a League faction: offices, wording and the picture differ.
- Watch Rome and the League go at each other from the first turn.

## files

| File | What's in it |
|---|---|
| `data/descr_senate_ex.txt` | Both senates, fully commented. |
| `data/world/maps/campaign/imperial_campaign/descr_strat.txt` | The League superfaction, playable superfactions and the `superfaction_setup` blocks. |
| `data/world/maps/campaign/imperial_campaign/descr_win_conditions.txt` | Win conditions for the League's factions. |
| `data/export_descr_character_traits.txt` | The game's traits plus the League office traits and their triggers, at the end of each section. |
| `data/text/english/expanded_bi.txt` | The League's senate wording. |
| `data/text/english/export_VnVs.txt` | Only the new trait texts; the game's own file supplies the rest. |

Every option is explained on the [descr_senate_ex.txt](../../modders/campaign/descr_senate_ex/) page.
