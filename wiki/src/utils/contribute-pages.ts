import { CONTRIBUTE_CONFIG, type ExistingWikiPage, type WikiLocale } from '../config/contribute';
import { parseRawMdxDocument } from './contribute-mdx-parser';

// Load all documentation MDX sources eagerly at build/dev time via Vite glob imports.
const rawDocs = import.meta.glob('../content/docs/**/*.mdx', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>;

function parsePathMetadata(globPath: string): {
  locale: WikiLocale;
  category: string;
  slug: string;
  repoPath: string;
} | null {
  const rel = globPath.replace(/^.*\/content\/docs\//, '');
  if (rel === 'index.mdx' || rel === 'contribute.mdx') return null;

  const parts = rel.split('/');
  let locale: WikiLocale = 'en';
  let rest = parts;

  if (parts[0] === 'pt-br' || parts[0] === 'pl') {
    locale = parts[0];
    rest = parts.slice(1);
  }

  if (rest.length < 2) return null;
  const fileName = rest[rest.length - 1];
  if (fileName === 'index.mdx' || fileName === 'contribute.mdx') return null;

  const category = rest[0];
  const slug = fileName.replace(/\.mdx$/i, '');
  return {
    locale,
    category,
    slug,
    repoPath: `${CONTRIBUTE_CONFIG.contentBasePath}/${rel}`,
  };
}

/**
 * Loads all existing Dark Ages Wiki guides with parsed banners, preserved grids, and editable Markdown.
 */
export function loadExistingWikiPages(): ExistingWikiPage[] {
  const pages: ExistingWikiPage[] = [];

  for (const [globPath, source] of Object.entries(rawDocs)) {
    const meta = parsePathMetadata(globPath);
    if (!meta) continue;
    const { title, description, banner, preservedComponents, markdown } = parseRawMdxDocument(source);
    pages.push({
      id: `${meta.category}/${meta.slug}`,
      locale: meta.locale,
      category: meta.category,
      slug: meta.slug,
      repoPath: meta.repoPath,
      title: title || meta.slug,
      description,
      banner,
      preservedComponents,
      markdown,
    });
  }

  return pages.sort((a, b) => a.locale.localeCompare(b.locale) || a.id.localeCompare(b.id));
}
