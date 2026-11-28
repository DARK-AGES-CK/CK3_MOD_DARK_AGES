[← Back to Index](INDEX.md)

# 09 — Vanilla Overrides: Economy, Buildings, Warfare, Values & Traits

> **Scope:** All rebased economy, building, domicile, Men-at-Arms (`MaA`), modifier, scripted-effect/cost/relation, trait, and `script_values` overrides (`72` files total after `v2.1` additions), including the `6` legacy building stubs, `5` new `1.21` building files, `8` new `1.21` district/estate/trade-post `script_values/` files, and `10` rebased MaA files.
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`**.

---

## 1. Buildings & Domiciles (`14` files in `common/buildings/` + `2` Domiciles)

All building files were migrated cleanly to CK3 `1.21.0.3` with **`0` ID collisions and `0` obsolete `1.20` buildings loaded**:

| File (`common/`) | Status in `v2.1` | Key Changes & Restored Dark Ages Balance (`DA_121`) |
| :--- | :--- | :--- |
| `buildings/00_admin_buildings.txt`, `00_legendary_buildings.txt`, `00_special_buildings.txt`, `00_standard_economy_buildings.txt`, `00_tribal_buildings.txt`, `ccp3_special_buildings.txt` (`6` files) | **Intentional `1`-byte UTF-8 BOM empty stubs** | Suppress obsolete `1.20` vanilla paths so legacy buildings do not double-load alongside `1.21` subfolders. **Do not delete.** |
| `buildings/holding_buildings/00_tribal_buildings.txt` *(new in `v2.1`)* | Rebased `1.21` (`2` blocks: `tribe_01..02`) | Moved from root `buildings/`; preserves `tribe_02` Dark Ages slot tuning (`building_slot_add`) |
| `buildings/special_buildings/00_special_buildings.txt` (`201` blk), `ccp3_special_buildings.txt` (`26` blk), `00_legendary_buildings.txt` (`5` blk) *(new paths in `v2.1`)* | Rebased `1.21` | `1.21` relocation into `special_buildings/`. Restores `tabriz_bazaar`, `gurganj_bazaar`, `tower_of_pisa`, `trade_good_need`; retains DA nerfs (`legendary_statue` `stationed_maa_damage_add = 5`, etc.). **`2.0` restored:** `Cluny Abbey II` (`3.75`), `Great Mosque of Damascus` (`2.5`), and `Palace of Ghana` (`2.5`) `control_baseline`; **`1.0`:** `Charnel Grounds II` (`negate_health_penalty_add = 0.05`, epidemic resistance `5`, piety `0.16/mo`), `Royal Mausoleum` (`25` funeral piety) |
| `buildings/01_duchy_office_buildings.txt` *(new in `v2.1`)* | Clean `1.21` copy (`134` blk) | Only `celestial_great_barracks_01` modified (`2.0`: `-5%` MaA recruitment cost & stationed maintenance) |
| `buildings/00_duchy_capital_buildings.txt` (`81` blk), `99_ach_buildings.txt` (`12` blk), `tgp_great_project_buildings.txt` (`11` blk) | Rebased `1.21` | Removes `celestial_great_barracks_01` duplicate from `tgp_great_project_buildings.txt`. `1.0` tunes `Military Academy` (knights `1/2/2`, effectiveness `+0.8/1.6/2.4%`, advantage `+5`, MaA limit `+1` at tier 3 only), `March` (`hostile_raid_time 0.2/0.225/0.27`), `Royal Armory` (`0.02/0.03`), and `oath_*_building` costs |
| `domiciles/buildings/00_camp_buildings.txt` | Rebased `1.21` | Halves camp provision capacity (`camp_main_02..04` -> `50/75/100`) and cuts `maa_toughness_mult` (`0.05 -> 0.02`) |
| `domiciles/buildings/00_estate_buildings.txt` | Rebased `1.21` | Rescaled onto `1.21` estate system; **`2.0` restored:** `Watchtowers 1-6` capital county control change (`0.02`) |

---

## 2. Men-at-Arms (`common/men_at_arms_types/`, `10` files, Rebased `1.21`)

All `10` files were rebased onto `1.21.0.3`, keeping Dark Ages' hallmark **halved regiment `stack` sizes** (`100 -> 50`, `50 -> 25`, `25 -> 13`) while restoring `1.21` fields (`control_value`) and new units (including `condottieri` in `00_cultural_maa_types.txt`):
- `00_maa_types.txt`, `00_cultural_maa_types.txt`, `00_fp3_maa_types.txt`, `00_holy_order_maa_types.txt`, `00_regional_maa_types.txt`, `01_accolade_maa_types.txt`, `01_fp1_maa_types.txt`, `07_ep3_maa_types.txt`, `09_mpo_maa_types.txt`, `10_tgp_maa_types.txt`.

---

## 3. Vanilla Modifiers, Traits, Costs, Effects & Relations (`16` files, Rebased `1.21`)

| File (`common/`) | Key Dark Ages Changes & `1.21` Tuning (`v2.1`) |
| :--- | :--- |
| `modifiers/00_basic_modifiers.txt` | Retains `+0.05` monthly lifestyle XP per attribute point and `-0.01 army_maintenance_mult` per martial; preserves `province_size_level_0..10`, `popular_opinion_level_0..8`, `county_control_level_0..20`. **`v2.1` balance:** `monthly_urban_tax` (size `2–10`) `x0.8`; popular opinion & control tax penalties `x0.67` (from DA's old `0.33`), levy bonuses `x1.3` (`0.66`), levy penalties `x1.2` (`-95%..-6%` control `0..9`; `-24%..-6%` popular opinion `0..3`) |
| `modifiers/00_perk_modifiers.txt` | Preserves all `17` merchant/company perk modifiers; ports DA adjustments (`popular_opinion_add`) |
| `modifiers/00_artifact_modifiers.txt`, `00_wanderer_lifestyle_modifiers.txt`, `06_ce1_modifiers.txt`, `07_ep3_modifiers.txt` | Rebased cleanly onto `1.21` (`prosperity_*`, `popular_opinion_add`, `control_baseline`, Marco Polo & trade artifacts preserved) |
| `traits/00_traits.txt` | Rebased `1.21` preserving `merchant_associate`, `adopted_no_inheritance`, `education_republican_knowledge_5`, `lifestyle_merchant`, `dealbreaker`; retains `spindly`/`scaly` `opposites = { beauty_good }` |
| `scripted_costs/00_costs.txt` | Preserves `create_trade_route` & `edit_trade_route`; retains DA culture reform/diverge discounts (`5000->2500`, `20000->5000`, etc.) |
| `scripted_relations/00_scripted_relations.txt` | Preserves all puppet & debt relations (`external_clerical_*`, `external_ruler_*`, `puppet_*`, `creditor`, `debtor`); retains extreme DA polarity (`friend 100`, `best_friend 200`, `rival -100`, `nemesis -200`) |
| `scripted_effects/` (`6` files) | Rebased `00_activity_effects.txt` (preserves `disburse_carnival_rewards`), `00_mongol_invasion_effects.txt`, `00_wanderer_lifestyle_effects.txt`, `03_dlc_fp2_scripted_effects.txt`, `03_dlc_fp3_scripted_effects.txt` (`add_house_unity_interaction_effect`), `05_dlc_fp3_scripted_effects.txt` |
| `scripted_modifiers/` (`2` files) | `00_diarchy_scripted_modifiers.txt` & `00_marriage_scripted_modifiers.txt` (injects `# DARK AGES` marriage AI deterrence) |

