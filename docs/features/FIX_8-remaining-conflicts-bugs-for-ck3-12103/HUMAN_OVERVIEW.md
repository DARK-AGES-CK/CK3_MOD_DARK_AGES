[← Back to Index](../../INDEX.md)

# Feature Overview: `FIX_8-remaining-conflicts-bugs-for-ck3-12103`

> **Rule:** Keep this file **100% in English** and easy for non-technical readers/players to understand.

---

## 1. What This Branch Is

This bug-fix branch (`HML` workflow, Issue `#8`) resolves the remaining script bugs, broken follow-up events, outdated tooltip links, and conflicting duplicates uncovered after `update-1.21 (v2.1)` against **Crusader Kings III `1.21.0.3 (Florin)`**, plus three follow-up fixes found during Round 1 live playtesting.

---

## 2. Why It Was Needed

The major `update-1.21 (v2.1)` update already brought Dark Ages `3.62` onto CK3 `1.21` cleanly and removed the old `1.20` crashes and building conflicts. However, comparing against the live `1.21.0.3` base game and running Round 1 in-game testing revealed several leftover technical issues — including missing UTF-8 BOM file headers from the first fix commit, Vassal Bureaucracy overcounting barons and mayors compared to CK3's Vassal Limit, and a pre-existing Spymaster event bug that could pick your own ruler as the enemy.

---

## 3. What Changes in Your Game

1. **Steward Tax-Plan Bonuses (`+10%` to `+25%` Domain Taxes — Confirmed Live):** Migrated `darkages_tax_plan1..5` to `1.21`'s canonical *Domain Taxes* modifier (`domain_tax_mult`), verified in live play (`+10%` Domain Taxes with Plan 1).
2. **Vassal Bureaucracy Matches CK3 Vassal Limit & Clears Cleanly Below 10:**
   - Bureaucracy tax tiers now count **only landed Count-tier and higher direct vassals** (including Count+ Prince-Bishops/Archbishops) — matching the Vassal Limit displayed in the Realm window and ignoring mayors, castle barons, temple barons, and landless noble families.
   - Closed the leftover `70–74` vassal gap in Administrative realms so all `67` tiers apply continuously without holes.
   - Expanded the quarterly cleanup check across all `67` bureaucracy modifiers (`Standard 1–19`, `Administrative 1–24`, `Celestial 1–24`) so dropping below 10 Count+ vassals always clears the penalty, and translated a leftover Polish script comment to English.
3. **Spymaster Capture Events Never Target Yourself (`darkages_spymaster.01`, `.05`, `.13`):** Added foreign-ruler exclusions so captured-spy and asset events never pick your own character or your top liege as the foreign enemy ruler (fixing the bug where `darkages_spymaster.05` gave your ruler an opinion of themself).
4. **4 Mismatched Follow-Up Event IDs Standardized (Confirmed Live):** Aligned event calls and definitions (`.06`, `.07`, `.08`, `.04`, `.05`) in **Piety**, **Piracy**, **Guardian Culture/Religion Conversion**, and **Illnesses (death outcome)** — all confirmed firing cleanly in game.
5. **Count Title Color & Prosperity Level `19` Fixed:** Fixed the syntax typo (`==` -> `=`) breaking green **Count** (`#tier1`) title color formatting in UI tooltips (confirmed live), and closed the blind spot where counties at exactly **Prosperity `19`** skipped urbanization checks.
6. **Clean Tooltips & Colored `1.21` Titles Across All 9 Languages:** Replaced removed `1.20` concepts (*County Opinion*, *Development*) with *Popular Opinion* and *Prosperity* in the `8` non-Polish perk tooltips (`polish/` was already updated), and synced all missing `1.21` title color entries across all `9` languages while preserving Mizyks' Polish community translations intact.
7. **Clean Startup Logs & UTF-8 BOM Encoding Restored:** Removed `3` obsolete `1.20` defines, eliminated shadowed duplicates (`darkages_defines.txt`, `darkages_county_modifiers.txt`, `darkages_opinions.txt`), merged split mercenary blocks, removed retired `darkages_herd_complications`, and restored **UTF-8 BOM** headers on all `9` earlier edited `.txt` files so CK3 `error.log` reports zero encoding warnings.

- **Compatibility & Wiki Note:** Save-compatible for `1.21.x` campaigns (any outdated bureaucracy penalty clears automatically on the next quarterly pulse). Once `FIX_8` and `FEATURE_dark-ages-wiki` are synced, update the `6` trilingual wiki guides (`realm/vassals-and-bureaucracy.mdx` and `updates/ck3-1-21-guide.mdx` in EN/PT-BR/PL) so player documentation matches the Count+ bureaucracy rule.

---

## 4. How to Test It

- Launch CK3 `1.21.0.3` with `-debug_mode` and confirm `error.log` has **zero** `should be in utf8-bom encoding` warnings and **zero** self-opinion errors on `darkages_spymaster.05`.
- Load a realm with fewer than `10` Count+ vassals plus mayors/barons (e.g., King of Poland at `9/16` Vassal Limit): run `event darkages_vassal_bureaucracy.01` (or wait for the next quarterly pulse) and verify any old bureaucracy penalty disappears cleanly; raise Count+ vassals to `10` to confirm tier 1 applies, then drop back to `9` to confirm it clears.
- Trigger `event darkages_spymaster.05` and choose the Torture or Ransom option to confirm `enemy_ruler` is a foreign ruler rather than yourself.
- Finish a conquest war and verify `darkages_121_on_conquest_control` behavior on a conquered county (Round 1 already confirmed `-60` occupation + `-10` looting control drop on baseline `>= 70`, and confirmed `add_deviant.02`, `legitimacy.05`, and `spouse.01` run error-free).

---

## 5. Technical Reference & Next Steps

- **For AI agents / maintainers:** [AI_GUIDE.md](AI_GUIDE.md)
- **Out of scope (follow-up `FEATURE_*` branch):** Gameplay balance adjustments for CK3 `1.21.0.3` (*Silk and Silver* / *By God Alone*) — including halving `condottieri` regiment size, overriding `carnival.txt`, adding `control_baseline_add` to Dark Ages county control modifiers, merchant/ecclesiastical economy tuning, new government handling, piracy narrowing, and loan overlap prevention — belong to a dedicated feature/balance branch.
