[← Back to Index](../../INDEX.md)

# Feature Overview: `update-1.21` (CK3 `1.21 Florin` Compatibility & Balance `v2.1`)

> **Author:** Mizyks (PR `#1`, commit `26b6a80`, merged into `main` at `fb4e066`)  
> **For AI agents / exact code details:** [AI_GUIDE.md](AI_GUIDE.md) | **Original Changelog:** [`docs/CHANGES_1.21_EN.md`](../../CHANGES_1.21_EN.md)

---

## 1. What This Branch Is

This branch upgrades **Dark Ages `3.62`** — originally built for CK3 `1.20.1.2` — to run cleanly on **Crusader Kings III `1.21.0.3 (Florin)`**, including the new **Districts**, **Prosperity**, **Popular Opinion**, **Control Baseline**, **Trade / Silk and Silver (`EP5`)**, and **Ecclesiastical (`CE3`)** systems.

---

## 2. Why It Was Needed

CK3 `1.21` rewrote how provinces, buildings, county control, taxes, and development work, and reorganized several vanilla folders:
- Old `1.20` tokens (`development`, `county_opinion`, `tax_mult`, `common_tradeport_01`) stopped working or produced errors.
- Old building overrides clashed with the moved `1.21` files (`special_buildings/`, `holding_buildings/`), risking duplicate buildings and wiped *Silk and Silver* / *By God Alone* features.
- Hardcoded Dark Ages control thresholds (`75`, `90`) and flat control drops (`-50`) broke under `1.21`'s new **baseline of `35`** (where counties naturally settle around `35` instead of `100`, and huge cities drop lower).

---

## 3. What Changes in Your Game

- **Clean CK3 `1.21` Compatibility:** All `156` vanilla overrides were rebased onto `1.21.0.3` using a 3-way merge that preserves Dark Ages ratios while restoring all new vanilla, *Silk and Silver* (`EP5`), and *By God Alone* (`CE3`) features.
- **Adaptive County Control:**
  - Dark Ages event thresholds (like `control brings death`) now scale around the `35` baseline and your county's actual baseline, so prospering large cities aren't permanently treated as lawless.
  - Event, bankruptcy, siege, raid, and conquest control losses scale proportionally with each county's control baseline instead of wiping cities flat.
  - Control and popular opinion modifiers in `1.21` are tuned harder for levies (`-6%` to `-95%`) while preserving Dark Ages tax floors (`TAX_AT_MAX_COUNTY_PROSPERITY = 0.125`, urban taxes `-20%`).
- **Trade & New District Economy Balanced:**
  - Trade sale prices are reduced by `20%` (`SELL_PRICE_SCALAR = 0.8`), keeping Silk & Silver trade routes strong without flooding the mod's gold-scarce economy.
  - New `1.21` district, resource, trade post, manor, and estate incomes are scaled down (`-20%` or `-50%`) to match Dark Ages pacing, while `Charnel Grounds II`, `Cluny Abbey II`, `Great Mosque of Damascus`, `Palace of Ghana`, `Plate Armor`, `Scholarly Circles`, and estate `Watchtowers` keep their Dark Ages effects.
- **Important Original Mod Bug Fixes:**
  - Disinheriting now reads the right counter (`darkages_disinherited_counter`), vassal bureaucracy taxes apply properly at `70–74` vassals and clear below `10`, `darkages_legitimacy.01` works again (fixing the `= =` typo), and errors in `darkages_add_deviant.02`, `darkages_legitimacy.05`, and `darkages_spouse.01` were fixed.
- **Translations:** All `9` localization folders include the new `1.21` tooltips and prosperity text, and `localization/polish/` contains Mizyks' complete Polish translation.

---

## 4. How to Playtest & Known Open Items

- **Recommended in-game checks:**
  1. Watch county control loss when occupying a high-baseline county (`baseline ~70` should lose `-60`) and right after winning a conquest war.
  2. Test `darkages_add_deviant.02`, `darkages_legitimacy.05`, and `darkages_spouse.01` when they fire in normal play.
  3. Verify `darkages_tax_plan1..5` (steward tax-plan event) actually adjusts character tax income cleanly under `1.21`.
- **Follow-up cleanup candidates (not changed in this update):**
  - Pre-existing UI/event typos still open in `gui/titleformatting.gui:L13`, `4` event ID `.0X`/`.X` mismatches (`piety`, `piracy`, `guardian_changes_culture_religion`, `more_illnesses`), the level-`19` gap in `darkages_check_development`, and balancing/filtering for the new `merchant_government`, playable `republic_government` treasuries, `ecclesiastical_government`, and `carnival`.
