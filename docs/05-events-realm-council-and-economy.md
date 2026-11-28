[← Voltar ao Índice](INDEX.md)

# 05 — Eventos Customizados: Reino, Conselho, Guerra e Economia

> **Escopo:** `42` dos `105` arquivos em `darkages/events/darkages_*.txt` cobrindo conselheiros, relação com vassalos, impostos burocráticos, legitimidade/tirania, finanças/comércio/pirataria/urbanização e guerra/treino.
> **Alvo do mod:** Dark Ages `3.62 (13/11/2026)` para CK3 `1.20.1.2`.

---

## 1. Conselho & Dinâmica Interna (6 arquivos)

Os cinco pacotes temáticos do conselho disparam principalmente via `darkages_onaction_medley_1`; problemas internos de conselheiros via `darkages_councillors_negative_opinion` e `medley_3`:

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Detalhes |
| :--- | :--- | :--- | :--- |
| `darkages_chancellor.txt` | `darkages_chancellor` (`L2652` / `18`) | `medley_1` | `.01` propaganda (`darkages_opinion_county_propaganda`); `.02->.03..05` fome (`bad_harvest`, `death_attacked`); `.06->.07..09` gafe diplomática; `.10->.11..14` reunião regional (`darkages_regional_meeting`); `.15->.16/.17` esquemas internos; `.18` recrutamento de estudioso |
| `darkages_steward.txt` | `darkages_steward` (`L2675` / `12`) | `medley_1`, `steward_warning3` | `.01->.02..05` plano de construção (`building_investments`); `.06` planos tributários (`darkages_tax_plan1..5`); `.07->.08` imposto especial (`special_tax_1/2`); `.09` enchente (`major_relief_efforts`); `.10` infraestrutura (`major_development`); `.11` talento; `.12` aviso *Deep Pockets* |
| `darkages_marshal.txt` | `darkages_marshal` (`L1496` / `11`) | `medley_1` | `.01->.02/.03` guerrilha (`darkages_marshal_guerrilla`); `.04->.05/.06` recrutamento (`darkages_marshal_levies`); `.07` foco marcial (`darkages_marshal_martial_focus`); `.08->.09` treino de tropas; `.10` coesão (`lack_of_cohesive_strength`); `.11` talento |
| `darkages_court_chaplain.txt` | `darkages_court_chaplain` (`L1641` / `8`) | `medley_1` | `.01` tutor; `.02` milícia religiosa (`religious_militia`); `.03->.04/.05` retiro espiritual (`spiritual_retreat_positive/negative`); `.06` esmolas (`welfare_network`); `.07` ouro por piedade; `.08` talento |
| `darkages_council.txt` | `darkages_council` (`L2026` / `5`) | `medley_3` | `.01` respeito; `.02` conselheiro talentoso (`+darkages_experienced_politician`); `.03` sinergia (`darkages_council_*`); `.04` debate (`darkages_dilettante`); `.05` lenda |
| `darkages_councillors_negative_opinion.txt` | `darkages_councillors_negative_opinion` (`L1922` / `8`) | `darkages_councillors_negative_op`, `da_spymaster_warnings` | `.01->.02/.03` boatos; `.04` desvio de verba; `.05` reputação; `.06` atrito religioso; `.07` aposta dinástica; `.08` aviso do Spymaster |

---

