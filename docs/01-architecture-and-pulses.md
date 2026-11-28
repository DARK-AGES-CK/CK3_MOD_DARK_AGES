[← Back to Index](INDEX.md)

# 01 — Architecture, Boot Flow & Pulses (`on_actions`)

> **Scope:** Macro structure of Dark Ages, file loading & Jomini priority, post-lobby boot flow (`on_game_start_after_lobby`), temporal pulses (`quarterly`, `yearly`, `3_year`, `5_year`), conquest/war control hooks, and lifecycle `on_actions`.
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`** (`supported_version="1.21.*"`).

---

## 1. Anatomy & Loading Architecture

- **Metadata (`darkages.mod` / `darkages/descriptor.mod`)**: `version="3.62 + CK3 1.21 update v2.1"`, `supported_version="1.21.*"`, `remote_file_id="2975514448"`.
- **File inventory inside `darkages/` (`537` total files):**
  - **Custom logic, data & localization (`darkages_*` / `zz_*` / `1.21` additions):** `105` files in `events/darkages_*.txt` (`662` events, all `662` syntactically valid after fixing `darkages_legitimacy.01` in `v2.1`), custom definitions under `common/` (incl. `zz_darkages_121_economy_defines.txt`, `darkages_121_control_values.txt`, `darkages_121_conquest_control_on_actions.txt`), `gui/titleformatting.gui`, and new `darkages_121_*` / `replace/darkages_121_prosperity_*` `.yml` files across all `9` languages.
  - **Same-path vanilla `.txt` overrides (`156` files):** rebased onto CK3 `1.21.0.3` using a 3-way merge (adds new `1.21` paths such as `army_on_actions.txt`, `01_duchy_office_buildings.txt`, `holding_buildings/00_tribal_buildings.txt`, `special_buildings/`, and `8` new `1.21` income `script_values/` files).
  - **`6` intentional 1-byte UTF-8 BOM building stubs** in `darkages/common/buildings/` (`00_admin_buildings.txt`, `00_legendary_buildings.txt`, `00_special_buildings.txt`, `00_standard_economy_buildings.txt`, `00_tribal_buildings.txt`, `ccp3_special_buildings.txt`) that override legacy `1.20` vanilla paths cleanly so `1.20` buildings never double-load alongside `1.21` subfolders.
  - **Vanilla event overrides (`8` files):** `birth_events.txt`, `pregnancy_events.txt`, `bp1_dan_events.txt`, `activities/funeral_activity/funeral_events.txt`, `dlc/bp1/bp1_house_feud.txt`, `dlc/bp1/bp1_yearly.txt`, `dlc/bp1/bp1_yearly_events_claudia.txt`, `dlc/mpo/mpo_nomads_flavour_events.txt`.
  - **Reference `.info` files (`10`) & media assets (`200+`):** `149` music files (`146` audio + `3` definition `.txt`), `25` `.dds` textures, `9`-language localization trees (incl. Mizyks' complete Polish translation in `localization/polish/`).
- **Jomini load-order prefixes:**
  - `zz_darkages_121_economy_defines.txt` (`common/defines/`), `ai/zzzz_darkages_ai.txt`, and `zzzzzzzzzz_Dark_Ages_character_interactions.txt` ensure late loading after vanilla and third-party overhauls.

---

## 2. Boot Flow (`on_game_start_after_lobby`)

Defined in `darkages/common/on_action/darkages_primary_on_actions.txt:L1-L6`:

```mermaid
flowchart TD
    Boot["on_game_start_after_lobby (L1-L6)"] --> Adm["darkages_adm_maa (L219-L225)"]
    Boot --> Startup["darkages_startup (L227-L234)"]
    Adm --> AdmEv["darkages_adm_maa_fixes.01 (all rulers)"]
    Startup --> StartEv["darkages_startup.01 (player setup + global rules)"]
    StartEv -->|"applies game rules"| InitWorld["5% infertility | grace_period | talented_courtiers | starting_followers | levy_size"]
    StartEv -->|"if Opt A (tutorial)"| Chain["darkages_startup.02..08 + check_development.05 + stress_reduction_player.02"]
