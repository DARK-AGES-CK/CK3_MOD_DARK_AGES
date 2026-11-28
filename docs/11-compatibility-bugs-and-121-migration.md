[← Voltar ao Índice](INDEX.md)

# 11 — Compatibilidade, Bugs Conhecidos e Migração `1.20 -> 1.21 (Florin)`

> **Escopo:** Inventário consolidado de bugs confirmados no script/GUI do mod, código morto (`dead code`), definições duplicadas, regras de compatibilidade com outros mods e plano priorizado de portabilidade do Dark Ages (`1.20.1.2`) para o CK3 instalado (`1.21.0.3 Florin`).
> **Alvo do mod:** Dark Ages `3.62 (13/11/2026)` para CK3 `1.20.1.2`.

---

## 1. Bugs & Defeitos Verificados no Mod

### 1.1 Erros Sintáticos / Quebra Silenciosa de Execução

| Severidade | Local Exato | Problema | Impacto / Correção Recomendada |
| :--- | :--- | :--- | :--- |
| **Alta** | `events/darkages_legitimacy.txt:L9` | `darkages_legitimacy.01 = = {` (sinal `=` duplicado) | Quebra o parser do evento `.01` (manutenção anual de legitimidade chamada por `darkages_legitimacy_maintenance_player`). Trocar `= =` por `=` |
| **Média** | `gui/titleformatting.gui:L13` | `format == "color:{0.4,0.61,0.3}"` no bloco `tier1` (Count) | Operador `==` inválido em definição de formato de texto UI; trocar por `format =` |
| **Alta** | `events/darkages_piety.txt:L476` vs `L1486` | `.02` chama `id = darkages_piety.6`, mas o arquivo define `darkages_piety.06` (`<-NONE`) | Ramo de resposta nunca dispara `darkages_piety.06`; alinhar ID para `darkages_piety.06` |
| **Alta** | `events/darkages_piracy.txt:L966,L978` vs `L1028,L1072` | `.06` (`optb`) chama `darkages_piracy.7` e `darkages_piracy.8`, mas os definidos são `.07` e `.08` | Dois desfechos de motim nunca disparam; corrigir chamadas para `.07` e `.08` |
| **Alta** | `events/darkages_guardian_changes_culture_religion.txt:L192,L196` vs `L203` | `.03` chama `darkages_guardian_changes_culture_religion.04`, mas o bloco em `L203` chama-se `*.4` | Notificação de mudança de fé do protegido nunca abre; corrigir `L203` para `.04` |
| **Alta** | `events/darkages_more_illnesses.txt:L354` vs `L480` | `.03` chama `darkages_more_illnesses.05`, mas o bloco em `L480` chama-se `*.5` | Ramo letal nunca dispara (`title` em `L441`/`L482` também referencia `*.01.4`/`*.01.5`) |
| **Média** | `common/on_action/darkages_primary_on_actions.txt:L1722-L1734` | Bloco `darkages_herd_complications` nunca é referenciado em pulsos **e** checa `darkages_herd_control_activated` (opção inexistente; correta é `darkages_herd_control_enabled`) | Código inoperante duplicado de `darkages_zud_complications`; corrigir opção ou remover |
| **Baixa** | `events/darkages_check_development.txt:L30,L90` | Faixa `darkages_development_10` exige `development_level > 9` e `development_level < 19`, enquanto a faixa `_20` exige `> 19` | Condados exatamente com `development_level = 19` ficam fora de ambas as faixas |

### 1.2 Código Morto (`Dead Code`) & Sobras

