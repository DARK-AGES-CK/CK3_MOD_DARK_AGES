[← Voltar ao Índice](INDEX.md)

# 12 — Auditoria de Conflitos, Plano de Atualização e Balanceamento (`CK3 1.21.0.3 Florin`)

> **Mod analisado:** **Dark Ages** `3.62 (13/11/2026)` (alvo declarado `1.20.1.2`, `503` arquivos em `darkages/`, mantidos intactos).  
> **Base instalada verificada:** **Crusader Kings III `1.21.0.3 (Florin)`** (`launcher/launcher-settings.json`), incluindo as DLCs recentes **`dlc030_ce3` (*By God Alone*)** e **`dlc031_ep5` (*Silk and Silver*)**, além das mudanças gratuitas do patch `1.21`.  
> **Objetivo deste documento:** Mapear todos os conflitos estruturais, mecânicas apagadas, quebras de API e regressões silenciosas entre `darkages/` e o vanilla `1.21.0.3`, fornecer um plano sequencial de atualização arquivo a arquivo e propor ajustes de jogabilidade para preservar a filosofia do mod nessa versão.

---

## 1. Diagnóstico de Versão, DLCs Recentes e Resumo Executivo

O salto de `1.20.1.2` para **`1.21.0.3 (Florin)`** representa uma das maiores reformas de economia, províncias, governos e scripts da história do CK3. Usar o Dark Ages `3.62` sem atualização causa **colisões diretas de edifícios**, **remoção silenciosa de sistemas inteiros do *Silk and Silver* (`EP5`) e *By God Alone* (`CE3`)** por arquivos sobrescritos inteiros, e **quebra de dezenas de eventos/modificadores customizados** que chamam tokens removidos da engine.

### 1.1 O Que Mudou no Jogo Base + Últimas DLCs (`game/` Verificado)

| Pilar da Atualização `1.21` / DLCs | Subsistemas & Arquivos Novos no Vanilla | Impacto Direto no Dark Ages (`1.20`) |
| :--- | :--- | :--- |
| **`dlc031_ep5` — *Silk and Silver* (`EP5`)** | Governo mercante jogável sem-terra (`merchant_government`), repúblicas jogáveis (`republic_government` com `treasury`, `noble_families`, `uses_assembly`, `trade_post`), domicílio `merchant_company` (`00_merchant_company_buildings.txt`), leis em `04_republic_laws.txt` (`70` blocos) e `company_size_*`/`company_purpose_*`, comércio (`common/trade/`, `00_trade_tasks.txt`, `NTrade`, `NRoad`), `merchant_house_unity`, regimento `condottieri`, esquema/atividade de **Carnaval** (`disburse_carnival_rewards`, `carnival_activity_base_cost`), situação **Guelfos e Gibelinos** (`gdp_guelph_ghibelline_situation.txt`) e integração à **Rota da Seda** (`tgp_silk_road.txt`) | Overrides do Dark Ages em `00_government_types.txt`, `00_realm_laws.txt`, `00_house_unities.txt`, `00_steward_tasks.txt`, `00_perk_modifiers.txt`, `00_costs.txt`, `00_scheme_values.txt`, `00_traits.txt` e `00_cultural_maa_types.txt` **apagam** esses blocos inteiros |
| **`dlc030_ce3` — *By God Alone* (`CE3`)** | `ecclesiastical_government`, `ecclesiastical_domicile`, `04_pam_ecclesiastical_laws.txt`, `common/spiritual_fulfillment/`, situação `the_christian_church` (`pam_christian_situation.txt`), sistema de **Fantoches** (`common/puppets/`, relações `external_clerical_puppet/puppeteer`, `external_ruler_puppet/puppeteer`, `puppet_liege`, `puppet_diarch`) | `00_scripted_relations.txt` do mod **apaga** todas as `6` relações de fantoches e `creditor`/`debtor`; scripts `darkages_*` não filtram `ecclesiastical_government` |
| **Distritos & Tamanho de Província (Patch `1.21`)** | Antigos edifícios econômicos/tribais/admin deram lugar a **Distritos** (`common/districts/`: `19` regulares, `29` de recursos, holding, duchy capital, entrepot, trade_post, special/mines) + `province_size_level_0..10` (`DEFAULT_PROVINCE_SIZE_BASELINE = 150`) e `food_requirement_add` | `common/buildings/` do mod mantém `196` edifícios legados obsoletos, **duplica `229` IDs** em caminhos antigos e `00_basic_modifiers.txt` apaga `province_size_level_0..10` e `below_food_requirement_modifier` |
| **Desenvolvimento -> Prosperidade** | `development_level`, `development_growth`, `development_growth_factor`, `change_development_level`, `change_development_progress` possuem **`0` ocorrências** no `common/`+`events/` do vanilla `1.21`; substituídos por `prosperity_level` (`661x`), `prosperity_growth*`, `change_prosperity_*` | Quebra `darkages_check_development.txt`, `darkages_trade.txt`, `darkages_tyranny.txt`, `darkages_bankrupt.txt`, `darkages_county_modifiers.txt` (`40x`) e `darkages_defines.txt` |
| **Opinião de Condado -> Opinião Popular** | `county_opinion` e `county_opinion_add` têm **`0` ocorrências** no vanilla `1.21`; substituídos por `popular_opinion` (`339x`), `popular_opinion_add` (`1112x`) e escala `popular_opinion_level_0..8` | Quebra `darkages_county_modifiers.txt` (`69x`), `darkages_control_brings_death.txt` (`16x`), `darkages_decisions.txt` (`darkages_tax_break`) e `darkages_replace_locs_l_english.yml` |
| **Controle -> Baseline + `control_value` MaA** | `monthly_county_control_growth_add/factor` e `monthly_county_control_decline_add` têm **`0` ocorrências**; substituídos por `COUNTY_CONTROL_DEFAULT_BASELINE = 35`, `DEFAULT_COUNTY_CONTROL = 25`, `control_baseline_add`, `monthly_control_change_when_below_baseline_*`, `county_control_level_0..20` e `control_value` em MaA | Quebra `29` modificadores de controle em `darkages_county_modifiers.txt`, apaga `county_control_level_0..20` em `00_basic_modifiers.txt`, remove `control_value` dos MaA e descalibra `darkages_control_brings_death.txt` |
| **Impostos Setorizados** | `tax_mult` genérico tem **`0` ocorrências** no vanilla `1.21`; substituído por `all_tax_mult` (`80x`), `domain_tax_mult` (`27x`), `agricultural_tax_mult`, `urban_tax_mult`, `civic_tax_mult`, `commerce_tax_mult`, `artisan_tax_mult`, `religious_tax_mult` e `woodland_tax_mult` | Torna inoperantes `27` condados em `darkages_county_modifiers.txt` e `5` planos fiscais (`darkages_tax_plan1..5`) em `darkages_character_modifiers.txt` |

### 1.2 Resumo Quantitativo da Auditoria