```

- **`darkages_adm_maa_fixes.01`** (`events/darkages_adm_maa_fixes.txt:L9-L392`): grants starting MaA regiments (`skoutatoi`, `ayrudzi`, `conrois`, `akritai`, `ballistrai`) to `title:e_byzantium` if `number_of_maa_regiments < 2`.
- **`darkages_startup.01..08`** (`events/darkages_startup.txt`): initializes rule-based modifiers/followers (updated in `v2.1` with `location = root.location` for spawned followers and null-safe `dynasty ?=`), and documents the **skill tiers** used throughout the mod (`darkages_startup.05`: `<2 Abysmal`, `<4 Very Poor`, `<6 Poor`, `<8 Below Average`, `8–11 Average`, `>=12 Above Average`, `>=15 Good`, `>=18 Very Good`, `>=21 World Class`).

---

## 3. Temporal Pulses in `darkages_primary_on_actions.txt`

| Vanilla Pulse Extended | Sub-`on_actions` Invoked | Direct Events |
| :--- | :--- | :--- |
| `quarterly_playable_pulse` | `da_diseases_2`, `darkages_wound_consequences`, `darkages_stress_reduction_player_character`, `darkages_increased_stress_aggressive_warfare`, `darkages_onaction_bankrupt`, `darkages_legitimacy_maintenance_player`, `darkages_landless_provisions_upkeep`, `darkages_vassal_taxes`, `darkages_ruthless_taxes_maintenance`, `darkages_quarterly_harsh_rule_domicile`, `darkages_remove_battlefield_mastery` | `darkages_celestial_fix.03/.04`, `darkages_dread_opinion.01`, `darkages_harsh_rule.01/.03`, `darkages_piracy.01/.31`, `darkages_war.12/.14` |
| `random_yearly_playable_pulse` | `da_lunacy_effects_on_action`, `da_death_events`, `da_piracy_events`, `da_war_events1/2`, `da_spymaster_warnings`, `darkages_vassal_rival`, `darkages_councillors_negative_op`, `darkages_estates_of_the_realm_request`, `darkages_ai_stress_fix_traits`, `darkages_vassal_range`, `darkages_steward_warning1..3`, `darkages_marshal_warning1`, `darkages_onaction_long_term_focus`, `darkages_high_stress`, `darkages_onaction_medley_1`, `darkages_marriage_fix`, `darkages_marriage_fix_2`, `darkages_corruption`, `darkages_yearly_harsh_rule_stress`, `darkages_landless_medley`, `darkages_landless_death` | `darkages_celestial_fix.01/.02`, `darkages_dread_opinion.01`, `darkages_harsh_rule.01/.03`, `darkages_piracy.01/.31`, `darkages_war.12/.14` |
| `random_yearly_everyone_pulse` | `da_malnourishment_on_action`, `da_less_warfare_women`, `da_diseases_1`, `da_deviant_sexparty`, `darkages_prestige_fix_ai`, `darkages_more_illnesses_on_action`, `darkages_infrastructure_uplift_normal`, `darkages_infrastructure_penalty`, `darkages_wound_consequences`, `darkages_fix_traits_minus`, `darkages_fix_traits_plus`, `darkages_genius_lunatic_fix_on_action`, `da_add_not_genetic_traits`, `darkages_add_experienced_politician_trait`, `darkages_personality_traits_change`, `darkages_ai_stress_fix`, `darkages_fertility_chance`, `darkages_oa_sodomites`, `darkages_ruthless_taxes_maintenance`, `darkages_clear_genetic_flags`, `darkages_dynasties_uplift` | — |
| `three_year_playable_pulse` | `darkages_onaction_hooks`, `darkages_onaction_medley_2`, `darkages_minor_nobles`, `darkages_celibacy_temptation`, `da_deviant_invitation`, `darkages_steward_warning4`, `darkages_zud_complications`, `darkages_nomads_more_culling`, `darkages_ai_alliances` | — |
| `five_year_everyone_pulse` | `da_add_deviant`, `darkages_hero`, `darkages_apply_infertile`, `da_guardians_change_culture_religion` | — |
| `five_year_playable_pulse` | `darkages_low_stats`, `darkages_framed_player`, `darkages_onaction_medley_3`, `darkages_influence_bonus`, `darkages_influence_medley`, `darkages_ruthless_taxes`, `darkages_byzantium_nerf` | `darkages_benefits.01` |

---

## 4. Major `on_action` Groups & `v2.1` Updates

- **Mortality, Health & Spymaster (`04`):** `da_death_events` (17 weighted assassination/death triggers under `darkages_murders_rule`), `da_spymaster_warnings` (10 warnings, weight `20` each), `da_diseases_1/2`, `darkages_more_illnesses_on_action`, `darkages_wound_consequences`.
- **Dynamic Content Medleys (`04`, `05`, `06`):** `darkages_onaction_medley_1` (`35` council/vassal/legitimacy events), `darkages_onaction_medley_2` (`37` prestige/dread/tyranny/renown/piety/spouse/vassals/legitimacy), `darkages_onaction_medley_3` (`32` friends/trade/provinces/enemies/council/legitimacy).
- **Periodic Economy, Realm & War (`05`):**
  - `darkages_vassal_taxes` (`L1617+`): triggers `darkages_vassal_bureaucracy.01`; `v2.1` added an `OR` cleanup check for `darkages_vassals_bureaucracy_1/2` and `_1_adm/_2_adm` when a ruler's vassals drop below `10` *(note: higher tiers `_3.._19` / `_celestial` and a Polish inline comment `# Poprawka...` at `L1620` remain to generalize/English-align in a follow-up)*.
  - `darkages_infrastructure_uplift_normal` / `_penalty`, `darkages_onaction_bankrupt`, `darkages_ruthless_taxes`, `darkages_corruption`, `da_piracy_events`, `da_war_events1/2`, `darkages_steward_warning1..4`, `darkages_marshal_warning1`.
