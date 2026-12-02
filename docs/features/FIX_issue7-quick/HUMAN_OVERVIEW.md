[← Back to Index](../../INDEX.md)

# Feature Overview: `FIX_issue7-quick`

> **Rule:** Keep this file **100% in English** and easy for non-technical readers/players to understand.

---

## 1. What This Branch Is

Three small balance fixes from issue #7 that adapt existing Dark Ages rules to CK3 1.21: condottieri size, piracy ports and loans.

---

## 2. Why It Was Needed

- **Condottieri** (new 1.21 heavy cavalry) kept the vanilla regiment size of 50, while every other heavy cavalry in Dark Ages is halved to 25.
- **Piracy** used to require a trade port building (`common_tradeport_01`), which no longer exists in 1.21. The port to 1.21 replaced it with "any coastal province", so even poor coastal counties without a port triggered piracy.
- **Loans:** the Dark Ages "Borrow Gold" decision and the Silk and Silver merchant loan (a merchant pays off your debt) could be stacked.

---

## 3. What Changes in Your Game

- **Condottieri:** 25 soldiers per regiment, like the other Dark Ages heavy cavalry.
- **Piracy:** the decision "Finance Piracy Operation", piracy events and their targets now need a coastal county with a **port district** (sea coast, not only a river port).
- **Loans, both ways:**
  - "Borrow Gold" is not available while you are repaying a merchant loan (new tooltip in all 9 languages).
  - Merchants cannot offer to pay off your debt while you have an active Dark Ages loan.
- **Compatibility:** no save-game impact. One more vanilla file is overridden (`gdp_merchant_values.txt`).

---

## 4. How to Test It

- Recruit condottieri and check the regiment size (25).
- As a coastal ruler without a port district, check that "Finance Piracy Operation" is not shown; build a port district and check again.
- Take a Dark Ages loan, fall into debt (below -25 gold) and check that merchants do not offer a loan; then repay it and check that they can.
- Take a merchant loan, then open "Borrow Gold": it should be blocked with the new tooltip.

---

## 5. Technical Reference & Next Steps

- **For AI agents / maintainers:** [AI_GUIDE.md](AI_GUIDE.md)
- **Open items / follow-ups:** issue #7 points 2–5 (carnival, control baseline in DA modifiers, merchant/ecclesiastical economy, new governments) need design decisions first. Point 7 (large cities) needs no change: 1.21 buildings raise the control baseline.
