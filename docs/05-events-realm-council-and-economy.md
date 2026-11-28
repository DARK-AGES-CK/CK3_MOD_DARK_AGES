[← Back to Index](INDEX.md)

# 05 — Custom Events: Realm, Council, War & Economy

> **Scope:** `42` of the `105` `darkages/events/darkages_*.txt` files covering councilors, vassal relations, bureaucratic vassal taxes, legitimacy/tyranny, bankruptcy, trade, piracy, urbanization, and warfare/training.
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`**.

---

## 1. Council & Internal Court Politics (`6` files)

| File | Namespace (`#Ev`) | Hooks | Events & `v2.1` Updates |
| :--- | :--- | :--- | :--- |
| `darkages_chancellor.txt` | `darkages_chancellor` (`18`) | `medley_1` | `.01` propaganda; `.02->.03..05` bad harvest; `.06->.07..09` diplomatic blunder; `.10->.11..14` regional meeting; `.15->.16/.17` intrigue; `.18` scholar (`v2.1`: uses `darkages_121_control_*` thresholds and `darkages_121_control_loss_factor`) |
| `darkages_steward.txt` | `darkages_steward` (`12`) | `medley_1`, `steward_warning3` | `.01->.02..05` building investments; `.06` tax plans (`darkages_tax_plan1..5`); `.07->.08` special tax; `.09` flood relief; `.10` major infrastructure; `.11` talent; `.12` warning (`v2.1`: `darkages_121_control_loss_factor` applied to 10 control drops) |
| `darkages_marshal.txt` | `darkages_marshal` (`11`) | `medley_1` | `.01->.02/.03` guerrilla war; `.04->.05/.06` levy drive; `.07` martial focus; `.08->.09` drill; `.10` lack of cohesion; `.11` talent |
| `darkages_court_chaplain.txt` | `darkages_court_chaplain` (`8`) | `medley_1` | `.01` tutor; `.02` religious militia; `.03->.04/.05` spiritual retreat; `.06` welfare alms; `.07` gold for piety; `.08` talent |
| `darkages_council.txt` | `darkages_council` (`5`) | `medley_3` | `.01` respect; `.02` talented councilor; `.03` council synergy; `.04` debate (`darkages_dilettante`); `.05` legend (`v2.1`: scaled control loss via `darkages_121_control_loss_factor`) |
| `darkages_councillors_negative_opinion.txt` | `darkages_councillors_negative_opinion` (`8`) | `darkages_councillors_negative_op`, `da_spymaster_warnings` | `.01->.02/.03` gossip; `.04` embezzlement; `.05` reputation smear; `.06` religious friction; `.07` dynastic gamble; `.08` warning |

---

## 2. Realm, Vassals, Influence, Tyranny & Legitimacy (`13` files)

