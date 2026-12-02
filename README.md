# Dark Ages (CK3 Mod) — Codebase & Indexed Documentation

Technical repository documentation for the **Dark Ages** Crusader Kings III mod (**`3.62 + CK3 1.21 update v2.1`**, Workshop ID `2975514448`), targeting **Crusader Kings III `1.21.0.3 (Florin)`** (`supported_version="1.21.*"`).

> **Primary Entry Points:**
> - **Standalone Player Wiki:** [live site](https://dark-ages-ck.github.io/CK3_MOD_DARK_AGES/) — source in `wiki/` on the [`Wiki` branch](https://github.com/DARK-AGES-CK/CK3_MOD_DARK_AGES/tree/Wiki/wiki) ([Wiki Feature Overview](docs/features/FEATURE_dark-ages-wiki/HUMAN_OVERVIEW.md) — English, Portuguese (BR) & Polish for GitHub Pages)
> - **Master Index:** [`docs/INDEX.md`](docs/INDEX.md) — start here for architecture, routing, and low-token file lookup.
> - **AI Rules & Handbook:** [`AGENTS.md`](AGENTS.md) · [`GEMINI.md`](GEMINI.md) · [`docs/AI_GUIDE.md`](docs/AI_GUIDE.md) · [`docs/BASE_GAME_ACCESS.md`](docs/BASE_GAME_ACCESS.md)
> - **Latest Feature Update (`1.21 v2.1`):** [Human Overview](docs/features/update-1.21/HUMAN_OVERVIEW.md) · [AI Guide](docs/features/update-1.21/AI_GUIDE.md) · [Upstream Changelog](docs/CHANGES_1.21_EN.md)

---

## Mandatory Repository Language & Branch Rules

- **English-Only Docs & Code Comments (Required):** Every Markdown document (`README.md`, `AGENTS.md`, `GEMINI.md`, `docs/**`) and every inline code/script comment (`# ...`) across `.txt`, `.gui`, `.mod`, and `.yml` files MUST be written strictly in **English**.
- **Multilingual In-Game Localization Supported:** Player-facing `.yml` text inside `darkages/localization/<language>/` supports all `9` game languages (`english`, `french`, `german`, `japanese`, `korean`, `polish`, `russian`, `simp_chinese`, `spanish`). Keep `english/` canonical, mirror new keys across all language folders, and preserve community translations (especially `darkages/localization/polish/`).
- **Feature-Branch Dual Docs (`docs/features/<branch-name>/`):** Every new branch after `update-1.21` MUST create both `AI_GUIDE.md` (AI technical spec) and `HUMAN_OVERVIEW.md` (plain-English human summary) using [`docs/features/_template/`](docs/features/_template/AI_GUIDE.md).

---

## Mod Snapshot (`darkages/`, `537` Files)

- **Custom Logic & Events:** `105` `events/darkages_*.txt` files (`662` syntactically valid events), `27` custom decisions, `4` custom interactions, `33` game rules, `159` character modifiers, `100` county modifiers, `65` opinion modifiers, and dynamic `1.21` control/trade systems (`zz_darkages_121_economy_defines.txt`, `darkages_121_control_values.txt`, `darkages_121_conquest_control_on_actions.txt`).
- **Vanilla `1.21.0.3` Overrides:** `156` same-path `.txt` overrides (rebased via 3-way merge onto `1.21` + *Silk and Silver* + *By God Alone*, `0` building ID collisions, `0` dead `1.20` tokens) plus `6` intentional 1-byte UTF-8 BOM empty stubs in `common/buildings/` suppressing legacy `1.20` paths.
- **Assets & Localization:** `9` languages (`4,670` keys in `darkages_CK3_l_english.yml`, `darkages_121_l_*.yml`, `replace/darkages_121_prosperity_l_*.yml`, and full Polish translation), `25` `.dds` textures, `146` music tracks + `3` playlist `.txt` definitions.

---

## Quick Index of Documentation (`docs/`)

| Document | Summary |
| :--- | :--- |
| **[`docs/INDEX.md`](docs/INDEX.md)** | Master index, architecture diagram, quick routing table, and open alerts |
| [`docs/AI_GUIDE.md`](docs/AI_GUIDE.md) | Mandatory AI rules, token-saving protocol, feature-branch dual-doc standard, `1.21` guardrails |
| [`docs/BASE_GAME_ACCESS.md`](docs/BASE_GAME_ACCESS.md) | Cross-machine base CK3 game discovery (`CK3_GAME_DIR`, Steam `libraryfolders.vdf`, sandbox onboarding) & audit map |
| [`docs/features/update-1.21/`](docs/features/update-1.21/HUMAN_OVERVIEW.md) | Dual-doc package for PR `#1` (`update-1.21 v2.1`): [Human Overview](docs/features/update-1.21/HUMAN_OVERVIEW.md) · [AI Guide](docs/features/update-1.21/AI_GUIDE.md) |
| [`docs/CHANGES_1.21_EN.md`](docs/CHANGES_1.21_EN.md) | Original `update-1.21 (v2.1)` changelog authored by Mizyks |
| [01 — Architecture & Pulses](docs/01-architecture-and-pulses.md) | Load order, `on_game_start_after_lobby`, temporal pulses, `army_on_actions` & conquest control hooks |
| [02 — Game Rules & Defines](docs/02-game-rules-and-defines.md) | `33` game rules, `darkages_defines.txt`, `zz_darkages_121_economy_defines.txt`, `zzzz_darkages_ai.txt` |
| [03 — Decisions & Interactions](docs/03-decisions-and-interactions.md) | `27` custom decisions, `4` custom interactions, `7` `trigger_localization` keys, vanilla index |
| [04 — Events: Mortality & Plots](docs/04-events-mortality-health-and-plots.md) | `31` files: Murder System (`13`), health/infertility (`5`), stress/lunacy (`5`), Dread/Spymaster/plots (`8`) |
| [05 — Events: Realm & Economy](docs/05-events-realm-council-and-economy.md) | `42` files: council (`6`), realm/vassals/legitimacy (`13`), economy/trade/piracy (`16`), war (`7`) |
| [06 — Events: Characters & Landless](docs/06-events-characters-landless-and-nomads.md) | `32` files: traits/genetics (`10`), `low_*` (`5`), marriage/dynasty/startup (`14`), landless/nomads (`3`) |
| [07 — Modifiers, Traits & Data](docs/07-modifiers-traits-and-data.md) | Traits, `159` char + `100` county modifiers, opinions, death reasons, `char_gen`, `darkages_121_control_values` |
| [08 — Vanilla Overrides: Gameplay](docs/08-vanilla-overrides-gameplay.md) | `90` rebased gameplay overrides (activities, interactions, perks, governments, laws, situations, `8` events) |
| [09 — Vanilla Overrides: Economy & Values](docs/09-vanilla-overrides-economy-warfare-and-values.md) | `6` BOM building stubs, `14` building files, `10` MaA, modifiers, `8` new `1.21` + `20` rebased `script_values` |
| [10 — Assets, Localization & GUI](docs/10-assets-localization-and-gui.md) | `9`-lang loc (`4,670` keys + Polish), `titleformatting.gui`, `25` `.dds`, `149` music, `10` `_*.info` |
| [11 — Compatibility & Bugs](docs/11-compatibility-bugs-and-121-migration.md) | Fixed in `v2.1` vs open bugs (`format ==`, `.0X`/`.X` IDs, `19` gap), dead code, duplicates, patch watch |
| [12 — `1.21` Update Evaluation & Balance](docs/12-update-plan-and-conflicts-121.md) | Post-`v2.1` conflict resolution audit, `6` residual watch items, gameplay balance opportunities |
