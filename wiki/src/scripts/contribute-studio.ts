import { Crepe } from '@milkdown/crepe';
import { commandsCtx, editorViewCtx } from '@milkdown/kit/core';
import { clearTextInCurrentBlockCommand } from '@milkdown/kit/preset/commonmark';
import { Plugin, PluginKey, TextSelection } from '@milkdown/kit/prose/state';
import { Decoration, DecorationSet, type EditorView } from '@milkdown/kit/prose/view';
import { $prose, insertPos } from '@milkdown/kit/utils';
import '@milkdown/crepe/theme/common/style.css';
import { micromark } from 'micromark';
import { gfm, gfmHtml } from 'micromark-extension-gfm';

import type {
  BannerArtKey,
  CardBlockKind,
  CompareCardData,
  ContributeConfig,
  ExistingWikiPage,
  InsightVariant,
  PillarCardData,
  PreservedComponentData,
  ProfileCardData,
  SectionBannerData,
  WikiLocale,
} from '../config/contribute';
import { CONTRIBUTE_I18N, NEW_PAGE_STARTERS } from '../config/contribute-i18n';
import { parseRawMdxDocument } from '../utils/contribute-mdx-parser';

interface ContributePayload {
  locale: WikiLocale;
  config: ContributeConfig;
  pages: ExistingWikiPage[];
  bannerUrls: Record<BannerArtKey, string>;
}

interface SanitizerCapableElement extends HTMLElement {
  setHTML(
    input: string,
    options?: { sanitizer?: { elements?: string[]; attributes?: string[] } },
  ): void;
}

const PREVIEW_ALLOWED_ELEMENTS = [
  'h1',
  'h2',
  'h3',
  'h4',
  'h5',
  'h6',
  'p',
  'br',
  'hr',
  'strong',
  'b',
  'em',
  'i',
  'del',
  's',
  'code',
  'pre',
  'blockquote',
  'ul',
  'ol',
  'li',
  'input',
  'a',
  'table',
  'thead',
  'tbody',
  'tr',
  'th',
  'td',
  'div',
  'span',
];

const PREVIEW_ALLOWED_ATTRIBUTES = [
  'href',
  'title',
  'target',
  'rel',
  'type',
  'checked',
  'disabled',
  'class',
  'colspan',
  'rowspan',
  'align',
];

let domPurifyPromise: Promise<(typeof import('dompurify'))['default']> | undefined;

function loadDOMPurify() {
  // Load DOMPurify dynamically only when browser native Sanitizer API is unavailable.
  domPurifyPromise ??= import('dompurify').then((mod) => mod.default);
  return domPurifyPromise;
}

async function safeSetSanitizedHtml(el: HTMLElement, rawHtml: string): Promise<void> {
  if ('setHTML' in Element.prototype && typeof (el as SanitizerCapableElement).setHTML === 'function') {
    (el as SanitizerCapableElement).setHTML(rawHtml, {
      sanitizer: {
        elements: PREVIEW_ALLOWED_ELEMENTS,
        attributes: PREVIEW_ALLOWED_ATTRIBUTES,
      },
    });
    return;
  }

  const DOMPurify = await loadDOMPurify();
  el.innerHTML = DOMPurify.sanitize(rawHtml, {
    ALLOWED_TAGS: [...PREVIEW_ALLOWED_ELEMENTS, '#text'],
    ALLOWED_ATTR: PREVIEW_ALLOWED_ATTRIBUTES,
    ALLOW_ARIA_ATTR: false,
    ALLOW_DATA_ATTR: false,
    KEEP_CONTENT: false,
  });
}

function slugify(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64);
}

function isSafeHref(href: string): boolean {
  return /^(https?:\/\/|\/[^/])/i.test(href);
}

/**
 * Normalizes Crepe/remark serialization artifacts (`<br />` empty spacers, `&#x20;`,
 * trailing hard-break backslashes, and escaped callout markers) outside code fences
 * so neither Live Preview nor exported MDX leaks raw formatting tokens.
 */
