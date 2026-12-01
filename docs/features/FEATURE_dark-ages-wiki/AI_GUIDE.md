[← Back to Index](../../INDEX.md)

# Feature AI Guide: `FEATURE_dark-ages-wiki`

> **Rule:** Keep this file **100% in English**, dense, and strictly factual. Update every section before merging into `main`.

---

## 1. Metadata

| Field | Value |
| :--- | :--- |
| **Branch Name** | `FEATURE_dark-ages-wiki` |
| **Base / Merge Path** | `HML` -> `main` (per [CONTRIBUTING.md](../../../CONTRIBUTING.md)) |
| **Target Platforms** | Astro `5.18.2` + Starlight `0.34.8` on GitHub Pages (`https://dark-ages-ck.github.io/CK3_MOD_DARK_AGES/`) |
| **Status** | `In Progress` (Built and verified locally; awaiting PR to `HML`) |
| **Related Human Overview** | [HUMAN_OVERVIEW.md](HUMAN_OVERVIEW.md) |
| **Scope Boundary** | Strictly outside `darkages/` and `darkages.mod` (zero impact on mod zip releases) |

---

## 2. Technical Scope & Design

- **Problem / Goal:** Create an independent, player-facing medieval encyclopedia and survival wiki for **Dark Ages** (`CK3 1.21 Florin`), cleanly separated from both mod script files (`darkages/`) and developer/AI repository docs (`docs/`), with multi-language support (**English** default + **Português (BR)** + **Polski**), custom CK3/CK2 dark medieval artwork, zero raw script/code jargon, and automated GitHub Pages deployment.
- **Architectural Approach:**
  - **Isolation:** Everything lives inside [`wiki/`](../../../wiki/package.json) and [`.github/workflows/wiki-pages.yml`](../../../.github/workflows/wiki-pages.yml). Both [`.github/workflows/release.yml`](../../../.github/workflows/release.yml) (`git diff --quiet ... -- darkages darkages.mod`) and [`.github/scripts/empacotar.sh`](../../../.github/scripts/empacotar.sh) ignore `wiki/` completely.
  - **Subpath Deployment:** Configured with `site: 'https://dark-ages-ck.github.io'` and `base: '/CK3_MOD_DARK_AGES'` in [`wiki/astro.config.mjs`](../../../wiki/astro.config.mjs). Component links use [`withBase()`](../../../wiki/src/utils/url.ts); MDX prose links use explicit `/CK3_MOD_DARK_AGES/...` trailing-slash targets.
  - **Localization (`i18n`):** Starlight `locales` mapped to `root` (`en`), `'pt-br'` (`pt-BR`), and `'pl'` (`pl`) across `14` content slugs × `3` locales = `42` `.mdx` pages, with localized sidebar group & item translations keyed by `lang` (`pt-BR`, `pl`) per `@astrojs/starlight` `pickLang`.
  - **Theme, Layout & Accessibility (`"Iron & Parchment Grimoire"`):** Dark obsidian default (`#0D0E11` / `#15171C`, `#E6E0D4` vellum ink, `#C69B4B` heraldic gold, `#EC8F8C` crimson alert text, `#8EC484` moss survival text) plus Light Parchment variant via Starlight `data-theme`. Styled with explicit CSS `@layer starlight.*` ordering before `dark-ages-*` layers (eliminating Starlight indigo bleed), wider centered main reading column (`60rem` article / `66rem` when right rail collapsed / `74rem` splash homepage), `Cinzel` typography across `h1#_top` and `h2`–`h4` headings with non-overlapping underline rhythm, `oklab` `color-mix()`, static `scrollbar-color` + WebKit fallback, `@view-transition { navigation: auto; }` gated by `prefers-reduced-motion: no-preference`, `:focus-visible`, and `@media (forced-colors: active)`.
  - **Custom Right Rail & Responsive Tables:** Overrides Starlight `TwoColumnContent.astro` and `PageSidebar.astro` to render a slimmer (`13.75rem` default), sticky, drag-resizable (`176px`–`352px` via pointer or keyboard `role="separator"`), collapsible (`2.75rem` icon rail, persisted in `localStorage`) right outline with quick-jump navigation anchors (`#_top`, prev, next, home) localized across `en`/`pt-br`/`pl`. Build-time [`rehype-responsive-tables.mjs`](../../../wiki/src/utils/rehype-responsive-tables.mjs) wraps all Markdown/MDX tables in keyboard-scrollable `.da-table-wrap` regions with `data-label` attributes for container-query stacked mobile cards.
  - **Bundled Fonts & Art:** `@fontsource/cinzel` (`600`/`700`) and `@fontsource/source-sans-3` (`400`/`600`/`700`). Six text-free `.png` illustrations in `wiki/src/assets/` compiled to `.webp` via Astro Sharp (`fetchpriority="high"` on hero/banner LCP art; `loading="lazy"` alone on below-the-fold cards).