- **Edifícios (`common/buildings/`):** `9` arquivos afetados — **`229` colisões de ID** em caminhos diferentes do `1.21` + **`196` edifícios legados `1.20`** ausentes do vanilla (`160` economy + `28` tribal + `8` admin; além de `4` em `00_special_buildings.txt` e `3` em `00_duchy_capital_buildings.txt`).
- **Overrides apagando conteúdo `1.21`:** **`38` arquivos** sobrescrevem e apagam blocos novos (ou reintroduzem blocos removidos do `1.20`).
- **Overrides com tokens mortos de `1.20`:** **`42` de `144` arquivos** contêm ocorrências de `development_*`, `county_opinion*`, `monthly_county_control_*` ou `tax_mult`.
- **Defines (`common/defines/`):** **`3` chaves removidas** em `darkages_defines.txt` (`L109-L111`); **`0` chaves quebradas** em `zzzz_darkages_ai.txt`.
- **Scripts customizados `darkages_*`:** **`12` arquivos** com chamadas quebradas a triggers/efeitos/modificadores/defines/conceitos inexistentes + **omissões de novos governos** (`merchant_government`, `republic_government`, `ecclesiastical_government`) em `9` arquivos de eventos/`on_action`/decisões.
- **Localização (`replace/`):** `culture_titles_l_english.yml` omitindo **`267` chaves `1.21`** e `dlc_tgp_cultural_titles_l_english.yml` omitindo **`65` chaves** (não apagam texto vanilla por estarem em `replace/`, mas deixam novos títulos sem cores `#tier0..#tier5`).

---

## 2. Conflitos Críticos P0 (Quebras Estruturais, Colisões e Mecânicas Apagadas)

### 2.1 Colisões e Obsolescência em `common/buildings/` (`9` arquivos) e Domicílios (`2` arquivos)

Como o CK3 carrega todos os arquivos `.txt` da pasta e só faz override quando o **caminho relativo é idêntico**, arquivos que o `1.21` moveu para subpastas passaram a **duplicar definições** na memória da engine, enquanto arquivos legados reintroduzem `196` edifícios de um sistema substituído por Distritos.

| Arquivo em `darkages/` | Situação no `1.21.0.3` | Conflitos / Colisões Verificadas | Mudança Intencional do Mod a Preservar | Ação de Atualização |
| :--- | :--- | :--- | :--- | :--- |
| `common/buildings/00_special_buildings.txt` | Movido para `special_buildings/00_special_buildings.txt` | **`195` colisões** de ID; apaga **`6` novos** (`tabriz_bazaar_01/02`, `gurganj_bazaar_01/02`, `tower_of_pisa`, `tower_of_pisa_leaning`); traz `4` mortos (`dvin_shuka_01/02`, `khiva_bazaar_01/02`); **`491` tokens mortos** (`tax_mult`, `development_*`, `county_opinion_add`) | Ajuste de pesos `ai_value = 10 -> 100` | Mover para `special_buildings/` e **rebasear no `1.21`** |
| `common/buildings/ccp3_special_buildings.txt` | Movido para `special_buildings/ccp3_special_buildings.txt` | **`26` colisões** de ID; **`50` tokens mortos**; faltam `trade_good_need` e `ai_special_district_modifier` | Ajustes de balanço/custos `#Darkages` | Mover para `special_buildings/` e **rebasear no `1.21`** |
| `common/buildings/00_legendary_buildings.txt` | Movido para `special_buildings/00_legendary_buildings.txt` | **`5` colisões** (`legendary_shrine`, `_palace`, `_statue`, `_watchtower`, `_hunting_lodge`); **`8` tokens mortos** | `legendary_statue` `stationed_maa_damage_add 20->5`; `legendary_watchtower` `#Commented Darkages`; IA `10->100` | Mover para `special_buildings/` e **rebasear no `1.21`** |
| `common/buildings/00_tribal_buildings.txt` | `tribe_01..02` movidos para `holding_buildings/00_tribal_buildings.txt`; demais viraram distritos | **`2` colisões** (`tribe_01`, `tribe_02`) + **`28` obsoletos** (`longhouses_*`, `war_camps_*`, `palisades_*`, `market_villages_*`, etc.) | `#Darkages` em `tribe_02` (`building_slot_add = 2`) | **Remover arquivo**; avaliar `tribe_02` dentro de `holding_buildings/00_tribal_buildings.txt` |
| `common/buildings/00_standard_economy_buildings.txt` | Substituído por `regular_district_buildings/` e `resource_district_buildings/` | **`160 / 160` obsoletos** (`10.550` linhas de `common_tradeport`, `farm_estates`, `caravanserai`, `watermills`, etc.) sem equivalente no `1.21` | Escassez e redução de bônus econômicos em construções | **Remover arquivo** e portar lógica de ritmo/custo para Distritos (Seção 6.5) |
| `common/buildings/00_admin_buildings.txt` | Removido do vanilla `1.21` | **`8 / 8` obsoletos** (`capital_bureau_01..08`, `480` linhas) | Ajustes antigos da cadeia administrativa | **Remover arquivo** |
| `common/buildings/00_duchy_capital_buildings.txt` | Mesmo caminho, muito expandido | Apaga **`37` blocos** (`*_04/05`, `reception_rooms_1..5`, `military_duchy_building_01..04`); reintroduz `tax_assessor_01..03`; **`34` tokens mortos** | Nerfs/ajustes `#Darkages` nos edifícios ducais antigos | **Rebasear no `1.21`** reaplicando apenas `#Darkages` |
| `common/buildings/tgp_great_project_buildings.txt` | Mesmo caminho, reestruturado | **`1` colisão** (`celestial_great_barracks_01` agora em `01_duchy_office_buildings.txt`); **`16` tokens mortos** | Ajustes de custos/efeitos (`monthly_income = 0.1` vs `monthly_religious_tax`) | **Rebasear no `1.21`** removendo `celestial_great_barracks_01` |
| `common/buildings/99_ach_buildings.txt` | Mesmo caminho | **`15` tokens mortos** (`tax_mult`, `development_*`, `county_opinion_add`) | Redução de custos (`expensive -> cheap_building_tier_1..3_cost`) em `oath_*_building` | **Rebasear no `1.21`** |
| `common/domiciles/buildings/00_estate_buildings.txt` & `00_camp_buildings.txt` | Mesmo caminho, delta `-46 KB` / `+6 KB` | `00_estate_buildings.txt` tem **`25` tokens mortos** e `186` blocos modificados por drift; `00_camp_buildings.txt` com `85` blocos em drift | `value = 100` em upgrades IA (estates); corte de provisões e `maa_toughness_mult 0.05->0.02` (camps) | **Rebasear ambos no `1.21`** |

---

### 2.2 Overrides Vanilla que Apagam Mecânicas Centrais do `1.21`, *Silk and Silver* e *By God Alone*

Dos `144` overrides comparáveis ao vanilla, **`38` arquivos** apagam definições adicionadas no `1.21` ou reintroduzem blocos removidos. Os mais graves (`P0` e `P1`) estão consolidados abaixo:

| Prioridade | Arquivo Override (`darkages/`) | Blocos / Mecânicas `1.21` Apagadas ou Quebradas | Mudança Intencional do Dark Ages a Preservar |
| :---: | :--- | :--- | :--- |
| **P0** | `common/modifiers/00_basic_modifiers.txt` | Apaga **`45` blocos de engine**: `province_size_level_0..10`, `popular_opinion_level_0..8`, `county_control_level_0..20`, `below_food_requirement_modifier`, `above_trade_post_limit_modifier`, `dread_modifier`, `intrigue_modifier_with_offset` + **`47` tokens mortos** | `+0.05` XP mensal de lifestyle por atributo e `-0.01 army_maintenance_mult` em marcial |
| **P0** | `common/governments/00_government_types.txt` | Apaga **`merchant_government`** e reverte `republic_government` ao estado `1.20` (sem `treasury`, `uses_assembly`, `merchant_company`, `trade_post`, `house_aspirations`) | `administrative_government` (`vassal_limit 100->50`, `monthly_treasury_from_liege_mult = -0.40`), `celestial_government` (`mercenary_hire_cost_mult = 1`) |
| **P0** | `common/laws/00_realm_laws.txt` | Apaga **`8` leis** de Companhia Mercante (`company_size_small/medium/large/huge`, `company_purpose_family/artisan/creditor/caravaneer`) e duplica `uncrowned`/`crowned_king`/`crowned_emperor` (movidos no `1.21` para `99_coronation_laws.txt`) | Reequilíbrio das leis de autoridade |
| **P0** | `common/house_unities/00_house_unities.txt` | Apaga **`merchant_house_unity`** | `advantage = 10/5` nos níveis de `clan_house_unity` |
| **P0** | `common/scripted_costs/00_costs.txt` | Apaga **`create_trade_route`** e **`edit_trade_route`** | Descontos culturais `#Darkages` (`diverge_culture 5000->2500`, `reform_culture_*`) |
| **P0** | `common/council_tasks/00_steward_tasks.txt` | Apaga **`task_republic_trade_logistics`** e **`task_republic_market_oversight`** + `11` tokens mortos (`development_*`) | Rebalanceamento das tarefas padrão do Steward (`task_develop_county` etc.) |
| **P0** | `common/traits/00_traits.txt` | Apaga **`5` traços `1.21`**: `merchant_associate`, `adopted_no_inheritance`, `education_republican_knowledge_5`, `lifestyle_merchant`, `dealbreaker` + **`28` tokens mortos** | `opposites = { beauty_good #DarkAges }` em `spindly`/`scaly` e ajustes pontuais |
| **P0** | `common/modifiers/00_perk_modifiers.txt` | Apaga **`17` modificadores** de perks e leis de companhia (`merchant_embassies_*`, `public_credit_*`, `company_ledger_*`, `merchant_company_law_*`, `merchant_learn_on_the_job_*`) | Ajustes em modificadores de perks existentes (`county_opinion_add` -> `popular_opinion_add`) |
| **P0** | `common/scripted_relations/00_scripted_relations.txt` | Apaga **`8` relações centrais** de `EP5`/`CE3`: fantoches (`external_clerical_puppet/puppeteer`, `external_ruler_puppet/puppeteer`, `puppet_liege`, `puppet_diarch`) e dívida (`creditor`, `debtor`) | Polaridade extrema `#Darkages` (`friend 100`, `best_friend 200`, `rival -100`, `nemesis -200`) |
| **P0** | `common/script_values/00_scheme_values.txt` | Apaga **`25` valores** de Guelfos & Gibelinos (`odds_gg_*`, `base_odds_prediction_target_is_char_gg_value`) e esquemas mercantes (`odds_hostile_takeover_*`, `odds_steal_market_insights_*`, `odds_steal_trade_post_*`, `odds_craft_artifact_*`) | `agent_3to1_3/1_skill_mult_value` (`0.6/0.2`), contramedidas `-50->-25`, `realm_charts 35->15` |
| **P0** | `common/script_values/00_building_values.txt` | Apaga **`12` valores** de distritos/IA (`province_regular_district_slot_limit`, `fill_district_slot_chance`, `ai_building_domicile_*`, `ai_maa_regiment_count_value`, `ai_military_station_slots_value`) | Curva antiga de IA/construção (`1.20`, precisa ser repensada para distritos) |
| **P0** | `common/script_values/00_court_position_values.txt` | Apaga **`10` valores** (`partner_total_salary_value`, `fixer_*`, `translator_*`, `market_agent_*`, `bailiff_*`, `roman_censor_*`, `merchant_*`) | Injeção de `darkages_court_positions_cost_rule` nas faixas salariais |
| **P0** | `common/culture/innovations/00_late_medieval_innovations.txt` | Apaga **`7` inovações** (`innovation_prosperity_04`, `innovation_tempered_steel`, `innovation_putting_out_system`, `innovation_deep_mining`, `innovation_pilot_books`, `innovation_agronomy`, `innovation_bricks`); traz `innovation_development_04` morto | Ajustes antigos de `1.20` |
| **P0** | `common/men_at_arms_types/00_cultural_maa_types.txt` + outros `9` arquivos MaA | Apaga **`condottieri`** (unidade-chave das repúblicas italianas) e remove o campo **`control_value`** (ex.: `control_value = 2` em `light_footmen`) de todos os regimentos | Corte sistemático de `stack` pela metade (`100->50`, `50->25`, `25->13`) |
| **P1** | `common/scripted_effects/` (`00_activity_effects.txt`, `00_wanderer_lifestyle_effects.txt`, `03_dlc_fp2_scripted_effects.txt`) | Apagam **`disburse_carnival_rewards`**, `merchant_souvenirs_aplenty_travel_effect`, `merchant_souvenirs_aplenty_clear_effect`, `local_guild_build_guild_workshop_effect`, `fp2_border_raid_effect` | Redução de prestígio em torneios/tours (`#Darkages`), `surveyor` (`25/10`), finais Ibéria (`2500`) |
| **P1** | `common/character_interactions/00_character_interactions.txt` (+ outros `5` em `character_interactions/`) | Apaga **`force_assembly_vote_interaction`**; usa `add_clan_unity_interaction_effect` (`00_alliance.txt` e `00_character_interactions.txt` também trazem `set_relation_rival` antigo e drift) | `call_ally` base `0`, `offer_vassalization`, `disinherit_counter`, `hof_ask_for_gold` `5y`, `appoint_co_emperor` `-50` |
| **P1** | Demais `common/script_values/` com apagamentos (`00_basic_values`, `00_activity_values`, `01_dynamic_values`, `02_religion_values`, `00_lifestyle_values`, `00_dynasty_values`, `00_unity_values`, `00_interaction_values`, `99_marshal_values`, `04_ep2_hunt_values`, `99_court_chaplain_values`) | Apagam `*_double/half_value` (`12`), `carnival_activity_base_cost`/`standard_carnival_cooldown_time`/`petition_popular_opinion_value` (`10`), `steward_increase_prosperity_value`/`pope_modifiers_multiplier` (`4`), `lifestyle_merchant_xp_gain_*` (`3`), `faction_popular_opinion_*` (`3`), `gdp_merchant_legacy_3/4_*` (`2`), `number_of_merchant_or_employed_house_unity_members_value` (`4`), `marshal_increase_control_max_progress`/`manor_houses_marshal_increase_control_bonus` (`2`), `hunt_royal_stables_success_value` (`1`); reintroduzem `hunt_logging_camps_success_value` e `convert_faith_development_penalty` | Escassez de ouro `15..500`, criação de títulos `250..1500`, recompensas de batalha, custos de caça/peregrinação, `marshal` `/15` |
| **P1** | `common/modifiers/` restantes (`07_ep3_modifiers`, `06_ce1_modifiers`, `00_artifact_modifiers`, `00_wanderer_lifestyle_modifiers`) | `07_ep3` apaga `23` blocos + `255` tokens mortos; `06_ce1` tem `113` tokens mortos; `00_artifact` apaga `15` blocos (Marco Polo / `trade_competitiveness`) + `59` removidos `1.20`; `00_wanderer` apaga `3` blocos + `72` tokens mortos | Conversões antigas para modelo `1.20` (`#Darkages`) |
| **P1** | `common/epidemics/00_epidemics.txt`, `common/legitimacy/00_legitimacy.txt`, `common/decisions/80_major_decisions.txt`, `common/legends/legend_types/00_legends.txt`, `common/great_projects/types/00_great_project_types.txt` | `00_epidemics` (`55` tokens mortos, perde `all_tax_mult` e `province_size_baseline_add`); `00_legitimacy` (`34` `county_opinion_add`); `80_major_decisions` (`27` `development_level`); `00_legends` (`15` tokens mortos); `00_great_project_types` (`has_great_building` vs `has_great_district`) | Redução de `short_reign_duration_mult`, duração de lendas, `dynasty_of_many_crowns >= 5`, custos de conversão feudal |
| **P2** | `common/on_action/` (`travel_on_actions.txt`, `marriage_concubinage.txt`, `stress_on_actions.txt`) & `23` atividades (`activity_types/`) | `travel_on_actions` perde `-170L` da rota/mercado `1.21`; `marriage_concubinage` apaga `on_betrothal`; `stress_on_actions` reintroduz `stress_pulse`; `feast`/`tournament`/`wedding`/`tour`/`hunt`/`inspection` referenciam edifícios `1.20` (`war_camps_01`, `farm_estates_01`, `longhouses_01`) e ignoram `merchant_government` | Redução de XP de viagem (`10->5`), `darkages_infertility.02` / `lowborn_spouses`, `darkages_stress_lunacy.01`, `chance_of_no_event = 75` e custos das atividades |
| **P2** | `common/game_rules/00_game_rules.txt` | Diff reporta `advantage_damage_effect` ausente deste arquivo, pois foi **movida propositalmente** para `darkages_game_rules.txt:L649` | Padrão `custom_duchies = on_custom_duchies` e regra de dano por vantagem |

