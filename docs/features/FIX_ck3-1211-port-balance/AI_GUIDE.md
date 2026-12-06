[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FIX_ck3-1211-port-balance`

> **Rule:** Keep this file **100% in English**, dense, and strictly factual. Update every section before merging into `main`.

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FIX_ck3-1211-port-balance` (from `HML`) |
| **Target CK3 Version** | `1.21.1` (`supported_version="1.21.*"`) |
| **Status** | `In Progress` |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Inline Code Tags** | `#DA_121`, `#DA_tax_balance`, `#DA_eventfix`, `#DA_conqueror`, `# DA: skill bonus capped`, `# DA: back to vanilla` |

---

## 2. Technical Scope & Design

Six independent change sets, all developed and observer-tested in a local test copy before being moved here:

1. **CK3 1.21.1 port.** 3-way merge (`vanilla 1.21.0.3` -> `Dark Ages` -> `vanilla 1.21.1`) of every overridden file that 1.21.1 touched. Files were LF-normalized before `git merge-file` to avoid false whole-file conflicts. Conflicts kept DA x0.8 scaling and took new vanilla keys. New 1.21.1 tax/levy values scaled x0.8 (tag `# DA_121: scaled (x0.8), was <vanilla>`). `port_prosperity_per_size_tier_1-5` use vanilla 1.21.1 values. Settlement size 10 `monthly_urban_tax = 0.8` (vanilla 1). Conqueror trait `monthly_income = 3` (vanilla).
2. **Building skill rule.** Skill modifiers (`diplomacy`, `martial`, `stewardship`, `intrigue`, `learning`, `prowess`) removed from non-final building levels; final-level values > 1 capped to 1. Six vanilla building files newly overridden for this. Palace of Ctesiphon level 2 gets `county_holder_character_modifier = { learning = 1 }`.
3. **Building advantage back to vanilla.** `@normal_advantage_scale_addition_per_tier = 2`, `@good_advantage_scale_addition_per_tier = 3` (DA had 1/2). DA military academy +5 advantage intentionally kept.
4. **Tax balance.** Every government (`00`, `01_japan`, `02_theocratic` government files, 20 governments) gets in `character_modifier`: `agricultural_tax_mult = -0.19`, `artisan_tax_mult = -0.19` (x0.65 of vanilla together with DA x0.8 base), `mining_tax_mult = -0.125`, `woodland_tax_mult = -0.125` (x0.7), `commerce_tax_mult = -0.06` (x0.75). Tribal and wanua governments already had -0.5 and were summed into one line each (e.g. `-0.69`, `-0.625`, `-0.56`). Religious, civic, urban and maritime taxes untouched (mostly trade-need driven).
5. **Event runtime fixes (`#DA_eventfix`).** Guards only, no design change: `exists = dynasty` before `add_dynasty_prestige`; `is_alive = yes` before effects on characters that can die in the same event; `NOT = { this = root }` before self-opinion; `NOT = { has_hook = root }` before favor hooks; `exists = scope:darkages_secret` before blackmail hooks; `can_marry_character_trigger` before `marry`; court membership checks before `remove_courtier_or_guest` / `add_courtier`; `secret_deviant_is_valid_trigger` before `add_secret`; `exists = capital_province` / `exists = liege` in triggers; `exists = liege` before `banish`; `darkages_fix_marriages.01` now uses `root.culture` / `root.faith` (location could have none).
6. **Conquerors.** `conquerors_frequency` default changed to `few_conquerors_frequency` (x0.5 AI chance).

---

## 3. Exact Files Touched

All paths are relative to `darkages/`. `Added` = newly overridden vanilla file.

| Action | Files | Change set |
| :---: | :--- | :--- |
| `Modified` | `common/activities/activity_types/{feast,funeral,tournament,university_visit}.txt`, `common/buildings/special_buildings/{00_legendary_buildings,ccp3_special_buildings}.txt`, `common/character_interactions/{00_alliance,00_character_interactions,00_religious_interactions}.txt`, `common/council_tasks/{00_court_chaplain_tasks,00_steward_tasks}.txt`, `common/culture/traditions/{00_maa_traditions,00_realm_traditions,00_societal_traditions}.txt`, `common/decisions/80_major_decisions.txt`, `common/decisions/dlc_decisions/03_fp2_decisions.txt`, `common/great_projects/types/00_great_project_types.txt`, `common/men_at_arms_types/{00_cultural_maa_types,00_fp3_maa_types,10_tgp_maa_types}.txt`, `common/modifiers/{00_basic_modifiers,00_wanderer_lifestyle_modifiers,06_ce1_modifiers,07_ep3_modifiers}.txt`, `common/on_action/{army_on_actions,travel_on_actions}.txt`, `common/on_action/dlc/ep2/ep2_tournament_on_actions.txt`, `common/script_values/{00_activity_values,00_court_position_values,00_lifestyle_values,00_resource_building_values,00_scheme_values,00_tribal_resource_building_values,01_dynamic_values,04_ep2_hunt_values,99_court_chaplain_values,99_spouse_councillor_values,gdp_merchant_values,regular_building_values}.txt`, `common/scripted_costs/00_costs.txt`, `common/scripted_effects/{00_activity_effects,00_mongol_invasion_effects,00_wanderer_lifestyle_effects,03_dlc_fp2_scripted_effects,05_dlc_fp3_scripted_effects}.txt`, `common/scripted_modifiers/00_marriage_scripted_modifiers.txt`, `common/situation/situations/tgp_dynastic_cycle.txt`, `common/traits/00_traits.txt`, `events/{birth_events,pregnancy_events}.txt`, `events/dlc/bp1/bp1_house_feud.txt`, `events/dlc/mpo/mpo_nomads_flavour_events.txt` | 1 (port) |
| `Modified` | `common/buildings/{00_duchy_capital_buildings,01_duchy_office_buildings}.txt`, `common/buildings/special_buildings/00_special_buildings.txt` | 1 + 2 |
| `Added` | `common/buildings/pam_buildings.txt`, `common/buildings/holding_buildings/{00_temple_buildings,temple_citadel_buildings}.txt`, `common/buildings/regular_district_buildings/{00_religious_community_district_buildings,00_temple_district_buildings}.txt`, `common/buildings/special_buildings/cp8_special_buildings.txt` | 2 |
| `Modified` | `common/script_values/00_building_values.txt` | 1 + 3 |
| `Modified` | `common/governments/00_government_types.txt` | 1 + 4 |
| `Added` | `common/governments/{01_japan_government_types,02_theocratic_government_types}.txt` | 4 |
| `Modified` | `events/darkages_{add_deviant,byz_nerf,chancellor,council,dread,estates_realm,fix_marriages,forge_heir,friends,landless_medley,marshal,spymaster}.txt` | 5 |
| `Modified` | `common/game_rules/00_game_rules.txt` | 6 |

Total: 78 files (70 modified, 8 added). No files deleted. The 6 empty 1-byte BOM building stubs are untouched.

---

## 4. Key Identifiers, Triggers, Modifiers & Invariants

- **Government modifiers:** `agricultural_tax_mult`, `artisan_tax_mult`, `mining_tax_mult`, `woodland_tax_mult`, `commerce_tax_mult` in each government `character_modifier`. These are additive with all other `*_tax_mult`; keep one line per key per government (duplicate keys were merged for tribal/wanua).
- **Script values:** `@normal_advantage_scale_addition_per_tier`, `@good_advantage_scale_addition_per_tier`, `port_prosperity_per_size_tier_1..5`, new 1.21.1 levy/tax values (x0.8).
- **Game rule:** `conquerors_frequency.default = few_conquerors_frequency`.
- **Invariants:** UTF-8 with BOM on every `.txt`/`.yml`; English-only comments; skill bonuses only on the final level of a building chain and never above +1; every `#DA_eventfix` guard must stay when re-merging vanilla events; future CK3 patches must 3-way merge the 8 newly overridden files too.

---

## 5. Verification & Known Edge Cases

- **Checks Run:** Load `error.log` with `-debug_mode`: 28,879 -> 123 lines after the port (remaining lines are pre-existing DA missing loc keys plus one vanilla Polish key). Observer run 1066 -> 1110 for income: peaceful realms stay positive (+2 to +7/month for kingdoms), deficits only from wars, excommunication, legend promotion and men-at-arms upkeep. Event errors from DA files dropped from several hundred to 4 per 15-minute observer run; those 4 sites are also guarded.
- **Unverified / Edge Cases:** Last 3 event guards (`darkages_spymaster.17`, `darkages_landless_medley.32` second option, `darkages_marshal.11`) and the conqueror default not yet confirmed in a fresh observer run. `confederation` errors in `00_marriage_scripted_modifiers.txt` are vanilla code and were left as is. 7 duplicated Polish loc keys (`setting_advantage_damage_effect_*`, `rule_advantage_damage_effect`) still to clean up in a follow-up.
