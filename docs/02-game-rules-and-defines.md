[← Voltar ao Índice](INDEX.md)

# 02 — Regras de Jogo e Defines

> **Escopo:** Todas as `33` regras em `darkages/common/game_rules/darkages_game_rules.txt` (`32` custom `darkages_*` + override `advantage_damage_effect`), override em `00_game_rules.txt`, e todas as constantes em `darkages_defines.txt` (`L1-L186`) e `zzzz_darkages_ai.txt` (`L1-L54`) comparadas ao vanilla CK3 `1.21.0.3 (Florin)`.
> **Alvo do mod:** Dark Ages `3.62 (13/11/2026)` para CK3 `1.20.1.2`.

---

## 1. Resumo Executivo

- **Game Rules (`darkages/common/game_rules/darkages_game_rules.txt`)**: define **33 regras** (`L1-L658`), sendo **32 regras exclusivas** do mod + redefinição da regra vanilla `advantage_damage_effect` (`L649-L658`, rotulada *"Dark Ages: Warfare"*, opções `Childish` / `Gamey` / `Realistic`).
- **Override vanilla (`darkages/common/game_rules/00_game_rules.txt`)**: altera o padrão de `custom_duchies` para `on_custom_duchies` e remove o bloco vanilla de `advantage_damage_effect` para evitar duplicação com `darkages_game_rules.txt`.
- **Defines (`darkages/common/defines/darkages_defines.txt` + `ai/zzzz_darkages_ai.txt`)**: reequilibram o combate (`COMMANDER_MAX_ROLL = 50`, `COMBAT_ROLL_DAYS = 15`, `ADVANTAGE_DAMAGE_SCALING_FACTOR = 8`, cavaleiros mais frágeis), tornam logística naval cara e lenta (`FLEET_SPEED = 6`, `MOVEMENT_SPEED = 2`), apertam domínio e opiniões (`ABOVE_LIMIT_TAX_INCOME_PENALTY = 0.33`, `TOO_MANY_DUCHIES_OPINION = -50`) e deixam a IA muito mais cautelosa em guerras (`AI_BASE_WAR_CHANCE = 0.6`, `AI_WAR_BASE_COOLDOWN = 1095`, `DESIRED_WAR_SIDE_POWER = 2.5`).
- **Alertas técnicos encontrados**:
  - `darkages_on_action`: `darkages_herd_complications` (`darkages_primary_on_actions.txt:L1722-L1734`) verifica `darkages_herd_control_activated` (opção inexistente; a real é `darkages_herd_control_enabled`) e também não é chamada por nenhum pulso.
  - `darkages_defines.txt`: chaves duplicadas `MONTHLY_INFLUENCE_GAIN_ALLIED_TO_HOUSE_HEAD` (`L29=0.25`, `L33=0.5`), `MONTHLY_INFLUENCE_GAIN_BEING_GOVERNOR` (`L30=0.5`, `L34=0.5`) e seção `[NMercenary]` duplicada (`L159`, `L177`) — em Jomini, a última definição prevalece.

---

## 2. Catálogo Completo de Game Rules (`darkages_game_rules.txt`)

