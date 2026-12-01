import {
  type BannerArtKey,
  type CardBlockKind,
  type CompareCardData,
  type InsightVariant,
  type PillarCardData,
  type PreservedComponentData,
  type ProfileCardData,
  type SectionBannerData,
} from '../config/contribute';

function stripQuotes(raw: string): string {
  const trimmed = raw.trim();
  if (
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
  ) {
    return trimmed.slice(1, -1).replace(/\\"/g, '"').replace(/\\'/g, "'");
  }
  return trimmed;
}

export function parseFrontmatter(source: string): {
  title: string;
  description: string;
  body: string;
} {
  const normalized = source.replace(/\r\n/g, '\n');
  const match = normalized.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) {
    return { title: '', description: '', body: normalized };
  }

  let title = '';
  let description = '';
  for (const line of match[1].split('\n')) {
    const titleMatch = line.match(/^title:\s*(.+)$/);
    if (titleMatch) title = stripQuotes(titleMatch[1]);
    const descMatch = line.match(/^description:\s*(.+)$/);
    if (descMatch) description = stripQuotes(descMatch[1]);
  }

  return { title, description, body: match[2] };
}

function normalizeBannerArt(raw: string | undefined): BannerArtKey {
  if (raw === 'intrigue' || raw === 'realm' || raw === 'warfare' || raw === 'trade') {
    return raw;
  }
  return 'realm';
}

function extractAttr(block: string, attrName: string): string {
  const dq = block.match(new RegExp(`${attrName}\\s*=\\s*"([^"]*)"`));
  if (dq) return dq[1];
  const sq = block.match(new RegExp(`${attrName}\\s*=\\s*'([^']*)'`));
  return sq ? sq[1] : '';
}

function parseSectionBanner(rawBanner: string): SectionBannerData {
  return {
    art: normalizeBannerArt(extractAttr(rawBanner, 'art')),
    eyebrow: extractAttr(rawBanner, 'eyebrow'),
    title: extractAttr(rawBanner, 'title'),
    lead: extractAttr(rawBanner, 'lead'),
  };
}

function parseJsStringProp(chunk: string, prop: string): string {
  const re = new RegExp(`${prop}:\\s*(['"])((?:\\\\.|(?!\\1)[\\s\\S])*)\\1`);
  const m = chunk.match(re);
  return m ? m[2].replace(/\\'/g, "'").replace(/\\"/g, '"') : '';
}

function parsePillarCardsData(rawMdx: string): PillarCardData[] {
  const items: PillarCardData[] = [];
  const objMatches = rawMdx.match(/\{[^{}]*?\btitle:[^{}]*?\}/g) || [];
  for (const obj of objMatches) {
    const title = parseJsStringProp(obj, 'title');
    if (!title) continue;
    const artRaw = parseJsStringProp(obj, 'art');
    const art: BannerArtKey | '' =
      artRaw === 'intrigue' || artRaw === 'realm' || artRaw === 'warfare' || artRaw === 'trade' ? artRaw : '';
    items.push({
      title,
      badge: parseJsStringProp(obj, 'badge'),
      description: parseJsStringProp(obj, 'description'),
      href: parseJsStringProp(obj, 'href'),
      art,
    });
  }
  return items;
}

