[← Back to Index](INDEX.md)

# 06 — Custom Events: Characters, Traits, Dynasty, Landless & Nomads

> **Scope:** `32` of the `105` `darkages/events/darkages_*.txt` files covering personality/genetic traits, low-skill liabilities (`low_*`), marriage/dynasty/education, startup, landless adventurers, and nomads.
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`**.

---

## 1. Traits, Genetics & Personality Limits (`10` files)

| File | Namespace (`#Ev`) | Hooks | Events & `v2.1` Notes |
| :--- | :--- | :--- | :--- |
| `darkages_add_deviant.txt` | `darkages_add_deviant` (`4`) | `da_add_deviant`, `da_deviant_sexparty`, `da_deviant_invitation` | **`v2.1` FIX:** `.02` no longer grants `secret_deviant` to open deviants or children (`is_adult = yes`, prevents `1.21` invalid-secret error) |
| `darkages_add_shrewd_dull.txt` | `darkages_add_shrewd_dull` (`8`) | `da_add_not_genetic_traits` | Grants `shrewd`/`.05`, `dull`/`.06`, `strong`/`.07`, `weak`/`.08` |
| `darkages_add_traits.txt` | `darkages_add_traits` (`3`) | `darkages_fix_traits_minus`, `darkages_fix_traits_plus` | `.01/.02/.03` (hidden): enforces 3 personality traits (`darkages_traits_limit_yes`) |
| `darkages_celibacy_loophole.txt` | `darkages_celibacy_loophole` (`1`) | `darkages_celibacy_temptation` | `.01`: celibacy temptation/breach (`darkages_barren2`, stress, traits) |
| `darkages_experienced_politician.txt` | `darkages_experienced_politician` (`2`) | `darkages_add_experienced_politician_trait` | `.01 -> .02`: grants `darkages_experienced_politician` |
| `darkages_genetic_traits.txt` | `darkages_genetic_traits` (`36`) | `on_birth_child`, `darkages_clear_genetic_flags` | `.01` hides genetic traits at birth (`darkages_rule_genetics_yes`); `.02..33` reveal with age; `.1000` immediate fallback (`_no`) |
| `darkages_hero.txt` | `darkages_hero` (`1`) | `darkages_hero` | `.01` (5 opt): heroic deed (`darkages_hero` or injury/`darkages_death_heroic`) |
| `darkages_loyal_disloyal.txt` | `darkages_loyal_disloyal` (`4`) | `da_add_not_genetic_traits` | `.01 -> .03` (`loyal`); `.02 -> .04` (`disloyal`) |
| `darkages_sexuality.txt` | `darkages_sexuality` (`2`) | `darkages_oa_sodomites` | `.01` (hidden) adjusts sexuality. **Open dead code:** `.02` (`L40-L86`) has no caller (`1` occurrence in files) |
| `darkages_swap_traits.txt` | `darkages_swap_traits` (`37`) | `darkages_personality_traits_change` | `.01..37`: lifelong personality trait swaps at a stress cost |

---

## 2. Low-Skill Penalties (`low_*`, `5` files)

Triggered by `darkages_low_stats` (`five_year_playable_pulse`). Each file shares a parallel 6-event structure: `.01` gaffe, `.02 -> .03` insult/murder risk (`wounded_2` / `death_murder`), `.04` `darkages_low_*` + `darkages_stressed`, `.05` county penalty (`darkages_province_*`), `.06` brawl:

| File | Namespace (`#Ev`) | Modifiers Applied |
| :--- | :--- | :--- |
| `darkages_low_Dip.txt` | `darkages_low_diplomacy` (`6`) | `darkages_low_dip`, `darkages_province_unimpressed` |
| `darkages_low_Mar.txt` | `darkages_low_martial` (`6`) | `darkages_low_mar`, `darkages_province_unprepared` |
| `darkages_low_Ste.txt` | `darkages_low_stewardship` (`6`) | `darkages_low_ste`, `darkages_province_chaotic` |
| `darkages_low_Int.txt` | `darkages_low_intrigue` (`6`) | `darkages_low_int`, `darkages_province_unsafe` |
| `darkages_low_Lea.txt` | `darkages_low_learning` (`6`) | `darkages_low_lea`, `darkages_province_aimless` |

---

## 3. Family, Marriage, Succession, Education, Dynasty & Startup (`14` files)