| ID da Regra | Linhas | Nome no Jogo | Padrão | Opções (`ID`: efeito / modificadores) | Onde é Referenciada |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `darkages_easy_mode` | `L1-L22` | Difficulty | `darkages_easy_mode_inactive` | `darkages_easy_mode_active` (Easy, player `darkages_easy_mode`); `darkages_easy_mode_inactive` (Normal, IA `darkages_basic_ai_income`); `darkages_easy_mode_apocaliptic` (Apocalyptic, player `darkages_apocaliptic_mode_player`, IA `darkages_apocaliptic_mode_ai`) | Aplicada via `apply_modifier` da própria regra |
| `darkages_murder_warnings_rule` | `L24-L40` | Warnings | `darkages_murder_warnings_yes` | `darkages_murder_warnings_yes` (Yes); `darkages_murder_warnings_no` (No) | 6 eventos `*_brings_death` / `bad_traits_courtier` |
| `darkages_murders_rule` | `L42-L62` | Murder System | `darkages_murders_yes` | `darkages_murders_yes` (Yes); `darkages_murders_halved` (Rarer); `darkages_murders_no` (No) | `darkages_primary_on_actions.txt` + 14 eventos de morte/aviso |
| `darkages_traits_limit_rule` | `L64-L80` | Personality Traits | `darkages_traits_limit_yes` | `darkages_traits_limit_yes` (Three Traits); `darkages_traits_limit_no` (Unlimited Traits) | `darkages_primary_on_actions.txt` (`darkages_fix_traits_*`) |
| `darkages_lowborn_marriages_rule` | `L82-L98` | Lowborn Marriages | `darkages_lowborn_marriages_yes` | `darkages_lowborn_marriages_yes` (Social Penalty); `darkages_lowborn_marriages_no` (No Social Penalty) | `common/on_action/marriage_concubinage.txt` |
| `darkages_warfare_stress_rule` | `L100-L116` | Offensive Warfare | `darkages_warfare_stress_yes` | `darkages_warfare_stress_yes` (Stressful); `darkages_warfare_stress_no` (Not Stressful) | `darkages_primary_on_actions.txt` (`darkages_increased_stress_aggressive_warfare`) |
| `darkages_wr_rule` | `L118-L134` | Wound Recovery | `darkages_wr_yes` | `darkages_wr_yes` (Active); `darkages_wr_no` (Inactive) | `darkages_primary_on_actions.txt` (`darkages_wound_consequences`) |
| `darkages_illnesses_rule` | `L136-L152` | Health Risk | `darkages_illnesses_yes` | `darkages_illnesses_yes` (Active); `darkages_illnesses_no` (Inactive) | `darkages_primary_on_actions.txt` (`da_diseases_1/2`, `darkages_more_illnesses_on_action`) |
| `darkages_dangerous_stress_thresholds_rule` | `L154-L170` | Dangerous Stress Thresholds | `darkages_dangerous_stress_thresholds_yes` | `darkages_dangerous_stress_thresholds_yes` (Enabled, 5% AVC ao subir nível); `darkages_dangerous_stress_thresholds_no` (Disabled) | `events/darkages_stress_lunatic.txt` |
| `darkages_high_stress_risk_rule` | `L172-L188` | High Stress Risks | `darkages_high_stress_risk_yes` | `darkages_high_stress_risk_yes` (Active, stress > 99); `darkages_high_stress_risk_no` (Inactive) | `darkages_primary_on_actions.txt` (`darkages_high_stress`) |
| `darkages_pregnancy_rule` | `L190-L206` | General Pregnancies | `darkages_pregnancy_highrisk` | `darkages_pregnancy_highrisk` (High Risk); `darkages_pregnancy_lowrisk` (Low Risk) | `events/pregnancy_events.txt` |
| `darkages_pregnancy_PC_rule` | `L208-L224` | Player Pregnancies | `darkages_pregnancy_PC_lowrisk` | `darkages_pregnancy_PC_highrisk` (~6-7% risco mãe); `darkages_pregnancy_PC_lowrisk` (~3-3.5% risco mãe) | `events/pregnancy_events.txt` |
| `darkages_vassal_limit_rule` | `L226-L253` | Vassal Limit | `darkages_vassal_limit_default` | `darkages_vassal_limit_default` (IA `+10`); `_plus5` (player `+5`/IA `+10`); `_plus10` (`+10`/`+10`); `_plus20` (`+20`/`+20`) | Via `darkages_gr_vassals_*` da regra (base em `00_laws` / defines) |
| `darkages_disinheriting_rule` | `L255-L271` | Disinheriting Cost | `darkages_disinheriting_default` | `darkages_disinheriting_default` (Increased); `darkages_disinheriting_reduced` (Reduced) | `common/character_interactions/00_dynast_interactions.txt` |
| `darkages_lifestyle_xp_rule` | `L273-L320` | Lifestyle XP | `darkages_lifestyle_xp_default` | `darkages_lifestyle_xp_default`; `_50`; `_100`; `_150`; `_200`; `_250` (`darkages_gr_lifestyle_*` player+IA) | Regra aplica modifiers; base em `00_lifestyles.txt` (`xp_per_level = 3000`) |
| `darkages_children_mortality_rule` | `L322-L338` | Children Mortality | `darkages_children_mortality_default` | `darkages_children_mortality_default` (Normal); `darkages_children_mortality_reduced` (Reduced) | `events/darkages_sickly_child_dies.txt` |
| `darkages_infertility_rule` | `L340-L356` | Infertility | `darkages_infertility_rule_default` | `darkages_infertility_rule_default` (5% inférteis); `darkages_infertility_rule_no` (No) | `darkages_primary_on_actions.txt`, `darkages_startup.txt` |
| `darkages_grace_period` | `L358-L395` | Grace Period | `darkages_grace_period_rule_10` | `_rule_5`, `_10`, `_15`, `_20`, `_25`, `_forever`, `_0` (Off) | `events/darkages_startup.txt` |
| `darkages_education` | `L397-L413` | Education | `darkages_education_rule_yes` | `darkages_education_rule_yes` (Default); `darkages_education_rule_no` (Vanilla) | `darkages_primary_on_actions.txt` (`da_guardians_change_culture_religion`) |
| `darkages_genetics` | `L415-L431` | Delayed Genetics | `darkages_rule_genetics_yes` | `darkages_rule_genetics_yes` (On); `darkages_rule_genetics_no` (Off) | `events/darkages_genetic_traits.txt` |
| `darkages_vassal_distance` | `L433-L449` | Political Cohesion | `darkages_vassal_distance_on` | `darkages_vassal_distance_on` (On); `darkages_vassal_distance_off` (Off) | `darkages_primary_on_actions.txt` (`darkages_vassal_range`) |
| `darkages_provisions_upkeep` | `L451-L483` | Provisions Upkeep | `darkages_rule_landless_provisions_low` | `_none`, `_vlow`, `_low`, `_average`, `_high`, `_vhigh` | `darkages_decisions.txt`, `events/darkages_landless_upkeep.txt` |
| `darkages_talented_courtiers` | `L486-L502` | Talented Courtiers | `darkages_talented_courtiers_yes` | `darkages_talented_courtiers_yes` (Enabled); `darkages_talented_courtiers_no` (Disabled) | `events/darkages_startup.txt` |
| `darkages_starting_followers` | `L504-L520` | Starting Followers | `darkages_starting_followers_yes` | `darkages_starting_followers_yes` (>=3 followers); `darkages_starting_followers_no` (Disabled) | `events/darkages_startup.txt` |
| `darkages_complex_dread` | `L522-L538` | Complex Dread | `darkages_complex_dread_active` | `darkages_complex_dread_active` (Enabled); `darkages_complex_dread_inactive` (Disabled) | `zzzzzzzzzz_Dark_Ages_character_interactions.txt`, `events/darkages_dread_opinion.txt` |
| `darkages_levy_size` | `L541-L568` | Levy Size | `darkages_levy_size_nobonus` | `_nobonus`, `_33`, `_50`, `_100` (`darkages_base_modifier_33/50/100` player+IA) | Aplicada pela regra; também verificada em `darkages_startup.txt` |
| `darkages_influence` | `L570-L594` | Influence | `darkages_influence_normal` | `darkages_influence_normal`, `_small`, `_medium`, `_large` (bônus para IA) | `darkages_primary_on_actions.txt`, `events/darkages_influence.txt` |
| `darkages_vassal_taxes_rule` | `L596-L604` | Vassal Taxes | `darkages_vassal_taxes_rule_everyone` | `_player` (só jogador), `_everyone` (>10 vassalos), `_disabled` | `darkages_primary_on_actions.txt` (`darkages_vassal_taxes`) |
| `darkages_favoured_dynasties_rule` | `L606-L614` | Favoured Dynasties | `darkages_dynasty_disabled` | `_disabled`, `darkages_dynasty_simple_enabled` (+30% fertilidade), `darkages_dynasty_plus_enabled` (+30% fertilidade, +3 skills) | `zzzzzzzzzz_Dark_Ages_character_interactions.txt`, `events/darkages_dynasties.txt` |
| `darkages_herd_control_rule` | `L616-L623` | Nomad Herd Control | `darkages_herd_control_enabled` | `darkages_herd_control_disabled`; `darkages_herd_control_enabled` | `darkages_primary_on_actions.txt` (`darkages_zud_complications`, etc.) |
| `darkages_court_positions_cost_rule` | `L625-L636` | Court Positions Cost | `darkages_cpc_decreased` | `darkages_cpc_normal` (1.0x), `_decreased` (0.75x), `_sdecreased` (0.5x), `_increased` (1.25x), `_sincreased` (1.5x) | `common/script_values/00_court_position_values.txt` |
| `darkages_AI_Byz_nerf_rule` | `L638-L645` | AI Byzantium Nerf | `darkages_AI_Byz_nerf_enabled` | `darkages_AI_Byz_nerf_enabled`; `darkages_AI_Byz_nerf_disabled` | `darkages_primary_on_actions.txt` (`darkages_byzantium_nerf`) |
| `advantage_damage_effect` *(override)* | `L649-L658` | Warfare | `advantage_damage_effect_7` | `advantage_damage_effect_2` (Childish, flag `*_2`); `advantage_damage_effect_5` (Gamey, flag `*_4`); `advantage_damage_effect_7` (Realistic, flag `*_8`) | Motor do CK3 (`ADVANTAGE_DAMAGE_SCALING_FACTOR`) |

