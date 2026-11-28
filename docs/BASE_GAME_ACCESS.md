[← Back to Index](INDEX.md)

# Base Game Access & AI Onboarding Guide (`<CK3_ROOT>`)

> **Purpose:** Allow **any AI assistant on any machine, OS, or environment** to locate, validate, read, and analyze the base **Crusader Kings III** installation (`<CK3_ROOT>`) **and** guide the human user step-by-step — without relying on hardcoded host paths.

---

## 1. Core Principles

1. **Strictly Read-Only on Vanilla Files:** Treat `<CK3_ROOT>` as read-only reference data. Never create, modify, or delete any file inside `<CK3_ROOT>`.
2. **Never Hardcode Machine-Specific Paths:** Every contributor runs CK3 on a different drive, OS, container, or remote share. Never commit personal paths (drive letters, local usernames, RDP shares) into repository docs or scripts; always resolve `<CK3_ROOT>` dynamically via `CK3_GAME_DIR`, user input, or OS discovery.
3. **Never Guess Vanilla `1.21+` Mechanics:** Always verify modifiers, triggers, effects, defines, building IDs, and game concepts directly against `<CK3_ROOT>/game/`.

---

## 2. AI-to-User Guided Onboarding Protocol

When a new user opens this repository and asks an AI assistant to inspect, study, or update the mod against the base CK3 game:

1. **Try Read-Only Auto-Discovery First (Quietly):**
   Check `$CK3_GAME_DIR` / `$env:CK3_GAME_DIR`, then Steam's `libraryfolders.vdf`, then standard OS paths (Section 3).
2. **If Not Found or Blocked by a Sandbox, Guide the User Clearly:**
   Ask the user in plain language and give them these exact instructions:
   - **How to find `<CK3_ROOT>` in Steam:** Open Steam -> right-click **Crusader Kings III** -> **Manage** -> **Browse local files** -> copy the folder address (the folder containing `game/` and `launcher/`).
   - **Choose the connection method that fits the user's AI tool:**
     - **Option A — Local Terminal / Unrestricted Agent (Easiest):** Paste the `<CK3_ROOT>` path in chat, or set `CK3_GAME_DIR` for the session.
     - **Option B — Sandboxed IDE Workspace:** Add `<CK3_ROOT>` (or `<CK3_ROOT>/game`) as an additional **read-only workspace/context folder** in IDE settings so the AI can read vanilla files safely without disabling security rules.
     - **Option C — Cloud / Remote Container Agent (No Local Disk Access):** Export a small temporary copy outside this repository containing **only** text scripts — `launcher/launcher-settings.json`, `game/common/`, and `game/events/` (skip heavy binary folders like `gfx/`, `music/`, `sound/`, and `map_data/`).
3. **Confirm Setup Back to the User Immediately:**
   Once `<CK3_ROOT>` is readable, report four items concisely to the user before proceeding:
   - Detected CK3 `version` and `rawVersion` (from `launcher-settings.json`).
   - Compatibility match against `supported_version` in `darkages/descriptor.mod`.
   - Installed major expansions / DLCs found under `<CK3_ROOT>/game/dlc/`.
   - Which study or comparison task can start right away.

---

## 3. Dynamic `<CK3_ROOT>` Discovery Order

Resolve `<CK3_ROOT>` (the root folder that contains `game/` and `launcher/`) in this exact priority order:

