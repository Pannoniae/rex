---
title: descr_senate_ex.txt
description: Several senates per campaign, each with its own offices, rules, rewards and wording, set up in descr_senate_ex.txt.
---

**REX only.** `data/descr_senate_ex.txt` sets up the senates of a campaign: their offices, elections, the rules they play by, the units and rewards they hand out and how they word their messages. It replaces `descr_senate.txt`. A mod that ships its own `descr_senate.txt` and no `descr_senate_ex.txt` keeps working exactly as before.

REX ships a fully commented `descr_senate_ex.txt` with the original game's senate in full. Copy it into your mod's `data` folder and change what you need.

## example mod

**[Download the Hellenic League example mod](../../../example_mods/hellenic_league.zip)** (64 KB), and see [Enhanced senate](../../../example-mods/enhanced_senate/) for what's in it.

It adds a second senate to the imperial campaign: the Greek cities lead the Hellenic League, a council over Macedon, the Seleucids and Thrace, next to the Roman senate. It uses most of what this page describes: an active and playable superfaction, the League's own offices (Tamias, Strategos, Nauarchos ...) with their own traits, its own rules, rewards and wording, and [superfaction_setup](../descr_strat/#superfaction-setup) blocks in `descr_strat.txt`.

Extract it into your Rome folder, so you get `Rome - Total War\hellenic_league\data\...`, and run it with `REX.exe -mod:hellenic_league` (see [Running Mods](../../../gettingstarted/running-mods/)). Then start an imperial campaign as Greek Cities, Macedon or the Seleucids.

## several senates

Every superfaction in `descr_strat.txt` (the faction others name with `superfaction <faction>`) runs its own senate, with its own offices, elections, standings and missions for the factions that answer to it.

- Factions of different senates are rivals. They can go to war with each other freely, and only factions of the same senate share a fog of war or count as each other's "Romans".
- A senate belongs to its superfaction but isn't its AI. The superfaction plays with an ordinary AI or can be played by a human (list it as playable in `descr_strat.txt`), and the senate keeps meeting whoever runs it.
- Declaring war on one of the senate's own factions outlaws that faction, as when the senate does it.

## layout

`name { ... }` blocks, one setting per line, `;` starts a comment. Keys aren't case sensitive.

```
settings { ... }            ; shared by every senate
missions { ... }            ; shared by every senate

senate roman_senate
{
    superfactions       romans_senate
    default_hostile     slave gauls greek_cities carthage
    ...
    settings { ... }        ; only what this senate changes
    missions { ... }
    strings { ... }
    slots { ... }
    offices { ... }
    unit_rewards { ... }
    reward_pools { ... }
}
```

A `senate <name>` block serves the superfactions its `superfactions` line names, or without that line, the superfaction with the block's name. A superfaction no block serves uses `senate default`, or else the first senate block.

What a senate leaves out comes from elsewhere:

| Left out | Comes from |
|---|---|
| `settings`, `missions` (each value) | The `default` senate's block, then the shared block, then (missions only) `descr_senate.txt`. |
| `offices`, `unit_rewards`, `reward_pools` | The `default` senate (or the first senate block). |

## senate options

