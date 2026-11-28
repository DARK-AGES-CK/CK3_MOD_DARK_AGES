[← Back to Index](INDEX.md)

# AI Engineering & Maintenance Guide (`Dark Ages`)

> **Mandatory audience:** Every AI agent working in this repository. Read [`AGENTS.md`](../AGENTS.md) and this guide before editing documentation, planning a feature branch, or modifying CK3 scripts in `darkages/`.

---

## 1. Mandatory Workspace Policies

### 1.1 English-Only Policy for Documentation & Comments
- **Always write in English** across:
  - `README.md`, `AGENTS.md`, `GEMINI.md`, `docs/*.md`, and all `docs/features/<branch-name>/*.md` files.
  - All comments (`# ...`) inside CK3 scripts (`.txt`, `.gui`, `.mod`) and `.yml` files.
  - All branch names, commit messages, and PR titles/summaries.
- **Multilingual rule for in-game localization (`darkages/localization/<lang>/`):**
  - The mod itself supports multiple in-game languages (`english`, `french`, `german`, `japanese`, `korean`, `polish`, `russian`, `simp_chinese`, `spanish`).
  - Keep `.yml` localization values multilingual! Author new keys in `localization/english/` first, ensure every language folder defines matching keys (using English fallback text where a translation is unavailable), and **preserve existing community translations** — especially Mizyks' complete Polish translation in `darkages/localization/polish/`.
  - Whenever an AI edits a file that still contains legacy non-English script comments (e.g., the Polish comment in `darkages/common/on_action/darkages_primary_on_actions.txt:L1620`), translate that comment into English in the same pass.

### 1.2 Token-Efficient Research Protocol
Never scan all `105` event files or `156` vanilla overrides blindly:
1. Read [`docs/INDEX.md`](INDEX.md) to map the topic to the right doc (`01`–`12`).
2. Check `docs/features/` to see if a recent branch overrides or extends that subsystem.
3. Read only the relevant baseline doc (`01`–`12`) to get exact file paths, namespaces, and line ranges.
4. When checking vanilla syntax, defines, DLC mechanics, or overrides, follow [`BASE_GAME_ACCESS.md`](BASE_GAME_ACCESS.md) to locate `<CK3_ROOT>` dynamically on the user's machine (or guide the user if unavailable).
5. Open files inside `darkages/` strictly with targeted searches or bounded line reads.

---

## 2. Feature Branch Documentation Standard (`docs/features/<branch-name>/`)

Every unit of work created on a branch **after `update-1.21`** MUST live cleanly documented inside `docs/features/<branch-name>/` (if a branch name contains `/`, replace `/` with `-`).

### Why Two Files Per Branch?
1. **`AI_GUIDE.md` (AI-Facing Contract):** Minimizes token cost and prevents regressions when future AI sessions touch or rebase that code. It documents **exact paths, symbol names, formulas, triggers, modifiers, dependencies, and pitfalls**.
2. **`HUMAN_OVERVIEW.md` (Human-Facing Changelog & Design Brief):** Gives the human maintainer a readable, non-technical summary explaining **what the feature is, why it was built, how it changes gameplay, and how to test it in CK3**.

### Branch Workflow Checklist
1. Create branch from `main` (e.g., `fix-remaining-121-bugs` or `silk-silver-balance`).
2. Create `docs/features/<branch-name>/` from the templates in [`docs/features/_template/`](features/_template/AI_GUIDE.md):
   - [`docs/features/_template/AI_GUIDE.md`](features/_template/AI_GUIDE.md)
   - [`docs/features/_template/HUMAN_OVERVIEW.md`](features/_template/HUMAN_OVERVIEW.md)
3. Implement code changes in `darkages/`, tagging every modified/added line or hunk with a clear English tag (`#DA_<feature>` or `#Darkages`).
4. Finalize both `AI_GUIDE.md` and `HUMAN_OVERVIEW.md` with exact verified file counts, event IDs, test notes, and open edge cases.
5. Before merging into `main` (or immediately upon merge):
   - Add the branch row to the Feature Branches table in [`docs/INDEX.md`](INDEX.md).
   - Update affected baseline docs (`docs/01`–`12`) and `README.md` if architecture, metrics, or open bugs changed.

