[← Voltar ao Índice](INDEX.md)

# 10 — Assets, Localização e GUI

> **Escopo:** Inventário de localização (`localization/`), formatação de texto (`gui/titleformatting.gui`), ícones e ilustrações (`gfx/`), trilha sonora (`music/`), arquivos de documentação vanilla (`_*.info`) e arquivos residuais.
> **Alvo do mod:** Dark Ages `3.62 (13/11/2026)` para CK3 `1.20.1.2`.

---

## 1. Sistema de Localização (`darkages/localization/`)

### 1.1 Base Inglesa (`localization/english/`)

- **`darkages_CK3_l_english.yml`**: **`4.704` linhas**, **`4.669` chaves** localizadas (contagem direta de pares `chave: "texto"`). Principais famílias de prefixos:
  - `darkages_landless` (`373`), `darkages_low` (`225`), `setting_darkages` (`202`), `darkages_vassals` (`196`), `darkages_dread` (`167`), `darkages_opinion` (`133`), `darkages_piracy` (`131`), `darkages_piety` (`119`), `darkages_spymaster` (`101`), `darkages_county` (`95`), `darkages_prestige` (`91`), `darkages_renown` (`89`), `darkages_legitimacy` (`89`), `darkages_trade` (`81`), `darkages_chancellor` (`77`), `darkages_council` (`77`), `darkages_ruthless` (`76`), `darkages_genetic` (`70`), `darkages_tyranny` (`60`), `darkages_influence` (`60`), `darkages_war` (`55`), `darkages_steward` (`53`), `darkages_councillors` (`52`), `darkages_marshal` (`51`), `darkages_enemies` (`51`), `darkages_add` (`46`), `darkages_corruption` (`44`), `darkages_swap` (`43`), `darkages_court` (`42`), `darkages_spouse` (`41`), `darkages_check` (`39`), `darkages_provinces` (`38`), `darkages_friends` (`36`), `darkages_lunacy` (`35`), `rule_darkages` (`35`).

### 1.2 Overrides de Localização (`localization/english/replace/`)

| Arquivo | Linhas | Chaves | Finalidade |
| :--- | :--- | :--- | :--- |
| `culture_titles_l_english.yml` | `1.503` | `1.142` | Injeta tags de cor `#tier0 .. #tier5` em títulos culturais (`baron`..`hegemon`, ex.: `#tier1 Count#!`, `#tier3 King#!`) |
| `dlc_tgp_cultural_titles_l_english.yml` | `214` | `163` | Estende `#tier0 .. #tier5` para títulos do DLC *All Under Heaven / TGP* (`baron_administrative_male_japanese`, `count_administrative_male_japanese`, etc.) |
| `darkages_replace_locs_l_english.yml` | `14` | `13` | Sobrescreve descrições vanilla alteradas pelo mod: `far_and_wide_perk_effect`, `of_the_people_perk_effect`, `the_home_away_from_home_perk_effect`, `souvenirs_aplenty_perk_effect`, `bodyguard_employer_custom_effect_description`, `game_concept_combat_roll_desc` (escala `0-50`), `game_concept_tax_jurisdiction_desc` (`6` taxpayers), `fabricate_claim_speed` (`+25%`), `CASUS_BELLI_COST_PERK_REDUCTION` (`-25%`) |
| `New Documento de Texto.txt` | — | `0` | **Arquivo residual vazio (`0` bytes)** esquecido apenas na pasta `english/replace/` |

### 1.3 Espelhos Multilíngues (`8` idiomas não-ingleses)

As pastas `french/`, `german/`, `japanese/`, `korean/`, `polish/`, `russian/`, `simp_chinese/` e `spanish/` contêm cada uma os mesmos `4` arquivos `.yml` espelhados da versão inglesa (`darkages_CK3_l_<lang>.yml` + `replace/{culture_titles,darkages_replace_locs,dlc_tgp_cultural_titles}_l_<lang>.yml`), totalizando **`32` arquivos** sem tradução nativa (cópias em inglês com cabeçalho de idioma para evitar chaves faltantes em clientes não-ingleses).

---