Lines directly in a `senate` block. The ones marked with * can be [overridden per campaign](../descr_strat/#superfaction-setup) in `descr_strat.txt`.

| Line | Default | What it does |
|---|---|---|
| `superfactions <faction> ...` | the block's name | The superfactions this senate serves. |
| `default_hostile <faction> ...` * | | Standing targets of the senate. |
| `capital_settlement <settlement>` * | `Rome` | The city its factions must hold to win the 'imperator' victory. |
| `superfaction_mode passive\|active` * | `passive` | `passive`: the superfaction only runs the senate. It never attacks, gets free money, its cities never revolt and it wins by outliving everyone. `active`: it also plays as a normal faction, wins with `take_rome`, takes up its members' wars, and its members' borders count as its own frontier. |
| `superfaction_in_senate yes\|no` * | `no` | The superfaction sits in its own senate like its factions: it has senate and popular standing, appears in the rankings and its characters stand for office. It can't be outlawed. Best with `superfaction_mode active`. |
| `senate_outlives_superfaction yes\|no` * | `no` | The senate keeps meeting after its superfaction is destroyed, as long as one of its factions lives. |
| `superfaction_can_attack_members yes\|no` * | `no` | An active or player-run superfaction may go to war with its senate's factions, which outlaws them. With `no` it can't, like its factions (the senate itself can still outlaw them). |
| `attack_protection_regions <n>\|default` | `default` | A computer-run faction needs at least `<n>` regions before it may attack this senate's factions (why Carthage leaves Rome alone early on). `default` is `superfaction_min_regions` in `descr_ex.txt` (7), `0` is none. |
| `protection_from_rival_senates yes\|no` | `yes` | With `no`, that protection doesn't hold against the factions of other senates, so rival senates fight from the start. |
| `video <folder>` | | The senate scroll's video: a folder with `senate_intro.wmv` and `senate_L01.wmv` to `senate_L10.wmv` (one per standing, L01 the lowest), like `data/fmv/senate`. Without it, the `senate_mission` picture of the player's culture is shown. |

## settings

A `settings` block, shared or in a senate. Every setting is optional; the defaults are the original game's.

| Setting | Default | What it does |
|---|---|---|
| `appreciation_duration` | 10 | Turns `senate_gratitude` lasts. |
| `displeasure_duration` | 10 | Turns `senate_displeasure` lasts. |
| `imperium_threshold` | 66 | A faction with more popular standing (0 to 99) may challenge its senate: attack it and its factions (civil war). 99 or 100 is never. |
| `land_percentage` | 0 | Share of all regions (%) that counts as a full territory for popular standing. 0 is the `-popularity_land_percentage` command line value (27). |
| `eagle_min_standing` | 80 | Senate standing a computer-run faction needs (more than) to be handed units from the senate's `eagle_units`. |
| `eagle_interval` | 10 | Turns between two such awards to one faction (more than). |
| `eagle_chance` | 50 | Chance (%) each turn once both are met. 0 is never. |
| `standing_settlement_gained` | 2 | Senate standing gained when a faction takes a settlement. |
| `standing_settlement_lost` | 10 | Lost when a computer-run faction loses one. |
| `standing_settlement_revolt` | 15 | Lost when one of its settlements revolts out of the senate's lands. |
| `standing_eagle_lost` | 5 | Lost when a faction loses an eagle. |
| `standing_assassination` | 20 | Lost for a political assassination. |
| `election_candidates` | 3 | The best candidates each faction puts forward for an office. |
| `demand_suicide` | `yes` | A hated faction that may challenge the senate is ordered to thin out its leaders. Refusing means outlaw. |
| `demand_suicide_interval` | 3 | Turns between two such demands. |
| `leave_region` | `yes` | Armies in the lands of the senate's friends without military access are ordered out. |
| `help_player_interval` | 20 | Turns between two Help_Player handouts (given when no other mission fits). |
| `help_player_from_turn` | 10 | No handouts before this turn. |
| `rebel_city_chance` | 50 | Chance (%) of a Capture_Rebel_City mission when the player isn't the rebel city's only neighbour. |
| `classic_first_missions` | `yes` | The turn-one missions of the Julii (Segesta), Brutii (Apollonia) and Scipii (Syracuse). A [mission_queue](../descr_strat/#superfaction-setup) replaces them for its faction. |
| `outlaw_war_by_friends` | `yes` | The computer-run factions allied to the senate or its factions go to war with a faction it outlaws. |

The old `descr_senate.txt` settings `probability_of_random_mission`, the coefficients and `attitude_boundary_1-6` are accepted and ignored: the game has never used them.

## missions

A `missions` block, shared or in a senate. A senate's own block only needs what it changes, and a mission it names replaces that whole mission.

```
missions
{
    major_fine          10          ; quaestor fines
    moderate_fine       5
    minor_fine          1
    major_reward        10000       ; cash rewards, in denarii
    moderate_reward     5000
    minor_reward        1000

    mission Help_Player
    {
        duration        0           ; turns to complete it, 0 = answered at once
        outcome   1  easy    r1     ; <senate standing -3..3> <easy|medium|hard> <result>
        outcome   2  easy    r1
        outcome   3  easy    r2
    }
}
```

- A result is `r1` to `r3` (small to large reward), `p1` to `p3` (small to large penalty) or `outlaw`. The senate's `reward_pools` decide what each tier gives.
- A standing and difficulty without an `outcome` line is never issued.
- The shipped file lists every mission with the original values.

## offices

```
offices
{
    office Consul
    {
        title               SMT_SENATE_OFFICE_CONSUL_TITLE
        description         SMT_SENATE_OFFICE_CONSUL_DESCRIPTION
        rank                40
        quantity            1
        duration            8
        not_consecutively
        requires_tenure     Praetor
        benefits            no_censor_suicide
    }
}
```

| Line | What it does |
|---|---|
| `slot <slot>` | The kind of office: `quaestor`, `aedile`, `praetor`, `consul`, `censor`, `pontifex_maximus` or a slot of a `slots` block. Not needed when the office's name is a slot. Service records and `requires_tenure` go by slot, so offices of one slot count as each other. |
| `title`, `description` | Text keys, looked up in `expanded_bi.txt`, then `strat.txt`. Default: the slot's own text. |
| `rank` | Order in the senate (higher is more senior). |
| `quantity` | How many of this office the senate has. Any number. |
| `duration` | Turns in office. |
| `sittings` | Times one man may hold it, 0 is no limit. |
| `not_consecutively` | Can't be re-elected straight after his term. |
| `requires_tenure <office> ...` | Must have held these offices before (names or slots). |
| `benefits <benefit> ...` | `no_censor_suicide`: never the victim of the censor's family investigation. `censor_immunity` / `quaestor_immunity`: the holder's faction isn't investigated by the censor / quaestor. |
| `requires_event <event>` | The office only exists once the event has happened; it's elected the turn after. |
| `removed_by_event <event>` | The office is abolished once the event has happened, and its holder leaves office. |

An `<event>` is `marian_reforms` or any event counter (`set_event_counter` / `inc_event_counter` in the campaign script).

### slots

Kinds of office beyond the six classic ones, for a senate whose offices aren't Roman. Put the block in a senate (before its offices) or at the top level of the file.

```
slots
{
    strategos       investigator none
    nomophylax      investigator censor
    archon          counts_as consul
}
```

| Option | What it does |
|---|---|
| `counts_as <classic office>` | The slot also plays that office's part: its `BecomeConsul` / `CeasedConsul` ... trait triggers fire too, and it takes that office's investigator role. |
| `investigator censor\|quaestor\|none` | Which investigations the holder runs: the censor's (`censor_investigates_family`, `censor_investigates_faction`), the quaestor's (the fines) or none. Default: the role of the office it counts as, or none. |

- The senate's first active office with an investigator role runs those investigations. It never investigates its own faction, nor anyone while it's empty.
- A classic office may be listed too, only to change its role, like `censor investigator none` with `praetor investigator censor`.
- Slots are numbered in the order the file first lists them, and saved characters keep those numbers: add new slots after the existing ones in a running campaign.

### office traits

Every office, classic or not, fires the `BecomeSenateOfficer` and `CeasedSenateOfficer` events. The `SenateOffice <slot>` condition tells which office it was:

```
Trigger LeagueStrategosElected
    WhenToTest BecomeSenateOfficer

    Condition SenateOffice strategos

    Affects LeagueStrategos  1  Chance  100

Trigger LeagueStrategosLeft
    WhenToTest CeasedSenateOfficer

    Condition SenateOffice strategos

    Affects LeagueExStrategos  2  Chance  100
```

The [example mod](#example-mod) has a pair of traits for each of its eight offices this way.

## unit rewards and reward pools

```
unit_rewards
{
    minor_exotic_unit       ; one_minor_exotic_unit, two_minor_exotic_units
    {
        merc rhodian slingers
        roman legionary first cohort i      requires_event marian_reforms
    }
    major_exotic_unit { ... }   ; major_exotic_unit
    eagle_units { ... }         ; the eagle awards (see eagle_chance)
    triarii { ... }             ; one_triarii, two_triarii
}

reward_pools
{
    r1  one_buildable_unit  minor_reward  promise_of_appointment  senate_gratitude  throw_games
    p3  censor_investigates_family  quaestor_investigates_for_corruption
}
```

- Units are named as in `export_descr_unit.txt`. Ships are only given to a faction with a port.
- A list left out comes from the default senate, and a list written empty gives nothing. `unit_rewards { }` or `unit_rewards none` means the senate gives no units at all.
- A reward pool tier is picked at random from its list (never the senate's previous pick when there's a choice). List an entry twice to make it more likely. A tier left out uses the original game's choice.

Rewards: `major_exotic_unit`, `two_minor_exotic_units`, `two_best_buildable_units`, `one_best_buildable_unit`, `one_minor_exotic_unit`, `one_buildable_unit`, `one_triarii`, `two_triarii`, `major_reward`, `moderate_reward`, `minor_reward`, `promise_of_appointment`, `senate_gratitude`, `throw_games`.

Penalties: `censor_investigates_family`, `censor_investigates_faction`, `quaestor_investigates_for_corruption`, `quaestor_investigates_for_financial_irregularities`, `quaestor_investigates_for_accounting_irregularities`, `senate_displeasure`, `secret_information_exposure`, `offices_witheld`, `outlaw`.

## wording

The senate screens, messages and missions read `strat.txt` keys. A `strings` block gives a senate its own wording, while the player's faction answers to it:

```
strings
{
    prefix                  SMT_HELLENIC_       ; SMT_<KEY> is first looked up as SMT_HELLENIC_<KEY>
    SMT_SENATE_THE_SENATE   MY_COUNCIL_NAME     ; one key read from another key instead
}
```

Keys are looked up in `expanded_bi.txt`, then `strat.txt`, and a key that can't be found keeps the normal text.

- **Senate messages** (mission issued, failed and successful, offices gained, lost and assigned, message from the senate, triumph) read `SMT_SENATE_EVENT_<EVENT>_TITLE` and `_BODY`, like `SMT_SENATE_EVENT_SENATE_ELECTION_RESULTS_TITLE`. Their fixed lines read `SMT_SENATE_EVENT_<LINE>`, like `SENATE_ELECTION_RESULTS_NO_OFFICES` or `SENATE_POPULARITY_RISES`.
- **Outlaws** are announced by their own senate, worded per reader: `SMT_SENATE_YOU_ARE_OUTLAWED_TITLE` / `_BODY` for the outlaw, `SMT_SENATE_FACTION_OUTLAWED_...` for the senate's factions and `SMT_SENATE_FACTION_OUTLAWED_FOREIGN_...` for everyone else. Add `_<FACTION>` for one faction's own text, like `SMT_SENATE_FACTION_OUTLAWED_BODY_MACEDON`.
- Each key is found as the prefixed key first, then as `<key>_<SUPERFACTION>` (the Roman senate's are `..._ROMANS_SENATE`), then as the generic key. The Roman senate skips the generic key and keeps its original texts.
- In these texts `%S` is the senate's name (`SMT_SENATE_THE_SENATE`), `%P` its people (`SMT_SENATE_THE_PEOPLE`) and `%F` the outlawed faction.

## per campaign

`descr_strat.txt` can override some senate options and give factions their own first missions, per superfaction: see [superfaction setup](../descr_strat/#superfaction-setup).