---

## 3. Defines Principais (`darkages_defines.txt`) vs Vanilla `1.21.0.3`

Arquivo: `darkages/common/defines/darkages_defines.txt` (`186` linhas). Chaves idênticas ao vanilla (colocadas como salvaguarda contra outros mods como *More Interactive Vassals*) estão marcadas como *"= vanilla"* na coluna Observações.

| Seção | Chave | Linha | Dark Ages | Vanilla `1.21` | Observações |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NChildbirth` | `BASE_NR_OF_CHILDREN_PER_COUPLE` | `L2` | `{ 1 1 4 4 5 5 8 }` | `{ 1 1 2 3 5 5 8 }` | Mais filhos base para condes/duques |
| `NChildbirth` | `INBRED_RELATEDNESS_MULT` | `L17` | `1.5` | `0.3` | Penalidade de consanguinidade 5x maior |
| `NCharacter` | `RANDOM_CHARACTER_MAX_HEALTH` | `L22` | `6.0` | `5.0` | `#Cardolan` |
| `NCharacter` | `MAXIMUM_DIPLOMATIC_RANGE_RESTRICTED` | `L23` | `750` | `750` | `= vanilla` |
| `NCharacter` | `PERCENTAGE_HOMOSEXUAL` / `BISEXUAL` / `ASEXUAL` | `L24-L26` | `5` / `5` / `5` | `5.0` / `5.0` / `1.0` | Assexual 5% vs 1% |
| `NCharacter` | `MONTHLY_INFLUENCE_GAIN_ALLIED_TO_TOP_LIEGE` | `L28` | `0.5` | `1.5` | Influência mensal reduzida (-67%) |
| `NCharacter` | `MONTHLY_INFLUENCE_GAIN_ALLIED_TO_HOUSE_HEAD` | `L29`, `L33` | `0.25` -> **`0.5`** | `1` | **Chave duplicada**: L33 sobrescreve L29 |
| `NCharacter` | `MONTHLY_INFLUENCE_GAIN_BEING_GOVERNOR` | `L30`, `L34` | `0.5` -> `0.5` | `1` | **Chave duplicada** (mesmo valor) |
| `NCharacter` | `FOCUS_ADULT_COOLDOWN_MONTHS` | `L31` | `60` | `60` | `= vanilla` |
| `NCharacter` | `DESIRED_CONCUBINES_PER_TIER` | `L32` | `{ 0 1 2 2 3 3 3 }` | `{ 0 0 0 1 2 3 3 }` | Condes/barões também desejam concubinas |
| `NSkills` | `MAX_DIPLOMACY..MAX_PROWESS` | `L39-L44` | `100` | `100` | `= vanilla` (6 chaves) |
| `NFleet` | `EMBARK_GOLD_COST_PER_HUNDRED` | `L48` | `1.5` | `1` | Embarque +50% mais caro |
| `NFleet` | `FLEET_SPEED` | `L49` | `6` | `15` | Frotas 2.5x mais lentas |
| `NFleet` | `GOLD_COST_MAINTENANCE_MULT` | `L50` | `0.1` | `0.25` | Multiplicador manutenção embarcado menor |
| `NFleet` | `ATTRITION_AFTER_DAYS` | `L51` | `75` | `30` | Tolerância marítima ampliada (por velocidade menor) |
| `NWar` | `ATTACKER_TICKING_WAR_SCORE` / `DEFENDER_...` | `L55-L56` | `0.055` / `0.055` | `0.055` / `0.055` | `= vanilla` (anti-MIV) |
| `NWar` | `CAPTURED_HEIR_WAR_SCORE` / `MAX_ATTACKER_BATTLES_WAR_SCORE` | `L57-L58` | `{ 50 25 10 }` / `50` | `{ 50 25 10 }` / `50` | `= vanilla` (anti-MIV) |
| `NWar` | `CAPTURED_VASSAL_WAR_SCORE` / `CAPTURED_SPOUSE_WAR_SCORE` | `L59-L60` | `10` / `5` | `0` / `0` | Capturar vassalo/cônjuge passa a dar warscore |
| `NCombat` | `LEVY_TOUGHNESS` / `LEVY_ATTACK` / `KNIGHT_DAMAGE_PER_PROWESS` | `L64-L66` | `10` / `10` / `50` | `10` / `10` / `50` | `= vanilla` |
| `NCombat` | `KNIGHT_TOUGHNESS_PER_PROWESS` | `L67` | `7` | `10` | Cavaleiros -30% resistência |
| `NCombat` | `UNRAISED_LEVY_REGIMENTS_SPEED` | `L68` | `5.0` | `40.0` | Gathering de exércitos 8x mais lento |
| `NCombat` | `ADVANTAGE_DAMAGE_SCALING_FACTOR` | `L69` | `8` | `5` | Vantagem tática mais letal |
| `NCombat` | `COMBAT_ROLL_DAYS` / `COMMANDER_MAX_ROLL` | `L70-L71` | `15` / `50` | `3` / `10` | Rolagens a cada 15d com dado 0–50 (alta variância!) |
| `NPathFinding` | `EMBARK_COST` / `DISEMBARK_COST` | `L75-L76` | `45` / `15` | `30` / `10` | Penalidade de pathfinding marítimo +50% |
| `NPlayer` | `MIN_PATH_COST_SAVINGS_TO_CONSIDER_WATER_PATH` | `L80` | `60` | `45` | Evita rotas marítimas curtas |
| `NCharacterOpinion` | `CONCUBINE` | `L85` | `5` | `0` | Concubina +5 opinião |
| `NCharacterOpinion` | `SAME_TRAIT` / `OPPOSITE_TRAIT` | `L87-L88` | `10` / `-10` | `5` / `-5` | Polaridade de traços dobrada |
| `NCharacterOpinion` | `PIOUS` / `PRESTIGIOUS` | `L90`, `L92` | `{-10..-5..30}` / `{-10..20}` | `{-10..0..75}` / `{-10..30}` | Teto de opinião por piedade/prestígio cortado |
| `NCharacterOpinion` | `OFFENSIVE_WAR_PENALTY_PER_MONTH` / `DECAY` | `L94-L95` | `1` / `0.5` | `0.5` / `0.5` | Guerra ofensiva penaliza 2x mais rápido |
| `NCharacterOpinion` | `COUNT_LIEGE_HOLDS_MY_DUCHY` | `L97` | `-30` | `-25` | — |
| `NCharacterOpinion` | `PREDECESSOR_OPINION_SCALE_POSITIVE` / `NEGATIVE` | `L99-L100` | `0.3` / `0.6` | `0.25` / `0.5` | Memória de antecessor +20% |
| `NCharacterOpinion` | `TOO_MANY_DUCHIES_OPINION` | `L101` | `-50` | `-15` | Excesso de ducados altamente punitivo |
| `NDomain` | `ABOVE_LIMIT_TAX_INCOME_PENALTY` / `LEVY_PENALTY` | `L105-L106` | `0.33` / `0.33` | `0.2` / `0.2` | Acima do limite pune 33% por condado extra |
| `NDomain` | `TAX_AT_ZERO_COUNTY_CONTROL` | `L109` | `0.33` | *(não redefinido/ausente)* | Base mínima de imposto em control 0 |
| `NDomain` | `LEVIES_AT_MAX_COUNTY_DEVELOPMENT` / `TAX_AT_MAX_...` | `L110-L111` | `0.66` / `0.25` | *(não listado em `00_defines`)* | Teto de bônus em dev 100 |
| `NArmy` | `MOVEMENT_SPEED_RETREAT` / `MOVEMENT_SPEED` | `L115-L116` | `3` / `2` | `4.5` / `3` | Exércitos 33% mais lentos em terra |
| `NArmy` | `REGIMENT_MONTHLY_REINFORCE_SPEED` / `MAA_...` | `L118-L119` | `0.02` / `0.05` | `0.03` / `0.1` | Reforço mensal de levies (-33%) e MaA (-50%) |
| `NCounty` | `COUNTY_CONTROL_LOSS_ON_HOSTILE_OWNER_CHANGE` | `L123` | `25` | `20` | — |
| `NRoyalCourt` | `MIN_MONTHS_BETWEEN_COURT_EVENTS` / `RANDOM_...` / `ABSENT` | `L127-L130` | `96` / `32` / `120` | `48` / `16` / `100` | Eventos da Corte Real 2x menos frequentes |
| `NInventory` | `ARTIFACT_DURABILITY_DECAY_DISPLAY` | `L134` | `1.0` | `0.0` | Artefatos em exibição sofrem decaimento anual |
| `NInventory` | `ARTIFACT_THRESHOLD_MASTERWORK` / `FAMED` / `ILLUSTRIOUS` | `L137-L139` | `100` / `150` / `200` | `50` / `130` / `180` | Qualidade mínima elevada |
| `NTravel` | `TRAVEL_DANGER_MINIMUM` / `DANGER_TYPE_SCORES` | `L143`, `L145` | `10` / `{ 10 85 ... }` | `1` / `{ 1 85 ... }` | Perigo mínimo de viagem 10x maior |
| `NMercenary` | `LEVIES` (`L160`) + segundo bloco `MIN_HIRE_MONTHS` (`L178`), `MAX_HIRE_MONTHS` (`L179`), `ALLOWED_DEBT_MONTHS` (`L181`) | `L159-L181` | `{300 600 900}` / `12` / `120` / `36` | `{400 800 1200}` / `11` / `108` / `24` | Seção `NMercenary` repetida (`L159` e `L177`) |
| `NTitle` | `CREATE_TITLE_MIN_COST_FACTOR` | `L164` | `0.2` | `0.2` | `= vanilla` (anti-MIV) |
| `NOldAge` | `LOWER_PROWESS_START_AGE` / `MAX_CHANCE` / `FACTOR` | `L169-L173` | `40` / `0.90` / `0.15` | `45` / `0.75` / `0.1` | Perda de prowess começa aos 40 anos e é mais severa |
| `NScheme` | `CONTRACT_SCHEME_MAX_SUCCESS_CHANCE` | `L185` | `95` | `100` | Contratos têm 5% mínimo de falha |