## 2. Reino, Vassalos, Influência, Tirania & Legitimidade (13 arquivos)

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Detalhes |
| :--- | :--- | :--- | :--- |
| `darkages_vassal_taxes.txt` | `darkages_vassal_bureaucracy` (`L1524` / `1`) | `darkages_vassal_taxes` (`quarterly_playable_pulse`, regra `darkages_vassal_taxes_rule`) | `.01` (oculto): limpa e reaplica `darkages_vassals_bureaucracy_1..19` (`>=10` até `>=105` vassalos, `-5%` a `-95%`), `_1_adm.._24_adm` (`>=10` a `>=135`, `-2%` a `-50%`) ou `_1_celestial.._24_celestial` (`>=15` a `>=185`, `-2%` a `-50%`) |
| `darkages_distance_effects.txt` | `darkages_distance_effects` (`L625` / `1`) | `darkages_vassal_range` (`darkages_vassal_distance_on`) | `.01` (oculto): aplica `darkages_opinion_range_1..5` (`-10` a `-75` opinião) em vassalos distantes da capital |
| `darkages_estates_realm.txt` | `darkages_estates_of_the_realm` (`L780` / `5`) | `estates_of_the_realm_request`, `spymaster_warnings`, decisão `darkages_assemble_estates` | `.01` demanda espontânea (`darkages_county_despondent`); `.02/.03/.04` desfechos dos Estados (`darkages_estates_realm_lost`); `.05` aviso de conspiração |
| `darkages_vassals.txt` | `darkages_vassals` (`L1705` / `7`) | `medley_1`, `medley_2`, `medley_3` | `.01->.02` ganância; `.03` câmara dos vassalos (`darkages_vassal_chamber1/2`); `.04` equilíbrio; `.05->.06` levies (`levy_improvements1/2`, ferimento); `.07` plano econômico (`darkages_vassal_economic_plan`) |
| `darkages_vassals_turn_rivals.txt` | `darkages_vassals_turn_rivals` (`L187` / `1`) | `darkages_vassal_rival` | `.01`: vassalo descontente vira rival |
| `darkages_influence.txt` | `darkages_influence` (`L3870` / `6`) | `darkages_influence_medley`, `_bonus` | `.01..05` disputas de influência política/militar/religiosa em reinos admin/burocráticos; `.99` (oculto) bônus mensal de IA conforme `darkages_influence` |
| `darkages_legitimacy.txt` | `darkages_legitimacy` (`L4759` / `13`) | `darkages_legitimacy_maintenance_player`, `medley_1/2/3` | **BUG sintático**: `.01` em `L9` está escrito `darkages_legitimacy.01 = = {` (deveria ajustar legitimidade anual por traços via `darkages_legitimacy_maintenance_player`). `.02..04` ordenanças/cônjuge/púlpito; `.05..08` validação/desgaste; `.09->.10..13` crônicas históricas |
| `darkages_minor_nobles.txt` | `darkages_minor_nobles` (`L1031` / `11`) | `darkages_minor_nobles` (`3y`) | `.01->.10..17` sorte/azar com nobres menores; `.18/.19` eventos diretos |
| `darkages_tyranny.txt` | `darkages_tyranny` (`L3181` / `5`) | `medley_2` | `.01` imposto solidário; `.02` ordenanças (`darkages_county_ordinances`); `.03` barganha (`poor_bargain`/`political_maneuvering`); `.04` (`levies_curtailed`); `.05` jogo sujo |
| `darkages_alliances.txt` | `darkages_alliances` (`L219` / `2`) | `negotiate_alliance_darkages` | `.02` aliança selada; `.03` fracasso diplomático |
| `darkages_create_alliance_ai.txt` | `darkages_create_alliance` (`L123` / `1`) | `darkages_ai_alliances` (`3y`) | `.01` (oculto): cria alianças estratégicas para IA |
| `darkages_byz_nerf.txt` | `darkages_byz_nerf` (`L193` / `1`) | `darkages_byzantium_nerf` (`5y`, `darkages_AI_Byz_nerf_enabled`) | `.01` (oculto): aplica contrapesos periódicos em `title:e_byzantium` controlado pela IA |
| `darkages_benefits.txt` | `darkages_benefits` (`L83` / `1`) | `five_year_playable_pulse` | `.01` (*The Fruits of Abundance*): distribuição quinquenal de ouro por suserano a vassalos Administrative/Celestial/Mandala/Meritocratic |

---

