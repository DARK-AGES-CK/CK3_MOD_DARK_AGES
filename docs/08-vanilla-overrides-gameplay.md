[← Back to Index](INDEX.md)

# 08 — Vanilla Overrides: Gameplay & Systems

> **Scope:** All gameplay, activity, interaction, council task, tradition, innovation, decision, perk, government, law, epidemic, legend, legitimacy, situation, scheme, raid, `on_action`, and vanilla `events/` overrides in `darkages/` (`90` files total — `89` rebased original overrides + `army_on_actions.txt` added in `v2.1`).
> **Rebase Status (`v2.1`):** All files were 3-way merged (`vanilla 1.20.1.2 -> Dark Ages 3.62 -> vanilla 1.21.0.3`) by **Mizyks** (`DA_121` tags), preserving `1.21` / *Silk and Silver* (`EP5`) / *By God Alone* (`CE3`) blocks while scaling numeric Dark Ages deltas proportionally (`new = vanilla_121 * DA / vanilla_120`).

---

## 1. Activities (`common/activities/activity_types/`, `23` files, Rebased `1.21`)

Dark Ages preserves reduced random-event spam (`chance_of_no_event = 75` across `festival`, `gruesome_festival`, `hike`, `imperial_examination`, `monument_expedition`, `pam_investiture_council`, `playdate`), higher option gold costs (`7->10`, `23->35`, `13->20`, `33->50`, `67->100`), stricter `county_control` / `popular_opinion` / `prosperity_level` gates adapted to `1.21`, and restored `merchant_government` / district checks:
- Rebased files: `camp_party.txt`, `chariot_race.txt`, `coronation.txt`, `debate.txt`, `ecumenical_council.txt`, `feast.txt`, `festival.txt`, `funeral.txt`, `gruesome_festival.txt`, `hike.txt`, `hunt.txt`, `imperial_examination.txt`, `inspection.txt`, `local_examination.txt`, `monument_expedition.txt`, `pam_investiture_council.txt`, `pilgrimage.txt`, `playdate.txt`, `tour.txt`, `tournament.txt`, `university_visit.txt`, `wedding.txt`, `witch_ritual.txt`.

---

## 2. Interactions, Council Tasks & Court (`9` files, Rebased `1.21`)

| File (`common/`) | Core Dark Ages Behavior Retained on `1.21` Base |
| :--- | :--- |
| `character_interactions/00_alliance.txt` | `call_ally_interaction`: lowers base acceptance (`20 -> 0`) |
| `character_interactions/00_character_interactions.txt` | `offer_vassalization_interaction` diplomacy weighting; preserves `force_assembly_vote_interaction` |
| `character_interactions/00_courtier_and_guest_interactions.txt` | `invite_to_court_interaction` extra weights (`+200` soulmate, `best_friend`, etc.) |
| `character_interactions/00_diarch_interactions.txt` | Co-monarch / junior emperor rules (`base = -50`) |
| `character_interactions/00_dynast_interactions.txt` | Integrates `darkages_disinheriting_rule` & `darkages_disinherited_counter` (`v2.1` fixed typo `darkages_disinherited_count`) |
| `character_interactions/00_religious_interactions.txt` | `hof_ask_for_gold_interaction`: 5-year cooldown, base `-50`, HoF gold scaling |
| `council_tasks/00_court_chaplain_tasks.txt` | Fabricate claim & conversion adjusted onto `1.21` (`prosperity`) |
| `council_tasks/00_steward_tasks.txt` | Preserves `task_republic_trade_logistics` & `task_republic_market_oversight`; applies DA tuning to standard tasks |
| `court_positions/tasks/00_cupbearer_tasks.txt` | `sway` / `seduce` scheme duration reductions by aptitude tier (`-15/-30/-50/-75`) |

---

## 3. Culture, Traditions, Innovations & Decisions (`11` files, Rebased `1.21`)

- **Innovations (`1`):** `culture/innovations/00_late_medieval_innovations.txt` — rebased on `1.21.0.3` preserving all new innovations (incl. `innovation_prosperity_04`); in `DA_121 2.0`, restored **Plate Armor** heavy infantry/cavalry toughness (`+5%`, half of vanilla).
- **Traditions (`5`):** `00_combat_traditions.txt` (`warriors_by_merit` prowess nerf, etc.), `00_maa_traditions.txt`, `00_realm_traditions.txt` (`legalistic` `vassal_limit = 15`), `00_societal_traditions.txt`, `tgp_traditions.txt` (`tgp_art_of_war` heavy infantry max size `2 -> 1`).
- **Vanilla Decisions (`5`):**
  - `decisions/00_dynasty_decisions.txt`: `v2.1` restricts AI cadet-branch founding to rulers **above duke tier** (`create_cadet_branch_decision`).
  - `decisions/00_lifestyle_decisions.txt`: checks `darkages_celibacy_kaput` / `darkages_celibate`.
  - `decisions/80_major_decisions.txt`: `dynasty_of_many_crowns_decision` (`>= 5`), feudal conversion costs, `prosperity_level` gates.
  - `decisions/dlc_decisions/03_fp2_decisions.txt`: Iberia hostility renown (`5000`), `ghw_region_southern_france`.
  - `decisions/dlc_decisions/ce_1/ce1_legendary_decisions.txt`: `legendary_conversion` (`50 -> 25`).

