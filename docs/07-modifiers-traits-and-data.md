[← Voltar ao Índice](INDEX.md)

# 07 — Modificadores, Traços, Opiniões e Templates de Dados

> **Escopo:** Catálogos estáticos em `darkages/common/`: traços (`darkages_traits.txt`), modificadores de personagem (`159`), condado (`100`), regras (`15`), infertilidade (`2`), herdeiro (`1`), khan (`1`), desnutrição (`1`), opiniões (`65`), causas de morte (`6`), apelidos (`5`), templates de geração de personagens (`15` em `darkages_char_gen.txt`), triggers (`5`) e `script_values`.
> **Alvo do mod:** Dark Ages `3.62 (13/11/2026)` para CK3 `1.20.1.2`.

---

## 1. Alertas de Integridade nos Dados

1. **Duplicata em `common/modifiers/darkages_county_modifiers.txt`**: `darkages_county_merc_traders` aparece duas vezes com valores distintos — `L421-L427` (`county_opinion_add = -5`, `development_growth_factor = -0.1`, `monthly_county_control_decline_add = -0.1`) e `L429-L433` (`county_opinion_add = -20`). O segundo bloco sobrescreve o primeiro em tempo de execução.
2. **Duplicata em `common/opinion_modifiers/darkages_opinions.txt`**: `darkages_opinion_relieved` aparece duas vezes — `L277-L282` (`opinion = 10`, `years = 5`, `decaying = yes`) e `L323-L328` (`opinion = 15`, `years = 5`, `decaying = yes`).
3. **Overrides vanilla incluídos dentro de arquivos `darkages_*`**:
   - `strong_blood` em `darkages_character_modifiers.txt:L68-L73` (`health = 0.25`, `positive_inactive_inheritance_chance = 0.1`, `positive_random_genetic_chance = 0.5`).
   - `the_great_khan_modifier` em `darkages_khan_modifiers.txt:L1-L20` (rebalanceado; também alterado nos arquivos de modifiers vanilla em [08 - Overrides Gameplay](08-vanilla-overrides-gameplay.md)).
4. **Compatibilidade com outros mods (`darkages_traits.txt`)**: inclui stubs/espellhos para AGOT (`dragon`, `nightswatch`, `deserter`) e *Sappho's Daughter* (`return_to_hell`) para evitar erros de log caso eventos do mod chequem esses traços.

---

## 2. Traços (`common/traits/darkages_traits.txt`, 7 entradas)

| Chave | Linhas | Nome / Uso | Modificadores / Notas |
| :--- | :--- | :--- | :--- |
| `darkages_hero` | `L3-L22` | `Hero` | `diplomacy = 1`, `monthly_prestige = 2`, `ruler_designer_cost = 40` |
| `darkages_experienced_politician` | `L24-L46` | `Cunning Politician` | `+1` em todas as 5 skills (`dip/mar/ste/int/lea`), `ruler_designer_cost = 40` |
| `darkages_pirate` | `L48-L71` | `Infamous Pirate` | `martial = 1`, `diplomacy = -1`, `intrigue = 2`, `monthly_prestige = 1`, `monthly_piety = -1`, `shown_in_ruler_designer = no` |
| `dragon` | `L80-L166` | Compat AGOT | Tracks visuais (`owned_dragon`, bound/tamed/wild) |
| `nightswatch` | `L168-L255` | Compat AGOT | `same_opinion = 5`, `dynasty_opinion = 5`, `opposite_opinion = -20`, bloqueia casamento/herança (`can_not_marry`, `inheritance_blocker = all`), `ai_honor = 10` |
| `deserter` | `L257-L281` | Compat AGOT | `category = fame`, `same_opinion = 20`, `general_opinion = -20`, `opposite_opinion = -20`, `monthly_piety_gain_mult = -0.02`, fora do Ruler Designer |
| `return_to_hell` | `L291-L293` | Compat Sappho | Stub (`shown_in_ruler_designer = no`) |

---

## 3. Modificadores de Personagem (`darkages_character_modifiers.txt`, 159 itens)

### 3.1 Grupos Funcionais (sem Burocracia)