| Item | Local Exato | Observação |
| :--- | :--- | :--- |
| `darkages_battlefield_mastery.01` (`L4-L37`), `.02` (`L41-L75`) | `events/darkages_battlefield_mastery.txt` | Nenhum `on_action` ou evento os chama (`<-NONE`); apenas `.03` é chamado por `darkages_remove_battlefield_mastery` |
| `darkages_sexuality.02` (`L40-L86`) | `events/darkages_sexuality.txt` | Evento oculto sem nenhum disparador no mod (`<-NONE`) |
| `darkages_landless_medley.54` (`L15888-L16153`) | `events/darkages_landless_medley.txt` | *A Tempting Offer* (`darkages_poor_negotiator`) nunca entra no `random_events` do `on_action` (`<-NONE`) |
| `New Documento de Texto.txt` (`0B`) | `localization/english/replace/New Documento de Texto.txt` | Arquivo vazio esquecido durante edição |

### 1.3 Definições Duplicadas (Última Sobrescreve a Primeira)

- `common/defines/darkages_defines.txt`:
  - `NCharacter.MONTHLY_INFLUENCE_GAIN_ALLIED_TO_HOUSE_HEAD`: `L29` (`0.25`) sobrescrita por `L33` (`0.5`).
  - `NCharacter.MONTHLY_INFLUENCE_GAIN_BEING_GOVERNOR`: `L30` (`0.5`) repetida em `L34` (`0.5`).
  - Seção `NMercenary` aberta duas vezes (`L159` e `L177`).
- `common/modifiers/darkages_county_modifiers.txt`: `darkages_county_merc_traders` em `L421-L427` (`-5 op`, `-0.1 dev/decline`) sobrescrito em `L429-L433` (`-20 op`).
- `common/opinion_modifiers/darkages_opinions.txt`: `darkages_opinion_relieved` em `L277-L282` (`opinion = 10`) sobrescrito em `L323-L328` (`opinion = 15`).

---

## 2. Compatibilidade com Outros Mods & Ordem de Carga

- **Prioridade defensiva do mod**:
  - `common/defines/ai/zzzz_darkages_ai.txt` e `common/character_interactions/zzzzzzzzzz_Dark_Ages_character_interactions.txt` forçam carregamento posterior.
  - `common/defines/darkages_defines.txt` declara explicitamente várias chaves com valores vanilla (`NWar`, `NTitle.CREATE_TITLE_MIN_COST_FACTOR`, `NSkills`) para anular alterações do mod **More Interactive Vassals (MIV)**.
- **Stubs de interoperabilidade**:
  - `common/traits/darkages_traits.txt` inclui traços dummy/compat de **AGOT** (`dragon`, `nightswatch`, `deserter`) e **Sappho's Daughter** (`return_to_hell`).
  - `common/modifiers/07_ep3_modifiers.txt` e `00_court_position_values.txt` contêm adaptações para manter comportamento anterior ao patch `1.21`.
- **Arquivos de maior risco de conflito com outros mods de overhaul**:
  - `common/on_action/` (`darkages_primary_on_actions.txt` anexa aos 6 pulsos globais; `marriage_concubinage.txt`, `stress_on_actions.txt`, `travel_on_actions.txt` e `ep2_*` sobrescrevem vanilla inteiro).
  - `common/buildings/` (`10` arquivos contando os relocados), `common/men_at_arms_types/` (`10` arquivos), `common/script_values/` (`20` arquivos incluindo `00_basic_values.txt` e `01_dynamic_values.txt`), `common/governments/00_government_types.txt`, `common/laws/00_realm_laws.txt`, `common/traits/00_traits.txt`, `localization/english/replace/culture_titles_l_english.yml`.

---

## 3. Guia de Migração `1.20.1.2 -> 1.21.0.3 (Florin)`

> [!TIP]
> **Documento expandido disponível:** Consulte **[12 — Auditoria de Conflitos, Plano de Atualização e Balanceamento (`1.21.0.3 Florin`)](12-update-plan-and-conflicts-121.md)** para o inventário completo contra *Silk and Silver* (`EP5`) e *By God Alone* (`CE3`), linhas exatas nos scripts `darkages_*`, roteiro em 5 fases e propostas de ajuste de jogabilidade.

