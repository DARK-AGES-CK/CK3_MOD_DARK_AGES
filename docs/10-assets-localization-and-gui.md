[← Back to Index](INDEX.md)

# 10 — Assets, Localization & GUI

> **Scope:** Inventory of multilingual localization (`darkages/localization/`), GUI title-color formatting (`gui/titleformatting.gui`), icons & illustrations (`gfx/`), music tracks (`music/`), reference vanilla `_*.info` files (`10`), and open localization/GUI items after `v2.1`.
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`**.

---

## 1. Localization Policy & File Structure (`darkages/localization/`)

> [!IMPORTANT]
> **Multilingual Mod Policy:** In-game localization values in `darkages/localization/<language>/` intentionally support multiple game languages (`9` language folders). Keep all `english/` keys canonical, mirror keys into every language folder so no client displays raw key names, and **always preserve community translations** (especially **Mizyks' complete Polish translation** in `localization/polish/`). Code comments (`# ...`) inside `.yml` files remain strictly English-only.

### 1.1 English Canonical Base (`localization/english/`)
- **`darkages_CK3_l_english.yml`:** **`4,670` keys** (updated control-death tooltips in `v2.1`). Prefix families cover all mod events, game rules (`setting_darkages`, `rule_darkages`), opinions, modifiers, decisions, and traits.
- **`darkages_121_l_english.yml` *(New in `v2.1`, `5L`)*:** defines `3` previously missing tooltips (`darkages_seek_secondary_spouse.01.tt1`, `darkages_landless_medley.23.tt1`, `darkages_landless_medley.25.tt1`).

### 1.2 Localization Overrides (`localization/english/replace/`)

| File | Keys | Purpose & `v2.1` Status |
| :--- | :---: | :--- |
| `darkages_121_prosperity_l_english.yml` *(new in `v2.1`)* | `20` | Overrides `darkages_development_10..90` & `_penalty` + descriptions so in-game tooltips use `[prosperity|E]` (valid alias in vanilla `00_game_concepts.txt`) |
| `culture_titles_l_english.yml` | `1,142` | Applies `#tier0 .. #tier5` color tags to cultural titles. **Open debt:** `267` new `1.21` titles (e.g., `count_republic_*`) still missing from the English override (uncolored in non-Polish clients; updated in Polish `replace/`) |
| `dlc_tgp_cultural_titles_l_english.yml` | `163` | Extends `#tier0 .. #tier5` to East Asian / TGP titles (`65` newer `1.21` keys missing outside Polish) |
| `darkages_replace_locs_l_english.yml` | `13` | Vanilla string overrides (`far_and_wide_perk_effect`, `game_concept_combat_roll_desc` `0-50`, `game_concept_tax_jurisdiction_desc` `6`, etc.). **Open debt:** still mentions `[county_opinion|E]` (`2x`) and `[development|E]` (`2x`) |
| *(Deleted in `v2.1`)* | `0` | Residual 0-byte `New Documento de Texto.txt` was removed |

### 1.3 All `9` Language Folders
- Supported directories: `english/`, `french/`, `german/`, `japanese/`, `korean/`, `polish/`, `russian/`, `simp_chinese/`, `spanish/`.
- Every folder now contains `darkages_CK3_l_<lang>.yml`, `darkages_121_l_<lang>.yml`, `replace/darkages_121_prosperity_l_<lang>.yml`, `replace/culture_titles_l_<lang>.yml`, `replace/darkages_replace_locs_l_<lang>.yml`, and `replace/dlc_tgp_cultural_titles_l_<lang>.yml`.
- **`localization/polish/` (`Mizyks`, Workshop ID `3821407408`):** full native Polish translation (`4,670` keys in `darkages_CK3_l_polish.yml` + `replace/` updates for `1.21`). Preserved across future updates. Other non-English folders retain English fallback text for Dark Ages keys as in `3.62`.

---

## 2. GUI Formatting (`darkages/gui/titleformatting.gui`)

`36`-line file defining `#tier0 .. #tier5` RGB text formats used by `replace/culture_titles_l_*.yml`:

| Tag | Tier | RGB Value | Syntax Status (`v2.1`) |
| :--- | :--- | :--- | :--- |
| `tier0` | Baron | `{0.55, 0.27, 0.0}` | Valid (`format = ...`) |
| `tier1` | Count (`L11-L14`) | `{0.4,0.61,0.3}` | **Still-open BUG (`L13`):** uses `format ==` instead of `format =` |
| `tier2` | Duke | `{0.51, 0.61, 0.65}` | Valid |
| `tier3` | King | `{0.80, 0.68, 0.0}` | Valid |
| `tier4` | Emperor | `{0.58, 0.40, 0.88}` | Valid |
| `tier5` | Hegemon | `{0.89, 0.40, 0.88}` | Valid |

---

## 3. Graphics (`darkages/gfx/`, `25` `.dds` files)

- **Coat of arms (`1`):** `coat_of_arms/lowborn.dds`
- **Interactions (`1`):** `icons/character_interactions/icon_dread.dds`
- **Traits (`3`):** `icons/traits/darkages_experienced_politician.dds`, `darkages_hero.dds`, `darkages_pirate.dds`
- **Decisions (`19`):** `da_big_port.dds`, `da_corruption.dds`, `da_council.dds`, `da_decision_duel.dds`, `da_decision_harsh_rule.dds`, `da_decision_purge.dds`, `da_decision_revoke_harsh_rule.dds`, `da_decision_trade_route.dds`, `da_decision_train_knights.dds`, `da_family.dds`, `da_gloomy_village.dds`, `da_letter_and_book.dds`, `da_love.dds`, `da_pirates.dds`, `da_recruit_character.dds`, `da_riders.dds`, `da_seize_land.dds`, `da_study.dds`, `da_taxes.dds`
- **Music player (`1`):** `illustrations/music_player/Darkages_music_list.dds`

---

## 4. Music (`darkages/music/`, `149` files)

- **Audio tracks (`146`):** `73` `.ogg` + `73` `.mp3` (largest file `goforthoutofthycountry.ogg` at `30.63 MB`).
- **Playlists (`3` `.txt`):**
  - `music_player_categories/music_categories.txt`: registers `Darkages` (`146` tracks) and `kcd_soundtrack` (`19` tracks).
  - `in_game/darkages_music.txt`: updated in `v2.1` to remove `37` obsolete `faith = faith:insular_celtic` lines.
  - `darkages_koh2_music.txt`: `43` tracks (*Knights of Honor II*).

---

## 5. Vanilla `.info` Reference Files (`10` files)

Bundled under `darkages/common/` as CK3 script reference docs (no runtime effect): `_character_interactions.info`, `_council_tasks.info`, `_culture_innovations.info`, `_domicile_buildings.info`, `_dynasty_perks.info`, `_house_unities.info`, `_legends.info`, `_lifestyles.info`, `_lifestyle_perks.info`, `_men_at_arms_types.info`.
