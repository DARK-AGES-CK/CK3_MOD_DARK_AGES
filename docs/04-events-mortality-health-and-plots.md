[← Voltar ao Índice](INDEX.md)

# 04 — Eventos Customizados: Mortalidade, Saúde, Stress, Dread e Tramas

> **Escopo:** `31` dos `105` arquivos em `darkages/events/darkages_*.txt` cobrindo o sistema de assassinatos (`Murder System`), doenças e ferimentos, infertilidade, stress/loucura, *Complex Dread*, espionagem e inimigos.
> **Alvo do mod:** Dark Ages `3.62 (13/11/2026)` para CK3 `1.20.1.2`.

---

## 1. Sistema de Assassinatos & Avisos do Spymaster (13 arquivos)

Disparados pelo grupo `da_death_events` (`random_yearly_playable_pulse`, `events_compact` / [01 - Arquitetura e Pulsos](01-architecture-and-pulses.md)) e `darkages_landless_death`, com prevenção ou mitigação por bom Spymaster (`da_spymaster_warnings`), até 2 Guarda-Costas (`bodyguard_court_position`), *Grace Period*, *Purge* e pelas regras `darkages_murders_rule` e `darkages_murder_warnings_rule`.

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos / Disparadores | Eventos & Mecânica Principal |
| :--- | :--- | :--- | :--- |
| `darkages_bad_traits_courtier.txt` | `darkages_bad_traits_courtier` (`L658` / `2`) | `da_death_events`, `da_spymaster_warnings` | `.01` (4 opt, `death_murder` por cortesão com maus traços); `.02` aviso do Spymaster |
| `darkages_control_brings_death.txt` | `darkages_control_brings_death` (`L1718` / `4`) | `da_death_events`, `da_spymaster_warnings` | `.01/.02` (5 opt, `death_attacked` em condados de baixo controle/opinião); `.03/.04` avisos sutis |
| `darkages_culture_change_brings_death.txt` | `darkages_culture_change_brings_death` (`L374` / `1`) | `da_death_events` | `.01` (4 opt): fanático cultural reage à tarefa de conversão cultural |
| `darkages_depression_brings_death.txt` | `darkages_depression_brings_death` (`L177` / `1`) | `da_death_events`, `darkages_landless_death` | `.01` (`death_suicide` / `+infirm` por depressão severa) |
| `darkages_dread_brings_death.txt` | `darkages_dread_brings_death` (`L879` / `4`) | `da_death_events`, `da_spymaster_warnings` | `.01` (*Dread Brings Death*), `.02` (*Tyranny Brings Death*), `.03/.04` avisos |
| `darkages_fabricate_claim_brings_death.txt` | `darkages_fabricate_claim_brings_death` (`L1758` / `1`) | `da_death_events` | `.01` (13 opt, `death_murder`) ao fabricar reivindicações contra alvos |
| `darkages_landless_murders.txt` | `darkages_landless_murders` (`L2619` / `5`) | `darkages_landless_death` | `.01` geral; `.02` *Rival's Revenge*; `.03` *Nemesis' Revenge*; `.04` Dread; `.05` Tainted Personality |
| `darkages_lunacy_possessed_brings_death.txt` | `darkages_lunacy_brings_death` (`L967` / `2`) | `da_death_events`, `darkages_landless_death` | `.01` (`death_suicide` / ferimentos); `.02` ataque por cortesão lunático/possuído (`death_murder_known`) |
| `darkages_prison_bring_death.txt` | `darkages_prison_brings_death` (`L213` / `1`) | `da_death_events` | `.01`: morte em prisão (`darkages_death_prison`) |
| `darkages_relation_brings_death.txt` | `darkages_relation_brings_death` (`L1087` / `2`) | `da_death_events`, `da_spymaster_warnings` | `.01` ameaça estrangeira (`death_murder_known`, `death_attacked`); `.02` aviso |
| `darkages_religious_change_brings_death.txt` | `darkages_religious_change_brings_death` (`L1753` / `1`) | `da_death_events` | `.01` (13 opt, `death_murder`): fanático religioso reage à conversão de condado |
| `darkages_rival_brings_death.txt` | `darkages_rivals_bring_death` (`L1691` / `3`) | `da_death_events`, `da_spymaster_warnings` | `.01` *Rival's Revenge*; `.03` *Nemesis' Revenge*; `.02` aviso do Spymaster |
| `darkages_traits_bring_death.txt` | `darkages_traits_bring_death` (`L772` / `2`) | `da_death_events`, `da_spymaster_warnings` | `.01` *Popular Revenge* (6 opt, `death_attacked`); `.02` aviso |

> **Nota cruzada:** `events/darkages_ruthless_taxation.txt` (`.08`, documentado em [05 - Reino e Economia](05-events-realm-council-and-economy.md)) também dispara via `da_death_events` com causa `darkages_death_trampled`.

---