## 3. Economia, Urbanização, Comércio, Pirataria & Finanças (16 arquivos)

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Detalhes |
| :--- | :--- | :--- | :--- |
| `darkages_check_development.txt` | `darkages_check_development` (`L708` / `3`) | `darkages_infrastructure_uplift_normal`, `_penalty`, `steward_warning1`, `startup.01` | `.01`: cobra taxa de infraestrutura em degraus `10..90` de `development_level` (`darkages_development_10..90`) ou pune (`darkages_development_penalty`). **Bug leve**: faixa inicial `10` checa `development_level < 19` (`L30/L90`) em vez de `<= 19`, criando gap no nível `19`. `.04` (`-1` dev por falta de infra); `.05` tutorial |
| `darkages_bankrupt.txt` | `darkages_bankrupt` (`L988` / `5`) | `darkages_onaction_bankrupt` (`quarterly`) | `.01..05`: penalidades severas por tesouro negativo (prestígio, renome, `darkages_opinion_county_bankrupt1..5`, controle/opinião) |
| `darkages_corruption.txt` | `darkages_corruption` (`L1148` / `11`) | `darkages_corruption_decision`, `darkages_corruption` | `.01->.02..06` escolha de ganho corrupto (ouro/prestígio/piedade/legitimidade/influência); `.07..11` consequências negativas anuais (`hooks`, prestígio, piedade, legitimidade) |
| `darkages_establish_trade_route.txt` | `darkages_establish_trade_route` (`L256` / `6`) | `darkages_establish_trade_route_decision` | `.01` falha; `.02..06` concede `darkages_modifier_trade_route_1..5` (`+7.5%..+25%` renda) |
| `darkages_focus.txt` | `darkages_focus` (`L768` / `2`) | `darkages_onaction_long_term_focus`, `on_death` | `.01` (5 opt): escolhe foco estratégico (`prestige1..3`, `piety1..3`, `lifestyle1..4`, `focus_people`, `opinion_focus_people1..3`); `.02` limpa foco provincial pós-morte |
| `darkages_loans.txt` | `darkages_loans` (`L838` / `7`) | `darkages_loan_dec`, `on_death`, `steward_warning2` | `.01..04` ofertas por tier (Conde `100`, Duque `250`, Rei `500`, Imperador `1000`); `.05` herança da dívida; `.06` cobrança forçada; `.07` lembrete |
| `darkages_piety.txt` | `darkages_piety` (`L4683` / `16`) | `medley_2` | `.01`, `.02->.03..05`, `.07->.08..12`, `.13..16`. **BUG**: `.02` (`L476`) dispara `id = darkages_piety.6`, mas o evento em `L1486` é `darkages_piety.06` (`<-NONE`) |
| `darkages_piracy.txt` | `darkages_piracy` (`L4756` / `31`) | `da_piracy_events`, `quarterly`/`yearly` | Campanha pirata completa (`.01..31`, inclui `+darkages_pirate`, `fleet_involved/convert`, `darkages_raided`, `pressed`). **BUG**: `.06` (`L966/L978`) chama `.7`/`.8`, mas os eventos em `L1028/L1072` são `darkages_piracy.07` e `.08` |
| `darkages_prestige.txt` | `darkages_prestige` (`L2679` / `19`) | `medley_2` | `.01` (4 opt), `.02->.03/.04`, `.05->.06..10->.11` torneio, `.12->.13..15`, `.16->.17..19` exposição (`.18/.19` com `death_execution`) |
| `darkages_prestige_fix.txt` | `darkages_prestige_fix` (`L118` / `1`) | `darkages_prestige_fix_ai` | `.01` (oculto): evita/corrige falência de prestígio da IA |
| `darkages_province_penalties.txt` | `darkages_county_penalty_control` (`L2896` / `2`) | `medley_3` | `.01/.02` (10 opt cada): crises severas de opinião e controle em condados (`darkages_opinion_county_penalty1..4`) |
| `darkages_provinces.txt` | `darkages_provinces` (`L2433` / `7`) | `medley_3` | `.01/.04/.05 -> .02/.03` oportunidades diplomáticas/militares/gestão (`darkages_county_mde/ms/ms2`); `.06` segurança (`local_militia/envy/abandoned`); `.07` defesa (`layered_defence`) |
| `darkages_ruthless_taxation.txt` | `darkages_ruthless_taxation` (`L2085` / `10`) | `darkages_ruthless_taxes`, `_maintenance`, `da_death_events`, `steward_warning4` | `.01..07` efeitos colaterais de impostos extorsivos (`darkages_ruthless_taxes`, `neg_op_ruth_tax`, `rt_investment`); `.08` linchamento (`darkages_death_trampled`); `.09` manutenção; `.10` aviso |
| `darkages_special_contribution.txt` | `darkages_special_contribution` (`L104` / `1`) | `darkages_special_contribution_decision` | `.01`: coleta ouro dos vassalos em troca de tirania/opinião |
| `darkages_trade.txt` | `darkages_trade` (`L3245` / `11`) | `medley_3` | `.01->.02->.03` ou `.04` emboscada (`death_murder`); `.05` conselho local (`trade_local_council_1..6`); `.06->.07..09` viagem longa (`darkages_death_bandits`); `.10` escravidão/ajuda; `.11` feiras (`merc_traders`, `above_traders`, `cruel_traders`) |
| `darkages_treasury_fix.txt` | `darkages_celestial_fix` (`L211` / `4`) | `quarterly_playable_pulse`, `random_yearly_playable_pulse` | `.01..04` (ocultos): controlam acúmulo excessivo de ouro/tesouro em sistemas Celestial/administrativos |

