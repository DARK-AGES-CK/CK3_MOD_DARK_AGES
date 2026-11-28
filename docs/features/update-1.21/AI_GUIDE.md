[← Back to Index](../../INDEX.md)

# Feature AI Guide: `update-1.21` (`Dark Ages 3.62 -> CK3 1.21.0.3 Florin v2.1`)

> **Baseline:** PR `#1` (`fb4e066`, branch `update-1.21`, commit `26b6a80`) by **Mizyks** (also author of the Polish translation, Workshop ID `3821407408`).  
> **Upstream Changelog:** [`docs/CHANGES_1.21_EN.md`](../../CHANGES_1.21_EN.md) | **Human Summary:** [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md)

---

## 1. Metadata & Verified Post-Merge Metrics

| Metric | Value (`HEAD`) | Notes |
| :--- | :---: | :--- |
| **Mod Version / Supported CK3** | `3.62 + CK3 1.21 update v2.1` / `1.21.*` | Tested against installed `1.21.0.3 (Florin)` (`dlcs` incl. `EP5 Silk and Silver`, `CE3 By God Alone`) |
| **Git Diff vs `f5f378d` (`3.62`)** | `+36` files, `~217` modified, `-1` deleted | Deleted empty `New Documento de Texto.txt` |
| **Total Files in `darkages/`** | `537` | Up from `503` in `3.62` |
| **Same-Path Vanilla `.txt` Overrides** | `156` | `155` active + `1` intentional rule omission (`advantage_damage_effect` in `00_game_rules.txt`) |
| **Dead `1.20` Script Tokens Remaining** | **`0` files** | `development_*`, `county_opinion*`, `monthly_county_control_*`, `tax_mult`, `common_tradeport_01`, `decrease_*_authority_effect` all eliminated |
| **Building ID Collisions / Obsolete IDs** | **`0` / `0`** | Verified across all `14` files in `common/buildings/` vs vanilla `1.21.0.3` |
| **Inline Tag Convention** | `#DA_121`, `#DA_121 2.0`, `#DA_121 2.1` | Plus Mizyks' 3-way merge rule across `1,442` checks (`1,276` kept, `137` rescaled, `129` removed in 1.21, `6` restored in `2.0`) |

---

## 2. Core New Systems & Added Files (`darkages/`)

