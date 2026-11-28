[← Voltar ao Índice](INDEX.md)

# 03 — Decisões e Interações de Personagem

> **Escopo:** Todas as `27` decisões customizadas em `darkages/common/decisions/darkages_decisions.txt`, grupo de decisões (`darkages`), as `4` interações customizadas em `darkages/common/character_interactions/zzzzzzzzzz_Dark_Ages_character_interactions.txt`, `trigger_localization` e índice resumido dos overrides de decisões/interações vanilla.
> **Alvo do mod:** Dark Ages `3.62 (13/11/2026)` para CK3 `1.20.1.2`.

---

## 1. Grupo de Decisões & Localização de Triggers

- **Grupo (`darkages/common/decision_group_types/darkages_decision_groups.txt:L1-L4`)**: `darkages` com `sort_order = 199` e `gui_tags = { big_button }`. Todas as **27 decisões** de `darkages_decisions.txt` pertencem a este grupo.
- **Trigger Localization (`darkages/common/trigger_localization/darkages_trigger_localization.txt:L1-L27`)**: `7` chaves de erro legíveis (`darkages_interaction_relation_fail`, `darkages_decision_cd_noharsh_nopurge`, `darkages_decision_cd_nogold_1`, `darkages_decision_commander_traits_cost`, `darkages_decision_forgeheir_1`, `darkages_decision_forgeheir_2`, `darkages_decision_higher_education_1`).

---

## 2. Catálogo Completo das 27 Decisões (`darkages_decisions.txt`)

### 2.1 Militar, Controle, Dread e Guerra

| ID | Linhas | Título | `is_shown` resumido | Custo / Requisitos (`is_valid`) | Cooldown & IA (`interval` / `base`) | Efeitos / Eventos / Flags |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `darkages_train_knights_decision` | `L1-L57` | Train `$knight_culture_player_plural_no_tooltip$` | Tier > Barony, `is_landed_or_landless_administrative = yes` | `gold >= 250`, adulto livre | `3650d`; IA `48m`, `base = 50` | `remove_short_term_gold = 250`; dispara `darkages_train_knights.01` |
| `darkages_train_combat_decision` | `L60-L158` | Practice Sparring With Blademaster | Tier > Barony, sem flag `da_trained_combat` | `prowess < 15`, idade `6–39`, `gold >= 75`, livre | Sem CD (única vez via flag); IA `36m`, `base = 30` | `remove_short_term_gold = 75`, flag `da_trained_combat`, `darkages_train_combat.01` |
| `darkages_enforce_a_purge_decision` | `L362-L811` | Order a Major Purge | `is_landed_or_landless_administrative = yes`, Tier > Barony, adulto livre | Não ter `just`/`generous`/`compassionate`/`forgiving`; `gold >= 50` | `3650d`; IA `120m`, `base = -40` (+paranoid/sadistic/vengeful/callous/wrathful) | `darkages_opinion_county_purge`, flag `darkages_purge_saveroll`, `darkages_purge.01/.02` |
| `darkages_apply_harsh_rule_decision` | `L813-L950` | Enforce Harsh Rule | Tier > Barony, sem flag `darkages_harsh_rule_enacted` | `gold >= 50` | `15 anos`; IA `60m`, `base = 10` | Flags `darkages_harsh_rule_enacted` e `darkages_harsh_rule_timer` (5 anos min), `darkages_opinion_county_harsh_rule`, dread mínimo >=20 |
| `darkages_revoke_harsh_rule_decision` | `L952-L1084` | Revoke Harsh Rule | Com flag `darkages_harsh_rule_enacted` e sem `darkages_harsh_rule_timer` | Livre, adulto | `15 anos`; IA `60m`, `base = 0` (`just +60`) | Remove Harsh Rule, reduz dread, melhora opinião de corte/condados |
| `darkages_increase_county_patrols_decision` | `L1321-L1435` | Increase County Patrols | >=2 condados com `county_control < 75` e sem `darkages_opinion_county_improve_control` | Adulto livre, `gold >= 50` (custo escala `25..250`) | `3650d`; IA `0` (`base = 0`) | Aplica `darkages_opinion_county_improve_control` (`+0.66` controle/mês) |
| `darkages_plan_border_raid` | `L2525-L2681` | Plan Border Raid | Conde (`tier_county`), cultura pré-`culture_era_early_medieval`, vizinho elegível sem flag `darkages_br_grace` | Livre, adulto | `5 anos`; IA `10m`, `base = 30` | Dispara `darkages_border_raids.01/.02` |
| `darkages_improve_commander_traits_decision` | `L4018-L4451` | Train Commander Skills | Tier > Barony, não adventuring | Ouro por tier: Player `75/125/200/300`, IA `25/75/125/175` | `7 anos`; IA `84m`, `base = 10` | Flag `darkages_v_filter`; eventos `darkages_commander_traits_xp.01/.02` |

