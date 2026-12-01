[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FIX_wiki-branch-flow`

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FIX_wiki-branch-flow` |
| **Target CK3 Version** | Not applicable (repository workflow only) |
| **Status** | `In Progress` |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Inline Code Tag** | None (no mod script changes) |

---

## 2. Technical Scope & Design

- **Problem / Goal:** `Wiki` was created from `HML`, so a PR `Wiki` → `main` would carry every `HML` commit. The wiki must reach `main` on its own.
- **Architectural Approach:**
  - `Wiki` is rebuilt from `main` plus the wiki files only. It is parallel to `HML`. `wiki/` and `wiki-pages.yml` are removed from `HML`, so a later `HML` → `main` merge has no add/add conflicts (the merge base has no `wiki/`).
  - `regras-pr.yml` checks the changed files of each PR: `Wiki` PRs and `Wiki` → `main` may only touch `wiki/`, `.github/workflows/wiki-*.yml` and `docs/features/`. `regras-pr.yml` may travel with them only when it is byte-identical to the `HML` copy. PRs into `HML` may not add or edit `wiki/`.
  - `wiki-community-pr.yml` must exist on `HML` because `issues` events only run workflow files on the default branch. A submission is only validated on `opened`. The branch and PR are created when a collaborator adds the label `wiki-approved`.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose |
| :---: | :--- | :--- |
| `Modified` | `.github/workflows/regras-pr.yml` | `Wiki` rules and changed-file scope check |
| `Added` | `.github/workflows/wiki-community-pr.yml` | Community submission workflow with approval label |
| `Deleted` | `wiki/**`, `.github/workflows/wiki-pages.yml` | Now live only on `Wiki` and `main` |
| `Modified` | `.github/pull_request_template.md`, `CONTRIBUTING.md`, `README.md`, `docs/guides/github-guide.md` | Document the `Wiki` flow |
| `Added` | `docs/features/FEATURE_wiki-community-contribute/` | Docs of the contribute studio (moved here so `docs/INDEX.md` stays owned by `HML`) |
| `Modified` | `docs/INDEX.md` | Branch entries |

---

## 4. Key Identifiers & Invariants

- Keep `wiki-community-pr.yml` identical on `HML` and `Wiki`, and `regras-pr.yml` identical on `HML`, `Wiki` and `main`.
- Never add `wiki/` to `HML`. Never edit `docs/INDEX.md` from a `Wiki` PR (the scope check rejects it).
- The label `wiki-approved` is the approval gate. Only users with triage access or more can add labels.
- Repository settings outside the repository files: ruleset **Wiki protection** (no deletion, no force push, PR required, check `validar`, 1 approval), Pages deployments allowed only from `main`.

---

## 5. Verification & Known Edge Cases

- **Checks Run:** The scope check logic was run locally against sample file lists. `git diff main..Wiki` lists only wiki files.
- **Unverified / Edge Cases:** The workflows have not run on GitHub yet. If Actions may not open PRs, `create-pull-request` is expected to push the branch before failing; this is not confirmed. The `Wiki` → `main` merge that first deploys the wiki from `main` has not happened.
