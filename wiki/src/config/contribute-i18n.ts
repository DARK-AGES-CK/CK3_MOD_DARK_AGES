import type { BannerArtKey, WikiLocale } from './contribute';

export interface ContributeStrings {
  backToWiki: string;
  navAria: string;
  selectGuideTooltip: string;
  newPageBtn: string;
  viewModeAria: string;
  viewEdit: string;
  viewSplit: string;
  viewPreview: string;
  viewSource: string;
  submitBtn: string;
  closeAria: string;
  optionalBadge: string;
  editorPaneLabel: string;
  previewPaneLabel: string;
  sourcePaneLabel: string;
  docTitlePlaceholder: string;
  docDescPlaceholder: string;
  docTitleError: string;
  errorIconAria: string;
  addBannerBtn: string;
  editBannerBtn: string;
  removeBannerBtn: string;
  editorPlaceholder: string;

  // One-line component and block toolbar
  insertStripAria: string;
  insertBannerAdd: string;
  insertBannerEdit: string;
  insertVeteranBtn: string;
  insertTrapBtn: string;
  insertSurvivalBtn: string;
  insertCampaignBtn: string;
  insertTableBtn: string;
  insertChecklistBtn: string;
  insertDividerBtn: string;
  slashHint: string;
  slashGroupLabel: string;
  slashBannerLabel: string;
  insertVeteranMd: string;
  insertTrapMd: string;
  insertSurvivalMd: string;
  insertCampaignMd: string;
  insertTableMd: string;
  insertChecklistMd: string;
  insertDividerMd: string;

  // Toast feedback
  toastBannerSaved: string;
  toastBannerRemoved: string;
  toastCardsSaved: string;
  toastCardsRemoved: string;
  toastInserted: (item: string) => string;

  // Visual card grid studio & inline editor widgets
  insertCardsBtn: string;
  slashCardsLabel: string;
  cardKindPillar: string;
  cardKindProfile: string;
  cardKindCompare: string;
  cardWidgetEditBtn: string;
  cardWidgetRemoveBtn: string;
  cardCountLabel: (n: number) => string;
  cardsDlgTitle: string;
  cardsDlgStyleLabel: string;
  cardsDlgAddCardBtn: string;
  cardsDlgPreviewZoom: string;
  cardsDlgZoomOut: string;
  cardsDlgResetZoom: string;
  cardsDlgZoomIn: string;
  cardsDlgExpandPreview: string;
  cardsDlgCollapsePreview: string;
  cardsDlgSaveInsert: string;
  cardsDlgSaveApply: string;
  cardsDlgRemoveBlock: string;
  cardsDlgMoveUp: string;
  cardsDlgMoveDown: string;
  cardsDlgDeleteCard: string;
  cardsDlgArtNone: string;
  cardsDlgTitleLabel: string;
  cardsDlgBadgeLabel: string;
  cardsDlgDescLabel: string;
  cardsDlgLinkLabel: string;
  cardsDlgLinkNone: string;
  cardsDlgToneLabel: string;
  cardsDlgToneSafe: string;
  cardsDlgToneGold: string;
  cardsDlgToneDanger: string;
  cardsDlgBulletsLabel: string;
  cardsDlgBulletsHint: string;
  cardsDlgTopicLabel: string;
  cardsDlgLeftLabel: string;
  cardsDlgLeftText: string;
  cardsDlgRightLabel: string;
  cardsDlgRightText: string;
  cardsDlgErrorEmpty: string;
  cardsDlgDefaultTitle: string;
  cardsDlgDefaultBadge: string;
  cardsDlgDefaultDesc: string;
  cardsDlgDefaultBullet: string;
  cardsDlgDefaultLeftLabel: string;
  cardsDlgDefaultRightLabel: string;

  // Page navigator popover
  navSearchPlaceholder: string;
  navCreateAction: string;
  navEmptyResults: string;
  // DA_wiki_templates: translation draft + start-from-template strings
  transDraftNotice: (lang: string, src: string) => string;
  transRefSummary: (src: string) => string;
  transRefCardsBlock: string;
  transLangMissingTip: (lang: string) => string;
  newDlgTemplateLabel: string;
  newDlgTemplateBlank: string;
  newDlgTemplateHint: string;
  toastTemplateCopied: (title: string) => string;
  navMissingTranslation: string;

  // New Page / Topic modal
  newDlgTitle: string;
  newDlgTopicLabel: string;
  newDlgTopicModeExisting: string;
  newDlgTopicModeNew: string;
  newDlgNewTopicLabel: string;
  newDlgNewTopicPlaceholder: string;
  newDlgNewTopicError: string;
  newDlgLangLabel: string;
  newDlgTitleLabel: string;
  newDlgTitlePlaceholder: string;
  newDlgDescLabel: string;
  newDlgDescPlaceholder: string;
  newDlgTargetPath: string;
  newDlgCancel: string;
  newDlgStartBtn: string;

  // Banner editor modal
  bannerDlgTitle: string;
  bannerDlgArtLabel: string;
  bannerArts: Record<BannerArtKey, string>;
  bannerDlgEyebrowLabel: string;
  bannerDlgEyebrowPlaceholder: string;
  bannerDlgTitleLabel: string;
  bannerDlgTitlePlaceholder: string;
  bannerDlgTitleError: string;
  bannerDlgLeadLabel: string;
  bannerDlgLeadPlaceholder: string;
  bannerDlgSave: string;
  bannerDlgRemove: string;
  bannerDlgCancel: string;

  // Preview, metrics & guardrails
  metricsCompact: (kb: string) => string;
  metricsTooltip: (ext: number, maxExt: number, kb: string) => string;
  filePathLabel: string;
  guardErrEmptyMd: string;
  guardErrExtCount: (count: number, max: number) => string;
  guardErrShortener: (hosts: string) => string;
  guardErrDomain: (hosts: string) => string;
  guardErrExtImg: string;
  guardErrUnsafeCode: (token: string) => string;
  guardErrNsfw: (term: string) => string;
  guardErrSize: (kb: string) => string;

