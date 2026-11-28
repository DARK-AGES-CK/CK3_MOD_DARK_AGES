[← Back to Index](INDEX.md)

# 03 — Decisions & Character Interactions

> **Scope:** All `27` custom decisions in `darkages/common/decisions/darkages_decisions.txt`, decision group `darkages`, the `4` custom interactions in `darkages/common/character_interactions/zzzzzzzzzz_Dark_Ages_character_interactions.txt`, `trigger_localization`, and an index of vanilla decision/interaction overrides.
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`**.

---

## 1. Decision Group & Trigger Localization

- **Group (`common/decision_group_types/darkages_decision_groups.txt`):** `darkages` (`sort_order = 199`, `gui_tags = { big_button }`, saved with UTF-8 BOM in `v2.1`). All `27` custom decisions belong to this group.
- **Trigger Localization (`common/trigger_localization/darkages_trigger_localization.txt`):** `7` human-readable failure keys (`darkages_interaction_relation_fail`, `darkages_decision_cd_noharsh_nopurge`, `darkages_decision_cd_nogold_1`, `darkages_decision_commander_traits_cost`, `darkages_decision_forgeheir_1`, `darkages_decision_forgeheir_2`, `darkages_decision_higher_education_1`, saved with UTF-8 BOM in `v2.1`).

---

## 2. Catalog of All `27` Custom Decisions (`darkages_decisions.txt`)

### 2.1 Military, Control, Dread & Warfare

| Decision ID | Title | Key `is_shown` Conditions | Cost / `is_valid` | Cooldown & AI | Effects, Events & `v2.1` Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `darkages_train_knights_decision` | Train `$knight_culture_player_plural_no_tooltip$` | Tier > Barony, `is_landed_or_landless_administrative = yes` | `gold >= 250`, capable adult | `3650d`; AI `48m`, base `50` | `remove_short_term_gold = 250`; triggers `darkages_train_knights.01` |
| `darkages_train_combat_decision` | Practice Sparring With Blademaster | Tier > Barony, no flag `da_trained_combat` | `prowess < 15`, age `6–39`, `gold >= 75` | Once via flag; AI `36m`, base `30` | Pays `75` gold, sets flag `da_trained_combat`, triggers `darkages_train_combat.01` |
| `darkages_enforce_a_purge_decision` | Order a Major Purge | `is_landed_or_landless_administrative = yes`, Tier > Barony | Not `just`/`generous`/`compassionate`/`forgiving`; `gold >= 50` | `3650d`; AI `120m`, base `-40` | Applies `darkages_opinion_county_purge`, sets `darkages_purge_saveroll`, triggers `darkages_purge.01/.02` |
| `darkages_apply_harsh_rule_decision` | Enforce Harsh Rule | Tier > Barony, no `darkages_harsh_rule_enacted` | `gold >= 50` | `15y`; AI `60m`, base `10` | Sets Harsh Rule flags (`5y` lock timer), applies `darkages_opinion_county_harsh_rule`, min dread `20` |
| `darkages_revoke_harsh_rule_decision` | Revoke Harsh Rule | Has `darkages_harsh_rule_enacted`, no `darkages_harsh_rule_timer` | Capable adult | `15y`; AI `60m`, base `0` (`just +60`) | Removes Harsh Rule, lowers dread (`v2.1`: county control impact scaled by `darkages_121_control_loss_factor` multiply `-10`) |
| `darkages_increase_county_patrols_decision` | Increase County Patrols | >=2 counties with **`county_control < darkages_121_control_75`** *(updated in `v2.1`)* and no `_improve_control` | Capable adult, scaling gold `>= 50` (`25..250`) | `3650d`; AI `0` | Applies `darkages_opinion_county_improve_control` (`+0.66` control below baseline/month) |
| `darkages_plan_border_raid` | Plan Border Raid | Count (`tier_county`), pre-`early_medieval`, eligible neighbor without `darkages_br_grace` | Capable adult | `5y`; AI `10m`, base `30` | Triggers `darkages_border_raids.01/.02` |
| `darkages_improve_commander_traits_decision` | Train Commander Skills | Tier > Barony, non-adventurer | Gold by tier: Player `75/125/200/300`, AI `25/75/125/175` | `7y`; AI `84m`, base `10` | Sets `darkages_v_filter`; fires `darkages_commander_traits_xp.01/.02` |

### 2.2 Economy, Liquidity, Piracy & Taxation

| Decision ID | Title | Key `is_shown` Conditions | Cost / `is_valid` | Cooldown & AI | Effects, Events & `v2.1` Notes |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `darkages_establish_trade_route_decision` | Establish Trade Route | Tier > Barony, no `darkages_modifier_trade_route_1..5` | `gold >= 125` | `10y`; AI `96m`, base `35` | `remove_short_term_gold = 125`; triggers `darkages_establish_trade_route.01..06` |
| `darkages_finance_pirates_decision` | Finance Piracy Operation | Tier > Barony, no `darkages_sanction_piracy`, held county **`is_coastal = yes`** *(updated in `v2.1` from `common_tradeport_01`)* | Not `just`/`compassionate`/`honest`; `gold > 150` | `3650d`; AI `96m`, base `10` | Pays `150` gold, applies `darkages_sanction_piracy` (`-3 piety/mo`), sets flags |
| `darkages_stop_finance_pirates_decision` | Stop Finance Piracy | Has `darkages_sanction_piracy` | Capable adult | None; AI `96m`, base `10` | Refunds `75` gold from selling the fleet |
| `darkages_tax_break` | Provide a Tax Break | Tier > Barony, any county with **`popular_opinion < -15`** *(updated in `v2.1` from `county_opinion`)* | Capable adult (`gold = 50`) | `5y`; AI `60m`, base `10` | Applies `darkages_county_tax_cut` (`+20 popular_opinion_add`, `-50% all_tax_mult`) |
| `darkages_loan_dec` | Borrow Gold | Player (`is_ai = no`), Count+, no `darkages_loan_*` | `stewardship >= 8`, capable adult | `40d`; AI `0` | Triggers `darkages_loans.01..04` by tier (`100/250/500/1000`) |
| `darkages_repay_loan_dec` | Repay Loan | Player with `darkages_loan_value_100/250/500/1000` | Gold with interest (`>124/>311/>649/>1249`) | None; AI `0` | Repays `125/312/650/1250` and clears loan modifier |
| `darkages_increase_taxes_decision` | Increase Domain Taxes | Below Kingdom, non-adventurer, neither `_taxes_normal` nor `_raise_taxes` | Capable adult | `3650d`; AI `120m`, base `5` | Applies `darkages_raise_taxes` (`+25%` income) and 3-year lock flag `darkages_taxes_increased` |
| `darkages_normal_taxes_decision` | Revert Taxes to Normal Rates | Count/Duke with `darkages_raise_taxes`, lock expired | Capable adult | `3650d`; AI `60m`, base `20` | Clears ruthless domain taxes and restores normal flag |
| `darkages_corruption_decision` | Corrupt to my Advantage | Tier > Barony, non-adventurer | Capable adult | `1825d`; AI `120m`, base `10` | Opens `darkages_corruption.01` |
| `darkages_seize_land_decision` | Confiscate Religious Land | Tier > Barony, non-adventurer | Capable adult, `piety > 0` | `3650d`; AI `120m`, base `10` | Applies `darkages_land_seized` (`-50` clergy/HoF opinion, `-2 piety/mo`) for gold |
| `darkages_special_contribution_decision` | Ask Vassals a Special Contribution | Tier > Barony, non-adventurer | Capable adult, `prestige >= 250` | `10y`; AI `60m`, base `20` | Triggers `darkages_special_contribution.01` |

### 2.3 Internal Politics, Succession, Court, Education & Special Decisions

| Decision ID | Title | Key `is_shown` Conditions | Cost / `is_valid` | Cooldown & AI | Effects & Events |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `darkages_forge_heir_decision` | Forge Heir | Tier > Barony, 0 living sons, no `darkages_forge_heir_active` | Age `>39` or `infertile`; gold `75/125/250/500` | Once via flag; AI `120m`, base `10` | Sets `darkages_forge_heir_active`, opens `darkages_forge_heir.01` |
| `darkages_assemble_estates` | Assemble the Estates of the Realm | `tier >= duchy`, >=1 county, no `_turn_off_decision` | Capable adult (`125/250/500` gold) | `10y`; AI `120m`, base `50` | Sets `darkages_recent_estates`, triggers `darkages_estates_of_the_realm.02/.03/.04` |
| `darkages_hire_character` | Recruit Specialist | Player (`is_ai = no`), `is_landed_or_landless_administrative = yes` | Capable adult (`10/25/50/100` gold) | `1095d`; AI `0` | Triggers `darkages_recruit_character.01` (3–5* education candidate) |
| `darkages_landless_upkeep_decision` | Calculate Yearly Upkeep in Provisions | Player `is_landless_adventurer = yes`, rule != `_none` | Always valid | `3650d`; AI `0` | Shows `darkages_landless_upkeep.06` summary |
| `darkages_improve_education_decision` | Seek Higher Education | Tier > Barony, education `< 5*`, no `darkages_education_attempt` | Gold `50/100/150/200` by current tier | `10y` (once via flag); AI `120m`, base `5` | Sets `darkages_education_attempt`, fires `darkages_higher_education.01..06` |
| `darkages_improve_life_decision` | Improve Peasants' Life | Tier > Barony, non-adventurer | No `harsh_rule`/`purge` in domain; `50/100/200/300` gold | `1825d`; AI `60m`, base `5` | Applies `darkages_improve_life` (`+15 popular_opinion_add`, `-10% all_tax_mult`, `+0.05` prosperity/control change) |
| `mod_inspire_mass_convert_subjects_decision` | `$game_concept_demand_conversion$ of nomads` | Has eligible subjects/courtiers/house members for `inspire_conversion_interaction` | Always valid | None; AI `0` | Uses `darkages_inspire_mass_convert_subjects_values.txt` |
| `darkages_seek_secondary_spouse_decision` | Seek Another Highborn Spouse | Player, Tier > Barony, polygamy/concubinage, `1..3` spouses | Capable adult, `prestige >= 250` (`30..200` gold) | `5y`; AI `0` | Triggers `darkages_seek_secondary_spouse.01/.02` (missing tooltip fixed in `darkages_121_l_*.yml`) |

---

## 3. Custom Character Interactions (`zzzzzzzzzz_Dark_Ages_character_interactions.txt`)

| Interaction ID | Lines | Display Name | Category | Cooldown | `is_shown` & `is_valid` |
| :--- | :---: | :--- | :--- | :---: | :--- |
| `grant_independence_interaction_darkages` | `L3-L116` | Grant Independence Dark Ages | `interaction_category_vassal` | None | Direct vassal `recipient != actor`; always valid (`ai_will_do = 0`); fires `vassal_interaction.0023/.0022` |
| `enforce_interaction_darkages` | `L118-L257` | Intimidate | `interaction_category_hostile` | `3y` / `10y` | Rule `darkages_complex_dread_active`, AI courtier/vassal; requires `actor dread >= 25`; fires `darkages_dread_positive_character_interaction.01` |
| `negotiate_alliance_darkages` | `L259-L569` | Establish Alliance | `interaction_category_diplomacy` | `2y` / `5y` | Player Count+ targeting non-allied AI Count+ in range; `diplomacy >= 8`, both at peace, opinion `>= -15`; fires `darkages_alliances.02/.03` |
| `darkages_mark_dynasty` | `L577-L650` | Favour Dynasty | `interaction_category_uncategorized` | `3y` / `10y` | Player with `darkages_dynasty_simple/plus_enabled`, unmarked target/dynasty; applies favored dynasty modifier (`darkages_m_d_1/2`) |

---

## 4. Vanilla Decision & Interaction Overrides Summary

Rebased onto CK3 `1.21.0.3` ([08 — Gameplay Overrides](08-vanilla-overrides-gameplay.md)):
- **Vanilla Decisions (`5` files):** `80_major_decisions.txt`, `00_dynasty_decisions.txt` (*`v2.1`: AI creates cadet branches only above duke tier*), `00_lifestyle_decisions.txt`, `03_fp2_decisions.txt`, `ce1_legendary_decisions.txt`.
- **Vanilla Interactions (`6` files):** `00_alliance.txt`, `00_character_interactions.txt`, `00_courtier_and_guest_interactions.txt`, `00_diarch_interactions.txt`, `00_dynast_interactions.txt` (*`v2.1`: fixed `darkages_disinherited_count -> darkages_disinherited_counter` bug*), `00_religious_interactions.txt`.
