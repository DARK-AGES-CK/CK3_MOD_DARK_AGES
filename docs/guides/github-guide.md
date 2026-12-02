# GitHub Guide for Testers and New Developers

How to work on the **Dark Ages** mod on GitHub, step by step. No previous GitHub experience is needed.

> **About the screenshots:** they were taken while signed out, in November and December 2026. When you are signed in you will see extra buttons (and your avatar instead of *Sign in*). Numbers in red mark where to click or look.

- [1. The basics](#1-the-basics)
- [2. Getting started](#2-getting-started)
- [3. The project board](#3-the-project-board)
- [4. Opening an issue](#4-opening-an-issue)
- [5. Guide for testers](#5-guide-for-testers)
- [6. Guide for developers](#6-guide-for-developers)
- [7. Common problems](#7-common-problems)

---

## 1. The basics

| Word | Meaning |
| :--- | :--- |
| **Repository** (repo) | The project folder on GitHub, with all files and their history. |
| **Branch** | A separate copy of the files where you can work without affecting others. |
| **Commit** | A saved change, with a short message. |
| **Pull request** (PR) | A request to bring the changes of one branch into another. Others can read and review it. |
| **Merge** | Accepting a pull request. |
| **Issue** | A bug report, feature request, suggestion or task. |
| **Project board** | A page with columns that shows the state of each issue. |
| **Card** | An issue as it appears on the board. |
| **Release** | A downloadable version of the mod. |

### How changes reach players

```
FEATURE_name / FIX_name   →   HML   →   main
      (your work)            (testing)  (stable)
```

| Branch | What it is | Release created |
| :--- | :--- | :--- |
| `FEATURE_*` / `FIX_*` | One new feature or one bug fix | none |
| `HML` | Test version. This is the branch you see first. | **Pre-release** (beta) |
| `main` | Stable version | **Latest** (stable) |

A version is created **only when mod content changes** (`darkages.mod` or files inside `darkages/`). Changes to documentation, the wiki or automation do not create a version.

### The repository home page

![Repository home page](images/01-repository-home.png)

1. **Code**: the files of the project.
2. **Issues**: bug reports, requests and tasks.
3. **Pull requests**: changes waiting to be reviewed, and the ones already merged.
4. **Releases**: downloads of the mod.

Address: <https://github.com/DARK-AGES-CK/CK3_MOD_DARK_AGES>

Players can also read the [Dark Ages Wiki](https://dark-ages-ck.github.io/CK3_MOD_DARK_AGES/):

![Dark Ages Wiki](images/05-wiki.png)

---

## 2. Getting started

1. Create a free account at <https://github.com/signup> and confirm your e-mail.
2. Send your **GitHub username** to a maintainer.
3. Accept the invitation: open the e-mail from GitHub, or go to <https://github.com/orgs/DARK-AGES-CK/invitation> while signed in.

### Who can do what

| Who | Repository access | Project board | Can do |
| :--- | :--- | :--- | :--- |
| **Visitor** (not in a team) | Public, read only | View | Download releases, read issues and the board |
| **Testers** | Triage | View | Everything above, plus open issues, comment, label and assign issues, and test betas. No file changes. |
| **Developers** | Write | Edit | Everything above, plus move cards, create branches, push changes, review and merge pull requests |

Only project collaborators (testers and developers) can **open** issues and pull requests.

---

## 3. The project board

The team plans its work on the [DARK AGES DEV BOARD](https://github.com/orgs/DARK-AGES-CK/projects/3). Anyone can see it. **Only developers move cards.**

Each card is an issue. It travels from left to right:

![Board columns Backlog, In analysis and Ready](images/14-board-columns-1.png)

![Board columns In progress, In review and Done](images/15-board-columns-2.png)

| # | Column | What it means | A card enters when |
| :---: | :--- | :--- | :--- |
| 1 | **Backlog** | New, nobody looked at it yet | An issue is opened (automatic) |
| 2 | **In analysis** | The request is being validated | A developer starts to check it |
| 3 | **Ready** | Approved, waiting for someone to take it | It has [two approvals](#how-a-card-gets-to-ready) |
| 4 | **In progress** | Someone is working on it | A developer takes it and assigns themselves |
| 5 | **In review** | Waiting for code review or in-game testing | The pull request is opened |
| 6 | **Done** | Finished and tested | The fix or feature was confirmed in a beta |

The small numbers next to some column names (such as `0 / 3`) show how many cards are there and the recommended maximum.

### How a card gets to Ready

1. The card must pass through **In analysis**. Never drag it from Backlog straight to Ready.
2. A developer writes in an issue comment what was checked and what will be done.
3. **Two developers**, other than the person who opened the issue, each add a comment with `/approve`.
4. After the second approval, a developer moves the card to **Ready**.

> **This is a team rule.** GitHub does not enforce it: anyone with edit access to the board can drag a card to any column, and `/approve` is an ordinary comment. Check the two approvals before you move a card.

### What happens automatically

- A new issue is added to the board in **Backlog**.
- **Closing an issue**, for any reason, moves its card to **Done**.
- Moving a card to **Done** closes its issue.

So do not close an issue until it has been tested, unless it is a duplicate or will not be done.

### Reading a card

Click a card to open it.

![A card opened from the board](images/16-board-card.png)

1. **Status**: the column where the card is.
2. **How is tested**: the developer writes here what testers must check.

The tabs at the top of the board show the same cards in other ways (**Priority board**, **Team items**, **Roadmap** and **My items**). This is **Team items**:

![Team items view](images/17-board-table.png)

---

## 4. Opening an issue

Testers and developers can open issues. Write in **English**.

First search the [existing issues](https://github.com/DARK-AGES-CK/CK3_MOD_DARK_AGES/issues). If yours is already there, add a comment instead. If not, click **New issue**.

![Issues page](images/03-issues.png)

1. Click **New issue**, then choose a form ([direct link](https://github.com/DARK-AGES-CK/CK3_MOD_DARK_AGES/issues/new/choose)).

| Form | Use it for | Title format |
| :--- | :--- | :--- |
| **Bug report** | Something is broken: error, crash, wrong behavior | `[BUG] Area: short description` |
| **Feature request** | New content or a new mechanic | `[FEATURE] Area: short description` |
| **Suggestion** | An improvement to something that already exists, such as balance or text | `[SUGGESTION] Area: short description` |
| **Task** | Other work: cleanup, translation, documentation, CK3 update | `[TASK] Area: short description` |

Fields marked with `*` are required. Click **Create** when you finish. The card appears in **Backlog** by itself; you do not need to add it to the board.

---

## 5. Guide for testers

### Step 1: Download the latest beta

Open [Releases](https://github.com/DARK-AGES-CK/CK3_MOD_DARK_AGES/releases) and find the newest entry marked **Pre-release**.

![A beta release](images/02-beta-release.png)

1. The **Pre-release** label means it is a test version. The notes below it list **What to Test**.
2. Click the file **`DarkAges-v<version>.zip`** to download it (about 900 MB). Do **not** use *Source code (zip)*: it is not an installable mod.

Only the **3 newest betas** are kept. Older ones are deleted automatically.

### Step 2: Install it

1. Close the game and the Paradox Launcher.
2. Open `Documents/Paradox Interactive/Crusader Kings III/mod/`.
3. If there is a `darkages` folder, delete it.
4. Extract the zip **into** the `mod` folder. You should end up with:
   ```
   mod/
   ├── darkages.mod
   └── darkages/
   ```
5. Open the launcher and go to your playset.
6. Enable **Dark Ages [BETA]** and disable every other Dark Ages entry (including the Steam Workshop one).

### Step 3: Play and test

- Follow the **What to Test** list of the release.
- Open the [board](https://github.com/orgs/DARK-AGES-CK/projects/3) and look at the cards in **In review**. Read **How is tested** and the latest comments.
- Start a **new game** unless you are testing an old save on purpose.
- Test with **only Dark Ages** enabled when possible.
- Optional: add `-debug_mode` to the game's launch options to see event IDs.

### Step 4: Copy the logs right away

The game **overwrites its logs every time it starts**. As soon as a bug happens, close the game and copy these files from `Documents/Paradox Interactive/Crusader Kings III/`:

| File or folder | When |
| :--- | :--- |
| `logs/error.log` | Always (required) |
| `logs/game.log` | If it helps explain the problem |
| newest folder in `crashes/` (zipped) | If the game crashed |
| your save from `save games/` (zipped) | If the bug needs a save to reproduce |

### Step 5: Report a bug

[Open an issue](#4-opening-an-issue) with the **Bug report** form. It looks like this (preview):

![Bug report form](images/04-bug-form.png)

| Field | What to write |
| :--- | :--- |
| Title | `[BUG] Area: short description`, e.g. `[BUG] Events: plague event has no options` |
| Area | The part of the mod that is affected |
| Where did it happen? | Event, decision or window, plus the character, title or county |
| Event ID or file | Optional, if you know it |
| In-game date | e.g. `15 March 872` |
| What happened / expected | One short paragraph each |
| Steps to reproduce | A numbered list |
| Frequency | Every time, sometimes or only once |
| Mod version | The release you installed, e.g. `2.2.0-beta.1` |
| Source and CK3 version | Where you got the mod; the game version shown in the launcher |
| Save game | New game or old save |
| Other mods, DLCs, game rules | Write `Dark Ages only` if nothing else is active |
| Game log | Drag and drop `error.log` (zip it if it is too big) |

Answer questions in the comments.

### Step 6: Report the test result

When a developer says a fix or feature is in a beta, test that beta and comment on the issue:

- It works: `Tested in 2.2.0-beta.3: works.`
- It does not work: say what still fails, and attach the new `error.log`.

Leave the issue open. A developer moves the card.

---

## 6. Guide for developers

### Step 1: Install the tools

- [Git](https://git-scm.com/downloads), or [GitHub Desktop](https://desktop.github.com/) if you prefer buttons to commands.
- A text editor such as [Visual Studio Code](https://code.visualstudio.com/).

### Step 2: Clone the repository

Cloning downloads the project to your computer.

![Clone URL](images/06-clone-url.png)

1. Click **Code**.
2. Copy the **HTTPS** address, or click **Open with GitHub Desktop**.

On Windows, allow long file names first (otherwise the clone can fail with `Filename too long`):

```bash
git config --global core.longpaths true
```

Then clone and turn on the commit message check:

```bash
git clone https://github.com/DARK-AGES-CK/CK3_MOD_DARK_AGES.git
cd CK3_MOD_DARK_AGES
git config core.hooksPath .githooks
```

The project is large, so the first download takes a while.

### Step 3: Analyze and pick a card

On the [board](https://github.com/orgs/DARK-AGES-CK/projects/3), drag a card to change its column.

- **To analyze a request:** move it from **Backlog** to **In analysis**, check it, and follow [How a card gets to Ready](#how-a-card-gets-to-ready).
- **To start work:** pick a card in **Ready**, open it, add yourself under **Assignees** and move it to **In progress**.

### Step 4: Create your branch from `HML`

![Branch selector](images/07-branch-selector.png)

1. The branch selector shows which branch you are looking at. `HML` is the default.

Names must be `FEATURE_something` or `FIX_something`, using letters, numbers, `.`, `_` or `-` (no spaces).

```bash
git checkout HML
git pull
git checkout -b FIX_plague-event
```

In GitHub Desktop: **Current branch → HML**, **Fetch/Pull origin**, then **Current branch → New branch**, based on `HML`.

### Step 5: Test your changes in the game

Create the file `Documents/Paradox Interactive/Crusader Kings III/mod/darkages-dev.mod` pointing to your clone (change the path to yours, using `/`):

```
name="Dark Ages [DEV]"
version="dev"
supported_version="1.21.*"
path="C:/Users/YourName/CK3_MOD_DARK_AGES/darkages"
```

Enable **Dark Ages [DEV]** in your playset and disable the other Dark Ages entries. Check `logs/error.log` for new errors.

### Step 6: Write the branch documentation

The project rules ([`AGENTS.md`](../../AGENTS.md)) ask every feature or fix branch to add a folder `docs/features/<branch-name>/` with `AI_GUIDE.md` and `HUMAN_OVERVIEW.md`. Start from the [templates](../features/_template/HUMAN_OVERVIEW.md). Write documentation and code comments in English.

### Step 7: Commit and push

Message format: `type(optional scope): short description`, in **English**.

| Type | Use for | Version effect when mod files change |
| :--- | :--- | :--- |
| `fix` | bug fix | patch (`2.1.0` → `2.1.1`) |
| `feat` | new feature | minor (`2.1.0` → `2.2.0`) |
| `feat!` or `fix!` | breaks old saves | major (`2.1.0` → `3.0.0`) |
| `docs`, `style`, `refactor`, `test`, `chore`, `perf`, `ci`, `build` | other work | patch, if mod files changed |

```bash
git status
git add darkages docs
git commit -m "fix(events): add missing options to plague event"
git push -u origin FIX_plague-event
```

More details are in [CONTRIBUTING.md](../../CONTRIBUTING.md).

<details>
<summary>Editing a small file directly on the website</summary>

1. Switch to `HML` with the branch selector, then open the file.
2. Click the pencil icon and make the change.
3. Click **Commit changes** and choose **Create a new branch for this commit and start a pull request**.
4. **Rename the suggested branch** (something like `username-patch-1`) to `FIX_...` or `FEATURE_...`, or the check will fail.

</details>

### Step 8: Open a pull request into `HML`

Go to **Pull requests** and click **New pull request** (after a push, GitHub also shows a **Compare & pull request** button).

![Pull request list](images/09-pull-request-list.png)

1. **New pull request**.

![Choosing branches](images/08-compare.png)

1. **base** must be `HML` (where the change goes).
2. **compare** is your branch (where the change comes from).

Click **Create pull request**. Use the same format as commits for the **title** (it appears in the release notes) and fill in the template.

**Link the issue with `Refs #123`.** Do not use `Closes`, `Fixes` or `Resolves`: they close the issue as soon as the pull request is merged into `HML`, so the card goes to **Done** before anyone tests it.

Then move the card to **In review** and fill in **How is tested**.

![A pull request](images/10-pull-request.png)

1. Title.
2. The branch the change comes from.
3. **Files changed**: review every line here.

![Files changed](images/12-files-changed.png)

### Step 9: Pass the automatic check

Every pull request runs the check **validar**.

![Checks tab](images/11-pr-checks.png)

1. A green mark means it passed. A red cross means something is wrong. The error message says what failed. The rules are:

| Rule | How to fix |
| :--- | :--- |
| A PR into `HML` must come from `FEATURE_*` or `FIX_*` | Create a correctly named branch and open a new PR |
| A PR into `main` must come from `HML` or `Wiki` | Change the base to `HML` |
| A PR into `Wiki` must come from `FEATURE_*`, `FIX_*` or `main`, and may only change wiki files | Move the non-wiki changes to a branch into `HML` |
| A PR into `HML` must not edit `wiki/` | Make the wiki change on a branch created from `Wiki` |
| The title must follow `type(scope): description` | Edit the title; the check runs again |

### Step 10: Merge and finish the card

- Into `HML`: when the check is green and review comments are answered, click **Squash and merge**. Your branch is deleted automatically.
- If your change touched mod content, a new beta is published within a few minutes.
- Comment on the issue with the beta version and ask the testers to check it. The card stays in **In review**.
- When the test passes, move the card to **Done** (this closes the issue). If it fails, move it back to **In progress** and fix it in a new branch.
- If there is nothing to test in game (for example, a documentation task), move the card to **Done** after the merge.

![Beta release runs](images/13-actions-beta.png)

Progress is shown under **Actions → Beta release**. Developers can also click **Run workflow** there; nothing is published if the mod has not changed since the last beta or stable release.

### Step 11: Release a stable version (`HML` → `main`)

1. Open a pull request with **base** `main` and **compare** `HML`.
2. Ask **another person** to review it: open **Files changed → Review changes → Approve**. One approval is required, and it must come after the latest push.
3. Resolve all review conversations.
4. Click **Merge pull request** (merge commit).
5. If mod content changed, the stable release is published automatically. Whoever maintains the Steam Workshop item downloads the zip and uploads it with the Paradox Launcher.

---

## 7. Common problems

| Problem | Solution |
| :--- | :--- |
| I cannot open an issue | Only project collaborators can. Accept your invitation or ask a maintainer |
| I cannot move a card | Only developers can edit the board; testers and visitors can only view it |
| A card jumped to **Done** | Its issue was closed. A developer reopens the issue and moves the card back |
| `Filename too long` when cloning | `git config --global core.longpaths true`, then clone again |
| Commit rejected with a message about the format | Rewrite it as `type(scope): description` |
| `Push declined` or `protected branch` on `HML` or `main` | Do not push there directly. Create a branch and open a pull request |
| `validar` failed | See [Step 9](#step-9-pass-the-automatic-check) |
| The merge button is blocked on a PR into `main` | It needs an approval from another person and all conversations resolved |
| The mod does not appear in the launcher | Check that `darkages.mod` is directly inside `mod/`, not in a subfolder |
| No new beta after a merge | Only mod content creates a version. Check **Actions → Beta release** |
