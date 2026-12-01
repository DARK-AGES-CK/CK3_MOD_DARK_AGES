[← Back to Index](../../INDEX.md)

# Feature Overview: `FIX_polish-wiki-translation`

> **Rule:** Keep this file **100% in English** and easy for non-technical readers/players to understand.

---

## 1. What This Branch Is

A full review of the Polish wiki translation by the Polish translator (Mizyks). Every Polish page was compared with the English page and with the Polish text of the game and the mod.

---

## 2. Why It Was Needed

Several Polish sentences said something different from the English text (for example "drag on" instead of "hurt for years", "hunts" translated as "long journeys", "ports" as "city districts"). Many game terms did not match the names Polish players see in CK3 or in Dark Ages, and titles used English-style capital letters.

---

## 3. What Changes in Your Game

- **Nothing in the game itself:** this is a wiki-only change.
- **Polish wiki:** corrected meanings, official Polish CK3 terms, the exact Polish names of Dark Ages rules and decisions, normal Polish capitalisation, and fixed Polish labels in the menu and the wiki editor (including correct plural forms for the card counter).
- **Compatibility / Languages:** only Polish wiki text changes. English and Portuguese pages are untouched.

---

## 4. How to Test It

- Open the Polish wiki and go through the pages from the menu.
- In the editor (`/pl/contribute/`), add 5 cards and check that the counter says "5 kart".

---

## 5. Technical Reference & Next Steps

- **For AI agents / maintainers:** [AI_GUIDE.md](AI_GUIDE.md)
- **Open items / follow-ups:** the two loan boxes (decisions page and CK3 1.21 guide) will be rewritten after the loan block from PR #23 is merged; the new decision names "Zwołaj stan Państwowy" and "Przywróć zwykłe podatki" still have to be changed in the mod's Polish localization.
