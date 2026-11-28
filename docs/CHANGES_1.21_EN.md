# Dark Ages 3.62: CK3 1.21 compatibility update (v2.1)

Author of the update: Mizyks (also author of the Polish translation, Workshop ID 3821407408).

This branch brings Dark Ages 3.62 (made for CK3 1.20.1.2) to CK3 1.21.0.3. It has been played and checked with `error.log`. Every line changed by the update carries a comment starting with `DA_121`:

- `DA_121`: the first 1.21 update (1.0)
- `DA_121 2.0`: restored Dark Ages changes
- `DA_121 2.1`: balance for 1.21 systems and error fixes

## 1. How the update was made

- Every vanilla file that Dark Ages overrides was compared in three versions: vanilla 1.20.1.2, then Dark Ages 3.62, then vanilla 1.21.0.3. New 1.21 content was taken over and the Dark Ages changes were applied again on top.
- Where Dark Ages changed a number, its ratio to vanilla was kept: `new value = vanilla 1.21 x (Dark Ages / vanilla 1.20)`. Where Paradox had already used the Dark Ages value in 1.21, the value was left as it is.
- 1442 Dark Ages changes to vanilla files were checked:
  - 1276 kept unchanged,
  - 137 rescaled with the formula above,
  - 129 concern things Paradox removed in 1.21,
  - 6 that were missed at first were restored in 2.0.
- 1.21 moved several building files into `holding_buildings/` and `special_buildings/`. The old paths are overridden with empty files, so the 1.20 copies do not load twice.
- Script fixes for 1.21:
  - `?=` and `is_alive` checks where scopes can now be empty,
  - `development` replaced by `prosperity`,
  - `county_opinion` replaced by `popular_opinion`.

## 2. County control (the biggest change in 1.21)

In 1.21 county control drifts toward a **control baseline**: 35 by default, changed by buildings, settlement size, popular opinion, dread and similar. It no longer drifts toward 100. The base speed is 0.1 per month, plus bonuses.

All values are in `common/script_values/darkages_121_control_values.txt`.

- **Thresholds**: the Dark Ages thresholds (90 / 75 / 50 / 49 / 35 / 20 / 10) are now `min(county baseline, 35 x fraction)`, which gives about 31.5 / 26 / 17.5 / 17 / 12 / 7 / 3.5. A large settlement can lower the baseline by up to -85. These thresholds keep big cities from counting as fully controlled just because their own baseline is low.
- **Control loss in Dark Ages events and decisions**: all 111 losses, plus the bankruptcy penalties, are `Dark Ages value x clamp(baseline, 0, 70) / 70`, evaluated when the event fires.
  - baseline 35: half of the Dark Ages value
  - baseline 70 or more: the full Dark Ages value
  - baseline 0 or below: no loss
- **Control loss from war** uses vanilla 1.21 values, already tuned for 1.21, multiplied by `clamp(baseline, 0, 70) / 35`:
  - occupation after a siege: -30
  - siege looting: -5
  - raided barony: -5 each
  - conquest: -7

  Baseline 35 gives the vanilla loss; baseline 70 gives double. The file `common/on_action/army_on_actions.txt` is a copy of the vanilla 1.21 file with only these 3 lines changed. Conquest uses `common/on_action/darkages_121_conquest_control_on_actions.txt`, and the define `COUNTY_CONTROL_LOSS_ON_HOSTILE_OWNER_CHANGE` is set to 0 for it.
- **Tooltips**: the "control brings death" tooltips state the new thresholds in all 9 languages.

## 3. Economy

| Setting | Value | Note |
|---|---|---|
| `TAX_AT_MAX_COUNTY_PROSPERITY` | 0.125 | vanilla 0.25; keeps the Dark Ages -50% from the old `TAX_AT_MAX_COUNTY_DEVELOPMENT` |
| `NTrade SELL_PRICE_SCALAR` | 0.8 | trade income -20%, like Dark Ages building taxes |
| `NTrade BUY_PRICE_SCALAR` | 0.95 | vanilla |
| `monthly_urban_tax` (settlement size levels 2-10) | x0.8 | |
| `minor_gold_min_value` / `medium_gold_min_value` | 7 / 8 | were 10 / 20 |

