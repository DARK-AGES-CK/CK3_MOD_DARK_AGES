[← Voltar ao Índice](INDEX.md)

# 08 — Overrides de Arquivos Vanilla: Gameplay & Sistemas

> **Escopo:** Todos os `89` arquivos vanilla de gameplay/regras/eventos sobrescritos em `darkages/` (atividades, interações, tarefas do conselho, tradições/inovações, decisões, legados/lifestyles/perks, epidemias, governos, leis, lendas, legitimidade, situações, `on_actions`, esquemas, raides e `8` arquivos em `events/`).
> **Nota de versão:** Diffs comparam Dark Ages (`1.20.1.2`) contra CK3 instalado (`1.21.0.3 Florin`). Diferenças com `prosperity_*`, `popular_opinion_add`, `merchant_government`, `has_rice_fields_district`, `gdp_*` e `has_playable_adventurer_dlc_trigger` representam **drift `1.20 -> 1.21`**, não remoções do mod (ver [11 - Bugs e Migração](11-compatibility-bugs-and-121-migration.md)).

---

## 1. Atividades (`common/activities/activity_types/`, 23 arquivos)

Padrão dominante do Dark Ages: reduz frequência de eventos aleatórios durante atividades (`chance_of_no_event = 75` em `festival`, `gruesome_festival`, `hike`, `imperial_examination`, `monument_expedition`, `pam_investiture_council`, `playdate`) e aumenta custos de opções (ex.: `7->10`, `23->35`, `13->20`, `33->50`, `67->100`).

| Arquivo (`common/activities/activity_types/`) | Delta | Principais Mudanças Dark Ages & Drift `1.21` |
| :--- | :--- | :--- |
| `camp_party.txt` | `+42/-42` | Reajusta escala de valores (`3->5`, `10->15`); drift `has_ep3_dlc_trigger` vs `has_playable_adventurer_dlc_trigger` |
| `chariot_race.txt` | `+35/-33` | Eleva custos (`13->20`, `33->50`, `67->100`); drift de regras `merchants` |
| `coronation.txt` | `+37/-99` | Ajusta multiplicadores (`-0.5 -> 0.5`) e `pam_vows_of_poverty_premium_activity_option_valid_trigger = no`; drift `1.21`/Florin |
| `debate.txt` | `+27/-22` | Sintaxe de escopo `1.20` + drift `1.21`/Florin |
| `ecumenical_council.txt` | `+193/-121` | Habilita `has_cathedral_great_project_building_trigger`; drift Florin |
| `feast.txt` | `+209/-317` | Usa `is_landed_or_landless_administrative_or_theocratic` e edifícios `1.20` (`longhouses_01`, `farm_estates_01` em vez de `royal_great_hall_1`) |
| `festival.txt` | `+20/-17` | Custos `7->10`, `23->35`; `chance_of_no_event = 75` (era `5`) |
| `funeral.txt` | `+43/-43` | `province_filter = realm`, custos `7->10`; drift `has_rice_fields_district` vs `farmlands` |
| `gruesome_festival.txt` | `+20/-5` | `chance_of_no_event = 75` (era `5`); drift `farmlands` vs `has_rice_fields_district` |
| `hike.txt` | `+24/-7` | Custo `23->35`; `chance_of_no_event = 75` (era `0`) |
| `hunt.txt` | `+185/-60` | Divide custo base das opções (`divide = 3`) e ajusta triggers de governo `1.20` |
| `imperial_examination.txt` | `+24/-20` | `chance_of_no_event = 75` (era `5`); sem `merchant_government` |
| `inspection.txt` | `+86/-28` | Thresholds de controle ampliados (`5/10/15` -> `<=25/50/75`); fallback de DLC e `development_focus` |
| `local_examination.txt` | `+37/-20` | Execução ajustada de efeitos finais no `activity_local_examination` |
| `monument_expedition.txt` | `+20/-6` | `chance_of_no_event = 75` (era `0`); drift `farmlands` vs `has_rice_fields_district` |
| `pam_investiture_council.txt` | `+1/-1` | `chance_of_no_event = 75` (era `5`) |
| `pilgrimage.txt` | `+69/-97` | Custos médios `divide = 4` (`-10` humble / `50` ceremonial); sem `has_treasury` |
| `playdate.txt` | `+13/-3` | `chance_of_no_event = 75` (era `10`) |
| `tour.txt` | `+106/-75` | Exige `is_in_civil_war = no`; thresholds `county_control <= 75/50/20` e `county_opinion` |
| `tournament.txt` | `+80/-132` | Referencia edifícios `1.20` (`war_camps_01`, `barracks_01`, `smiths_01`, `stables_01`) e `development_level` (vs `prosperity_level`) |
| `university_visit.txt` | `+45/-40` | Eleva custos (`tiny->minor`, `minor->medium`, `medium->major_gold_value_static_max`) |
| `wedding.txt` | `+110/-127` | Usa `royal_garden_01..03` / `leisure_palace_01..02` em vez de `_05`; sem `government_is_merchant` |
| `witch_ritual.txt` | `+154/-28` | Usa `is_available_adult = yes` e tratamento de invalidação `1.20` |

