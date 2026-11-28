# Repository Rules for Dark Ages (CK3 Mod)

These rules apply unconditionally to **every AI assistant and contributor** working in this repository. Failure to follow these rules causes token waste, broken CK3 scripts, or untracked feature drift.

---

## 1. Mandatory English-Only Policy for Documentation & Comments

- **STRICTLY ENGLISH ONLY** for:
  - All documentation files (`README.md`, `AGENTS.md`, `GEMINI.md`, `docs/*.md`, `docs/features/<branch-name>/*.md`).
  - All code/script comments (`# ...`) across `.txt`, `.gui`, `.mod`, and `.yml` files. Never add Portuguese, Polish, or other non-English code comments. When modifying a file that still has a legacy non-English comment (such as the Polish comment in `darkages/common/on_action/darkages_primary_on_actions.txt`), translate it to English.
  - All Git branch names, commit messages, PR descriptions, and technical identifiers.
- **MULTILINGUAL ALLOWED FOR IN-GAME MOD LOCALIZATION ONLY:**
  - Player-facing strings inside `darkages/localization/<language>/` (`.yml` values) may support any CK3 game language (`english`, `french`, `german`, `japanese`, `korean`, `polish`, `russian`, `simp_chinese`, `spanish`, etc.).
  - `darkages/localization/english/` is the canonical key source. Mirror new keys into all supported language folders so non-English clients never display raw key names, and **always preserve community translations** (especially Mizyks' full Polish translation in `darkages/localization/polish/`).

---

## 2. Token-Efficient Documentation-First Navigation

1. **Start at [`docs/INDEX.md`](docs/INDEX.md)** — use the Quick Routing Table and Catalog instead of scanning `darkages/` broadly.
2. **Read [`docs/AI_GUIDE.md`](docs/AI_GUIDE.md)** if modifying systems, branching, or rebasing after a CK3 patch.
3. **Read [`docs/BASE_GAME_ACCESS.md`](docs/BASE_GAME_ACCESS.md)** whenever inspecting or comparing vanilla CK3 files — never hardcode host-specific `<CK3_ROOT>` paths; use `CK3_GAME_DIR`, user-supplied paths, or OS/Steam discovery and guide the user clearly if inaccessible.
4. **Check `docs/features/`** for recent or active feature-branch documentation (`AI_GUIDE.md` + `HUMAN_OVERVIEW.md`).
5. **Open targeted baseline docs (`docs/01`–`12`)**, then inspect raw `darkages/` scripts only at the documented file path and line range.

---

## 3. Mandatory Feature-Branch Dual Documentation Workflow

Every feature, fix, balance pass, or CK3 update developed on a branch **after `update-1.21`** MUST include a dedicated folder:

`docs/features/<branch-name>/` (sanitize slashes `/` to `-` if needed) containing **BOTH** files in English:

1. **`AI_GUIDE.md` (For AI Agents):** Dense technical specification — branch scope, exact files added/modified/deleted, script IDs/events/modifiers/defines/on_actions touched, invariants/formulas, known edge cases, and verification steps.
2. **`HUMAN_OVERVIEW.md` (For Human Players & Maintainers):** Clear, jargon-free explanation — what the branch does, why it exists, exact in-game gameplay impact, how to test it, and open items.

- Copy starter templates from [`docs/features/_template/`](docs/features/_template/AI_GUIDE.md).
- Before/upon merging a feature branch into `main`: add its entry to `docs/INDEX.md` and update any affected baseline pages (`docs/01`–`12`).
- See [`docs/features/update-1.21/`](docs/features/update-1.21/AI_GUIDE.md) as the reference example.

---

## 4. CK3 `1.21+` & Dark Ages Technical Invariants

- **Target game version:** CK3 `1.21.0.3 (Florin)` (`supported_version="1.21.*"`), mod version `3.62 + CK3 1.21 update v2.1`.
- **File encoding:** Always save CK3 `.txt` and `.yml` files as **UTF-8 with BOM** (matches Paradox Jomini parser requirements).
- **Tag every script edit:** Mark new/changed lines with a short inline English tag such as `#Darkages`, `#DA_121`, or `#DA_<feature>` so future 3-way patch merges can isolate mod intent immediately.
- **Preserve the 6 empty 1-byte BOM building stubs:** Do NOT delete `00_admin_buildings.txt`, `00_legendary_buildings.txt`, `00_special_buildings.txt`, `00_standard_economy_buildings.txt`, `00_tribal_buildings.txt`, or `ccp3_special_buildings.txt` in `darkages/common/buildings/` — they intentionally suppress legacy vanilla paths while `holding_buildings/` and `special_buildings/` load the `1.21` files.
- **Vanilla overrides (`156` files, incl. `common/on_action/army_on_actions.txt`):** Whenever Paradox patches CK3, perform a 3-way comparison (`vanilla old` -> `Dark Ages` -> `vanilla new`) and verify zero unintended wiped blocks or dead tokens.
- **Workspace hygiene:** Never leave temporary analysis scripts or scratch outputs in the repository root or `docs/`. Validate changes with CK3 `-debug_mode` (`error.log`).