Building values in the new 1.21 script-value files (resource buildings, regular buildings, estates, trade posts and others) were rescaled with the ratio rule. Popular opinion and county control levels (new modifier levels in 1.21, `common/modifiers/00_basic_modifiers.txt`):

- tax penalties x0.67, from the Dark Ages define `TAX_AT_ZERO_COUNTY_CONTROL` 0.33
- levy bonuses x1.3, from the Dark Ages define `LEVIES_AT_MAX_COUNTY_DEVELOPMENT` 0.66
- levy penalties x1.2, slightly harder:
  - control levels 0-9: -95% ... -6%
  - popular opinion levels 0-3: -24% ... -6%

## 4. Restored Dark Ages changes (2.0)

1. Great Barracks (`celestial_great_barracks_01`): men-at-arms recruitment cost -5%, stationed maintenance -5%.
2. Scholarly Circles perk: learning per piety level, as in Dark Ages.
3. Charnel Grounds II: `negate_health_penalty_add = 0.05`.
4. Watchtowers 1-6 (estate): capital county control change 0.02.
5. Cluny Abbey II / Great Mosque of Damascus / Palace of Ghana: control baseline 3.75 / 2.5 / 2.5.
6. Plate Armor innovation: heavy infantry and heavy cavalry toughness +5% (half of vanilla).

## 5. Buildings and balance (1.0)

- Military academy (tiers 1/2/3):
  - knight limit 1/2/2,
  - knight effectiveness +0.8 / 1.6 / 2.4%,
  - advantage +5,
  - men-at-arms limit +1 only at tier 3.
- March: hostile raid time 0.2 / 0.225 / 0.27.
- Royal armory: knight effectiveness 0.02 / 0.03.
- Charnel Grounds II: epidemic resistance 5, piety 0.16 per month.
- Royal mausoleum: funeral piety 25 (was 50).
- Cadet-branch decision: the AI founds cadet branches only above duke tier.

## 6. Bugs fixed in the original Dark Ages

- Disinheritance (`00_dynast_interactions.txt`): the interaction read `darkages_disinherited_count`, but the variable that is set is `darkages_disinherited_counter`.
- Vassal taxes (`darkages_vassal_taxes.txt`): the 70-74 vassal step was missing, so the penalty disappeared there.
- Vassal taxes (`darkages_primary_on_actions.txt`): the penalty was never removed after a realm dropped below 10 vassals.
- `darkages_add_deviant.02`: the deviant secret is no longer given to open deviants or children (invalid in 1.21).
- `darkages_legitimacy.05`: the seneschal is appointed only if the position is vacant and allowed.
- `darkages_spouse.01`: the spouse no longer gets an opinion of themself.
- 6 files saved as UTF-8 with BOM, as the game requires.

## 7. Languages

All 9 languages are included. New texts from the update exist in every language. As in 3.62, most non-English files contain the English text.

**Polish** (`localization/polish`) contains the full Polish translation (Mizyks, Workshop ID 3821407408), updated for 1.21. Please keep this folder when updating the mod.

## 8. Removed files

- `localization/english/replace/New Documento de Texto.txt` (empty)

## Known issues (not changed)

- Some hidden events have no loc keys (for example `darkages_add_deviant.03`, `darkages_byz_nerf.01`). This was already the case in 3.62 and is harmless.
- A few duplicated loc keys and a few unused variables exist, as in 3.62.
- Three old defines in `darkages_defines.txt` no longer exist in 1.21 and are ignored:
  - `TAX_AT_ZERO_COUNTY_CONTROL`
  - `LEVIES_AT_MAX_COUNTY_DEVELOPMENT`
  - `TAX_AT_MAX_COUNTY_DEVELOPMENT`
- `army_on_actions.txt` is a vanilla 1.21 copy and must be compared again after each CK3 patch.

## Not yet confirmed in game

- Control loss when a county with a high baseline is occupied (for example baseline 70: -60).
- The conquest loss after a war ends.
- The 3 fixed events (deviant, seneschal, spouse) have not come up in testing yet.