---

## 2. Interações, Tarefas do Conselho & Corte (`common/`, 9 arquivos)

| Arquivo | Delta / Blocos | Mudanças Dark Ages & Drift `1.21` |
| :--- | :--- | :--- |
| `character_interactions/00_alliance.txt` | `+305/-394` (`5` blk) | `call_ally_interaction`: zera `base = 20 -> 0 #Dark Ages - was 20`; ajustes de `set_relation_rival` (`1.20`) |
| `character_interactions/00_character_interactions.txt` | `+84/-107` (`6` blk) | `offer_vassalization_interaction` injeta `# DARK AGES DIP impact`; drift `add_clan_unity_interaction_effect` vs `add_house_unity_*` |
| `character_interactions/00_courtier_and_guest_interactions.txt` | `+129/-151` (`2` blk) | `invite_to_court_interaction` adiciona pesos `# DARK AGES` (`+200` soulmate, `best_friend`, etc.) |
| `character_interactions/00_diarch_interactions.txt` | `+27/-27` (`10` blk) | Em `appoint_junior_emperor` / `co_emperor` / `co_monarch`: remove `#age >= 50 #DarkAges` e muda `base = -100 -> -50 #Darkages`; drift `development` vs `prosperity` |
| `character_interactions/00_dynast_interactions.txt` | `+224/-32` (`7` blk) | `disinherit_interaction` / `disinherit_children_interaction` usam variável `darkages_disinherited_counter`, custos `150/250`, renome (`massive_dynasty_prestige_value`) e regra `darkages_disinheriting_reduced` |
| `character_interactions/00_religious_interactions.txt` | `+412/-190` (`17` blk) | `hof_ask_for_gold_interaction`: cooldown `3 -> 5y #DarkAges`, `base = -40 -> -50 #Darkages`, `compare_modifier` ligado ao ouro do HoF |
| `council_tasks/00_court_chaplain_tasks.txt` | `+31/-89` (`2` blk) | Drift pesado `1.21` (`development` vs `prosperity` em `task_conversion` e `task_fabricate_claim`) |
| `council_tasks/00_steward_tasks.txt` | `+60/-469` (`8` blk) | Drift pesado `1.21` (sem `task_republic_trade_logistics`/`market_oversight`, usa `development` vs `prosperity`) |
| `court_positions/tasks/00_cupbearer_tasks.txt` | `+12/-12` (`1` blk) | Reajusta reduções de duração de esquemas `sway`/`seduce` por nível de aptidão (`-15/-30/-50/-75`) |

---

## 3. Cultura, Tradições, Inovações & Decisões (`common/`, 11 arquivos)

