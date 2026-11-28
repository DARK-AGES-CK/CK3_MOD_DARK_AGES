[← Voltar ao Índice](INDEX.md)

# 01 — Arquitetura, Fluxo de Boot e Pulsos (`on_actions`)

> **Escopo:** Estrutura macro do mod Dark Ages, carregamento de arquivos, sequência de inicialização pós-lobby (`on_game_start_after_lobby`), e arquitetura completa dos `on_actions` e pulsos temporais (`quarterly`, `yearly`, `3_year`, `5_year`, `on_death`, `on_birth_child`, `yearly_global_pulse`).
> **Alvo do mod:** Dark Ages `3.62 (13/11/2026)` para CK3 `1.20.1.2`.

---

## 1. Anatomia & Ordem de Carregamento

- **Metadados (`darkages.mod` / `darkages/descriptor.mod`)**: `version="3.62 (13/11/2026)"`, `supported_version="1.20.1.2"`, `remote_file_id="2975514448"`.
- **Contagem estrutural de arquivos em `darkages/` (503 arquivos no total)**:
  - **144 arquivos customizados** de lógica/dados/loc/GUI (`105` arquivos em `events/darkages_*.txt` com `662` eventos — `661` sintaticamente válidos + `darkages_legitimacy.01` quebrado por `= = {` em `L9` —, `33` arquivos `common/` próprios — sendo `27` arquivos `darkages_*`/`zzzz_*` + `6` arquivos `common/buildings/*.txt` sem equivalente direto no mesmo caminho do CK3 `1.21` — mais `gui/titleformatting.gui`, `4` arquivos de localização em inglês e `1` sobra vazia `New Documento de Texto.txt`).
  - **141 overrides no mesmo caminho** contra o vanilla `1.21.0.3` (+ `3` arquivos especiais em `common/buildings/` que no `1.21` foram movidos para `common/buildings/special_buildings/`).
  - **10 arquivos `.info` vanilla** e **208 assets** (`149` áudios/playlists em `music/`, `25` `.dds` em `gfx/`, `32` arquivos loc clonados em `8` idiomas não-ingleses, `descriptor.mod`, `thumbnail.png`).
- **Convenções de prioridade Jomini**:
  - Prefixo `zzzz_` / `zzzzzzzzzz_`: `common/defines/ai/zzzz_darkages_ai.txt` e `common/character_interactions/zzzzzzzzzz_Dark_Ages_character_interactions.txt` garantem leitura tardia sobre o vanilla e mods de terceiros.
  - Arquivos `events/` vanilla sobrescritos (`8` arquivos): `birth_events.txt`, `pregnancy_events.txt`, `bp1_dan_events.txt`, `activities/funeral_activity/funeral_events.txt`, `dlc/bp1/bp1_house_feud.txt`, `dlc/bp1/bp1_yearly.txt`, `dlc/bp1/bp1_yearly_events_claudia.txt`, `dlc/mpo/mpo_nomads_flavour_events.txt`.

---

## 2. Fluxo de Inicialização (`on_game_start_after_lobby`)

Definido em `darkages/common/on_action/darkages_primary_on_actions.txt:L1-L6`:

```mermaid
flowchart TD
    Boot["on_game_start_after_lobby (L1-L6)"] --> Adm["darkages_adm_maa (L219-L225)"]
    Boot --> Startup["darkages_startup (L227-L234)"]
    Adm --> AdmEv["darkages_adm_maa_fixes.01 (todo governante)"]
    Startup --> StartEv["darkages_startup.01 (todo jogador, Welcome + setup global)"]
    StartEv -->|"applies game rules"| InitWorld["5% infertility | grace_period | talented_courtiers | starting_followers | levy_size"]
    StartEv -->|"se Opt A (tutorial)"| Chain["darkages_startup.02..08 + check_development.05 + stress_reduction_player.02"]
```

- **`darkages_adm_maa_fixes.01`** (`events/darkages_adm_maa_fixes.txt:L9-L392`): correção de início para reinos administrativos sem regimentos MaA iniciais (checa `e_byzantium` com `number_of_maa_regiments < 2` e cria regimentos iniciais).
- **`darkages_startup.01..08`** (`events/darkages_startup.txt:L3-L688`):
  - Aplica configurações iniciais das game rules (`darkages_infertility_rule_default`, `darkages_grace_period_*`, `darkages_talented_courtiers_yes`, `darkages_starting_followers_yes`, `darkages_levy_size`).
  - Documenta oficialmente os **tiers de perícia** usados em centenas de eventos do mod (`darkages_startup.05:L566-L595`): `<2 Abysmal`, `<4 Very Poor`, `<6 Poor`, `<8 Below Average`, `8–11 Average`, `>=12 Above Average`, `>=15 Good`, `>=18 Very Good`, `>=21 World Class`.

---

## 3. Pulsos Temporais em `darkages_primary_on_actions.txt` (L8-L205)

