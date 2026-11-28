# Antigravity Workspace Rules — Dark Ages (CK3 Mod)

Follow [`AGENTS.md`](AGENTS.md) and [`docs/AI_GUIDE.md`](docs/AI_GUIDE.md) on every task in this repository.

## Non-Negotiable Directives

1. **English-Only Docs & Comments (Strict):**
   - Write **100% of documentation** (`README.md`, `AGENTS.md`, `GEMINI.md`, `docs/**/*.md`), **all script/code comments** (`# ...` in `.txt`, `.gui`, `.mod`, `.yml`), branch names, and commit messages **exclusively in English**.
   - **Exception (In-Game Localization Values Only):** Player-facing strings inside `darkages/localization/<lang>/` remain multilingual across all supported game languages. Add new keys in `english/` first, mirror keys across every language folder, and never overwrite community translations (such as `darkages/localization/polish/`).
2. **Read Docs Before Raw Mod Scripts (and Never Hardcode Vanilla Paths):**
   - Start from [`docs/INDEX.md`](docs/INDEX.md) -> check [`docs/features/update-1.21/`](docs/features/update-1.21/AI_GUIDE.md) -> open only the relevant `docs/01`–`12` file -> inspect raw files in `darkages/` only at targeted paths/line numbers.
   - To inspect or diff the base CK3 installation across different machines/environments, follow [`docs/BASE_GAME_ACCESS.md`](docs/BASE_GAME_ACCESS.md) (resolve `<CK3_ROOT>` dynamically and guide the user if sandboxed/missing).
3. **Mandatory Feature-Branch Dual Docs (`docs/features/<branch-name>/`):**
   - For every branch/feature created after `update-1.21`, create `docs/features/<branch-name>/AI_GUIDE.md` (technical reference for AI agents) AND `docs/features/<branch-name>/HUMAN_OVERVIEW.md` (plain-English gameplay summary for humans) using [`docs/features/_template/`](docs/features/_template/AI_GUIDE.md).
   - Register merged feature folders in `docs/INDEX.md` and update affected `docs/01`–`12` pages.
4. **Protect Mod & Game Invariants:**
   - Keep `.txt`/`.yml` mod files in **UTF-8 with BOM**.
   - Never delete the `6` intentional 1-byte BOM building stubs in `darkages/common/buildings/`.
   - Annotate script changes with clear English tags (`#Darkages`, `#DA_121`, or feature tags).
   - Never commit temporary scratch scripts inside the workspace.