> [!NOTE]
> **`darkages_game_rules.txt` vs `00_game_rules.txt`:** Se você remover `advantage_damage_effect` de `00_game_rules.txt` sem reimportar `00_game_rules.txt` limpo do `1.21`, futuras regras adicionadas em updates oficiais ficam invisíveis; no rebase de `00_game_rules.txt`, basta manter o bloco `advantage_damage_effect` omitido lá enquanto existir em `darkages_game_rules.txt` (e ficar atento ao novo arquivo vanilla `01_empire_faith_gate_rules.txt`, não sobrescrito pelo mod).

---

## 3. Conflitos em Arquivos Customizados `darkages_*`

Mesmo nos arquivos exclusivos do mod (sem override direto no vanilla), a remoção dos identificadores `1.20` na engine `1.21` quebra triggers, efeitos, modificadores, defines e conceitos de localização.

### 3.1 Tabela Completa de Quebras em Arquivos Próprios do Mod

| Arquivo Customizado | Localização / Contagem Exata | Identificador Quebrado no `1.21` | Substituto Exato no Vanilla `1.21` |
| :--- | :--- | :--- | :--- |
| `common/defines/darkages_defines.txt` | `L109`, `L110`, `L111` | `NDomain.TAX_AT_ZERO_COUNTY_CONTROL`, `NDomain.LEVIES_AT_MAX_COUNTY_DEVELOPMENT`, `NDomain.TAX_AT_MAX_COUNTY_DEVELOPMENT` (ausentes em `00_defines.txt`) | `NDomain.TAX_AT_MAX_COUNTY_PROSPERITY` (já `0.25` no `1.21`); taxas de controle nulo agora ficam em `county_control_level_0` (`00_basic_modifiers.txt`) |
| `common/modifiers/darkages_county_modifiers.txt` | `165` atribuições (`6` chaves) + `1` ref `development_growth` | `county_opinion_add` (`69x`), `development_growth_factor` (`40x`), `tax_mult` (`27x`), `monthly_county_control_growth_add` (`21x`), `monthly_county_control_decline_add` (`7x`), `monthly_county_control_growth_factor` (`1x`), `development_growth` (`1x`) | `popular_opinion_add`, `prosperity_growth_factor`, `prosperity_growth`, `all_tax_mult`, e `control_baseline_add` / `monthly_control_change_when_below_baseline_add` / `_mult` / `monthly_control_change_when_above_baseline_add` |
| `common/modifiers/darkages_character_modifiers.txt` | `L175`, `L181`, `L187`, `L193`, `L199` (`darkages_tax_plan1..5`) | `tax_mult` (`5x`, inválido no `1.21`) | `domain_tax_mult` (escopo de personagem, usado pelo vanilla `1.21` para taxação de domínio) |
| `events/darkages_check_development.txt` | `72x` + `1x` + bug `L30,L90` | `development_level` (`72x`), `change_development_level` (`1x`) | `prosperity_level` e `change_prosperity_level` (além de ajustar `L30` `< 19` para `<= 19` e recalibrar vs `province_size_level_*`) |
| `events/darkages_trade.txt` | `5x` no arquivo | `change_development_level` | `change_prosperity_level` |
| `events/darkages_tyranny.txt` | `1x` no arquivo | `change_development_progress` | `change_prosperity_progress` |
| `events/darkages_bankrupt.txt` | `2x` dev + `L744, L750, L777, L783` | `change_development_level` (`2x`), `decrease_tribal_authority_effect` (`L744, L777`), `decrease_crown_authority_effect` (`L750, L783`) — ambos efeitos **removidos** do vanilla `1.21` | `change_prosperity_level` e **`change_authority_effect`** (definido em `common/scripted_effects/00_realm_effects.txt`) |
| `common/decisions/darkages_decisions.txt` | `L1472, L1485` (`darkages_finance_pirates_decision`); `L1724, L1750` (`darkages_tax_break`) | `has_building_or_higher = common_tradeport_01` (`2x`); `county_opinion < -15` (`2x`) | `has_port_district = yes` (ou `province_has_district = port_district`, `common/scripted_triggers/district_triggers.txt:L83`) e `popular_opinion < -15` |
| `events/darkages_piracy.txt` | `L34, L1335, L1363, L1735, L1764, L2459, L2492, L4335, L4360` | `has_building_or_higher = common_tradeport_01` (`9x` — prédio `common_tradeport_01` não existe mais no `1.21`) | `has_port_district = yes` (ou `province_has_district = port_district`) |
| `events/darkages_control_brings_death.txt` | `16x` `county_opinion`; thresholds `county_control` (`L72-L159`) | `county_opinion` (`16x`, inexistente) + limiares `< 90` / `< 75` / `<= 50` defasados contra o novo baseline `35` | `popular_opinion` + recalibrar faixas de `county_control` para o modelo `1.21` (Seção 6.1) |
| `common/scripted_character_templates/darkages_char_gen.txt` | `L175` | `has_trait = poet` (`poet` não é o ID raiz no `1.21`; válido é `lifestyle_poet`) | `has_trait = lifestyle_poet` |
| `localization/english/replace/darkages_replace_locs_l_english.yml` | `4` ocorrências | `[county_opinion|E]` (`2x`) e `[development|E]` (`2x`) — conceitos ausentes no vanilla `1.21` | `[popular_opinion|E]` e `[county_prosperity|E]` |
| `localization/english/replace/culture_titles_l_english.yml` & `dlc_tgp_cultural_titles_l_english.yml` | `-267` e `-65` chaves (`+` 8 idiomas espelho) | Títulos republicanos e novos de `EP5`/`1.21` sem prefixo `#tier0..#tier5` (`count_republic_life_male`, `count_republic_appointed_*`, etc.) e `New Documento de Texto.txt` (`0B`) | Mesclar chaves `1.21` faltantes aplicando `#tier*` nas versões EN e 8 idiomas; deletar arquivo vazio |

