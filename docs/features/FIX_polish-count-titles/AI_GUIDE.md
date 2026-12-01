[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FIX_polish-count-titles`

> **Rule:** Keep this file **100% in English**, dense, and strictly factual. Update every section before merging into `main`.

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FIX_polish-count-titles` |
| **Target CK3 Version** | `1.21.x` |
| **Status** | `In Progress` |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Inline Code Tag** | none (whole-file localization rebuild; see review notes) |

---

## 2. Technical Scope & Design

- **Problem / Goal:** `culture_titles_l_polish.yml` and `dlc_tgp_cultural_titles_l_polish.yml` contained many machine-mistranslated values (~470 of 1,139 keys differed from the official Polish CK3 1.21 translation).
- **Architectural Approach:** `darkages/localization/english/replace/culture_titles_l_english.yml` equals vanilla English + `#tierN ... #!` colour tags for 1,107 of 1,139 keys. For every key where the Dark Ages English text equals vanilla English, the Polish value was rebuilt as `<DA tier prefix> + <official vanilla Polish value> + <DA suffix>`, taken from vanilla `localization/polish/culture/culture_titles_l_polish.yml` and `localization/polish/dlc/tgp/dlc_tgp_cultural_titles_l_polish.yml` (1.21.0.3). Keys whose Dark Ages English differs from vanilla (DA-specific titles) were translated by hand (21 keys) or kept (correct proper names). The 1.21 title keys added on HML by FIX_8 (#22) received the same capitalisation and masculine-office rules when merging HML. Then female office titles were set to the masculine form of the matching male key (translator's style; royal and noble feminine titles kept), and every word of each title value was capitalised, except articles in foreign names (`al`, `e`, etc.) and values containing `[...]` or `$...$`.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose & Symbols Changed |
| :---: | :--- | :--- |
| `Modified` | `darkages/localization/polish/replace/culture_titles_l_polish.yml` | ~490 values (official Polish text + DA colours, capitalisation) |
| `Modified` | `darkages/localization/polish/replace/dlc_tgp_cultural_titles_l_polish.yml` | 7 values |
| `Added` | `docs/features/FIX_polish-count-titles/AI_GUIDE.md` | This file |
| `Added` | `docs/features/FIX_polish-count-titles/HUMAN_OVERVIEW.md` | Plain-English overview |
| `Modified` | `docs/INDEX.md` | Feature table row |

---

## 4. Key Identifiers, Triggers, Modifiers & Invariants

- **Hand-translated DA-specific keys:** `barony`, `empire`, `unlanded_plural`, `king/emperor_republic_male/female`, `empire_republic`, `count/duke_theocracy_male/female_christianity_religion`, `duchy_theocracy_christianity_religion`, `duke/king_republic_male/female_latin_group`, `king_republic_male/female_byzantine_group`, `emperor_republic_female_roman`, `duke_viceroyalty_female_byzantine_group`.
- **Critical Invariants (Do Not Break):** files stay UTF-8 with BOM and LF line endings; `l_polish:` header and key order unchanged; colour tags unchanged; no keys added or removed (line count identical).

---

## 5. Verification & Known Edge Cases

- **Checks Run:** line count identical before/after; every value line validated as `key:N "value"`; BOM verified; review table of all changes approved by the Polish translator (Mizyks).
- **Unverified / Edge Cases:** in-game check of the new titles pending.
