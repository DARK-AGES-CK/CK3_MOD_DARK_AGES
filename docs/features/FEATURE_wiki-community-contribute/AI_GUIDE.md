[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FEATURE_wiki-community-contribute`

> **Rule:** Keep this file **100% in English**, dense, and strictly factual. Update every section before merging into `main`.

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FEATURE_wiki-community-contribute` |
| **Target CK3 Version** | `1.21.x` (no game script touched) |
| **Status** | `In Progress` |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Inline Code Tag** | `#DA_wiki_contribute`, `#DA_wiki_branch` |

---

## 2. Technical Scope & Design

- **Problem / Goal:** Let any community contributor edit or create Wiki pages (EN / PT-BR / PL) from a visual studio at `/contribute/`, and open an automated PR, on 100% static GitHub Pages (`output: "static"`, zero external services).
- **Architectural Approach:**
  - Client: Astro page + `wiki/src/scripts/contribute-studio.ts` (Milkdown Crepe editor, ProseMirror card widgets, micromark + DOMPurify live preview, local `localStorage` batch basket `da-wiki-basket-v1`, page template copy in `+ New`, and smart translation drafts with collapsible source reference).
  - Submission: pre-filled GitHub Issue (`[Wiki Submission]`, label `wiki-submission`, Issue Type `Wiki`) carrying 1–5 pages encoded as `deflate-raw` + `base64url` (`<!-- DA_WIKI_GZ ... -->`). Up to 20 KB total prefills directly in the URL; 20–60 KB switches to amber warning + 1-click Base64 Ctrl+V copy-paste; > 60 KB is blocked. `.github/workflows/wiki-community-pr.yml` assigns Issue Type `Wiki`, inflates with a 128 KB zip-bomb cap, validates every page, commits one file per commit, and opens a single PR.
  - **Branch rule:** community PRs target the wiki-only branch `Wiki` (not `HML`). `Wiki` is merged into `main`, which triggers `wiki-pages.yml` (deploy). `release.yml` only publishes when mod content changed, so wiki-only merges never create a mod release.

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose & Symbols Changed |
| :---: | :--- | :--- |
| `Added` | `wiki/src/components/ContributeStudio.astro` | Studio DOM, dialogs (`#da-cards-dialog`, banner, new page, PR modal) |
| `Added` | `wiki/src/scripts/contribute-studio.ts` | Editor, preview, guardrails, card widget plugin, slash menu portal (`#da-crepe-portal`) |
| `Added` | `wiki/src/styles/contribute-studio.css` | Studio layout, Crepe theme overrides, portal z-index |
| `Added` | `wiki/src/config/contribute.ts`, `contribute-i18n.ts` | Config (`targetBranch: 'Wiki'`), EN/PT-BR/PL strings |
| `Added` | `wiki/src/utils/contribute-pages.ts` | Page/frontmatter/component parsing |
| `Added` | `wiki/src/components/EditLink.astro` | Footer "Edit page" opens local studio |
| `Added` | `wiki/src/content/docs/{,pt-br/,pl/}contribute.mdx` | Splash routes |
| `Modified` | `wiki/src/components/{PillarCards,SectionBanner,PageSidebar}.astro`, `wiki/astro.config.mjs`, `wiki/package.json` | Optional props, sidebar link, deps |
| `Added` | `.github/workflows/wiki-community-pr.yml` | Validate issue, write MDX, open PR with `base: Wiki` |
| `Modified` | `.github/workflows/regras-pr.yml` | `Wiki` allowed as PR base; `Wiki` or `HML` allowed as head into `main` |
| `Modified` | `.github/pull_request_template.md` | Added `Wiki -> main` release type |

---

## 4. Key Identifiers, Triggers, Modifiers & Invariants

- **Identifiers:** issue title prefix `[Wiki Submission]`, markers `DA_WIKI_META` / `DA_WIKI_MDX_START|END`, PR branch `FEATURE_wiki-submission-<issue>`.
- **Invariants:**
  - Client guardrails (`evaluateGuardrails`) and workflow validation must stay in sync (domains, 3 external links, 40 KB, no external images, no unsafe HTML/imports).
  - Allowed imports: `SectionBanner|InsightBox|ProfileGrid|CompareGrid|PillarCards` only.
  - `normalizeCrepeMarkdown` must unescape `\[\[DARKAGES_COMPONENT:N\]\]`, otherwise Live Preview and MDX lose card blocks.
  - Branch `Wiki` must exist on the remote (confirmed via `git ls-remote`: `Wiki` and `HML` pointed to the same commit).

---

## 5. Verification & Known Edge Cases

- **Checks Run:** `npm --prefix wiki run build` (46 pages); Chrome CDP script covering layout alignment, cards, slash menu portal, banner, new page, themes, EN/PT-BR/PL labels with 0 console/page errors.
- **Unverified / Edge Cases:** Issue -> PR automation has not run on GitHub yet (needs the branch merged and the `wiki-submission` label). New topic folders still need a manual sidebar entry in `wiki/astro.config.mjs`.