> [!TIP]
> **Verificação positiva (`on_actions` & `scripted_effects`):**  
> - Todos os hooks vanilla de `darkages_primary_on_actions.txt` (`on_game_start_after_lobby`, `quarterly_playable_pulse`, `random_yearly_playable_pulse`, `random_yearly_everyone_pulse`, `three_year_playable_pulse`, `five_year_everyone_pulse`, `five_year_playable_pulse`), `darkages_child_birth_on_actions.txt` (`on_birth_child`), `darkages_death.txt` (`on_death`) e `darkages_dread_opinion_maintenance.txt` (`yearly_global_pulse`) **continuam existindo no `1.21`**.  
> - `ptt_nomad_herd_go_down_season` em `darkages_nomad_herd_go_down_season.txt` não é erro de nome no vanilla — é um `on_action` customizado do mod chamado pelas `6` situações nômades sobrescritas.  
> - Em `events/darkages_culture_change_brings_death.txt` (`roll_death_chance_to_self_and_bodyguard_effect`) e `events/darkages_dread_opinion.txt` (`darkages_dread_opinion_guts_effect`), tratam-se de `scripted_effects` próprios do mod fora de `common/scripted_effects/` (não quebrados pelo `1.21`).  
> - Já os `18` alertas de traço genérico sem sufixo em `darkages_add_shrewd_dull.txt` (`intellect_good`, `physique_bad/good`), `darkages_add_traits.txt` (`education_*`) e `darkages_train_combat.txt` (`wounded`) são referências por **grupo de traços** suportadas em script (não removidas pelo `1.21`), devendo apenas ser conferidas no `error.log` se desejado.

### 3.2 Lacunas de Governos `EP5` e `CE3` nos Scripts Customizados

Diversos arquivos `darkages_*` filtram `is_landed = yes`, `landless_adventurer_government` ou listam manualmente governos (`benefits.txt`, `distance_effects.txt`, `vassal_taxes.txt`), ignorando **`merchant_government`** (sem-terra jogável de `EP5`), o novo **`republic_government`** (com `treasury = yes` e patrícios sem-terra no `merchant_company`) e **`ecclesiastical_government`** (`CE3`):

- `common/on_action/darkages_primary_on_actions.txt` (`L303..L1837`): alterna entre `is_landed = yes` e `has_government = landless_adventurer_government`, deixando **`merchant_government`** fora dos pulsos específicos sem-terra (ou dentro apenas de pulsos genéricos sem filtro).
- `events/darkages_startup.txt` e `common/decisions/darkages_decisions.txt`: diferenciam apenas `landless_adventurer_government` (`is_landless_adventurer`), sem tratar `merchant_government` nem `republic_government` com `treasury`.
- `events/darkages_vassal_taxes.txt`: trata `government_is_administrative`, `government_is_celestial` e `is_landed = yes`, sem regra específica para **`republic_government`** (`treasury = yes` e `monthly_treasury_from_vassals = 0.8`).
- `events/darkages_benefits.txt`: checa `administrative_government`, `celestial_government`, `meritocratic_government`, `mandala_government` e `is_landed = yes`; não contempla `merchant_government` nem `ecclesiastical_government`.
- `events/darkages_distance_effects.txt`, `darkages_control_brings_death.txt`, `darkages_dread_brings_death.txt`, `darkages_landless_murders.txt`, `darkages_provinces.txt`, `music/in_game/darkages_music.txt`: precisam considerar `government_has_flag = government_is_merchant`, `government_uses_treasury` / `government_has_treasury`, `government_is_ecclesiastical` e `government_is_landless_or_trader_*` conforme o caso.

---

## 4. Plano de Atualização Passo a Passo (Ordem Recomendada)

Quando for aplicar as atualizações no mod `darkages/`, siga exatamente estas **5 fases sequenciais** (para não testar o jogo com edifícios duplicados ou modificadores de engine faltando):

### Fase 1 — Limpeza Estrutural e Reforma de `common/buildings/` (Desbloqueio de Boot)
1. **Remover** os `3` arquivos obsoletos do modelo `1.20`: `common/buildings/00_standard_economy_buildings.txt`, `common/buildings/00_tribal_buildings.txt` (após decidir se porta o bônus de `tribe_02` para `holding_buildings/00_tribal_buildings.txt`) e `common/buildings/00_admin_buildings.txt`.
2. **Remover** `localization/english/replace/New Documento de Texto.txt` (`0B`).
3. **Relocar e rebasear** `00_special_buildings.txt`, `ccp3_special_buildings.txt` e `00_legendary_buildings.txt` para `common/buildings/special_buildings/`, usando a base limpa do `1.21` e reaplicando apenas `#Darkages` (`legendary_statue`, `legendary_watchtower`, pesos IA `10 -> 100` se desejado).
4. **Rebasear no `1.21`**: `00_duchy_capital_buildings.txt`, `tgp_great_project_buildings.txt` (sem `celestial_great_barracks_01`), `99_ach_buildings.txt`, `common/domiciles/buildings/00_estate_buildings.txt`, `00_camp_buildings.txt` e `common/script_values/00_building_values.txt`.
- **Critério de conclusão:** zero IDs duplicados entre `darkages/common/buildings/` e `game/common/buildings/`.

### Fase 2 — Restauração dos Sistemas Centrais `1.21` / `EP5` / `CE3` (Rebase P0)
Para **todos** os arquivos abaixo, copiar o arquivo limpo do CK3 `1.21.0.3` e reaplicar **somente** os blocos/hunks marcados com `#Darkages` / `#Cardolan` / `# DARK AGES` (adaptando tokens de `1.20` para `1.21` onde necessário):
- **Engine, Governos & Leis:** `common/modifiers/00_basic_modifiers.txt`, `common/governments/00_government_types.txt`, `common/laws/00_realm_laws.txt`, `common/house_unities/00_house_unities.txt`, `common/council_tasks/00_steward_tasks.txt`.
- **Traços, Perks, Relações & Custos:** `common/traits/00_traits.txt`, `common/modifiers/00_perk_modifiers.txt`, `common/scripted_relations/00_scripted_relations.txt`, `common/scripted_costs/00_costs.txt`, `common/culture/innovations/00_late_medieval_innovations.txt`.
- **Script Values Críticos:** `00_basic_values.txt`, `00_scheme_values.txt`, `00_court_position_values.txt`, `00_activity_values.txt`, `01_dynamic_values.txt`, `02_religion_values.txt`, `00_lifestyle_values.txt`, `00_dynasty_values.txt`, `00_unity_values.txt`, `00_interaction_values.txt`, `99_marshal_values.txt`, `04_ep2_hunt_values.txt`, `99_court_chaplain_values.txt`.
- **Sistemas do Mapa:** `00_epidemics.txt`, `00_legitimacy.txt`, `00_great_project_types.txt`.
- **Critério de conclusão:** Companhias Mercantes, Repúblicas, Guelfos & Gibelinos, Fantoches, Rotas Comerciais, Distritos e `province_size_level_*` operando normalmente no vanilla sem blocos apagados.