## 2. Interface (`darkages/gui/titleformatting.gui`)

Arquivo de `36` linhas que define os estilos `#tier0 .. #tier5` consumidos pelos arquivos `replace/culture_titles_l_*.yml`:

| Tag | Tier | RGB Declarado (`color:{r,g,b}`) | Status Sintático |
| :--- | :--- | :--- | :--- |
| `tier0` | Baron | `{0.55, 0.27, 0.0}` | OK (`format = ...`) |
| `tier1` | Count (`L11-L14`) | `{0.4,0.61,0.3}` | **BUG (`L13`)**: usa `format ==` em vez de `format =` |
| `tier2` | Duke | `{0.51, 0.61, 0.65}` | OK (`format = ...`) |
| `tier3` | King | `{0.80, 0.68, 0.0}` | OK (`format = ...`) |
| `tier4` | Emperor | `{0.58, 0.40, 0.88}` | OK (`format = ...`) |
| `tier5` | Hegemon | `{0.89, 0.40, 0.88}` | OK (`format = ...`) |

---

## 3. Gráficos (`darkages/gfx/`, `25` arquivos `.dds`)

| Categoria | Arquivos | Uso Principal |
| :--- | :--- | :--- |
| **Brasão (`coat_of_arms/`, `1`)** | `lowborn.dds` | Ícone customizado para personagens Lowborn |
| **Interações (`icons/character_interactions/`, `1`)** | `icon_dread.dds` | Ícone de `enforce_interaction_darkages` ("Intimidate") |
| **Traços (`icons/traits/`, `3`)** | `darkages_experienced_politician.dds`, `darkages_hero.dds`, `darkages_pirate.dds` | Ícones dos 3 traços exclusivos de gameplay |
| **Decisões (`illustrations/decisions/`, `19`)** | `da_big_port.dds`, `da_corruption.dds`, `da_council.dds`, `da_decision_duel.dds`, `da_decision_harsh_rule.dds`, `da_decision_purge.dds`, `da_decision_revoke_harsh_rule.dds`, `da_decision_trade_route.dds`, `da_decision_train_knights.dds`, `da_family.dds`, `da_gloomy_village.dds`, `da_letter_and_book.dds`, `da_love.dds`, `da_pirates.dds`, `da_recruit_character.dds`, `da_riders.dds`, `da_seize_land.dds`, `da_study.dds`, `da_taxes.dds` | Ilustrações das decisões em `common/decisions/darkages_decisions.txt` |
| **Music Player (`illustrations/music_player/`, `1`)** | `Darkages_music_list.dds` | Arte da categoria de músicas do mod |

---

## 4. Música (`darkages/music/`, `149` arquivos)

- **Áudio**: **`146` arquivos de faixa** divididos exatamente em **`73` `.ogg` + `73` `.mp3`**.
- **Definições (`.txt`, `3` arquivos)**:
  - `music/music_player_categories/music_categories.txt`: registra categorias `Darkages` (`Darkages_music_list`, `146` faixas) e `kcd_soundtrack` (`kcd_soundtrack_list`, `19` faixas).
  - `music/in_game/darkages_music.txt`: catálogo principal das `146` faixas (`darkages_song_1`...).
  - `music/darkages_koh2_music.txt`: lista adicional com `43` faixas (*Knights of Honor II* soundtrack).

---

## 5. Arquivos `_*.info` Documentais (`10` arquivos)

Cópias de referência da estrutura de scripts do CK3 incluídas sob `darkages/common/` (sem efeito em runtime):
1. `common/character_interactions/_character_interactions.info`
2. `common/council_tasks/_council_tasks.info`
3. `common/culture/innovations/_culture_innovations.info`
4. `common/domiciles/buildings/_domicile_buildings.info`
5. `common/dynasty_perks/_dynasty_perks.info`
6. `common/house_unities/_house_unities.info`
7. `common/legends/legend_types/_legends.info`
8. `common/lifestyles/_lifestyles.info`
9. `common/lifestyle_perks/_lifestyle_perks.info`
10. `common/men_at_arms_types/_men_at_arms_types.info`