- **Inovações & Tradições (`6`)**:
  - `culture/innovations/00_late_medieval_innovations.txt` (`+19/-279`, `20` blk): drift pesado `1.21` (remove `trade_good_*`, usa `unlock_late_medieval_economic_buildings`).
  - `culture/traditions/00_combat_traditions.txt` (`+37/-52`, `17` blk): nerfa `warriors_by_merit` (`prowess_per_prestige_level = 2 -> 1`), ajusta `frugal_armorsmiths`, `strength_in_numbers`, `only_the_strong`, `quarrelsome`.
  - `culture/traditions/00_maa_traditions.txt` (`+40/-58`, `20` blk): reduz `archers_damage_mult` (`0.2 -> 0.1` em `land_of_the_bow`), `heavy_infantry_toughness_mult` (`0.1 -> 0.05` em `druzhina`) e `1.20` sem `perk_tactician_*`.
  - `culture/traditions/00_realm_traditions.txt` (`+118/-194`, `31` blk): `tradition_legalistic` reduz `vassal_limit = 30 -> 15`; drift `1.20` (`innovation_development_02`).
  - `culture/traditions/00_societal_traditions.txt` (`+33/-81`, `24` blk): drift pesado `1.21` (`county_opinion_add` vs `popular_opinion_add`, sem `prosperity_growth_factor`).
  - `culture/traditions/tgp_traditions.txt` (`+45/-76`, `21` blk): `tradition_tgp_art_of_war` corta `heavy_infantry_max_size_add = 2 -> 1 #Darkages`; drift `development` vs `prosperity`.
- **Decisões Vanilla (`5`)**:
  - `decisions/00_dynasty_decisions.txt` (`+23/-84`, `1` blk): `create_cadet_branch_decision` reduz incentivo de duques IA (`add = 70 -> 20 #Darkages`) + drift `1.21`.
  - `decisions/00_lifestyle_decisions.txt` (`+8/-22`, `7` blk): `embrace_celibacy_decision` e `abandon_celibacy_decision` respeitam flags `darkages_celibacy_kaput` e `darkages_celibate`.
  - `decisions/80_major_decisions.txt` (`+203/-340`, `22` blk): `dynasty_of_many_crowns_decision` reduz requisito (`count >= 10 -> 5 #Darkages`); ajusta custos de conversão feudal (`250 -> 150` prestígio).
  - `decisions/dlc_decisions/03_fp2_decisions.txt` (`+5/-1`, `2` blk): `struggle_iberia_ending_hostility_decision` renome `10000 -> 5000`; `secure_iberian_foothold_decision` inclui `ghw_region_southern_france`.
  - `decisions/dlc_decisions/ce_1/ce1_legendary_decisions.txt` (`+1/-1`, `1` blk): `legendary_conversion` reduz chance de `50 -> 25 #Darkages - vanilla 50`.

---

## 4. Legados Dinásticos, Lifestyles & Perks (`common/`, 11 arquivos)

| Arquivo | Delta / Blocos | Mudanças Principais |
| :--- | :--- | :--- |
| `dynasty_perks/00_dynasty_perks.txt` | `+9/-10` (`8` blk) | `#Cardolan` reduz chances genéticas em `blood_legacy_1..3` (`0.30 -> 0.15`, `0.3 -> 0.20`, `-0.30 -> -0.15`); `warfare_legacy_1` sobe `prowess = 2 -> 4`; drift `county_opinion`/`development` |
| `dynasty_perks/01_fp1_dynasty_perks.txt` | `+2/-2` (`2` blk) | `fp1_pillage_legacy_2` aumenta `max_loot_mult = 0.5 -> 0.75`; `fp1_adventure_legacy_3` usa `different_faith_county_opinion_mult` |
| `dynasty_perks/06_ep3_dynasty_perks.txt` | `+7/-4` (`2` blk) | `ep3_administrative_legacy_1` e `_4` ajustados para métricas `1.20` (`county` / `development`) |
| `lifestyles/00_lifestyles.txt` | `+13/-13` (`6` blk) | **Triplica custo de nível**: `xp_per_level = 3000` (vs `1000`); `base_xp_gain = 25` nos 5 estilos (vs `20`) e `50` em `wanderer_lifestyle` com `is_highlighted = { always = yes }` |
| `lifestyle_perks/00_intrigue_3_intimidation_tree_perks.txt` | `+9/-63` (`5` blk) | `fear_tax_perk` reduz ganhos por dread pela metade (`0.05 -> 0.025`); drift `1.21` (`merchant`/`landless` flags) |
| `lifestyle_perks/00_learning_1_medicine_tree_perks.txt` | `+3/-3` (`2` blk) | `iron_constitution_perk` (`negate_fertility_penalty_add 0.3 -> 0.15`); `healthy_perk` (`health 0.3 -> 0.5`) |
| `lifestyle_perks/00_learning_2_scholarship_tree_perks.txt` | `+111/-166` (`10` blk) | `apostate_perk` corta desconto de conversão (`-0.75 -> -0.33`); reposiciona nós (`pedagogy` <-> `scientific` <-> `planned_cultivation`); `open_minded` `10 -> 15` |
| `lifestyle_perks/00_martial_2_authority_tree_perks.txt` | `+48/-179` (`8` blk) | Drift `1.21` (`government_is_landless_adventurer`, sem blocos `merchant`) |
| `lifestyle_perks/00_martial_3_chivalry_tree_perks.txt` | `+5/-13` (`5` blk) | `stalwart_leader_perk`: `prowess 4 -> 2 #Darkages`; `chivalric_dominance_perk`: `knight_effectiveness_mult 0.5 -> 0.33 #Darkages` |
| `lifestyle_perks/00_stewardship_2_domain_tree_perks.txt` | `+59/-188` (`9` blk) | Drift `1.21` (sem `merchant_company`, ajustes de ordem/efeito em `tax_man_perk`) |
| `lifestyle_perks/00_wanderer_2_wayfarer_tree_perks.txt` | `+3/-21` (`4` blk) | `local_hero_perk` (`monthly_prestige = 1`), `travel_companion_perk` (`opinion 10 -> 15`), `roaming_perk` (`icon`) |