### 2.2 Economia, Liquidez, Pirataria e Impostos

| ID | Linhas | Título | `is_shown` resumido | Custo / Requisitos (`is_valid`) | Cooldown & IA | Efeitos / Eventos / Flags |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `darkages_establish_trade_route_decision` | `L1086-L1319` | Establish Trade Route | Tier > Barony, sem `darkages_modifier_trade_route_1..5` | `gold >= 125` | `10 anos`; IA `96m`, `base = 35` (+Stewardship/Administrator) | `remove_short_term_gold = 125`; dispara `darkages_establish_trade_route.01..06` |
| `darkages_finance_pirates_decision` | `L1438-L1605` | Finance Piracy Operation | Tier > Barony, sem `darkages_sanction_piracy`, condado com `common_tradeport_01+` | Sem `just`/`compassionate`/`honest`; `gold > 150` | `3650d`; IA `96m`, `base = 10` | `remove_short_term_gold = 150`, mod `darkages_sanction_piracy`, flags `darkages_piracy_sanctioned` & `_nickname` |
| `darkages_stop_finance_pirates_decision` | `L1607-L1693` | Stop Finance Piracy | Tem `darkages_sanction_piracy` | Adulto livre | Sem CD; IA `96m`, `base = 10` | Devolve parte (`gold = 75`) vendendo frota |
| `darkages_tax_break` | `L1695-L1798` | Provide a Tax Break | Tier > Barony, algum condado com `county_opinion < -15` | Adulto livre (`gold = 50`) | `5 anos`; IA `60m`, `base = 10` | Aplica `darkages_county_tax_cut` (+20 opinião popular, -50% imposto) |
| `darkages_loan_dec` | `L2291-L2400` | Borrow Gold | Player (`is_ai = no`), Conde+, sem `darkages_loan_*` | `stewardship >= 8`, adulto livre | `40d`; IA `0` | Dispara `darkages_loans.01..04` conforme tier |
| `darkages_repay_loan_dec` | `L2403-L2523` | Repay Loan | Player com flag `darkages_loan_value_100/250/500/1000` | Ouro com juros (`>124/>311/>649/>1249` -> remove `125/312/650/1250`) | Sem CD; IA `0` | Quita dívida e remove modificador de empréstimo |
| `darkages_increase_taxes_decision` | `L3252-L3363` | Increase Domain Taxes | `< tier_kingdom`, não-adventurer, sem `darkages_taxes_normal` nem `darkages_raise_taxes` | Adulto livre | `3650d`; IA `120m`, `base = 5` | Aplica `darkages_raise_taxes` (`+25%` renda) e flag `darkages_taxes_increased` (trava 3 anos) |
| `darkages_normal_taxes_decision` | `L3365-L3442` | Revert Taxes to Normal Rates | Conde/Duque com `darkages_raise_taxes` e sem flag `darkages_taxes_increased` | Adulto livre | `3650d`; IA `60m`, `base = 20` | Remove impostos ruthlessly altos; flag `darkages_taxes_normal` |
| `darkages_corruption_decision` | `L3444-L3582` | Corrupt to my Advantage | Tier > Barony, não-adventurer | Adulto livre | `1825d`; IA `120m`, `base = 10` | Flag `darkages_filter`; abre `darkages_corruption.01` |
| `darkages_seize_land_decision` | `L3585-L3705` | Confiscate Religious Land | Tier > Barony, não-adventurer | Adulto livre, `piety > 0` | `3650d`; IA `120m`, `base = 10` | Aplica `darkages_land_seized` (-50 opinião clero/papa, -2 piety/mês) por ouro imediato |
| `darkages_special_contribution_decision` | `L3708-L3796` | Ask Vassals a Special Contribution | Tier > Barony, não-adventurer | Adulto livre, `prestige >= 250` | `10 anos`; IA `60m`, `base = 20` | Dispara `darkages_special_contribution.01` (ouro por tirania/prestígio) |

