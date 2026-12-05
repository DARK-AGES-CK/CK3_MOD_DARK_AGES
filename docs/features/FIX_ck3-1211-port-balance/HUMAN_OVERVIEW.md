[← Back to Index](../../INDEX.md)

# Feature Overview: `FIX_ck3-1211-port-balance`

> **Rule:** Keep this file **100% in English** and easy for non-technical readers/players to understand.

---

## 1. What This Branch Is

This branch makes Dark Ages work with CK3 patch 1.21.1 and adds a balance pass on taxes and buildings, fewer AI conquerors, and fixes for many small errors in Dark Ages events.

---

## 2. Why It Was Needed

- Paradox patch 1.21.1 changed many files that Dark Ages replaces, so the mod was missing new game content and produced thousands of errors.
- Players reported that income was too high, building skill bonuses stacked too much, and too many rulers became Conquerors.
- Several Dark Ages events produced script errors when a character died, had no dynasty, or was in an unusual situation.

---

## 3. What Changes in Your Game

- **CK3 1.21.1 support:** all new 1.21.1 content is included, with the usual Dark Ages reductions (new levy and tax buildings give 80% of vanilla).
- **Lower taxes from farming, crafts, mining, forestry and trade:** farming and crafts give 65% of vanilla, mining and forestry 70%, trade 75%. Religious, civic, city and sea taxes are unchanged.
- **Building skill bonuses:** a building only gives a skill bonus at its last level, and never more than +1. The Palace of Ctesiphon gives +1 Learning at level 2.
- **Building advantage:** fortifications and similar buildings give the same combat advantage as in vanilla again. The Dark Ages military academy bonus stays.
- **Fewer Conquerors:** the "Conqueror Frequency" game rule now defaults to "Few" (half the chance). You can still change it before starting a game.
- **Event fixes:** Dark Ages events no longer break when a character is dead, has no dynasty, is not at court, already has a hook, or cannot marry.
- **Compatibility:** start a new game for the tax and conqueror changes. Only English tags were added to scripts; translations are unchanged.

---

## 4. How to Test It

- Start a new game with `-debug_mode` and check that `error.log` has no new errors from Dark Ages files.
- Watch a few kingdoms (France, the HRE, Poland, Byzantium) for 30-50 years in observer mode: in peace their income should stay positive.
- Look at building tooltips: skill bonuses only on the last level, at most +1.
- Check the game rules screen: Conqueror Frequency should show "Few".

---

## 5. Technical Reference & Next Steps

- **For AI agents / maintainers:** [AI_GUIDE.md](AI_GUIDE.md)
- **Open items / follow-ups:** confirm the last 3 event fixes in a longer observer run; remove 7 duplicated Polish localization keys for the advantage game rule.
