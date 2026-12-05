[← README](../README.md)

# Master Index — Dark Ages (CK3 Mod) Documentation

> **Mod Version:** `3.62 + CK3 1.21 update v2.1` | **Target CK3:** `1.21.*` (`1.21.0.3 Florin` verified) | **Workshop ID:** `2975514448`  
> **Mod Root (`537` files):** [`darkages/`](../darkages/descriptor.mod) | **Descriptor:** [`darkages.mod`](../darkages.mod) | **AI Rules:** [`AGENTS.md`](../AGENTS.md) · [`GEMINI.md`](../GEMINI.md) · [`AI_GUIDE.md`](AI_GUIDE.md)

> [!IMPORTANT]
> **Mandatory Repository Rules (All AI Agents & Contributors):**
> 1. **English-Only Documentation & Code Comments:** All documentation (`README.md`, `AGENTS.md`, `GEMINI.md`, `docs/**`), script comments (`# ...`), branch names, and commit messages MUST be strictly English. **Exception:** In-game localization inside `darkages/localization/<lang>/` remains multilingual across all supported languages (keep `english/` canonical and preserve community translations such as `localization/polish/`).
> 2. **Dual Feature-Branch Docs (`docs/features/<branch-name>/`):** Every new feature, balance change, or fix branch created after `update-1.21` MUST include BOTH `AI_GUIDE.md` (technical reference for AI agents) and `HUMAN_OVERVIEW.md` (plain-English summary for humans), copied from [`docs/features/_template/`](features/_template/AI_GUIDE.md).

---

## 1. Token-Efficient Navigation Protocol

1. **Always start here or at [`AI_GUIDE.md`](AI_GUIDE.md)** instead of scanning `darkages/events/` (`105` files) or `156` vanilla overrides directly.
2. **Check Feature Branches first** (Section 4) to see recent post-`1.21` modifications and branch-specific notes.
3. **Consult the Quick Routing Table** (Section 3) to open only the baseline document (`01`–`12`) you need.
4. **Open raw files inside `darkages/` strictly at targeted paths and line numbers**, and remember **not** to delete the `6` intentional 1-byte UTF-8 BOM building stubs.

---

## 2. Architecture Map (`3.62 + CK3 1.21 update v2.1`)

```mermaid
flowchart TD
    RulesAI["AGENTS.md / GEMINI.md / AI_GUIDE.md"] --> Index["docs/INDEX.md + docs/features/"]
    Boot["on_game_start_after_lobby (Doc 01)"] --> Startup["darkages_startup.01..08 & adm_maa_fixes.01"]
    Rules["33 Game Rules (Doc 02)"] --> Pulses["6 Temporal Pulses & Conquest Hooks (Doc 01)"]
    Defines["defines + zz_121_economy + zzzz_ai (Doc 02)"] --> Vanilla["156 Same-Path Overrides + 6 BOM Stubs (Docs 08, 09)"]
    Pulses --> Mortality["Mortality, Stress, Dread, Spymaster (Doc 04)"]
    Pulses --> Realm["Council, Vassals, Bureaucracy, Trade, War (Doc 05)"]
    Pulses --> Chars["Traits, Genetics, Landless, Nomads (Doc 06)"]
    Decisions["27 Decisions + 4 Interactions (Doc 03)"] --> Realm
    Decisions --> Chars
    Data["Modifiers, Traits, Opinions, 121 Control Values (Doc 07)"] --> Mortality
    Data --> Realm
    Data --> Chars
    Assets["9-Lang Loc (4670 keys + Polish), GUI, 25 DDS, 149 Music (Doc 10)"] --> UI["Presentation & Audio"]
    Vanilla --> Maint["Bugs, 1.21 Eval & Patch Watch (Docs 11, 12)"]
```

---

## 3. Quick Routing ("Need X -> Read Y")

