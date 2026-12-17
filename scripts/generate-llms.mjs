/**
 * Generate llms.txt + llms-full.txt from package READMEs and Storybook foundations MDX,
 * plus self-contained offline consumer & agent docs inside every npm package under packages/*.
 *
 * Writes to:
 * - apps/storybook/public/ (served at /llms.txt, /llms-full.txt, /AGENTS.md)
 * - repo root (llms.txt, llms-full.txt workspace feed-in)
 * - packages/<pkg>/llms.txt + packages/<pkg>/docs/*.md (shipped in npm tarballs)
 *
 * Do not hand-edit the outputs — change the sources and re-run `npm run generate:llms`.
 */
import { copyFileSync, existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  SKIP_COMPONENT_MDX,
  extractApiTables,
  firstMarkdownSection,
  mdxToMarkdown,
  storybookDocsPath,
  walkFiles,
} from './mdx-utils.mjs';
import { generatePackageDocs } from './generate-package-docs.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');
const publicDir = join(root, 'apps/storybook/public');

const USE_SOURCES = [
  { title: '@eevenkoto/css', path: 'packages/css/README.md', kind: 'md' },
  { title: '@eevenkoto/react', path: 'packages/react/README.md', kind: 'md' },
  { title: '@eevenkoto/vue', path: 'packages/vue/README.md', kind: 'md' },
  { title: '@eevenkoto/astro', path: 'packages/astro/README.md', kind: 'md' },
  { title: '@eevenkoto/html', path: 'packages/html/README.md', kind: 'md' },
  { title: '@eevenkoto/core', path: 'packages/core/README.md', kind: 'md' },
  { title: 'Packages', path: 'apps/storybook/src/foundations/packages.mdx', kind: 'mdx' },
  { title: 'Tokens', path: 'apps/storybook/src/tokens/Tokens.mdx', kind: 'mdx' },
  { title: 'Typography', path: 'apps/storybook/src/foundations/typography.mdx', kind: 'mdx' },
  {
    title: 'Composition recipes',
    path: 'apps/storybook/src/foundations/composition-recipes.mdx',
    kind: 'mdx',
  },
  {
    title: 'Class entry recipe',
    path: 'apps/storybook/src/foundations/class-entry-recipe.mdx',
    kind: 'mdx',
  },
  {
    title: 'Upgrading & Consumer Migration Guide',
    path: 'docs/migration-token-architecture-and-a11y.md',
    kind: 'md',
  },
  {
    title: 'Migrating to 0.12 — Frontend Gap Resolution',
    path: 'docs/migration-0.12-frontend-gap-resolution.md',
    kind: 'md',
  },
  {
    title: 'Migrating to 0.13 — Playbill Notice, Stamp Badge & Engraved Icons',
    path: 'docs/migration-0.13-playbill-chrome-and-icons.md',
    kind: 'md',
  },
  {
    title: 'Migrating to 0.14 — Calling Card Surfaces',
    path: 'docs/migration-0.14-calling-card-surfaces.md',
    kind: 'md',
  },
  {
    title: 'Migrating to 0.15 — Workshop, SwatchButton & Panel Controls',
    path: 'docs/migration-0.15-workshop-and-swatch-controls.md',
    kind: 'md',
  },
  {
    title: 'Migrating to 0.16 — Interactive Cartography Suite',
    path: 'docs/migration-0.16-interactive-maps.md',
    kind: 'md',
  },
  {
    title: 'Migrating EquipmentBlock Stat Row',
    path: 'docs/migration-equipment-block-stat-row.md',
    kind: 'md',
  },
  {
    title: 'Migrating EquipmentWorkshop Chassis',
    path: 'docs/migration-equipment-workshop-chassis.md',
    kind: 'md',
  },
];