| Priority | Source | How to Resolve / Configure |
| :---: | :--- | :--- |
| **1** | **Environment Variable (`CK3_GAME_DIR`)** | Check `$env:CK3_GAME_DIR` (PowerShell) or `$CK3_GAME_DIR` (bash/zsh). Users can set it locally per session:<br>- PowerShell: `$env:CK3_GAME_DIR = '<path-to-Crusader Kings III>'`<br>- bash/zsh: `export CK3_GAME_DIR='<path-to-Crusader Kings III>'` |
| **2** | **User-Supplied Path in Chat** | Accept whatever local path, WSL mount, or RDP/UNC network mount the user provides (e.g., `\\tsclient\<Drive>\SteamLibrary\steamapps\common\Crusader Kings III`). |
| **3** | **Steam `libraryfolders.vdf` (Cross-Drive)** | Read Steam's `libraryfolders.vdf`, extract all `"path"` entries, and check `<library>/steamapps/common/Crusader Kings III` under each library root:<br>- Windows: `C:\Program Files (x86)\Steam\steamapps\libraryfolders.vdf`<br>- Linux / SteamOS: `~/.local/share/Steam/steamapps/libraryfolders.vdf` or `~/.steam/steam/steamapps/libraryfolders.vdf`<br>- macOS: `~/Library/Application Support/Steam/steamapps/libraryfolders.vdf` |
| **4** | **Default OS / Store Locations** | Fallback scan:<br>- **Windows (Steam):** `C:\Program Files (x86)\Steam\steamapps\common\Crusader Kings III`<br>- **Windows (Game Pass / GOG):** `<Drive>:\XboxGames\Crusader Kings III\Content` or `<Drive>:\GOG Games\Crusader Kings III`<br>- **WSL (Windows host mounts):** `/mnt/<drive>/Program Files (x86)/Steam/steamapps/common/Crusader Kings III` or `/mnt/<drive>/SteamLibrary/...`<br>- **Linux (Native / Flatpak):** `~/.local/share/Steam/steamapps/common/Crusader Kings III` or `~/.var/app/com.valvesoftware.Steam/.../Crusader Kings III`<br>- **macOS:** `~/Library/Application Support/Steam/steamapps/common/Crusader Kings III` |
| **5** | **Sandboxed / Unreachable Fallback** | Stop and guide the user with Section 2 instead of guessing vanilla game structure. |

---

## 4. Validation Checklist Before Studying

Before running diffs or analyzing vanilla compatibility, validate `<CK3_ROOT>`:

1. **Read Game Version:** Inspect `<CK3_ROOT>/launcher/launcher-settings.json` (`version`, `rawVersion`, `gameDataPath`) and compare against `supported_version` in `darkages/descriptor.mod` and `darkages.mod`.
2. **Verify Script Roots Exist:** Confirm `<CK3_ROOT>/game/common/` and `<CK3_ROOT>/game/events/` are present and readable.
3. **Inventory Installed DLCs:** Read `<CK3_ROOT>/game/dlc/dlc*/dlc*.dlc` (`name`, `path`, `localizable_name`) so you know whether expansions like *Silk and Silver* (`dlc031_ep5`), *By God Alone* (`dlc030_ce3`), *All Under Heaven* (`dlc022_ep4`), *Khans of the Steppe* (`dlc020_ce2`), and *Roads to Power* (`dlc014_ep3`) are installed.

---

## 5. Base Game Research Map & Runtime Logs

### 5.1 What to Read Inside `<CK3_ROOT>/game/`

| Study / Debug Question | Exact Vanilla Subfolder (`<CK3_ROOT>/game/...`) | What It Tells You |
| :--- | :--- | :--- |
| Engine rules & numeric constants | `common/defines/00_defines.txt`, `common/defines/ai/00_ai.txt`, `common/defines/00_graphics.txt` | Valid define section/key names and vanilla defaults |
| Official Paradox documentation | `common/**/_*.info`, `events/_events.info` | Syntax specs, valid scopes, keys, and parameter docs written by Paradox |
| Valid modifier keys | `common/modifier_definition_formats/*.txt`, `common/modifiers/` | Exact active modifier tokens (e.g., `popular_opinion_add`, `prosperity_growth`, `control_baseline_add`, `all_tax_mult`, `domain_tax_mult`) |
| Valid tooltip concepts & aliases | `common/game_concepts/*.txt` | Valid `[concept|E]` links and aliases (e.g., `prosperity` alias, `popular_opinion`) |
| Scripted API helpers | `common/scripted_triggers/`, `common/scripted_effects/`, `common/script_values/` | Valid trigger/effect signatures (e.g., `change_authority_effect`, `has_port_district`) |
| Buildings & `1.21` Districts | `common/districts/`, `common/buildings/` (`holding_buildings/`, `special_buildings/`, `regular_district_buildings/`, `resource_district_buildings/`) | Exact vanilla building/district paths (critical to prevent ID collisions and double-loading) |
| Governments, Laws & Expansion Systems | `common/governments/`, `common/laws/`, `common/house_unities/`, `common/trade/`, `common/trade_tasks/`, `common/puppets/`, `common/situation/situations/` | `merchant_government`, playable `republic_government`, `ecclesiastical_government`, trade goods/routes, puppets, situations |
| Vanilla gameplay overrides | Targeted path mirroring `darkages/<subpath>` | Exact vanilla baseline for any of Dark Ages' `156` overridden `.txt` files |