---

## 4. `common/script_values/` Overrides (`28` Rebased Files + `darkages_121_control_values.txt`)

### 4.1 New `1.21` Building, District, Estate & Trade-Post Scaling (`8` Added Files in `v2.1`)

| File (`common/script_values/`) | Lines | `DA_121` Lines | Scaling Rule Applied |
| :--- | :---: | :---: | :--- |
| `00_east_asian_estate_income_values.txt` | `32` | `10` | Estate incomes `x0.5` |
| `00_estate_income_values.txt` | `36` | `26` | Estate incomes `x0.5` |
| `10_japanese_manor_income_values.txt` | `13` | `7` | Manor incomes `x0.5` |
| `00_special_building_need_values.txt` | `40` | `14` | Special building need taxes `x0.5` |
| `00_resource_building_values.txt` | `2058` | `190` | District/resource building taxes `x0.8` |
| `00_tribal_resource_building_values.txt` | `561` | `162` | Tribal district building taxes `x0.8` |
| `gdp_trade_post_building_values.txt` | `103` | `10` | Trade post building taxes `x0.8` |
| `regular_building_values.txt` | `514` | `13` | Regular district building taxes `x0.8` |

### 4.2 Existing `20` Rebased `script_values/` Files

- **`00_basic_values.txt`:** compresses static gold ceilings (`15/25/50/125/300/500`); **`v2.1` lowered `minor_gold_min_value = 7` (was `10`) and `medium_gold_min_value = 8` (was `20`)**.
- **`00_building_values.txt`:** rebased on `1.21` preserving district slot limits (`province_regular_district_slot_limit`) & domicile/building AI weights.
- **`00_scheme_values.txt` & `00_court_position_values.txt`:** preserve Guelph/Ghibelline (`odds_gg_*`), merchant schemes, and new `1.21` court position salaries while injecting `darkages_court_positions_cost_rule` and agent skill multipliers.
- **Remaining `16` rebased `script_values/` files:** `00_activity_values.txt` (incl. `carnival_*`), `00_culture_values.txt`, `00_dynasty_values.txt`, `00_ep1_script_values.txt`, `00_goverment_values.txt`, `00_interaction_values.txt`, `00_lifestyle_values.txt`, `00_stress_values.txt`, `00_unity_values.txt`, `01_dynamic_values.txt` (higher title costs `250/500/1000/1500` & battle rewards), `02_religion_values.txt`, `04_ep2_accolade_values.txt` (`12`/`18`), `04_ep2_hunt_values.txt` (`cooldown 5y`), `99_court_chaplain_values.txt`, `99_marshal_values.txt` (`divide = 15`), `99_spouse_councillor_values.txt` (`divide = 6`).