const AUTHOR_SOURCES = [
  {
    title: 'Color architecture',
    path: 'apps/storybook/src/foundations/color-tokens-architecture.mdx',
    kind: 'mdx',
  },
  {
    title: 'Tier 1 — Primitives',
    path: 'apps/storybook/src/foundations/color-tokens-tier1-primitives.mdx',
    kind: 'mdx',
  },
  {
    title: 'Tier 2 — Semantics',
    path: 'apps/storybook/src/foundations/color-tokens-tier2-semantics.mdx',
    kind: 'mdx',
  },
  {
    title: 'Tier 3 — Component scoping',
    path: 'apps/storybook/src/foundations/color-tokens-tier3-component-scoping.mdx',
    kind: 'mdx',
  },
  {
    title: 'Component taxonomy',
    path: 'apps/storybook/src/foundations/component-taxonomy.mdx',
    kind: 'mdx',
  },
  {
    title: 'Glossary',
    path: 'apps/storybook/src/foundations/glossary.mdx',
    kind: 'mdx',
  },
  {
    title: 'Authoring composed components',
    path: 'apps/storybook/src/foundations/authoring-composed-components.mdx',
    kind: 'mdx',
  },
  {
    title: 'Minimum-class defaults',
    path: 'apps/storybook/src/foundations/minimum-class-defaults.mdx',
    kind: 'mdx',
  },
  {
    title: 'Decisions',
    path: 'apps/storybook/src/foundations/decisions.mdx',
    kind: 'mdx',
  },
  {
    title: 'Print columns',
    path: 'apps/storybook/src/foundations/print-columns.mdx',
    kind: 'mdx',
  },
];

function loadSection({ title, path: relPath, kind }) {
  const abs = join(root, relPath);
  if (!existsSync(abs)) {
    console.warn(`skip missing source: ${relPath}`);
    return null;
  }
  const raw = readFileSync(abs, 'utf8');
  const body = kind === 'mdx' ? mdxToMarkdown(raw) : raw.trim();
  return [`## ${title}`, '', `_Source: \`${relPath}\`_`, '', body].join('\n');
}

