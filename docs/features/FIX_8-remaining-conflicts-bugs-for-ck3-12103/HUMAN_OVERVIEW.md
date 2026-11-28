[← Back to Index](../../INDEX.md)

# Feature Overview: `FIX_8-remaining-conflicts-bugs-for-ck3-12103`

> **Rule:** Keep this file **100% in English** and easy for non-technical readers/players to understand.

---

## 1. What This Branch Is

This bug-fix branch (`HML` workflow, Issue `#8`) resolves the remaining script bugs, broken follow-up events, outdated tooltip links, and conflicting duplicates uncovered after `update-1.21 (v2.1)` against **Crusader Kings III `1.21.0.3 (Florin)`**. Script, GUI, and localization fixes are applied on this branch and await live `-debug_mode` playtesting before merging.

---

## 2. Why It Was Needed

The major `update-1.21 (v2.1)` update already brought Dark Ages `3.62` onto CK3 `1.21` cleanly and removed the old `1.20` crashes and building conflicts. However, a detailed comparison against the live `1.21.0.3` base game caught several leftover technical bugs — some pre-existing from `3.62` and others from `1.21` UI/localization updates — that silently caused event follow-ups to fail, tax penalties to linger, or tooltips and startup logs to misbehave.

---

## 3. What Changes in Your Game

1. **Steward Tax-Plan Bonuses Migrated to Official `1.21` Domain Taxes (`+10%` to `+25%`):** Updated `darkages_tax_plan1..5` to use the canonical `1.21` character domain tax modifier (`Domain Taxes`, matching the in-game description *"executed in the Domain"*). *(Even though the old holding-tax token still exists in some legacy vanilla modifiers, migrating ensures clean `1.21` character behavior and tooltips.)*
2. **Vassal Bureaucracy Tax Penalty Clears Reliably Below 10 Vassals:** Expanded the cleanup check to cover **all 67** bureaucracy penalty levels (including tiers `3–19`, Administrative `3–24`, and all Celestial `1–24` levels) so rulers who drop below 10 vassals never stay stuck paying extra vassal penalties, and translated a leftover Polish script comment to English.
3. **4 Mismatched Follow-Up Event IDs Standardized:** Aligned event calls and definitions (`.06`, `.07`, `.08`, `.04`, `.05`) in **Piety**, **Piracy**, **Guardian Culture/Religion Conversion**, and **Illnesses (death outcome)** so they match localization keys cleanly with zero script warnings.
4. **Count Title Color & Prosperity Level `19` Fixed:** Fixed the syntax typo (`==` -> `=`) breaking green **Count** (`#tier1`) title color formatting in UI tooltips, and closed the blind spot where counties sitting at exactly **Prosperity `19`** skipped urbanization checks.
5. **Clean Tooltips & Colored `1.21` Titles Across All 9 Languages:** Replaced removed `1.20` concepts (*County Opinion*, *Development*) with *Popular Opinion* and *Prosperity* in the `8` non-Polish perk tooltips (`polish/` was already updated), and synced all missing `1.21` title color entries (`266` / `351` + `65` East Asian titles) across all `9` languages — using official vanilla Polish strings for `polish/` while keeping Mizyks' existing Polish translations intact.
6. **Clean Startup Logs & Conflicting Duplicates Resolved:** Removed `3` obsolete `1.20` defines, eliminated shadowed duplicates in `darkages_defines.txt` (`0.25` vs `0.5` influence), `darkages_county_modifiers.txt` (`darkages_county_merc_traders`), and `darkages_opinions.txt` (`darkages_opinion_relieved`), merged split mercenary define blocks, and removed an unhooked retired nomad herd trigger already replaced by `darkages_zud_complications`.
7. **Live Playtest Watch Items (Unchanged Code — Pending Verification):** Confirm in live `-debug_mode` playtesting how high-baseline siege occupation (`-60` at baseline `70`), post-conquest control loss, and the `3` `v2.1` event fixes (deviant, seneschal, spouse) behave in `1.21.0.3`.

- **Compatibility & Languages:** Expected to remain save-compatible for `1.21.x` campaigns; all `9` language folders remain synchronized and Mizyks' Polish community translations are preserved untouched.

---

## 4. How to Test It

- Launch CK3 `1.21.0.3` with `-debug_mode` and confirm `error.log` reports zero errors on Steward modifiers, `titleformatting.gui`, piracy/piety/guardian/illness events, defines/opinions/county modifiers, and `replace/` localization keys.
- In-game, trigger a Steward tax-plan modifier (`darkages_tax_plan*`) and check your domain income breakdown to confirm the *Domain Taxes* bonus applies cleanly.
- On a realm with `15+` vassals (including Administrative or Celestial realms), drop below `10` vassals and verify the bureaucracy tax modifier disappears cleanly on pulse.
- Inspect Count title colors, *Popular Opinion* / *Prosperity* travel perk tooltips, and new *Silk and Silver* republic titles in both English and Polish UI.
- Siege down a high-baseline county (`~70` baseline) and finish a conquest war to confirm control loss values feel balanced in live play.

---

## 5. Technical Reference & Next Steps

- **For AI agents / maintainers:** [AI_GUIDE.md](AI_GUIDE.md)
- **Out of scope (follow-up `FEATURE_*` branch):** Gameplay balance adjustments for CK3 `1.21.0.3` (*Silk and Silver* / *By God Alone*) — including halving `condottieri` regiment size, overriding `carnival.txt`, adding `control_baseline_add` to Dark Ages county control modifiers, merchant/ecclesiastical economy tuning, new government handling, piracy narrowing, and loan overlap prevention — belong to a dedicated feature/balance branch.
