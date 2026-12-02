[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FIX_8-remaining-conflicts-bugs-for-ck3-12103`

> **Rule:** Keep this file **100% in English**, dense, and strictly factual. Update every section before merging into `main`.

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FIX_8-remaining-conflicts-bugs-for-ck3-12103` |
| **Base / Merge Path** | `HML` -> `main` (per [CONTRIBUTING.md](../../../CONTRIBUTING.md)) |
| **Target CK3 Version** | `1.21.0.3 (Florin)` (`supported_version="1.21.*"`) |
| **Status** | `In Progress` (Round 1 Playtest Verified; BOM Restoration, Spymaster Self-Exclusion & Count+ Bureaucracy Applied — Awaiting Final `-debug_mode` Re-test) |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Issue Reference** | GitHub Issue `#8` |
| **Inline Code Tag** | `#DA_FIX8` |

---

## 2. Technical Scope & Design

- **Problem / Goal:** Resolve the remaining technical conflicts, script/GUI bugs, outdated `replace/` localization concepts, conflicting duplicate definitions, and post-`v2.1` playtest defects against CK3 `1.21.0.3 (Florin)` (GitHub Issue `#8`), plus three follow-up fixes uncovered during Round 1 live playtesting: missing UTF-8 BOM headers on 9 `.txt` files edited in commit `5ce0a7e`, self-targeting in `darkages_spymaster.01`/`.05`/`.13`, and baron/landless inflation in `darkages_vassal_bureaucracy.01` vs. vanilla Vassal Limit.
- **Architectural Approach:** Surgical bug-fix branch scoped strictly to technical and compatibility issues left after `update-1.21 (v2.1)`. Gameplay balance work for *Silk and Silver* (`EP5`) and *By God Alone* (`CE3`) (e.g., `condottieri` stack size, `carnival.txt`, `control_baseline_add` modifiers, merchant/ecclesiastical economy tuning, new government handling, piracy narrowing, and overlapping loans) remains **out of scope** for a follow-up `FEATURE_*` branch. Every modified `.txt` and `.yml` file preserves **UTF-8 with BOM (`EF BB BF`) + CRLF**, carries English `#DA_FIX8` tags, preserves all `6` 1-byte BOM building stubs, and preserves Mizyks' community translation in `darkages/localization/polish/`.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose & Symbols Changed |
| :---: | :--- | :--- |
| `Modified` | `darkages/common/defines/darkages_defines.txt` | `L29–L34`: removed shadowed `MONTHLY_INFLUENCE_GAIN_ALLIED_TO_HOUSE_HEAD = 0.25` and duplicate `MONTHLY_INFLUENCE_GAIN_BEING_GOVERNOR = 0.5`; `L106–L107`: removed `3` obsolete `1.20` `NDomain` defines; `L152`–`L178`: merged split `NMercenary` blocks; **restored UTF-8 BOM (`EF BB BF`)**. |
| `Modified` | `darkages/common/modifiers/darkages_character_modifiers.txt` | `L172–L199`: `darkages_tax_plan1..5` migrated `all_tax_mult` (`0.1`..`0.25`) to canonical character-scoped `domain_tax_mult` (`MOD_DOMAIN_TAX_MULT`); **restored UTF-8 BOM (`EF BB BF`)**. |
| `Modified` | `darkages/common/modifiers/darkages_county_modifiers.txt` | `L421`: removed shadowed duplicate `darkages_county_merc_traders` block; **restored UTF-8 BOM (`EF BB BF`)**. |
| `Modified` | `darkages/common/opinion_modifiers/darkages_opinions.txt` | `L277`: removed shadowed duplicate `darkages_opinion_relieved` (`opinion = 10`, overwritten by `15` at `L323`). |
| `Modified` | `darkages/common/scripted_triggers/darkages_scripted_triggers.txt` | `L73–L77`: added `darkages_bureaucracy_counted_vassal_trigger` (`is_landed = yes`, `highest_held_title_tier >= tier_county`) matching vanilla Vassal Limit (Count+ landed vassals only, excluding all barons and landless noble families). |
| `Modified` | `darkages/common/script_values/darkages_values.txt` | `L56–L65`: added `darkages_bureaucracy_vassal_count` using `every_vassal` filtered by `darkages_bureaucracy_counted_vassal_trigger = yes`. |
| `Modified` | `darkages/common/on_action/darkages_primary_on_actions.txt` | `L1620–L1691`: updated `darkages_vassal_taxes` `< 10` check to `any_vassal = { count >= 10 darkages_bureaucracy_counted_vassal_trigger = yes }`, covers all **`67`** bureaucracy modifiers (`_1..19`, `_1_adm..24_adm`, `_1_celestial..24_celestial`), English comment; `L1791`: removed retired unhooked `darkages_herd_complications`; **restored UTF-8 BOM (`EF BB BF`)**. |
| `Modified` | `darkages/events/darkages_vassal_taxes.txt` | `L96–L402`: refactored `darkages_vassal_bureaucracy.01` to compute `scope:bureaucracy_vassal_count = darkages_bureaucracy_vassal_count` once via `save_scope_value_as` and evaluate descending `if / else_if` chains across Standard (`_1..19`), Administrative (`_1_adm..24_adm`), and Celestial (`_1_celestial..24_celestial`); `L244`: closed Administrative `70–74` gap (`_12_adm` threshold `>= 70`). |
| `Modified` | `darkages/events/darkages_spymaster.txt` | Added `NOT = { this = root }` and `NOT = { this = root.top_liege }` inside `any_ruler` (`trigger`) and `random_ruler` (`immediate`) in `darkages_spymaster.01` (`L37–L38`, `L59–L60`), `.05` (`L1018–L1019`, `L1043–L1044`), and `.13` (`L2078–L2079`, `L2108–L2109`), preventing self-opinion (`L1455` / `L1592`) and own-liege targeting. |
| `Modified` | `darkages/events/darkages_piety.txt` | `L476`: aligned caller `id = darkages_piety.6` -> `darkages_piety.06`; **restored UTF-8 BOM (`EF BB BF`)**. |
| `Modified` | `darkages/events/darkages_piracy.txt` | `L966`/`L978`: aligned callers `.7`/`.8` -> `.07`/`.08`; **restored UTF-8 BOM (`EF BB BF`)**. |
| `Modified` | `darkages/events/darkages_guardian_changes_culture_religion.txt` | `L203`: aligned event block `.4` -> `.04`; **restored UTF-8 BOM (`EF BB BF`)**. |
| `Modified` | `darkages/events/darkages_more_illnesses.txt` | `L480`: aligned death event block `.5` -> `.05`; **restored UTF-8 BOM (`EF BB BF`)**. |
| `Modified` | `darkages/gui/titleformatting.gui` | `L13`: fixed invalid operator `format == "color:{0.4,0.61,0.3}"` -> `=`. |
| `Modified` | `darkages/events/darkages_check_development.txt` | `L30`, `L90`, `L530`, `L593`: closed prosperity level `19` gap (`prosperity_level < 19` -> `<= 19`); **restored UTF-8 BOM (`EF BB BF`)**. |
| `Modified` | `darkages/localization/<8 non-Polish>/replace/darkages_replace_locs_l_<lang>.yml` | Replaced removed `1.20` concepts `[county_opinion|E]` -> `[popular_opinion|E]` and `[development|E]` -> `[prosperity|E]` across all `8` non-Polish folders (`polish/` was already updated). |
| `Modified` | `darkages/localization/<all 9>/replace/{culture_titles,dlc_tgp_cultural_titles}_l_<lang>.yml` | Synced missing `1.21.0.3` title keys across all **`9`** languages (`+266`/`+351` in `culture_titles`, `+65` in `dlc_tgp_cultural_titles`); `polish/` sourced official vanilla `1.21.0.3` Polish strings while preserving Mizyks' lines. |
| `Playtest Verified` | `army_on_actions.txt`, `darkages_add_deviant.02`, `darkages_legitimacy.05`, `darkages_spouse.01` | Confirmed live in Round 1: high-baseline occupation (`80 -> 10`: `-60` occupation, `-10` looting) and clean `error.log` for the `v2.1` event fixes (`darkages_121_on_conquest_control` remains verify-only). |

---

## 4. Key Identifiers, Triggers, Modifiers & Invariants

- **Domain Tax Scope (`1.21.0.3` Validated & Live-Tested):** `darkages_tax_plan1..5` use canonical `domain_tax_mult` (`MOD_DOMAIN_TAX_MULT`), confirmed live (+10% domain tax with `darkages_tax_plan1`).
- **Vassal Bureaucracy Count Alignment (Vanilla Vassal Limit Parity):**
  - `darkages_bureaucracy_counted_vassal_trigger` (`is_landed = yes`, `highest_held_title_tier >= tier_county`) is shared by both the `darkages_vassal_taxes` `on_action` (`any_vassal = { count >= 10 darkages_bureaucracy_counted_vassal_trigger = yes }`) and `darkages_bureaucracy_vassal_count` (`script_value`).
  - Excludes all Baron-tier direct vassals (mayors, castle barons, temple barons) and landless noble families (`is_landed = no` in Admin/Celestial realms), while counting Count+ Prince-Bishops/Archbishops — matching CK3's native Vassal Limit (`vassal_count`).
  - `darkages_vassal_bureaucracy.01` caches `scope:bureaucracy_vassal_count` once via `save_scope_value_as` instead of running ~48 repeated `any_vassal` scans, and closes the pre-existing `70–74` gap in Administrative (`_12_adm` now uses `>= 70`).
- **Spymaster Foreign-Ruler Selection Guard:** `darkages_spymaster.01`, `.05`, and `.13` now exclude `root` and `root.top_liege` in both `trigger` (`any_ruler`) and `immediate` (`random_ruler`), preventing `scope:enemy_ruler` / `scope:ruler` / `scope:darkages_ruler` from resolving to the player or their own top liege.
- **`#tierX` Wrapping Rule for Added Title Keys:** Applied `#tier0..#tier5 <val>#!` strictly to `^(baron|count|duke|king|emperor|hegemon)_` keys carrying person-title markers (`male|female|plural`), skipping bare `$alias$` references (`$other_key$`).
- **Critical Invariants (Do Not Break):**
  - All edited `.txt` and `.yml` files remain **UTF-8 with BOM (`EF BB BF`) + CRLF** (`gui/titleformatting.gui` remains BOM-less per existing GUI convention); all edited script/GUI lines carry `#DA_FIX8`.
  - Never delete the `6` intentional 1-byte UTF-8 BOM building stubs in `darkages/common/buildings/`.
  - Preserve `zz_darkages_121_economy_defines.txt` load precedence over `darkages_defines.txt` and keep existing Mizyks lines intact in `darkages/localization/polish/`.

---

## 5. Verification, Wiki Sync & Remaining Live Checklist

- **Round 1 Live Playtest Results (Confirmed by Maintainer):**
  - `darkages_tax_plan1`: `+10%` Domain Tax verified via `domain_tax_mult`.
  - `darkages_vassal_bureaucracy.01`: quarterly recalculation verified (`level 5 -> level 2` at `16` raw landed vassals); revealed baron/mayor overcounting vs. vanilla Vassal Limit (`9/16`), now fixed via Count+ filter.
  - Event IDs: `darkages_piety.06`, `darkages_piracy.07/.08`, `darkages_guardian_changes_culture_religion.04`, `darkages_more_illnesses.05` all fire cleanly.
  - `v2.1` fixes: `add_deviant.02`, `legitimacy.05`, `spouse.01` no longer produce errors.
  - UI & war control: `titleformatting.gui` Count `#tier1` color works; war occupation at baseline `>= 70` dropped control `80 -> 10` (`-60` occupation, `-10` looting).
- **Automated Static Checks & Logic Simulation (Passed After Last Edit via `verify_fix8.py` in scratch):**
  - Verified UTF-8 BOM (`EF BB BF`), zero double-BOM, and CRLF across 100% of modified `.txt`/`.yml` files; `titleformatting.gui` BOM-less; `6/6` building stubs intact (`3` bytes).
  - Verified balanced `{}` on all modified `.txt`/`.gui` files and 1-to-1 consistency of all `67` `darkages_vassals_bureaucracy_*` modifier IDs across `darkages_character_modifiers.txt`, `darkages_primary_on_actions.txt`, and `darkages_vassal_taxes.txt`.
  - Simulated all integer counts `0..200` across Standard (`_1..19`), Administrative (`_1_adm..24_adm`, confirming `70–74` -> `_12_adm`), and Celestial (`_1_celestial..24_celestial`), plus King of Poland (`9 Count+ + 7 barons/mayors + unlanded Realm Priest`), Admin (`12 governors + 20 landless families + 15 mayors`), and Spymaster `.01`/`.05`/`.13` target-exclusion scenarios.
- **Wiki Sync Follow-Up Note (`FEATURE_dark-ages-wiki`):**
  - Because the standalone Astro wiki (`wiki/`) lives on branch `FEATURE_dark-ages-wiki` (not yet merged into `HML`), update the following `6` trilingual wiki files on `FEATURE_dark-ages-wiki` (or right after `FIX_8` and `FEATURE_dark-ages-wiki` converge in `HML`) to match the Count+ bureaucracy rule, closed `70–74` Admin tier, and Spymaster fix:
    - `wiki/src/content/docs/realm/vassals-and-bureaucracy.mdx`
    - `wiki/src/content/docs/pt-br/realm/vassals-and-bureaucracy.mdx`
    - `wiki/src/content/docs/pl/realm/vassals-and-bureaucracy.mdx`
    - `wiki/src/content/docs/updates/ck3-1-21-guide.mdx`
    - `wiki/src/content/docs/pt-br/updates/ck3-1-21-guide.mdx`
    - `wiki/src/content/docs/pl/updates/ck3-1-21-guide.mdx`
- **Remaining Final `-debug_mode` Re-test Checklist:**
  1. Launch CK3 `1.21.0.3 (Florin)` with `-debug_mode` and confirm **0** `should be in utf8-bom encoding` warnings in `error.log`.
  2. Test King of Poland (`9` Count+ vassals + barons/mayors) via `event darkages_vassal_bureaucracy.01` and quarterly pulse: confirm existing penalty clears (`< 10` Count+), re-applies at `10` Count+ (`_1`), and clears again when dropping back below `10`.
  3. Test `event darkages_spymaster.05` (especially option C / D) and confirm `enemy_ruler` is never `root` or `root.top_liege` and produces zero self-opinion errors in `error.log`.
  4. Verify `darkages_121_on_conquest_control` live after conquering a county, and update [`docs/11-compatibility-bugs-and-121-migration.md`](../../11-compatibility-bugs-and-121-migration.md) + [`docs/12-update-plan-and-conflicts-121.md`](../../12-update-plan-and-conflicts-121.md) before merging `HML -> main`.
