export type WikiLocale = 'en' | 'pt-br' | 'pl';

export type BannerArtKey = 'realm' | 'intrigue' | 'warfare' | 'trade';

export type InsightVariant = 'veteran' | 'survival' | 'campaign' | 'trap';

export type CardBlockKind = 'PillarCards' | 'ProfileGrid' | 'CompareGrid';

export interface SectionBannerData {
  art: BannerArtKey;
  eyebrow: string;
  title: string;
  lead: string;
}

export interface PillarCardData {
  title: string;
  badge: string;
  description: string;
  href: string;
  art: BannerArtKey | '';
}

export interface ProfileCardData {
  name: string;
  tone: 'safe' | 'gold' | 'danger';
  badge: string;
  summary: string;
  bullets: string[];
}

export interface CompareCardData {
  topic: string;
  vanillaLabel: string;
  vanilla: string;
  daLabel: string;
  darkAges: string;
}

export interface PreservedComponentData {
  token: string;
  name: CardBlockKind;
  rawMdx: string;
  pillarItems?: PillarCardData[];
  profiles?: ProfileCardData[];
  compareItems?: CompareCardData[];
}

export interface ContributeCategory {
  slug: string;
  labels: Record<WikiLocale, string>;
}

export interface ExistingWikiPage {
  id: string;
  locale: WikiLocale;
  category: string;
  slug: string;
  repoPath: string;
  title: string;
  description: string;
  banner: SectionBannerData | null;
  preservedComponents: PreservedComponentData[];
  markdown: string;
}

export interface ContributeConfig {
  projectName: string;
  repoOwner: string;
  repoName: string;
  targetBranch: string;
  issueType: string; // DA_wiki_branch: GitHub organization Issue Type name
  contentBasePath: string;
  wikiBasePath: string;
  maxFileSizeBytes: number;
  maxBatchFiles: number; // DA_wiki_batch: pages allowed in one submission
  maxBatchBytes: number; // DA_wiki_batch: total MDX bytes allowed in one submission
  urlWarningBytes: number; // DA_wiki_batch: above this total, switch to yellow copy-paste mode
  urlPrefillSoftLimit: number;
  maxExternalLinks: number;
  allowedExternalDomains: string[];
  blockedShorteners: string[];
  categories: ContributeCategory[];
  nsfwBlocklist: string[];
}

/**
 * Generic configuration for the community /contribute visual Wiki editor.
 * Swap repository settings, categories, and domain allowlists to reuse across any Starlight wiki.
 */
export const CONTRIBUTE_CONFIG: ContributeConfig = {
  projectName: 'Dark Ages Wiki (CK3)',
  repoOwner: 'DARK-AGES-CK',
  repoName: 'CK3_MOD_DARK_AGES',
  targetBranch: 'Wiki', // DA_wiki_branch: wiki-only branch, merged into main
  issueType: 'Wiki', // DA_wiki_branch: GitHub organization Issue Type
  contentBasePath: 'wiki/src/content/docs',
  wikiBasePath: '/CK3_MOD_DARK_AGES',
  maxFileSizeBytes: 61440,
  maxBatchFiles: 5, // DA_wiki_batch
  maxBatchBytes: 61440, // DA_wiki_batch: hard 60 KB ceiling across the entire submission
  urlWarningBytes: 20480, // DA_wiki_batch: above 20 KB, highlight warning and require Base64 Ctrl+V
  urlPrefillSoftLimit: 7400,
  maxExternalLinks: 3,
  allowedExternalDomains: [
    'github.com/DARK-AGES-CK',
    'dark-ages-ck.github.io',
    'steamcommunity.com',
    'ck3.paradoxwikis.com',
    'forum.paradoxplaza.com',
  ],
  blockedShorteners: [
    'bit.ly',
    'tinyurl.com',
    't.co',
    'goo.gl',
    'is.gd',
    'cutt.ly',
    'rb.gy',
    'shorturl.at',
  ],
  categories: [
    {
      slug: 'getting-started',
      labels: { en: 'Getting Started', 'pt-br': 'Primeiros Passos', pl: 'Pierwsze kroki' },
    },
    {
      slug: 'survival',
      labels: { en: 'Survival & Danger', 'pt-br': 'Sobrevivência e Perigos', pl: 'Przetrwanie i Zagrożenia' },
    },
    {
      slug: 'realm',
      labels: { en: 'Realm & Politics', 'pt-br': 'Reino e Política', pl: 'Państwo i Polityka' },
    },
    {
      slug: 'economy',
      labels: { en: 'Economy & Control', 'pt-br': 'Economia e Controle', pl: 'Ekonomia i Kontrola' },
    },
    {
      slug: 'warfare',
      labels: { en: 'Warfare & Campaigns', 'pt-br': 'Guerra e Campanhas', pl: 'Wojna i Kampanie' },
    },
    {
      slug: 'characters',
      labels: { en: 'Characters & Dynasty', 'pt-br': 'Personagens e Dinastia', pl: 'Postacie i Dynastia' },
    },
    {
      slug: 'updates',
      labels: { en: 'Updates & CK3 1.21', 'pt-br': 'Atualizações e CK3 1.21', pl: 'Aktualizacje i CK3 1.21' },
    },
  ],
  nsfwBlocklist: [
    'porn',
    'porno',
    'pornhub',
    'xvideos',
    'xnxx',
    'hentai',
    'nsfw',
    'xxx',
    'onlyfans',
    'sexshop',
    'putaria',
    'sexo explicito',
    'prostituicao',
    'casino',
    'tigrinho',
    'fortune tiger',
    'viagra',
    'crypto scam',
  ],
};