function normalizeCrepeMarkdown(rawMd: string): string {
  const lines = rawMd.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let inFence = false;

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (/^(?:```|~~~)/.test(trimmed)) {
      inFence = !inFence;
      out.push(rawLine);
      continue;
    }
    if (inFence) {
      out.push(rawLine);
      continue;
    }

    // Decode remark entity escapes and non-breaking spaces used for list indentation.
    let line = rawLine.replace(/&#x20;|&#32;|&nbsp;/gi, ' ');

    // Collapse extra spaces immediately inside task list checkboxes.
    line = line.replace(/^([ \t]*[-*+]\s+\[[ xX]\])[ \t]{2,}/, '$1 ');

    // Normalize escaped Dark Ages callout prefixes emitted by remark-stringify.
    line = line.replace(
      /^([ \t]*>)[ \t]*\\?\[!(veteran|trap|survival|campaign)\\?\]/i,
      (_m, gt: string, variant: string) => `${gt} [!${variant.toLowerCase()}]`,
    );

    // Normalize escaped Dark Ages card placeholder tokens emitted by remark-stringify
    // (bracket and optional underscore escapes) back to canonical token form.
    line = line.replace(
      /\\?\[\\?\[DARKAGES\\?_COMPONENT:(\d+)\\?\]\\?\]/g,
      (_m, idx: string) => `[[DARKAGES_COMPONENT:${idx}]]`,
    );

    // Strip standalone `<br />` empty-paragraph spacers and empty backslash lines.
    if (/^[ \t]*(?:<br\s*\/?>|\\+)[ \t]*$/i.test(line)) {
      out.push('');
      continue;
    }

    // Convert trailing backslash hard-breaks into clean CommonMark two-space breaks
    // and inline `<br />` inside text or table lines into clean line/space breaks.
    line = line.replace(/[ \t]*<br\s*\/?>[ \t]*/gi, (match, offset: number, full: string) => {
      return full.trimStart().startsWith('|') ? ' ' : '  \n';
    });
    line = line.replace(/([^\s\\])[ \t]*\\{1,2}$/, '$1  ');

    out.push(line);
  }

  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

function createSvgIcon(variant: InsightVariant): SVGSVGElement {
  const svgNS = 'http://www.w3.org/2000/svg';
  const svg = document.createElementNS(svgNS, 'svg');
  svg.setAttribute('width', '18');
  svg.setAttribute('height', '18');
  svg.setAttribute('viewBox', '0 0 24 24');
  svg.setAttribute('fill', 'none');
  svg.setAttribute('stroke', 'currentColor');
  svg.setAttribute('stroke-width', '2');
  svg.setAttribute('aria-hidden', 'true');

  const addPath = (d: string) => {
    const p = document.createElementNS(svgNS, 'path');
    p.setAttribute('d', d);
    svg.appendChild(p);
  };
  const addLine = (x1: string, y1: string, x2: string, y2: string) => {
    const l = document.createElementNS(svgNS, 'line');
    l.setAttribute('x1', x1);
    l.setAttribute('y1', y1);
    l.setAttribute('x2', x2);
    l.setAttribute('y2', y2);
    svg.appendChild(l);
  };

  if (variant === 'trap') {
    addPath('M12 3l9 16H3l9-16z');
    addLine('12', '9', '12', '14');
    const c = document.createElementNS(svgNS, 'circle');
    c.setAttribute('cx', '12');
    c.setAttribute('cy', '17');
    c.setAttribute('r', '0.7');
    c.setAttribute('fill', 'currentColor');
    svg.appendChild(c);
  } else if (variant === 'survival') {
    addPath('M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z');
    addPath('M9 12l2 2 4-4');
  } else if (variant === 'campaign') {
    const r = document.createElementNS(svgNS, 'rect');
    r.setAttribute('x', '4');
    r.setAttribute('y', '4');
    r.setAttribute('width', '16');
    r.setAttribute('height', '16');
    r.setAttribute('rx', '2');
    svg.appendChild(r);
    addLine('8', '9', '16', '9');
    addLine('8', '13', '16', '13');
    addLine('8', '17', '13', '17');
  } else {
    addPath('M14.5 3.5l6 6-9.5 9.5H5v-6L14.5 3.5z');
    addLine('3', '21', '9', '15');
  }

  return svg;
}

function buildRealBannerElement(
  banner: SectionBannerData,
  bannerUrls: Record<BannerArtKey, string>,
): HTMLElement {
  const aside = document.createElement('aside');
  aside.className = 'da-banner not-content';
  aside.setAttribute('aria-label', banner.title);

  const img = document.createElement('img');
  img.src = bannerUrls[banner.art] || bannerUrls.realm;
  img.alt = '';
  img.className = 'da-banner__media';

  const scrim = document.createElement('div');
  scrim.className = 'da-banner__scrim';
  scrim.setAttribute('aria-hidden', 'true');

  const body = document.createElement('div');
  body.className = 'da-banner__body';

  if (banner.eyebrow.trim()) {
    const kicker = document.createElement('span');
    kicker.className = 'da-kicker';
    kicker.textContent = banner.eyebrow;
    body.appendChild(kicker);
  }

  const title = document.createElement('p');
  title.className = 'da-banner__title';
  title.textContent = banner.title;
  body.appendChild(title);

  if (banner.lead.trim()) {
    const lead = document.createElement('p');
    lead.className = 'da-banner__lead';
    lead.textContent = banner.lead;
    body.appendChild(lead);
  }

  aside.replaceChildren(img, scrim, body);
  return aside;
}

function escapeSingleQuoted(raw: string): string {
  return raw.replace(/\\/g, '\\\\').replace(/'/g, "\\'").replace(/[\r\n]+/g, ' ').trim();
}

function serializeCardBlockToMdx(comp: PreservedComponentData): string {
  if (comp.name === 'PillarCards' && comp.pillarItems?.length) {
    const itemsMdx = comp.pillarItems.map((item) => {
      const props = [
        item.art ? `      art: '${item.art}',` : '',
        item.badge.trim() ? `      badge: '${escapeSingleQuoted(item.badge)}',` : '',
        `      title: '${escapeSingleQuoted(item.title)}',`,
        `      description: '${escapeSingleQuoted(item.description)}',`,
        item.href.trim() ? `      href: '${escapeSingleQuoted(item.href)}',` : '',
      ].filter(Boolean);
      return `    {\n${props.join('\n')}\n    },`;
    });
    return `<PillarCards\n  items={[\n${itemsMdx.join('\n')}\n  ]}\n/>`;
  }

  if (comp.name === 'ProfileGrid' && comp.profiles?.length) {
    const profilesMdx = comp.profiles.map((p) => {
      const bulletsMdx = p.bullets
        .map((b) => `        '${escapeSingleQuoted(b)}',`)
        .join('\n');
      return [
        '    {',
        `      name: '${escapeSingleQuoted(p.name)}',`,
        `      tone: '${p.tone}',`,
        `      badge: '${escapeSingleQuoted(p.badge)}',`,
        `      summary: '${escapeSingleQuoted(p.summary)}',`,
        '      bullets: [',
        bulletsMdx,
        '      ],',
        '    },',
      ].join('\n');
    });
    return `<ProfileGrid\n  profiles={[\n${profilesMdx.join('\n')}\n  ]}\n/>`;
  }

  if (comp.name === 'CompareGrid' && comp.compareItems?.length) {
    const itemsMdx = comp.compareItems.map((item) =>
      [
        '    {',
        `      topic: '${escapeSingleQuoted(item.topic)}',`,
        `      vanillaLabel: '${escapeSingleQuoted(item.vanillaLabel)}',`,
        `      vanilla: '${escapeSingleQuoted(item.vanilla)}',`,
        `      daLabel: '${escapeSingleQuoted(item.daLabel)}',`,
        `      darkAges: '${escapeSingleQuoted(item.darkAges)}',`,
        '    },',
      ].join('\n'),
    );
    return `<CompareGrid\n  items={[\n${itemsMdx.join('\n')}\n  ]}\n/>`;
  }

  return comp.rawMdx;
}

function buildPreservedComponentElement(
  comp: PreservedComponentData,
  bannerUrls: Record<BannerArtKey, string>,
): HTMLElement {
  if (comp.name === 'PillarCards' && comp.pillarItems?.length) {
    const grid = document.createElement('div');
    grid.className = 'da-grid da-grid--pillars not-content';
    for (const item of comp.pillarItems) {
      const card = document.createElement('article');
      card.className = item.art ? 'da-card da-card--illustrated' : 'da-card';

      if (item.art && bannerUrls[item.art]) {
        const img = document.createElement('img');
        img.src = bannerUrls[item.art];
        img.alt = '';
        img.className = 'da-card__thumb';
        card.appendChild(img);
      }

      const contentTarget = item.art ? document.createElement('div') : card;
      if (item.art) {
        contentTarget.className = 'da-card__content';
      }

      if (item.badge.trim()) {
        const badge = document.createElement('span');
        badge.className = 'da-badge';
        badge.textContent = item.badge;
        contentTarget.appendChild(badge);
      }

      const h3 = document.createElement('h3');
      h3.className = 'da-card__title';
      h3.textContent = item.title;
      contentTarget.appendChild(h3);

      if (item.description.trim()) {
        const desc = document.createElement('p');
        desc.className = 'da-card__text';
        desc.textContent = item.description;
        contentTarget.appendChild(desc);
      }

      if (item.art) {
        card.appendChild(contentTarget);
      }
      grid.appendChild(card);
    }
    return grid;
  }

  if (comp.name === 'ProfileGrid' && comp.profiles?.length) {
    const grid = document.createElement('div');
    grid.className = 'da-grid da-grid--profiles not-content';
    for (const p of comp.profiles) {
      const card = document.createElement('article');
      card.className = 'da-card';
      const badge = document.createElement('span');
      badge.className =
        p.tone === 'safe'
          ? 'da-badge da-badge--safe'
          : p.tone === 'danger'
            ? 'da-badge da-badge--danger'
            : 'da-badge';
      badge.textContent = p.badge;

      const h3 = document.createElement('h3');
      h3.className = 'da-card__title';
      h3.textContent = p.name;

      const sum = document.createElement('p');
      sum.className = 'da-card__text';
      sum.textContent = p.summary;

      const ul = document.createElement('ul');
      for (const b of p.bullets) {
        const li = document.createElement('li');
        li.textContent = b;
        ul.appendChild(li);
      }
      card.replaceChildren(badge, h3, sum, ul);
      grid.appendChild(card);
    }
    return grid;
  }

  if (comp.name === 'CompareGrid' && comp.compareItems?.length) {
    const grid = document.createElement('div');
    grid.className = 'da-compare not-content';
    for (const item of comp.compareItems) {
      const card = document.createElement('article');
      card.className = 'da-compare__item';

      const h3 = document.createElement('h3');
      h3.className = 'da-compare__topic';
      h3.textContent = item.topic;

      const r1 = document.createElement('div');
      r1.className = 'da-compare__row';
      const l1 = document.createElement('span');
      l1.className = 'da-compare__label';
      l1.textContent = `${item.vanillaLabel}: `;
      const v1 = document.createElement('span');
      v1.textContent = item.vanilla;
      r1.replaceChildren(l1, v1);

      const r2 = document.createElement('div');
      r2.className = 'da-compare__row';
      const l2 = document.createElement('span');
      l2.className = 'da-compare__label da-compare__label--da';
      l2.textContent = `${item.daLabel}: `;
      const v2 = document.createElement('span');
      v2.textContent = item.darkAges;
      r2.replaceChildren(l2, v2);

      card.replaceChildren(h3, r1, r2);
      grid.appendChild(card);
    }
    return grid;
  }

  const box = document.createElement('div');
  box.className = 'da-callout da-callout--campaign not-content';
  const hdr = document.createElement('div');
  hdr.className = 'da-callout__header';
  hdr.textContent = comp.name;
  box.replaceChildren(hdr);
  return box;
}

function enhanceRenderedMarkdownDom(root: HTMLElement): void {
  root.querySelectorAll('a').forEach((anchor) => {
    const href = anchor.getAttribute('href') || '';
    if (!isSafeHref(href)) {
      anchor.replaceWith(document.createTextNode(anchor.textContent || ''));
      return;
    }
    if (/^https?:\/\//i.test(href)) {
      anchor.setAttribute('target', '_blank');
      anchor.setAttribute('rel', 'noopener noreferrer');
    }
  });

  root.querySelectorAll('table').forEach((table) => {
    if (table.parentElement?.classList.contains('da-table-wrap')) return;
    const headers = [...table.querySelectorAll('thead th')].map((th) => (th.textContent || '').trim());
    table.querySelectorAll('tbody tr').forEach((row) => {
      [...row.children].forEach((cell, idx) => {
        if (cell instanceof HTMLElement && headers[idx]) {
          cell.setAttribute('data-label', headers[idx]);
        }
      });
    });

    const wrap = document.createElement('div');
    wrap.className = 'da-table-wrap';
    table.replaceWith(wrap);
    wrap.appendChild(table);
  });
}

async function renderMarkdownFragment(mdChunk: string): Promise<DocumentFragment> {
  const fragment = document.createDocumentFragment();
  if (!mdChunk.trim()) return fragment;

  const html = micromark(mdChunk, {
    extensions: [gfm()],
    htmlExtensions: [gfmHtml()],
  });

  const sandbox = document.createElement('div');
  await safeSetSanitizedHtml(sandbox, html);
  enhanceRenderedMarkdownDom(sandbox);

  while (sandbox.firstChild) {
    fragment.appendChild(sandbox.firstChild);
  }
  return fragment;
}

async function buildCalloutBlock(
  variant: InsightVariant,
  title: string,
  bodyMd: string,
): Promise<HTMLElement> {
  const wrapper = document.createElement('div');
  wrapper.className =
    variant === 'veteran' ? 'da-callout not-content' : `da-callout da-callout--${variant} not-content`;

  const header = document.createElement('div');
  header.className = 'da-callout__header';
  const span = document.createElement('span');
  span.textContent = title;
  header.replaceChildren(createSvgIcon(variant), span);

  const body = document.createElement('div');
  body.className = 'da-callout__body';
  body.appendChild(await renderMarkdownFragment(bodyMd));

  wrapper.replaceChildren(header, body);
  return wrapper;
}

function makeSimpleIconSvg(pathData: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${pathData}</svg>`;
}

async function initWikiContributeStudio(): Promise<void> {
  const shell = document.querySelector<HTMLElement>('.da-contribute-shell');
  const payloadEl = document.querySelector<HTMLScriptElement>('script[data-contribute-payload]');
  if (!shell || !payloadEl) return;

  const payload = JSON.parse(payloadEl.textContent || '{}') as ContributePayload;
  const config = payload.config;
  const uiLocale: WikiLocale = payload.locale || 'en';
  const t = CONTRIBUTE_I18N[uiLocale] || CONTRIBUTE_I18N.en;
  const allPages = payload.pages || [];
  const bannerUrls = payload.bannerUrls;

  const getEl = <T extends HTMLElement>(id: string): T => document.getElementById(id) as T;

  const els = {
    breadcrumbBtn: getEl<HTMLButtonElement>('da-breadcrumb-btn'),
    breadcrumbLabel: getEl<HTMLElement>('da-breadcrumb-label'),
    openNewBtn: getEl<HTMLButtonElement>('da-open-new-btn'),
    langBtns: [...shell.querySelectorAll<HTMLButtonElement>('[data-da-lang]')],
    navPopover: getEl<HTMLElement>('da-nav-popover'),
    navSearch: getEl<HTMLInputElement>('da-nav-search'),
    navList: getEl<HTMLElement>('da-nav-list'),
    navNewBtn: getEl<HTMLButtonElement>('da-nav-new-btn'),
    viewBtns: [...shell.querySelectorAll<HTMLButtonElement>('[data-da-view]')],
    barMetrics: getEl<HTMLElement>('da-bar-metrics'),
    submitBtn: getEl<HTMLButtonElement>('da-submit-btn'),
    fallbackNotice: getEl<HTMLElement>('da-fallback-notice'),
    refBox: getEl<HTMLDetailsElement>('da-ref-box'),
    refSummary: getEl<HTMLElement>('da-ref-summary'),
    refText: getEl<HTMLElement>('da-ref-text'),
    newTemplate: getEl<HTMLSelectElement>('da-new-template'),
    guardAlert: getEl<HTMLElement>('da-guard-alert'),
    stage: getEl<HTMLElement>('da-studio-stage'),
    editorPane: getEl<HTMLElement>('da-editor-pane'),
    editorTopicBadge: getEl<HTMLElement>('da-editor-topic-badge'),
    editorScroll: getEl<HTMLElement>('da-editor-scroll'),
    previewPane: getEl<HTMLElement>('da-preview-pane'),
    previewScroll: getEl<HTMLElement>('da-preview-scroll'),
    mdxPane: getEl<HTMLElement>('da-mdx-pane'),
    mdxCode: getEl<HTMLTextAreaElement>('da-mdx-code'),
    docForm: getEl<HTMLElement>('da-doc-form'),
    targetPath: getEl<HTMLElement>('da-target-path'),
    docTitle: getEl<HTMLTextAreaElement>('da-doc-title'),
    docDesc: getEl<HTMLTextAreaElement>('da-doc-desc'),
    editorBannerBox: getEl<HTMLElement>('da-editor-banner-box'),
    btnConfigBanner: getEl<HTMLButtonElement>('da-btn-config-banner'),
    btnInsertCards: getEl<HTMLButtonElement>('da-btn-insert-cards'),
    bannerBtnLabel: getEl<HTMLElement>('da-banner-btn-label'),
    insertBtns: [...shell.querySelectorAll<HTMLButtonElement>('[data-da-insert]')],
    editorHost: getEl<HTMLElement>('da-crepe-editor'),
    previewH1: getEl<HTMLElement>('da-preview-h1'),
    previewLead: getEl<HTMLElement>('da-preview-lead'),
    previewArticle: getEl<HTMLElement>('da-preview-article'),
    toast: getEl<HTMLElement>('da-toast'),

    // New Page / Topic dialog
    newDialog: getEl<HTMLDialogElement>('da-new-dialog'),
    newForm: getEl<HTMLFormElement>('da-new-form'),
    topicModeExistingBtn: getEl<HTMLButtonElement>('da-topic-mode-existing'),
    topicModeNewBtn: getEl<HTMLButtonElement>('da-topic-mode-new'),
    newTopicSelect: getEl<HTMLSelectElement>('da-new-topic-select'),
    newLangSelect: getEl<HTMLSelectElement>('da-new-lang-select'),
    newTopicCustomWrap: getEl<HTMLElement>('da-new-topic-custom-wrap'),
    newTopicName: getEl<HTMLInputElement>('da-new-topic-name'),
    newTitle: getEl<HTMLInputElement>('da-new-title'),
    newDesc: getEl<HTMLInputElement>('da-new-desc'),
    newPreviewPath: getEl<HTMLElement>('da-new-preview-path'),
    newCancelBtn: getEl<HTMLButtonElement>('da-new-cancel'),
    newCancelTopBtn: getEl<HTMLButtonElement>('da-new-cancel-top'),

    // Banner dialog
    bannerDialog: getEl<HTMLDialogElement>('da-banner-dialog'),
    bannerForm: getEl<HTMLFormElement>('da-banner-form'),
    bannerLivePreview: getEl<HTMLElement>('da-banner-live-preview'),
    bannerArtBtns: [...shell.querySelectorAll<HTMLButtonElement>('[data-da-banner-art]')],
    bannerEyebrow: getEl<HTMLInputElement>('da-banner-eyebrow'),
    bannerTitle: getEl<HTMLInputElement>('da-banner-title'),
    bannerLead: getEl<HTMLInputElement>('da-banner-lead'),
    bannerRemoveBtn: getEl<HTMLButtonElement>('da-banner-remove'),
    bannerCancelBtn: getEl<HTMLButtonElement>('da-banner-cancel'),
    bannerCancelTopBtn: getEl<HTMLButtonElement>('da-banner-cancel-top'),

    // Visual Card Grid Studio dialog
    cardsDialog: getEl<HTMLDialogElement>('da-cards-dialog'),
    cardsForm: getEl<HTMLFormElement>('da-cards-form'),
    cardsKindBtns: [...shell.querySelectorAll<HTMLButtonElement>('[data-da-card-kind]')],
    cardsLivePreviewWrap: getEl<HTMLElement>('da-cards-live-preview-wrap'),
    cardsLivePreviewSizer: getEl<HTMLElement>('da-cards-live-preview-sizer'),
    cardsLivePreview: getEl<HTMLElement>('da-cards-live-preview'),
    cardsZoomOutBtn: getEl<HTMLButtonElement>('da-cards-zoom-out'),
    cardsZoomResetBtn: getEl<HTMLButtonElement>('da-cards-zoom-reset'),
    cardsZoomInBtn: getEl<HTMLButtonElement>('da-cards-zoom-in'),
    cardsPreviewExpandBtn: getEl<HTMLButtonElement>('da-cards-preview-expand'),
    cardsItemsList: getEl<HTMLElement>('da-cards-items-list'),
    cardsAddItemBtn: getEl<HTMLButtonElement>('da-cards-add-item'),
    cardsError: getEl<HTMLElement>('da-cards-error'),
    cardsRemoveBlockBtn: getEl<HTMLButtonElement>('da-cards-remove-block'),
    cardsCancelBtn: getEl<HTMLButtonElement>('da-cards-cancel'),
    cardsCancelTopBtn: getEl<HTMLButtonElement>('da-cards-cancel-top'),
    cardsSubmitBtn: getEl<HTMLButtonElement>('da-cards-submit-btn'),

    // Submission dialog
    prModal: getEl<HTMLDialogElement>('da-pr-modal'),
    prCloseX: getEl<HTMLButtonElement>('da-pr-close-x'),
    prBadge: getEl<HTMLElement>('da-pr-badge'),
    batchList: getEl<HTMLElement>('da-batch-list'),
    batchTotal: getEl<HTMLElement>('da-batch-total'),
    batchLimit: getEl<HTMLElement>('da-batch-limit'),
    prAddMoreBtn: getEl<HTMLButtonElement>('da-pr-add-more'),
    basketBtn: getEl<HTMLButtonElement>('da-basket-btn'),
    prClipboardNote: getEl<HTMLElement>('da-pr-clipboard-note'),
    prCopyStatus: getEl<HTMLElement>('da-pr-copy-status'),
    prCopyBtn: getEl<HTMLButtonElement>('da-pr-copy-btn'),
    prGithubLink: getEl<HTMLAnchorElement>('da-pr-github-link'),
  };

  // Portal floating Crepe menus above overflow-clipped editor panes.
  let crepePortal = document.getElementById('da-crepe-portal');
  if (!crepePortal) {
    crepePortal = document.createElement('div');
    crepePortal.id = 'da-crepe-portal';
    crepePortal.className = 'da-crepe-portal milkdown';
    document.body.appendChild(crepePortal);
  }

  /* =======================================================================
     Post-Interaction Validation & Accessible ARIA Error Sync
     ======================================================================= */
  const linkError = (el: HTMLElement, shown: boolean): void => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '')
      .split(/\s+/)
      .filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer: number | undefined;
  let announcedField: HTMLElement | undefined;

  type ValidatedControl = HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement;
  const supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports?.('selector(:user-invalid)');
  const dirtyState = new WeakMap<ValidatedControl, { hasInteracted: boolean; hasBlurred: boolean }>();
  const flagged = new WeakSet<ValidatedControl>();
  const announced = new WeakSet<ValidatedControl>();

  const isValidatedControl = (target: EventTarget | null): target is ValidatedControl =>
    target instanceof HTMLInputElement ||
    target instanceof HTMLSelectElement ||
    target instanceof HTMLTextAreaElement;

  const updateFallbackState = (input: ValidatedControl): void => {
    const isValid = input.validity.valid;
    input.classList.toggle('user-invalid-fallback', !isValid);
    input.classList.toggle('user-valid-fallback', isValid);
  };

  const forceShowInvalid = (el: ValidatedControl): void => {
    dirtyState.set(el, { hasInteracted: true, hasBlurred: true });
    if (!supportsUserInvalid) updateFallbackState(el);
  };

  const announceError = (el: ValidatedControl): void => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const errorEl = document.getElementById(errorId);
    if (!errorEl) return;
    window.clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = window.setTimeout(() => {
      announcer.textContent = (errorEl.textContent || '').replace(/\s+/g, ' ').trim();
    }, 500);
  };

  const syncAria = (target: EventTarget | null, shouldAnnounce = false): void => {
    if (!isValidatedControl(target)) return;
    const invalid = supportsUserInvalid
      ? target.matches(':user-invalid')
      : target.classList.contains('user-invalid-fallback');
    if (invalid) {
      if (shouldAnnounce && !announced.has(target)) {
        announceError(target);
        announced.add(target);
      }
      target.setAttribute('aria-invalid', 'true');
      linkError(target, true);
      flagged.add(target);
    } else if (flagged.has(target) || target.getAttribute('aria-invalid') !== 'true') {
      target.setAttribute('aria-invalid', 'false');
      linkError(target, false);
      flagged.delete(target);
      announced.delete(target);
      if (announcedField === target) {
        window.clearTimeout(announceTimer);
        announcer.textContent = '';
      }
    }
  };

  const resetContainerValidation = (container: HTMLElement): void => {
    container.querySelectorAll<ValidatedControl>('input, select, textarea').forEach((el) => {
      el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
      el.setAttribute('aria-invalid', 'false');
      linkError(el, false);
      flagged.delete(el);
      announced.delete(el);
      dirtyState.delete(el);
    });
  };

  const wireValidation = (container: HTMLElement): void => {
    container.querySelectorAll<ValidatedControl>('input, select, textarea').forEach((el) => syncAria(el));
    container.addEventListener(
      'blur',
      (e) => {
        if (!supportsUserInvalid && isValidatedControl(e.target)) {
          const st = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
          st.hasBlurred = true;
          dirtyState.set(e.target, st);
          if (st.hasInteracted) updateFallbackState(e.target);
        }
        syncAria(e.target, true);
      },
      true,
    );
    container.addEventListener('input', (e) => {
      if (!supportsUserInvalid && isValidatedControl(e.target)) {
        const st = dirtyState.get(e.target) || { hasInteracted: false, hasBlurred: false };
        st.hasInteracted = true;
        dirtyState.set(e.target, st);
        if (st.hasBlurred) updateFallbackState(e.target);
      }
      if (isValidatedControl(e.target) && e.target.hasAttribute('aria-invalid')) {
        syncAria(e.target);
      }
    });
    container.addEventListener(
      'invalid',
      (e) => {
        if (isValidatedControl(e.target)) {
          forceShowInvalid(e.target);
          announced.add(e.target);
          syncAria(e.target);
        }
      },
      true,
    );
  };

  /* =======================================================================
     Studio State
     ======================================================================= */
  let mode: 'edit' | 'new' = 'edit';
  let activeLang: WikiLocale = uiLocale;
  let activePageId = 'realm/vassals-and-bureaucracy';
  let activeTopicSlug = 'characters';
  let activeTopicLabel = config.categories.find((c) => c.slug === 'characters')?.labels[uiLocale] || 'Characters';
  let activeIsNewTopic = false;
  let newModalUsesCustomTopic = false;
  let activeBanner: SectionBannerData | null = null;
  let activePreserved: PreservedComponentData[] = [];
  let activeMarkdown = '';
  let sourceDirty = false; // DA_wiki_source: true when user edited raw MDX in Source view
  let activeView: 'edit' | 'split' | 'preview' | 'mdx' =
    typeof window !== 'undefined' && window.innerWidth >= 1024 ? 'split' : 'edit';
  let editingBannerArt: BannerArtKey = 'realm';
  let editingCardBlockIndex: number | null = null;
  let draftCardKind: CardBlockKind = 'PillarCards';
  let draftPillarItems: PillarCardData[] = [];
  let draftProfiles: ProfileCardData[] = [];
  let draftCompareItems: CompareCardData[] = [];
  let cardRevision = 0;
  const cardWidgetKey = new PluginKey('da-card-widgets');
  let crepeInstance: Crepe | null = null;
  let mountCounter = 0;
  let hasUserPlacedCaret = false;
  let previewRenderToken = 0;
  let toastTimer: number | undefined;
  let prCopyPayload = '';

  function autoSizeTextarea(el: HTMLTextAreaElement): void {
    if (typeof CSS !== 'undefined' && CSS.supports?.('field-sizing: content')) {
      el.style.height = '';
      return;
    }
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  }

  function showToast(message: string): void {
    window.clearTimeout(toastTimer);
    els.toast.textContent = message;
    els.toast.hidden = false;
    toastTimer = window.setTimeout(() => {
      els.toast.hidden = true;
    }, 2400);
  }

  const findPage = (pageId: string, lang: WikiLocale): { page: ExistingWikiPage; fallbackUsed: boolean } | null => {
    const exact = allPages.find((p) => p.id === pageId && p.locale === lang);
    if (exact) return { page: exact, fallbackUsed: false };
    const enFallback = allPages.find((p) => p.id === pageId && p.locale === 'en');
    if (enFallback) return { page: enFallback, fallbackUsed: true };
    const anyInLang = allPages.find((p) => p.locale === lang);
    if (anyInLang) return { page: anyInLang, fallbackUsed: false };
    return allPages[0] ? { page: allPages[0], fallbackUsed: true } : null;
  };

  function getTargetFilePath(): string {
    const langSeg = activeLang === 'en' ? '' : `${activeLang}/`;
    if (mode === 'edit') {
      const cat = activePageId.split('/')[0] || 'realm';
      const slug = activePageId.split('/')[1] || slugify(els.docTitle.value) || 'page';
      return `${config.contentBasePath}/${langSeg}${cat}/${slug}.mdx`;
    }
    const pageSlug = slugify(els.docTitle.value) || 'new-page';
    return `${config.contentBasePath}/${langSeg}${activeTopicSlug}/${pageSlug}.mdx`;
  }

  function renderEditorBannerStrip(): void {
    const hasBanner = Boolean(activeBanner);
    els.btnConfigBanner.setAttribute('aria-pressed', hasBanner ? 'true' : 'false');
    els.bannerBtnLabel.textContent = hasBanner ? t.insertBannerEdit : t.insertBannerAdd;

    if (!activeBanner) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'da-add-banner-ghost';
      btn.textContent = t.addBannerBtn;
      btn.addEventListener('click', openBannerModal);
      els.editorBannerBox.replaceChildren(btn);
      return;
    }

    const bannerEl = buildRealBannerElement(activeBanner, bannerUrls);
    const actions = document.createElement('div');
    actions.className = 'da-banner-overlay-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'da-btn-chrome';
    editBtn.textContent = t.editBannerBtn;
    editBtn.addEventListener('click', openBannerModal);

    const delBtn = document.createElement('button');
    delBtn.type = 'button';
    delBtn.className = 'da-btn-chrome';
    delBtn.textContent = t.removeBannerBtn;
    delBtn.addEventListener('click', () => {
      activeBanner = null;
      renderEditorBannerStrip();
      refreshStudioOutputs();
      showToast(t.toastBannerRemoved);
    });

    actions.replaceChildren(editBtn, delBtn);
    els.editorBannerBox.replaceChildren(bannerEl, actions);
  }

  function renderPageNavigator(filterText = ''): void {
    const query = filterText.trim().toLowerCase();
    const pagesForLang = new Map<string, ExistingWikiPage>();
    for (const p of allPages) {
      if (!pagesForLang.has(p.id) || p.locale === activeLang) {
        pagesForLang.set(p.id, p);
      }
    }

    const groups: HTMLElement[] = [];
    for (const cat of config.categories) {
      const catPages = [...pagesForLang.values()].filter(
        (p) => p.category === cat.slug && (!query || p.title.toLowerCase().includes(query) || p.id.includes(query)),
      );
      if (!catPages.length) continue;

      const group = document.createElement('div');
      const heading = document.createElement('div');
      heading.className = 'da-nav-group-label';
      heading.textContent = cat.labels[uiLocale] || cat.labels.en;
      group.appendChild(heading);

      for (const p of catPages) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'da-nav-item';
        btn.textContent = p.title;
        if (mode === 'edit' && p.id === activePageId) {
          btn.setAttribute('aria-current', 'true');
        }
        btn.addEventListener('click', () => {
          closeNavPopover();
          void loadExistingPage(p.id, activeLang);
        });
        group.appendChild(btn);
      }
      groups.push(group);
    }

    if (!groups.length) {
      const empty = document.createElement('p');
      empty.style.margin = '0.5rem';
      empty.style.fontSize = '0.84rem';
      empty.style.color = 'var(--da-text-muted)';
      empty.textContent = t.navEmptyResults;
      els.navList.replaceChildren(empty);
    } else {
      els.navList.replaceChildren(...groups);
    }
  }

  function closeNavPopover(): void {
    els.navPopover.hidden = true;
    els.breadcrumbBtn.setAttribute('aria-expanded', 'false');
  }

  /* =======================================================================
     MDX Serializer (Generates Clean Dark Ages Frontmatter, Imports & Body)
     ======================================================================= */
  function escapeJsAttr(str: string): string {
    return str.replace(/"/g, '\\"').trim();
  }

  function markdownToMdxBody(rawMd: string): {
    mdxBody: string;
    usesInsightBox: boolean;
    usedComponents: Set<CardBlockKind>;
  } {
    const cleanMd = normalizeCrepeMarkdown(rawMd);
    const lines = cleanMd.split('\n');
    const out: string[] = [];
    let usesInsightBox = false;
    const usedComponents = new Set<CardBlockKind>();

    let i = 0;
    while (i < lines.length) {
      const line = lines[i];
      const compMatch = line.trim().match(/^\[\[DARKAGES_COMPONENT:(\d+)\]\]$/);
      if (compMatch) {
        const comp = activePreserved[Number(compMatch[1])];
        if (comp) {
          usedComponents.add(comp.name);
          out.push(serializeCardBlockToMdx(comp));
          i += 1;
          continue;
        }
      }

      const calloutStart = line.match(/^>\s*\[!(veteran|trap|survival|campaign)\]\s*(.*)$/i);
      if (calloutStart) {
        const variant = calloutStart[1].toLowerCase() as InsightVariant;
        const title = calloutStart[2].trim() || 'Note';
        const innerLines: string[] = [];
        i += 1;
        while (i < lines.length && lines[i].startsWith('>')) {
          innerLines.push(lines[i].replace(/^>\s?/, ''));
          i += 1;
        }
        usesInsightBox = true;
        out.push(`<InsightBox variant="${variant}" title="${escapeJsAttr(title)}">`);
        const trimmedInner = innerLines.join('\n').trim();
        for (const inner of trimmedInner ? trimmedInner.split('\n') : []) {
          if (inner.trim()) out.push(`  ${inner}`);
        }
        out.push('</InsightBox>');
        continue;
      }

      out.push(line);
      i += 1;
    }

    return { mdxBody: out.join('\n').trim(), usesInsightBox, usedComponents };
  }

  function buildMdxDocument(): string {
    const rawMd = crepeInstance ? crepeInstance.getMarkdown() : activeMarkdown;
    const { mdxBody, usesInsightBox, usedComponents } = markdownToMdxBody(rawMd);
    const depthPrefix = activeLang === 'en' ? '../../../components/' : '../../../../components/';
    const cleanDesc = els.docDesc.value.trim();

    const lines = ['---', `title: "${escapeJsAttr(els.docTitle.value)}"`];
    if (cleanDesc) {
      lines.push(`description: "${escapeJsAttr(cleanDesc)}"`);
    }
    lines.push('---', '');

    const imports: string[] = [];
    if (activeBanner) imports.push(`import SectionBanner from '${depthPrefix}SectionBanner.astro';`);
    if (usedComponents.has('PillarCards')) imports.push(`import PillarCards from '${depthPrefix}PillarCards.astro';`);
    if (usedComponents.has('ProfileGrid')) imports.push(`import ProfileGrid from '${depthPrefix}ProfileGrid.astro';`);
    if (usedComponents.has('CompareGrid')) imports.push(`import CompareGrid from '${depthPrefix}CompareGrid.astro';`);
    if (usesInsightBox) imports.push(`import InsightBox from '${depthPrefix}InsightBox.astro';`);

    if (imports.length) {
      lines.push(...imports, '');
    }

    if (activeBanner) {
      lines.push('<SectionBanner', `  art="${activeBanner.art}"`);
      if (activeBanner.eyebrow.trim()) lines.push(`  eyebrow="${escapeJsAttr(activeBanner.eyebrow)}"`);
      lines.push(`  title="${escapeJsAttr(activeBanner.title)}"`);
      if (activeBanner.lead.trim()) lines.push(`  lead="${escapeJsAttr(activeBanner.lead)}"`);
      lines.push('/>', '');
    }

    lines.push(mdxBody);
    return lines.join('\n').trimEnd() + '\n';
  }

  /* =======================================================================
     Live GFM Dark Ages Preview Renderer (Zero Raw HTML Artifact Leaks)
     ======================================================================= */
  async function renderRealWikiPreview(): Promise<void> {
    const renderId = ++previewRenderToken;
    els.previewH1.textContent = els.docTitle.value.trim() || '...';
    const descText = els.docDesc.value.trim();
    els.previewLead.textContent = descText;
    els.previewLead.hidden = !descText;

    const nodes: Node[] = [];
    if (activeBanner) {
      nodes.push(buildRealBannerElement(activeBanner, bannerUrls));
    }

    const rawMd = crepeInstance ? crepeInstance.getMarkdown() : activeMarkdown;
    const cleanMd = normalizeCrepeMarkdown(rawMd);
    const lines = cleanMd.split('\n');
    let chunkLines: string[] = [];

    const flushMarkdownChunk = async () => {
      const mdText = chunkLines.join('\n').trim();
      chunkLines = [];
      if (!mdText) return;
      nodes.push(await renderMarkdownFragment(mdText));
    };

    let i = 0;
    while (i < lines.length) {
      const trimmed = lines[i].trim();

      const compMatch = trimmed.match(/^\[\[DARKAGES_COMPONENT:(\d+)\]\]$/);
      if (compMatch) {
        await flushMarkdownChunk();
        const comp = activePreserved[Number(compMatch[1])];
        if (comp) nodes.push(buildPreservedComponentElement(comp, bannerUrls));
        i += 1;
        continue;
      }

      const calloutStart = lines[i].match(/^>\s*\[!(veteran|trap|survival|campaign)\]\s*(.*)$/i);
      if (calloutStart) {
        await flushMarkdownChunk();
        const variant = calloutStart[1].toLowerCase() as InsightVariant;
        const title = calloutStart[2].trim() || 'Note';
        const innerLines: string[] = [];
        i += 1;
        while (i < lines.length && lines[i].startsWith('>')) {
          innerLines.push(lines[i].replace(/^>\s?/, ''));
          i += 1;
        }
        nodes.push(await buildCalloutBlock(variant, title, innerLines.join('\n').trim()));
        continue;
      }

      chunkLines.push(lines[i]);
      i += 1;
    }

    await flushMarkdownChunk();
    if (renderId !== previewRenderToken) return;
    els.previewArticle.replaceChildren(...nodes);
  }

  /* =======================================================================
     Security Guardrails
     ======================================================================= */
  function isDomainAllowlisted(parsedUrl: URL): boolean {
    const host = parsedUrl.hostname.toLowerCase();
    const pathLower = (parsedUrl.pathname || '/').toLowerCase();
    return config.allowedExternalDomains.some((entry) => {
      const lower = entry.toLowerCase();
      if (lower.includes('/')) {
        const [allowedHost, ...rest] = lower.split('/');
        const prefix = `/${rest.join('/')}/`;
        const normPath = pathLower.endsWith('/') ? pathLower : `${pathLower}/`;
        return (host === allowedHost || host === `www.${allowedHost}`) && normPath.startsWith(prefix);
      }
      return host === lower || host === `www.${lower}`;
    });
  }

  function isShortenerHost(parsedUrl: URL): boolean {
    const host = parsedUrl.hostname.toLowerCase();
    return config.blockedShorteners.some((s) => host === s || host.endsWith(`.${s}`));
  }

  function evaluateGuardrails() {
    const usingRawSource = activeView === 'mdx' && sourceDirty;
    const rawSource = usingRawSource ? els.mdxCode.value.replace(/\r\n/g, '\n') : '';
    const rawMd = normalizeCrepeMarkdown(crepeInstance ? crepeInstance.getMarkdown() : activeMarkdown);
    const activeCardIndices = [...rawMd.matchAll(/\[\[DARKAGES_COMPONENT:(\d+)\]\]/g)].map((m) => Number(m[1]));
    const cardTexts: string[] = [];
    const unsafeCardHrefs: string[] = [];

    if (!usingRawSource) {
      for (const idx of activeCardIndices) {
        const comp = activePreserved[idx];
        if (!comp) continue;
        for (const item of comp.pillarItems || []) {
          cardTexts.push(item.badge, item.title, item.description);
          const h = item.href.trim();
          if (h && !/^\/(?!\/)/.test(h)) {
            unsafeCardHrefs.push(h);
          }
        }
        for (const prof of comp.profiles || []) {
          cardTexts.push(prof.badge, prof.name, prof.summary, ...prof.bullets);
        }
        for (const cmp of comp.compareItems || []) {
          cardTexts.push(cmp.topic, cmp.vanillaLabel, cmp.vanilla, cmp.daLabel, cmp.darkAges);
        }
      }
    }

    const officialImportRe =
      /^import\s+(?:SectionBanner|InsightBox|ProfileGrid|CompareGrid|PillarCards)\s+from\s+['"](?:\.\.\/){3,4}components\/(?:SectionBanner|InsightBox|ProfileGrid|CompareGrid|PillarCards)\.astro['"];?\s*$/gm;
    const userText = usingRawSource
      ? rawSource
          .replace(/^---\n[\s\S]*?\n---\n+/, '')
          .replace(officialImportRe, '')
          .replace(/<\/?InsightBox\b[^>]*>/g, '')
      : [
          els.docTitle.value,
          els.docDesc.value,
          activeBanner ? `${activeBanner.eyebrow} ${activeBanner.title} ${activeBanner.lead}` : '',
          activeTopicLabel,
          ...cardTexts,
          rawMd,
        ].join('\n');

    const errors: string[] = [];
    if (usingRawSource ? !rawSource.trim().length : !rawMd.length) errors.push(t.guardErrEmptyMd);
    if (unsafeCardHrefs.length) errors.push(t.guardErrDomain(unsafeCardHrefs.join(', ')));

    const externalUrls = (userText.match(/https?:\/\/[^\s)\]<>"']+/gi) || []).map((u) =>
      u.replace(/[.,;:!?]+$/, ''),
    );
    if (externalUrls.length > config.maxExternalLinks) {
      errors.push(t.guardErrExtCount(externalUrls.length, config.maxExternalLinks));
    }

    const shorteners: string[] = [];
    const badDomains: string[] = [];
    for (const u of externalUrls) {
      try {
        const parsed = new URL(u);
        if (isShortenerHost(parsed)) shorteners.push(parsed.hostname);
        else if (!isDomainAllowlisted(parsed)) badDomains.push(parsed.hostname);
      } catch {
        badDomains.push(u);
      }
    }
    if (/\]\(\s*\/\/[^\s)]+/g.test(userText)) badDomains.push('//...');
    if (shorteners.length) errors.push(t.guardErrShortener([...new Set(shorteners)].join(', ')));
    if (badDomains.length) errors.push(t.guardErrDomain([...new Set(badDomains)].join(', ')));

    if (/!\[[^\]]*\]\(\s*(https?:|\/\/)|<img\b/i.test(userText)) {
      errors.push(t.guardErrExtImg);
    }

    const unsafeMatch = userText.match(
      /<\s*(script|iframe|object|embed|svg|style|link|meta|form)\b|javascript\s*:|data\s*:\s*text\/html|\bon[a-z]{2,}\s*=|\bimport\s+[^;\n]+from\b/i,
    );
    if (unsafeMatch) errors.push(t.guardErrUnsafeCode(unsafeMatch[0]));

    for (const term of config.nsfwBlocklist) {
      const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      if (new RegExp(`\\b${escaped}\\b`, 'i').test(userText)) {
        errors.push(t.guardErrNsfw(term));
        break;
      }
    }

    const fullMdx = usingRawSource ? `${rawSource.trimEnd()}\n` : buildMdxDocument();
    const byteLength = new TextEncoder().encode(fullMdx).length;
    const filePath = getTargetFilePath();
    const otherStaged = basket.filter((b) => b.filePath !== filePath);
    const projectedTotalBytes = otherStaged.reduce((sum, b) => sum + b.bytes, 0) + byteLength;
    const projectedCount = otherStaged.length + 1;

    if (projectedTotalBytes > config.maxBatchBytes) {
      errors.push(t.guardErrSize((projectedTotalBytes / 1024).toFixed(1)));
    }
    if (projectedCount > config.maxBatchFiles) {
      errors.push(t.prBatchLimit(config.maxBatchFiles, Math.round(config.maxBatchBytes / 1024)));
    }

    return {
      ok: errors.length === 0,
      errors,
      externalCount: externalUrls.length,
      byteLength,
      projectedTotalBytes,
      projectedCount,
      fullMdx,
    };
  }

  function refreshStudioOutputs(): void {
    const filePath = getTargetFilePath();
    els.targetPath.textContent = filePath;

    const guard = evaluateGuardrails();
    const kb = (guard.projectedTotalBytes / 1024).toFixed(1);
    const isWarning = guard.ok && guard.projectedTotalBytes > config.urlWarningBytes;
    els.barMetrics.textContent = t.metricsCompact(kb);
    els.barMetrics.title = t.metricsTooltip(guard.externalCount, config.maxExternalLinks, kb);
    els.barMetrics.classList.toggle('is-warning', isWarning);
    els.barMetrics.classList.toggle('is-danger', !guard.ok);

    if (guard.ok) {
      els.guardAlert.hidden = true;
      els.guardAlert.replaceChildren();
    } else {
      const ul = document.createElement('ul');
      guard.errors.forEach((msg) => {
        const li = document.createElement('li');
        li.textContent = msg;
        ul.appendChild(li);
      });
      els.guardAlert.replaceChildren(ul);
      els.guardAlert.hidden = false;
    }

    els.submitBtn.disabled = !guard.ok;
    if (activeView === 'split' || activeView === 'preview') void renderRealWikiPreview();
    if (activeView === 'mdx' && !sourceDirty) els.mdxCode.value = guard.fullMdx;
  }

  /* =======================================================================
     Crepe Mounting, Block Insertion & Page Loading
     ======================================================================= */
  function insertMarkdownBlock(snippet: string, label?: string): void {
    if (!crepeInstance) return;
    const trimmedSnippet = snippet.trim();
    crepeInstance.editor.action((ctx) => {
      const view = ctx.get(editorViewCtx);
      view.focus();
      const targetPos = hasUserPlacedCaret ? view.state.selection.to : view.state.doc.content.size;
      const beforeSize = view.state.doc.content.size;
      insertPos(trimmedSnippet, targetPos, false)(ctx);
      hasUserPlacedCaret = true;
      const delta = Math.max(0, view.state.doc.content.size - beforeSize);
      const nextPos = Math.min(targetPos + delta, view.state.doc.content.size);
      const nextSel = TextSelection.near(view.state.doc.resolve(nextPos), -1);
      view.dispatch(view.state.tr.setSelection(nextSel).scrollIntoView());
    });
    activeMarkdown = crepeInstance.getMarkdown();
    refreshStudioOutputs();
    if (label) showToast(t.toastInserted(label));
  }

  function deleteCardBlockFromDoc(compIdx: number): void {
    if (!crepeInstance) return;
    const targetToken = `[[DARKAGES_COMPONENT:${compIdx}]]`;
    crepeInstance.editor.action((ctx) => {
      const view = ctx.get(editorViewCtx);
      let foundFrom = -1;
      let foundTo = -1;
      view.state.doc.descendants((node, pos) => {
        if (foundFrom >= 0) return false;
        if (node.type.name === 'paragraph' && node.textContent.trim() === targetToken) {
          foundFrom = pos;
          foundTo = pos + node.nodeSize;
          return false;
        }
        return undefined;
      });
      if (foundFrom >= 0) {
        view.dispatch(view.state.tr.delete(foundFrom, foundTo).scrollIntoView());
      }
    });
    activeMarkdown = crepeInstance.getMarkdown();
    refreshStudioOutputs();
  }

  function refreshProseMirrorWidgets(): void {
    cardRevision += 1;
    if (!crepeInstance) return;
    crepeInstance.editor.action((ctx) => {
      const view = ctx.get(editorViewCtx);
      view.dispatch(view.state.tr.setMeta(cardWidgetKey, { revision: cardRevision }));
    });
  }

  function getCardKindInfo(comp: PreservedComponentData): { label: string; count: number } {
    if (comp.name === 'PillarCards') {
      return { label: t.cardKindPillar, count: comp.pillarItems?.length || 0 };
    }
    if (comp.name === 'ProfileGrid') {
      return { label: t.cardKindProfile, count: comp.profiles?.length || 0 };
    }
    return { label: t.cardKindCompare, count: comp.compareItems?.length || 0 };
  }

  function buildEditorCardWidget(compIdx: number, view: EditorView): HTMLElement {
    const wrapper = document.createElement('div');
    wrapper.className = 'da-editor-card-widget not-content';
    wrapper.setAttribute('contenteditable', 'false');

    const comp = activePreserved[compIdx];
    if (!comp) return wrapper;
    const info = getCardKindInfo(comp);

    const bar = document.createElement('div');
    bar.className = 'da-editor-card-widget__bar';

    const kindBadge = document.createElement('span');
    kindBadge.className = 'da-editor-card-widget__kind';
    kindBadge.textContent = `${info.label} · ${t.cardCountLabel(info.count)}`;

    const actions = document.createElement('div');
    actions.className = 'da-editor-card-widget__actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.setAttribute('data-da-card-edit', String(compIdx));
    editBtn.textContent = t.cardWidgetEditBtn;
    editBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      openCardsModal(compIdx);
    });

    const removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.setAttribute('data-da-card-remove', String(compIdx));
    removeBtn.textContent = t.cardWidgetRemoveBtn;
    removeBtn.addEventListener('click', (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      deleteCardBlockFromDoc(compIdx);
      showToast(t.toastCardsRemoved);
      view.focus();
    });

    actions.replaceChildren(editBtn, removeBtn);
    bar.replaceChildren(kindBadge, actions);

    wrapper.replaceChildren(bar, buildPreservedComponentElement(comp, bannerUrls));
    return wrapper;
  }

  function createCardWidgetPlugin() {
    const buildDecorations = (state: { doc: { descendants: (cb: (node: any, pos: number) => boolean | void) => void } }) => {
      const decos: Decoration[] = [];
      state.doc.descendants((node, pos) => {
        if (node.type?.name !== 'paragraph') return undefined;
        const m = node.textContent.trim().match(/^\[\[DARKAGES_COMPONENT:(\d+)\]\]$/);
        if (!m) return undefined;
        const compIdx = Number(m[1]);
        if (!activePreserved[compIdx]) return false;

        decos.push(Decoration.node(pos, pos + node.nodeSize, { class: 'da-pm-card-host' }));
        decos.push(Decoration.inline(pos + 1, pos + node.nodeSize - 1, { class: 'da-pm-card-raw' }));
        decos.push(
          Decoration.widget(pos + 1, (view) => buildEditorCardWidget(compIdx, view), {
            key: `da-card-${compIdx}-${cardRevision}`,
            side: 1,
            ignoreSelection: true,
            stopEvent: (ev) => ev.type !== 'dragstart' && ev.type !== 'dragover' && ev.type !== 'drop',
          }),
        );
        return false;
      });
      return DecorationSet.create(state.doc as never, decos);
    };

    return $prose(
      () =>
        new Plugin({
          key: cardWidgetKey,
          state: {
            init(_config, state) {
              return buildDecorations(state);
            },
            apply(tr, oldSet, _oldState, newState) {
              if (tr.docChanged || tr.getMeta(cardWidgetKey)) {
                return buildDecorations(newState);
              }
              return oldSet.map(tr.mapping, tr.doc);
            },
          },
          props: {
            decorations(state) {
              return this.getState(state);
            },
          },
        }),
    );
  }

  async function mountCrepe(initialMarkdown: string): Promise<void> {
    const seq = ++mountCounter;
    hasUserPlacedCaret = false;
    if (crepeInstance) {
      await crepeInstance.destroy();
      crepeInstance = null;
    }
    if (seq !== mountCounter) return;

    els.editorHost.replaceChildren();
    crepePortal.replaceChildren();
    activeMarkdown = initialMarkdown;
    sourceDirty = false;

    const instance = new Crepe({
      root: els.editorHost,
      defaultValue: initialMarkdown,
      features: {
        [Crepe.Feature.ImageBlock]: false,
        [Crepe.Feature.Latex]: false,
        [Crepe.Feature.AI]: false,
      },
      featureConfigs: {
        [Crepe.Feature.Placeholder]: {
          text: t.editorPlaceholder,
          mode: 'block',
        },
        [Crepe.Feature.BlockEdit]: {
          blockHandle: {
            getOffset: () => 8,
          },
          slashMenu: {
            root: crepePortal,
            offset: 8,
            floatingUIOptions: {
              strategy: 'fixed',
              placement: 'bottom-start',
            },
            middleware: [
              {
                name: 'clampToViewport',
                fn(state) {
                  const pad = 12;
                  const vw = window.innerWidth;
                  const vh = window.innerHeight;
                  const rect = state.elements.floating.getBoundingClientRect();
                  const fw = rect.width || state.rects.floating.width || 280;
                  const fh = rect.height || state.rects.floating.height || 380;
                  const ref = state.rects.reference;
                  const spaceBelow = vh - (ref.y + ref.height) - pad;
                  const spaceAbove = ref.y - pad;
                  let y = state.y;
                  if (y + fh > vh - pad) {
                    if (spaceAbove >= fh || spaceAbove > spaceBelow) {
                      y = ref.y - fh - 8;
                    }
                  } else if (y < pad && spaceBelow >= fh) {
                    y = ref.y + ref.height + 8;
                  }
                  const x = Math.max(pad, Math.min(state.x, vw - fw - pad));
                  y = Math.max(pad, Math.min(y, vh - fh - pad));
                  return { x, y };
                },
              },
            ],
          },
          buildMenu: (builder) => {
            const daGroup = builder.addGroup('dark-ages-wiki', t.slashGroupLabel);
            daGroup.addItem('da-banner', {
              label: t.slashBannerLabel,
              icon: makeSimpleIconSvg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 15l5-5 4 4 3-3 6 6"/>'),
              onRun: (ctx) => {
                ctx.get(commandsCtx).call(clearTextInCurrentBlockCommand.key);
                openBannerModal();
              },
            });
            daGroup.addItem('da-cards', {
              label: t.slashCardsLabel,
              icon: makeSimpleIconSvg('<rect x="3" y="4" width="7" height="16" rx="1.5"/><rect x="14" y="4" width="7" height="16" rx="1.5"/>'),
              onRun: (ctx) => {
                ctx.get(commandsCtx).call(clearTextInCurrentBlockCommand.key);
                hasUserPlacedCaret = true;
                openCardsModal(null);
              },
            });
            daGroup.addItem('da-veteran', {
              label: t.insertVeteranBtn,
              icon: makeSimpleIconSvg('<path d="M14.5 3.5l6 6-9.5 9.5H5v-6L14.5 3.5z"/>'),
              onRun: (ctx) => {
                ctx.get(commandsCtx).call(clearTextInCurrentBlockCommand.key);
                const view = ctx.get(editorViewCtx);
                insertPos(t.insertVeteranMd.trim(), view.state.selection.to, false)(ctx);
              },
            });
            daGroup.addItem('da-trap', {
              label: t.insertTrapBtn,
              icon: makeSimpleIconSvg('<path d="M12 3l9 16H3l9-16z"/><line x1="12" y1="9" x2="12" y2="14"/>'),
              onRun: (ctx) => {
                ctx.get(commandsCtx).call(clearTextInCurrentBlockCommand.key);
                const view = ctx.get(editorViewCtx);
                insertPos(t.insertTrapMd.trim(), view.state.selection.to, false)(ctx);
              },
            });
            daGroup.addItem('da-survival', {
              label: t.insertSurvivalBtn,
              icon: makeSimpleIconSvg('<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z"/>'),
              onRun: (ctx) => {
                ctx.get(commandsCtx).call(clearTextInCurrentBlockCommand.key);
                const view = ctx.get(editorViewCtx);
                insertPos(t.insertSurvivalMd.trim(), view.state.selection.to, false)(ctx);
              },
            });
            daGroup.addItem('da-campaign', {
              label: t.insertCampaignBtn,
              icon: makeSimpleIconSvg('<rect x="4" y="4" width="16" height="16" rx="2"/><line x1="8" y1="9" x2="16" y2="9"/>'),
              onRun: (ctx) => {
                ctx.get(commandsCtx).call(clearTextInCurrentBlockCommand.key);
                const view = ctx.get(editorViewCtx);
                insertPos(t.insertCampaignMd.trim(), view.state.selection.to, false)(ctx);
              },
            });
          },
        },
      },
    });

    instance.editor.use(createCardWidgetPlugin());
    instance.on((listener) => {
      listener.markdownUpdated((_ctx, md) => {
        activeMarkdown = md;
        refreshStudioOutputs();
      });
    });

    await instance.create();
    if (seq !== mountCounter) {
      await instance.destroy();
      return;
    }
    crepeInstance = instance;
    refreshStudioOutputs();
  }

  const LANG_NAMES: Record<WikiLocale, string> = { en: 'English', 'pt-br': 'Português', pl: 'Polski' };

  function syncTopBarUi(): void {
    els.langBtns.forEach((btn) => {
      const lang = (btn.dataset.daLang as WikiLocale) || 'en';
      btn.setAttribute('aria-pressed', lang === activeLang ? 'true' : 'false');
      // Flag languages that have no published translation of the page being edited.
      const missing = mode === 'edit' && !allPages.some((p) => p.id === activePageId && p.locale === lang);
      btn.dataset.daMissing = missing ? 'true' : 'false';
      if (missing) btn.title = t.transLangMissingTip(LANG_NAMES[lang]);
      else btn.removeAttribute('title');
    });

    const catSlug = mode === 'edit' ? activePageId.split('/')[0] : activeTopicSlug;
    const cat = config.categories.find((c) => c.slug === catSlug);
    const catName = cat ? cat.labels[uiLocale] : activeTopicLabel || catSlug;
    els.editorTopicBadge.textContent = catName;

    if (mode === 'edit') {
      els.breadcrumbLabel.textContent = `${catName} / ${els.docTitle.value.trim() || activePageId}`;
    } else {
      els.breadcrumbLabel.textContent = `${activeTopicLabel} / ${els.docTitle.value.trim() || '...'}`;
    }
  }

  function hideTranslationReference(): void {
    els.refBox.hidden = true;
    els.refText.textContent = '';
  }

  function showTranslationReference(source: ExistingWikiPage): void {
    const body = source.markdown.replace(/\[\[DARKAGES_COMPONENT:\d+\]\]/g, t.transRefCardsBlock);
    els.refSummary.textContent = t.transRefSummary(LANG_NAMES[source.locale]);
    els.refText.textContent = [source.title, source.description, '', body].join('\n').trim();
    els.refBox.hidden = false;
    els.refBox.open = true;
  }

  // Translation draft: the page exists in another language but not in `lang`.
  async function loadTranslationDraft(pageId: string, lang: WikiLocale): Promise<void> {
    const source =
      allPages.find((p) => p.id === pageId && p.locale === 'en') || allPages.find((p) => p.id === pageId);
    if (!source) return;
    const starter = NEW_PAGE_STARTERS[lang] || NEW_PAGE_STARTERS.en;
    const cat = config.categories.find((c) => c.slug === source.category);

    mode = 'edit';
    activePageId = source.id;
    activeLang = lang;
    activeTopicSlug = source.category;
    activeTopicLabel = cat?.labels[uiLocale] || source.category;
    activeIsNewTopic = false;
    activeBanner = source.banner
      ? { art: source.banner.art, eyebrow: cat ? cat.labels[lang] : '', title: starter.title, lead: '' }
      : null;
    activePreserved = [];

    els.docTitle.value = '';
    els.docDesc.value = '';
    autoSizeTextarea(els.docTitle);
    autoSizeTextarea(els.docDesc);
    els.fallbackNotice.textContent = t.transDraftNotice(LANG_NAMES[lang], LANG_NAMES[source.locale]);
    els.fallbackNotice.hidden = false;
    showTranslationReference(source);

    resetContainerValidation(els.docForm);
    syncTopBarUi();
    renderEditorBannerStrip();
    els.editorScroll.scrollTop = 0;
    els.previewScroll.scrollTop = 0;
    await mountCrepe(starter.markdown);
  }

  async function loadExistingPage(pageId: string, lang: WikiLocale): Promise<void> {
    const hasExact = allPages.some((p) => p.id === pageId && p.locale === lang);
    if (!hasExact && allPages.some((p) => p.id === pageId)) {
      await loadTranslationDraft(pageId, lang);
      return;
    }
    const res = findPage(pageId, lang);
    if (!res) return;
    hideTranslationReference();
    els.fallbackNotice.textContent = t.navMissingTranslation;
    mode = 'edit';
    activePageId = res.page.id;
    activeLang = lang;
    activeTopicSlug = res.page.category;
    activeTopicLabel =
      config.categories.find((c) => c.slug === res.page.category)?.labels[uiLocale] || res.page.category;
    activeIsNewTopic = false;
    activeBanner = res.page.banner ? { ...res.page.banner } : null;
    activePreserved = res.page.preservedComponents.map((c) => ({ ...c }));

    els.docTitle.value = res.page.title;
    els.docDesc.value = res.page.description;
    autoSizeTextarea(els.docTitle);
    autoSizeTextarea(els.docDesc);
    els.fallbackNotice.hidden = !res.fallbackUsed;

    resetContainerValidation(els.docForm);
    syncTopBarUi();
    renderEditorBannerStrip();
    els.editorScroll.scrollTop = 0;
    els.previewScroll.scrollTop = 0;
    await mountCrepe(res.page.markdown);
  }

  async function applySourceEditsToEditor(): Promise<void> {
    if (!sourceDirty) return;
    const parsed = parseRawMdxDocument(els.mdxCode.value);
    sourceDirty = false;
    if (parsed.title) els.docTitle.value = parsed.title;
    els.docDesc.value = parsed.description;
    autoSizeTextarea(els.docTitle);
    autoSizeTextarea(els.docDesc);
    activeBanner = parsed.banner ? { ...parsed.banner } : null;
    activePreserved = parsed.preservedComponents.map((c) => ({ ...c }));
    syncTopBarUi();
    renderEditorBannerStrip();
    await mountCrepe(parsed.markdown);
  }

  function setViewMode(nextView: 'edit' | 'split' | 'preview' | 'mdx'): void {
    const leavingSource = activeView === 'mdx' && nextView !== 'mdx' && sourceDirty;
    activeView = nextView;
    els.stage.dataset.view = nextView;
    els.viewBtns.forEach((btn) => {
      btn.setAttribute('aria-selected', btn.dataset.daView === nextView ? 'true' : 'false');
    });
    els.editorPane.hidden = nextView === 'preview' || nextView === 'mdx';
    els.previewPane.hidden = nextView === 'edit' || nextView === 'mdx';
    els.mdxPane.hidden = nextView !== 'mdx';
    if (nextView === 'mdx') {
      sourceDirty = false;
      els.mdxCode.value = buildMdxDocument();
    }
    if (leavingSource) {
      void applySourceEditsToEditor();
      return;
    }
    refreshStudioOutputs();
  }

  /* =======================================================================
     Modals (New Page/Topic, Chapter Banner Editor, Submission)
     ======================================================================= */
  function setNewModalTopicMode(custom: boolean): void {
    newModalUsesCustomTopic = custom;
    els.topicModeExistingBtn.setAttribute('aria-pressed', custom ? 'false' : 'true');
    els.topicModeNewBtn.setAttribute('aria-pressed', custom ? 'true' : 'false');
    els.newTopicSelect.disabled = custom;
    els.newTopicCustomWrap.hidden = !custom;
    els.newTopicName.required = custom;
    updateNewDialogPreviewPath();
    if (custom) {
      els.newTopicName.focus();
    }
  }

  function updateNewDialogPreviewPath(): void {
    const lang = (els.newLangSelect.value as WikiLocale) || activeLang;
    const topicSlug = newModalUsesCustomTopic
      ? slugify(els.newTopicName.value) || 'new-topic'
      : els.newTopicSelect.value;
    const pageSlug = slugify(els.newTitle.value) || 'new-page';
    const langTag = lang === 'en' ? '' : `[${lang}] `;
    els.newPreviewPath.textContent = `${langTag}${topicSlug} / ${pageSlug}`;
  }

  function populateTemplateOptions(): void {
    const byId = new Map<string, ExistingWikiPage>();
    for (const p of allPages) {
      if (!byId.has(p.id) || p.locale === activeLang) byId.set(p.id, p);
    }
    const blank = document.createElement('option');
    blank.value = '';
    blank.textContent = t.newDlgTemplateBlank;
    const nodes: HTMLElement[] = [blank];
    for (const cat of config.categories) {
      const items = [...byId.values()].filter((p) => p.category === cat.slug);
      if (!items.length) continue;
      const group = document.createElement('optgroup');
      group.label = cat.labels[uiLocale] || cat.labels.en;
      for (const p of items) {
        const opt = document.createElement('option');
        opt.value = p.id;
        opt.textContent = p.title;
        group.appendChild(opt);
      }
      nodes.push(group);
    }
    els.newTemplate.replaceChildren(...nodes);
    els.newTemplate.value = '';
  }

  function openNewPageModal(): void {
    closeNavPopover();
    const starter = NEW_PAGE_STARTERS[activeLang] || NEW_PAGE_STARTERS.en;
    populateTemplateOptions();
    els.newLangSelect.value = activeLang;
    els.newTopicSelect.value = starter.category;
    els.newTopicName.value = '';
    els.newTitle.value = '';
    els.newDesc.value = '';
    setNewModalTopicMode(false);
    resetContainerValidation(els.newForm);
    updateNewDialogPreviewPath();
    els.newDialog.showModal();
    els.newTitle.focus();
  }

  function updateBannerModalLivePreview(): void {
    const draft: SectionBannerData = {
      art: editingBannerArt,
      eyebrow: els.bannerEyebrow.value.trim(),
      title: els.bannerTitle.value.trim() || els.bannerTitle.placeholder || t.bannerDlgTitleLabel,
      lead: els.bannerLead.value.trim(),
    };
    els.bannerLivePreview.replaceChildren(buildRealBannerElement(draft, bannerUrls));
  }

  function selectBannerArt(art: BannerArtKey): void {
    editingBannerArt = art;
    els.bannerArtBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.daBannerArt === art ? 'true' : 'false');
    });
    updateBannerModalLivePreview();
  }

  function openBannerModal(): void {
    const cat = config.categories.find((c) => c.slug === activeTopicSlug);
    if (activeBanner) {
      editingBannerArt = activeBanner.art;
      els.bannerEyebrow.value = activeBanner.eyebrow;
      els.bannerTitle.value = activeBanner.title;
      els.bannerLead.value = activeBanner.lead;
      els.bannerRemoveBtn.hidden = false;
    } else {
      editingBannerArt = 'realm';
      els.bannerEyebrow.value = cat ? cat.labels[activeLang] : activeTopicLabel;
      els.bannerTitle.value = els.docTitle.value.trim();
      els.bannerLead.value = els.docDesc.value.trim();
      els.bannerRemoveBtn.hidden = true;
    }
    resetContainerValidation(els.bannerForm);
    selectBannerArt(editingBannerArt);
    els.bannerDialog.showModal();
    els.bannerTitle.focus();
  }

  function buildDefaultCardsForKind(kind: CardBlockKind): {
    pillar: PillarCardData[];
    profile: ProfileCardData[];
    compare: CompareCardData[];
  } {
    return {
      pillar: [
        {
          art: 'realm',
          badge: t.cardsDlgDefaultBadge,
          title: t.cardsDlgDefaultTitle,
          description: t.cardsDlgDefaultDesc,
          href: '',
        },
        {
          art: 'intrigue',
          badge: t.bannerArts.intrigue,
          title: `${t.cardsDlgDefaultTitle} II`,
          description: t.cardsDlgDefaultDesc,
          href: '',
        },
      ],
      profile: [
        {
          name: `${t.cardsDlgDefaultTitle} I`,
          tone: 'safe',
          badge: t.cardsDlgToneSafe,
          summary: t.cardsDlgDefaultDesc,
          bullets: [t.cardsDlgDefaultBullet, `${t.cardsDlgDefaultBullet} II`],
        },
        {
          name: `${t.cardsDlgDefaultTitle} II`,
          tone: 'gold',
          badge: t.cardsDlgToneGold,
          summary: t.cardsDlgDefaultDesc,
          bullets: [t.cardsDlgDefaultBullet, `${t.cardsDlgDefaultBullet} II`],
        },
      ],
      compare: [
        {
          topic: t.cardsDlgDefaultTitle,
          vanillaLabel: t.cardsDlgDefaultLeftLabel,
          vanilla: t.cardsDlgDefaultDesc,
          daLabel: t.cardsDlgDefaultRightLabel,
          darkAges: t.cardsDlgDefaultBullet,
        },
        {
          topic: `${t.cardsDlgDefaultTitle} II`,
          vanillaLabel: t.cardsDlgDefaultLeftLabel,
          vanilla: t.cardsDlgDefaultDesc,
          daLabel: t.cardsDlgDefaultRightLabel,
          darkAges: t.cardsDlgDefaultBullet,
        },
      ],
    };
  }

  function buildDraftComponent(): PreservedComponentData {
    const token =
      editingCardBlockIndex !== null
        ? activePreserved[editingCardBlockIndex]?.token || `[[DARKAGES_COMPONENT:${editingCardBlockIndex}]]`
        : '[[DARKAGES_COMPONENT:draft]]';
    const comp: PreservedComponentData = {
      token,
      name: draftCardKind,
      rawMdx: '',
      pillarItems: draftCardKind === 'PillarCards' ? draftPillarItems.map((x) => ({ ...x })) : undefined,
      profiles:
        draftCardKind === 'ProfileGrid'
          ? draftProfiles.map((x) => ({ ...x, bullets: [...x.bullets] }))
          : undefined,
      compareItems: draftCardKind === 'CompareGrid' ? draftCompareItems.map((x) => ({ ...x })) : undefined,
    };
    comp.rawMdx = serializeCardBlockToMdx(comp);
    return comp;
  }

  const CARD_ZOOM_STEPS = [0.5, 0.6, 0.75, 0.9, 1];
  let cardZoomIdx = 2; // 75% default so full cards (art + title + bullets) fit cleanly

  function syncCardsPreviewSizerHeight(): void {
    const scale = CARD_ZOOM_STEPS[cardZoomIdx] ?? 0.75;
    window.requestAnimationFrame(() => {
      els.cardsLivePreviewSizer.style.height = 'auto';
      const h = els.cardsLivePreview.scrollHeight;
      if (h > 0) {
        els.cardsLivePreviewSizer.style.height = `${Math.ceil(h * scale)}px`;
      }
    });
  }

  function updateCardsModalLivePreview(): void {
    const comp = buildDraftComponent();
    els.cardsLivePreview.replaceChildren(buildPreservedComponentElement(comp, bannerUrls));
    syncCardsPreviewSizerHeight();
  }

  function appendLabeledField(
    parent: HTMLElement,
    labelText: string,
    control: HTMLElement,
    fullWidth = false,
  ): void {
    const wrap = document.createElement('div');
    wrap.className = fullWidth ? 'da-field da-field--full' : 'da-field';
    const label = document.createElement('label');
    label.textContent = labelText;
    wrap.replaceChildren(label, control);
    parent.appendChild(wrap);
  }

  function getLocaleGuideHrefOptions(): Array<{ href: string; label: string }> {
    const map = new Map<string, string>();
    for (const p of allPages) {
      if (!map.has(p.id) || p.locale === activeLang) {
        const href = activeLang === 'en' ? `/${p.id}/` : `/${activeLang}/${p.id}/`;
        map.set(href, `${p.title} (${p.category})`);
      }
    }
    return [...map.entries()].map(([href, label]) => ({ href, label }));
  }

  function renderCardsModalEditor(): void {
    els.cardsKindBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', btn.dataset.daCardKind === draftCardKind ? 'true' : 'false');
    });

    const activeList =
      draftCardKind === 'PillarCards'
        ? draftPillarItems
        : draftCardKind === 'ProfileGrid'
          ? draftProfiles
          : draftCompareItems;

    const cardNodes: HTMLElement[] = [];
    const linkOptions = draftCardKind === 'PillarCards' ? getLocaleGuideHrefOptions() : [];

    activeList.forEach((_entry, idx) => {
      const card = document.createElement('div');
      card.className = 'da-card-editor-item';

      const head = document.createElement('div');
      head.className = 'da-card-editor-head';
      const num = document.createElement('span');
      num.className = 'da-card-editor-num';
      num.textContent = `#${idx + 1}`;

      const act = document.createElement('div');
      act.className = 'da-card-editor-actions';

      const upBtn = document.createElement('button');
      upBtn.type = 'button';
      upBtn.className = 'da-mini-icon-btn';
      upBtn.textContent = '↑';
      upBtn.setAttribute('aria-label', t.cardsDlgMoveUp);
      upBtn.disabled = idx === 0;
      upBtn.addEventListener('click', () => {
        const list = activeList as unknown[];
        [list[idx - 1], list[idx]] = [list[idx], list[idx - 1]];
        renderCardsModalEditor();
      });

      const downBtn = document.createElement('button');
      downBtn.type = 'button';
      downBtn.className = 'da-mini-icon-btn';
      downBtn.textContent = '↓';
      downBtn.setAttribute('aria-label', t.cardsDlgMoveDown);
      downBtn.disabled = idx === activeList.length - 1;
      downBtn.addEventListener('click', () => {
        const list = activeList as unknown[];
        [list[idx], list[idx + 1]] = [list[idx + 1], list[idx]];
        renderCardsModalEditor();
      });

      const delBtn = document.createElement('button');
      delBtn.type = 'button';
      delBtn.className = 'da-mini-icon-btn da-mini-icon-btn--danger';
      delBtn.textContent = '✕';
      delBtn.setAttribute('aria-label', t.cardsDlgDeleteCard);
      delBtn.disabled = activeList.length <= 1;
      delBtn.addEventListener('click', () => {
        if (activeList.length <= 1) return;
        activeList.splice(idx, 1);
        renderCardsModalEditor();
      });

      act.replaceChildren(upBtn, downBtn, delBtn);
      head.replaceChildren(num, act);
      card.appendChild(head);

      const grid = document.createElement('div');
      grid.className = 'da-modal-grid';

      if (draftCardKind === 'PillarCards') {
        const item = draftPillarItems[idx];

        const artField = document.createElement('div');
        artField.className = 'da-field da-field--full';
        const artLabel = document.createElement('label');
        artLabel.textContent = t.bannerDlgArtLabel;
        const artPills = document.createElement('div');
        artPills.className = 'da-card-art-pills';

        const artChoices: Array<{ key: BannerArtKey | ''; label: string }> = [
          { key: '', label: t.cardsDlgArtNone },
          { key: 'realm', label: t.bannerArts.realm },
          { key: 'intrigue', label: t.bannerArts.intrigue },
          { key: 'warfare', label: t.bannerArts.warfare },
          { key: 'trade', label: t.bannerArts.trade },
        ];
        artChoices.forEach((choice) => {
          const pill = document.createElement('button');
          pill.type = 'button';
          pill.className = 'da-art-pill';
          pill.textContent = choice.label;
          pill.setAttribute('aria-pressed', item.art === choice.key ? 'true' : 'false');
          pill.addEventListener('click', () => {
            item.art = choice.key;
            artPills.querySelectorAll('button').forEach((b, bIdx) => {
              b.setAttribute('aria-pressed', artChoices[bIdx].key === choice.key ? 'true' : 'false');
            });
            updateCardsModalLivePreview();
          });
          artPills.appendChild(pill);
        });
        artField.replaceChildren(artLabel, artPills);
        grid.appendChild(artField);

        const titleInput = document.createElement('input');
        titleInput.type = 'text';
        titleInput.className = 'da-control';
        titleInput.maxLength = 90;
        titleInput.value = item.title;
        titleInput.addEventListener('input', () => {
          item.title = titleInput.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgTitleLabel, titleInput);

        const badgeInput = document.createElement('input');
        badgeInput.type = 'text';
        badgeInput.className = 'da-control';
        badgeInput.maxLength = 45;
        badgeInput.value = item.badge;
        badgeInput.addEventListener('input', () => {
          item.badge = badgeInput.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgBadgeLabel, badgeInput);

        const descInput = document.createElement('input');
        descInput.type = 'text';
        descInput.className = 'da-control';
        descInput.maxLength = 220;
        descInput.value = item.description;
        descInput.addEventListener('input', () => {
          item.description = descInput.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgDescLabel, descInput, true);

        const linkSel = document.createElement('select');
        linkSel.className = 'da-control';
        const noneOpt = document.createElement('option');
        noneOpt.value = '';
        noneOpt.textContent = t.cardsDlgLinkNone;
        linkSel.appendChild(noneOpt);
        for (const optData of linkOptions) {
          const opt = document.createElement('option');
          opt.value = optData.href;
          opt.textContent = optData.label;
          linkSel.appendChild(opt);
        }
        if (item.href && !linkOptions.some((o) => o.href === item.href)) {
          const customOpt = document.createElement('option');
          customOpt.value = item.href;
          customOpt.textContent = item.href;
          linkSel.appendChild(customOpt);
        }
        linkSel.value = item.href || '';
        linkSel.addEventListener('change', () => {
          item.href = linkSel.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgLinkLabel, linkSel, true);
      } else if (draftCardKind === 'ProfileGrid') {
        const prof = draftProfiles[idx];

        const nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.className = 'da-control';
        nameInput.maxLength = 80;
        nameInput.value = prof.name;
        nameInput.addEventListener('input', () => {
          prof.name = nameInput.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgTitleLabel, nameInput);

        const badgeInput = document.createElement('input');
        badgeInput.type = 'text';
        badgeInput.className = 'da-control';
        badgeInput.maxLength = 45;
        badgeInput.value = prof.badge;
        badgeInput.addEventListener('input', () => {
          prof.badge = badgeInput.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgBadgeLabel, badgeInput);

        const toneSel = document.createElement('select');
        toneSel.className = 'da-control';
        (
          [
            ['safe', t.cardsDlgToneSafe],
            ['gold', t.cardsDlgToneGold],
            ['danger', t.cardsDlgToneDanger],
          ] as const
        ).forEach(([val, lbl]) => {
          const opt = document.createElement('option');
          opt.value = val;
          opt.textContent = lbl;
          toneSel.appendChild(opt);
        });
        toneSel.value = prof.tone;
        toneSel.addEventListener('change', () => {
          prof.tone = (toneSel.value as ProfileCardData['tone']) || 'gold';
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgToneLabel, toneSel);

        const sumInput = document.createElement('input');
        sumInput.type = 'text';
        sumInput.className = 'da-control';
        sumInput.maxLength = 200;
        sumInput.value = prof.summary;
        sumInput.addEventListener('input', () => {
          prof.summary = sumInput.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgDescLabel, sumInput);

        const bulletsArea = document.createElement('textarea');
        bulletsArea.className = 'da-control da-textarea-sm';
        bulletsArea.placeholder = t.cardsDlgBulletsHint;
        bulletsArea.value = prof.bullets.join('\n');
        bulletsArea.addEventListener('input', () => {
          prof.bullets = bulletsArea.value
            .split('\n')
            .map((line) => line.trim())
            .filter(Boolean);
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgBulletsLabel, bulletsArea, true);
      } else {
        const cmp = draftCompareItems[idx];

        const topicInput = document.createElement('input');
        topicInput.type = 'text';
        topicInput.className = 'da-control';
        topicInput.maxLength = 80;
        topicInput.value = cmp.topic;
        topicInput.addEventListener('input', () => {
          cmp.topic = topicInput.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgTopicLabel, topicInput, true);

        const lLabel = document.createElement('input');
        lLabel.type = 'text';
        lLabel.className = 'da-control';
        lLabel.maxLength = 40;
        lLabel.value = cmp.vanillaLabel;
        lLabel.addEventListener('input', () => {
          cmp.vanillaLabel = lLabel.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgLeftLabel, lLabel);

        const rLabel = document.createElement('input');
        rLabel.type = 'text';
        rLabel.className = 'da-control';
        rLabel.maxLength = 40;
        rLabel.value = cmp.daLabel;
        rLabel.addEventListener('input', () => {
          cmp.daLabel = rLabel.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgRightLabel, rLabel);

        const lText = document.createElement('input');
        lText.type = 'text';
        lText.className = 'da-control';
        lText.maxLength = 220;
        lText.value = cmp.vanilla;
        lText.addEventListener('input', () => {
          cmp.vanilla = lText.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgLeftText, lText);

        const rText = document.createElement('input');
        rText.type = 'text';
        rText.className = 'da-control';
        rText.maxLength = 220;
        rText.value = cmp.darkAges;
        rText.addEventListener('input', () => {
          cmp.darkAges = rText.value;
          updateCardsModalLivePreview();
        });
        appendLabeledField(grid, t.cardsDlgRightText, rText);
      }

      card.appendChild(grid);
      cardNodes.push(card);
    });

    els.cardsItemsList.replaceChildren(...cardNodes);
    els.cardsError.hidden = true;
    updateCardsModalLivePreview();
  }

  function openCardsModal(compIdx: number | null): void {
    const defaults = buildDefaultCardsForKind('PillarCards');
    editingCardBlockIndex = compIdx;

    if (compIdx !== null && activePreserved[compIdx]) {
      const existing = activePreserved[compIdx];
      draftCardKind = existing.name;
      draftPillarItems = existing.pillarItems?.length
        ? existing.pillarItems.map((x) => ({ ...x }))
        : defaults.pillar;
      draftProfiles = existing.profiles?.length
        ? existing.profiles.map((x) => ({ ...x, bullets: [...x.bullets] }))
        : defaults.profile;
      draftCompareItems = existing.compareItems?.length
        ? existing.compareItems.map((x) => ({ ...x }))
        : defaults.compare;
      els.cardsRemoveBlockBtn.hidden = false;
      els.cardsSubmitBtn.textContent = t.cardsDlgSaveApply;
    } else {
      draftCardKind = 'PillarCards';
      draftPillarItems = defaults.pillar;
      draftProfiles = defaults.profile;
      draftCompareItems = defaults.compare;
      els.cardsRemoveBlockBtn.hidden = true;
      els.cardsSubmitBtn.textContent = t.cardsDlgSaveInsert;
    }

    renderCardsModalEditor();
    els.cardsDialog.showModal();
  }

  function wireDialogBackdropClose(dialog: HTMLDialogElement): void {
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) {
        dialog.close();
      }
    });
  }

  async function tryCopyText(text: string): Promise<boolean> {
    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        return true;
      } catch {
        return false;
      }
    }
    return false;
  }

  /* =======================================================================
     DA_wiki_batch: local basket of staged pages -> one issue -> one PR
     ======================================================================= */
  interface StagedPage {
    filePath: string;
    title: string;
    mdx: string;
    bytes: number;
    meta: {
      mode: string;
      filePath: string;
      locale: WikiLocale;
      isNewTopic: boolean;
      topicSlug: string;
      topicLabel: string;
    };
  }

  const BASKET_KEY = 'da-wiki-basket-v1';

  function loadBasket(): StagedPage[] {
    try {
      const raw: unknown = JSON.parse(localStorage.getItem(BASKET_KEY) || '[]');
      if (!Array.isArray(raw)) return [];
      return raw
        .filter(
          (x): x is StagedPage =>
            Boolean(x) && typeof x.filePath === 'string' && typeof x.mdx === 'string' && typeof x.title === 'string' && Boolean(x.meta),
        )
        .slice(0, config.maxBatchFiles + 1);
    } catch {
      return [];
    }
  }

  let basket: StagedPage[] = loadBasket();

  function saveBasket(): void {
    try {
      localStorage.setItem(BASKET_KEY, JSON.stringify(basket));
    } catch {
      /* storage unavailable (private mode): the basket just lives for this tab */
    }
  }

  function updateBasketChip(): void {
    els.basketBtn.hidden = basket.length === 0;
    els.basketBtn.textContent = t.basketChip(basket.length);
  }

  function stageCurrentPage(fullMdx: string): boolean {
    const filePath = getTargetFilePath();
    const bytes = new TextEncoder().encode(fullMdx).length;
    const otherStaged = basket.filter((b) => b.filePath !== filePath);
    const totalBytes = otherStaged.reduce((sum, b) => sum + b.bytes, 0) + bytes;
    if (otherStaged.length + 1 > config.maxBatchFiles || totalBytes > config.maxBatchBytes) {
      return false;
    }

    const item: StagedPage = {
      filePath,
      title: els.docTitle.value.trim(),
      mdx: fullMdx,
      bytes,
      meta: {
        mode: mode === 'edit' ? 'edit' : activeIsNewTopic ? 'new-topic' : 'new-page',
        filePath,
        locale: activeLang,
        isNewTopic: activeIsNewTopic,
        topicSlug: activeTopicSlug,
        topicLabel: activeTopicLabel,
      },
    };
    const idx = basket.findIndex((b) => b.filePath === filePath);
    if (idx >= 0) basket[idx] = item;
    else basket.push(item);
    saveBasket();
    updateBasketChip();
    refreshStudioOutputs();
    return true;
  }

  const PAYLOAD_KEY = 'DA-WIKI-CK3-121-V1';

  function xorMaskBytes(input: Uint8Array): Uint8Array {
    const keyBytes = new TextEncoder().encode(PAYLOAD_KEY);
    const out = new Uint8Array(input.length);
    for (let i = 0; i < input.length; i += 1) {
      out[i] = input[i] ^ keyBytes[i % keyBytes.length] ^ ((i * 31) & 0xff);
    }
    return out;
  }

  async function computeIntegrityHash(encoded: string): Promise<string> {
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(`${PAYLOAD_KEY}:${encoded}`));
    return [...new Uint8Array(digest)]
      .slice(0, 8)
      .map((b) => b.toString(16).padStart(2, '0'))
      .join('');
  }

  async function compressToBase64Url(text: string): Promise<string | null> {
    if (typeof CompressionStream === 'undefined' || !crypto?.subtle) return null;
    try {
      const cs = new CompressionStream('deflate-raw');
      const writer = cs.writable.getWriter();
      void writer.write(new TextEncoder().encode(text));
      void writer.close();
      const buf = await new Response(cs.readable).arrayBuffer();
      const masked = xorMaskBytes(new Uint8Array(buf));
      let binary = '';
      for (let i = 0; i < masked.length; i += 0x8000) {
        binary += String.fromCharCode(...masked.subarray(i, i + 0x8000));
      }
      const encoded = btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
      const hash = await computeIntegrityHash(encoded);
      return `${encoded}.${hash}`;
    } catch {
      return null;
    }
  }

  async function buildCompactBatchIssueBody(items: StagedPage[]): Promise<string> {
    const payload = JSON.stringify({
      v: 1,
      pages: items.map((it) => ({
        meta: it.meta,
        mdx: it.mdx.replace(/<!--\s*DA_WIKI_(?:MDX_(?:START|END)|GZ)\s*-->/gi, '').trimEnd(),
      })),
    });
    const compressed = await compressToBase64Url(payload);
    if (!compressed) return buildBatchIssueBody(items);

    const lines = ['### Dark Ages Community Wiki Submission', '', `- **Pages:** ${items.length}`];
    for (const it of items) lines.push(`- \`${it.meta.mode}\` — \`${it.filePath}\``);
    lines.push('', `<!-- DA_WIKI_GZ ${compressed} -->`, '');
    return lines.join('\n');
  }

  function buildBatchIssueBody(items: StagedPage[]): string {
    const lines = ['### Dark Ages Community Wiki Submission', '', `- **Pages:** ${items.length}`];
    for (const it of items) lines.push(`- \`${it.meta.mode}\` — \`${it.filePath}\``);
    lines.push('');
    for (const it of items) {
      const cleanMdx = it.mdx.replace(/<!--\s*DA_WIKI_MDX_(?:START|END)\s*-->/gi, '');
      // Escape < and > so user-typed text can never close the HTML comment holding the metadata.
      const metaJson = JSON.stringify(it.meta).replace(/</g, '\\u003c').replace(/>/g, '\\u003e');
      lines.push(
        `<!-- DA_WIKI_META ${metaJson} -->`,
        '<!-- DA_WIKI_MDX_START -->',
        '````mdx',
        cleanMdx.trimEnd(),
        '````',
        '<!-- DA_WIKI_MDX_END -->',
        '',
      );
    }
    return lines.join('\n');
  }

  function buildBatchIssueTitle(items: StagedPage[]): string {
    if (items.length === 1) return `[Wiki Submission] ${items[0].title} (${items[0].filePath})`;
    return `[Wiki Submission] ${items.length} pages: ${items.map((i) => i.title).join(', ')}`.slice(0, 200);
  }

  async function renderBatchModal(copyToClipboard: boolean): Promise<void> {
    const totalBytes = basket.reduce((sum, b) => sum + b.bytes, 0);
    const overLimit = basket.length > config.maxBatchFiles || totalBytes > config.maxBatchBytes;

    els.prBadge.textContent = t.prBatchHeading(basket.length);
    els.batchList.replaceChildren(
      ...basket.map((item) => {
        const li = document.createElement('li');
        li.className = 'da-batch-item';

        const info = document.createElement('div');
        info.className = 'da-batch-info';
        const name = document.createElement('strong');
        name.textContent = item.title;
        const path = document.createElement('span');
        path.className = 'da-mono';
        path.textContent = `${item.filePath} · ${(item.bytes / 1024).toFixed(1)} KB`;
        const kind = document.createElement('span');
        kind.className = 'da-pill-badge';
        kind.textContent =
          item.meta.mode === 'edit'
            ? t.prModalBadgeEdit
            : item.meta.mode === 'new-topic'
              ? t.prModalBadgeNewTopic
              : t.prModalBadgeNew;
        info.replaceChildren(name, path, kind);

        const remove = document.createElement('button');
        remove.type = 'button';
        remove.className = 'da-btn-chrome';
        remove.textContent = t.prBatchRemove;
        remove.addEventListener('click', () => {
          basket = basket.filter((b) => b.filePath !== item.filePath);
          saveBasket();
          updateBasketChip();
          refreshStudioOutputs();
          if (!basket.length) els.prModal.close();
          else void renderBatchModal(false);
        });

        li.replaceChildren(info, remove);
        return li;
      }),
    );
    const atCapacity = basket.length >= config.maxBatchFiles || totalBytes >= config.maxBatchBytes;
    els.prAddMoreBtn.disabled = atCapacity;
    els.batchTotal.textContent = t.prBatchTotal((totalBytes / 1024).toFixed(1));
    els.batchLimit.hidden = !overLimit;
    els.batchLimit.textContent = overLimit
      ? t.prBatchLimit(config.maxBatchFiles, Math.round(config.maxBatchBytes / 1024))
      : '';

    const issueBody = await buildCompactBatchIssueBody(basket);
    prCopyPayload = issueBody;
    const issueTypeParam = config.issueType ? `&type=${encodeURIComponent(config.issueType)}` : '';
    const baseIssueUrl = `https://github.com/${config.repoOwner}/${config.repoName}/issues/new?labels=${encodeURIComponent('wiki-submission')}${issueTypeParam}&title=${encodeURIComponent(buildBatchIssueTitle(basket))}`;
    const candidateEncodedBody = `&body=${encodeURIComponent(issueBody)}`;
    // Prefill directly in URL up to 20 KB total (and under 7,400 encoded chars); above that, require Base64 Ctrl+V.
    const fitsInUrl =
      totalBytes <= config.urlWarningBytes &&
      baseIssueUrl.length + candidateEncodedBody.length <= config.urlPrefillSoftLimit;
    els.prGithubLink.href = overLimit ? '#' : fitsInUrl ? `${baseIssueUrl}${candidateEncodedBody}` : baseIssueUrl;
    els.prGithubLink.textContent = fitsInUrl ? t.prModalOpenGithubBtn : t.prModalOpenGithubPasteBtn;
    els.prGithubLink.toggleAttribute('aria-disabled', overLimit);
    els.prCopyBtn.disabled = overLimit;
    els.prClipboardNote.hidden = fitsInUrl || overLimit;

    els.prCopyStatus.hidden = true;
    if ((copyToClipboard || !fitsInUrl) && !overLimit) {
      const copied = await tryCopyText(issueBody);
      els.prCopyStatus.hidden = !copied;
      els.prCopyStatus.textContent = t.prModalCopied;
    }
  }

  /* =======================================================================
     Wire UI Events
     ======================================================================= */
  wireValidation(els.docForm);
  wireValidation(els.newForm);
  wireValidation(els.bannerForm);
  wireDialogBackdropClose(els.newDialog);
  wireDialogBackdropClose(els.bannerDialog);
  wireDialogBackdropClose(els.cardsDialog);
  wireDialogBackdropClose(els.prModal);

  els.docTitle.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      els.docDesc.focus();
    }
  });
  els.docDesc.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      crepeInstance?.editor.action((ctx) => ctx.get(editorViewCtx).focus());
    }
  });

  els.docTitle.addEventListener('input', () => {
    if (/[\r\n]/.test(els.docTitle.value)) {
      els.docTitle.value = els.docTitle.value.replace(/[\r\n]+/g, ' ');
    }
    autoSizeTextarea(els.docTitle);
    syncTopBarUi();
    refreshStudioOutputs();
  });
  els.docDesc.addEventListener('input', () => {
    if (/[\r\n]/.test(els.docDesc.value)) {
      els.docDesc.value = els.docDesc.value.replace(/[\r\n]+/g, ' ');
    }
    autoSizeTextarea(els.docDesc);
    refreshStudioOutputs();
  });

  els.editorHost.addEventListener('pointerdown', () => {
    hasUserPlacedCaret = true;
  });
  els.editorHost.addEventListener('keydown', () => {
    hasUserPlacedCaret = true;
  });

  // Live guardrail & counter sync while editing raw MDX in Source view.
  els.mdxCode.addEventListener('input', () => {
    sourceDirty = true;
    refreshStudioOutputs();
  });

  // Keep fixed-portaled Crepe slash menu synced or dismissed when scrolling the editor.
  let lastEditorScrollTop = els.editorScroll.scrollTop;
  els.editorScroll.addEventListener(
    'scroll',
    () => {
      const currentTop = els.editorScroll.scrollTop;
      const delta = currentTop - lastEditorScrollTop;
      lastEditorScrollTop = currentTop;
      if (delta === 0) return;

      const openMenu = crepePortal.querySelector<HTMLElement>('.milkdown-slash-menu[data-show="true"]');
      if (!openMenu) return;

      const menuRect = openMenu.getBoundingClientRect();
      const paneRect = els.editorScroll.getBoundingClientRect();
      const nextTop = menuRect.top - delta;
      if (nextTop < paneRect.top - menuRect.height || nextTop > paneRect.bottom) {
        window.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        return;
      }

      const pad = 12;
      const maxTop = Math.max(pad, window.innerHeight - menuRect.height - pad);
      openMenu.style.top = `${Math.max(pad, Math.min(nextTop, maxTop))}px`;
    },
    { passive: true },
  );

  els.breadcrumbBtn.addEventListener('click', () => {
    const opening = els.navPopover.hidden;
    els.navPopover.hidden = !opening;
    els.breadcrumbBtn.setAttribute('aria-expanded', opening ? 'true' : 'false');
    if (opening) {
      els.navSearch.value = '';
      renderPageNavigator('');
      els.navSearch.focus();
    }
  });

  els.navSearch.addEventListener('input', () => renderPageNavigator(els.navSearch.value));
  els.navNewBtn.addEventListener('click', openNewPageModal);
  els.openNewBtn.addEventListener('click', openNewPageModal);

  document.addEventListener('click', (e) => {
    if (!els.navPopover.hidden && e.target instanceof Node) {
      if (!els.navPopover.contains(e.target) && !els.breadcrumbBtn.contains(e.target)) {
        closeNavPopover();
      }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !els.navPopover.hidden) {
      closeNavPopover();
      els.breadcrumbBtn.focus();
    }
  });

  els.langBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const nextLang = (btn.dataset.daLang as WikiLocale) || 'en';
      if (mode === 'edit') {
        void loadExistingPage(activePageId, nextLang);
      } else {
        activeLang = nextLang;
        syncTopBarUi();
        refreshStudioOutputs();
      }
    });
  });

  els.viewBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      setViewMode((btn.dataset.daView as 'edit' | 'split' | 'preview' | 'mdx') || 'split');
    });
  });

  els.btnConfigBanner.addEventListener('click', openBannerModal);
  els.btnInsertCards.addEventListener('click', () => openCardsModal(null));
  els.insertBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.daInsert;
      const map: Record<string, { md: string; label: string }> = {
        veteran: { md: t.insertVeteranMd, label: t.insertVeteranBtn },
        trap: { md: t.insertTrapMd, label: t.insertTrapBtn },
        survival: { md: t.insertSurvivalMd, label: t.insertSurvivalBtn },
        campaign: { md: t.insertCampaignMd, label: t.insertCampaignBtn },
        table: { md: t.insertTableMd, label: t.insertTableBtn },
        checklist: { md: t.insertChecklistMd, label: t.insertChecklistBtn },
        divider: { md: t.insertDividerMd, label: t.insertDividerBtn },
      };
      const entry = kind ? map[kind] : undefined;
      if (entry) insertMarkdownBlock(entry.md, entry.label);
    });
  });

  // New Page / Topic dialog events
  els.topicModeExistingBtn.addEventListener('click', () => setNewModalTopicMode(false));
  els.topicModeNewBtn.addEventListener('click', () => setNewModalTopicMode(true));
  els.newTopicSelect.addEventListener('change', updateNewDialogPreviewPath);
  els.newLangSelect.addEventListener('change', updateNewDialogPreviewPath);
  els.newTopicName.addEventListener('input', updateNewDialogPreviewPath);
  els.newTitle.addEventListener('input', updateNewDialogPreviewPath);

  const closeNewDlg = () => els.newDialog.close();
  els.newCancelBtn.addEventListener('click', closeNewDlg);
  els.newCancelTopBtn.addEventListener('click', closeNewDlg);

  els.newForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const controls = [...els.newForm.querySelectorAll<ValidatedControl>('input, select')];
    const firstInvalid = controls.find((el) => !el.disabled && el.willValidate && !el.validity.valid);
    if (firstInvalid) {
      controls.forEach((el) => {
        if (!el.disabled && el.willValidate && !el.validity.valid) {
          forceShowInvalid(el);
          syncAria(el);
        }
      });
      firstInvalid.focus();
      return;
    }

    const chosenLang = (els.newLangSelect.value as WikiLocale) || uiLocale;
    const isNewTopic = newModalUsesCustomTopic;
    const topicLabel = isNewTopic
      ? els.newTopicName.value.trim()
      : config.categories.find((c) => c.slug === els.newTopicSelect.value)?.labels[uiLocale] ||
      els.newTopicSelect.value;
    const topicSlug = isNewTopic ? slugify(topicLabel) || 'new-topic' : els.newTopicSelect.value;

    // DA_wiki_templates: optionally start from an existing page (full layout copy).
    const template = els.newTemplate.value ? findPage(els.newTemplate.value, chosenLang) : null;

    mode = 'new';
    activeLang = chosenLang;
    activeTopicSlug = topicSlug;
    activeTopicLabel = topicLabel;
    activeIsNewTopic = isNewTopic;
    activeBanner = template?.page.banner ? { ...template.page.banner } : null;
    activePreserved = template ? template.page.preservedComponents.map((c) => ({ ...c })) : [];
    els.fallbackNotice.hidden = true;
    hideTranslationReference();

    els.docTitle.value = els.newTitle.value.trim();
    els.docDesc.value = els.newDesc.value.trim();
    autoSizeTextarea(els.docTitle);
    autoSizeTextarea(els.docDesc);
    resetContainerValidation(els.docForm);
    syncTopBarUi();
    renderEditorBannerStrip();
    els.editorScroll.scrollTop = 0;
    els.previewScroll.scrollTop = 0;
    els.newDialog.close();

    const starter = NEW_PAGE_STARTERS[chosenLang] || NEW_PAGE_STARTERS.en;
    void mountCrepe(template ? template.page.markdown : starter.markdown);
    if (template) showToast(t.toastTemplateCopied(template.page.title));
  });

  // Banner dialog events
  els.bannerArtBtns.forEach((btn) => {
    btn.addEventListener('click', () => selectBannerArt((btn.dataset.daBannerArt as BannerArtKey) || 'realm'));
  });
  els.bannerEyebrow.addEventListener('input', updateBannerModalLivePreview);
  els.bannerTitle.addEventListener('input', updateBannerModalLivePreview);
  els.bannerLead.addEventListener('input', updateBannerModalLivePreview);

  const closeBannerDlg = () => els.bannerDialog.close();
  els.bannerCancelBtn.addEventListener('click', closeBannerDlg);
  els.bannerCancelTopBtn.addEventListener('click', closeBannerDlg);
  els.bannerRemoveBtn.addEventListener('click', () => {
    activeBanner = null;
    els.bannerDialog.close();
    renderEditorBannerStrip();
    refreshStudioOutputs();
    showToast(t.toastBannerRemoved);
  });
  els.bannerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!els.bannerTitle.validity.valid) {
      forceShowInvalid(els.bannerTitle);
      syncAria(els.bannerTitle);
      els.bannerTitle.focus();
      return;
    }

    activeBanner = {
      art: editingBannerArt,
      eyebrow: els.bannerEyebrow.value.trim(),
      title: els.bannerTitle.value.trim(),
      lead: els.bannerLead.value.trim(),
    };
    els.bannerDialog.close();
    renderEditorBannerStrip();
    refreshStudioOutputs();
    els.editorScroll.scrollTo({ top: 0, behavior: 'smooth' });
    els.previewScroll.scrollTo({ top: 0, behavior: 'smooth' });
    showToast(t.toastBannerSaved);
  });

  // Visual Card Grid Studio dialog events
  function applyCardsPreviewZoom(): void {
    const scale = CARD_ZOOM_STEPS[cardZoomIdx] ?? 0.75;
    els.cardsLivePreview.style.setProperty('--da-cards-zoom', String(scale));
    els.cardsZoomResetBtn.textContent = `${Math.round(scale * 100)}%`;
    els.cardsZoomOutBtn.disabled = cardZoomIdx <= 0;
    els.cardsZoomInBtn.disabled = cardZoomIdx >= CARD_ZOOM_STEPS.length - 1;
    syncCardsPreviewSizerHeight();
  }
  applyCardsPreviewZoom();

  els.cardsZoomOutBtn.addEventListener('click', () => {
    if (cardZoomIdx > 0) {
      cardZoomIdx -= 1;
      applyCardsPreviewZoom();
    }
  });
  els.cardsZoomInBtn.addEventListener('click', () => {
    if (cardZoomIdx < CARD_ZOOM_STEPS.length - 1) {
      cardZoomIdx += 1;
      applyCardsPreviewZoom();
    }
  });
  els.cardsZoomResetBtn.addEventListener('click', () => {
    cardZoomIdx = 2;
    applyCardsPreviewZoom();
  });
  els.cardsPreviewExpandBtn.addEventListener('click', () => {
    const next = els.cardsLivePreviewWrap.dataset.expanded !== 'true';
    els.cardsLivePreviewWrap.dataset.expanded = next ? 'true' : 'false';
    els.cardsPreviewExpandBtn.setAttribute('aria-pressed', next ? 'true' : 'false');
    els.cardsPreviewExpandBtn.textContent = next ? t.cardsDlgCollapsePreview : t.cardsDlgExpandPreview;
  });

  els.cardsKindBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      draftCardKind = (btn.dataset.daCardKind as CardBlockKind) || 'PillarCards';
      renderCardsModalEditor();
    });
  });

  els.cardsAddItemBtn.addEventListener('click', () => {
    const defaults = buildDefaultCardsForKind(draftCardKind);
    if (draftCardKind === 'PillarCards') {
      draftPillarItems.push({ ...defaults.pillar[0], art: 'warfare', title: `${t.cardsDlgDefaultTitle} #${draftPillarItems.length + 1}` });
    } else if (draftCardKind === 'ProfileGrid') {
      draftProfiles.push({ ...defaults.profile[0], name: `${t.cardsDlgDefaultTitle} #${draftProfiles.length + 1}`, bullets: [...defaults.profile[0].bullets] });
    } else {
      draftCompareItems.push({ ...defaults.compare[0], topic: `${t.cardsDlgDefaultTitle} #${draftCompareItems.length + 1}` });
    }
    renderCardsModalEditor();
  });

  const closeCardsDlg = () => els.cardsDialog.close();
  els.cardsCancelBtn.addEventListener('click', closeCardsDlg);
  els.cardsCancelTopBtn.addEventListener('click', closeCardsDlg);
  els.cardsRemoveBlockBtn.addEventListener('click', () => {
    if (editingCardBlockIndex !== null) {
      deleteCardBlockFromDoc(editingCardBlockIndex);
      showToast(t.toastCardsRemoved);
    }
    els.cardsDialog.close();
  });

  els.cardsForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const hasValidItem =
      draftCardKind === 'PillarCards'
        ? draftPillarItems.some((item) => item.title.trim().length > 0)
        : draftCardKind === 'ProfileGrid'
          ? draftProfiles.some((prof) => prof.name.trim().length > 0)
          : draftCompareItems.some((cmp) => cmp.topic.trim().length > 0);

    if (!hasValidItem) {
      els.cardsError.hidden = false;
      return;
    }

    if (draftCardKind === 'PillarCards') {
      draftPillarItems = draftPillarItems.filter((item) => item.title.trim().length > 0);
    } else if (draftCardKind === 'ProfileGrid') {
      draftProfiles = draftProfiles.filter((prof) => prof.name.trim().length > 0);
    } else {
      draftCompareItems = draftCompareItems.filter((cmp) => cmp.topic.trim().length > 0);
    }

    const updated = buildDraftComponent();
    if (editingCardBlockIndex !== null) {
      activePreserved[editingCardBlockIndex] = updated;
      els.cardsDialog.close();
      refreshProseMirrorWidgets();
      refreshStudioOutputs();
      showToast(t.toastCardsSaved);
      return;
    }

    const newIdx = activePreserved.length;
    updated.token = `[[DARKAGES_COMPONENT:${newIdx}]]`;
    activePreserved.push(updated);
    els.cardsDialog.close();
    insertMarkdownBlock(updated.token);
    refreshProseMirrorWidgets();
    showToast(t.toastCardsSaved);
  });

  // Submit flow
  els.submitBtn.addEventListener('click', async () => {
    if (activeView === 'mdx' && sourceDirty) {
      const parsed = parseRawMdxDocument(els.mdxCode.value);
      if (parsed.title) els.docTitle.value = parsed.title;
      els.docDesc.value = parsed.description;
    }

    if (!els.docTitle.validity.valid) {
      forceShowInvalid(els.docTitle);
      syncAria(els.docTitle);
      els.docTitle.focus();
      return;
    }

    const guard = evaluateGuardrails();
    if (!guard.ok) return;

    if (!stageCurrentPage(guard.fullMdx)) return;
    if (activeView === 'mdx' && sourceDirty) {
      void applySourceEditsToEditor();
    }
    await renderBatchModal(true);
    els.prModal.showModal();
  });

  els.basketBtn.addEventListener('click', () => {
    if (!basket.length) return;
    void renderBatchModal(false);
    els.prModal.showModal();
  });
  els.prAddMoreBtn.addEventListener('click', () => els.prModal.close());
  els.prGithubLink.addEventListener('click', (e) => {
    if (els.prGithubLink.hasAttribute('aria-disabled')) {
      e.preventDefault();
      return;
    }
    void tryCopyText(prCopyPayload);
    // The pre-filled issue is opening: the staged pages now live in it, so start a fresh basket.
    window.setTimeout(() => {
      basket = [];
      saveBasket();
      updateBasketChip();
      refreshStudioOutputs();
      els.prModal.close();
    }, 400);
  });

  els.prCloseX.addEventListener('click', () => els.prModal.close());
  els.prCopyBtn.addEventListener('click', async () => {
    const ok = await tryCopyText(prCopyPayload);
    els.prCopyStatus.hidden = false;
    els.prCopyStatus.textContent = ok ? t.prModalCopied : t.prModalCopyFallback;
  });

  window.addEventListener('resize', () => {
    autoSizeTextarea(els.docTitle);
    autoSizeTextarea(els.docDesc);
  });
  void document.fonts?.ready.then(() => {
    autoSizeTextarea(els.docTitle);
    autoSizeTextarea(els.docDesc);
  });

  // Bootstrap initial page and layout mode.
  setViewMode(activeView);
  updateBasketChip();
  const queryEdit = new URLSearchParams(window.location.search).get('edit');
  if (queryEdit && allPages.some((p) => p.id === queryEdit)) {
    await loadExistingPage(queryEdit, uiLocale);
  } else {
    await loadExistingPage('realm/vassals-and-bureaucracy', uiLocale);
  }
}

void initWikiContributeStudio();