---

## 3. Exact Files Touched

| Action | File Path (relative to repo root) | Purpose & Symbols Changed |
| :---: | :--- | :--- |
| `Added` | `wiki/package.json`, `wiki/package-lock.json`, `wiki/tsconfig.json`, `wiki/.gitignore` | Isolated Node/Astro `5.18.2` + Starlight `0.34.8` + Sharp + Fontsource project (`node_modules/` and `dist/` gitignored). |
| `Added` | `wiki/astro.config.mjs`, `wiki/src/content.config.ts`, `wiki/public/favicon.svg` | Starlight i18n (`root`/`pt-br`/`pl`), dark/TOC-width boot script, custom `TwoColumnContent`/`PageSidebar` overrides, `rehypeResponsiveTables` plugin, localized 6-group sidebar, and `docsLoader`/`docsSchema`. |
| `Added` | `wiki/src/styles/dark-ages.css`, `wiki/src/utils/url.ts`, `wiki/src/utils/rehype-responsive-tables.mjs` | Layered dark/light theme tokens, heading/table/card/button standardization, `withBase()`, and build-time `.da-table-wrap` + `data-label` table enhancer. |
| `Added` | `wiki/src/assets/{hero-citadel,banner-intrigue,banner-realm,banner-warfare,banner-trade,emblem-crest}.png` | `6` custom text-free CK3/CK2 oil-painting assets (`1376x768` banners + `1024x1024` crest derived from mod emblem). |
| `Added` | `wiki/src/components/{WikiHero,SectionBanner,InsightBox,CompareGrid,PillarCards,ProfileGrid,TwoColumnContent,PageSidebar}.astro` | Custom typed Astro UI components + Starlight two-column layout & slim/resizable/collapsible right outline overrides. |
| `Added` | `wiki/src/content/docs/**/*.mdx` (`42` files across `en`, `pt-br`, `pl`) | `14` mirrored player guides (`index`, `getting-started/*`, `survival/*`, `realm/*`, `economy/*`, `warfare/*`, `characters/*`, `updates/*`). |
| `Added` | `.github/workflows/wiki-pages.yml` | GitHub Actions Pages build & deploy workflow triggered on `main` (`wiki/**` changes) or `workflow_dispatch`. |
| `Added` | `docs/features/FEATURE_dark-ages-wiki/{AI_GUIDE,HUMAN_OVERVIEW}.md` | Mandatory dual documentation for this feature branch. |
| `Modified` | `docs/INDEX.md`, `README.md` | Registered `FEATURE_dark-ages-wiki` in Section `4` and linked the standalone Player Wiki from `README.md`. |

---

## 4. Key Identifiers, Mechanics & Invariants

- **Editorial Boundary (Must Maintain):** Player MDX pages must **never** expose `.txt`/`.yml`/`.gui` filenames, `darkages_*` symbol names, or define keys — translate internal systems strictly into player-facing concepts (*Control Baseline*, *Grace Period*, *Complex Dread*, *Vassal Bureaucracy*, etc.).
- **Critical Technical Invariants:**
  - Every file in `wiki/` uses strictly **English** code comments, component names, and dashed asset filenames (no underscores in image names).
  - Never track `wiki/node_modules/` or `wiki/dist/` in Git (`wiki/.gitignore` excludes both; `wiki/package-lock.json` remains tracked for GitHub Actions `npm ci` caching).
  - Any new Starlight page added later must either create matching translations under `docs/`, `docs/pt-br/`, and `docs/pl/` OR intentionally use Starlight fallback behavior while keeping `astro.config.mjs` sidebar slugs valid.
  - Keep `base: '/CK3_MOD_DARK_AGES'` aligned with the GitHub repository name if the repo is ever renamed/forked.

---

## 5. Verification

- **Build & Static Audit:** `npm run build` (`wiki/dist/` + `wiki/dist/pagefind/` search index), internal link resolution check under `/CK3_MOD_DARK_AGES/`, technical jargon scan across all `42` `.mdx` pages, image asset checks, doc relative-link/English check, `darkages/` zero-diff check, and `6/6` BOM stub integrity check.
- **Live HTTP Probe:** `astro preview --port 4321` probed across `/CK3_MOD_DARK_AGES/`, `/CK3_MOD_DARK_AGES/pt-br/`, `/CK3_MOD_DARK_AGES/pl/`, and `/CK3_MOD_DARK_AGES/survival/murder-and-intrigue/`.
- **Post-Merge Manual Step (Repository Settings):** Under GitHub -> *Settings* -> *Pages*, set **Source** to **GitHub Actions** once merged into `main`.