## 2. Saúde, Doenças, Ferimentos e Infertilidade (5 arquivos)

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Detalhes |
| :--- | :--- | :--- | :--- |
| `darkages_diseases_bring_death.txt` | `darkages_diseases_bring_death` (`L838` / `10`) | `da_diseases_1` (yearly everyone) & `da_diseases_2` (quarterly playable) | Morte súbita por peste bubônica (`.01`), varíola (`.02`), tifo (`.03`), câncer (`.04`), pneumonia (`.05`), tuberculose (`.06`), lepra (`.07`), gota (`.08`), grande varíola (`.09`), doença estranha (`.10`) |
| `darkages_more_illnesses.txt` | `darkages_more_illnesses` (`L518` / `5`) | `darkages_more_illnesses_on_action` | `.01` (`+ill`) -> `.02` cura / `.03` agrava (`pneumonic/leper/consumption/cancer`) -> `.04` melhora / `.5` morte. **BUG**: `.03` (`L354`) chama `darkages_more_illnesses.05`, mas o evento em `L480` chama-se `darkages_more_illnesses.5` |
| `darkages_sickly_child_dies.txt` | `darkages_sickly_child_dies` (`L112` / `2`) | `da_diseases_1` | `.02` (`death_sickly`, reduzido por `darkages_children_mortality_reduced`) -> `.01` notificação ao pai |
| `darkages_wound_recovery.txt` | `darkages_wound_recovery` (`L348` / `1`) | `darkages_wound_consequences` (quarterly + yearly) | `.01`: recuperação arriscada podendo gerar `scarred`, `maimed` ou `death_wounds` |
| `darkages_infertility.txt` | `darkages_infertility` (`L274` / `5`) | `darkages_fertility_chance`, `darkages_apply_infertile`, `on_marriage`/`on_concubinage`, `on_birth_child` | `.01` aplica marcador `darkages_barren2`; `.02` aplica `darkages_barren1` (`-10` fertilidade em ~5%); `.03` revela `infertile`; `.04` -> `.05` `impotent` pós-parto |

---

## 3. Stress, Loucura e Manutenção Psicológica (5 arquivos)

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Detalhes |
| :--- | :--- | :--- | :--- |
| `darkages_ai_stress_fix.txt` | `darkages_ai_stress_fix` (`L140` / `2`) | `darkages_ai_stress_fix`, `_traits` (ocultos) | Regula acúmulo de stress e coping traits na IA |
| `darkages_genius_lunacy_fix.txt` | `darkages_genius_lunacy_fix` (`L52` / `1`) | `darkages_genius_lunatic_fix_on_action` (oculto) | Previne/corrige inconsistências de `lunatic` com gênio |
| `darkages_lunacy_effects.txt` | `darkages_lunacy_effects` (`L504` / `6`) | `da_lunacy_effects_on_action`, `da_malnourishment_on_action` | `.01` doar posses; `.02` apreender caravana; `.03` `+celibate`; `.04` perda opinião; `.05` `+weak`; `.06` `extreme_malnourishment` (`-2.75 health`) |
| `darkages_stress_lunatic.txt` | `darkages_stress_lunacy` (`L262` / `2`) | `on_stress_level_1..3` (`stress_on_actions.txt`), `darkages_high_stress` | `.01`: 5% chance de AVC/morte (`death_stress` / `+infirm`) com regra `darkages_dangerous_stress_thresholds_yes`; `.02` (`>99 stress`): risco de `lunatic_1`, `depressed_1`, `infirm` |
| `darkages_stress_reduction_player.txt` | `darkages_stress_reduction_player` (`L129` / `2`) | `darkages_stress_reduction_player_character`, `darkages_startup.01` | `.01` (oculto): alívio passivo trimestral de stress em paz para jogador; `.02` explicação no tutorial |

---

## 4. Complex Dread, Harsh Rule, Purge, Inimigos, Spymaster e Hooks (8 arquivos)

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Detalhes |
| :--- | :--- | :--- | :--- |
| `darkages_dread.txt` | `darkages_dread` (`L3637` / `8`) | `darkages_onaction_medley_2` | `.01` mercados; `.02` briga no conselho (`darkages_dilettante`); `.03->.04/.05` assassinato por respeito (`death_murder`); `.06` justiça local; `.07->.08` execução (`death_execution`) e vingança (`death_murder`) |
| `darkages_dread_opinion.txt` | `darkages_dread_opinion` (`L189` / `1`) | `quarterly_playable_pulse`, `random_yearly_playable_pulse` | `.01` (oculto, regra `darkages_complex_dread_active`): sincroniza desgaste de opinião por Dread |
| `darkages_dread_positive_character_interaction.txt` | `darkages_dread_positive_character_interaction` (`L1417` / `12`) | `enforce_interaction_darkages` ("Intimidate") | `.01` disputa de vontade; ramifica em sucessos/falhas `.02..12` (ouro, prestígio, influência, piedade, renome, opinião) |
| `darkages_harsh_rule.txt` | `darkages_harsh_rule` (`L185` / `4`) | Pulsos trimestral/anual, `on_death` | `.01/.03/.04/.05` (ocultos): mantêm Dread >= 20, controle/opinião `darkages_opinion_county_harsh_rule`, stress anual e limpeza pós-morte |
| `darkages_purge.txt` | `darkages_purge` (`L617` / `2`) | `darkages_enforce_a_purge_decision` | `.01` execuções da purga (`kinslayer_2/3`, `darkages_death_purge`); `.02` tentativa de vingança (`death_attacked`) |
| `darkages_spymaster.txt` | `darkages_spymaster` (`L5026` / `22`) | `medley_1`, `darkages_framed_player` | `.01->.02..04` agente queimado; `.05->.06/.07` prisão e confissão (`darkages_powerful_spy_network_defeated` / `failed_interrogation`); `.13->.08->.09..12` resgate de parente (`darkages_hero`); `.14` segurança interna; `.15->.16/.17` & `.18->.19..21` armação (`darkages_framed`); `.22` recrutamento |
| `darkages_enemies.txt` | `darkages_enemies` (`L1779` / `5`) | `darkages_onaction_medley_3` | `.01` boatos; `.02` assalto; `.03` calúnia provincial (`darkages_opinion_county_enemy`); `.04` intriga religiosa; `.05` difamação cara |
| `darkages_hooks.txt` | `darkages_hooks` (`L770` / `4`) | `darkages_onaction_hooks` | `.01..03` cobrança de favores políticos/públicos/religiosos (`+disloyal`, renome/prestígio/piedade); `.04` perdão magnânimo |
