[← Back to Index](../../INDEX.md)

# Feature Overview: `FIX_wiki-branch-flow`

---

## 1. What This Branch Is

It separates the wiki from the mod. The `Wiki` branch now holds only the wiki and goes to `main` on its own, without anything from `HML`.

---

## 2. Why It Was Needed

`Wiki` had been created from `HML`. Publishing it would have pushed untested mod changes to `main`.

---

## 3. What Changes in Your Game

Nothing. Only repository rules and documentation change.

---

## 4. How to Test It

- Open a PR from `Wiki` into `main` and check that it lists only wiki files.
- Try a PR into `Wiki` that edits a mod file: the **validar** check must fail.
- Submit a page from the wiki editor: a developer must add the label `wiki-approved` before a branch is created.

---

## 5. Technical Reference & Next Steps

- **For AI agents / maintainers:** [AI_GUIDE.md](AI_GUIDE.md)
- **Open items / follow-ups:** Merge `Wiki` into `main` to publish the wiki from `main`. Review how community MDX is validated before opening submissions widely.