### 2.3 Política Interna, Sucessão, Corte, Educação e Especiais

| ID | Linhas | Título | `is_shown` resumido | Custo / Requisitos (`is_valid`) | Cooldown & IA | Efeitos / Eventos / Flags |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `darkages_forge_heir_decision` | `L161-L358` | Forge Heir | Tier > Barony, 0 filhos homens vivos, sem `darkages_forge_heir_active` | Idade `>39` ou `infertile`; ouro por tier (`75/125/250/500`) | Sem CD (único via flag); IA `120m`, `base = 10` | `remove_short_term_gold`, flag `darkages_forge_heir_active`, evento `darkages_forge_heir.01` |
| `darkages_assemble_estates` | `L1800-L2185` | Assemble the Estates of the Realm | `tier >= duchy`, >=1 condado, sem `darkages_recent_estates_turn_off_decision` | Adulto livre (custo `125/250/500`) | `10 anos`; IA `120m`, `base = 50` | Flag `darkages_recent_estates`, eventos `darkages_estates_of_the_realm.02/.03/.04` |
| `darkages_hire_character` | `L2187-L2281` | Recruit Specialist | Player (`is_ai = no`), `is_landed_or_landless_administrative = yes` | Adulto livre (custo `10/25/50/100`) | `1095d`; IA `0` | Dispara `darkages_recruit_character.01` (recruta educação 3–5*) |
| `darkages_landless_upkeep_decision` | `L2684-L2729` | Calculate Yearly Upkeep in Provisions | Player `is_landless_adventurer = yes`, regra != `_none` | Sempre válido | `3650d`; IA `0` | Relatório `darkages_landless_upkeep.06` |
| `darkages_improve_education_decision` | `L2732-L3250` | Seek Higher Education | Tier > Barony, educação < 5*, sem `darkages_education_attempt` | Ouro conforme nível atual: `50` (1*), `100` (2*), `150` (3*), `200` (4*) | `10 anos` (1x na vida por flag); IA `120m`, `base = 5` | Flags `darkages_education_attempt`, `darkages_a..e`; dispara `darkages_higher_education.01..06` |
| `darkages_improve_life_decision` | `L3799-L4014` | Improve Peasants' Life | Tier > Barony, não-adventurer | Sem `harsh_rule`/`purge` nos condados; ouro `50/100/200/300` | `1825d`; IA `60m`, `base = 5` | Aplica `darkages_improve_life` (+15 opinião, -10% imposto, +0.05 dev/control) |
| `mod_inspire_mass_convert_subjects_decision` | `L4453-L4656` | `$game_concept_demand_conversion$ of nomads` | Possui vassalos diretos/indiretos, cortesãos ou membros da casa elegíveis para `inspire_conversion_interaction` | Sempre válido | Sem CD; IA `0` | Usa `darkages_inspire_mass_convert_subjects_values.txt` para contagem na UI |
| `darkages_seek_secondary_spouse_decision` | `L4658-L4763` | Seek Another Highborn Spouse | Player, Tier > Barony, poligamia/concubinato, `1..3` cônjuges | Adulto livre, `prestige >= 250` (custo `30..200`) | `5 anos`; IA `0` | Dispara `darkages_seek_secondary_spouse.01/.02` |

