[← Back to Index](INDEX.md)

# 07 — Modifiers, Traits, Opinions, Control Values & Templates

> **Scope:** Static data catalogs in `darkages/common/`: traits (`darkages_traits.txt`), character modifiers (`159`), county modifiers (`100`), game-rule/barren/heir/khan/lunacy modifiers, opinion modifiers (`65`), death reasons (`6`), nicknames (`5`), character templates (`15` in `darkages_char_gen.txt`), scripted triggers (`5`), and custom `script_values` (including **new `darkages_121_control_values.txt`**).
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`**.

---

## 1. Data Integrity & `v2.1` Status Alerts

1. **Duplicate in `common/modifiers/darkages_county_modifiers.txt` (still open):** `darkages_county_merc_traders` appears twice (`L421-L427` vs `L429-L433`); the second block overwrites the first.
2. **Duplicate in `common/opinion_modifiers/darkages_opinions.txt` (still open):** `darkages_opinion_relieved` appears twice (`L277: opinion = 10` vs `L323: opinion = 15`).
3. **Vanilla overrides embedded inside custom `darkages_*` modifier files:**
   - `strong_blood` in `darkages_character_modifiers.txt:L68-L73` (`health = 0.25`, `positive_inactive_inheritance_chance = 0.1`, `positive_random_genetic_chance = 0.5`).
   - `the_great_khan_modifier` in `darkages_khan_modifiers.txt:L1-L20`.
4. **Third-party compatibility stubs (`darkages_traits.txt`):** dummy/compat traits for AGOT (`dragon`, `nightswatch`, `deserter`) and *Sappho's Daughter* (`return_to_hell`).
5. **Fixed in `v2.1`:** `darkages_char_gen.txt:L175` updated `has_trait = poet -> has_trait = lifestyle_poet`; all `166` county modifier lines and `5` tax-plan lines migrated off removed `1.20` modifier tokens (`0` dead `1.20` keys left).

---

## 2. Custom Traits (`common/traits/darkages_traits.txt`, `7` entries)

| Key | Name / Role | Modifiers / Notes |
| :--- | :--- | :--- |
| `darkages_hero` | `Hero` | `diplomacy = 1`, `monthly_prestige = 2`, `ruler_designer_cost = 40` |
| `darkages_experienced_politician` | `Cunning Politician` | `+1` to all 5 skills (`dip/mar/ste/int/lea`), `ruler_designer_cost = 40` |
| `darkages_pirate` | `Infamous Pirate` | `martial = 1`, `diplomacy = -1`, `intrigue = 2`, `monthly_prestige = 1`, `monthly_piety = -1`, `shown_in_ruler_designer = no` |
| `dragon` | AGOT compat | Visual/status tracks (`owned_dragon`, bound/tamed/wild) |
| `nightswatch` | AGOT compat | `same_opinion = 5`, `opposite_opinion = -20`, `can_not_marry`, `inheritance_blocker = all` |
| `deserter` | AGOT compat | `category = fame`, `same_opinion = 20`, `general_opinion = -20`, `monthly_piety_gain_mult = -0.02` |
| `return_to_hell` | Sappho compat | Stub (`shown_in_ruler_designer = no`) |

---

## 3. Character Modifiers (`darkages_character_modifiers.txt`, `159` items)

### 3.1 Functional Groups (Excluding Bureaucracy)

| Category | Keys (`ID`) | Summary of Effects (`v2.1` Notes) |
| :--- | :--- | :--- |
| **Trade & Piracy** | `darkages_modifier_trade_route_1..5` | `monthly_income_mult`: `+7.5%`, `+12.5%`, `+17.5%`, `+20%`, `+25%` |
| | `darkages_sanction_piracy`, `_raided`, `_fleet_involved`, `_fleet_convert` | `-3 piety/mo`; `-17.5%` income; `+10` advantage; `-50% embarkation_cost_mult` |
| **Finance & Taxes** | `darkages_tax_plan1..5` | Migrated in `v2.1` from `tax_mult` to **`all_tax_mult`**: `+10%`, `+15%`, `+20%`, `+23%`, `+25%` *(audit watch: verify whether `all_tax_mult` applies in character scope vs `domain_tax_mult`)* |
| | `darkages_loan_count/_duke/_king/_emperor` | Monthly prestige (`-0.5` to `-5`) and renown (`-0.25` to `-2`) penalties |
| | `darkages_raise_taxes`, `darkages_corrupt1..4`, `darkages_land_seized` | `+25%` income; `-1..-4` piety & prestige/mo; `-50` clergy/HoF opinion + `-2 piety/mo` |
| **Long-Term Focus** | `darkages_focus_prestige1..3`, `_piety1..3`, `_lifestyle1..4`, `_people` | Prestige (`+2..+4`), Piety (`+2..+4`), Lifestyle (`+25%..+55% XP`, grandeur, legitimacy, `+5 vassal_limit`), People (`-25% dread_gain`, `+20% piety`) |
| **Politics, Council & War** | `darkages_manipulated_by_clerics`, `indepth_leadership`, `attacker/defender_advantage`, `battle_mastery` | Skill penalties/piety, `+10/+20` advantage, martial boosts |
| | `darkages_marshal_guerrilla`, `_levies`, `_martial_focus`, `lack_of_cohesive_strength` | Terrain advantage/speed, `+25% levies`, skill shifts, `-10 advantage` |
| | `darkages_council_*`, `darkages_vassal_chamber1..2`, `darkages_vassals_levy_improvements1..2` | Council `+3 skill`; chamber concessions (`+10` vassals vs lower taxes/skills) or `+60%/+40%` levies |
| **Intrigue, Stress & Misc** | `darkages_dynasty_slandered`, `regional_meeting`, `powerful_spy_network_defeated`, `failed_interrogation`, `framed`, `internal_security`, `low_*`, `resting`, `bungabunga`, `stressed`, `weak/impressive_leader`, `plus_*` | Scheme defense/penalties, stress reduction (`-50%`), low-skill liabilities (`-3` other skills), landless follower bonuses (`+2` skill or `+1` all) |
| **Favored Dynasties** | `darkages_m_d_1`, `darkages_m_d_2`, `strong_blood` | `+30% fertility` (`_1`); `+30% fertility` & `+3` all skills (`_2`) |

### 3.2 Vassal Bureaucracy Tiers (`darkages_vassals_bureaucracy_*`, `67` levels)
Applied quarterly by `events/darkages_vassal_taxes.txt` (`darkages_vassal_bureaucracy.01`):
- **Feudal / Clan / Tribal / Standard (`_1..19`):** starts at `>= 10` vassals (`-5% vassal_tax_mult`) up to `>= 105` vassals (`-95%`; `v2.1` fixed the missing `70–74` bracket).
- **Administrative (`_1_adm..24_adm`):** starts at `>= 10` vassals (`-2%`) up to `>= 135` (`-50%`).
- **Celestial (`_1_celestial..24_celestial`):** starts at `>= 15` vassals (`-2%`) up to `>= 185` (`-50%`).

---

## 4. Other `common/modifiers/` Custom Files

- `darkages_game_rules_modifiers.txt` (`15`): levy size (`+33/+50/+100%`), vassal limit (`+5/+10/+20`), lifestyle XP (`+50%..+250%`), `darkages_easy_mode`, `darkages_apocaliptic_mode_ai/_player`, `darkages_basic_ai_income` (`+15% domain_tax_mult`).
- `darkages_barren_modifier.txt` (`2`): `darkages_barren1` (`fertility = -10`), `darkages_barren2` (marker).
- `darkages_forge_heir_modifiers.txt` (`1`): `darkages_questionable_bloodline` (`general_opinion = -20`).
- `darkages_khan_modifiers.txt` (`1`): `the_great_khan_modifier` (rebalanced).
- `darkages_lunacy_modifiers.txt` (`1`): `extreme_malnourishment` (`health = -2.75`).

---

## 5. County Modifiers (`darkages_county_modifiers.txt`, `100` items, Updated `v2.1`)

All `166` lines of deprecated `1.20` county modifiers were migrated in `v2.1`:
- `county_opinion_add` (`69x`) -> **`popular_opinion_add`**
- `development_growth_factor` (`40x`) -> **`prosperity_growth_factor`** (plus `1x` `development_growth -> prosperity_growth`)
- `tax_mult` (`27x`) -> **`all_tax_mult`**
- `monthly_county_control_growth_add` (`21x`) / `monthly_county_control_growth_factor` (`1x`) -> **`monthly_control_change_when_below_baseline_add` / `_mult`**
- `monthly_county_control_decline_add` (`7x`) -> **`monthly_control_change_when_above_baseline_add`**

Major modifier groups: Public order & unrest (`_penalty1..4`, `_purge`, `_harsh_rule`, `_improve_control`, `_peaceful`, `_abbey`, `_social_tumults`, `_bad_harvest`), War exhaustion (`_war_exhaustion1..4`), Urbanization tiers (`darkages_development_10..90` + `_penalty`), Estates/Trade (`_estates_1..8`, `_tax_cut`, `_bankrupt1..5`, `_trade_local_council_1..6`, `_merc_traders` *(duplicate)*), and Ruthless Taxation / Crises (`_ordinances`, `_ruthless_taxes`, `_improve_life`, `_disaster_relief_1/2`).

---

## 6. Opinions, Deaths, Nicknames, Triggers, Templates & `darkages_121_control_values.txt`

- **`darkages_opinions.txt` (`65` modifiers):** Complex Dread `darkages_opinion_dread_1..10` (`-5..-50`), Distance `darkages_opinion_range_1..5` (`-10..-75`), plus event/social modifiers (`_despicable_criminal -100`, `_hate -75`, `_framed -75`, `_utterly_loyal +50`, duplicate `_relieved`).
- **`darkages_deaths.txt` (`6`):** `darkages_death_prison`, `_heroic`, `_purge`, `_bandits`, `_smuggler`, `_trampled`.
- **`darkages_nicknames.txt` (`5`):** `_the_champion`, `_the_pirate_king`, `_the_pirate_queen`, `_the_charitable`, `_the_thespian`.
- **`darkages_char_gen.txt` (`15` templates):** council specialists (`_diplomacy.._learning`), bland titled, criminals (`_criminal_*`), adventurers/story (`_starting_follower`, `_lover`, `_runaway` — `L175` fixed to `lifestyle_poet`).
- **`darkages_scripted_triggers.txt` (`5`):** `darkages_exists_camp_officer_trigger`, `_available_courtier_trigger`, `_available_ruler_trigger`, `_available_mercenary_trigger`, `darkages_is_loaded`.
- **`darkages_values.txt` & `darkages_inspire_mass_convert_subjects_values.txt`:** funeral piety/stress constants and nomad conversion counts.
- **`darkages_121_control_values.txt` *(New in `v2.1`, `85` lines)*:**
  - `darkages_121_control_10 / 20 / 35 / 49 / 50 / 75 / 90` = `min(county_control_baseline, 35 * fraction)` (`3.5 / 7 / 12.25 / 17.15 / 17.5 / 26.25 / 31.5`).
  - `darkages_121_control_loss_factor` = `clamp(county_control_baseline, 0, 70) / 70` (used `110x` across `18` event/decision files).
  - `darkages_121_war_control_loss_factor` = `clamp(county_control_baseline, 0, 70) / 35` (used by `army_on_actions.txt` & `darkages_121_conquest_control_on_actions.txt`).
  - `darkages_121_recent_estates_years` (`max(0, 16 - age) + 6`) and `darkages_121_escort_skill` (`stewardship + martial`).
