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
| **Inline Code Tag** | `# DA_FIX_POLISH_TITLES` |

---

## 2. Technical Scope & Design

- **Problem / Goal:** Two Polish localization values in `culture_titles_l_polish.yml` were machine-mistranslated: `count_feudal_male` = "Liczba" (verb "to count") and `count_feudal_male_roman` = "Nadchodzi" (verb "comes").
- **Architectural Approach:** Value-only fix of the two keys. Each fixed key has a `# DA_FIX_POLISH_TITLES` comment line above it. Colour tags (`#tier1 ... #!`) unchanged.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose & Symbols Changed |
| :---: | :--- | :--- |
| `Modified` | `darkages/localization/polish/replace/culture_titles_l_polish.yml` | `count_feudal_male` → "Hrabia"; `count_feudal_male_roman` → "Komes" |
| `Added` | `docs/features/FIX_polish-count-titles/AI_GUIDE.md` | This file |
| `Added` | `docs/features/FIX_polish-count-titles/HUMAN_OVERVIEW.md` | Plain-English overview |
| `Modified` | `docs/INDEX.md` | Feature table row |

---

## 4. Key Identifiers, Triggers, Modifiers & Invariants

- **Changed localization keys:** `count_feudal_male`, `count_feudal_male_roman` (Polish only).
- **Critical Invariants (Do Not Break):** File stays UTF-8 with BOM and LF line endings; `l_polish:` header unchanged; no other Polish lines touched (Mizyks' community translation).

---

## 5. Verification & Known Edge Cases

- **Checks Run:** Diff limited to the two keys plus comment lines; BOM verified (`EF BB BF`); English source values confirmed (`Count`, `Comes`). Same fix applied to the local test mod; in-game check pending.
- **Unverified / Edge Cases:** In-game check of the new titles pending. `count_feudal_male_norse` uses `#tier2` for male and `#tier1` for female, but that matches the English Dark Ages source and is out of scope.