---

## 5. Epidemias, Governos, Leis, Lendas, Legitimidade, Tax Slots & Situações (`16` arquivos)

| Arquivo | Delta | Mudanças Dark Ages & Drift `1.21` |
| :--- | :--- | :--- |
| `epidemics/00_epidemics.txt` | `+89/-205` (`7` blk) | Usa `apply_infection_development_loss` e `county_opinion_add`; drift pesado `1.21` (`all_tax_mult`, `province_size_baseline_add`) |
| `game_rules/00_game_rules.txt` | `+1/-11` (`2` blk) | Define padrão de `custom_duchies = on_custom_duchies` e remove `advantage_damage_effect` (redefinida em `darkages_game_rules.txt`) |
| `governments/00_government_types.txt` | `+54/-314` (`18` blk) | `administrative_government`: `vassal_limit 100 -> 50 #Darkages`, `monthly_treasury_from_liege_mult = -0.40`, ajustes MaA; `celestial_government`: `mercenary_hire_cost_mult = 1 #Darkages`; drift `1.21` (`merchant_government`) |
| `great_projects/types/00_great_project_types.txt` | `+262/-240` (`10` blk) | Sintaxe `1.20` (`has_great_building` vs `has_great_district`) + drift Florin |
| `house_unities/00_house_unities.txt` | `+9/-254` (`3` blk) | Adiciona `advantage = 10` / `5` em níveis de `clan_house_unity`; drift `1.21` (`merchant_house_unity`) |
| `laws/00_realm_laws.txt` | `+106/-887` (`51` blk) | Reequilíbrio de leis de autoridade (`1.20`) com forte drift `1.21` (`company_*` blocks ausentes no mod) |
| `legends/legend_types/00_legends.txt` | `+46/-64` (`3` blk) | Estende durações (`25-35 -> 50-100`, `50-70 -> 100-200`, `75-100 -> 999`) e troca modificadores em `heroic`/`legitimizing`/`holy` |
| `legitimacy/00_legitimacy.txt` | `+51/-60` (`8` blk) | Reduz o bônus de redução de `short_reign_duration_mult` em todos os títulos (`-1 -> -0.5`, `-0.75 -> -0.35`, etc.) |
| `tax_slots/types/00_tax_slot_types.txt` | `+1/-1` (`1` blk) | `clan_tax_slot`: corta capacidade de `12 -> 6` contribuintes (refletido em `darkages_replace_locs`) |
| `situation/situations/the_great_steppe.txt`, `game_extra_nomads_arabs.txt`, `game_extra_nomads_horn.txt`, `game_extra_nomads_sahel.txt`, `game_extra_nomads_sami.txt`, `game_extra_nomads_tibet.txt` (`6` arq.) | `+5..6/-1..3` cada | Todos os `6` arquivos disparam `on_action = ptt_nomad_herd_go_down_season #Darkages` e aumentam penalidades sazonais de `herd_gain_mult` (ex.: `-0.05 -> -0.4`, `-0.1/-0.2 -> -0.75`, `-0.8 -> -1.05`) |
| `situation/situations/tgp_dynastic_cycle.txt` | `+39/-68` (`1` blk) | Substitui `mercenary_hire_cost_mult` por penalidades em `men_at_arms_maintenance`/`recruitment_cost` e `army_maintenance_mult` `#Darkages` |

