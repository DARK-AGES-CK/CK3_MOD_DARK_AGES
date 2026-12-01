[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FEATURE_issue-forms`

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FEATURE_issue-forms` |
| **Target CK3 Version** | Not applicable (repository only) |
| **Status** | `In Progress` |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Inline Code Tag** | None (no mod script changes) |

---

## 2. Technical Scope & Design

- **Problem / Goal:** Only a bug form existed, so features, suggestions and tasks could not be registered (blank issues are disabled).
- **Architectural Approach:** One GitHub issue form per kind of work. Forms set a label and, when one matches, an organization issue type.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose |
| :---: | :--- | :--- |
| `Added` | `.github/ISSUE_TEMPLATE/feature_request.yml` | Label `enhancement`, type `Feature` |
| `Added` | `.github/ISSUE_TEMPLATE/suggestion.yml` | Label `suggestion`, no type |
| `Added` | `.github/ISSUE_TEMPLATE/task.yml` | Label `task`, type `Task` |
| `Modified` | `.github/ISSUE_TEMPLATE/bug_report.yml` | Adds type `Bug` |

---

## 4. Key Identifiers & Invariants

- Labels `suggestion` and `task` must exist in the repository, otherwise GitHub does not apply them.
- The `Area` options of the bug, feature and suggestion forms should stay aligned.
- Issue creation is limited to collaborators (repository setting, not stored in this branch).

---

## 5. Verification & Known Edge Cases

- **Checks Run:** See the pull request.
- **Unverified / Edge Cases:** Forms only appear after the branch is merged into `HML`, the default branch. The mod is not affected, so no version is generated.
