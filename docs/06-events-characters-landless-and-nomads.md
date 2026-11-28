[← Voltar ao Índice](INDEX.md)

# 06 — Eventos Customizados: Personagens, Traços, Dinastia, Sem-Terra e Nômades

> **Escopo:** `32` dos `105` arquivos em `darkages/events/darkages_*.txt` cobrindo traços de personalidade/genética, baixas perícias (`low_*`), casamentos e sucessão, educação, renome, aventureiros sem terra (`landless`) e nômades. *(Inclui índice para `darkages_startup.txt`, detalhado em [01 - Arquitetura](01-architecture-and-pulses.md)).*
> **Alvo do mod:** Dark Ages `3.62 (13/11/2026)` para CK3 `1.20.1.2`.

---

## 1. Traços, Genética e Limite de Personalidade (10 arquivos)

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Observações |
| :--- | :--- | :--- | :--- |
| `darkages_add_deviant.txt` | `darkages_add_deviant` (`L895` / `4`) | `da_add_deviant`, `da_deviant_sexparty`, `da_deviant_invitation` | Segredos desvios e festas (`darkages_bungabunga`); `.03 -> .04` |
| `darkages_add_shrewd_dull.txt` | `darkages_add_shrewd_dull` (`L528` / `8`) | `da_add_not_genetic_traits` | Concede `shrewd`/`.05`, `dull`/`.06`, `strong`/`.07`, `weak`/`.08` |
| `darkages_add_traits.txt` | `darkages_add_traits` (`L1466` / `3`) | `darkages_fix_traits_minus`, `darkages_fix_traits_plus` | `.01/.02/.03` (ocultos): aplicam limite de 3 traços de personalidade (`darkages_traits_limit_yes`) |
| `darkages_celibacy_loophole.txt` | `darkages_celibacy_loophole` (`L374` / `1`) | `darkages_celibacy_temptation` | `.01`: quebra/tentação de celibato (`darkages_barren2`, stress, traços) |
| `darkages_experienced_politician.txt` | `darkages_experienced_politician` (`L151` / `2`) | `darkages_add_experienced_politician_trait` | `.01 -> .02`: concede traço `darkages_experienced_politician` |
| `darkages_genetic_traits.txt` | `darkages_genetic_traits` (`L2581` / `36`) | `on_birth_child`, `darkages_clear_genetic_flags` | `.01` oculta traços genéticos ao nascer (`darkages_rule_genetics_yes`); `.02..33` revelam gradualmente (`.100` notificação aos pais); `.101` limpa flags; `.1000` fallback `darkages_rule_genetics_no` |
| `darkages_hero.txt` | `darkages_hero` (`L269` / `1`) | `darkages_hero` | `.01` (5 opt): ato heroico concedendo `darkages_hero` ou ferimentos/morte (`darkages_death_heroic`) |
| `darkages_loyal_disloyal.txt` | `darkages_loyal_disloyal` (`L355` / `4`) | `da_add_not_genetic_traits` | `.01 -> .03` (`loyal`); `.02 -> .04` (`disloyal`) |
| `darkages_sexuality.txt` | `darkages_sexuality` (`L86` / `2`) | `darkages_oa_sodomites` | `.01` (oculto) ajusta sexualidade. **Dead code**: `.02` (`L40-L86`) não é chamado em lugar algum (`<-NONE`) |
| `darkages_swap_traits.txt` | `darkages_swap_traits` (`L20301` / `37`) | `darkages_personality_traits_change` | `.01..37`: permite trocar 1 traço de personalidade ao longo da vida (custo de stress) |

---

## 2. Penalidades por Perícia Baixa (`low_*`, 5 arquivos)

Disparados pelo bloco `darkages_low_stats` (`five_year_playable_pulse`). Cada arquivo tem estrutura paralela de 6 eventos: `.01` gafe (relação/prestígio ou piedade), `.02 -> .03` insulto que pode resultar em tentativa de homicídio (`wounded_2` / `death_murder`), `.04` modificador `darkages_low_*` + `darkages_stressed`, `.05` penalidade em condado (`darkages_province_*`) e `.06` briga:

| Arquivo | Namespace (`Linhas` / `#Ev`) | Modificadores Específicos |
| :--- | :--- | :--- |
| `darkages_low_Dip.txt` | `darkages_low_diplomacy` (`L2443` / `6`) | `darkages_low_dip`, `darkages_province_unimpressed` |
| `darkages_low_Mar.txt` | `darkages_low_martial` (`L2477` / `6`) | `darkages_low_mar`, `darkages_province_unprepared` |
| `darkages_low_Ste.txt` | `darkages_low_stewardship` (`L2470` / `6`) | `darkages_low_ste`, `darkages_province_chaotic` |
| `darkages_low_Int.txt` | `darkages_low_intrigue` (`L2455` / `6`) | `darkages_low_int`, `darkages_province_unsafe` |
| `darkages_low_Lea.txt` | `darkages_low_learning` (`L2479` / `6`) | `darkages_low_lea`, `darkages_province_aimless` |

---

