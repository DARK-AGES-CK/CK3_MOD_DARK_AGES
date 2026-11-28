[← Back to Index](INDEX.md)

# 12 — CK3 `1.21.0.3 (Florin)` Update Evaluation, Residual Audit & Balance Notes

> **Scope:** Post-update technical evaluation of **`update-1.21 (v2.1)`** against CK3 `1.21.0.3 (Florin)` + DLCs **`dlc031_ep5` (*Silk and Silver*)** & **`dlc030_ce3` (*By God Alone*)**, documenting which `1.20 -> 1.21` conflicts are now resolved, which edge cases remain open, and which gameplay balance opportunities remain for future feature branches.
> **Related Docs:** [Feature `update-1.21` AI Guide](features/update-1.21/AI_GUIDE.md) | [Feature `update-1.21` Human Overview](features/update-1.21/HUMAN_OVERVIEW.md) | [Bugs & Maintenance](11-compatibility-bugs-and-121-migration.md)

---

## 1. Resolution Matrix: Before (`3.62`) vs After (`update-1.21 v2.1`)

All `P0` structural breakages from the `1.20.1.2 -> 1.21.0.3` jump were resolved in PR `#1` (`26b6a80` -> `fb4e066`):

| Conflict Area | Original `1.20` Breakage Risk | Status After `update-1.21 (v2.1)` |
| :--- | :--- | :--- |
| **Buildings & Districts** | `229` ID collisions across moved paths + `196` obsolete `1.20` buildings | **RESOLVED:** `6` legacy files replaced with 1-byte UTF-8 BOM stubs; `5` `1.21` files placed in `holding_buildings/`, `special_buildings/`, `01_duchy_office_buildings.txt`; `3` existing files rebased (`0` collisions, `0` obsolete IDs) |
| **Wiped *Silk & Silver* / *By God Alone* / `1.21` Vanilla Blocks** | `38` overrides erased `merchant_government`, playable `republic_government`, `company_*` laws, `merchant_house_unity`, `puppets` / `creditor` / `debtor` relations, Guelph-Ghibelline schemes, `condottieri`, `control_value` MaA, `province_size_level_*`, etc. | **RESOLVED:** All `156` same-path overrides 3-way merged onto `1.21.0.3`; **`0` unintended wiped blocks** (only `advantage_damage_effect` intentionally omitted in `00_game_rules.txt` because `darkages_game_rules.txt` defines it) |
| **Dead `1.20` Tokens (`development_*`, `county_opinion*`, `tax_mult`, `monthly_county_control_*`, `common_tradeport_01`, `decrease_*_authority_effect`)** | `42` overrides + `12` custom `darkages_*` files broken at runtime | **RESOLVED:** **`0` dead `1.20` tokens** remaining across all `.txt` files in `darkages/` |
| **Trade & District Economy Inflation** | Static caps in `00_basic_values.txt` did not throttle `EP5` trade routes or `1.21` district/estate/manor/trade-post incomes | **RESOLVED (`v2.1`):** `NTrade.SELL_PRICE_SCALAR = 0.8`, `TAX_AT_MAX_COUNTY_PROSPERITY = 0.125`, `monthly_urban_tax x0.8`, and `8` new `1.21` income `script_values/` files scaled `x0.5` / `x0.8` |
| **County Control Baseline (`35`) Mismatch** | Legacy `< 75` / `< 90` checks and `-50` control drops clashed with `1.21` default baseline `35` & huge-city `-85` penalty | **RESOLVED (`v2.1`):** Dynamic `darkages_121_control_*` thresholds (`min(baseline, 35 * fraction)`) + `darkages_121_control_loss_factor` (`110x`) + `darkages_121_war_control_loss_factor` (`army_on_actions.txt` & `darkages_121_conquest_control_on_actions.txt`) |

---

## 2. Residual Technical Audit Items (Follow-Up Verification Needed)

While the `1.21` port is clean and playable, automated inspection after PR `#1` merged identified **6 concrete items** to check or fix on a dedicated branch:

| Priority | File(s) | Finding | Action Recommended |
| :---: | :--- | :--- | :--- |
| **P1** | `common/modifiers/darkages_character_modifiers.txt` | `darkages_tax_plan1..5` (`L175..L199`) migrated `tax_mult` to **`all_tax_mult`**. In vanilla `1.21`, `all_tax_mult` appears on county/holding modifiers whereas character modifiers use **`domain_tax_mult`** | Verify in-game whether `all_tax_mult` modifies domain income in character scope; switch to `domain_tax_mult` if inert |
| **P1** | `docs/CHANGES_1.21_EN.md:L116-L120` | Explicitly unconfirmed in live play: (1) high-baseline occupation control loss (`-60` at baseline `70`), (2) conquest loss via `darkages_121_on_conquest_control`, (3) `darkages_add_deviant.02`, `darkages_legitimacy.05`, `darkages_spouse.01` | Run targeted `-debug_mode` playtest scenarios and move confirmed items into feature docs |
| **P2** | `common/decisions/darkages_decisions.txt` & `events/darkages_piracy.txt` | `common_tradeport_01` was replaced with `is_coastal = yes` (works reliably, though any coastal county qualifies even without a `port_district`) | Decide whether to keep `is_coastal = yes` or tighten to `has_port_district = yes` |
| **P2** | `common/on_action/darkages_primary_on_actions.txt` | `< 10` vassals cleanup in `darkages_vassal_taxes` checks only `_1/_2` and `_1_adm/_2_adm`; contains non-English Polish comment at `L1620` | Generalize cleanup to `_1..19`, `_1_adm..24_adm`, `_1_celestial..24_celestial` and rewrite comment in English |
| **P2** | `localization/english/replace/` | `darkages_replace_locs_l_english.yml` still displays legacy `[county_opinion|E]` (`2x`) and `[development|E]` (`2x`); `culture_titles_l_english.yml` still lacks `267` new `1.21` title keys (`65` in `dlc_tgp_*`) | Update `[popular_opinion|E]` / `[prosperity|E]` and port Polish `replace/` title-color additions across remaining `8` languages |
| **P3** | `gui/titleformatting.gui`, `events/darkages_*.txt`, `darkages_defines.txt`, modifiers | Remaining pre-existing bugs documented in [11 — Bugs & Maintenance](11-compatibility-bugs-and-121-migration.md) (`format ==`, 4 `.0X`/`.X` ID mismatches, level `19` gap, duplicates, dead code) | Clean up together in a small `fix-preexisting-bugs` branch |

---

## 3. Gameplay Balance Notes & Future Feature Opportunities (`1.21 + EP5 + CE3`)

These areas remain unchanged in custom `darkages_*` scripts after `v2.1` and merit deliberate design evaluation as future feature branches:

### 3.1 New `1.21` Governments in Custom Dark Ages Pulses & Taxes
Custom `darkages_*` triggers still alternate mainly between `is_landed = yes`, `landless_adventurer_government`, and Eastern/Admin realms — **0 custom files explicitly check `merchant_government` or `ecclesiastical_government`**:
- **`merchant_government` (`Silk and Silver`):** Landless playable merchant companies are not feudal lords (`is_landed = no`) yet are not `landless_adventurer_government`. Verify in `darkages_primary_on_actions.txt` and `darkages_startup.txt` that merchant rulers receive appropriate mortality, stress, and intrigue pulses without inappropriate landed-county triggers.
- **Playable `republic_government` (`treasury = yes`, `monthly_treasury_from_vassals = 0.8`):** Monitor `darkages_vassal_bureaucracy.01` (`darkages_vassal_taxes.txt`) to ensure `-5%..-95%` vassal tax reductions do not cripple republic salary/military treasury budgets prematurely.
- **`ecclesiastical_government` (`By God Alone`):** Check how `ecclesiastical_domicile` holders interact with `darkages_piety.txt`, `darkages_seize_land_decision`, and `hof_ask_for_gold_interaction`.

### 3.2 `control_baseline_add` vs Control Change Speed
In `darkages_county_modifiers.txt`, `v2.1` cleanly migrated `monthly_county_control_growth_add` / `_decline_add` to `monthly_control_change_when_below_baseline_add` / `_when_above_baseline_add`. Under `1.21`, those modifiers change **convergence speed**, not the target equilibrium itself. If `darkages_increase_county_patrols_decision` (`_improve_control`), `_harsh_rule`, `_purge`, or `_bad_harvest` feel too weak over multi-year periods because control drifts right back to `35`, consider pairing speed modifiers with moderate `control_baseline_add` (`+5` to `+10` / `-5` to `-10`).

### 3.3 Urbanization (`darkages_check_development.txt`) Stacking With `province_size_level_*`
Vanilla `1.21` already penalizes high-settlement-size provinces (`province_size_level_5..10`) with up to `-25` `popular_opinion_add`, `-20` `epidemic_resistance`, `-85` `control_baseline_add`, and food demand. Playtest whether `prosperity_level` upkeep/penalties in `darkages_check_development.txt` (once `v2.1`'s lower control thresholds are factored in) balance well alongside native `province_size_level_*` pressure or need softening at high prosperity (`50+`).

### 3.4 Loan Synergy, `Carnival`, & `Men-at-Arms` `control_value`
- **Loans (`darkages_loans.txt` / `darkages_loan_dec`) vs `EP5` `creditor` / `debtor`:** Verify players cannot trivially stack Dark Ages loans with *Silk and Silver* company credit/debt mechanics without combined bankruptcy pressure, and test `darkages_bankrupt.05` on republic/merchant governments.
- **Carnival (`carnival` activity):** Audit `common/activities/activity_types/` and `carnival_*` values to confirm whether `carnival.txt` needs the same anti-spam (`chance_of_no_event = 75`) and gold-cost treatment as the `23` overridden activities.
- **MaA `control_value`:** With stacks halved (`100 -> 50`, `50 -> 25`), monitor whether keeping full vanilla `control_value` per regiment makes small stationed MaA disproportionately strong at raising county control compared to `1.21` vanilla.