### 5.2 Runtime Debug Logs & Engine `script_docs` Export (User Data Path, Not `<CK3_ROOT>`)

CK3 runs on Paradox's **Clausewitz/Jomini C++ engine** with plaintext game scripts — **no binary decompilation or Unity tooling is needed**. Runtime errors and official engine script dumps appear when CK3 launches with `-debug_mode` under the user's Paradox Interactive logs directory:
- **Windows:** `%USERPROFILE%\Documents\Paradox Interactive\Crusader Kings III\logs\error.log`
- **Linux / SteamOS:** `~/.local/share/Paradox Interactive/Crusader Kings III/logs/error.log`
- **macOS:** `~/Documents/Paradox Interactive/Crusader Kings III/logs/error.log`

Guide the user to launch CK3 in Debug Mode (`Steam Launch Options: -debug_mode`, or via Paradox Launcher settings) and share `error.log` whenever testing script changes. When an AI or modder needs the authoritative engine-supported list of **triggers, effects, modifiers, scopes, and event targets** for a new CK3 patch, ask the user to open the in-game console (`~` / `` ` ``) in `-debug_mode` and run `script_docs`, which writes the official engine reference `.log` files directly into that same `logs/` folder.

---

## 6. Standard Repeatable AI Analysis Workflows

Run read-only comparison scripts outside the repository (inline command or agent scratch dir — **never commit temporary scripts**):

1. **Same-Path Override Block Audit:** Walk every `.txt` file under `darkages/` that also exists at `<CK3_ROOT>/game/<rel>`. Extract top-level blocks (`depth === 0`) and report any vanilla block missing in `darkages/` (wiped new patch features) or mod-only top-level block absent in vanilla (removed legacy entries).
2. **Obsolete Token Scan:** Compare modifier assignments, scripted triggers/effects, building IDs, and `[concept|E]` localization tags inside `darkages/` against sets collected from `<CK3_ROOT>/game/common/`.
3. **Cross-Folder Building Collision Audit:** Index every top-level building ID across **all** subdirectories of `<CK3_ROOT>/game/common/buildings/` (`ID -> relative_path`), then confirm every ID in `darkages/common/buildings/` either matches the exact same `relative_path` or suppresses an old path via a `1`-byte UTF-8 BOM empty stub.
4. **Defines Diff Audit:** Parse `Section.KEY` across `<CK3_ROOT>/game/common/defines/**/*.txt` and compare against `darkages/common/defines/**/*.txt` (`darkages_defines.txt`, `zz_darkages_121_economy_defines.txt`, `zzzz_darkages_ai.txt`).
5. **3-Way Patch Merge & Ratio Rescaling:** For every overridden file after a CK3 patch, compare `vanilla(old)` -> `Dark Ages(current)` -> `vanilla(new)`. Preserve all new vanilla blocks, reapply `#Darkages` / `#DA_121` hunks, and rescale numeric adjustments via `new_value = vanilla_new * (DA_old / vanilla_old)` unless Paradox already adopted DA's target value.

---

## 7. Performance, Network-Mount & Parsing Notes

- **Scan selectively (especially over RDP / UNC shares):** Only traverse targeted text subfolders (`common/defines`, `common/buildings`, `common/modifiers`, `events/`, etc.). Never recursively index `gfx/`, `music/`, `sound/`, `map_data/`, `fonts/`, or `history/` unless a task specifically concerns portraits, provinces, or assets.
- **Strip UTF-8 BOM (`\uFEFF`) on read:** Paradox `.txt` and `.yml` files start with a UTF-8 BOM; always strip leading BOM before regex parsing top-level keys, and preserve UTF-8 BOM when saving any file inside `darkages/`.
- **Avoid shell-quoting issues on Windows:** Prefer reading/analyzing via a short script piped to `node` or `python` from scratch/stdin rather than complex nested inline quotes.
