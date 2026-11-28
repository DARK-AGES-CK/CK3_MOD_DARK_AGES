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
| **Status** | `In Progress` (Code Fixes Applied — Awaiting Live `-debug_mode` Playtest) |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Issue Reference** | GitHub Issue `#8` |
| **Inline Code Tag** | `#DA_FIX8` |

---

## 2. Technical Scope & Design

- **Problem / Goal:** Resolve the 7 remaining technical conflicts, script/GUI bugs, outdated `replace/` localization concepts, conflicting duplicate definitions, and unconfirmed `v2.1` behaviors against CK3 `1.21.0.3 (Florin)` (tracked in GitHub Issue `#8`).
- **Architectural Approach:** Surgical bug-fix branch scoped strictly to technical and compatibility issues left after `update-1.21 (v2.1)`. Gameplay balance work for *Silk and Silver* (`EP5`) and *By God Alone* (`CE3`) (e.g., `condottieri` stack size, `carnival.txt`, `control_baseline_add` modifiers, merchant/ecclesiastical economy tuning, new government handling, piracy narrowing, and overlapping loans) is intentionally **out of scope** and belongs to a separate follow-up `FEATURE_*` branch. Every modified `.txt` and `.yml` file preserves **UTF-8 with BOM**, carries English `#DA_FIX8` tags, preserves all `6` 1-byte BOM building stubs, and preserves Mizyks' community translation in `darkages/localization/polish/`.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose & Symbols Changed |
| :---: | :--- | :--- |
| `Modified` | `darkages/common/modifiers/darkages_character_modifiers.txt` | `L172–L199`: `darkages_tax_plan1..5` (granted by `darkages/events/darkages_steward.txt` via `add_character_modifier`) — migrated `all_tax_mult` (`0.1`..`0.25`) to canonical character-scoped `domain_tax_mult` (`MOD_DOMAIN_TAX_MULT`). |
| `Modified` | `darkages/common/on_action/darkages_primary_on_actions.txt` | `L1620–L1691`: expanded `< 10` vassals cleanup in `darkages_vassal_taxes` from `4` checks to all **`67`** modifiers (`_1..19`, `_1_adm..24_adm`, `_1_celestial..24_celestial`), and translated Polish comment (`L1620`) to English; `L1791`: removed retired unhooked `darkages_herd_complications` (superseded by `darkages_zud_complications` hooked at `L160`). |
| `Modified` | `darkages/events/darkages_piety.txt` | `L476` vs `L1486`: aligned caller `id = darkages_piety.6` -> `darkages_piety.06` (matching existing `.06` loc keys). |
| `Modified` | `darkages/events/darkages_piracy.txt` | `L966`/`L978` vs `L1028`/`L1072`: aligned callers `.7`/`.8` -> `.07`/`.08` (matching existing `.07`/`.08` loc keys). |
| `Modified` | `darkages/events/darkages_guardian_changes_culture_religion.txt` | `L192`/`L196` vs `L203`: aligned event block `.4` -> `.04` (matching callers & `.04` loc keys). |
| `Modified` | `darkages/events/darkages_more_illnesses.txt` | `L354` vs `L480`: aligned death event block `.5` -> `.05` (matching caller & `.05` loc keys). |
| `Modified` | `darkages/gui/titleformatting.gui` | `L13`: fixed invalid operator `format == "color:{0.4,0.61,0.3}"` -> `=`. |
| `Modified` | `darkages/events/darkages_check_development.txt` | `L30`, `L90`, `L530`, `L593`: closed prosperity level `19` gap (`prosperity_level < 19` -> `<= 19`). |
| `Modified` | `darkages/localization/<8 non-Polish>/replace/darkages_replace_locs_l_<lang>.yml` | Replaced removed `1.20` concepts `[county_opinion|E]` -> `[popular_opinion|E]` and `[development|E]` -> `[prosperity|E]` in `of_the_people_perk_effect`, `first_of_the_people_perk_effect`, `souvenirs_aplenty_perk_effect`, `first_souvenirs_aplenty_perk_effect` across all `8` non-Polish folders (`polish/` was already updated). |
| `Modified` | `darkages/localization/<all 9>/replace/{culture_titles,dlc_tgp_cultural_titles}_l_<lang>.yml` | Synced missing `1.21.0.3` title keys across all **`9`** languages: `+266` keys in `culture_titles` for `english` & `polish` (`+351` in the other `7` langs, which also lacked `85` earlier `AUH` keys) and `+65` keys in `dlc_tgp_cultural_titles`; `polish/` sourced official vanilla `1.21.0.3` Polish strings while preserving all existing lines. |
| `Modified` | `darkages/common/defines/darkages_defines.txt` | `L29–L34`: removed shadowed `MONTHLY_INFLUENCE_GAIN_ALLIED_TO_HOUSE_HEAD = 0.25` (overwritten by `0.5`) and duplicate `MONTHLY_INFLUENCE_GAIN_BEING_GOVERNOR = 0.5`; `L106–L107`: removed `3` obsolete `1.20` `NDomain` defines; `L152`–`L178`: merged split `NMercenary` blocks into one block. |
| `Modified` | `darkages/common/modifiers/darkages_county_modifiers.txt` | `L421`: removed shadowed duplicate `darkages_county_merc_traders` block (which was always overwritten by the `-20 popular_opinion_add` block right below it). |
| `Modified` | `darkages/common/opinion_modifiers/darkages_opinions.txt` | `L277`: removed shadowed duplicate `darkages_opinion_relieved` (`opinion = 10`, always overwritten by `opinion = 15` at `L323`). |
| `Verify Only` | `army_on_actions.txt`, `darkages_121_conquest_control_on_actions.txt`, `darkages_121_control_values.txt`, `darkages_*.txt` | Pending live `-debug_mode` playtest for high-baseline occupation (`-60` at baseline `70`), `darkages_121_on_conquest_control`, `darkages_add_deviant.02`, `darkages_legitimacy.05`, and `darkages_spouse.01`. |