  // Submission dialog
  // DA_wiki_batch: staged pages (one submission, one Pull Request)
  prBatchHeading: (n: number) => string;
  prBatchHint: string;
  prBatchAddMore: string;
  prBatchRemove: string;
  prBatchTotal: (kb: string) => string;
  prBatchLimit: (maxFiles: number, maxKb: number) => string;
  basketChip: (n: number) => string;
  basketChipTip: string;
  prModalTitle: string;
  prModalDesc: string;
  prModalFileLabel: string;
  prModalBadgeEdit: string;
  prModalBadgeNew: string;
  prModalBadgeNewTopic: string;
  prModalClipboardNote: string;
  prModalCopyBtn: string;
  prModalCopied: string;
  prModalCopyFallback: string;
  prModalOpenGithubBtn: string;
  prModalOpenGithubPasteBtn: string;
  prModalCloseBtn: string;
}

export const CONTRIBUTE_I18N: Record<WikiLocale, ContributeStrings> = {
  en: {
    backToWiki: '← Wiki',
    navAria: 'Wiki Editor Toolbar',
    selectGuideTooltip: 'Switch guide or create new page',
    newPageBtn: '+ New',
    viewModeAria: 'Editor view layout',
    viewEdit: 'Edit',
    viewSplit: 'Split',
    viewPreview: 'Preview',
    viewSource: 'Source',
    submitBtn: 'Submit',
    closeAria: 'Close window',
    optionalBadge: 'Optional',
    editorPaneLabel: 'Editor',
    previewPaneLabel: 'Live Preview',
    sourcePaneLabel: 'Generated Source',
    docTitlePlaceholder: 'Page title...',
    docDescPlaceholder: 'Optional short summary shown under the title...',
    docTitleError: 'Page title must be at least 4 characters.',
    errorIconAria: 'Error',
    addBannerBtn: '+ Add optional chapter banner',
    editBannerBtn: 'Edit Banner',
    removeBannerBtn: 'Remove',
    editorPlaceholder: 'Start writing, or type / to insert headings, tables, and Dark Ages callouts...',

    insertStripAria: 'Insert Wiki components and blocks',
    insertBannerAdd: '+ Banner',
    insertBannerEdit: 'Banner ✓',
    insertVeteranBtn: 'Veteran',
    insertTrapBtn: 'Trap',
    insertSurvivalBtn: 'Survival',
    insertCampaignBtn: 'Campaign',
    insertTableBtn: 'Table',
    insertChecklistBtn: 'Checklist',
    insertDividerBtn: 'Divider',
    slashHint: 'Tip: type / in editor',
    slashGroupLabel: 'Dark Ages Wiki',
    slashBannerLabel: 'Chapter Banner',
    insertVeteranMd: '\n> [!veteran] Veteran Tip\n>\n> Practical strategic insight for surviving Dark Ages.\n',
    insertTrapMd: '\n> [!trap] Watch Out\n>\n> Explain common pitfall or fatal mistake to avoid.\n',
    insertSurvivalMd: '\n> [!survival] Survival Advice\n>\n> Key defensive measure to keep your ruler alive.\n',
    insertCampaignMd: '\n> [!campaign] Campaign Rule Note\n>\n> Context on game rules, era pacing, or patch behavior.\n',
    insertTableMd: '\n| Condition | Impact | Strategy |\n| :--- | :--- | :--- |\n| Example | Modifier detail | How to handle it |\n',
    insertChecklistMd: '\n- [ ] First item or requirement\n- [ ] Second item\n',
    insertDividerMd: '\n---\n',

    toastBannerSaved: 'Chapter banner applied',
    toastBannerRemoved: 'Chapter banner removed',
    toastCardsSaved: 'Card grid updated',
    toastCardsRemoved: 'Card grid removed',
    toastInserted: (item) => `Inserted ${item}`,

    insertCardsBtn: '+ Cards',
    slashCardsLabel: 'Visual Cards Grid',
    cardKindPillar: 'Art Cards',
    cardKindProfile: 'Bullet Cards',
    cardKindCompare: 'Compare Cards',
    cardWidgetEditBtn: 'Edit Cards',
    cardWidgetRemoveBtn: 'Remove',
    cardCountLabel: (n) => (n === 1 ? '1 card' : `${n} cards`),
    cardsDlgTitle: 'Visual Card Grid Editor',
    cardsDlgStyleLabel: 'Card Layout',
    cardsDlgAddCardBtn: '+ Add Card',
    cardsDlgPreviewZoom: 'Preview zoom',
    cardsDlgZoomOut: 'Zoom out',
    cardsDlgResetZoom: 'Reset zoom',
    cardsDlgZoomIn: 'Zoom in',
    cardsDlgExpandPreview: 'Expand',
    cardsDlgCollapsePreview: 'Compact',
    cardsDlgSaveInsert: 'Insert Cards',
    cardsDlgSaveApply: 'Apply Changes',
    cardsDlgRemoveBlock: 'Remove Block',
    cardsDlgMoveUp: 'Move card up',
    cardsDlgMoveDown: 'Move card down',
    cardsDlgDeleteCard: 'Delete card',
    cardsDlgArtNone: 'No artwork',
    cardsDlgTitleLabel: 'Card Title',
    cardsDlgBadgeLabel: 'Top Badge',
    cardsDlgDescLabel: 'Summary Text',
    cardsDlgLinkLabel: 'Target Guide Link',
    cardsDlgLinkNone: 'None (informational card)',
    cardsDlgToneLabel: 'Badge Tone',
    cardsDlgToneSafe: 'Safe (Green)',
    cardsDlgToneGold: 'Signature (Gold)',
    cardsDlgToneDanger: 'Danger (Crimson)',
    cardsDlgBulletsLabel: 'Bullet Points (one per line)',
    cardsDlgBulletsHint: 'Write each bullet on its own line.',
    cardsDlgTopicLabel: 'Card Topic',
    cardsDlgLeftLabel: 'Left Label',
    cardsDlgLeftText: 'Left Description',
    cardsDlgRightLabel: 'Right Label',
    cardsDlgRightText: 'Right Description',
    cardsDlgErrorEmpty: 'Keep at least one card with a non-empty title.',
    cardsDlgDefaultTitle: 'Key System Highlight',
    cardsDlgDefaultBadge: 'Realm Guide',
    cardsDlgDefaultDesc: 'Concise summary explaining what players should prioritize here.',
    cardsDlgDefaultBullet: 'Main rule or threshold effect',
    cardsDlgDefaultLeftLabel: 'Vanilla Habit',
    cardsDlgDefaultRightLabel: 'Dark Ages Mindset',

    navSearchPlaceholder: 'Search guides...',
    navCreateAction: '+ Create New Page or Topic',
    navEmptyResults: 'No matching guide found.',
    transDraftNotice: (lang, src) =>
      `No ${lang} version of this guide yet. Write it below from the starter skeleton — the ${src} original is under "Original text" for reference.`,
    transRefSummary: (src) => `Original text (${src}) — reference only`,
    transRefCardsBlock: '[Card grid block — recreate it with + Cards]',
    transLangMissingTip: (lang) => `No ${lang} version yet — click to start a translation draft`,
    newDlgTemplateLabel: 'Start from',
    newDlgTemplateBlank: 'Blank page (starter skeleton)',
    newDlgTemplateHint: 'Copy the whole layout (banner, callouts, cards) of an existing page and just edit the text.',
    toastTemplateCopied: (title) => `Copied layout from "${title}" — edit the text.`,
    navMissingTranslation: 'No translation yet for this language — loaded fallback draft.',

    newDlgTitle: 'New Wiki Page',
    newDlgTopicLabel: 'Topic',
    newDlgTopicModeExisting: 'Existing topic',
    newDlgTopicModeNew: 'New topic',
    newDlgNewTopicLabel: 'New Topic Name',
    newDlgNewTopicPlaceholder: 'e.g. Religion & Heresies',
    newDlgNewTopicError: 'Topic name must be at least 3 characters.',
    newDlgLangLabel: 'Language',
    newDlgTitleLabel: 'Page Title',
    newDlgTitlePlaceholder: 'e.g. Espionage & Intrigue',
    newDlgDescLabel: 'Short Summary',
    newDlgDescPlaceholder: 'Brief sentence summarizing what players learn.',
    newDlgTargetPath: 'Destination:',
    newDlgCancel: 'Cancel',
    newDlgStartBtn: 'Create Page',

    bannerDlgTitle: 'Chapter Banner',
    bannerDlgArtLabel: 'Artwork',
    bannerArts: {
      realm: 'Realm & Crown',
      intrigue: 'Intrigue & Shadows',
      warfare: 'Warfare & Sieges',
      trade: 'Trade & Coin',
    },
    bannerDlgEyebrowLabel: 'Category Kicker',
    bannerDlgEyebrowPlaceholder: 'e.g. Realm & Politics',
    bannerDlgTitleLabel: 'Banner Headline',
    bannerDlgTitlePlaceholder: 'e.g. Big Empires Fracture Without Structure',
    bannerDlgTitleError: 'Banner headline must be at least 3 characters.',
    bannerDlgLeadLabel: 'Banner Subtitle',
    bannerDlgLeadPlaceholder: 'Concise thematic lead line...',
    bannerDlgSave: 'Apply Banner',
    bannerDlgRemove: 'Remove Banner',
    bannerDlgCancel: 'Cancel',

    metricsCompact: (kb) => `${kb} KB / 60`,
    metricsTooltip: (ext, maxExt, kb) => `Size: ${kb} KB / 60 KB (above 20 KB uses copy & paste) · External links: ${ext}/${maxExt}`,
    filePathLabel: 'Target file:',
    guardErrEmptyMd: 'Write some content before submitting.',
    guardErrExtCount: (count, max) => `Too many external links (${count}/${max}). Internal wiki links (/...) are unlimited.`,
    guardErrShortener: (hosts) => `Shortened links are not allowed: ${hosts}`,
    guardErrDomain: (hosts) =>
      `Unapproved domain (${hosts}). Allowed: github.com/DARK-AGES-CK, dark-ages-ck.github.io, steamcommunity.com, ck3.paradoxwikis.com, forum.paradoxplaza.com.`,
    guardErrExtImg: 'External images (![...](http...) / <img>) are blocked.',
    guardErrUnsafeCode: (token) => `Unsafe HTML/JS/import blocked: ${token}`,
    guardErrNsfw: (term) => `Blocked explicit/spam term: "${term}"`,
    guardErrSize: (kb) => `Submission exceeds 60 KB limit (${kb} KB).`,

    prBatchHeading: (n) => (n === 1 ? '1 page in this submission' : `${n} pages in this submission`),
    prBatchHint: 'Every page listed here goes into a single Pull Request, one commit per page. You can add more pages before sending.',
    prBatchAddMore: '+ Add another page',
    prBatchRemove: 'Remove',
    prBatchTotal: (kb) => `Total: ${kb} KB`,
    prBatchLimit: (maxFiles, maxKb) => `A submission accepts up to ${maxFiles} pages and ${maxKb} KB in total. Remove a page to continue.`,
    basketChip: (n) => `Staged: ${n}`,
    basketChipTip: 'Pages waiting to be sent together in one Pull Request',
    prModalTitle: 'Submit Changes for Review',
    prModalDesc:
      'Clicking Continue opens a pre-filled form on GitHub—just press the green "Create" button once. Our automated check validates your edit and creates a Pull Request for maintainer approval.',
    prModalFileLabel: 'Destination file:',
    prModalBadgeEdit: 'Update Existing Guide',
    prModalBadgeNew: 'Create New Guide',
    prModalBadgeNewTopic: 'New Topic + Guide',
    prModalClipboardNote: 'Large submission (20–60 KB): still allowed! Your submission was copied automatically — open GitHub and press Ctrl+V in the description box.',
    prModalCopyBtn: 'Copy submission',
    prModalCopied: 'Copied!',
    prModalCopyFallback: 'Switch to Source view to copy.',
    prModalOpenGithubBtn: 'Continue on GitHub',
    prModalOpenGithubPasteBtn: 'Copy & Open GitHub (Ctrl+V)',
    prModalCloseBtn: 'Cancel',
  },

  'pt-br': {
    backToWiki: '← Wiki',
    navAria: 'Barra do Editor da Wiki',
    selectGuideTooltip: 'Trocar página ou criar nova',
    newPageBtn: '+ Nova',
    viewModeAria: 'Modo de visualização do editor',
    viewEdit: 'Editar',
    viewSplit: 'Dividido',
    viewPreview: 'Prévia',
    viewSource: 'Código',
    submitBtn: 'Enviar',
    closeAria: 'Fechar janela',
    optionalBadge: 'Opcional',
    editorPaneLabel: 'Editor',
    previewPaneLabel: 'Prévia da Wiki',
    sourcePaneLabel: 'Código Gerado',
    docTitlePlaceholder: 'Título da página...',
    docDescPlaceholder: 'Adicione um resumo curto opcional abaixo do título...',
    docTitleError: 'O título precisa ter pelo menos 4 caracteres.',
    errorIconAria: 'Erro',
    addBannerBtn: '+ Adicionar banner opcional do capítulo',
    editBannerBtn: 'Editar Banner',
    removeBannerBtn: 'Remover',
    editorPlaceholder: 'Comece a escrever ou digite / para inserir títulos, tabelas e caixas do Dark Ages...',

    insertStripAria: 'Inserir componentes e blocos na página',
    insertBannerAdd: '+ Banner',
    insertBannerEdit: 'Banner ✓',
    insertVeteranBtn: 'Veterano',
    insertTrapBtn: 'Armadilha',
    insertSurvivalBtn: 'Sobrevivência',
    insertCampaignBtn: 'Campanha',
    insertTableBtn: 'Tabela',
    insertChecklistBtn: 'Checklist',
    insertDividerBtn: 'Divisor',
    slashHint: 'Dica: digite / no editor',
    slashGroupLabel: 'Dark Ages Wiki',
    slashBannerLabel: 'Banner de Capítulo',
    insertVeteranMd: '\n> [!veteran] Dica de Veterano\n>\n> Conselho estratégico prático para sobreviver no Dark Ages.\n',
    insertTrapMd: '\n> [!trap] Cuidado / Armadilha\n>\n> Explique o erro fatal ou risco oculto que o jogador deve evitar.\n',
    insertSurvivalMd: '\n> [!survival] Conselho de Sobrevivência\n>\n> Medida defensiva essencial para manter seu governante vivo.\n',
    insertCampaignMd: '\n> [!campaign] Nota de Campanha\n>\n> Contexto sobre regras de jogo, ritmo da era ou patch.\n',
    insertTableMd: '\n| Condição | Impacto | Estratégia |\n| :--- | :--- | :--- |\n| Exemplo | Detalhe do efeito | Como lidar |\n',
    insertChecklistMd: '\n- [ ] Primeiro item ou requisito\n- [ ] Segundo item\n',
    insertDividerMd: '\n---\n',

    toastBannerSaved: 'Banner do capítulo aplicado',
    toastBannerRemoved: 'Banner do capítulo removido',
    toastCardsSaved: 'Grade de cards atualizada',
    toastCardsRemoved: 'Grade de cards removida',
    toastInserted: (item) => `${item} inserido`,

    insertCardsBtn: '+ Cards',
    slashCardsLabel: 'Grade Visual de Cards',
    cardKindPillar: 'Cards com Arte',
    cardKindProfile: 'Cards com Bullets',
    cardKindCompare: 'Comparativo',
    cardWidgetEditBtn: 'Editar Cards',
    cardWidgetRemoveBtn: 'Remover',
    cardCountLabel: (n) => (n === 1 ? '1 card' : `${n} cards`),
    cardsDlgTitle: 'Editor Visual de Cards',
    cardsDlgStyleLabel: 'Estilo do Bloco',
    cardsDlgAddCardBtn: '+ Adicionar Card',
    cardsDlgPreviewZoom: 'Zoom da pré-visualização',
    cardsDlgZoomOut: 'Diminuir zoom',
    cardsDlgResetZoom: 'Redefinir zoom',
    cardsDlgZoomIn: 'Aumentar zoom',
    cardsDlgExpandPreview: 'Expandir',
    cardsDlgCollapsePreview: 'Compactar',
    cardsDlgSaveInsert: 'Inserir Cards',
    cardsDlgSaveApply: 'Aplicar Alterações',
    cardsDlgRemoveBlock: 'Remover Bloco',
    cardsDlgMoveUp: 'Mover card para cima',
    cardsDlgMoveDown: 'Mover card para baixo',
    cardsDlgDeleteCard: 'Excluir card',
    cardsDlgArtNone: 'Sem arte',
    cardsDlgTitleLabel: 'Título do Card',
    cardsDlgBadgeLabel: 'Etiqueta (Badge)',
    cardsDlgDescLabel: 'Descrição Curta',
    cardsDlgLinkLabel: 'Link para Guia da Wiki',
    cardsDlgLinkNone: 'Sem link (card informativo)',
    cardsDlgToneLabel: 'Cor da Etiqueta',
    cardsDlgToneSafe: 'Seguro (Verde)',
    cardsDlgToneGold: 'Clássico (Dourado)',
    cardsDlgToneDanger: 'Perigo (Vermelho)',
    cardsDlgBulletsLabel: 'Bullets (um por linha)',
    cardsDlgBulletsHint: 'Escreva um tópico por linha.',
    cardsDlgTopicLabel: 'Tema do Card',
    cardsDlgLeftLabel: 'Rótulo Esquerdo',
    cardsDlgLeftText: 'Texto Esquerdo',
    cardsDlgRightLabel: 'Rótulo Direito',
    cardsDlgRightText: 'Texto Direito',
    cardsDlgErrorEmpty: 'Adicione pelo menos um card com título preenchido.',
    cardsDlgDefaultTitle: 'Destaque da Mecânica',
    cardsDlgDefaultBadge: 'Guia do Reino',
    cardsDlgDefaultDesc: 'Resumo direto explicando o que priorizar nesta mecânica.',
    cardsDlgDefaultBullet: 'Efeito ou regra principal',
    cardsDlgDefaultLeftLabel: 'Hábito do Vanilla',
    cardsDlgDefaultRightLabel: 'Mentalidade Dark Ages',

    navSearchPlaceholder: 'Buscar guias...',
    navCreateAction: '+ Criar Nova Página ou Tópico',
    navEmptyResults: 'Nenhuma página encontrada.',
    transDraftNotice: (lang, src) =>
      `Este guia ainda não existe em ${lang}. Escreva abaixo a partir do esqueleto básico — o original em ${src} está em "Texto original" como referência.`,
    transRefSummary: (src) => `Texto original (${src}) — somente referência`,
    transRefCardsBlock: '[Bloco de cards — recrie com + Cards]',
    transLangMissingTip: (lang) => `Ainda sem versão em ${lang} — clique para iniciar um rascunho de tradução`,
    newDlgTemplateLabel: 'Começar de',
    newDlgTemplateBlank: 'Página em branco (esqueleto básico)',
    newDlgTemplateHint: 'Copie todo o layout (banner, callouts, cards) de uma página existente e só edite os textos.',
    toastTemplateCopied: (title) => `Layout copiado de "${title}" — edite os textos.`,
    navMissingTranslation: 'Ainda não existe tradução neste idioma — rascunho base carregado.',

    newDlgTitle: 'Nova Página na Wiki',
    newDlgTopicLabel: 'Tópico',
    newDlgTopicModeExisting: 'Tópico existente',
    newDlgTopicModeNew: 'Novo tópico',
    newDlgNewTopicLabel: 'Nome do Novo Tópico',
    newDlgNewTopicPlaceholder: 'Ex.: Religião e Heresias',
    newDlgNewTopicError: 'O nome do tópico precisa ter pelo menos 3 caracteres.',
    newDlgLangLabel: 'Idioma',
    newDlgTitleLabel: 'Título da Página',
    newDlgTitlePlaceholder: 'Ex.: Guia de Espionagem e Intrigas',
    newDlgDescLabel: 'Resumo Curto',
    newDlgDescPlaceholder: 'Frase curta explicando o que o jogador vai aprender.',
    newDlgTargetPath: 'Destino:',
    newDlgCancel: 'Cancelar',
    newDlgStartBtn: 'Criar Página',

    bannerDlgTitle: 'Banner do Capítulo',
    bannerDlgArtLabel: 'Arte do Banner',
    bannerArts: {
      realm: 'Reino e Coroa',
      intrigue: 'Intriga e Sombras',
      warfare: 'Guerra e Cercos',
      trade: 'Comércio e Ouro',
    },
    bannerDlgEyebrowLabel: 'Etiqueta Superior',
    bannerDlgEyebrowPlaceholder: 'Ex.: Reino e Política',
    bannerDlgTitleLabel: 'Manchete do Banner',
    bannerDlgTitlePlaceholder: 'Ex.: Impérios Sem Estrutura Sangram Ouro',
    bannerDlgTitleError: 'A manchete precisa ter pelo menos 3 caracteres.',
    bannerDlgLeadLabel: 'Subtítulo do Banner',
    bannerDlgLeadPlaceholder: 'Frase curta temática...',
    bannerDlgSave: 'Aplicar Banner',
    bannerDlgRemove: 'Remover Banner',
    bannerDlgCancel: 'Cancelar',

    metricsCompact: (kb) => `${kb} KB / 60`,
    metricsTooltip: (ext, maxExt, kb) => `Tamanho: ${kb} KB / 60 KB (acima de 20 KB usa copiar e colar) · Links externos: ${ext}/${maxExt}`,
    filePathLabel: 'Arquivo:',
    guardErrEmptyMd: 'Escreva algum conteúdo antes de enviar.',
    guardErrExtCount: (count, max) => `Excesso de links externos (${count}/${max}). Links internos (/...) são ilimitados.`,
    guardErrShortener: (hosts) => `Encurtadores bloqueados: ${hosts}`,
    guardErrDomain: (hosts) =>
      `Domínio externo não autorizado (${hosts}). Permitidos: github.com/DARK-AGES-CK, dark-ages-ck.github.io, steamcommunity.com, ck3.paradoxwikis.com, forum.paradoxplaza.com.`,
    guardErrExtImg: 'Imagens externas (![...](http...) / <img>) são bloqueadas.',
    guardErrUnsafeCode: (token) => `HTML/JS ou import bloqueado: ${token}`,
    guardErrNsfw: (term) => `Termo explícito/spam bloqueado: "${term}"`,
    guardErrSize: (kb) => `Conteúdo excede o limite de 60 KB (${kb} KB).`,

    prBatchHeading: (n) => (n === 1 ? '1 página neste envio' : `${n} páginas neste envio`),
    prBatchHint: 'Todas as páginas listadas aqui vão em um único Pull Request, um commit por página. Você pode adicionar mais páginas antes de enviar.',
    prBatchAddMore: '+ Adicionar outra página',
    prBatchRemove: 'Remover',
    prBatchTotal: (kb) => `Total: ${kb} KB`,
    prBatchLimit: (maxFiles, maxKb) => `Um envio aceita até ${maxFiles} páginas e ${maxKb} KB no total. Remova uma página para continuar.`,
    basketChip: (n) => `Em espera: ${n}`,
    basketChipTip: 'Páginas aguardando para serem enviadas juntas em um único Pull Request',
    prModalTitle: 'Enviar Alterações para Revisão',
    prModalDesc:
      'Ao continuar no GitHub, o envio já vai preenchido — basta clicar no botão verde "Create" uma vez. A validação automática confere seu texto e abre o Pull Request para aprovação dos mantenedores.',
    prModalFileLabel: 'Arquivo de destino:',
    prModalBadgeEdit: 'Editar Guia Existente',
    prModalBadgeNew: 'Nova Página',
    prModalBadgeNewTopic: 'Novo Tópico + Página',
    prModalClipboardNote: 'Envio grande (20–60 KB): pode enviar normalmente! Seu envio já foi copiado — abra o GitHub e cole com Ctrl+V na descrição.',
    prModalCopyBtn: 'Copiar envio',
    prModalCopied: 'Copiado!',
    prModalCopyFallback: 'Alterne para Código para copiar.',
    prModalOpenGithubBtn: 'Continuar no GitHub',
    prModalOpenGithubPasteBtn: 'Copiar e Abrir GitHub (Ctrl+V)',
    prModalCloseBtn: 'Cancelar',
  },

  pl: {
    backToWiki: '← Wiki',
    navAria: 'Pasek edytora wiki',
    selectGuideTooltip: 'Zmień stronę lub utwórz nową',
    newPageBtn: '+ Nowa',
    viewModeAria: 'Widok edytora',
    viewEdit: 'Edycja',
    viewSplit: 'Widok podzielony',
    viewPreview: 'Podgląd',
    viewSource: 'Kod',
    submitBtn: 'Wyślij',
    closeAria: 'Zamknij okno',
    optionalBadge: 'Opcjonalne',
    editorPaneLabel: 'Edytor',
    previewPaneLabel: 'Podgląd na żywo',
    sourcePaneLabel: 'Wygenerowany kod',
    docTitlePlaceholder: 'Tytuł strony...',
    docDescPlaceholder: 'Opcjonalny krótki opis wyświetlany pod tytułem...',
    docTitleError: 'Tytuł musi mieć co najmniej 4 znaki.',
    errorIconAria: 'Błąd',
    addBannerBtn: '+ Dodaj opcjonalny baner rozdziału',
    editBannerBtn: 'Edytuj baner',
    removeBannerBtn: 'Usuń',
    editorPlaceholder: 'Zacznij pisać lub wpisz /, aby wstawić nagłówki, tabele i ramki Dark Ages...',

    insertStripAria: 'Wstaw komponenty i bloki wiki',
    insertBannerAdd: '+ Baner',
    insertBannerEdit: 'Baner ✓',
    insertVeteranBtn: 'Weteran',
    insertTrapBtn: 'Pułapka',
    insertSurvivalBtn: 'Przetrwanie',
    insertCampaignBtn: 'Kampania',
    insertTableBtn: 'Tabela',
    insertChecklistBtn: 'Lista zadań',
    insertDividerBtn: 'Linia',
    slashHint: 'Wskazówka: wpisz / w edytorze',
    slashGroupLabel: 'Dark Ages Wiki',
    slashBannerLabel: 'Baner rozdziału',
    insertVeteranMd: '\n> [!veteran] Wskazówka weterana\n>\n> Praktyczna rada strategiczna do gry w Dark Ages.\n',
    insertTrapMd: '\n> [!trap] Uwaga / pułapka\n>\n> Wyjaśnij częsty błąd lub ukryte zagrożenie.\n',
    insertSurvivalMd: '\n> [!survival] Porada przetrwania\n>\n> Kluczowa zasada obronna chroniąca władcę.\n',
    insertCampaignMd: '\n> [!campaign] Notatka o kampanii\n>\n> Kontekst zasad gry, tempa rozgrywki lub łatki.\n',
    insertTableMd: '\n| Warunek | Efekt | Strategia |\n| :--- | :--- | :--- |\n| Przykład | Szczegóły | Jak sobie radzić |\n',
    insertChecklistMd: '\n- [ ] Pierwszy punkt lub wymaganie\n- [ ] Drugi punkt\n',
    insertDividerMd: '\n---\n',

    toastBannerSaved: 'Zastosowano baner rozdziału',
    toastBannerRemoved: 'Usunięto baner rozdziału',
    toastCardsSaved: 'Zaktualizowano siatkę kart',
    toastCardsRemoved: 'Usunięto siatkę kart',
    toastInserted: (item) => `Wstawiono: ${item}`,

    insertCardsBtn: '+ Karty',
    slashCardsLabel: 'Wizualna siatka kart',
    cardKindPillar: 'Karty z grafiką',
    cardKindProfile: 'Karty z punktami',
    cardKindCompare: 'Porównanie',
    cardWidgetEditBtn: 'Edytuj karty',
    cardWidgetRemoveBtn: 'Usuń',
    cardCountLabel: (n) => {
      if (n === 1) return '1 karta';
      const last = n % 10;
      const lastTwo = n % 100;
      return last >= 2 && last <= 4 && (lastTwo < 12 || lastTwo > 14) ? `${n} karty` : `${n} kart`;
    },
    cardsDlgTitle: 'Edytor siatki kart',
    cardsDlgStyleLabel: 'Styl kart',
    cardsDlgAddCardBtn: '+ Dodaj kartę',
    cardsDlgPreviewZoom: 'Powiększenie podglądu',
    cardsDlgZoomOut: 'Pomniejsz',
    cardsDlgResetZoom: 'Resetuj powiększenie',
    cardsDlgZoomIn: 'Powiększ',
    cardsDlgExpandPreview: 'Rozwiń',
    cardsDlgCollapsePreview: 'Zwiń',
    cardsDlgSaveInsert: 'Wstaw karty',
    cardsDlgSaveApply: 'Zastosuj zmiany',
    cardsDlgRemoveBlock: 'Usuń blok',
    cardsDlgMoveUp: 'Przesuń kartę w górę',
    cardsDlgMoveDown: 'Przesuń kartę w dół',
    cardsDlgDeleteCard: 'Usuń kartę',
    cardsDlgArtNone: 'Bez grafiki',
    cardsDlgTitleLabel: 'Tytuł karty',
    cardsDlgBadgeLabel: 'Etykieta',
    cardsDlgDescLabel: 'Krótki opis',
    cardsDlgLinkLabel: 'Link do poradnika',
    cardsDlgLinkNone: 'Brak linku (karta informacyjna)',
    cardsDlgToneLabel: 'Kolor etykiety',
    cardsDlgToneSafe: 'Bezpieczny (zielony)',
    cardsDlgToneGold: 'Klasyczny (złoty)',
    cardsDlgToneDanger: 'Zagrożenie (czerwony)',
    cardsDlgBulletsLabel: 'Punkty listy (po jednym w wierszu)',
    cardsDlgBulletsHint: 'Wpisz każdy punkt w osobnej linii.',
    cardsDlgTopicLabel: 'Temat karty',
    cardsDlgLeftLabel: 'Lewa etykieta',
    cardsDlgLeftText: 'Lewy opis',
    cardsDlgRightLabel: 'Prawa etykieta',
    cardsDlgRightText: 'Prawy opis',
    cardsDlgErrorEmpty: 'Dodaj co najmniej jedną kartę z wypełnionym tytułem.',
    cardsDlgDefaultTitle: 'Kluczowa mechanika',
    cardsDlgDefaultBadge: 'Poradnik',
    cardsDlgDefaultDesc: 'Krótkie podsumowanie najważniejszych zasad.',
    cardsDlgDefaultBullet: 'Główna reguła lub próg',
    cardsDlgDefaultLeftLabel: 'Nawyk z Vanilla',
    cardsDlgDefaultRightLabel: 'Podejście Dark Ages',

    navSearchPlaceholder: 'Szukaj poradników...',
    navCreateAction: '+ Utwórz nową stronę lub temat',
    navEmptyResults: 'Nie znaleziono pasującej strony.',
    transDraftNotice: (lang, src) =>
      `Ten poradnik nie ma jeszcze wersji: ${lang}. Napisz ją poniżej na podstawie szkieletu — oryginał (${src}) znajdziesz w „Tekst oryginalny”.`,
    transRefSummary: (src) => `Tekst oryginalny (${src}) — tylko podgląd`,
    transRefCardsBlock: '[Blok kart — utwórz ponownie przez + Cards]',
    transLangMissingTip: (lang) => `Brak wersji: ${lang} — kliknij, aby zacząć szkic tłumaczenia`,
    newDlgTemplateLabel: 'Zacznij od',
    newDlgTemplateBlank: 'Pusta strona (szkielet)',
    newDlgTemplateHint: 'Skopiuj cały układ (baner, wywołania, karty) istniejącej strony i edytuj tylko teksty.',
    toastTemplateCopied: (title) => `Skopiowano układ z „${title}” — edytuj teksty.`,
    navMissingTranslation: 'Brak tłumaczenia dla tego języka — załadowano wersję bazową.',

    newDlgTitle: 'Nowa strona wiki',
    newDlgTopicLabel: 'Temat',
    newDlgTopicModeExisting: 'Istniejący temat',
    newDlgTopicModeNew: 'Nowy temat',
    newDlgNewTopicLabel: 'Nazwa nowego tematu',
    newDlgNewTopicPlaceholder: 'Np. Religia i herezje',
    newDlgNewTopicError: 'Nazwa tematu musi mieć co najmniej 3 znaki.',
    newDlgLangLabel: 'Język',
    newDlgTitleLabel: 'Tytuł strony',
    newDlgTitlePlaceholder: 'Np. Przewodnik po szpiegostwie i intrygach',
    newDlgDescLabel: 'Krótki opis',
    newDlgDescPlaceholder: 'Jedno zdanie podsumowania.',
    newDlgTargetPath: 'Plik docelowy:',
    newDlgCancel: 'Anuluj',
    newDlgStartBtn: 'Utwórz stronę',

    bannerDlgTitle: 'Baner rozdziału',
    bannerDlgArtLabel: 'Grafika banera',
    bannerArts: {
      realm: 'Królestwo i korona',
      intrigue: 'Intryga i cienie',
      warfare: 'Wojna i oblężenia',
      trade: 'Handel i złoto',
    },
    bannerDlgEyebrowLabel: 'Etykieta nad tytułem',
    bannerDlgEyebrowPlaceholder: 'Np. Państwo i polityka',
    bannerDlgTitleLabel: 'Nagłówek banera',
    bannerDlgTitlePlaceholder: 'Np. Imperia bez struktury tracą złoto',
    bannerDlgTitleError: 'Nagłówek musi mieć co najmniej 3 znaki.',
    bannerDlgLeadLabel: 'Podtytuł banera',
    bannerDlgLeadPlaceholder: 'Krótki opis przewodni...',
    bannerDlgSave: 'Zastosuj baner',
    bannerDlgRemove: 'Usuń baner',
    bannerDlgCancel: 'Anuluj',

    metricsCompact: (kb) => `${kb} KB / 60`,
    metricsTooltip: (ext, maxExt, kb) => `Rozmiar: ${kb} KB / 60 KB (powyżej 20 KB wymaga wklejenia) · Linki zewnętrzne: ${ext}/${maxExt}`,
    filePathLabel: 'Plik:',
    guardErrEmptyMd: 'Wpisz treść przed wysłaniem.',
    guardErrExtCount: (count, max) => `Za dużo linków zewnętrznych (${count}/${max}). Linki wewnętrzne (/...) są bez limitu.`,
    guardErrShortener: (hosts) => `Skracacze linków są zablokowane: ${hosts}`,
    guardErrDomain: (hosts) =>
      `Nieautoryzowana domena (${hosts}). Dozwolone: github.com/DARK-AGES-CK, dark-ages-ck.github.io, steamcommunity.com, ck3.paradoxwikis.com, forum.paradoxplaza.com.`,
    guardErrExtImg: 'Zewnętrzne obrazki (![...](http...) / <img>) są zablokowane.',
    guardErrUnsafeCode: (token) => `Niebezpieczny kod lub import zablokowany: ${token}`,
    guardErrNsfw: (term) => `Wykryto zakazane słowo lub spam: "${term}"`,
    guardErrSize: (kb) => `Rozmiar przekracza limit 60 KB (${kb} KB).`,

    prBatchHeading: (n) => (n === 1 ? '1 strona w tym zgłoszeniu' : `Stron w tym zgłoszeniu: ${n}`),
    prBatchHint: 'Wszystkie wymienione strony trafią do jednego Pull Requestu, jeden commit na stronę. Możesz dodać kolejne strony przed wysłaniem.',
    prBatchAddMore: '+ Dodaj kolejną stronę',
    prBatchRemove: 'Usuń',
    prBatchTotal: (kb) => `Razem: ${kb} KB`,
    prBatchLimit: (maxFiles, maxKb) => `Zgłoszenie przyjmuje do ${maxFiles} stron i ${maxKb} KB łącznie. Usuń stronę, aby kontynuować.`,
    basketChip: (n) => `Oczekuje: ${n}`,
    basketChipTip: 'Strony czekające na wspólne wysłanie w jednym Pull Requeście',
    prModalTitle: 'Wyślij zmiany do akceptacji',
    prModalDesc:
      'Przycisk poniżej otwiera gotowy formularz na GitHubie — kliknij zielony przycisk „Create”, a automat sprawdzi treść i utworzy Pull Request do akceptacji opiekunów.',
    prModalFileLabel: 'Plik docelowy:',
    prModalBadgeEdit: 'Aktualizacja poradnika',
    prModalBadgeNew: 'Nowa strona',
    prModalBadgeNewTopic: 'Nowy temat + strona',
    prModalClipboardNote: 'Duże zgłoszenie (20–60 KB): nadal można wysłać! Treść została skopiowana — otwórz GitHub i wklej skrótem Ctrl+V w opisie.',
    prModalCopyBtn: 'Kopiuj zgłoszenie',
    prModalCopied: 'Skopiowano!',
    prModalCopyFallback: 'Przełącz na widok Kod, aby skopiować.',
    prModalOpenGithubBtn: 'Przejdź do GitHub',
    prModalOpenGithubPasteBtn: 'Kopiuj i otwórz GitHub (Ctrl+V)',
    prModalCloseBtn: 'Anuluj',
  },
};