### Fase 3 — Migração da API nos Scripts Customizados `darkages_*`
Executar as substituições exatas listadas na **Seção 3.1**:
1. `common/defines/darkages_defines.txt`: remover `L109-L111` (ou substituir `TAX_AT_MAX_COUNTY_DEVELOPMENT` por `TAX_AT_MAX_COUNTY_PROSPERITY`, lembrando que o vanilla `1.21` já usa `0.25`) e decidir ajuste de controle nulo em `county_control_level_0..9` de `00_basic_modifiers.txt`.
2. `common/modifiers/darkages_county_modifiers.txt` e `darkages_character_modifiers.txt`: migrar `county_opinion_add -> popular_opinion_add`, `development_growth* -> prosperity_growth*`, `tax_mult -> all_tax_mult` (condado) / `domain_tax_mult` (personagem), e redesenhar controle para `control_baseline_add` / `monthly_control_change_when_below_baseline_*`.
3. `events/`: atualizar `development_level`/`change_development_*` -> `prosperity_level`/`change_prosperity_*` em `darkages_check_development.txt`, `darkages_trade.txt`, `darkages_tyranny.txt`, `darkages_bankrupt.txt`; trocar `decrease_tribal_authority_effect` / `decrease_crown_authority_effect` por `change_authority_effect` em `darkages_bankrupt.txt`; trocar `common_tradeport_01` por `has_port_district = yes` em `darkages_piracy.txt` e `darkages_decisions.txt`; trocar `county_opinion` por `popular_opinion` em `darkages_control_brings_death.txt` e `darkages_decisions.txt`; trocar `poet` por `lifestyle_poet` em `darkages_char_gen.txt`.
4. `localization/english/replace/darkages_replace_locs_l_english.yml`: atualizar `[county_opinion|E]` -> `[popular_opinion|E]` e `[development|E]` -> `[county_prosperity|E]`.
5. Atualizar filtros de governo (`merchant_government`, `republic_government`, `ecclesiastical_government`) nos `9` arquivos identificados na Seção 3.2.

### Fase 4 — Rebase dos Demais Overrides Vanilla (P1/P2)
1. **Men-at-Arms (`10` arquivos em `common/men_at_arms_types/`):** Rebasear todos no `1.21`, mantendo o corte de `stack` pela metade e **preservando `control_value`** e o regimento `condottieri`.
2. **Gameplay & Conteúdo:** Rebasear as `23` atividades (`activity_types/`, adaptando edifícios `1.20` para distritos e incorporando `carnival`), `6` `character_interactions/`, `00_court_chaplain_tasks.txt`, `00_cupbearer_tasks.txt`, `5` decisões vanilla (`80_major_decisions.txt` etc.), `5` tradições culturais, `3` `dynasty_perks/`, `00_lifestyles.txt`, `7` arquivos de `lifestyle_perks/`, `4` `modifiers/` restantes (`07_ep3`, `06_ce1`, `00_artifact`, `00_wanderer`), `6` `scripted_effects/`, `2` `scripted_modifiers/`, `7` `on_action/` (`travel_on_actions.txt`, `marriage_concubinage.txt`, `stress_on_actions.txt`, `ep2_*`, `ce1_*`), `7` `situations/` (`6` nômades preservando `ptt_nomad_herd_go_down_season` + `tgp_dynastic_cycle.txt`), `4` raides/esquemas, `8` `events/` vanilla, `00_legends.txt`, `00_tax_slot_types.txt`, `00_game_rules.txt` e `script_values/` restantes.

### Fase 5 — Correção de Bugs Pré-Existentes, Localização & Validação Final
1. Aplicar todas as correções da **Seção 5**.
2. Atualizar `culture_titles_l_english.yml` (`+267` chaves) e `dlc_tgp_cultural_titles_l_english.yml` (`+65` chaves) + suas cópias nos `8` idiomas em `localization/`.
3. Atualizar `supported_version="1.21.*"` em `darkages.mod` e `darkages/descriptor.mod`.
4. **Checklist de validação em `-debug_mode` (`error.log`):**
   - Carregar campanhas `867`, `1066` e `1178` e confirmar ausência de erros de `building`, `modifier`, `trigger`, `effect`, `define` ou `on_action` no `error.log`.
   - Testar no mapa **6 perfis**: (a) Feudal padrão, (b) **República** (ex.: Veneza/Gênova — testar tela de Assembleia, Rota Comercial, tarefa do Steward, `darkages_vassal_bureaucracy`), (c) **Companhia Mercante** (`merchant_government` — verificar pulsos `darkages_*`, decisões e movimentação do domicílio), (d) **Eclesiástico** (`ecclesiastical_government` — verificar `darkages_piety` e ausência de erros), (e) **Aventureiro sem-terra**, e (f) **Nômade da Estepe**.
   - Acionar e validar em console/debug: decisão `darkages_finance_pirates_decision` em província com `port_district`, `darkages_tax_break`, falência `darkages_bankrupt.05`, evento `darkages_legitimacy.01` e verificação de `darkages_development_*` em condado com `prosperity_level >= 19`.

---

## 5. Bugs Pré-Existentes do Dark Ages para Corrigir na Mesma Passagem

Além dos conflitos trazidos pelo `1.21`, recomenda-se corrigir na mesma atualização os defeitos já mapeados em [11 — Compatibilidade e Bugs](11-compatibility-bugs-and-121-migration.md) (mais os detectados nesta auditoria):

| Severidade | Arquivo e Linha Exata | Problema Confirmado | Correção |
| :---: | :--- | :--- | :--- |
| **Alta** | `events/darkages_legitimacy.txt:L9` | `darkages_legitimacy.01 = = {` (duplo `=`) | Trocar `= =` por `=` |
| **Alta** | `events/darkages_piety.txt:L476` vs `L1486` | `.02` chama `darkages_piety.6`; arquivo define `.06` | Corrigir chamada para `darkages_piety.06` |
| **Alta** | `events/darkages_piracy.txt:L966,L978` vs `L1028,L1072` | `.06` chama `.7` e `.8`; arquivo define `.07` e `.08` | Corrigir chamadas para `.07` e `.08` |
| **Alta** | `events/darkages_guardian_changes_culture_religion.txt:L192,L196` vs `L203` | `.03` chama `.04`; bloco em `L203` chama-se `*.4` | Renomear definição `*.4` para `*.04` |
| **Alta** | `events/darkages_more_illnesses.txt:L354` vs `L480` | `.03` chama `.05`; bloco em `L480` chama-se `*.5` | Renomear `*.5` para `*.05` (e alinhar títulos) |
| **Média** | `gui/titleformatting.gui:L13` | `format == "color:{0.4,0.61,0.3}"` em `tier1` | Trocar `==` por `=` |
| **Média** | `common/on_action/darkages_primary_on_actions.txt:L1722-L1734` | `darkages_herd_complications` nunca é chamado e checa opção inexistente `darkages_herd_control_activated` | Corrigir para `darkages_herd_control_enabled` ou remover duplicata morta |
| **Média** | `events/darkages_check_development.txt:L30,L90` | `_10` usa `< 19` enquanto `_20` usa `> 19` (gap no nível `19`) | Alterar `L30, L90` para `<= 19` (já sobre `prosperity_level`) |
| **Média** | `common/scripted_character_templates/darkages_char_gen.txt:L175` | `has_trait = poet` | Alterar para `has_trait = lifestyle_poet` |
| **Baixa** | `darkages_defines.txt:L29/L33, L30/L34, L159/L177`; `darkages_county_modifiers.txt:L421/L429`; `darkages_opinions.txt:L277/L323` | Chaves/blocos duplicados onde o segundo sobrescreve o primeiro silenciosamente | Consolidar mantendo apenas o valor pretendido |
| **Baixa** | `darkages_battlefield_mastery.txt (.01/.02)`, `darkages_sexuality.txt (.02)`, `darkages_landless_medley.txt (.54)`, `New Documento de Texto.txt` | Código morto sem disparadores e arquivo `0B` residual | Reconectar ou remover código morto; excluir arquivo `0B` |