---

## 4. Key Identifiers, Triggers, Modifiers & Invariants

- **Domain Tax Scope Clarification (`1.21.0.3` Validated):** Vanilla `1.21.0.3` still retains `all_tax_mult` (`"Holding Taxes"`) on a few migrated character modifiers (`ce1_major_quarantine`, `major_epidemic_treatment`, `admin_eunuch_liege_1..3_modifier`), so `all_tax_mult` is not a dead token; however, `domain_tax_mult` (`MOD_DOMAIN_TAX_MULT: "[domain|E] [taxes|E]"`) is the canonical `1.21` character-scoped domain tax modifier (`00_steward_tasks.txt`, `00_stewardship_1_wealth_tree_perks.txt`, `00_merchant_company_buildings.txt`, `12_pam_modifiers.txt`) and matches `darkages_tax_plan1..5_desc` (*"executed in the Domain"*).
- **`#tierX` Wrapping Rule for Added Title Keys:** Applied `#tier0..#tier5 <val>#!` strictly to `^(baron|count|duke|king|emperor|hegemon)_` keys carrying person-title markers (`male|female|plural`), skipping bare `$alias$` references (`$other_key$`) to prevent nested `#tier` tags while preserving inherited coloring.
- **Critical Invariants (Do Not Break):**
  - All edited `.txt` and `.yml` files remain **UTF-8 with BOM** (`gui/titleformatting.gui` remains BOM-less per existing GUI convention); all edited script/GUI lines carry `#DA_FIX8`.
  - Never delete the `6` intentional 1-byte UTF-8 BOM building stubs in `darkages/common/buildings/`.
  - Preserve `zz_darkages_121_economy_defines.txt` load precedence over `darkages_defines.txt`.
  - Keep existing Mizyks lines intact in `darkages/localization/polish/`.

---

## 5. Verification & Known Edge Cases

- **Automated Static Checks (Passed After Last Edit):** Verified UTF-8 BOM presence (`EF BB BF`) on every modified `.txt` and `.yml` file, balanced `{}` across all modified `.txt`/`.gui` files, `0` remaining target bugs across all modified files, `0` missing vanilla `1.21.0.3` keys or malformed/nested `#tier` lines across all `9` `replace/` localization folders, `6/6` 1-byte BOM building stubs intact, `0` broken links and `0` non-English prose in `docs/`.
- **Remaining Live `-debug_mode` Playtest Checklist:**
  1. Boot CK3 `1.21.0.3 (Florin)` with `-debug_mode` and inspect `error.log` for zero errors in touched files.
  2. Verify `darkages_tax_plan1..5` (`Domain Taxes`), `< 10` vassal cleanup from high/Celestial tiers (`darkages_vassal_taxes`), Count `#tier1` formatting (`titleformatting.gui`), `[popular_opinion|E]`/`[prosperity|E]` perk tooltips, and `1.21` republic title colors.
  3. Confirm live Item 1.6 scenarios: high-baseline siege occupation (`-60` at baseline `70`), post-conquest control loss (`darkages_121_on_conquest_control`), and `darkages_add_deviant.02` / `darkages_legitimacy.05` / `darkages_spouse.01`.
  4. Update [`docs/11-compatibility-bugs-and-121-migration.md`](../../11-compatibility-bugs-and-121-migration.md) and [`docs/12-update-plan-and-conflicts-121.md`](../../12-update-plan-and-conflicts-121.md) before merging `HML -> main`.