### Minimal Embedded Reference (Must Be Preserved if Templates Move)
- `AI_GUIDE.md` sections: `Metadata`, `Scope & Architecture`, `Files Added / Modified / Deleted`, `Key Identifiers, Formulas & Invariants`, `Interaction With Existing Systems`, `Verification & Open Risks`.
- `HUMAN_OVERVIEW.md` sections: `What This Branch Does`, `Why It Matters`, `What Changes in Your Game`, `How to Test / Playtest`, `Known Limitations or Next Steps`.

---

## 3. CK3 `1.21+` & Dark Ages Technical Guardrails

### 3.1 Encoding & Parser Rules
- **UTF-8 with BOM:** Save CK3 `.txt` and `.yml` files with UTF-8 BOM (`0xEF 0xBB 0xBF`). Some Paradox parsers fail silently or misread keys/titles without BOM (already fixed on 6 files in `v2.1`).
- **Syntax traps:** Watch for Jomini parser errors like double `= =`, invalid GUI `==` operators, zero-padding mismatches in event IDs (`.04` vs `.4`), and inline `years = { ... }` math where a named `script_value` is required in `1.21`.

### 3.2 Patch Merge & Vanilla Override Discipline
Dark Ages currently maintains **`156` same-path vanilla overrides** plus **`6` 1-byte UTF-8 BOM empty stubs** in `darkages/common/buildings/`.
- **Never delete the 6 BOM stubs** (`00_admin_buildings.txt`, `00_legendary_buildings.txt`, `00_special_buildings.txt`, `00_standard_economy_buildings.txt`, `00_tribal_buildings.txt`, `ccp3_special_buildings.txt`): they block obsolete `1.20` vanilla paths from double-loading while `holding_buildings/` and `special_buildings/` load `1.21` definitions.
- **3-Way Merge Method (established in `update-1.21`):** Follow [`BASE_GAME_ACCESS.md`](BASE_GAME_ACCESS.md) to locate the user's `<CK3_ROOT>/game/` cleanly, compare `vanilla(old)` -> `Dark Ages(current)` -> `vanilla(new)`, take clean vanilla new content, reapply DA hunks, and rescale numeric deltas proportionally using `new_value = vanilla_new * (DA_old / vanilla_old)` unless Paradox already adopted DA's value.
- **High-alert files after every CK3 patch:** `common/on_action/army_on_actions.txt` (full vanilla copy with 3 `DA_121` lines), `common/governments/00_government_types.txt`, `common/laws/00_realm_laws.txt`, `common/modifiers/00_basic_modifiers.txt`, `common/script_values/00_basic_values.txt`, `common/game_rules/00_game_rules.txt` (must keep `advantage_damage_effect` omitted since it lives in `darkages_game_rules.txt`), and all `8` income `script_values/` files added in `v2.1`.

### 3.3 `1.21` Engine Mechanics Never to Re-Break
- Use **`prosperity_level` / `prosperity_growth*` / `change_prosperity_*`** instead of removed `development_*`.
- Use **`popular_opinion` / `popular_opinion_add`** instead of removed `county_opinion*`.
- Use **`control_baseline_add`**, **`monthly_control_change_when_below_baseline_add/mult`**, **`monthly_control_change_when_above_baseline_add`** instead of removed `monthly_county_control_*`.
- Scale dynamic county control losses via **`darkages_121_control_loss_factor`** (events/decisions, `clamp(baseline, 0, 70) / 70`) and **`darkages_121_war_control_loss_factor`** (war/raid/conquest, `clamp(baseline, 0, 70) / 35`), and use **`darkages_121_control_*`** for control thresholds.
- Never replace `tax_mult` blindly: vanilla `1.21` uses `all_tax_mult` on county/holding modifiers and `domain_tax_mult` on character domain modifiers.

### 3.4 Verification Before Completing Any Mod Change
1. Check zero obsolete `1.20` tokens (`development_*`, `county_opinion*`, `monthly_county_control_*`, `tax_mult`, `common_tradeport_01`).
2. Verify all modified building files have zero ID collisions across `game/common/buildings/`.
3. Verify UTF-8 BOM on edited `.txt`/`.yml` files and matching keys across all `9` localization folders.
4. Inspect `Documents/Paradox Interactive/Crusader Kings III/logs/error.log` after launching CK3 in `-debug_mode`.