| Categoria | Chaves (`ID`) | Linhas | Efeitos Resumidos |
| :--- | :--- | :--- | :--- |
| **Comércio & Pirataria** | `darkages_modifier_trade_route_1..5` | `L13-L41` | `monthly_income_mult`: `+7.5%`, `+12.5%`, `+17.5%`, `+20%`, `+25%` |
| | `darkages_sanction_piracy`, `darkages_raided`, `darkages_fleet_involved`, `darkages_fleet_convert` | `L75-L97` | `-3 piety/mês`; `-17.5% income`; `+10 advantage`; `-50% embarkation_cost_mult` |
| **Finanças & Impostos** | `darkages_tax_plan1..5` | `L172-L200` | `tax_mult`: `+10%`, `+15%`, `+20%`, `+23%`, `+25%` |
| | `darkages_loan_count` / `_duke` / `_king` / `_emperor` | `L254-L280` | Penalidades de prestígio mensal (`-0.5` a `-5`) e renome (`-0.25` a `-2`) |
| | `darkages_raise_taxes` (`L1103-L1107`); `darkages_corrupt1..4` (`L1109-L1139`); `darkages_land_seized` (`L1141-L1149`) | `L1103-L1149` | `+25%` renda; `-1..-4` piety & prestige/mês; `-50` opinião religiosa/papa + `-2 piety/mês` |
| **Focos de Longo Prazo** | `darkages_focus_prestige1..3` (`L346-L374`); `darkages_focus_piety1..3` (`L376-L404`); `darkages_focus_lifestyle1..4` (`L406-L440`); `darkages_focus_people` (`L1210-L1219`) | `L346-L440`, `L1210-L1219` | Prestígio (`+2..+4` + `+10` opinião vassalo/corte); Piedade (`+2..+4` + `+10` mesma fé/papa, `+5` clero); Lifestyle (`+25%..+55% XP`, `+1..3 grandeur`, `+5%..+20% legitimacy`, `+5 vassal_limit`); Peasants (`-25%` dread gain, `+20%` piety mult) |
| **Politica, Conselho & Guerra** | `darkages_manipulated_by_clerics` (`L1-L11`), `darkages_indepth_leadership`, `darkages_attacker_advantage`, `darkages_defender_advantage`, `darkages_battle_mastery` (`L1281-L1285`) | `L1-L66`, `L1281-L1285` | Clerics: `-5` todas skills, `+25%` piety; Leadership: `+10 advantage, +3 martial`; Atk/Def: `+10`; Battle Mastery: `+20 advantage` |
| | `darkages_marshal_guerrilla`, `_levies`, `_martial_focus`, `darkages_lack_of_cohesive_strength` | `L135-L170` | Terreno +5 / velocidade +20%; `+25% levies`; `+3 mar / -1 outras`; `-10 advantage` |
| | `darkages_council_diplomacy..learning` (`+3 skill`); `darkages_vassal_chamber1..2`; `darkages_vassals_levy_improvements1..2` | `L305-L333`, `L525-L565` | Concessões da câmara (`-33%/-25%` ou `-15%/-15%` contribuições, `-2/-1` skills, `+10` vassalos) ou `+60%/+40%` levies |
| **Espionagem, Stress & Outros** | `darkages_dynasty_slandered`, `darkages_regional_meeting`, `darkages_powerful_spy_network_defeated`, `darkages_failed_interrogation`, `darkages_framed`, `darkages_internal_security` | `L43-L132` | `-0.5 renome`; `+12.5%` renda & `+2 dip/mar`; `-25%` esquema inimigo; `-2 dip/-3 int`; `-10 dip/int`; `+3 int / -15%` esquema |
| | `darkages_spiritual_retreat_positive/negative`, `darkages_spouse_angry`, `darkages_spouse_embassy`, `darkages_estates_realm_lost`, `darkages_dilettante`, `darkages_poor_bargain`, `darkages_political_maneuvering`, `darkages_levies_curtailed` | `L202-L344`, `L442-L459` | Bônus/penalidades em todas as skills (`+/-2..4`), renda (`-12.5%/-7.5%`), limite de domínio (`-1`), levies vassalos (`-50%`) |
| | `darkages_resting`, `darkages_bungabunga`, `darkages_stressed`, `darkages_unhappy_servants`, `darkages_modifier_stressfull_situation`, `darkages_modifier_babysitting` | `L282-L303`, `L507-L523`, `L1171-L1190` | Resting: `-50%` stress gain, `-10` todas skills; Bungabunga: `-20%` stress gain, `+25%` loss/fertility |
| | `darkages_low_dip/mar/ste/int/lea` (`L461-L505`); `darkages_weak_leader`, `darkages_impressive_leader`, `darkages_conflicting_followers`, `darkages_plus_dip/mar/ste/int/lea/overall`, `darkages_poor_negotiator` | `L461-L505`, `L1192-L1279` | Liabilities: `-3` nas outras 4 skills; Tuition (landless): `+2` skill ou `+1` geral; Negotiator: `-2 ste, -0.5 pres, -5 op` |
| **Dinastias Favorecidas & Vanilla** | `darkages_m_d_1` (`L1151-L1156`), `darkages_m_d_2` (`L1158-L1169`), `strong_blood` (`L68-L73`) | `L68-L73`, `L1151-L1169` | `+30% fertility` (`_1`); `+30% fertility` & `+3` todas skills (`_2`) |