### 2.1 Economy & Trade Defines (`common/defines/zz_darkages_121_economy_defines.txt`)
- `NDomain.TAX_AT_MAX_COUNTY_PROSPERITY = 0.125` (vanilla `1.21`: `0.25`; retains DA's `-50%` ratio vs `1.20` `0.5 -> 0.25`).
- `NTrade.BUY_PRICE_SCALAR = 0.95` (restored to vanilla in `2.1`; `2.0` used `0.76`, accidentally discounting purchases), `NTrade.SELL_PRICE_SCALAR = 0.8` (vanilla `1.0`; cuts trade income by `20%`).
- `NCounty.COUNTY_CONTROL_LOSS_ON_HOSTILE_OWNER_CHANGE = 0` (disables hardcoded define loss so conquest loss scales dynamically via `on_title_gain`).

### 2.2 Baseline-Scaled County Control (`common/script_values/darkages_121_control_values.txt`)
- **Thresholds** (`darkages_121_control_10 / 20 / 35 / 49 / 50 / 75 / 90`): `min(county_control_baseline, 35 * fraction)` (`3.5 / 7 / 12.25 / 17.15 / 17.5 / 26.25 / 31.5`). Prevents large cities (`province_size` penalty up to `-85`) from counting as permanently "low control" while anchored to the `35` default baseline.
- **Event / Decision Loss Factor** (`darkages_121_control_loss_factor`): `clamp(county_control_baseline, 0, 70) / 70` (`0.5x` at `35`, `1.0x` at `>=70`, `0` at `<=0`), applied across Dark Ages control losses and `darkages_bankrupt.txt`.
- **War / Raid / Conquest Factor** (`darkages_121_war_control_loss_factor`): `clamp(county_control_baseline, 0, 70) / 35` (`1.0x` at `35`, `2.0x` at `>=70`, `0` at `<=0`):
  - `common/on_action/army_on_actions.txt`: vanilla `1.21.0.3` copy modifying only `3` lines (`L246` occupation `-30`, `L754` siege loot `-5`, `L1117` barony raid `-5`). **Must be re-diffed after every CK3 patch.**
  - `common/on_action/darkages_121_conquest_control_on_actions.txt`: `on_title_gain -> darkages_121_on_conquest_control`, applying `-7 * darkages_121_war_control_loss_factor` on `tier_county` `conquest*` transfers.
- **Helpers:** `darkages_121_recent_estates_years` (`max(0, 16 - age) + 6` extracted from `darkages_death.txt` because `1.21` rejects inline `years = { ... }` calculation) and `darkages_121_escort_skill` (`stewardship + martial`).

### 2.3 Buildings Reorganization & `8` New `1.21` Income `script_values/`
- **`6` intentional 1-byte UTF-8 BOM stubs** suppressing obsolete `1.20` paths: `00_admin_buildings.txt`, `00_legendary_buildings.txt`, `00_special_buildings.txt`, `00_standard_economy_buildings.txt`, `00_tribal_buildings.txt`, `ccp3_special_buildings.txt`.
- **`5` newly added vanilla `1.21` paths:** `01_duchy_office_buildings.txt` (only `celestial_great_barracks_01` modified in `2.0`), `holding_buildings/00_tribal_buildings.txt`, `special_buildings/00_legendary_buildings.txt`, `special_buildings/00_special_buildings.txt`, `special_buildings/ccp3_special_buildings.txt`.
- **`3` rebased existing files:** `00_duchy_capital_buildings.txt`, `99_ach_buildings.txt`, `tgp_great_project_buildings.txt` (`celestial_great_barracks_01` moved out).
- **`8` new `1.21` district/estate/trade-post income `script_values/` overrides:** `00_east_asian_estate_income_values.txt`, `00_estate_income_values.txt`, `10_japanese_manor_income_values.txt`, `00_special_building_need_values.txt` (`x0.5`); `00_resource_building_values.txt`, `00_tribal_resource_building_values.txt`, `gdp_trade_post_building_values.txt`, `regular_building_values.txt` (`x0.8`).

### 2.4 Modifiers, Events, Vanilla Balance & Localization
- `common/modifiers/00_basic_modifiers.txt`: `monthly_urban_tax` (settlement size 2–10) `x0.8`; popular opinion/control tax penalties `x0.67` (from old `0.33`), levy bonuses `x1.3` (from old `0.66`), levy penalties `x1.2`.
- `common/script_values/00_basic_values.txt`: `minor_gold_min_value = 7` (was `10`), `medium_gold_min_value = 8` (was `20`).
- `common/modifiers/darkages_county_modifiers.txt` (`166` lines changed): `county_opinion_add -> popular_opinion_add`, `development_growth* -> prosperity_growth*`, `tax_mult -> all_tax_mult`, `monthly_county_control_* -> monthly_control_change_when_below/above_baseline_add`.
- `common/modifiers/darkages_character_modifiers.txt`: `darkages_tax_plan1..5` changed `tax_mult -> all_tax_mult`.
- `common/decisions/darkages_decisions.txt` & `events/darkages_piracy.txt`: `common_tradeport_01 -> is_coastal = yes`.
- `events/darkages_bankrupt.txt`: `decrease_*_authority_effect -> change_authority_effect = { CHANGE = -1 }`; `change_development_level -> change_prosperity_level`.
- `events/darkages_check_development.txt`, `darkages_trade.txt`, `darkages_tyranny.txt`: migrated `development_* -> prosperity_*`.
- `common/decisions/00_dynasty_decisions.txt`: AI founds cadet branches only above duke tier.
- `music/in_game/darkages_music.txt`: removed `37` obsolete `faith:insular_celtic` triggers.
- **Localization:** Added `darkages_121_l_<lang>.yml` (`3` tooltip keys) and `replace/darkages_121_prosperity_l_<lang>.yml` (`20` `[prosperity|E]` keys) in all `9` languages; updated control-death tooltips (`4,670` keys in `darkages_CK3_l_english.yml`); **`localization/polish/`** contains Mizyks' complete Polish translation.

---

## 3. Bugs Fixed in `update-1.21 (v2.1)`

1. `events/darkages_legitimacy.txt:L9` (`= =` syntax error) & `.05` (seneschal appointed only if vacant & allowed).
2. `events/darkages_vassal_taxes.txt` (fixed missing `70–74` vassal tier `count >= 75 -> 70`) + `darkages_primary_on_actions.txt` (clear `_1/_2` and `_1_adm/_2_adm` when vassals drop `< 10`, fixed `darkages_herd_control_activated -> _enabled`, moved `chance_to_happen = 35` inside `random_events` in `darkages_landless_medley`).
3. `00_dynast_interactions.txt` (`darkages_disinherited_count -> darkages_disinherited_counter`).
4. `darkages_char_gen.txt:L175` (`poet -> lifestyle_poet`).
5. `darkages_add_deviant.txt` (`.02` skips open deviants/children) & `darkages_spouse.txt` (`.01` prevents self-opinion).
6. Saved 6 `.txt` files with UTF-8 BOM; deleted `New Documento de Texto.txt`.

---

## 4. Remaining Open Issues & Verification Watch Items

- **Still-open pre-existing bugs:** `gui/titleformatting.gui:L13` (`format ==`); `4` zero-padded ID mismatches (`darkages_piety.02->.6`, `darkages_piracy.06->.7/.8`, `darkages_guardian_changes_culture_religion.03->.04/.4`, `darkages_more_illnesses.03->.05/.5`); `darkages_check_development.txt` level `19` gap (`< 19` vs `> 19`); unhooked `darkages_herd_complications`; duplicates (`darkages_defines.txt`, `darkages_county_merc_traders`, `darkages_opinion_relieved`); dead events (`darkages_battlefield_mastery.01/.02`, `darkages_sexuality.02`, `darkages_landless_medley.54`).
- **`v2.1` audit watch items (for follow-up branches):**
  1. Verify `all_tax_mult` on `darkages_tax_plan1..5` (`darkages_character_modifiers.txt`) works in character scope (vanilla `1.21` uses `domain_tax_mult` on characters).
  2. Non-English Polish comment `# Poprawka: zdejmij modyfikator...` in `darkages_primary_on_actions.txt:L1620` — translate to English; also expand `< 10` bureaucracy cleanup if rulers drop directly from higher tiers (`>= 20`) or hold `celestial` modifiers.
  3. Update stale `[county_opinion|E]` / `[development|E]` in `replace/darkages_replace_locs_l_english.yml` and evaluate adding `267` `1.21` republic keys in non-Polish `replace/culture_titles_*.yml`.
  4. Review explicit integration for `merchant_government`, playable `republic_government` (`treasury`), `ecclesiastical_government`, `carnival`, and `creditor`/`debtor` loans.
  5. Confirm the `3` items flagged in `CHANGES_1.21_EN.md` Section `Not yet confirmed in game`: high-baseline occupation control loss (`-60` at baseline `70`), conquest control loss (`darkages_121_on_conquest_control`), and the `3` fixed events (`darkages_add_deviant.02`, `darkages_legitimacy.05`, `darkages_spouse.01`).
