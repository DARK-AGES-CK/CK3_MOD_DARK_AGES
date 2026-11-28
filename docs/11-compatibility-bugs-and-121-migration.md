[← Back to Index](INDEX.md)

# 11 — Compatibility, Fixed vs Open Bugs & Maintenance

> **Scope:** Consolidated tracking of bugs fixed in `update-1.21 (v2.1)`, remaining open bugs and technical debt in `darkages/`, mod compatibility/load order, and ongoing CK3 patch maintenance.
> **Baseline:** Dark Ages `3.62 + CK3 1.21 update v2.1` targeting **CK3 `1.21.0.3 (Florin)`**. Full upgrade evaluation & gameplay recommendations are in [12 — `1.21` Update Evaluation & Balance](12-update-plan-and-conflicts-121.md) and [Feature `update-1.21`](features/update-1.21/AI_GUIDE.md).

---

## 1. Bugs Fixed in `update-1.21 (v2.1)`

| Severity | Location | Resolution Applied in `v2.1` |
| :---: | :--- | :--- |
| **High** | `events/darkages_legitimacy.txt:L9` | Fixed `darkages_legitimacy.01 = = {` duplicate equals typo (`=` now valid) |
| **High** | `common/character_interactions/00_dynast_interactions.txt` | Fixed disinherit interaction reading `darkages_disinherited_count` -> `darkages_disinherited_counter` |
| **High** | `events/darkages_vassal_taxes.txt` & `darkages_primary_on_actions.txt` | Fixed missing `70–74` vassal bracket (`>= 75 -> >= 70`); added `< 10` vassal cleanup (`bureaucracy_1/2` & `_1_adm/_2_adm`) |
| **High** | `common/scripted_character_templates/darkages_char_gen.txt:L175` | Updated `has_trait = poet` -> `has_trait = lifestyle_poet` |
| **Medium** | `events/darkages_add_deviant.txt` (`.02`), `darkages_legitimacy.txt` (`.05`), `darkages_spouse.txt` (`.01`) | Added `1.21` scope/validity guards: skip open deviants/children, appoint seneschal only if vacant & allowed, block spouse self-opinion (`NOT = { this = scope:courtier }`) |
| **Medium** | `common/on_action/darkages_primary_on_actions.txt` | Moved `chance_to_happen = 35` inside `random_events` in `darkages_landless_medley`; updated `darkages_herd_control_activated -> darkages_herd_control_enabled` |
| **Medium** | `common/on_action/darkages_death.txt` & `events/darkages_startup.txt` | Added `is_alive = yes`, `darkages_121_recent_estates_years`, follower `location = root.location`, and null-safe `?=` checks |
| **Low** | `6` `.txt` files & `New Documento de Texto.txt` | Re-saved `6` files with UTF-8 BOM; deleted 0-byte leftover file |

---

## 2. Still-Open Pre-Existing Bugs & Technical Debt

### 2.1 Open Script / UI Bugs (Safe Candidates for a Dedicated Fix Branch)

| Severity | Exact Location | Confirmed Issue | Recommended Fix |
| :---: | :--- | :--- | :--- |
| **High** | `events/darkages_piety.txt:L476` vs `L1486` | `.02` fires `id = darkages_piety.6`, but `L1486` defines `darkages_piety.06` | Update call at `L476` to `darkages_piety.06` |
| **High** | `events/darkages_piracy.txt:L966,L978` vs `L1028,L1072` | `.06` calls `.7` and `.8`, while `L1028/L1072` define `.07` and `.08` | Update calls to `.07` and `.08` |
| **High** | `events/darkages_guardian_changes_culture_religion.txt:L192,L196` vs `L203` | `.03` calls `.04`, while `L203` defines `*.4` | Rename definition at `L203` to `*.04` |
| **High** | `events/darkages_more_illnesses.txt:L354` vs `L480` | `.03` calls `.05`, while `L480` defines `*.5` | Rename definition at `L480` to `*.05` (and align title keys) |
| **Medium** | `gui/titleformatting.gui:L13` | `tier1` (Count) uses invalid `format == "color:{0.4,0.61,0.3}"` | Change `format ==` to `format =` |
| **Medium** | `events/darkages_check_development.txt:L30,L90` | `darkages_development_10` uses `prosperity_level < 19` while `_20` starts at `> 19` | Change `< 19` to `<= 19` so level `19` is not skipped |
| **Medium** | `common/on_action/darkages_primary_on_actions.txt:L1620` | `darkages_vassal_taxes` `< 10` cleanup only checks `_1/_2` and `_1_adm/_2_adm`, and has a non-English Polish comment `# Poprawka...` | Expand cleanup check to all bureaucracy tiers (`_1..19`, `_adm`, `_celestial`) and translate comment to English |
| **Low** | `common/defines/darkages_defines.txt:L109-L111` | `3` removed `1.20` `NDomain` keys (`TAX_AT_ZERO_COUNTY_CONTROL`, `*_DEVELOPMENT`) remain harmlessly ignored | Remove obsolete keys on next defines cleanup |

### 2.2 Remaining Dead Code & Duplicates

- **Dead code (verified `0` pulse/event callers):**
  - `common/on_action/darkages_primary_on_actions.txt:L1728-L1740`: `darkages_herd_complications` (never invoked by any pulse, even after fixing rule name).
  - `events/darkages_battlefield_mastery.txt`: `.01` and `.02` (`L4-L75`; only `.03` is called).
  - `events/darkages_sexuality.txt`: `.02` (`L40-L86`).
  - `events/darkages_landless_medley.txt`: `.54` (*A Tempting Offer*).
- **Duplicate definitions (last definition wins silently):**
  - `common/defines/darkages_defines.txt`: `MONTHLY_INFLUENCE_GAIN_ALLIED_TO_HOUSE_HEAD` (`L29: 0.25` -> `L33: 0.5`), `MONTHLY_INFLUENCE_GAIN_BEING_GOVERNOR` (`L30` & `L34`), `NMercenary` header (`L159` & `L177`).
  - `common/modifiers/darkages_county_modifiers.txt`: `darkages_county_merc_traders` (`L421` vs `L429`).
  - `common/opinion_modifiers/darkages_opinions.txt`: `darkages_opinion_relieved` (`L277: 10` vs `L323: 15`).

---

## 3. Compatibility & Future Patch Maintenance Checklist

- **Defensive load order:** `zz_darkages_121_economy_defines.txt`, `ai/zzzz_darkages_ai.txt`, and `zzzzzzzzzz_Dark_Ages_character_interactions.txt`; anti-MIV defines in `darkages_defines.txt`; AGOT/Sappho compat traits in `darkages_traits.txt`.
- **Do NOT delete the `6` 1-byte BOM building stubs** in `darkages/common/buildings/` (`00_admin_buildings.txt`, `00_legendary_buildings.txt`, `00_special_buildings.txt`, `00_standard_economy_buildings.txt`, `00_tribal_buildings.txt`, `ccp3_special_buildings.txt`).
- **Preserve `localization/polish/`** (Mizyks' complete Polish translation) on all future updates.
- **Re-compare after every CK3 patch:** `common/on_action/army_on_actions.txt` (full vanilla copy with `3` `DA_121` lines), `common/game_rules/00_game_rules.txt` (keep `advantage_damage_effect` omitted since it lives in `darkages_game_rules.txt`), `00_government_types.txt`, `00_realm_laws.txt`, `00_basic_modifiers.txt`, `00_basic_values.txt`, and the `8` income `script_values/` files.