| Need | Target Doc | Key Files in `darkages/` |
| :--- | :--- | :--- |
| AI rules, branch workflow, UTF-8 BOM & CK3 `1.21` guardrails | [AI_GUIDE.md](AI_GUIDE.md) | `AGENTS.md`, `GEMINI.md`, `docs/features/_template/` |
| Locate, validate & read the base CK3 game (`<CK3_ROOT>`) across any OS/environment + guide users | [BASE_GAME_ACCESS.md](BASE_GAME_ACCESS.md) | `<CK3_ROOT>/launcher/launcher-settings.json`, `<CK3_ROOT>/game/` |
| Boot flow, pulses, `on_action` weights, `army_on_actions` & conquest control | [01 — Architecture & Pulses](01-architecture-and-pulses.md) | `common/on_action/darkages_*.txt`, `army_on_actions.txt`, `darkages_121_conquest_control_on_actions.txt` |
| Game rules, difficulty modifiers, `1.21` trade/economy/AI defines | [02 — Game Rules & Defines](02-game-rules-and-defines.md) | `darkages_game_rules.txt`, `darkages_defines.txt`, `zz_darkages_121_economy_defines.txt`, `zzzz_darkages_ai.txt` |
| Custom decisions (`27`), custom interactions (`4`), `trigger_localization` | [03 — Decisions & Interactions](03-decisions-and-interactions.md) | `common/decisions/darkages_decisions.txt`, `zzzzzzzzzz_Dark_Ages_character_interactions.txt` |
| Murder System, Spymaster warnings, diseases, stress/strokes, dread | [04 — Mortality & Plots](04-events-mortality-health-and-plots.md) | `events/darkages_*_death.txt`, `diseases`, `spymaster`, `dread` |
| Council events, vassal bureaucracy taxes, prosperity, piracy, trade, war | [05 — Realm & Economy](05-events-realm-council-and-economy.md) | `events/darkages_vassal_taxes.txt`, `check_development`, `piracy`, `trade`, `war` |
| Delayed genetics, trait cap `3`, `low_*` skills, marriage, landless, nomads | [06 — Characters & Landless](06-events-characters-landless-and-nomads.md) | `events/darkages_genetic_traits.txt`, `swap_traits`, `low_*`, `landless_*`, `nomads` |
| Character/county modifiers, `darkages_121_control_values`, traits, opinions, `char_gen` | [07 — Modifiers & Data](07-modifiers-traits-and-data.md) | `darkages_character_modifiers.txt`, `darkages_county_modifiers.txt`, `darkages_121_control_values.txt`, `darkages_traits.txt` |
| Vanilla gameplay overrides (`90` files): activities, perks, governments, laws, situations | [08 — Vanilla Overrides: Gameplay](08-vanilla-overrides-gameplay.md) | `activities/`, `governments/00_government_types.txt`, `00_realm_laws.txt`, `army_on_actions.txt` |
| Vanilla economy/war overrides: MaA, `6` BOM building stubs, `8` new `1.21` income value files | [09 — Vanilla Overrides: Economy](09-vanilla-overrides-economy-warfare-and-values.md) | `common/buildings/`, `men_at_arms_types/`, `script_values/`, `domiciles/` |
| Multilingual YAML (`9` langs, `4670` keys, Polish), `titleformatting.gui`, `.dds`, music | [10 — Assets, Loc & GUI](10-assets-localization-and-gui.md) | `localization/`, `gui/titleformatting.gui`, `gfx/`, `music/` |
| Fixed vs open bugs, dead code, duplicates, compatibility & patch watch list | [11 — Compatibility & Bugs](11-compatibility-bugs-and-121-migration.md) | `darkages_piety.txt`, `darkages_piracy.txt`, `titleformatting.gui`, `darkages_primary_on_actions.txt` |
| Evaluation of `1.21 v2.1`, residual technical watch items & balance design notes | [12 — `1.21` Eval & Balance](12-update-plan-and-conflicts-121.md) | `zz_darkages_121_economy_defines.txt`, `darkages_121_control_values.txt`, `darkages_*.txt` |

---

## 4. Feature Branches (`docs/features/`)

Every branch after `update-1.21` maintains an `AI_GUIDE.md` + `HUMAN_OVERVIEW.md` pair here:

| Branch Folder | Status | Author / Ref | AI Guide | Human Overview |
| :--- | :---: | :--- | :--- | :--- |
| **`FIX_wiki-branch-flow`** | `In Progress` | Wiki branch parallel to `HML` (from `HML`) | [Wiki Flow AI Guide](features/FIX_wiki-branch-flow/AI_GUIDE.md) | [Wiki Flow Human Overview](features/FIX_wiki-branch-flow/HUMAN_OVERVIEW.md) |
| **`FEATURE_wiki-community-contribute`** | `In Progress` | Visual Wiki Contribute Studio & Batch PR Workflow (from `Wiki`) | [Contribute Studio AI Guide](features/FEATURE_wiki-community-contribute/AI_GUIDE.md) | [Contribute Studio Human Overview](features/FEATURE_wiki-community-contribute/HUMAN_OVERVIEW.md) |
| **`FEATURE_dark-ages-wiki`** | `In Progress` | Standalone Player Wiki (from `HML`) | [Wiki AI Guide](features/FEATURE_dark-ages-wiki/AI_GUIDE.md) (`66L`, `7.8 KB`) | [Wiki Human Overview](features/FEATURE_dark-ages-wiki/HUMAN_OVERVIEW.md) (`45L`, `3.2 KB`) |
| **`FEATURE_issue-forms`** | `In Progress` | Issue forms (from `HML`) | [Issue Forms AI Guide](features/FEATURE_issue-forms/AI_GUIDE.md) | [Issue Forms Human Overview](features/FEATURE_issue-forms/HUMAN_OVERVIEW.md) |
| **`FIX_guide-project-board`** | `In Progress` | GitHub guide corrections (from `HML`) | [Guide Fix AI Guide](features/FIX_guide-project-board/AI_GUIDE.md) | [Guide Fix Human Overview](features/FIX_guide-project-board/HUMAN_OVERVIEW.md) |
| **`update-1.21`** | Merged (`fb4e066`) | Mizyks (`26b6a80`, PR `#1`) | [update-1.21 AI Guide](features/update-1.21/AI_GUIDE.md) (`79L`, `9.1 KB`) | [update-1.21 Human Overview](features/update-1.21/HUMAN_OVERVIEW.md) (`49L`, `4.2 KB`) |
| **`FIX_issue7-quick`** | In Progress | Mizyks | [FIX_issue7-quick AI Guide](features/FIX_issue7-quick/AI_GUIDE.md) | [FIX_issue7-quick Human Overview](features/FIX_issue7-quick/HUMAN_OVERVIEW.md) |
| **`FIX_polish-count-titles`** | In Progress | Mizyks | [FIX_polish-count-titles AI Guide](features/FIX_polish-count-titles/AI_GUIDE.md) | [FIX_polish-count-titles Human Overview](features/FIX_polish-count-titles/HUMAN_OVERVIEW.md) |
| **`FIX_polish-provisions-upkeep`** | In Progress | Mizyks | [FIX_polish-provisions-upkeep AI Guide](features/FIX_polish-provisions-upkeep/AI_GUIDE.md) | [FIX_polish-provisions-upkeep Human Overview](features/FIX_polish-provisions-upkeep/HUMAN_OVERVIEW.md) |
| **`FIX_ck3-1211-port-balance`** | In Progress | Mizyks | [FIX_ck3-1211-port-balance AI Guide](features/FIX_ck3-1211-port-balance/AI_GUIDE.md) | [FIX_ck3-1211-port-balance Human Overview](features/FIX_ck3-1211-port-balance/HUMAN_OVERVIEW.md) |
| **`_template`** | Starter Template | Repo Standard | [`_template/AI_GUIDE.md`](features/_template/AI_GUIDE.md) (`49L`, `1.5 KB`) | [`_template/HUMAN_OVERVIEW.md`](features/_template/HUMAN_OVERVIEW.md) (`39L`, `1.1 KB`) |

---

## 5. Baseline Documentation Catalog

