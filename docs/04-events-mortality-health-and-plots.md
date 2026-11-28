[← Back to Index](INDEX.md)

# 04 — Custom Events: Mortality, Health, Stress, Dread & Plots

> **Scope:** `31` of the `105` `darkages/events/darkages_*.txt` files covering the Murder System, Spymaster warnings, diseases/wounds, infertility, stress/lunacy, Complex Dread, Harsh Rule, purges, enemies, and hooks.
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`**.

---

## 1. Murder System & Spymaster Warnings (`13` files)

Driven by `da_death_events` (`random_yearly_playable_pulse`) and `darkages_landless_death`, mitigated by a capable Spymaster (`da_spymaster_warnings`), up to 2 Bodyguards, *Grace Period*, *Purge*, `darkages_murders_rule`, and `darkages_murder_warnings_rule`:

| File | Namespace (`Lines` / `#Ev`) | Triggers / Pulses | Events & `v2.1` Notes |
| :--- | :--- | :--- | :--- |
| `darkages_bad_traits_courtier.txt` | `darkages_bad_traits_courtier` (`2`) | `da_death_events`, `da_spymaster_warnings` | `.01` (4 opt, `death_murder` by ill-traited courtier); `.02` Spymaster warning |
| `darkages_control_brings_death.txt` | `darkages_control_brings_death` (`4`) | `da_death_events`, `da_spymaster_warnings` | **Updated in `v2.1`:** `county_opinion -> popular_opinion` (`16x`) and thresholds migrated to `darkages_121_control_90 / 75 / 50` (plus updated tooltips across 9 languages); `.01/.02` `death_attacked`, `.03/.04` warnings |
| `darkages_culture_change_brings_death.txt` | `darkages_culture_change_brings_death` (`1`) | `da_death_events` | `.01` (4 opt): cultural fanatic reacts to county culture conversion |
| `darkages_depression_brings_death.txt` | `darkages_depression_brings_death` (`1`) | `da_death_events`, `darkages_landless_death` | `.01` (`death_suicide` / `+infirm` from severe depression) |
| `darkages_dread_brings_death.txt` | `darkages_dread_brings_death` (`4`) | `da_death_events`, `da_spymaster_warnings` | `.01` *Dread Brings Death*, `.02` *Tyranny Brings Death*, `.03/.04` warnings |
| `darkages_fabricate_claim_brings_death.txt` | `darkages_fabricate_claim_brings_death` (`1`) | `da_death_events` | `.01` (13 opt, `death_murder`) when fabricating claims on targets |
| `darkages_landless_murders.txt` | `darkages_landless_murders` (`5`) | `darkages_landless_death` | `.01` general; `.02` *Rival's Revenge*; `.03` *Nemesis' Revenge*; `.04` Dread; `.05` Tainted Personality |
| `darkages_lunacy_possessed_brings_death.txt` | `darkages_lunacy_possessed_brings_death` (`2`) | `da_death_events`, `darkages_landless_death` | `.01` (`death_suicide` / injury); `.02` attack by lunatic/possessed courtier (`death_murder_known`) |
| `darkages_prison_bring_death.txt` | `darkages_prison_bring_death` (`1`) | `da_death_events` | `.01`: prison death (`darkages_death_prison`) |
| `darkages_relation_brings_death.txt` | `darkages_relation_brings_death` (`2`) | `da_death_events`, `da_spymaster_warnings` | `.01` external threat (`death_murder_known` / `death_attacked`); `.02` warning |
| `darkages_religious_change_brings_death.txt` | `darkages_religious_change_brings_death` (`1`) | `da_death_events` | `.01` (13 opt, `death_murder`): zealot reacts to county religious conversion |
| `darkages_rival_brings_death.txt` | `darkages_rivals_bring_death` (`3`) | `da_death_events`, `da_spymaster_warnings` | `.01` *Rival's Revenge*; `.03` *Nemesis' Revenge*; `.02` Spymaster warning |
| `darkages_traits_bring_death.txt` | `darkages_traits_bring_death` (`2`) | `da_death_events`, `da_spymaster_warnings` | `.01` *Popular Revenge* (6 opt, `death_attacked`); `.02` warning |

> **Cross-reference:** `events/darkages_ruthless_taxation.txt` (`.08`, documented in [05 — Realm & Economy](05-events-realm-council-and-economy.md)) also fires inside `da_death_events` with death reason `darkages_death_trampled`.

---

## 2. Health, Illnesses, Wounds & Infertility (`5` files)

