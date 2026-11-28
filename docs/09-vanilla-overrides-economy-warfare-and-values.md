[← Voltar ao Índice](INDEX.md)

# 09 — Overrides Vanilla: Economia, Edifícios, Guerra, Valores e Traços

> **Escopo:** Todos os `55` arquivos diffed de edifícios, domicílios, Men-at-Arms (`MaA`), modificadores vanilla, efeitos/custos/relações, `script_values` (`20` arquivos) e `common/traits/00_traits.txt`, além dos **`3` arquivos de edifícios `1.20` sem equivalente no mesmo caminho do `1.21`** (`58` arquivos no total).
> **Nota de versão:** Edifícios no CK3 `1.21.0.3 (Florin)` migraram para distritos e subpasta `common/buildings/special_buildings/` (ver [11 - Bugs e Migração](11-compatibility-bugs-and-121-migration.md)).

---

## 1. Edifícios & Domicílios (`8` diffed + `3` sem mapeamento `1.21`)

| Arquivo (`common/`) | Delta / Escala | Mudanças Dark Ages & Drift `1.21` |
| :--- | :--- | :--- |
| `buildings/00_legendary_buildings.txt` | `+47/-83` (`5` blk) | **Movido no `1.21` -> `special_buildings/`**. `legendary_statue` reduz `stationed_maa_damage_add 20 -> 5 #Darkages`; `legendary_watchtower` comenta bônus `#Commented Darkages`; IA base `10 -> 100` |
| `buildings/00_special_buildings.txt` | `+1850/-6275` (`206` blk) | **Movido no `1.21` -> `special_buildings/`**. Maior delta de drift `-155KB` (`prosperity`/`trade_good_need` ausentes; IA base `10 -> 100`) |
| `buildings/ccp3_special_buildings.txt` | `+205/-802` (`26` blk) | **Movido no `1.21` -> `special_buildings/`**. Usa modificadores `1.20` sem `trade_good_need`/`ai_special_district_modifier` |
| `buildings/00_duchy_capital_buildings.txt` | `+1467/-2944` (`85` blk) | Drift pesado `1.21` (`development` vs `prosperity`, ícones antigos) |
| `buildings/99_ach_buildings.txt` | `+81/-108` (`12` blk) | Reduz custo de construção (`expensive -> cheap_building_tier_1..3_cost`) em `oath_*_building` |
| `buildings/tgp_great_project_buildings.txt` | `+285/-1078` (`13` blk) | Ajustes de custos/efeitos (`monthly_income = 0.1` vs `monthly_religious_tax`); forte drift `1.21` |
| `buildings/00_standard_economy_buildings.txt` | `10.550L`, `160` edifícios *(unmapped `1.21`)* | `20` cadeias econômicas completas (`01..08`: `caravanserai`, `watermills`, `windmills`, `qanats`, `murex_farm`, `paddy_fields`, `spice_plantation`, `waterworks`, `common_tradeport`, `pastures`, `hunting_grounds`, `orchards`, `farm_estates`, `cereal_fields`, `logging_camps`, `peat_quarries`, `hill_farms`, `elephant_pens`, `plantations`, `quarries`) no modelo `1.20` pré-distritos |
| `buildings/00_tribal_buildings.txt` | `1.552L`, `30` edifícios *(unmapped `1.21`)* | `10` cadeias tribais (`tribe`, `longhouses`, `war_camps`, `palisades`, `market_villages`, `idjang_forts`, `wantilan`, `kora_kora_yards`, `water_temples`, `stilted_granaries`); comentários `#Darkages` ajustando `building_slot_add = 2` |
| `buildings/00_admin_buildings.txt` | `480L`, `8` edifícios *(unmapped `1.21`)* | Cadeia `capital_bureau_01..08` do modelo `1.20` |
| `domiciles/buildings/00_camp_buildings.txt` | `+155/-158` (`85` blk) | Corta capacidade de provisões à metade (`camp_main_02 100->50`, `03 150->75`, `04 250->100`) e `maa_toughness_mult 0.05 -> 0.02` |
| `domiciles/buildings/00_estate_buildings.txt` | `+384/-1411` (`186` blk) | `value = 100` em upgrades de IA + drift pesado `1.21` |