---

## 3. Interações Customizadas (`zzzzzzzzzz_Dark_Ages_character_interactions.txt`)

Arquivo em `darkages/common/character_interactions/zzzzzzzzzz_Dark_Ages_character_interactions.txt` (`L1-L650`). O prefixo `zzzzzzzzzz_` força carregamento após arquivos vanilla e de terceiros.

| ID | Linhas | Título | Categoria | Cooldown | `is_shown` | `is_valid` / Eventos |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `grant_independence_interaction_darkages` | `L3-L116` | Grant Independence Dark Ages | `interaction_category_vassal` | Nenhum | `recipient` é vassalo direto de `actor` e `recipient != actor` | Sempre válido (`ai_will_do = 0`); dispara `vassal_interaction.0023` / `0022` |
| `enforce_interaction_darkages` | `L118-L257` | Intimidate | `interaction_category_hostile` | `3y` (ator) / `10y` (alvo) | Regra `darkages_complex_dread_active`, `recipient` é cortesão/vassalo IA de `actor` | Exige `actor dread >= 25`; dispara `darkages_dread_positive_character_interaction.01` (`ai_will_do` base `50`) |
| `negotiate_alliance_darkages` | `L259-L569` | Establish Alliance | `interaction_category_diplomacy` | `2y` (ator) / `5y` (alvo) | Player Conde+ em alcance diplomático de `recipient` IA Conde+ sem aliança prévia | `diplomacy >= 8`, ambos em paz, opinião mútua `>= -15`; dispara `darkages_alliances.02/.03` |
| `darkages_mark_dynasty` | `L577-L650` | Favour Dynasty | `interaction_category_uncategorized` | `3y` / `10y` | Player com regra `darkages_dynasty_simple_enabled` ou `_plus_enabled`, alvo sem `darkages_m_d_1/2` e dinastia sem flag `darkages_special_dynasty_marker` | `is_ai = no`; aplica diretamente marca de dinastia favorecida (mantida por `darkages_dynasties.01/.02`) |

---

## 4. Visão Geral dos Overrides de Decisões e Interações Vanilla

Detalhes de diff contra o vanilla `1.21.0.3` ficam documentados em [08 - Overrides Gameplay](08-vanilla-overrides-gameplay.md):

- **Decisões vanilla modificadas (5 arquivos)**:
  - `common/decisions/80_major_decisions.txt` (22 blocos alterados; custos e requisitos de grandes decisões)
  - `common/decisions/00_dynasty_decisions.txt` (`+23/-84`, com drift `1.21`)
  - `common/decisions/00_lifestyle_decisions.txt` (`7` blocos, reajustes menores)
  - `common/decisions/dlc_decisions/03_fp2_decisions.txt` (`2` blocos)
  - `common/decisions/dlc_decisions/ce_1/ce1_legendary_decisions.txt` (`1` bloco)
- **Interações vanilla modificadas (5 arquivos)**:
  - `common/character_interactions/00_alliance.txt` (`5` blocos; bloqueios/penalidades para limitar alianças fáceis)
  - `common/character_interactions/00_religious_interactions.txt` (`17` blocos; pedidos ao Papa/Clero reequilibrados)
  - `common/character_interactions/00_courtier_and_guest_interactions.txt` (`2` blocos)
  - `common/character_interactions/00_dynast_interactions.txt` (`7` blocos; integra `darkages_disinheriting_rule` e `darkages_disinherited_counter`)
  - `common/character_interactions/00_diarch_interactions.txt` (`10` blocos)