| File | Namespace (`#Ev`) | Hooks | Events & `v2.1` Notes |
| :--- | :--- | :--- | :--- |
| `darkages_dynasties.txt` | `darkages_dynasties` (`2`) | `darkages_dynasties_uplift`, `on_death` | `.01` applies `darkages_m_d_1/2`; `.02` transfers favored dynasty marker on succession |
| `darkages_fix_marriages.txt` | `darkages_fix_marriages` (`2`) | `darkages_marriage_fix`, `_fix_2` | `.01/.02` (hidden): steers AI away from lowborn marriages |
| `darkages_forge_heir.txt` | `darkages_forge_heir` (`3`) | `darkages_forge_heir_decision` | `.01 -> .02` fail / `.03` success (`legitimized_bastard`, `darkages_questionable_bloodline`, `darkages_barren2`) |
| `darkages_friends.txt` | `darkages_friends` (`6`) | `medley_3` | `.01` talent (`death_vanished`), `.02..06` friend aid/events |
| `darkages_guardian_changes_culture_religion.txt` | `darkages_guardian_changes_culture_religion` (`4`) | `da_guardians_change_culture_religion` | `.01 -> .02` culture change; `.03 -> .04` faith change. **Still-open BUG:** `.03` (`L192/L196`) calls `*.04`, while `L203` defines `darkages_guardian_changes_culture_religion.4` |
| `darkages_higher_education.txt` | `darkages_higher_education` (`6`) | `darkages_improve_education_decision` | `.01..05` prep (`darkages_neglect`); `.06` graduates `education_*_2..5` (`v2.1`: `darkages_121_control_loss_factor` used `1x`) |
| `darkages_less_warfare_women.txt` | `darkages_less_warfare_women` (`1`) | `da_less_warfare_women` | `.01` (hidden): swaps martial education on female characters depending on doctrine |
| `darkages_lowborn_spouses.txt` | `darkages_lowborn_spouses` (`2`) | `marriage_concubinage.txt` | `.01` lowborn spouse penalty (prestige/renown/legitimacy); `.02` lowborn concubine penalty |
| `darkages_recruit_character.txt` | `darkages_recruit_character` (`7`) | `darkages_hire_character` | `.01` category pick -> `.02..06` 3–5* specialist (`.07` Lawless Bounty) |
| `darkages_renown.txt` | `darkages_renown` (`14`) | `medley_2` | `.01..14` dynastic blackmail, social tumults, poetic patronage (`v2.1`: 3 control drops scaled with `darkages_121_control_loss_factor`) |
| `darkages_seek_secondary_spouse.txt` | `darkages_seek_secondary_spouse` (`2`) | `darkages_seek_secondary_spouse_decision` | `.01/.02`: seeks noble secondary spouse/concubine (`v2.1`: added missing `darkages_seek_secondary_spouse.01.tt1` loc key) |
| `darkages_spouse.txt` | `darkages_spouse` (`8`) | `medley_2` | **`v2.1` FIX:** `.01` checks `NOT = { this = scope:courtier }` so spouses cannot gain opinion of themselves. `.02..08` handle spouse friction, county reforms, embassy, talent |
| `darkages_spouses_up_age.txt` | `darkages_spouses_up_age` (`1`) | `on_marriage` | `.01`: reaction/cost for wide marriage age gaps |
| `darkages_startup.txt` | `darkages_startup` (`8`) | `darkages_startup` (boot) | `.01` global setup (`v2.1`: adds `location = root.location` for created followers and `dynasty ?=`) + `.02..08` welcome screens ([01 — Architecture](01-architecture-and-pulses.md)) |

---

## 4. Landless Adventurers & Nomads (`3` files)

| File | Namespace (`#Ev`) | Hooks | Events & `v2.1` Notes |
| :--- | :--- | :--- | :--- |
| `darkages_landless_medley.txt` | `darkages_landless_medley` (`54`) | `darkages_landless_medley` (`random_yearly_playable_pulse`) | Largest event file (`L16153`): `v2.1` moved `chance_to_happen = 35` inside `random_events`, scaled county control loss via `darkages_121_control_loss_factor`, and added `darkages_landless_medley.23/.25.tt1` tooltip keys. **Open dead code:** `.54` (*A Tempting Offer*, `darkages_poor_negotiator`) still missing from `random_events` |
| `darkages_landless_upkeep.txt` | `darkages_landless_upkeep` (`6`) | `darkages_landless_provisions_upkeep`, `darkages_landless_upkeep_decision` | `.01..05` (hidden): deducts quarterly provisions based on `darkages_provisions_upkeep` & MaA count; `.06` yearly summary |
| `darkages_nomads.txt` | `darkages_nomads` (`2`) | `darkages_zud_complications`, `darkages_nomads_more_culling` | `.01` (13 opt) Zud herd/gold loss (*The Wrath of the Gods*); `.02` (3 opt) herd raid/culling |

*(For landless mortality events, see `darkages_landless_murders.txt` in [04 — Mortality & Plots](04-events-mortality-health-and-plots.md).)*