---

## 2. Regimentos Men-at-Arms (`common/men_at_arms_types/`, 10 arquivos)

Alteração sistemática em **todos** os `10` arquivos: **corte pela metade no tamanho do `stack` base** (`100 -> 50`, `50 -> 25`, `25 -> 13`), tornando regimentos menores e mais difíceis de empilhar (além da ausência do campo `control_value` introduzido no `1.21`):

- `00_maa_types.txt` (`+21/-73`, `14` blk): `light_footmen`, `bowmen`, `light_horsemen`, etc. (`stack 100 -> 50`) + drift `1.21`.
- `00_cultural_maa_types.txt` (`+38/-152`, `39` blk): `huscarl`, `landsknecht`, `longbowmen`, `goedendag`, etc. (`100 -> 50`, `50 -> 25`).
- `00_fp3_maa_types.txt` (`+4/-12`, `4` blk): `asawira`/`tarkhan` `50 -> 25`, `zupin_warrior`/`tawashi` `100 -> 50`.
- `00_holy_order_maa_types.txt` (`+2/-6`, `2` blk): `order_serjeants` `100 -> 50`, `order_knights` `50 -> 25`.
- `00_regional_maa_types.txt` (`+2/-6`, `2` blk): `camel_rider` `100 -> 50`, `war_elephant` `25 -> 13`.
- `01_accolade_maa_types.txt` (`+11/-33`, `11` blk): todos `accolade_maa_*` `100 -> 50`.
- `01_fp1_maa_types.txt` (`+4/-12`, `4` blk): `vigmen`, `bondi`, `varangian_veterans`, `jomsviking_pirates` `100 -> 50`.
- `07_ep3_maa_types.txt` (`+11/-33`, `11` blk): `ayrudzi`/`conrois`/`ballistrai` `50 -> 25`, `akritai`/`skoutatoi` `100 -> 50`.
- `09_mpo_maa_types.txt` (`+8/-24`, `8` blk): `nomadic_riders`/`steppe_raiders` `100 -> 50`, `kheshig`/`heavy_horse_archers` `50 -> 25`.
- `10_tgp_maa_types.txt` (`+17/-55`, `17` blk): `100 -> 50`, `50 -> 25` + drift `1.21`.

---

## 3. Modificadores Vanilla, Traços, Custos, Efeitos & Relações (`16` arquivos)

