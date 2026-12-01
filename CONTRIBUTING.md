# Workflow

New to GitHub? Start with the [GitHub guide for testers and new developers](docs/guides/github-guide.md).

## Branches

| Branch | Role |
| :--- | :--- |
| `main` | Stable, published version. Only receives merges from `HML` (mod) and `Wiki` (wiki files only). |
| `HML` | Testing (staging) version. Receives the `FEATURE_*` and `FIX_*` branches. |
| `Wiki` | Player wiki (`wiki/`). Created from `main`, parallel to `HML`, never carries `HML` work. |
| `FEATURE_name` | New feature. Created from `HML` and merged back into `HML`. |
| `FIX_name` | Bug fix. Created from `HML` and merged back into `HML`. |

`FEATURE_` and `FIX_` branches for the wiki are created from `Wiki` and merged back into `Wiki`.

```
main  ←  HML   ←  FEATURE_name / FIX_name
main  ←  Wiki  ←  FEATURE_name / FIX_name   (wiki files only)
```

## Step by step

1. Update `HML` and create your branch:
   ```bash
   git checkout HML
   git pull
   git checkout -b FEATURE_plague-event
   ```
2. Commit following the format below and push: `git push -u origin FEATURE_plague-event`
3. Open a PR from `FEATURE_plague-event` into `HML` (**Squash** merge). The branch is deleted automatically after the merge.
4. Test `HML` in game.
5. Once it is stable, open a PR from `HML` into `main` (**Merge commit**). It needs **1 approval from another person**.

These rules are checked automatically on every PR by the **validar** check.

## Commit and PR title format

Format: `type(optional scope): short description`

Write commits and PR titles **in English**: they show up in the release notes.

| Type | When to use | Example |
| :--- | :--- | :--- |
| `feat` | new feature | `feat(events): add plague event` |
| `fix` | bug fix | `fix(decisions): fix trade route cost` |
| `refactor` | code reorganization with no behavior change | `refactor(on_actions): split yearly pulses` |
| `docs` | documentation | `docs: update index` |
| `style` | formatting | `style: standardize event indentation` |
| `perf` | performance | `perf(pulses): reduce monthly checks` |
| `test` | tests | `test: add test save` |
| `chore` | maintenance | `chore: clean up unused files` |
| `ci` / `build` | automation | `ci: adjust PR workflow` |

Breaking save compatibility: `feat(rules)!: remove old game rule`.

### Check commits on your machine

Run once after cloning:

```bash
git config core.hooksPath .githooks
```

## Releases

Every merge into `main` that changes the mod publishes a zip under **Releases**. The version is calculated from the commits:

| Commits | Version bump |
| :--- | :--- |
| `fix` and others | patch (`2.1.0` → `2.1.1`) |
| `feat` | minor (`2.1.0` → `2.2.0`) |
| `!` or `BREAKING CHANGE` | major (`2.1.0` → `3.0.0`) |

The zip contains only `darkages.mod` and `darkages/`.

**A version is created only when mod content changes** (`darkages.mod` or files in `darkages/`). Changes to `docs/`, `wiki/`, `.github/`, Markdown files and `*.info` files publish nothing, and their commits do not count toward the version number or the release notes. The same applies to betas, including manual runs. The list lives in `.github/scripts/mod-paths.sh`.

### Beta releases (testers)

Every merge into `HML` that changes the mod publishes a **Pre-release** (for example `2.2.0-beta.3`) under **Releases**. It can also be started by hand in **Actions → Beta release → Run workflow**.

- Only the **3 newest** betas are kept; older ones are deleted automatically. Stable releases are never deleted.
- The beta shows up as **Dark Ages [BETA]** in the launcher and has no Steam Workshop id, so it cannot overwrite the published mod.

## Wiki branch

The player wiki lives in `wiki/` **only on the `Wiki` branch**. `HML` does not contain it.

- Wiki work: create `FEATURE_name` or `FIX_name` from `Wiki` and open the PR into `Wiki` (**Squash**).
- To publish: open a PR from `Wiki` into `main` (**Merge commit**, **1 approval from another person**). The site is rebuilt when `wiki/` changes on `main`.
- The **validar** check rejects wiki PRs that touch anything outside `wiki/`, `wiki-*.yml` workflows and `docs/features/`, and rejects PRs into `HML` that edit `wiki/`.
- To pick up the latest `main`, open a PR from `main` into `Wiki` (**Merge commit**).
- `wiki-community-pr.yml` must stay identical on `HML` (the default branch, where issue events run) and on `Wiki`.

### Community submissions

The editor at `/contribute/` opens an issue titled `[Wiki Submission]`. The workflow only validates it. A developer or collaborator reads it and adds the label `wiki-approved`; only then a branch `FEATURE_wiki-submission-<issue>` is created, and a PR into `Wiki` is opened (or its link is posted when Actions may not open PRs).