### 3.2 Sistema `darkages_vassals_bureaucracy_*` (`L567-L1101`, 67 níveis)

Aplicado por `events/darkages_vassal_taxes.txt` (`darkages_vassal_bureaucracy.01`) conforme o número de vassalos:
- **Feudal / Clã / Tribal / Outros** (`darkages_vassals_bureaucracy_1..19`, `L567-L717`): começa em `>= 10` vassalos (`-5% vassal_tax_mult`), progredindo de `-5%` em `-5%` até nível `19` (`>= 105` vassalos = `-95% vassal_tax_mult`).
- **Administrative** (`darkages_vassals_bureaucracy_1_adm..24_adm`, `L719-L909`): começa em `>= 10` vassalos (`-2%`), escalando `-2%` por nível (exceto níveis `23` `-47%` e `24` `-50%` em `>= 135` vassalos).
- **Celestial** (`darkages_vassals_bureaucracy_1_celestial..24_celestial`, `L911-L1101`): começa em `>= 15` vassalos (`-2%`), subindo até `-50%` em `>= 185` vassalos.

---

## 4. Demais Arquivos em `common/modifiers/`

| Arquivo | Modificadores (`linhas`) | Efeitos |
| :--- | :--- | :--- |
| `darkages_game_rules_modifiers.txt` (`15`) | `darkages_base_modifier_33/50/100` (`L1-L23`) | `+33%/+50%/+100% levy_size` e `-20%/-25%/-33% levy_maintenance` |
| | `darkages_gr_vassals_5/10/20` (`L25-L44`) | `+5/+10/+20 vassal_limit` |
| | `darkages_gr_lifestyle_50/100/150/200/250` (`L46-L79`) | `+50%..+250% monthly_lifestyle_xp_gain_mult` |
| | `darkages_easy_mode` (`L81-L90`) | `+1 domain_limit`, `+25% domain_tax_mult/lifestyle_xp/renown/levy_size`, `+1 knight_limit` |
| | `darkages_apocaliptic_mode_ai` (`L92-L104`) | IA: `+10 advantage`, `+50% siege`, `-25% siege_phase_time`, `+1 domain`, `+25% tax/levy`, `+2 knights`, `+50% supply` |
| | `darkages_apocaliptic_mode_player` (`L106-L116`) | Player: `-20 op`, `-1 domain`, `+25% MaA maint/cost`, `-10d` fase esquema hostil inimigo, `+10` chance máx, `+5` growth |
| | `darkages_basic_ai_income` (`L118-L120`) | IA Normal: `+15% domain_tax_mult` |
| `darkages_barren_modifier.txt` (`2`) | `darkages_barren1` (`L1-L5`), `darkages_barren2` (`L6-L9`) | `_barren1`: `fertility = -10` (infertilidade oculta ~5%); `_barren2`: marcador vazio para controle de rolagem |
| `darkages_forge_heir_modifiers.txt` (`1`) | `darkages_questionable_bloodline` (`L1-L4`) | `general_opinion = -20` |
| `darkages_khan_modifiers.txt` (`1`) | `the_great_khan_modifier` (`L1-L20`, vanilla override) | `+30 dread_baseline_add`, `-50% dread decay`, `-75%` esquema hostil inimigo, `+75 vassal_limit`, `+20%` dano/resistência/cerco cavalaria |
| `darkages_lunacy_modifiers.txt` (`1`) | `extreme_malnourishment` (`L1-L4`) | `health = -2.75` |

---

## 5. Modificadores de Condado (`darkages_county_modifiers.txt`, 100 itens)