| File | Namespace (`#Ev`) | Hooks | Events & Notes |
| :--- | :--- | :--- | :--- |
| `darkages_diseases_bring_death.txt` | `darkages_diseases_bring_death` (`10`) | `da_diseases_1` (yearly everyone) & `da_diseases_2` (quarterly playable) | Sudden death checks for bubonic plague (`.01`), smallpox (`.02`), typhus (`.03`), cancer (`.04`), pneumonia (`.05`), consumption (`.06`), leprosy (`.07`), gout (`.08`), lovers pox / great pox (`.09`), ill/sickly (`.10`) |
| `darkages_more_illnesses.txt` | `darkages_more_illnesses` (`5`) | `darkages_more_illnesses_on_action` | `.01` (`+ill`) -> `.02` recovery / `.03` progression -> `.04` improvement / `.5` fatal outcome. **Open BUG**: `.03` (`L354`) calls `darkages_more_illnesses.05`, while the block at `L480` is named `darkages_more_illnesses.5` |
| `darkages_sickly_child_dies.txt` | `darkages_sickly_child_dies` (`2`) | `da_diseases_1` | `.02` (`death_sickly`, lowered under `darkages_children_mortality_reduced`) -> `.01` parent notification |
| `darkages_wound_recovery.txt` | `darkages_wound_recovery` (`1`) | `darkages_wound_consequences` | `.01`: risky recovery (`scarred`, `maimed`, or `death_wounds`) |
| `darkages_infertility.txt` | `darkages_infertility` (`5`) | `darkages_fertility_chance`, `darkages_apply_infertile`, `on_marriage`/`on_concubinage`, `on_birth_child` | `.01` roll flag `darkages_barren2`; `.02` applies `darkages_barren1` (~5% infertile); `.03` reveals `infertile`; `.04 -> .05` postpartum `impotent` |

---

## 3. Stress, Lunacy & Psychological Maintenance (`5` files)

| File | Namespace (`#Ev`) | Hooks | Events & Notes |
| :--- | :--- | :--- | :--- |
| `darkages_ai_stress_fix.txt` | `darkages_ai_stress_fix` (`2`) | `darkages_ai_stress_fix`, `_traits` (hidden) | Moderates AI stress accumulation and coping traits |
| `darkages_genius_lunacy_fix.txt` | `darkages_genius_lunacy_fix` (`1`) | `darkages_genius_lunatic_fix_on_action` (hidden) | Cleans up conflicting lunatic/genius trait interactions |
| `darkages_lunacy_effects.txt` | `darkages_lunacy_effects` (`6`) | `da_lunacy_effects_on_action`, `da_malnourishment_on_action` | `.01` give away gold; `.02` seize caravan; `.03` `+celibate`; `.04` opinion loss; `.05` `+weak`; `.06` `extreme_malnourishment` (`-2.75 health`) |
| `darkages_stress_lunatic.txt` | `darkages_stress_lunacy` (`2`) | `on_stress_level_1..3` (`stress_on_actions.txt`), `darkages_high_stress` | `.01`: 5% stroke/death chance (`death_stress` / `+infirm`) under `darkages_dangerous_stress_thresholds_yes`; `.02` (`stress > 99`): risk of `lunatic_1`, `depressed_1`, `infirm` |
| `darkages_stress_reduction_player.txt` | `darkages_stress_reduction_player` (`2`) | `darkages_stress_reduction_player_character`, `darkages_startup.01` | `.01` (hidden): passive quarterly stress relief at peace for players; `.02` tutorial popup |

---

## 4. Complex Dread, Harsh Rule, Purge, Spymaster, Enemies & Hooks (`8` files)

| File | Namespace (`#Ev`) | Hooks | Events & `v2.1` Notes |
| :--- | :--- | :--- | :--- |
| `darkages_dread.txt` | `darkages_dread` (`8`) | `darkages_onaction_medley_2` | `.01` markets; `.02` council quarrel (`darkages_dilettante`); `.03->.04/.05` fear murder; `.06` harsh justice; `.07->.08` execution/retaliation (`v2.1`: county control losses scaled via `darkages_121_control_loss_factor`) |
| `darkages_dread_opinion.txt` | `darkages_dread_opinion` (`1`) | `quarterly_playable_pulse`, `random_yearly_playable_pulse` | `.01` (hidden, `darkages_complex_dread_active`): syncs dread opinion penalty modifiers |
| `darkages_dread_positive_character_interaction.txt` | `darkages_dread_positive_character_interaction` (`12`) | `enforce_interaction_darkages` ("Intimidate") | `.01` contest of wills branching into `.02..12` (gold, prestige, influence, piety, renown, opinion) |
| `darkages_harsh_rule.txt` | `darkages_harsh_rule` (`4`) | Quarterly/yearly pulses, `on_death` | `.01/.03/.04/.05` (hidden): sustain `dread >= 20`, `darkages_opinion_county_harsh_rule`, yearly stress, death cleanup (`v2.1`: control drops scaled via `darkages_121_control_loss_factor`) |
| `darkages_purge.txt` | `darkages_purge` (`2`) | `darkages_enforce_a_purge_decision` | `.01` purge executions (`kinslayer_2/3`, `darkages_death_purge`); `.02` assassination attempt (`death_attacked`) |
| `darkages_spymaster.txt` | `darkages_spymaster` (`22`) | `medley_1`, `darkages_framed_player` | `.01->.02..04` burned agent; `.05->.06/.07` imprisonment & interrogation; `.13->.08->.09..12` kin rescue (`darkages_hero`); `.14` internal security; `.15..21` framing player (`darkages_framed`); `.22` recruitment |
| `darkages_enemies.txt` | `darkages_enemies` (`5`) | `darkages_onaction_medley_3` | `.01` rumors; `.02` highway ambush; `.03` county slander (`darkages_opinion_county_enemy`); `.04` religious intrigue; `.05` costly defamation |
| `darkages_hooks.txt` | `darkages_hooks` (`4`) | `darkages_onaction_hooks` | `.01..03` political/public/religious hook leverage (`+disloyal`, renown/prestige/piety); `.04` magnanimous pardon |