---

## 4. Guerra, Tropas Admin & Treino (7 arquivos)

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Detalhes |
| :--- | :--- | :--- | :--- |
| `darkages_adm_maa_fixes.txt` | `darkages_adm_maa_fixes` (`L392` / `1`) | `darkages_adm_maa` (`on_game_start_after_lobby`) | `.01` (oculto): gera regimentos MaA iniciais (`skoutatoi`, `ayrudzi`, `conrois`, `akritai`, `ballistrai`) se `title:e_byzantium` tiver `< 2` regimentos |
| `darkages_battlefield_mastery.txt` | `darkages_battlefield_mastery` (`L110` / `3`) | `darkages_remove_battlefield_mastery` (`.03` apenas) | `.03` (oculto) remove `darkages_battle_mastery`. **Dead code**: `.01` (concede `darkages_battle_mastery` se `martial >= 21`) e `.02` (remove) têm `<-NONE` — sem gancho que os dispare |
| `darkages_border_raids.txt` | `darkages_border_raids` (`L327` / `5`) | `darkages_plan_border_raid`, `marshal_warning1` | `.01->.03` falha; `.02->.04` sucesso de saque; `.05` aviso do Marechal |
| `darkages_commander_traits_xp.txt` | `darkages_commander_traits_xp` (`L301` / `2`) | `darkages_improve_commander_traits_decision` | `.01` sucesso no aperfeiçoamento tático; `.02` falha |
| `darkages_train_combat.txt` | `darkages_train_combat` (`L585` / `2`) | `darkages_train_combat_decision` | `.01` treino com Blademaster (`lifestyle_blademaster`); `.03` revés (`wounded_1/2`) |
| `darkages_train_knights.txt` | `darkages_train_knights` (`L130` / `1`) | `darkages_train_knights_decision` | `.01`: melhora cavaleiros com `< 21` Prowess com risco de ferimento e `death_training_accident` |
| `darkages_war.txt` | `darkages_war` (`L3487` / `16`) | `da_war_events1/2`, `quarterly`/`yearly`, `increased_stress_aggressive_warfare` | `.01->.02..05` envolvimento marcial; `.06..10` eventos de campanha (`indepth_leadership`, `attacker/defender_advantage`); `.11/.12` exaustão de guerra nos condados (`war_exhaustion1..4`); `.13/.14` lealdade; `.15` traição (`+disloyal`); `.16` stress por guerra ofensiva |