---

## 6. Ajustes de Jogabilidade e Balanceamento para o CK3 `1.21` + *Silk and Silver* (`EP5`) + *By God Alone* (`CE3`)

Portar sintaxe não basta: o **`1.21` muda premissas matemáticas fundamentais** sobre economia, estabilidade provincial e guerra. Abaixo estão os **8 ajustes de jogabilidade** necessários para que o mod mantenha sua identidade (escassez de ouro, política letal, IA cautelosa e impérios difíceis de administrar) sem quebrar ou sufocar o jogador.

### 6.1 Recalibração Completa do Controle de Condado (`COUNTY_CONTROL_DEFAULT_BASELINE = 35`)
No vanilla `1.21`, condados não tendem mais naturalmente a `100` de controle o tempo todo: existe um **baseline** (`COUNTY_CONTROL_DEFAULT_BASELINE = 35`, `DEFAULT_COUNTY_CONTROL = 25`), modificado por construções, `province_size_level_*`, `popular_opinion_level_*`, `control_baseline_add` e `stationed_maa_control_value_add`.
- **Problema no Dark Ages atual:**
  - `events/darkages_control_brings_death.txt` pune duramente abaixo de `county_control < 90` (`L72`), `< 75` (`L91-L143`) e `<= 50` (`L159`). Sob baseline `35`, quase todo o mapa ficará abaixo de `75`, disparando eventos punitivos em cascata mesmo em condados "normais" no `1.21`.
  - `darkages_increase_county_patrols_decision` (`darkages_decisions.txt:L1348`) checa `county_control < 75` — ficaria quase permanentemente visível.
  - Efeitos pontuais de `change_county_control` serão reabsorvidos de volta ao baseline se não houver ajuste persistente de `control_baseline_add`.
- **Ajuste recomendado:**
  - Baixar os limiares de `darkages_control_brings_death.txt` para faixas coerentes com o baseline `35` (ex.: alerta brando `< 35`, risco sério `< 20`, crise crítica `<= 10`), ou combinar `county_control < 30` com `popular_opinion < -15`.
  - Ajustar `darkages_increase_county_patrols_decision` para exigir `county_control < 40` (ou abaixo do baseline efetivo) e conceder temporariamente `+10` a `+15` de `control_baseline_add` além de `monthly_control_change_when_below_baseline_add`.
  - Em `darkages_county_modifiers.txt`, usar **`control_baseline_add`** nos modificadores que representam presença administrativa/patrulha/anarquia, reservando `monthly_control_change_when_below_baseline_add/mult` para velocidade de recuperação.
  - Revisar `99_marshal_values.txt` (onde o Dark Ages dobra a velocidade dividindo por `15`) frente a `marshal_increase_control_max_progress` para impedir que o Marechal anule facilmente a escassez de controle do `1.21`.
  - Como `NDomain.TAX_AT_ZERO_COUNTY_CONTROL = 0.33` desapareceu, avaliar redução proporcional da penalidade extrema de `county_control_level_0` (`all_tax_mult = -0.9` no vanilla `1.21`) apenas se o mod ainda quiser piso mínimo maior de arrecadação caótica (`~-0.67`).

### 6.2 Urbanização (`darkages_check_development.txt`) vs `province_size_level_0..10` Nativo (Evitar Dupla Punição)
No `1.21`, o próprio vanilla introduziu uma mecânica anti-snowball urbano parecida com a antiga ideia de `darkages_check_development`:
- `province_size_level_5` já aplica `epidemic_resistance = -8`, `popular_opinion_add = -12`, `control_baseline_add = -25` e aumento de `food_requirement_add`.
- `province_size_level_10` já aplica `epidemic_resistance = -20`, **`popular_opinion_add = -25`**, **`control_baseline_add = -85`** e demanda alimentar máxima.
- **Risco de balanceamento:** Se os antigos tiers `darkages_development_10..90` forem apenas renomeados para `prosperity_level` mantendo grandes penalidades extras de controle e opinião, qualquer capital próspera e densa sofrerá **dupla punição** (baseline travado em `0`, revoltas constantes e perda contínua de comida).
- **Ajuste recomendado:**
  - Converter `darkages_check_development.txt` para observar `prosperity_level` (corrigindo o gap no nível `19`), **mas retirar ou suavizar drasticamente** penalidades redundantes de controle/opinião nos modificadores `darkages_development_10..90`.
  - Focar `darkages_development_10..90` onde o `1.21` **não** compensa o Dark Ages: atrito/custo de manutenção administrativa em metrópoles, leve `all_tax_mult` decrescente ou exigência extra de `popular_opinion_add` moderado somente acima de `prosperity_level >= 50`.

### 6.3 Economia do *Silk and Silver* (Comércio, Repúblicas e Companhias) vs Escassez de Ouro
O coração do Dark Ages é a **escassez severa de ouro** (`00_basic_values.txt` reduz `tiny..monumental` para `15/25/50/125/300/500`). O *Silk and Silver* cria fluxos econômicos totalmente novos por fora dessas constantes estáticas: rotas comerciais (`NTrade`), produção/venda de bens (`trade_good_*`), feitorias (`trade_post`), companhias mercantes (`merchant_company`) e `treasury` republicano (`monthly_treasury_from_vassals = 0.8`). Além disso, `zzzz_darkages_ai.txt` alonga a paz da IA (`AI_WAR_BASE_COOLDOWN = 1095`, `DESIRED_WAR_SIDE_POWER = 2.5`), o que dá às repúblicas e mercadores **décadas ininterruptas** para otimizar rotas comerciais e enriquecer muito além dos reinos feudais.
- **Alavancas de ajuste recomendadas:**
  - **Escalamento de lucro & preços em `NTrade` (`darkages_defines.txt`):** reduzir `NTrade.SELL_PRICE_SCALAR` (vanilla `1.0`) e/ou aumentar `NTrade.BUY_PRICE_SCALAR` (`0.95`), ou reduzir `NTrade.BASE_TRADE_CAPACITY` (`35`) e `TRADE_GOOD_PROFIT_BASE_PRICE_SHARE` (`0.1`) para alinhar a renda de rotas comerciais ao novo teto de ouro do Dark Ages.
  - **Custos de rota (`00_costs.txt`):** ajustar `create_trade_route` e `edit_trade_route` para custos significativos (não triviais) proporcionais à economia comprimida.
  - **Edifícios de companhia (`00_merchant_company_buildings.txt`):** aplicar corte proporcional de retorno de ouro ou aumento no custo/manutenção de `merchant_company`, de modo equivalente ao nerf feito pelo Dark Ages em `00_camp_buildings.txt` e `00_estate_buildings.txt`.
  - **Impostos setoriais (`commerce_tax_mult`, `urban_tax_mult`, `civic_tax_mult`):** usar a regra de dificuldade e os tiers de `bureaucracy` sobre esses modificadores para impedir acúmulo passivo ilimitado.
  - **`darkages_vassal_taxes.txt` (`bureaucracy`):** criar escala própria (ou suavização calibrada) para `republic_government` com `treasury = yes`, evitando que penalidades lineares de vassalos destruam o orçamento público (`government_uses_salary_budget` / `military_budget`) enquanto enchem o bolso privado da família patrícia.