## 3. Família, Casamento, Sucessão, Educação, Recrutamento, Dinastia e Startup (14 arquivos)

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Observações |
| :--- | :--- | :--- | :--- |
| `darkages_dynasties.txt` | `darkages_dynasties` (`L101` / `2`) | `darkages_dynasties_uplift`, `on_death` | `.01` aplica `darkages_m_d_1/2`; `.02` transfere marcador de dinastia favorecida ao morrer |
| `darkages_fix_marriages.txt` | `darkages_fix_marriages` (`L141` / `2`) | `darkages_marriage_fix`, `_fix_2` | `.01/.02` (ocultos): incentiva IA a casar melhor evitando lowborn |
| `darkages_forge_heir.txt` | `darkages_forge_heir` (`L2028` / `3`) | `darkages_forge_heir_decision` | `.01` trama -> `.02` falha / `.03` sucesso (`legitimized_bastard`, `darkages_questionable_bloodline`, `darkages_barren2`) |
| `darkages_friends.txt` | `darkages_friends` (`L2039` / `6`) | `darkages_onaction_medley_3` | `.01` talento (`death_vanished`), `.02` ajuda (6 opt), `.03/.04/.05` eventos com amigos, `.06 -> .05` |
| `darkages_guardian_changes_culture_religion.txt` | `darkages_guardian_changes_culture_religion` (`L245` / `4`) | `da_guardians_change_culture_religion` | `.01 -> .02` mudança cultural; `.03 -> .04` fé. **BUG**: `.03` (`L192/L196`) chama `*.04`, mas o evento em `L203` chama-se `darkages_guardian_changes_culture_religion.4` |
| `darkages_higher_education.txt` | `darkages_higher_education` (`L912` / `6`) | `darkages_improve_education_decision` | `.01..05` eventos preparatórios (`darkages_neglect`); `.06` resultado graduando `education_*_2..5` |
| `darkages_less_warfare_women.txt` | `darkages_less_warfare_women` (`L571` / `1`) | `da_less_warfare_women` | `.01` (oculto): converte educação marcial feminina em outras conforme doutrina |
| `darkages_lowborn_spouses.txt` | `darkages_lowborn_spouses` (`L378` / `2`) | `marriage_concubinage.txt` (`on_marriage`, `on_concubinage`) | `.01` penalidade de prestígio/renome/legitimidade por esposa lowborn; `.02` concubinato lowborn |
| `darkages_recruit_character.txt` | `darkages_recruit_character` (`L1660` / `7`) | `darkages_hire_character` | `.01` escolha da área -> `.02..06` candidato 3–5* (ou `.07` Lawless Bounty) |
| `darkages_renown.txt` | `darkages_renown` (`L2457` / `14`) | `darkages_onaction_medley_2` | `.01->.02/.03` chantagem dinástica (`darkages_dynasty_slandered`); `.04`; `.05->.06/.07` (`social_tumults`); `.08->.09/.10`; `.11->.12..14` mecenas poético |
| `darkages_seek_secondary_spouse.txt` | `darkages_seek_secondary_spouse` (`L345` / `2`) | `darkages_seek_secondary_spouse_decision` | `.01/.02`: busca esposa secundária/concubina nobre |
| `darkages_spouse.txt` | `darkages_spouse` (`L1856` / `8`) | `darkages_onaction_medley_2` | `.01->.02/.03` (`darkages_spouse_angry`); `.04..06` (`darkages_opinion_county_reforms`); `.07` embaixada (`darkages_spouse_embassy`); `.08` talento |
| `darkages_spouses_up_age.txt` | `darkages_spouses_up_age` (`L100` / `1`) | `on_marriage` | `.01`: reação/custo social por grande diferença de idade |
| `darkages_startup.txt` | `darkages_startup` (`L693` / `8`) | `darkages_startup` (boot pós-lobby) | `.01` setup global (IA/player, followers, courtiers, barren, grace period) + `.02..08` janelas de boas-vindas ([01 - Arquitetura](01-architecture-and-pulses.md)) |

---

## 4. Aventureiros Sem Terra & Nômades (3 arquivos)

| Arquivo | Namespace (`Linhas` / `#Ev`) | Ganchos | Eventos & Observações |
| :--- | :--- | :--- | :--- |
| `darkages_landless_medley.txt` | `darkages_landless_medley` (`L16153` / `54`) | `darkages_landless_medley` (`random_yearly_playable_pulse`) | Maior arquivo de eventos do mod: `.01->.02..04` teatro; `.05->.06/.07` visita; `.08` assalto; `.09->.10..12` comércio; `.13` desastre em condado; `.14` provisões podres; `.15->.16` vingança; `.17` despedida; `.18` `babysitting`; `.19->.20/.21` duelo; `.22..27` investigação de ladrão; `.28->.29/.30` missão especial (`weak/impressive_leader`); `.31` romance; `.32->.33..36` fugitivo; `.37->.38` treino dos seguidores (`darkages_plus_*`); `.39->.40..42` profeta do fim; `.43->.44..46` recomendação; `.47->.48..50` plano econômico; `.51->.52/.53` despedida. **Dead code**: `.54` (`L15888-L16153`, *A Tempting Offer*, `darkages_poor_negotiator`) tem `<-NONE` |
| `darkages_landless_upkeep.txt` | `darkages_landless_upkeep` (`L669` / `6`) | `darkages_landless_provisions_upkeep`, decisão `darkages_landless_upkeep_decision` | `.01..05` (ocultos): debitam provisões trimestralmente conforme nível em `darkages_provisions_upkeep` e total de regimentos MaA; `.06` exibe extrato anual ao jogador |
| `darkages_nomads.txt` | `darkages_nomads` (`L1292` / `2`) | `darkages_zud_complications`, `darkages_nomads_more_culling`, *(+ `darkages_herd_complications` morto)* | `.01` (13 opt): perda de rebanho/ouro nas estações Zud (`The Wrath of the Gods`); `.02` (3 opt): abate/roubo de rebanho (`The Art of the Steal`). *Ver [01 - Arquitetura](01-architecture-and-pulses.md) sobre redução sazonal adicional em `darkages_nomad_herd_go_down_season.txt`.* |

*(Para assassinatos de personagens sem terra, ver `darkages_landless_murders.txt` em [04 - Mortalidade](04-events-mortality-health-and-plots.md).)*