export const NEW_PAGE_STARTERS: Record<
  WikiLocale,
  { category: string; title: string; description: string; markdown: string }
> = {
  en: {
    category: 'characters',
    title: 'New Community Guide',
    description: 'Practical guide for surviving and thriving in Dark Ages.',
    markdown: `## Overview

Write your guide naturally — highlight text to format **bold**, *italic*, links, headings, or type \`/\` to insert tables and lists.

| Condition | Effect | Recommended Strategy |
| :--- | :--- | :--- |
| Early Reign | Low income & court threats | Hire a loyal Spymaster and Court Physician |

> [!veteran] Veteran Tip
>
> Connect related pages using internal links such as [Vassals & Bureaucracy](/CK3_MOD_DARK_AGES/realm/vassals-and-bureaucracy/).`,
  },
  'pt-br': {
    category: 'characters',
    title: 'Novo Guia da Comunidade',
    description: 'Guia prático sobre mecânicas e estratégias no Dark Ages.',
    markdown: `## Visão Geral

Escreva seu guia naturalmente — selecione o texto para formatar **negrito**, *itálico*, links, títulos, ou digite \`/\` para inserir tabelas e listas.

| Condição | Efeito | Estratégia Recomendada |
| :--- | :--- | :--- |
| Início de Reinado | Tesouro enxuto e riscos na corte | Contrate Espião-Mestre leal e Médico da Corte |

> [!veteran] Dica de Veterano
>
> Conecte outras páginas da Wiki com links internos como [Vassalos e Burocracia](/CK3_MOD_DARK_AGES/pt-br/realm/vassals-and-bureaucracy/).`,
  },
  pl: {
    category: 'characters',
    title: 'Nowy poradnik społeczności',
    description: 'Praktyczny poradnik o mechanikach i strategiach w Dark Ages.',
    markdown: `## Przegląd

Pisz poradnik naturalnie — zaznacz tekst, aby dodać **pogrubienie**, *kursywę*, linki, nagłówki lub wpisz \`/\`, by wstawić tabele i listy.

| Warunek | Efekt | Zalecana strategia |
| :--- | :--- | :--- |
| Początek panowania | Niski dochód i intrygi | Zatrudnij lojalnego mistrza szpiegów i osobistego medyka |

> [!veteran] Wskazówka weterana
>
> Łącz powiązane poradniki linkiem wewnętrznym, np. [Wasale i biurokracja](/CK3_MOD_DARK_AGES/pl/realm/vassals-and-bureaucracy/).`,
  },
};
