[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FIX_guide-project-board`

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FIX_guide-project-board` |
| **Target CK3 Version** | Not applicable (documentation only) |
| **Status** | `In Progress` |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Inline Code Tag** | None (no mod script changes) |

---

## 2. Technical Scope & Design

- **Problem / Goal:** The GitHub guide described the project board and the issue permissions incorrectly and did not cover the new issue forms.
- **Architectural Approach:** The guide gets a board section and an issue section. Developer steps follow the card from Backlog to Done.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose |
| :---: | :--- | :--- |
| `Modified` | `docs/guides/github-guide.md` | Roles, board, `Ready` rule, issue forms, testing flow |
| `Modified` | `docs/guides/images/03-issues.png`, `13-actions-beta.png` | Current screenshots |
| `Added` | `docs/guides/images/14-board-columns-1.png` to `17-board-table.png` | Board screenshots |
| `Modified` | `docs/INDEX.md` | Branch entry |

---

## 4. Key Identifiers & Invariants

- Board columns: `Backlog`, `In analysis`, `Ready`, `In progress`, `In review`, `Done`. Update the guide and screenshots if they change.
- The `Ready` rule (two `/approve` comments) is a team convention. Nothing enforces it.
- Pull requests into `HML` link issues with `Refs`, so issues stay open until tested.

---

## 5. Verification & Known Edge Cases

- **Checks Run:** See the pull request.
- **Unverified / Edge Cases:** Team permissions on the board and the target columns of the built-in workflows are set in the GitHub web interface and are not stored in the repository.