Todos os blocos de pulso agregam `on_actions` secundários (grupos `L219-L1883`) e listas diretas de `events`:

| Pulso Vanilla Estendido | Linhas | Sub-`on_actions` Chamados | Eventos Diretos |
| :--- | :--- | :--- | :--- |
| `quarterly_playable_pulse` | `L8-L42` | `da_diseases_2`, `darkages_wound_consequences`, `darkages_stress_reduction_player_character`, `darkages_increased_stress_aggressive_warfare`, `darkages_onaction_bankrupt`, `darkages_legitimacy_maintenance_player`, `darkages_landless_provisions_upkeep`, `darkages_vassal_taxes`, `darkages_ruthless_taxes_maintenance`, `darkages_quarterly_harsh_rule_domicile`, `darkages_remove_battlefield_mastery` | `darkages_celestial_fix.03/.04`, `darkages_dread_opinion.01`, `darkages_harsh_rule.01/.03`, `darkages_piracy.01/.31`, `darkages_war.12/.14` |
| `random_yearly_playable_pulse` | `L44-L104` | `da_lunacy_effects_on_action`, `da_death_events`, `da_piracy_events`, `da_war_events1/2`, `da_spymaster_warnings`, `darkages_vassal_rival`, `darkages_councillors_negative_op`, `darkages_estates_of_the_realm_request`, `darkages_ai_stress_fix_traits`, `darkages_vassal_range`, `darkages_steward_warning1..3`, `darkages_marshal_warning1`, `darkages_onaction_long_term_focus`, `darkages_high_stress`, `darkages_onaction_medley_1`, `darkages_marriage_fix`, `darkages_marriage_fix_2`, `darkages_corruption`, `darkages_yearly_harsh_rule_stress`, `darkages_landless_medley`, `darkages_landless_death` | `darkages_celestial_fix.01/.02`, `darkages_dread_opinion.01`, `darkages_harsh_rule.01/.03`, `darkages_piracy.01/.31`, `darkages_war.12/.14` |
| `random_yearly_everyone_pulse` | `L106-L142` | `da_malnourishment_on_action`, `da_less_warfare_women`, `da_diseases_1`, `da_deviant_sexparty`, `darkages_prestige_fix_ai`, `darkages_more_illnesses_on_action`, `darkages_infrastructure_uplift_normal`, `darkages_infrastructure_penalty`, `darkages_wound_consequences`, `darkages_fix_traits_minus`, `darkages_fix_traits_plus`, `darkages_genius_lunatic_fix_on_action`, `da_add_not_genetic_traits`, `darkages_add_experienced_politician_trait`, `darkages_personality_traits_change`, `darkages_ai_stress_fix`, `darkages_fertility_chance`, `darkages_oa_sodomites`, `darkages_ruthless_taxes_maintenance`, `darkages_clear_genetic_flags`, `darkages_dynasties_uplift` | — |
| `three_year_playable_pulse` | `L144-L167` | `darkages_onaction_hooks`, `darkages_onaction_medley_2`, `darkages_minor_nobles`, `darkages_celibacy_temptation`, `da_deviant_invitation`, `darkages_steward_warning4`, `darkages_zud_complications`, `darkages_nomads_more_culling`, `darkages_ai_alliances` | — |
| `five_year_everyone_pulse` | `L169-L182` | `da_add_deviant`, `darkages_hero`, `darkages_apply_infertile`, `da_guardians_change_culture_religion` | — |
| `five_year_playable_pulse` | `L184-L205` | `darkages_low_stats`, `darkages_framed_player`, `darkages_onaction_medley_3`, `darkages_influence_bonus`, `darkages_influence_medley`, `darkages_ruthless_taxes`, `darkages_byzantium_nerf` | `darkages_benefits.01` |

---

## 4. Catálogo dos Grupos de `on_action` (`L219-L1883`)

- **Mortalidade, Doenças e Saúde**:
  - `da_death_events` (`L300-L328`, peso principal `17` eventos sob `darkages_murders_rule`): `darkages_fabricate_claim_brings_death.01` (50), `darkages_rivals_bring_death.03` (40)/.01 (25), `darkages_culture_change_brings_death.01` (30), `darkages_religious_change_brings_death.01` (30), `darkages_depression_brings_death.01` (30), `darkages_dread_brings_death.01/.02` (15), `darkages_relation_brings_death.01` (10), `darkages_control_brings_death.01/.02` (8), `darkages_traits_bring_death.01` (8), além de `bad_traits_courtier`, `lunacy_brings_death`, `prison_brings_death`, `ruthless_taxation.08`.
  - `da_spymaster_warnings` (`L330-L353`): 10 avisos com peso `20` cada (`bad_traits_courtier.02`, `relation_brings_death.02`, `rivals_bring_death.02`, `dread_brings_death.03/.04`, `traits_bring_death.02`, `control_brings_death.03/.04`, `estates_of_the_realm.05`, `councillors_negative_opinion.08`).
  - `da_diseases_1` (`L432-L460`, `sickly_child_dies.02` + `04/06/07/08/09`), `da_diseases_2` (`L519-L545`, `01/02/03/05/10`), `darkages_more_illnesses_on_action` (`L670-L709`), `darkages_wound_consequences` (`L743-L760`).