*(Demais chaves idênticas presentes no arquivo: `STEWARDSHIP_SKILL_FOR_DOMAIN_LIMIT_INCREASE = 200` `L108`, `ABOVE_LIMIT_MAX_TAX_INCOME_PENALTY = 1` `L107`, `OFFENSIVE_WAR_PENALTY_DECAY_PER_MONTH = 0.5` `L95`, `MOVEMENT_SPEED_BONUS_FRIENDLY_AREA = 0.2` `L117`, `MAX_NUM_PENDING_COURT_EVENTS = 3` `L129`, `LOWER_PROWESS_BASE_CHANCE = 0.1` `L170`, `LOWER_PROWESS_YEARLY_INCREASE = 0.015` `L171`.)*

---

## 4. Defines de IA (`common/defines/ai/zzzz_darkages_ai.txt`)

| Seção | Chave | Linha | Dark Ages | Vanilla `1.21` | Efeito na IA |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `NAI` | `MARRIAGE_MALE_DESPERATION_AGE` | `L2` | `40` | `25` | Homens da IA aceitam casamentos piores só após os 40 anos |
| `NAI` | `MARRIAGE_FEMALE_DESPERATION_AGE` | `L3` | `30` | `25` | Mulheres da IA após os 30 anos |
| `NAI` | `MARRIAGE_DESPERATION_AGE_MULTIPLIER` | `L4` | `75` | `50` | Peso da idade desesperada +50% |
| `NAI` | `MIN_PATH_COST_TO_CONSIDER_WATER_PATH` | `L5` | `130` | `120` | Evita embarques curtos (`#Cardolan`) |
| `NAI` | `MIN_PATH_COST_SAVINGS_TO_CONSIDER_WATER_PATH` | `L6` | `100` | `65` | Exige economia >=100 dias de viagem marítima |
| `NAI` | `AI_BASE_WAR_CHANCE` | `L7` | `0.6` | `1` | Chance base de guerra reduzida em 40% |
| `NAI` | `AI_WAR_BASE_COOLDOWN` | `L8` | `1095` | `50` | Cooldown mínimo de **3 anos** entre guerras da IA |
| `NAI` | `DESIRED_WAR_SIDE_POWER` | `L9` | `2.5` | `1.25` | Só ataca com ~2.5x vantagem esperada; chama mais aliados |
| `NAI` | `MAX_NUMBER_OF_COURTS_TO_SEARCH_FOR_SPOUSES` | `L10` | `{ 0 0 64 64 64 64 64 }` | `{ 0 0 8 16 32 32 32 }` | Busca casamentos nobres em até 64 cortes (reduz casamentos lowborn) |
| `NAI` | `MAX_NUMBER_OF_SPOUSE_CANDIDATES` | `L20` | `{ 0 0 64 64 64 64 64 }` | `{ 0 0 4 8 16 32 64 }` | Avalia até 64 candidatos por tier (exceto barão/sem-terra) |
| `NAI` | `NORMAL_SUB_REGIMENTS_PER_SIEGE_SUB_REGIMENT` | `L35` | `3` | `5` | IA constrói mais armas de cerco proporcionalmente |
| `NAI` | `SUBTRACT_NORMAL_SUB_REGIMENTS_FOR_SIEGE_PURPOSES` | `L44` | `2` | `3` | — |
| `NActivity` | `ACTIVITY_SCORE_THRESHOLD` | `L53` | `40` | `20` | IA precisa de pontuação dobrada para sediar atividades |
