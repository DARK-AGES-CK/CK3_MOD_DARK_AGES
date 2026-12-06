[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FIX_issue7-quick`

> **Rule:** Keep this file **100% in English**, dense, and strictly factual. Update every section before merging into `main`.

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FIX_issue7-quick` |
| **Target CK3 Version** | `1.21.x` |
| **Status** | `In Progress` |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Inline Code Tag** | `# DA_121 issue7` |

---

## 2. Technical Scope & Design

- **Problem / Goal:** issue #7 points 1, 6 and the loan part of 7.
- **Architectural Approach:**
  - Condottieri: `stack = 50` → `25` (Dark Ages halves all heavy cavalry).
  - Piracy: every `is_coastal = yes` (province scope, inside `any_held_county.any_county_province`) is now `is_coastal = yes has_port_district = yes` (vanilla scripted trigger `province_has_district = port_district`). `is_coastal` keeps river-only ports out.
  - Loans: Silk and Silver merchant loans are `story_cycle_loan` stories owned by the debtor; the merchant loan interaction (`loan_money_interaction`) and the AI important action require `gold <= gdp_loan_money_debt_threshold_value` (vanilla `-25`) in the recipient's scope.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose & Symbols Changed |
| :---: | :--- | :--- |
| `Modified` | `darkages/common/men_at_arms_types/00_cultural_maa_types.txt` | `condottieri` stack 25 |
| `Modified` | `darkages/events/darkages_piracy.txt` | 9 coastal checks + `has_port_district` |
| `Modified` | `darkages/common/decisions/darkages_decisions.txt` | `darkages_finance_pirates_decision` (2 checks); `darkages_loan_dec` `is_valid_showing_failures_only` + `custom_tooltip { NOT = { any_owned_story = { story_type = story_cycle_loan } } }` |
| `Added` | `darkages/common/script_values/gdp_merchant_values.txt` | Copy of vanilla 1.21.0.3; `gdp_loan_money_debt_threshold_value` = `-1000000` while `darkages_loan_count/duke/king/emperor` is active, else `-25` |
| `Modified` | `darkages/localization/*/darkages_121_l_*.yml` (9) | `darkages_121_loan_native_debt_tt` |
| `Added` | `docs/features/FIX_issue7-quick/*` | Branch docs |
| `Modified` | `docs/INDEX.md` | Feature table row |

---

## 4. Key Identifiers, Triggers, Modifiers & Invariants

- **Critical Invariants (Do Not Break):** `gdp_merchant_values.txt` is a full vanilla copy and must be re-diffed after every CK3 patch; files stay UTF-8 with BOM and LF.
- `gdp_loan_money_debt_threshold_value` is evaluated in the potential borrower's character scope (interaction `scope:recipient`, important action `every_ruler`).

---

## 5. Verification & Known Edge Cases

- **Checks Run:** diff limited to the lines above; BOM verified.
- **Unverified / Edge Cases:** in-game test pending (see HUMAN_OVERVIEW). Loans already running in an existing save are not cancelled; the checks only block taking a new loan.