| File | Namespace (`#Ev`) | Hooks | Events & `v2.1` Updates |
| :--- | :--- | :--- | :--- |
| `darkages_vassal_taxes.txt` | `darkages_vassal_bureaucracy` (`1`) | `darkages_vassal_taxes` (`quarterly_playable_pulse`, `darkages_vassal_taxes_rule`) | `.01` (hidden): applies `darkages_vassals_bureaucracy_1..19` (`>=10` to `>=105`, `-5%..-95%`), `_1_adm.._24_adm`, or `_1_celestial.._24_celestial`. **`v2.1` FIX:** restored missing `70–74` step (`count >= 75` -> `count >= 70`) |
| `darkages_distance_effects.txt` | `darkages_distance_effects` (`1`) | `darkages_vassal_range` (`darkages_vassal_distance_on`) | `.01` (hidden): applies `darkages_opinion_range_1..5` (`-10..-75` opinion) on distant vassals |
| `darkages_estates_realm.txt` | `darkages_estates_of_the_realm` (`5`) | `estates_of_the_realm_request`, `spymaster_warnings`, `darkages_assemble_estates` | `.01` spontaneous demand; `.02/.03/.04` Estates outcomes; `.05` plot warning |
| `darkages_vassals.txt` | `darkages_vassals` (`7`) | `medley_1`, `medley_2`, `medley_3` | `.01->.02` greed; `.03` vassals' chamber (`1/2`); `.04` balance; `.05->.06` levy improvements; `.07` economic plan |
| `darkages_vassals_turn_rivals.txt` | `darkages_vassals_turn_rivals` (`1`) | `darkages_vassal_rival` | `.01`: disgruntled vassal becomes rival |
| `darkages_influence.txt` | `darkages_influence` (`6`) | `darkages_influence_medley`, `_bonus` | `.01..05` administrative influence struggles; `.99` (hidden) AI monthly influence rule modifier |
| `darkages_legitimacy.txt` | `darkages_legitimacy` (`13`) | `darkages_legitimacy_maintenance_player`, `medley_1/2/3` | **`v2.1` FIXES:** fixed `.01 = = {` syntax error at `L9` and restricted `.05` seneschal appointment to vacant & allowed positions. `.02..13` cover ordinances, pulpit, erosion, and chronicles |
| `darkages_minor_nobles.txt` | `darkages_minor_nobles` (`11`) | `darkages_minor_nobles` (`3y`) | `.01->.10..17`, `.18/.19` (`v2.1`: 7 county control losses scaled with `darkages_121_control_loss_factor`) |
| `darkages_tyranny.txt` | `darkages_tyranny` (`5`) | `medley_2` | `.01` solidarity levy; `.02` county ordinances; `.03` political maneuver; `.04` levies curtailed; `.05` foul play (`v2.1`: `change_development_progress -> change_prosperity_progress`) |
| `darkages_alliances.txt` | `darkages_alliances` (`2`) | `negotiate_alliance_darkages` | `.02` alliance forged; `.03` talks fail |
| `darkages_create_alliance_ai.txt` | `darkages_create_alliance` (`1`) | `darkages_ai_alliances` (`3y`) | `.01` (hidden): AI alliance builder (`v2.1`: added `NOT = { this = root }` and `scope:darkages_target_ally ?=`) |
| `darkages_byz_nerf.txt` | `darkages_byz_nerf` (`1`) | `darkages_byzantium_nerf` (`5y`) | `.01` (hidden): periodic nerfs on AI `title:e_byzantium` |
| `darkages_benefits.txt` | `darkages_benefits` (`1`) | `five_year_playable_pulse` | `.01` (*The Fruits of Abundance*): 5-year gold distribution to Administrative/Celestial/Mandala/Meritocratic vassals |

---

## 3. Economy, Urbanization, Trade, Piracy & Finance (`16` files)