function extractComponentIndex() {
  const dirs = [
    join(root, 'apps/storybook/src/core'),
    join(root, 'apps/storybook/src/domain'),
  ];
  const files = dirs
    .flatMap((d) => walkFiles(d, '.mdx'))
    .filter((p) => !SKIP_COMPONENT_MDX.has(p.split(/[/\\]/).pop()));
  files.sort();
  const entries = [];
  for (const abs of files) {
    const rel = relative(root, abs).replace(/\\/g, '/');
    const raw = readFileSync(abs, 'utf8');
    const md = mdxToMarkdown(raw);
    const title = (md.match(/^#\s+(.+)$/m) || [])[1]?.trim() || rel;
    const why = firstMarkdownSection(md, 'Why to use');
    const when = firstMarkdownSection(md, 'When to use');
    const apiIdx = md.search(/^## API reference/im);
    let apiChunk = '';
    if (apiIdx >= 0) {
      const afterApi = md.slice(apiIdx).replace(/^##[^\n]*\n+/, '');
      const nextH2 = afterApi.search(/^##\s/m);
      apiChunk = nextH2 < 0 ? afterApi : afterApi.slice(0, nextH2);
    }
    const table = extractApiTables(apiChunk);
    const docs = storybookDocsPath(root, abs, raw);
    const bits = [`### ${title}`, '', `_Source: \`${rel}\` · [Storybook](${docs})_`, ''];
    if (why) bits.push(`**Why:** ${why}`, '');
    if (when) bits.push(`**When:** ${when}`, '');
    if (table) bits.push(table, '');
    entries.push(bits.join('\n'));
  }
  return entries.join('\n');
}

function existingSources(list) {
  return list.filter((s) => existsSync(join(root, s.path)));
}

function buildLlmsFull() {
  const generated = new Date().toISOString().slice(0, 10);
  const use = existingSources(USE_SOURCES);
  const author = existingSources(AUTHOR_SOURCES);
  const sourceList = [...use, ...author].map((s) => `- \`${s.path}\``).join('\n');

  const parts = [
    '# Eevenkoto Design System',
    '',
    `> Generated by \`scripts/generate-llms.mjs\` on ${generated}. Do not edit by hand — update the sources and run \`npm run generate:llms\`.`,
    '',
    'When Storybook is running, this file is also served at `/llms-full.txt`. Each published npm package (`@eevenkoto/css`, `@eevenkoto/core`, `@eevenkoto/html`, `@eevenkoto/react`, `@eevenkoto/vue`, `@eevenkoto/astro`) also ships its own offline, framework-tailored `llms.txt` and `docs/*.md` directly inside `node_modules/@eevenkoto/<pkg>/`.',
    '',
    '## Sources',
    '',
    sourceList,
    '',
    '# Using the system',
    '',
    'Install packages, import CSS, prefer framework components, consume Tier 2 tokens only.',
    '',
    ...use.map(loadSection).filter(Boolean),
    '',
    '# Authoring foundations',
    '',
    'For day-to-day contributor rules see `/AGENTS.md` (or repo-root `AGENTS.md`). Deep color architecture follows.',
    '',
    ...author.map(loadSection).filter(Boolean),
    '',
    '# Component index',
    '',
    'Short Why/When plus the API tables from each Storybook MDX. Full framework-tailored docs ship inside each npm package (`docs/components.md`) and live in Storybook.',
    '',
    extractComponentIndex(),
    '',
  ];

  return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function buildLlmsTxt() {
  const generated = new Date().toISOString().slice(0, 10);
  return `# Eevenkoto Design System

> Framework-free tokens and components (CSS → core → html/react/vue/astro). Feed this file to an agent as a starting map. Generated ${generated} — do not edit by hand (\`npm run generate:llms\`).

## Using the system

- **Installed npm packages (offline, version-locked):** Every \`@eevenkoto/*\` package ships \`llms.txt\` + \`docs/*.md\` inside \`node_modules/@eevenkoto/<pkg>/\` (e.g. \`node_modules/@eevenkoto/astro/llms.txt\`, \`node_modules/@eevenkoto/css/llms.txt\`)
- [llms-full.txt](/llms-full.txt): generated one-shot body (package READMEs + Tokens + Typography + Packages + Composition Recipes + Consumer Migration Guides)
- [@eevenkoto/css README](/?path=/docs/foundations-packages--docs): install narrative, theming, and consume/never rules
- [Tokens catalog](/?path=/docs/foundations-tokens--docs): live swatches, typography, spacing, motion, layering, and icons in Storybook
- [Typography](/?path=/docs/foundations-typography--docs): semantic type roles and line heights
- [Composition recipes](/?path=/docs/foundations-composition-recipes--docs): status banner, readiness legend, adventure meta card, highlight tiles, swatch tray, version comparison

## Authoring in this repo

- [AGENTS.md](/AGENTS.md): contributor operating rules
- [llms-full.txt — Authoring foundations](/llms-full.txt): Color Tokens MDX + taxonomy (same generated file, second half)
- [Color architecture](/?path=/docs/foundations-color-tokens-architecture--docs): three-tier model
- [Tier 3 component scoping](/?path=/docs/foundations-color-tokens-tier-3-component-scoping--docs): private bridges
- [Packages](/?path=/docs/foundations-packages--docs): package roles and source-of-truth order

## Optional

- [Tier 1 — Primitives](/?path=/docs/foundations-color-tokens-tier-1-primitives--docs)
- [Tier 2 — Semantics](/?path=/docs/foundations-color-tokens-tier-2-semantics--docs)
- [Component taxonomy](/?path=/docs/foundations-component-taxonomy--docs)
- [Glossary](/?path=/docs/foundations-glossary--docs)
- [Authoring composed components](/?path=/docs/foundations-authoring-composed-components--docs)
- [Minimum-class defaults](/?path=/docs/foundations-minimum-class-defaults--docs)
- [Print columns](/?path=/docs/foundations-print-columns--docs)
- [Class entry recipe](/?path=/docs/foundations-class-entry-recipe--docs)
- [Decisions](/?path=/docs/foundations-decisions--docs): product scope, vertical rhythm, token-only controls
- [llms-full.txt — Component index](/llms-full.txt): Why/When + API tables per component
`;
}

function writeBoth(name, contents) {
  mkdirSync(publicDir, { recursive: true });
  const publicPath = join(publicDir, name);
  const rootPath = join(root, name);
  writeFileSync(publicPath, contents, 'utf8');
  writeFileSync(rootPath, contents, 'utf8');
  console.log(`wrote ${relative(root, publicPath)}`);
  console.log(`wrote ${relative(root, rootPath)}`);
}

const llmsFull = buildLlmsFull();
const llmsTxt = buildLlmsTxt();
writeBoth('llms-full.txt', llmsFull);
writeBoth('llms.txt', llmsTxt);

copyFileSync(join(root, 'AGENTS.md'), join(publicDir, 'AGENTS.md'));
console.log(`wrote ${relative(root, join(publicDir, 'AGENTS.md'))}`);

generatePackageDocs(root);
