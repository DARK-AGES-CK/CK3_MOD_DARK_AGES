[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FIX_polish-provisions-upkeep`

> **Rule:** Keep this file **100% in English**, dense, and strictly factual. Update every section before merging into `main`.

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FIX_polish-provisions-upkeep` |
| **Target CK3 Version** | `1.21.x` |
| **Status** | `In Progress` |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Inline Code Tag** | none (localization text only) |

---

## 2. Technical Scope & Design

- **Problem / Goal:** the Polish name of the "Provisions Upkeep" game rule and decision read "Utrzymanie w zapasach" ("upkeep paid in provisions"). The Polish translator (Mizyks) chose the more natural "Utrzymanie zapasów", which the Polish wiki also uses.
- **Architectural Approach:** plain text replacement in 3 Polish values. "Zapasy" stays the official Polish CK3 term for provisions (`game_concept_provisions`).

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose & Symbols Changed |
| :---: | :--- | :--- |
| `Modified` | `darkages/localization/polish/darkages_CK3_l_polish.yml` | `rule_darkages_provisions_upkeep`, `setting_darkages_rule_landless_provisions_none_desc`, `darkages_landless_upkeep_decision` |
| `Added` | `docs/features/FIX_polish-provisions-upkeep/AI_GUIDE.md` | This file |
| `Added` | `docs/features/FIX_polish-provisions-upkeep/HUMAN_OVERVIEW.md` | Plain-English overview |
| `Modified` | `docs/INDEX.md` | Feature table row |

---

## 4. Key Identifiers, Triggers, Modifiers & Invariants

- **New values:** "Dark Ages: Utrzymanie zapasów" (rule), "…nie płacą żadnego utrzymania zapasów…" (option description), "Oblicz roczne utrzymanie zapasów" (decision).
- **Critical Invariants (Do Not Break):** file stays UTF-8 with BOM and LF line endings; no keys added or removed; `#B #Bold ...#!` tags unchanged.

---

## 5. Verification & Known Edge Cases

- **Checks Run:** `git diff` shows exactly 3 changed lines; BOM and LF verified; no other "w zapasach" left in the Polish files.
- **Unverified / Edge Cases:** none; text-only change.
