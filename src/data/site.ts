export const siteName = 'Makimono';
export const siteTagline = 'Documentation that reads like an unrolled manuscript.';
export const siteDescription =
  'Makimono is an Astro documentation theme for product teams and developer tools that want reference material to feel tactile, legible, and authored.';

export const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Docs', href: '/docs' },
  { label: 'Changelog', href: '/changelog' },
  { label: 'API', href: '/api-reference' },
];

export const footerLinks = [
  { label: 'Introduction', href: '/docs/getting-started/introduction' },
  { label: 'Search', href: '/docs/guides/search-and-discovery' },
  { label: 'API Reference', href: '/api-reference' },
];

export type DocNavItem = {
  title: string;
  href: string;
  description: string;
};

export type DocNavSection = {
  title: string;
  eyebrow: string;
  items: DocNavItem[];
};

export const docSections: DocNavSection[] = [
  {
    title: 'Getting Started',
    eyebrow: 'Section 01',
    items: [
      {
        title: 'Introduction',
        href: '/docs/getting-started/introduction',
        description: 'Theme philosophy, IA, and manuscript reading rhythm.',
      },
      {
        title: 'Installation',
        href: '/docs/getting-started/installation',
        description: 'Project setup, content collections, and first launch.',
      },
    ],
  },
  {
    title: 'Guides',
    eyebrow: 'Section 02',
    items: [
      {
        title: 'Authoring Docs',
        href: '/docs/guides/authoring-docs',
        description: 'How to structure pages, callouts, and embedded examples.',
      },
      {
        title: 'Search and Discovery',
        href: '/docs/guides/search-and-discovery',
        description: 'Sidebar search, wayfinding, and long-scroll reading patterns.',
      },
    ],
  },
  {
    title: 'Patterns',
    eyebrow: 'Section 03',
    items: [
      {
        title: 'API Content Patterns',
        href: '/docs/patterns/api-content-patterns',
        description: 'Schemas for endpoints, parameters, examples, and edge cases.',
      },
    ],
  },
];

export const heroHighlights = [
  'Collapsible manuscript sidebar',
  'Searchable knowledge index',
  'Ink-wash code block treatment',
  'GSAP unroll and reveal sequences',
];

export const changelogSummary = [
  {
    version: '0.4.0',
    title: 'Search surface refined',
    body: 'Introduced command-style search, better section labels, and sidebar keyboard affordances.',
  },
  {
    version: '0.3.0',
    title: 'Reference page polish',
    body: 'Added parameter tables, response cards, and code copy interactions tuned for long sessions.',
  },
  {
    version: '0.2.0',
    title: 'Scroll manuscript motion',
    body: 'Brought in opening ribbon animation and paragraph reveal pacing for chapter transitions.',
  },
];

export const apiSections = [
  {
    title: 'Documents',
    endpoint: 'GET /v1/documents/{slug}',
    body: 'Fetch a fully rendered document with navigation context, table of contents, and edit metadata.',
    bullets: ['ETag support', 'locale-aware slug resolution', 'draft gating'],
  },
  {
    title: 'Search',
    endpoint: 'POST /v1/search',
    body: 'Search the knowledge base with weighted title, heading, and excerpt ranking optimized for doc retrieval.',
    bullets: ['prefix matching', 'section boosting', 'keyboard-first UI'],
  },
  {
    title: 'Changelog',
    endpoint: 'GET /v1/releases',
    body: 'Return release notes grouped by stream with upgrade notes and related document pointers.',
    bullets: ['semver filters', 'date windows', 'linked migration guides'],
  },
];

export const homePanels = [
  {
    eyebrow: 'Rhythm',
    title: 'Documentation paced like a reading surface, not a dashboard.',
    body: 'Makimono uses measured gutters, section seams, and restrained type to keep dense technical content calm.',
  },
  {
    eyebrow: 'Motion',
    title: 'An opening sequence that feels like a scroll being unbound.',
    body: 'The hero, chapter rails, and code samples reveal with deliberate motion so the first interaction feels authored.',
  },
  {
    eyebrow: 'Structure',
    title: 'Reference systems built for depth, not marketing gloss.',
    body: 'Breadcrumbs, local ToC, and sidebar search keep orientation intact even when content runs long.',
  },
];