| File | Namespace (`#Ev`) | Hooks | Events & `v2.1` Notes |
| :--- | :--- | :--- | :--- |
| `darkages_check_development.txt` | `darkages_check_development` (`3`) | `darkages_infrastructure_uplift_normal`, `_penalty`, `steward_warning1`, `startup.01` | **Updated in `v2.1`:** `development_level -> prosperity_level` (`72x`), `change_development_level -> change_prosperity_level` (`1x`), plus `[prosperity|E]` localization in `replace/darkages_121_prosperity_*`. **Still-open BUG:** tier `10` checks `prosperity_level < 19` (`L30/L90`) while tier `20` starts at `> 19`, skipping level `19` |
| `darkages_bankrupt.txt` | `darkages_bankrupt` (`5`) | `darkages_onaction_bankrupt` (`quarterly`) | **Updated in `v2.1`:** `change_development_level -> change_prosperity_level`, `decrease_tribal/crown_authority_effect -> change_authority_effect = { CHANGE = -1 }`, and county control losses scaled via `darkages_121_control_loss_factor` |
| `darkages_corruption.txt` | `darkages_corruption` (`11`) | `darkages_corruption_decision`, `darkages_corruption` | `.01->.02..06` corrupt windfalls; `.07..11` yearly negative consequences |
| `darkages_establish_trade_route.txt` | `darkages_establish_trade_route` (`6`) | `darkages_establish_trade_route_decision` | `.01` failure; `.02..06` grants `darkages_modifier_trade_route_1..5` (`+7.5%..+25%` income) |
| `darkages_focus.txt` | `darkages_focus` (`2`) | `darkages_onaction_long_term_focus`, `on_death` | `.01` strategic long-term focus (`prestige`, `piety`, `lifestyle`, `focus_people`); `.02` clears provincial focus on death |
| `darkages_loans.txt` | `darkages_loans` (`7`) | `darkages_loan_dec`, `on_death`, `steward_warning2` | `.01..04` tier loans (`100/250/500/1000`); `.05` inheritance; `.06` forced collection; `.07` reminder |
| `darkages_piety.txt` | `darkages_piety` (`16`) | `medley_2` | `v2.1`: `darkages_121_control_loss_factor` applied (`2x`). **Still-open BUG:** `.02` (`L476`) calls `darkages_piety.6`, but `L1486` defines `darkages_piety.06` |
| `darkages_piracy.txt` | `darkages_piracy` (`31`) | `da_piracy_events` | **Updated in `v2.1`:** `common_tradeport_01 -> is_coastal = yes` (`9x`) and `darkages_121_control_loss_factor` applied. **Still-open BUG:** `.06` calls `.7`/`.8` (`L966/L978`), whereas `L1028/L1072` define `.07` and `.08` |
| `darkages_prestige.txt` | `darkages_prestige` (`19`) | `medley_2` | `.01..19` prestige disputes, tournaments, and exposure (`death_execution`) |
| `darkages_prestige_fix.txt` | `darkages_prestige_fix` (`1`) | `darkages_prestige_fix_ai` | `.01` (hidden): prevents/corrects AI prestige bankruptcy |
| `darkages_province_penalties.txt` | `darkages_county_penalty_control` (`2`) | `medley_3` | `.01/.02` severe popular-opinion and control crises (`v2.1`: `29` losses scaled via `darkages_121_control_loss_factor`) |
| `darkages_provinces.txt` | `darkages_provinces` (`7`) | `medley_3` | `.01..07` diplomatic/martial/stewardship county events (`v2.1`: scaled control loss) |
| `darkages_ruthless_taxation.txt` | `darkages_ruthless_taxation` (`10`) | `darkages_ruthless_taxes`, `_maintenance`, `da_death_events`, `steward_warning4` | `.01..07` harsh tax fallout (`v2.1`: `24` control drops scaled via `darkages_121_control_loss_factor`); `.08` lynching (`darkages_death_trampled`); `.09` upkeep; `.10` warning |
| `darkages_special_contribution.txt` | `darkages_special_contribution` (`1`) | `darkages_special_contribution_decision` | `.01`: extracts gold from vassals for tyranny/opinion penalty |
| `darkages_trade.txt` | `darkages_trade` (`11`) | `medley_3` | **Updated in `v2.1`:** `change_development_level -> change_prosperity_level` (`5x`) and `darkages_121_control_loss_factor` applied |
| `darkages_treasury_fix.txt` | `darkages_celestial_fix` (`4`) | `quarterly_playable_pulse`, `random_yearly_playable_pulse` | `.01..04` (hidden): throttles treasury accumulation in Celestial/administrative realms |

---

## 4. Warfare, Admin Regiments & Training (`7` files)

| File | Namespace (`#Ev`) | Hooks | Events & `v2.1` Notes |
| :--- | :--- | :--- | :--- |
| `darkages_adm_maa_fixes.txt` | `darkages_adm_maa_fixes` (`1`) | `darkages_adm_maa` (`on_game_start_after_lobby`) | `.01` (hidden): spawns initial MaA for `title:e_byzantium` if `< 2` regiments |
| `darkages_battlefield_mastery.txt` | `darkages_battlefield_mastery` (`3`) | `darkages_remove_battlefield_mastery` (`.03` only) | `.03` clears `darkages_battle_mastery`. **Open dead code:** `.01` and `.02` still have no callers |
| `darkages_border_raids.txt` | `darkages_border_raids` (`5`) | `darkages_plan_border_raid`, `marshal_warning1` | `.01->.03` fail; `.02->.04` raid success; `.05` Marshal warning |
| `darkages_commander_traits_xp.txt` | `darkages_commander_traits_xp` (`2`) | `darkages_improve_commander_traits_decision` | `.01` tactical success; `.02` failure |
| `darkages_train_combat.txt` | `darkages_train_combat` (`2`) | `darkages_train_combat_decision` | `.01` sparring (`lifestyle_blademaster`); `.03` setback (`wounded_1/2`) |
| `darkages_train_knights.txt` | `darkages_train_knights` (`1`) | `darkages_train_knights_decision` | `.01`: trains knights `< 21` Prowess (`death_training_accident` risk) |
| `darkages_war.txt` | `darkages_war` (`16`) | `da_war_events1/2`, pulses, `increased_stress_aggressive_warfare` | `.01..16`: war involvement, campaign advantages, war exhaustion (`v2.1`: `16` control losses scaled via `darkages_121_control_loss_factor`), betrayal (`+disloyal`), offensive warfare stress |