| Arquivo (`common/`) | Delta | Principais Mudanças |
| :--- | :--- | :--- |
| `modifiers/00_artifact_modifiers.txt` | `+183/-152` (`190` blk) | Rebalanceamento amplo de modificadores de artefatos (`domain_tax_mult`, vantagem em terreno, prowess, manutenção) |
| `modifiers/00_basic_modifiers.txt` | `+77/-463` (`98` blk) | Adiciona `+0.05` mensal de lifestyle XP por ponto/nível base nos atributos, `-0.01 army_maintenance_mult` em marcial; drift pesado `1.21` (remove `trade_category_*`, `agricultural/mining_tax_mult`) |
| `modifiers/00_perk_modifiers.txt` | `+2/-109` (`20` blk) | `county_opinion_add` em vez de `popular_opinion_add`; drift pesado `1.21` (`merchant_*_perk_modifier` inexistentes no `1.20`) |
| `modifiers/00_wanderer_lifestyle_modifiers.txt` | `+129/-98` (`68` blk) | `the_home_away_from_home_modifier` (`stress_loss_mult 0.5 -> 0.25`); ajusta `local_arbitration` e viagem para `county_opinion_add`/`development` |
| `modifiers/06_ce1_modifiers.txt` | `+137/-134` (`87` blk) | Converte ganhos de recuperação pós-peste de `prosperity_growth` para `development_growth` (`1 -> 0.5`, `2 -> 1`, `5 -> 2.5`, `10 -> 5`) e `county_opinion_add` |
| `modifiers/07_ep3_modifiers.txt` | `+332/-437` (`214` blk) | Equivalências `1.20` (`monthly_county_control_growth_add`, `county_opinion`, `development_decline_factor`) |
| `traits/00_traits.txt` | `+576/-1084` (`174` blk) | `spindly`/`scaly` recebe `opposites = { beauty_good #DarkAges }`; demais blocos removem `governor_efficiency_add` e parâmetros culturais `1.21` |
| `scripted_costs/00_costs.txt` | `+4/-30` (`7` blk) | Descontos `#Darkages` em cultura: `diverge_culture 5000 -> 2500`, `reform_culture_ethos 20000 -> 5000`, `_language 3000 -> 2000`, `_martial 3000 -> 1000` |
| `scripted_effects/00_activity_effects.txt` | `+63/-235` (`12` blk) | Recompensa de prestígio em torneios (`1800..400 -> 400..25 #Darkages`) e tours (`level 5..1 -> 500..150 #Darkages`) drasticamente reduzida + drift `1.21` |
| `scripted_effects/00_mongol_invasion_effects.txt` | `+15/-15` (`3` blk) | `spawn_temujin_character_effect` corta bônus iniciais pela metade (`gold 5000 -> 2500`, `prestige 25000 -> 10000 #Darkages`) |
| `scripted_effects/00_wanderer_lifestyle_effects.txt` | `+113/-289` (`12` blk) | `surveyor_no_stone_unturned_perk_effect`: `75/50 prosperity -> 25/10 development #Darkages` + drift `1.21` |
| `scripted_effects/03_dlc_fp2_scripted_effects.txt` | `+5/-66` (`5` blk) | Finais da Ibéria cortam renome dinástico `10000 -> 2500 #Darkages` + drift `1.21` |
| `scripted_effects/03_dlc_fp3_scripted_effects.txt` | `+5/-5` (`2` blk) | `claim_the_imamate_scripted_effect`: `5000 -> 2500 #Darkages`; `add_clan_unity_interaction_effect` |
| `scripted_effects/05_dlc_fp3_scripted_effects.txt` | `+4/-4` (`3` blk) | Finais da Pérsia reduzem renome `10000 -> 5000` e `5000 -> 2500 #Darkages` |
| `scripted_modifiers/00_diarchy_scripted_modifiers.txt` | `+50/-10` (`1` blk) | Ajusta pesos em `ai_wants_junior_or_co_emperor_modifier` (`30->45`, `20->30`, `-10->-20`, `-20->-35`) |
| `scripted_modifiers/00_marriage_scripted_modifiers.txt` | `+364/-232` (`5` blk) | Injeta bloco `# DARK AGES` em `marriage_ai_accept_modifier` para desencorajar casamentos inadequados |
| `scripted_relations/00_scripted_relations.txt` | `+4/-39` (`13` blk) | Polaridade extrema `#Darkages`: `friend 60 -> 100`, `best_friend 120 -> 200`, `rival -60 -> -100`, `nemesis -120 -> -200` |

---

## 4. `common/script_values/` Sobrescritos (`20` arquivos)