| Doc | File | Lines | Size | Verified Coverage |
| :---: | :--- | :---: | :---: | :--- |
| `AI` | [AI_GUIDE.md](AI_GUIDE.md) | `80` | `7.6 KB` | Mandatory English-only & dual-doc rules, research workflow, `1.21` modding guardrails, verification |
| `Base` | [BASE_GAME_ACCESS.md](BASE_GAME_ACCESS.md) | `106` | `11.0 KB` | Environment-agnostic `<CK3_ROOT>` discovery (`CK3_GAME_DIR`, `libraryfolders.vdf`, UNC/WSL), AI-to-user onboarding, `script_docs`, audit workflows |
| `01` | [01-architecture-and-pulses.md](01-architecture-and-pulses.md) | `80` | `10.3 KB` | Mod anatomy (`537` files), boot flow, `6` pulses, `conquest` & `army` hooks, custom `on_actions` |
| `02` | [02-game-rules-and-defines.md](02-game-rules-and-defines.md) | `132` | `16.3 KB` | `33` game rules, `darkages_defines.txt`, `zz_darkages_121_economy_defines.txt`, `zzzz_darkages_ai.txt` |
| `03` | [03-decisions-and-interactions.md](03-decisions-and-interactions.md) | `79` | `10.8 KB` | `27` custom decisions, `4` custom interactions, `7` trigger loc keys, vanilla index |
| `04` | [04-events-mortality-health-and-plots.md](04-events-mortality-health-and-plots.md) | `70` | `8.7 KB` | `31` files: Murder System (`13`), health/infertility (`5`), stress/lunacy (`5`), Dread/Spymaster/plots (`8`) |
| `05` | [05-events-realm-council-and-economy.md](05-events-realm-council-and-economy.md) | `77` | `10.5 KB` | `42` files: council (`6`), realm/vassals/legitimacy (`13`), economy/trade/piracy (`16`), war (`7`) |
| `06` | [06-events-characters-landless-and-nomads.md](06-events-characters-landless-and-nomads.md) | `71` | `7.6 KB` | `32` files: traits/genetics (`10`), `low_*` (`5`), marriage/dynasty/startup (`14`), landless/nomads (`3`) |
| `07` | [07-modifiers-traits-and-data.md](07-modifiers-traits-and-data.md) | `98` | `9.2 KB` | `7` traits, `159` char modifiers, `100` county modifiers, `65` opinions, `15` `char_gen`, `darkages_121_control_values.txt` |
| `08` | [08-vanilla-overrides-gameplay.md](08-vanilla-overrides-gameplay.md) | `86` | `8.4 KB` | `90` rebased gameplay overrides (activities, interactions, perks, governments, situations, `army_on_actions.txt`, `8` events) |
| `09` | [09-vanilla-overrides-economy-warfare-and-values.md](09-vanilla-overrides-economy-warfare-and-values.md) | `69` | `8.1 KB` | `6` BOM stubs, `14` building files, `10` MaA, modifiers, `8` new `1.21` + `20` rebased `script_values` |
| `10` | [10-assets-localization-and-gui.md](10-assets-localization-and-gui.md) | `74` | `5.7 KB` | `9`-lang loc (`4,670` keys + Polish), `darkages_121*`, `titleformatting.gui`, `25` `.dds`, `149` music, `10` `_*.info` |
| `11` | [11-compatibility-bugs-and-121-migration.md](11-compatibility-bugs-and-121-migration.md) | `60` | `6.0 KB` | Fixed in `v2.1` vs still-open bugs (`format ==`, `.0X`/`.X`, `19` gap), dead code, duplicates, patch watch |
| `12` | [12-update-plan-and-conflicts-121.md](12-update-plan-and-conflicts-121.md) | `59` | `8.7 KB` | Post-`v2.1` conflict resolution matrix, `6` residual audit items, gameplay design notes (`EP5`/`CE3`) |
| `Log` | [CHANGES_1.21_EN.md](CHANGES_1.21_EN.md) | `121` | `7.2 KB` | Original upstream `update-1.21 (v2.1)` changelog authored by Mizyks |

---

## 6. Critical Status & Remaining Open Alerts (`v2.1` Verified)

- **Resolved in `v2.1`:** `0` remaining dead `1.20` tokens across all `.txt` files; `0` building ID collisions; `darkages_legitimacy.01` `= =`, `darkages_disinherited_counter`, `70–74` vassal gap, `poet -> lifestyle_poet`, `add_deviant.02`, `legitimacy.05`, and `spouse.01` are all fixed.
- **Open pre-existing bugs to fix on a future branch:**
  1. `gui/titleformatting.gui:L13`: invalid `format == "color:{0.4,0.61,0.3}"` in `tier1` (Count).
  2. **`4` event ID zero-padding mismatches:** `darkages_piety.02 -> .6` (def `.06`), `darkages_piracy.06 -> .7/.8` (def `.07/.08`), `darkages_guardian_changes_culture_religion.03 -> .04` (def `.4`), `darkages_more_illnesses.03 -> .05` (def `.5`).
  3. **`darkages_check_development.txt:L30,L90`:** `prosperity_level < 19` vs `> 19` skips level `19`.
  4. **`darkages_primary_on_actions.txt`:** `darkages_vassal_taxes` `< 10` cleanup only checks `_1/_2` and `_1_adm/_2_adm` (plus Polish comment at `L1620`); `darkages_herd_complications` remains unhooked.
  5. **Open audit watch items:** verify `all_tax_mult` character-scope effect in `darkages_tax_plan1..5`; test high-baseline occupation (`-60`), conquest control loss, and `add_deviant.02`/`legitimacy.05`/`spouse.01` live in CK3; update `[county_opinion|E]` / `[development|E]` in `replace/darkages_replace_locs_l_english.yml`.
