# Workflow

New to GitHub? Start with the [GitHub guide for testers and new developers](docs/guides/github-guide.md).

## Branches

| Branch | Role |
| :--- | :--- |
| `main` | Stable, published version. Only receives merges from `HML`. |
| `HML` | Testing (staging) version. Receives the `FEATURE_*` and `FIX_*` branches. |
| `FEATURE_name` | New feature. Created from `HML` and merged back into `HML`. |
| `FIX_name` | Bug fix. Created from `HML` and merged back into `HML`. |

```
main  ←  HML  ←  FEATURE_name / FIX_name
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