function parseProfileGridData(rawMdx: string): ProfileCardData[] {
  const profiles: ProfileCardData[] = [];
  const objMatches = rawMdx.match(/\{[\s\S]*?bullets:\s*\[[\s\S]*?\][\s\S]*?\}/g) || [];
  for (const obj of objMatches) {
    const toneRaw = parseJsStringProp(obj, 'tone');
    const tone: ProfileCardData['tone'] =
      toneRaw === 'safe' || toneRaw === 'danger' ? toneRaw : 'gold';
    const bulletsMatch = obj.match(/bullets:\s*\[([\s\S]*?)\]/);
    const bullets: string[] = [];
    if (bulletsMatch) {
      for (const bm of bulletsMatch[1].matchAll(/(['"])((?:\\.|(?!\1)[\s\S])*)\1/g)) {
        bullets.push(bm[2].replace(/\\'/g, "'").replace(/\\"/g, '"'));
      }
    }
    const name = parseJsStringProp(obj, 'name');
    if (name) {
      profiles.push({
        name,
        tone,
        badge: parseJsStringProp(obj, 'badge'),
        summary: parseJsStringProp(obj, 'summary'),
        bullets,
      });
    }
  }
  return profiles;
}

function parseCompareGridData(rawMdx: string): CompareCardData[] {
  const items: CompareCardData[] = [];
  const objMatches = rawMdx.match(/\{[\s\S]*?topic:[\s\S]*?darkAges:[\s\S]*?\}/g) || [];
  for (const obj of objMatches) {
    const topic = parseJsStringProp(obj, 'topic');
    if (topic) {
      items.push({
        topic,
        vanillaLabel: parseJsStringProp(obj, 'vanillaLabel') || 'Base CK3',
        vanilla: parseJsStringProp(obj, 'vanilla'),
        daLabel: parseJsStringProp(obj, 'daLabel') || 'Dark Ages',
        darkAges: parseJsStringProp(obj, 'darkAges'),
      });
    }
  }
  return items;
}

function htmlSnippetToMarkdown(rawHtml: string): string {
  return rawHtml
    .replace(/<a\s+href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi, '[$2]($1)')
    .replace(/<strong[^>]*>([\s\S]*?)<\/strong>/gi, '**$1**')
    .replace(/<b[^>]*>([\s\S]*?)<\/b>/gi, '**$1**')
    .replace(/<em[^>]*>([\s\S]*?)<\/em>/gi, '*$1*')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/gi, '- $1\n')
    .replace(/<\/?(?:p|ul|ol|div|span)\b[^>]*>/gi, '\n')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function normalizeInsightVariant(raw: string): InsightVariant {
  if (raw === 'veteran' || raw === 'survival' || raw === 'campaign' || raw === 'trap') {
    return raw;
  }
  return 'veteran';
}

export function mdxBodyToStructuredEditorData(rawBody: string): {
  banner: SectionBannerData | null;
  preservedComponents: PreservedComponentData[];
  markdown: string;
} {
  const lines = rawBody.split('\n');
  let i = 0;

  while (i < lines.length) {
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed.startsWith('import ')) {
      i += 1;
      continue;
    }
    break;
  }

  let banner: SectionBannerData | null = null;
  if (i < lines.length && lines[i].trim().startsWith('<SectionBanner')) {
    const bannerLines: string[] = [];
    while (i < lines.length) {
      bannerLines.push(lines[i]);
      if (lines[i].trim().endsWith('/>') || lines[i].includes('</SectionBanner>')) {
        i += 1;
        break;
      }
      i += 1;
    }
    banner = parseSectionBanner(bannerLines.join('\n'));
  }

  let body = lines.slice(i).join('\n').trim();
  const preservedComponents: PreservedComponentData[] = [];

  // Preserve PillarCards, ProfileGrid, and CompareGrid blocks cleanly with lightweight Markdown tokens.
  body = body.replace(
    /<(PillarCards|ProfileGrid|CompareGrid)\b[\s\S]*?\/>/g,
    (rawMdx, name: CardBlockKind) => {
      const idx = preservedComponents.length;
      const token = `[[DARKAGES_COMPONENT:${idx}]]`;
      const entry: PreservedComponentData = {
        token,
        name,
        rawMdx: rawMdx.trim(),
        pillarItems: name === 'PillarCards' ? parsePillarCardsData(rawMdx) : undefined,
        profiles: name === 'ProfileGrid' ? parseProfileGridData(rawMdx) : undefined,
        compareItems: name === 'CompareGrid' ? parseCompareGridData(rawMdx) : undefined,
      };
      preservedComponents.push(entry);
      return token;
    },
  );

  // Convert InsightBox callouts into clean callout blockquotes editable in Milkdown Crepe.
  body = body.replace(
    /<InsightBox\b([^>]*)>([\s\S]*?)<\/InsightBox>/gi,
    (_m, attrs: string, inner: string) => {
      const variant = normalizeInsightVariant(extractAttr(attrs, 'variant'));
      const title = extractAttr(attrs, 'title') || 'Note';
      const cleaned = htmlSnippetToMarkdown(inner)
        .split('\n')
        .map((line) => (line.trim() ? `> ${line.trim()}` : '>'))
        .join('\n');
      return `> [!${variant}] ${title}\n>\n${cleaned}`;
    },
  );

  // Strip any unexpected top-level wrapper components if present.
  body = body.replace(/<(?:SectionBanner|WikiHero)\b[\s\S]*?\/>/gi, '');

  return {
    banner,
    preservedComponents,
    markdown: body.replace(/\n{3,}/g, '\n\n').trim(),
  };
}

/**
 * Pure client/SSR parser that converts a full MDX file back into Studio state
 * (frontmatter title/description, optional SectionBanner, card grids, and Markdown).
 */
export function parseRawMdxDocument(source: string): {
  title: string;
  description: string;
  banner: SectionBannerData | null;
  preservedComponents: PreservedComponentData[];
  markdown: string;
} {
  const { title, description, body } = parseFrontmatter(source);
  const { banner, preservedComponents, markdown } = mdxBodyToStructuredEditorData(body);
  return { title, description, banner, preservedComponents, markdown };
}