- **Opinião Popular & Ordem (`L1-L150`)**: `darkages_opinion_county_penalty1..4` (`-25/-35/-50/-75`), `_purge` (`-20 op`, `+0.4` controle), `_harsh_rule` (`-10 op`, `+0.3` controle), `_improve_control` (`+0.66` controle), `_peaceful`/`_abbey` (`+10/+20`), `_religious_*`, `_social_tumults` (`-25 op`, `-0.25` controle, `-20%` imposto/dev), `_bad_harvest` (`-15 op`, `-0.5` controle), `_building_investments` (`-20%` custo construção), `_major_development` (`+40%` dev).
- **Exaustão de Guerra (`L152-L182`)**: `darkages_county_opinion_war_exhaustion1..4` (`-15/-30/-45/-60 op`, `-25% tax_mult`, `-10% dev`).
- **Urbanização (`L184-L235`)**: marcadores `darkages_development_10..90` + `darkages_development_penalty` (`-75% dev_growth`, `-5 op`).
- **Estates & Comércio (`L237-L469`)**: `darkages_county_tax_cut` (`+20 op`, `-50% tax`), `darkages_county_estates_1..8` (`+15%..+25%` controle/imposto/dev/levies), `darkages_opinion_county_bankrupt1..5` (`-10..-30 op`), `darkages_opinion_focus_people1..3`, `darkages_county_trade_local_council_1..6`, `darkages_county_sold_to_slavery` (`-25 op/dev/tax`), `darkages_county_merc_traders` *(duplicado `L421`/`L429`)*, sinergias `darkages_county_mde/ms/ms2` (`+50%` dev/levy/tax).
- **Crises & Ruthless Taxation (`L471-L670`)**: `darkages_county_ordinances` (`+20% tax/levy`), `darkages_province_unimpressed/unprepared/chaotic/unsafe/aimless`, `darkages_neglect`, `darkages_ruthless_taxes` (`-25% dev`), `darkages_county_neg_op_ruth_tax` (`-40 op`, `-0.25` controle), `darkages_rt_investment`, `darkages_improve_life`, `darkages_disaster_relief_1/2`, `darkages_county_streamlined_management`.

---

## 6. Opiniões, Mortes, Apelidos, Triggers, Values e `char_gen`

- **`darkages/common/opinion_modifiers/darkages_opinions.txt` (`65` modificadores)**:
  - **Medo (Complex Dread, `L83-L121`)**: `darkages_opinion_dread_1..10` (`-5` a `-50`, sem timer; limpos anualmente por `darkages_dread_global_pulse`).
  - **Distância Política (`L221-L249`)**: `darkages_opinion_range_1..5` (`-10`, `-25`, `-40`, `-60`, `-75`, duração `2 anos`).
  - **Sociais/Eventos (`L1-L81`, `L123-L219`, `L251-L371`)**: destacam-se `darkages_opinion_despicable_criminal` (`-100` com `imprisonment_reason`, `execute_reason`, `revoke_title_reason`), `darkages_opinion_hate` (`-75`, `25y`), `darkages_opinion_framed` (`-75`, `10y`), `darkages_opinion_contempt`/`_terrified` (`-50`), `darkages_opinion_utterly_loyal` (`+50`), e a duplicata `darkages_opinion_relieved` (`L277: +10` vs `L323: +15`).
- **`darkages/common/deathreasons/darkages_deaths.txt` (`6`)**: `darkages_death_prison`, `darkages_death_heroic`, `darkages_death_purge`, `darkages_death_bandits`, `darkages_death_smuggler`, `darkages_death_trampled` (todos `public_knowledge = yes`, `icon = "death_murder.dds"`).
- **`darkages/common/nicknames/darkages_nicknames.txt` (`5`)**: `darkages_nick_the_champion`, `darkages_nick_the_pirate_king`, `darkages_nick_the_pirate_queen`, `darkages_nick_the_charitable`, `darkages_nick_the_thespian`.
- **`darkages/common/scripted_character_templates/darkages_char_gen.txt` (`15`, `L1-L1639`)**:
  - Especialistas de Conselho (`L1-L508`): `_diplomacy`, `_martial`, `_stewardship`, `_intrigue`, `_learning`.
  - Titulados neutros (`L511-L525`): `_bland_titled_female` (`16–25`), `_bland_titled_male` (`30–40`).
  - Criminosos (`L533-L938`): `_criminal_dip/mar/ste/int/lea` (idade `20–32`, 5% mulher, traço `disloyal`).
  - Adventurer & Tramas (`L947-L1639`): `_starting_follower` (`16–60`), `_lover` (`16–26`), `_runaway` (`23–35`, 25% mulher).
- **`darkages/common/scripted_triggers/darkages_scripted_triggers.txt` (`L1-L72`)**: `darkages_exists_camp_officer_trigger`, `darkages_available_courtier_trigger`, `darkages_available_ruler_trigger`, `darkages_available_mercenary_trigger`, `darkages_is_loaded`.
- **`darkages/common/script_values/darkages_values.txt` (`L1-L54`)**: constantes de stress (`2/5/10/20/40` ganho; `-1/-3/-5/-10/-25` perda) e piedade (`10/20/50/100/250`, + `omega = 500`) para eventos de funeral.
- **`darkages/common/script_values/darkages_inspire_mass_convert_subjects_values.txt` (`L1-L84`)**: contadores de vassalos diretos, indiretos, cortesãos e membros da casa elegíveis a `inspire_conversion_interaction` (excluindo `religiously_protected`).