- **Os 3 Grandes Medleys de Conteúdo Dinâmico**:
  - `darkages_onaction_medley_1` (`L1195-L1248`, `35` eventos): Conselho (`chancellor`, `spymaster`, `steward`, `marshal`, `court_chaplain`), `vassals.01/.03`, `legitimacy.02..04`.
  - `darkages_onaction_medley_2` (`L1250-L1307`, `37` eventos): `prestige`, `dread`, `tyranny`, `renown`, `piety`, `spouse`, `vassals.04/.05`, `legitimacy.08/.09`.
  - `darkages_onaction_medley_3` (`L1309-L1361`, `32` eventos): `friends`, `trade`, `provinces`, `province_penalties`, `enemies`, `council`, `vassals.07`, `legitimacy.05..07`.
- **Sistemas Periódicos de Economia, Guerra & Política**:
  - `darkages_vassal_taxes` (`L1617-L1639`, `darkages_vassal_bureaucracy.01`); `darkages_infrastructure_uplift_normal` / `_penalty` (`L723-L741`); `darkages_onaction_bankrupt` (`L1162-L1182`); `darkages_ruthless_taxes` (`L1641-L1677`); `darkages_corruption` (`L1687-L1710`); `da_piracy_events` (`L404-L430`, 19 eventos); `da_war_events1/2` (`L356-L402`); `darkages_steward_warning1..4` (`L896-L1021`); `darkages_marshal_warning1` (`L1023-L1035`).
- **Aventureiros Sem Terra & Nômades**:
  - `darkages_landless_medley` (`L1800-L1830`, 19 entradas aleatórias em `darkages_landless_medley.txt`), `darkages_landless_death` (`L1832-L1855`, 7 entradas), `darkages_landless_provisions_upkeep` (`L1482-L1496`).
  - `darkages_zud_complications` (`L1736-L1749`) e `darkages_nomads_more_culling` (`L1751-L1763`).
  - **Bloco Morto (`dead code`)**: `darkages_herd_complications` (`L1722-L1734`) não é referenciado em nenhum pulso e usa a regra inválida `darkages_herd_control_activated` (ver [11 - Bugs e Migração](11-compatibility-bugs-and-121-migration.md)).

---

## 5. Outros `on_action` Customizados e Hooks Vanilla Estendidos

| Arquivo | Hooks (`ID` / Linhas) | Efeito Principal |
| :--- | :--- | :--- |
| `darkages/common/on_action/darkages_death.txt` | `on_death` (`L1-L20`), `darkages_on_death` (`L22-L50`) | Dispara limpeza pós-morte (`darkages_harsh_rule.05`, `darkages_loans.05`, `darkages_focus.02`, `darkages_dynasties.02`) e inicializa `darkages_disinherited_counter = 0` + `darkages_recent_estates` nos herdeiros |
| `darkages/common/on_action/darkages_child_birth_on_actions.txt` | `on_birth_child` (`L1-L7`) | Executa `darkages_genetic_traits.01/.1000` (genética atrasada) e `darkages_infertility.04` |
| `darkages/common/on_action/darkages_dread_opinion_maintenance.txt` | `yearly_global_pulse` -> `darkages_dread_global_pulse` (`L1-L174`) | Cada 1º de janeiro limpa `darkages_opinion_dread_1..10` e reaplica em cortesãos/hóspedes do jogador em degraus de Dread de 10 em 10 (`10..100+`) |
| `darkages/common/on_action/darkages_nomad_herd_go_down_season.txt` | `ptt_nomad_herd_go_down_season` (`L1-L79`) | Reduz rebanho (`change_herd`) durante estações severas da estepe (`havsarsan_zud -1%`, `white_zud -0.5%`, `cold_zud -0.25%`, `severe_drought -0.5%`) *(chamado pelas 6 situações nômades em `common/situation/situations/`: `the_great_steppe.txt`, `game_extra_nomads_arabs.txt`, `game_extra_nomads_horn.txt`, `game_extra_nomads_sahel.txt`, `game_extra_nomads_sami.txt`, `game_extra_nomads_tibet.txt`)* |
| Vanilla overrides (`7` arquivos em `common/on_action/`) | `marriage_concubinage.txt`, `stress_on_actions.txt`, `travel_on_actions.txt`, `ep2_tour_on_actions.txt`, `ep2_tournament_on_actions.txt`, `ep2_wedding_on_actions.txt`, `ce1_funeral_on_actions.txt` | Injetam penalidades de casamento lowborn, AVC por nível de stress (`darkages_stress_lunacy.01`) e ajustes de viagem/atividades ([08 - Overrides Gameplay](08-vanilla-overrides-gameplay.md)) |
