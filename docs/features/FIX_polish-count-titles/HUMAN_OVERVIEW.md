[← Back to Index](../../INDEX.md)

# Feature Overview: `FIX_polish-count-titles`

> **Rule:** Keep this file **100% in English** and easy for non-technical readers/players to understand.

---

## 1. What This Branch Is

A small fix for the Polish translation: two count titles were mistranslated, so Polish players saw wrong words in front of every feudal count's name.

---

## 2. Why It Was Needed

While testing the `FIX_8` branch, the county tooltip showed "Liczba Mieszko (Cieszyn)". "Liczba" means "number" in Polish: the English word "Count" was translated as the verb "to count" instead of the noble title. The Roman title "Comes" was translated the same way as the English verb "comes" ("Nadchodzi").

---

## 3. What Changes in Your Game

- **Feudal count title (Polish):** "Liczba" → "Hrabia".
- **Roman count title (Polish):** "Nadchodzi" → "Komes".
- **Compatibility / Languages:** Text-only change in the Polish localization. No gameplay or save-game impact. Other languages are untouched.

---

## 4. How to Test It

- Play in Polish and hover over a feudal count (for example a county holder in Poland). The title should read "Hrabia".
- Hover over a count with Roman-style titles (Byzantine/Roman cultures). The title should read "Komes".

---

## 5. Technical Reference & Next Steps

- **For AI agents / maintainers:** [AI_GUIDE.md](AI_GUIDE.md)
- **Open items / follow-ups:** The same two lines also exist in the separate Polish translation mod on the Steam Workshop (ID `3821407408`) and should be fixed there by its author (Mizyks).
