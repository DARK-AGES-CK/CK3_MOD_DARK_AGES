[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FIX_polish-wiki-translation`

> **Rule:** Keep this file **100% in English**, dense, and strictly factual. Update every section before merging into `main`.

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FIX_polish-wiki-translation` (from `Wiki`) |
| **Target CK3 Version** | `1.21.x` |
| **Status** | `In Progress` |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Inline Code Tag** | none (wiki text only) |

---

## 2. Technical Scope & Design

- **Problem / Goal:** the Polish wiki pages were compared line by line with the English pages, the official Polish CK3 1.21.0.3 localization and the Polish Dark Ages localization. Fixed: changed meanings, unofficial game terms, rule/decision names that differ from the game, English-style Title Case, capitalised "Twój/Cię", calques and grammar. Every change was approved by the Polish translator (Mizyks).
- **Architectural Approach:** text-only rewrite of the 15 Polish `.mdx` pages, keeping every component, prop, link and table row identical to the original structure. Polish labels updated in the sidebar (`astro.config.mjs`), topic labels (`src/config/contribute.ts`), the page sidebar home label and the Polish block of the contribute editor strings.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose & Symbols Changed |
| :---: | :--- | :--- |
| `Modified` | `wiki/src/content/docs/pl/**/*.mdx` (15 files) | Polish page text |
| `Modified` | `wiki/astro.config.mjs` | `pl:` sidebar labels |
| `Modified` | `wiki/src/config/contribute.ts` | `pl` topic labels |
| `Modified` | `wiki/src/config/contribute-i18n.ts` | `pl` editor strings; `cardCountLabel` now uses the three Polish plural forms (1 karta, 2–4 karty, 5+ kart, 12–14 kart) |
| `Modified` | `wiki/src/components/PageSidebar.astro` | `pl.home` label |
| `Added` | `docs/features/FIX_polish-wiki-translation/AI_GUIDE.md` | This file |
| `Added` | `docs/features/FIX_polish-wiki-translation/HUMAN_OVERVIEW.md` | Plain-English overview |

---

## 4. Key Identifiers, Triggers, Modifiers & Invariants

- **Terms now used (official Polish CK3):** mistrz szpiegów, osobisty medyk, osobisty strażnik, postrach, powszechna opinia, wartość bazowa kontroli, dzielnice, przewaga w wojnie, renoma, walka (Martial), poszukiwacz przygód, dzud.
- **Dark Ages names as in the Polish localization:** rules ("Okres ochronny", "Podatki od wasali", "Utrzymanie zapasów", "Złożony Postrach"…) and decisions ("Sfinansuj operację piracką", "Ćwicz walkę z mistrzem ostrzy"…). "Zwołaj stan Państwowy" and "Przywróć zwykłe podatki" are the translator's new names; the matching Polish mod localization change is planned separately on `HML`.
- **Critical Invariants (Do Not Break):** English and Portuguese pages untouched; component structure of each Polish page identical to the English page (checked by counting components, links and table rows).

---

## 5. Verification & Known Edge Cases

- **Checks Run:** per-page count of components, hrefs, card props and table rows equals the English page; files stay UTF-8 (no BOM) with LF.
- **Unverified / Edge Cases:** the site was not built locally (no Node.js on the author's machine); the build runs when `Wiki` is merged into `main`.
