import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { rehypeResponsiveTables } from './src/utils/rehype-responsive-tables.mjs';

export default defineConfig({
  site: 'https://dark-ages-ck.github.io',
  base: '/CK3_MOD_DARK_AGES',
  markdown: {
    rehypePlugins: [rehypeResponsiveTables],
  },
  integrations: [
    starlight({
      title: 'Dark Ages Wiki',
      description:
        'Player encyclopedia, survival guides, and strategy insights for the Dark Ages mod for Crusader Kings III (1.21 Florin).',
      favicon: '/favicon.svg',
      logo: {
        src: './src/assets/emblem-crest.png',
        alt: 'Dark Ages crest',
      },
      components: {
        TwoColumnContent: './src/components/TwoColumnContent.astro',
        PageSidebar: './src/components/PageSidebar.astro',
        EditLink: './src/components/EditLink.astro',
      },
      defaultLocale: 'root',
      locales: {
        root: {
          label: 'English',
          lang: 'en',
        },
        'pt-br': {
          label: 'Português (BR)',
          lang: 'pt-BR',
        },
        pl: {
          label: 'Polski',
          lang: 'pl',
        },
      },
      head: [
        {
          tag: 'meta',
          attrs: {
            name: 'color-scheme',
            content: 'dark light',
          },
        },
        {
          tag: 'script',
          content:
            "try{const r=document.documentElement;if(!localStorage.getItem('starlight-theme')){localStorage.setItem('starlight-theme','dark');r.dataset.theme='dark';}const w=parseInt(localStorage.getItem('da-toc-width')||'',10);if(Number.isFinite(w)&&w>=176&&w<=352){r.style.setProperty('--da-toc-width',w+'px');}if(localStorage.getItem('da-toc-collapsed')==='true'){r.dataset.daTocCollapsed='true';}}catch{}",
        },
      ],
      customCss: [
        '@fontsource/cinzel/600.css',
        '@fontsource/cinzel/700.css',
        '@fontsource/source-sans-3/400.css',
        '@fontsource/source-sans-3/600.css',
        '@fontsource/source-sans-3/700.css',
        './src/styles/dark-ages.css',
      ],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/DARK-AGES-CK/CK3_MOD_DARK_AGES',
        },
      ],
      sidebar: [
        {
          label: 'Getting Started',
          translations: {
            'pt-BR': 'Primeiros Passos',
            pl: 'Pierwsze kroki',
          },
          items: [
            {
              slug: 'index',
              label: 'Wiki Overview',
              translations: {
                'pt-BR': 'Visão Geral',
                pl: 'Przegląd wiki',
              },
            },
            {
              slug: 'getting-started/survival-mindset',
              label: 'Survival Mindset',
              translations: {
                'pt-BR': 'Mentalidade de Sobrevivência',
                pl: 'Sztuka przetrwania',
              },
            },
            {
              slug: 'getting-started/installation-and-rules',
              label: 'Installation & Game Rules',
              translations: {
                'pt-BR': 'Instalação e Regras de Jogo',
                pl: 'Instalacja i zasady gry',
              },
            },
          ],
        },
        {
          label: 'Survival & Danger',
          translations: {
            'pt-BR': 'Sobrevivência e Perigos',
            pl: 'Przetrwanie i zagrożenia',
          },
          items: [
            {
              slug: 'survival/murder-and-intrigue',
              label: 'Murder System & Defense',
              translations: {
                'pt-BR': 'Sistema de Assassinatos e Defesa',
                pl: 'System zamachów i obrona',
              },
            },
            {
              slug: 'survival/health-stress-and-fertility',
              label: 'Illness, Stress & Fertility',
              translations: {
                'pt-BR': 'Doenças, Estresse e Fertilidade',
                pl: 'Choroby, stres i płodność',
              },
            },
          ],
        },
        {
          label: 'Realm & Politics',
          translations: {
            'pt-BR': 'Reino e Política',
            pl: 'Państwo i polityka',
          },
          items: [
            {
              slug: 'realm/vassals-and-bureaucracy',
              label: 'Vassals & Bureaucracy',
              translations: {
                'pt-BR': 'Vassalos e Burocracia',
                pl: 'Wasale i biurokracja',
              },
            },
            {
              slug: 'realm/dread-and-authority',
              label: 'Dread, Harsh Rule & Council',
              translations: {
                'pt-BR': 'Terror, Governo Severo e Conselho',
                pl: 'Postrach, surowe rządy i rada',
              },
            },
            {
              slug: 'realm/decisions-guide',
              label: 'Strategic Decisions Playbook',
              translations: {
                'pt-BR': 'Guia de Decisões',
                pl: 'Przewodnik po decyzjach',
              },
            },
          ],
        },
        {
          label: 'Economy & Control',
          translations: {
            'pt-BR': 'Economia e Controle',
            pl: 'Ekonomia i kontrola',
          },
          items: [
            {
              slug: 'economy/county-control-and-prosperity',
              label: 'County Control & Prosperity',
              translations: {
                'pt-BR': 'Controle de Condado e Prosperidade',
                pl: 'Kontrola nad hrabstwem i dobrobyt',
              },
            },
            {
              slug: 'economy/gold-debt-and-trade',
              label: 'Gold, Debt, Trade & Piracy',
              translations: {
                'pt-BR': 'Ouro, Dívidas, Comércio e Pirataria',
                pl: 'Złoto, długi, handel i piractwo',
              },
            },
          ],
        },
        {
          label: 'Warfare & Campaigns',
          translations: {
            'pt-BR': 'Guerra e Campanhas',
            pl: 'Wojna i kampanie',
          },
          items: [
            {
              slug: 'warfare/combat-and-armies',
              label: 'Combat, Fleets & Exhaustion',
              translations: {
                'pt-BR': 'Combate, Frotas e Exaustão',
                pl: 'Walka, floty i zmęczenie wojną',
              },
            },
          ],
        },
        {
          label: 'Characters & CK3 1.21',
          translations: {
            'pt-BR': 'Personagens e CK3 1.21',
            pl: 'Postacie i CK3 1.21',
          },
          items: [
            {
              slug: 'characters/genetics-and-dynasty',
              label: 'Genetics, Traits & Marriages',
              translations: {
                'pt-BR': 'Genética, Traços e Casamentos',
                pl: 'Genetyka, cechy i małżeństwa',
              },
            },
            {
              slug: 'characters/landless-and-nomads',
              label: 'Landless & Steppe Nomads',
              translations: {
                'pt-BR': 'Sem-Terra e Nômades',
                pl: 'Poszukiwacze przygód i koczownicy',
              },
            },
            {
              slug: 'updates/ck3-1-21-guide',
              label: 'CK3 1.21 Florin & DLC Guide',
              translations: {
                'pt-BR': 'Guia CK3 1.21 Florin e DLCs',
                pl: 'Przewodnik po CK3 1.21 Florin',
              },
            },
          ],
        },
        {
          label: 'Community',
          translations: {
            'pt-BR': 'Comunidade',
            pl: 'Społeczność',
          },
          items: [
            {
              slug: 'contribute',
              label: 'Contribute to the Wiki',
              translations: {
                'pt-BR': 'Contribuir com a Wiki',
                pl: 'Współtwórz wiki',
              },
            },
          ],
        },
      ],
    }),
  ],
});
