import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'ConvoEd Docs',
  tagline: 'Guides for teachers and students using ConvoEd',
  favicon: 'img/icon.svg',
  url: process.env.DOCS_URL || 'http://localhost:3000',
  baseUrl: '/',
  future: {v4: true},
  onBrokenLinks: 'throw',
  presets: [
    ['classic', {
      docs: {routeBasePath: '/', sidebarPath: './sidebars.ts'},
      blog: false,
      theme: {customCss: './src/css/custom.css'},
    } satisfies Preset.Options],
  ],
  themeConfig: {
    colorMode: {respectPrefersColorScheme: true},
    navbar: {
      title: 'Docs',
      logo: {alt: 'ConvoEd', src: 'img/convoed-logo.svg', srcDark: 'img/convoed-logo-dark.svg'},
      items: [
        {to: '/docs/quick-overview', label: 'Quick Overview', position: 'left'},
        {to: '/docs/getting-started', label: 'Getting Started', position: 'left'},
        {to: '/docs/category/teachers', activeBaseRegex: '^/docs/(category/)?teachers(/|$)', label: 'Teachers', position: 'left'},
        {to: '/docs/students/completing-an-activity', label: 'Students', position: 'left'},
        {href: 'https://www.convoed.com', label: 'Open ConvoEd', position: 'right'},
      ],
    },
    footer: {copyright: `© ${new Date().getFullYear()} ConvoEd`},
  } satisfies Preset.ThemeConfig,
};

export default config;