---

## 6. `on_actions`, Raides, Esquemas e Eventos Vanilla (`19` arquivos)

- **`common/on_action/` (`7` arquivos)**:
  - Controle de spam de atividades: `dlc/ce1/ce1_funeral_on_actions.txt` (`chance_to_happen 100 -> 25`), `dlc/ep2/ep2_tournament_on_actions.txt` (`9` pulsos com `900..1600 = 0 #Darkages`, `75/90 #Darkages`), `dlc/ep2/ep2_tour_on_actions.txt` (`900..2100 = 0 #Darkages`), `dlc/ep2/ep2_wedding_on_actions.txt` (`chance_to_happen = 25`, `1000 = 0 #Darkages`).
  - `marriage_concubinage.txt` (`+120/-35`): restringe lógica à IA e injeta `# DARK AGES BARREN EVENT` (`darkages_infertility.02`) + penalidades de casamento/concubinato lowborn (`darkages_lowborn_spouses.01/.02` e `darkages_spouses_up_age.01`).
  - `stress_on_actions.txt` (`+8/-1`): injeta `darkages_stress_lunacy.01` em `on_stress_level_1..4` (5% chance de AVC sob `darkages_dangerous_stress_thresholds_yes`).
  - `travel_on_actions.txt` (`+10/-170`): reduz XP de prestígio em viagem (`10 -> 5`) + drift `1.21` (`merchant_market_familiarity`, `local_deals`).
- **Raides & Esquemas (`4` arquivos)**:
  - `common/raids/intents/raid_intents.txt` (`+4/-4`): corta multiplicadores pela metade (`2->1`, `1->0.5`, `3->1.5 #Darkages`).
  - `common/schemes/scheme_types/court_scheme.txt` (`+14/-2`): injeta `#Sexuality - Dark Ages introduced`.
  - `seduce_scheme.txt` (`+3/-3`): penaliza mais fortemente alvo incompatível (`-25 -> -75`).
  - `sway_scheme.txt` (`+192/-39`): injeta modificadores `#DarkAges` para traços (`callous -5`, `nemesis -50`) e suaviza penalidade de rank (`-10..-50 -> -5..-25`).
- **Eventos Vanilla (`8` arquivos em `events/`)**:
  - `events/activities/funeral_activity/funeral_events.txt` (`+278/-267`, `18` eventos): troca recompensas e custos por `darkages_funeral_*` de `common/script_values/darkages_values.txt`.
  - `events/pregnancy_events.txt` (`+29/-21`, `2` blocos): `pregnancy.0001` multiplica mortalidade de parto (`mãe 2->30`, `ambos 2->20`, `natimorto 3->50`, `prematuro 10->40`, `sickly 10->175`), aplicando `darkages_pregnancy_lowrisk` e `darkages_pregnancy_PC_lowrisk`.
  - `events/dlc/mpo/mpo_nomads_flavour_events.txt` (`+14/-8`, `4` blk): `nomad_events.0250` adiciona flag `darkages_nomad_conversion` por `25` anos; demais blocos ajustam chamadas `1.20`.
  - `events/bp1_dan_events.txt` (`+46/-21`, `bp1_yearly.7053/7058/7100`), `events/dlc/bp1/bp1_house_feud.txt` (`+193/-83`, `18` blocos, `set_relation_rival`), `events/dlc/bp1/bp1_yearly.txt` (`+57/-34`, `12` blk, custos `medium -> major_gold_value`), `events/dlc/bp1/bp1_yearly_events_claudia.txt` (`+103/-26`, `5` blk), `events/birth_events.txt` (`+18/-7`, `birth.1003/3001/8011`).