| Arquivo (`common/script_values/`) | Delta | Principais Mudanças & Drift |
| :--- | :--- | :--- |
| `00_basic_values.txt` | `+80/-154` | **Escassez central de ouro**: `tiny/minor/medium/major/massive/monumental_gold_max_value_static` cortados de `50/150/300/500/750/1500` para **`15/25/50/125/300/500`** (com mínimos elevados em `major 40`, `massive 100`, `monumental 200`) |
| `00_stress_values.txt` | `+24/-24` | Reequilibra todo ganho/perda base de stress (`gain 5/10/15/25/40/75`, `stress_impact 5/10/20/30/45`, `hunt -25`, `feast -20/-25/-30/-35 #Darkages`) |
| `00_court_position_values.txt` | `+1683/-1601` | Injeta lógica da regra `darkages_court_positions_cost_rule` em todas as faixas salariais (`_sdecreased *0.5`, `_decreased *0.75`, `_increased *1.25`, `_sincreased *1.5`) + drift `1.21` |
| `01_dynamic_values.txt` | `+92/-95` | **Títulos & Batalhas `#Darkages`**: criação de Ducado `150->250`, Reino `300->500`, Império `600->1000`, Hegemonia `1200->1500`; `battle_winner_gold/prestige/piety` aumentados (`75->100`, `40->50`, `35->50`, mult `0.1->0.25`); `steward_convert_culture_value` `x5` mín `150` |
| `00_activity_values.txt` | `+216/-222` | `petition_liege_county_convert_modifier_value` reduzido (`0.3 -> 0.1 #Darkages`); custos médios `7->10`, `23->35` |
| `00_building_values.txt` | `+205/-1190` | Valores `1.20` de construções pré-distritos (`heavy_vanilla_additions_in_121`) |
| `00_culture_values.txt` | `+16/-28` | Descontos e custos de tradição reduzidos `#Darkages` (`base 2000->500`, `double 2000->1000`, `incompatible 3000->2000`, fator `1.5->1.25`), `language_soft_cap 2->1` |
| `00_dynasty_values.txt` | `+1/-28` | `blood_legacy_4_extra_player_chance = 0 #Darkages` (era `5`) |
| `00_ep1_script_values.txt` | `+4/-24` | `years_to_gain_court_type_trait = 10` (era `5`), `grandeur_loss_on_succession 60 -> 100` |
| `00_goverment_values.txt` | `+3/-9` | `max_contract_changes = 3 #Darkages` (era `4`), `normal_tributary_tax = 0.10 #Darkages` (era `0.25`) |
| `00_interaction_values.txt` | `+2/-18` | `increased_ransom_cost` ajustado para `multiply = 1.25 #Darkages` (era `1.5`) |
| `00_lifestyle_values.txt` | `+28/-94` | `bellum_justum 50->75%`, `accomplished_forger 75->25%`, `prepared_for_anything 15->10`, `voyager_souvenirs_aplenty` máx `200->50`, mín `10->5` `#Darkages` + drift `1.21` |
| `00_scheme_values.txt` | `+139/-1247` | `agent_3to1_3/1_skill_mult_value 0.75/0.25 -> 0.6/0.2`, contramedidas `-50 -> -25`, `realm_charts 35 -> 15 #Darkages` + drift `1.21` |
| `00_unity_values.txt` | `+5/-33` | Ajustes `1.20` pré-`merchant_or_employed` |
| `02_religion_values.txt` | `+99/-93` | Ajustes de conversão e pesos de GHW (`ghw_score_mult`, `faith_conversion_cost_mult`) |
| `04_ep2_accolade_values.txt` | `+4/-4` | `accolade_prowess_requirement_value 8 -> 12`, `_high_value 15 -> 18 #Darkages` |
| `04_ep2_hunt_values.txt` | `+99/-38` | Cooldown padrão de caçada `2 -> 5 #Darkages`; opções `7->10`, `23->35` |
| `99_court_chaplain_values.txt` | `+44/-190` | `fabricate_claim` zera base (`3 -> 0`), corta bônus `0.50 -> 0.25 #Darkages` + drift `1.21` |
| `99_marshal_values.txt` | `+4/-88` | `marshal_increase_county_control_monthly_change` divide por `15 #Darkages` (era `30`, dobrando ritmo base) + drift `1.21` |
| `99_spouse_councillor_values.txt` | `+80/-60` | Divisor da escala padrão aumentado (`5 -> 6`) reduzindo bônus do cônjuge |
