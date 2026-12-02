[← Back to Index](../../INDEX.md)

# Feature Overview: `FEATURE_wiki-community-contribute`

> **Rule:** Keep this file **100% in English** and easy for non-technical readers/players to understand.

---

## 1. What This Branch Is

A visual Wiki editor at `/contribute/` where anyone can edit an existing guide or write a new one, without knowing Git, and send it for review with one click.

---

## 2. Why It Was Needed

Community members wanted to fix and extend the Wiki, but editing files on GitHub is intimidating and easy to get wrong.

---

## 3. What Changes in Your Game

- **No in-game change.** This only affects the Wiki website.
- **For contributors:** edit with a live preview that looks like the real Wiki, insert callouts, banners and card grids, copy the layout of an existing page in **+ New**, translate missing languages with the original text shown for reference, and stage up to 5 pages (up to 20 KB prefills directly into GitHub; 20–60 KB highlights yellow and uses 1-click Ctrl+V; above 60 KB is blocked).
- **For maintainers:** every submission is checked automatically and becomes a single Pull Request into the **`Wiki`** branch with one commit per page. When you are happy, merge **`Wiki` into `main`** and the site is republished. Mod releases are not triggered by wiki-only changes.
- **Languages:** the editor works in English, Portuguese (Brazil) and Polish.

---

## 4. How to Test It

- Open `/contribute/` (or press "Edit page" at the bottom of any guide), change some text and check the Live Preview.
- Add a card grid with **+ Cards** and a banner with **+ Banner**.
- Press **Submit** and confirm the pre-filled GitHub issue opens.

---

## 5. Technical Reference & Next Steps

- **For AI agents / maintainers:** [AI_GUIDE.md](AI_GUIDE.md)
- **Open items / follow-ups:** page templates copied from other pages and smarter translation switching (planned next); first real end-to-end run of the issue -> PR automation on GitHub.