- **Landless & Nomads (`06`):**
  - `darkages_landless_medley` (`v2.1` moved `chance_to_happen = 35` inside `random_events`), `darkages_landless_death`, `darkages_landless_provisions_upkeep`.
  - `darkages_zud_complications`, `darkages_nomads_more_culling`. `darkages_herd_complications` fixed its rule option to `darkages_herd_control_enabled`, though the block itself remains unreferenced (`dead code`).

---

## 5. Additional Custom `on_actions` & Vanilla Hooks

| File | Hooks / IDs | Primary Behavior |
| :--- | :--- | :--- |
| `common/on_action/darkages_121_conquest_control_on_actions.txt` *(new in `v2.1`)* | `on_title_gain` -> `darkages_121_on_conquest_control` | Applies dynamic conquest county control loss `-7 * darkages_121_war_control_loss_factor` (`-7` at baseline `35`) on `tier_county` `conquest*` transfers |
| `common/on_action/army_on_actions.txt` *(rebased vanilla `1.21` copy)* | `3` war-control lines (`L246`, `L754`, `L1117`) | Multiplies vanilla siege occupation (`-30`), siege looting (`-5`), and barony raid (`-5`) losses by `darkages_121_war_control_loss_factor` |
| `common/on_action/darkages_death.txt` | `on_death`, `darkages_on_death` | Runs post-death cleanup (`harsh_rule.05`, `loans.05`, `focus.02`, `dynasties.02`) and initializes heir counters (`is_alive = yes` & `darkages_121_recent_estates_years` added in `v2.1`) |
| `common/on_action/darkages_child_birth_on_actions.txt` | `on_birth_child` | Runs `darkages_genetic_traits.01/.1000` and `darkages_infertility.04` |
| `common/on_action/darkages_dread_opinion_maintenance.txt` | `yearly_global_pulse` -> `darkages_dread_global_pulse` | Annually refreshes stepped `darkages_opinion_dread_1..10` on the player's courtiers and guests |
| `common/on_action/darkages_nomad_herd_go_down_season.txt` | `ptt_nomad_herd_go_down_season` | Seasonal steppe herd reduction (`havsarsan_zud -1%`, `white_zud -0.5%`, `cold_zud -0.25%`, `severe_drought -0.5%`), called by the `6` overridden nomad situation files |
| Other vanilla `common/on_action/` overrides (`7` files) | `marriage_concubinage.txt`, `stress_on_actions.txt`, `travel_on_actions.txt`, `ep2_*`, `ce1_funeral_on_actions.txt` | Rebased on `1.21.0.3` ([08 — Gameplay Overrides](08-vanilla-overrides-gameplay.md)) |