### 6.4 Cobertura Justa para `merchant_government`, Patrícios e `ecclesiastical_government`
- Jogadores de **`merchant_government`** são personagens sem-terra, mas **não** são aventureiros (`landless_adventurer_government`) — não devem ficar invisíveis aos pulsos de mortalidade, stress, intriga e reputação do Dark Ages, nem receber eventos pensados para possuidores de condados (`is_landed = no`).
- Em `darkages_primary_on_actions.txt`, incluir explicitamente `government_has_flag = government_is_merchant` nos pulsos globais de personagem (`health`, `stress`, `plots`, `murder_chance`), bloqueando apenas blocos territoriais (`piracy`, `check_development`, `vassal_taxes`, `tax_break`).
- Para **`ecclesiastical_government` (`CE3`)**, garantir integração com `darkages_piety.txt`, `darkages_higher_education.txt` e os limites de `hof_ask_for_gold_interaction`, evitando que clérigos jogáveis com domicílio (`ecclesiastical_domicile`) ignorem as barreiras de piedade e ouro do mod.

### 6.5 Controle de Economia de Distritos Sem Reescrever `198` Arquivos de Edifícios
No `1.20`, o Dark Ages manteve `198` edifícios em `00_standard_economy_buildings.txt`, `00_tribal_buildings.txt` e `00_admin_buildings.txt`. Repetir isso nos **dezenas de arquivos novos de Distritos (`regular_district_buildings/`, `resource_district_buildings/`, `holding_district_buildings/`)** criaria pesadelo de manutenção a cada patch do jogo.
- **Ajuste de design recomendado:**
  - **Não** sobrescrever dezenas de arquivos individuais de distritos.
  - Controlar o ritmo econômico dos distritos centralmente por **4 pontos**:
    1. `common/script_values/00_building_values.txt` (`province_regular_district_slot_limit`, `fill_district_slot_chance` e IA construtora);
    2. Modificadores globais de dificuldade em `darkages_game_rules_modifiers.txt` usando **`district_build_gold_cost`**, **`district_build_speed`**, `holding_build_gold_cost` e `holding_build_speed`;
    3. `NProvince` em `darkages_defines.txt` (`DEFAULT_PROVINCE_SIZE_BASELINE`, `PROVINCE_SIZE_BASE_MONTHLY_CHANGE`);
    4. Cortes pontuais apenas em `special_buildings/` e `00_duchy_capital_buildings.txt` onde o Dark Ages já atuava (`legendary_statue` etc.).

### 6.6 Men-at-Arms, `control_value`, `condottieri` e Equilíbrio de Mercenários
- A marca registrada militar do Dark Ages é cortar o `stack` dos MaA pela metade (`100 -> 50`, `50 -> 25`, `25 -> 13`), aumentando muito o peso estratégico de levas, terreno e rolagens (`COMBAT_ROLL_DAYS = 15`, `COMMANDER_MAX_ROLL = 50`).
- **Ajustes necessários no `1.21`:**
  - Restaurar o campo **`control_value`** em todos os `10` arquivos MaA (se um regimento de `100` homens vanilla tem `control_value = 2` com metade dos soldados em `stack = 50`, decidir explicitamente entre manter `control_value` vanilla — dando mais peso de policiamento aos raros MaA — ou reduzi-lo proporcionalmente para `1`, alinhando com o baseline `35` de controle).
  - Aplicar também o corte de `stack` pela metade em **`condottieri`** (`00_cultural_maa_types.txt`).
  - Conferir `NMercenary` (`LEVIES = { 300 600 900 }`, `MAX_HIRE_MONTHS = 120`, `ALLOWED_DEBT_MONTHS = 36`) para não tornar **`republic_government`** (`mercenary_hire_limit = 2`) invencível no início nem inviabilizar **`merchant_government`** (`men_at_arms_cap = -99`, `mercenary_hire_cost_mult = 1`) quando precisar defender rotas ou contratos.

### 6.7 Pirataria, Empréstimos, Falência e Velocidade de Lifestyles
- **Pirataria (`darkages_piracy.txt` / `darkages_finance_pirates_decision`):** além da troca obrigatória `common_tradeport_01 -> has_port_district = yes`, avaliar peso adicional/recompensa em províncias costeiras com `trade_post_location_district` ou `entrepot_location_district` para integrar a pirataria do mod aos fluxos marítimos do *Silk and Silver*.
- **Empréstimos & Falência (`darkages_borrow_gold_decision` e `darkages_bankrupt.txt`):** o vanilla `1.21` introduziu relações nativas **`creditor` / `debtor`** e o modificador **`public_credit_perk_modifier`**. Verificar durante a Fase 5 se é possível empilhar empréstimo vanilla de companhias/banqueiros com o empréstimo do Dark Ages sem punição combinada ou exploit de falência dupla (`darkages_bankrupt.05` também precisa prever falência em governos com `treasury` e companhias sem-terra sem leis de coroa/tribal).
- **Lifestyles (`00_lifestyles.txt` = `xp_per_level = 3000`):** o ritmo triplicado do Dark Ages afeta indiretamente traços e árvores de **Mercador / Republicano / Errante**. Reavaliar se `lifestyle_merchant_xp_gain_*` (`00_lifestyle_values.txt`) e `NTrade.TRADE_CATEGORY_XP_LEVEL_THRESHOLD` (`150`) ficam lentos demais ou equilibrados para a vida média reduzida pelas mecânicas letais do mod.

### 6.8 Novas Atividades (`Carnival`), Epidemias e *By God Alone* (`CE3`)
- **Carnaval & Interações Republicanas:** aplicar ao novo fluxo de Carnaval (`00_activity_values.txt` `carnival_activity_base_cost` / `standard_carnival_cooldown_time` e `00_activity_effects.txt` `disburse_carnival_rewards`) o mesmo filtro anti-spam do Dark Ages (`chance_of_no_event = 75`, redução de prestígio gratuito e aumento proporcional de custo) e ajustar `force_assembly_vote_interaction` se necessário.
- **Epidemias & Despovoamento (`00_epidemics.txt`):** ao reaplicar a letalidade do Dark Ages em `00_epidemics.txt`, preservar integralmente os efeitos `1.21` de **`province_size_baseline_add`**, `prosperity_decline` e `all_tax_mult`, fazendo com que pragas pesadas derrubem temporariamente o tamanho populacional dos condados.
- **Guelfos, Gibelinos & *By God Alone*:** manter `odds_gg_*` (`00_scheme_values.txt`) e relações de fantoches (`00_scripted_relations.txt`) 100% funcionais; acompanhar se as altas penalidades de diplomacia/opinião e `PREDECESSOR_OPINION_SCALE_*` do Dark Ages não travam a troca de lados ou eleições na situação italiana (`gdp_guelph_ghibelline_situation.txt`) e na hierarquia eclesiástica (`pam_christian_situation.txt`).