O CK3 `1.21.0.3 (Florin)` introduziu o governo **Mercante (`merchant_government`)**, **Prosperidade (`prosperity_*`)** substituindo/separando desenvolvimento em diversos contextos, **Bens Comerciais (`trade_good_*`)**, **Distritos** e nova organização de pastas para construções. Nos diffs `1.21 vs 1.20`, blocos removidos contendo esses termos representam **drift de versão**, não remoções propositais do Dark Ages.

### Checklist Priorizado para Atualizar o Mod à Versão `1.21.0.3`

| Prioridade | Categoria / Arquivos Alvo | Ação Necessária no Port para `1.21` |
| :--- | :--- | :--- |
| **P0 — Estrutural Crítico (Buildings)** | `common/buildings/00_special_buildings.txt` (`+1850/-6275`, `-155KB`), `ccp3_special_buildings.txt`, `00_legendary_buildings.txt` | **Reorganizar pasta**: no `1.21` esses 3 arquivos vivem em `common/buildings/special_buildings/`. Mantê-los soltos na raiz `common/buildings/` duplica edifícios ou quebra referências |
| **P0 — Substituídos no `1.21` (Buildings)** | `common/buildings/00_standard_economy_buildings.txt` (`10.550L`), `00_tribal_buildings.txt` (`1.552L`), `00_admin_buildings.txt` (`480L`), `00_duchy_capital_buildings.txt` (`-50KB`), `tgp_great_project_buildings.txt` (`-20KB`), `00_building_values.txt` (`-51KB`) | Migrar apenas os ajustes do mod (`#Darkages`, custos, slots de `tribe_02`, nerfs de `legendary_statue`) sobre os novos arquivos de **distritos** e edifícios do `1.21`, removendo os 3 arquivos legados `1.20` |
| **P1 — Drift Pesado em Core Gameplay** | `00_government_types.txt`, `00_realm_laws.txt`, `00_steward_tasks.txt`, `00_court_chaplain_tasks.txt`, `00_epidemics.txt`, `00_house_unities.txt`, `00_late_medieval_innovations.txt`, `00_societal_traditions.txt`, `00_court_position_values.txt`, `00_scheme_values.txt`, `travel_on_actions.txt`, `00_activity_effects.txt`, `00_wanderer_lifestyle_effects.txt`, `00_basic_modifiers.txt`, `00_perk_modifiers.txt`, `00_estate_buildings.txt` | Refazer diff a partir do `1.21` limpo e reaplicar somente os hunks intencionais marcados (`#Darkages`, redução de ganhos de prestígio, valores `darkages_cpc_*`, penalidades `control`/custo), restaurando blocos `merchant_government`, `prosperity_*`, `trade_good_*` e `gdp_*` do `1.21` |
| **P1 — Sintaxe & Triggers Depreciados `1.20 -> 1.21`** | `camp_party.txt`, `bp1_house_feud.txt`, `bp1_yearly.txt`, `bp1_dan_events.txt`, `00_character_interactions.txt`, `00_dynast_interactions.txt`, `00_religious_interactions.txt`, `03_dlc_fp3_scripted_effects.txt` | Atualizar `has_ep3_dlc_trigger` -> `has_playable_adventurer_dlc_trigger`; `add_clan_unity_interaction_effect` -> `add_house_unity_interaction_effect`; `set_relation_rival` / `set_relation_nemesis` vs `*_effect` conforme assinatura `1.21`; `county_opinion_add` -> `popular_opinion_add` onde o `1.21` exige; `monthly_county_control_growth_*` -> `monthly_control_change_when_below_baseline_*` nos arquivos migrados |
| **P2 — Limpeza & Men-at-Arms** | `common/men_at_arms_types/*.txt` (`10` arquivos), `00_cultural_maa_types.txt`, `00_maa_types.txt`, `10_tgp_maa_types.txt`, `coronation.txt`, `debate.txt`, `ecumenical_council.txt` | Manter redução de `stack` pela metade nos arquivos do `1.21` restaurando `control_value` e novos regimentos `1.21`; atualizar `darkages.mod` (`supported_version="1.21.*"` após portar) |