---

## 4. Dynasty Legacies, Lifestyles & Perks (`11` files, Rebased `1.21`)

| File (`common/`) | Dark Ages Changes on `1.21` Base |
| :--- | :--- |
| `dynasty_perks/00_dynasty_perks.txt` | `#Cardolan` genetic chance reductions in `blood_legacy_1..3` (`0.15`, `0.20`, `-0.15`), `warfare_legacy_1` (`prowess = 4`) |
| `dynasty_perks/01_fp1_dynasty_perks.txt` | `fp1_pillage_legacy_2` (`max_loot_mult = 0.75`), `fp1_adventure_legacy_3` |
| `dynasty_perks/06_ep3_dynasty_perks.txt` | `ep3_administrative_legacy_1/_4` |
| `lifestyles/00_lifestyles.txt` | Tripled level cost: `xp_per_level = 3000` (vanilla `1000`); `base_xp_gain = 25` (`50` in `wanderer_lifestyle`) |
| `lifestyle_perks/00_learning_2_scholarship_tree_perks.txt` | Rebased `1.21`; `apostate_perk` (`-0.33`), node order swaps, **`2.0` restored Scholarly Circles** (learning per piety level) |
| `lifestyle_perks/` (other `6` files) | `intrigue_3` (`fear_tax_perk` halved), `learning_1` (`iron_constitution`/`healthy`), `martial_2`, `martial_3` (`stalwart_leader 2`, `chivalric_dominance 0.33`), `stewardship_2`, `wanderer_2` |

---

## 5. Epidemics, Governments, Laws, Legends, Legitimacy, Tax Slots & Situations (`16` files)

| File (`common/`) | Rebased Dark Ages Changes (`1.21`) |
| :--- | :--- |
| `epidemics/00_epidemics.txt` | Rebased on `1.21` preserving `prosperity_decline`, `province_size_baseline_add`, and `all_tax_mult` alongside DA severity |
| `game_rules/00_game_rules.txt` | Sets `custom_duchies = on_custom_duchies`; intentionally omits `advantage_damage_effect` (defined in `darkages_game_rules.txt`) |
| `governments/00_government_types.txt` | Preserves **`merchant_government`** & playable `republic_government`; retains `administrative_government` (`vassal_limit = 50`, `monthly_treasury_from_liege_mult = -0.40`) & `celestial_government` (`mercenary_hire_cost_mult = 1`) |
| `great_projects/types/00_great_project_types.txt` | Updated to `1.21` district syntax (`has_great_district`) |
| `house_unities/00_house_unities.txt` | Preserves **`merchant_house_unity`**; retains `advantage = 10/5` in `clan_house_unity` |
| `laws/00_realm_laws.txt` | Preserves all `company_size_*` & `company_purpose_*` merchant laws alongside DA authority tuning |
| `legends/legend_types/00_legends.txt` | Extended legend durations (`50-100`, `100-200`, `999`) |
| `legitimacy/00_legitimacy.txt` | Reduced `short_reign_duration_mult` reductions (`popular_opinion_add` rebased) |
| `tax_slots/types/00_tax_slot_types.txt` | `clan_tax_slot` capacity `12 -> 6` |
| `situation/situations/` (`6` nomad files + `tgp_dynastic_cycle.txt`) | All `6` steppe/nomad files fire `ptt_nomad_herd_go_down_season` & amplify seasonal `herd_gain_mult` penalties; `tgp_dynastic_cycle.txt` shifts to MaA/army maintenance penalties |

---

## 6. `on_actions`, Raids, Schemes & Vanilla Events (`20` files, Rebased `1.21`)

- **`common/on_action/` (`8` files):**
  - **`army_on_actions.txt` *(New in `v2.1`)***: vanilla `1.21.0.3` copy scaling `3` war control losses (siege occupation `-30`, siege loot `-5`, barony raid `-5`) by `darkages_121_war_control_loss_factor`. *(Must re-compare after every CK3 patch.)*
  - `ep2_tournament_on_actions.txt`, `ep2_tour_on_actions.txt`, `ep2_wedding_on_actions.txt`, `ce1_funeral_on_actions.txt`: anti-spam activity weights (`0` / `25` / `75` / `90`).
  - `marriage_concubinage.txt`: preserves `on_betrothal`, AI restrictions, `darkages_infertility.02`, `darkages_lowborn_spouses.01/.02`, and `darkages_spouses_up_age.01`.
  - `stress_on_actions.txt`: injects `darkages_stress_lunacy.01` into stress thresholds cleanly on `1.21`.
  - `travel_on_actions.txt`: cuts travel prestige XP (`10 -> 5`) while preserving `1.21` merchant familiarity/trade hooks.
- **Raids & Schemes (`4` files):** `raid_intents.txt` (halved raid multipliers), `court_scheme.txt`, `seduce_scheme.txt` (`-75`), `sway_scheme.txt`.
- **Vanilla Events (`8` files):** `funeral_events.txt` (`darkages_funeral_*` costs/rewards), `pregnancy_events.txt` (childbirth mortality multipliers + player/AI rules), `mpo_nomads_flavour_events.txt` (`darkages_nomad_conversion`), `bp1_dan_events.txt`, `bp1_house_feud.txt`, `bp1_yearly.txt`, `bp1_yearly_events_claudia.txt`, `birth_events.txt`.
