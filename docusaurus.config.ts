import { themes as prismThemes } from 'prism-react-renderer';
import type { Config } from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

const config: Config = {
  title: 'Stormworks: Build and Rescue - Unofficial Wiki',
  tagline: 'Free, community-maintained knowledge base for Stormworks players',
  favicon: 'img/favicon.ico',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // GitHub Pages site URL: https://<organizationName>.github.io
  url: 'https://lheintzmann1.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For project pages, use '/<projectName>/'
  baseUrl: '/stormworks-unofficial-wiki/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'lheintzmann1', // Usually your GitHub org/user name.
  projectName: 'stormworks-unofficial-wiki', // Usually your repo name.
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          include: ['**/*.mdx'],
          editUrl:
            'https://github.com/lheintzmann1/stormworks-unofficial-wiki/tree/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [
    [
      '@easyops-cn/docusaurus-search-local',
      {
        hashed: true,
        language: ['en'],
        indexDocs: true,
        indexBlog: false,
      },
    ],
  ],

  customFields: {
    giscus: {
      repo: 'lheintzmann1/stormworks-unofficial-wiki',
      repoId: 'R_kgDORwgijQ',
      category: 'General',
      categoryId: 'DIC_kwDORwgijc4C5P4g',
      mapping: 'pathname',
      reactionsEnabled: '1',
      strict: '0',
      inputPosition: 'top',
      lang: 'en',
      lightTheme: 'light',
      darkTheme: 'dark',
    },
  },

  themeConfig: {
    // Replace with your project's social card
    image: 'img/docusaurus-social-card.jpg',
    colorMode: {
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Stormworks Unofficial Wiki',
      logo: {
        alt: 'Stormworks Unofficial Wiki Logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'wikiSidebar',
          position: 'left',
          label: 'Wiki',
        },
        {
          href: 'https://github.com/lheintzmann1/stormworks-unofficial-wiki',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'search',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Wiki',
          items: [
            {
              label: 'Introduction',
              to: '/docs/intro',
            },
            {
              label: 'Contributing',
              to: '/docs/contributing',
            },
          ],
        },
        {
          title: 'Community',
          items: [
            {
              label: 'Steam Community',
              href: 'https://steamcommunity.com/app/573090/guides/',
            },
            {
              label: 'Official Discord',
              href: 'https://discord.com/invite/stormworks',
            },
          ],
        },
        {
          title: 'More',
          items: [
            {
              label: 'GitHub',
              href: 'https://github.com/lheintzmann1/stormworks-unofficial-wiki',
            },
          ],
        },
      ],
      copyright: `Copyright © ${new Date().getFullYear()} Stormworks Unofficial Wiki contributors. Built with Docusaurus.`,
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
