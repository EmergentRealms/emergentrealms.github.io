import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';
import fs from 'fs';
import path from 'path';
import {DISCORD_URL, GITHUB_URL, ITCH_URL} from './src/data/site';


// Exposes the newest devlog posts to the home page (usePluginData('recent-posts')).
// Reads the simple `key: value` front matter lines of blog/*.md; every post sets slug, title and date.
function recentPostsPlugin(context: {siteDir: string}) {
  return {
    name: 'recent-posts',
    async loadContent() {
      const dir = path.join(context.siteDir, 'blog');
      const field = (src: string, key: string) => {
        const m = src.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'));
        return m ? m[1].trim().replace(/^"(.*)"$/, '$1') : '';
      };
      return fs
        .readdirSync(dir)
        .filter((f) => /\.mdx?$/.test(f))
        .map((f) => {
          const src = fs.readFileSync(path.join(dir, f), 'utf8').split(/^---\s*$/m)[1] ?? '';
          return {
            slug: field(src, 'slug'),
            title: field(src, 'title'),
            date: field(src, 'date'),
            description: field(src, 'description'),
          };
        })
        .filter((p) => p.slug && p.title && p.date)
        .sort((a, b) => b.date.localeCompare(a.date))
        .slice(0, 3);
    },
    async contentLoaded({content, actions}: {content: unknown; actions: {setGlobalData: (d: unknown) => void}}) {
      actions.setGlobalData({posts: content});
    },
  };
}

const config: Config = {
  title: 'Emergent Realms',
  tagline: 'Worlds forged of chaos.',
  favicon: 'img/favicon.ico',

  future: { v4: true },

  url: 'https://docs.emergent-realms.com',
  baseUrl: '/',

  organizationName: 'EmergentRealms',
  projectName: 'emergentrealms.github.io',

  onBrokenLinks: 'throw',

  i18n: { defaultLocale: 'en', locales: ['en'] },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          // editUrl: 'https://github.com/EmergentRealms/emergentrealms.github.io/edit/main/',
        },
        blog: {
          blogTitle: 'Emergent Realms devlog',
          blogDescription: 'Development notes from Emergent Realms: game design, simulation systems, Godot and C++ engineering.',
          blogSidebarTitle: 'Recent posts',
          showReadingTime: true,
          feedOptions: { type: ['rss', 'atom'], xslt: true },
          // editUrl: 'https://github.com/EmergentRealms/emergentrealms.github.io/edit/main/',
          onInlineTags: 'warn',
          onInlineAuthors: 'warn',
          onUntruncatedBlogPosts: 'warn',
        },
        theme: { customCss: './src/css/custom.css' },
        gtag: { trackingID: 'G-JHR14QEHVP', anonymizeIP: true },
      } satisfies Preset.Options,
    ],
  ],

  plugins: [recentPostsPlugin],

  clientModules: ['./src/clientModules/fonts.ts'],

  headTags: [
    { tagName: 'link', attributes: { rel: 'apple-touch-icon', sizes: '180x180', href: '/img/brand/apple-touch-icon.png' } },
    { tagName: 'meta', attributes: { name: 'theme-color', content: '#171c24' } },
  ],

  themeConfig: {
    metadata: [
      { name: 'keywords', content: 'Emergent Realms, indie game studio, EMCON Alpha, Cobblestone Legacy, stealth survival roguelite, sandbox RPG, simulation games, Godot toolkits, GDExtension, devlog' },
      { name: 'description', content: 'Emergent Realms Inc. is an independent game studio. Games: EMCON Alpha and Cobblestone Legacy. Also here: Godot toolkits, design docs and the studio devlog.' },
    ],
    colorMode: { defaultMode: 'dark', respectPrefersColorScheme: true },
    image: 'img/brand/social-card.jpg',
    navbar: {
      title: 'Emergent Realms',
      logo: { alt: 'Emergent Realms crest', src: 'img/brand/logo-96.png', width: 36, height: 36 },
      items: [
        { to: '/games', label: 'Games', position: 'left' },
        { to: '/blog', label: 'Devlog', position: 'left' },
        { to: '/docs', label: 'Docs', position: 'left' },
        { to: '/docs/toolkits', label: 'Godot Toolkits', position: 'left' },
        { href: DISCORD_URL, label: 'Discord', position: 'right' },
        { href: GITHUB_URL, label: 'GitHub', position: 'right' },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Games',
          items: [
            { label: 'EMCON Alpha', to: '/games/emcon-alpha' },
            { label: 'Cobblestone Legacy', to: '/games/cobblestone-legacy' },
            { label: 'All games', to: '/games' },
          ],
        },
        {
          title: 'Community',
          items: [
            { label: 'Discord', href: DISCORD_URL },
            { label: 'GitHub', href: GITHUB_URL },
            { label: 'itch.io', href: ITCH_URL },
          ],
        },
        {
          title: 'More',
          items: [
            { label: 'Devlog', to: '/blog' },
            { label: 'Docs', to: '/docs' },
            { label: 'Godot Toolkits', to: '/docs/toolkits' },
          ],
        },
      ],
      copyright: `© ${new Date().getFullYear()} Emergent Realms Inc.`,
    },
    prism: {
      theme: prismThemes.github,        // ✅ instead of require('.../themes/github')
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['gdscript'] // ✅ load GDScript grammar
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
