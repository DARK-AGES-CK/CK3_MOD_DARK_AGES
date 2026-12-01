[← Back to Index](../../INDEX.md)

# Feature Overview: `FEATURE_dark-ages-wiki`

> **Rule:** Keep this file **100% in English** and easy for non-technical readers/players to understand.

---

## 1. What This Branch Is

This branch adds a **standalone, player-focused Dark Ages Wiki** built with Astro and Starlight under `wiki/`, ready to publish on **GitHub Pages** (`https://dark-ages-ck.github.io/CK3_MOD_DARK_AGES/`) with **English**, **Português (BR)**, and **Polski** editions — completely separated from the playable Crusader Kings III mod files (`darkages/`) and developer documentation (`docs/`).

---

## 2. Why It Was Needed

Existing documentation under `docs/` was written for modders and AI contributors (listing `.txt` script paths, line numbers, and technical defines). Players picking up **Dark Ages** on **CK3 `1.21` (Florin)** needed a serious, approachable survival encyclopedia explaining how the mod actually changes gameplay — without needing to understand mod code.

---

## 3. What You Get in the Wiki

- **Custom Dark Medieval Design (*"Iron & Parchment Grimoire"*):** Charcoal slate backgrounds, vellum typography (`Cinzel` + `Source Sans 3`), pure heraldic gold highlights (dark mode by default with an illuminated parchment light mode), instant built-in search, wider centered reading columns, generously spaced responsive tables (turning into clean labeled cards on mobile), and a slim right-hand outline panel that can be resized by dragging, collapsed into a compact rail, or used for quick-jump shortcuts across guides.
- **Original Text-Free CK3/CK2 Artwork:** Six bespoke oil-painting-inspired banners and an emblem crest derived from the mod logo — keeping image files clean while all text, badges, and buttons render crisply in HTML/CSS across all three languages.
- **14 Complete Player Guides × 3 Languages (`42` Pages Total):**
  - *Survival Mindset* (*10 Vanilla CK3 Habits That Kill You*) & *Recommended Game Rules Profiles*.
  - *The Murder System & Spymaster Defense* and *Illness, Wounds, Stress & Infertility*.
  - *Vassal Bureaucracy & Political Cohesion*, *Complex Dread & Harsh Rule*, and a goal-ordered *Strategic Decisions Playbook*.
  - *CK3 `1.21` County Control Baselines & Prosperity* plus *Gold Scarcity, Debt, Trade Routes & Piracy*.
  - *Unpredictable Combat, Fleets & War Exhaustion*.
  - *Delayed Genetics & Noble Marriages*, *Landless Adventurers & Steppe Nomads*, and a dedicated *CK3 `1.21` Florin / Silk & Silver / By God Alone* guide.
- **Zero Impact on Mod Releases:** Editing `wiki/` never alters the packaged mod `.zip` produced by `.github/scripts/empacotar.sh` or `.github/workflows/release.yml`.

---

## 4. How to Preview & Enable Publishing

1. **Preview Locally:** Inside `wiki/`, run `npm install` (first time only) followed by `npm run dev`, then open the local Astro URL in your browser.
2. **Automatic GitHub Pages Deployment:** Once this branch merges through `HML` into `main`, make sure **Settings → Pages → Build and deployment → Source** is set to **GitHub Actions** on GitHub; pushes affecting `wiki/` on `main` will automatically build and deploy the live site.

---

## 5. Technical Reference

- **For AI agents / maintainers:** [AI_GUIDE.md](AI_GUIDE.md)
