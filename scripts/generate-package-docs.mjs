/**
 * Generates self-contained, framework-tailored consumer & agent documentation
 * directly inside each publishable npm package under packages/*:
 *
 *   packages/<pkg>/llms.txt          Compact entrypoint (rules, chooser, inventory, doc map)
 *   packages/<pkg>/docs/*.md         Detailed offline reference tailored to that package
 *
 * Generated deterministically (version-stamped from package.json, no wall-clock dates)
 * so repeated runs produce zero churn. Run via `npm run generate:llms`.
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { basename, dirname, join, relative, resolve } from 'node:path';
import {
  SKIP_COMPONENT_MDX,
  extractApiTables,
  extractComparisonSections,
  extractFirstHtmlBlock,
  extractFrameworkData,
  extractFullSection,
  extractIntroSummary,
  extractStylesheetNote,
  extractSubSection,
  mdxToMarkdown,
  slugifyAnchor,
  storybookDocsPath,
  walkFiles,
} from './mdx-utils.mjs';

const COMP_HOST_CSS_OVERRIDES = {
  List: '@eevenkoto/css/list.css',
  ListItem: '@eevenkoto/css/list.css',
  Catalog: '@eevenkoto/css/catalog.css',
  CatalogTile: '@eevenkoto/css/catalog.css',
  Property: '@eevenkoto/css/property.css',
  PropertyList: '@eevenkoto/css/property.css',
  AbilityScore: '@eevenkoto/css/ability-score.css',
  AbilityScoreGroup: '@eevenkoto/css/ability-score.css',
};

const COMP_CO_EXPORTS = {
  Catalog: ['CatalogTile'],
  List: ['ListItem'],
};

const TIER_ORDER = [
  { layer: 'core', tier: 'atoms', label: 'Core · Atoms' },
  { layer: 'core', tier: 'molecules', label: 'Core · Molecules' },
  { layer: 'core', tier: 'organisms', label: 'Core · Organisms' },
  { layer: 'domain', tier: 'atoms', label: 'Domain · Atoms' },
  { layer: 'domain', tier: 'molecules', label: 'Domain · Molecules' },
  { layer: 'domain', tier: 'organisms', label: 'Domain · Organisms' },
];

function toKebab(name) {
  return name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();
}

function readPkgJson(root, pkgDir) {
  return JSON.parse(readFileSync(join(root, 'packages', pkgDir, 'package.json'), 'utf8'));
}

function loadCssImportGraph(root) {
  const cssPkg = readPkgJson(root, 'css');
  const exportToFile = new Map();
  const fileToExport = new Map();

  for (const [expKey, relTarget] of Object.entries(cssPkg.exports)) {
    if (!expKey.endsWith('.css') || typeof relTarget !== 'string') continue;
    const spec = `@eevenkoto/css/${expKey.replace(/^\.\//, '')}`;
    const abs = resolve(root, 'packages/css', relTarget);
    exportToFile.set(spec, abs);
    fileToExport.set(abs, spec);
  }

  function directAutoImports(spec) {
    const abs = exportToFile.get(spec);
    if (!abs || !existsSync(abs)) return [];
    const raw = readFileSync(abs, 'utf8');
    const out = [];
    for (const m of raw.matchAll(/@import\s+(?:url\()?['"]([^'"]+)['"]\)?/g)) {
      if (m[1].startsWith('http')) continue;
      const target = resolve(dirname(abs), m[1]);
      const childSpec = fileToExport.get(target);
      if (childSpec) out.push(childSpec);
    }
    return out;
  }

  return { exportToFile, fileToExport, directAutoImports };
}

function loadAstroSlots(root) {
  const map = new Map();
  for (const f of walkFiles(join(root, 'packages/astro/src'), '.astro')) {
    const name = basename(f, '.astro');
    if (name.startsWith('_')) continue;
    const raw = readFileSync(f, 'utf8');
    const slots = new Set();
    for (const m of raw.matchAll(/<slot(?:\s+name=["'](\w+)["'])?/g)) {
      slots.add(m[1] || 'default');
    }
    for (const m of raw.matchAll(/Astro\.slots\.(?:has|render)\(\s*['"](\w+)['"]/g)) {
      slots.add(m[1]);
    }
    map.set(name, [...slots]);
  }
  return map;
}

function loadVueSlots(root) {
  const map = new Map();
  for (const f of walkFiles(join(root, 'packages/vue/src'), '.ts')) {
    const base = basename(f);
    if (base === 'index.ts' || base === 'slots.ts') continue;
    const raw = readFileSync(f, 'utf8');
    const compMatch = raw.match(/export const (\w+)\s*=\s*defineComponent/);
    if (!compMatch) continue;
    const slots = new Set();
    for (const m of raw.matchAll(/slots\.(\w+)/g)) slots.add(m[1]);
    if (raw.includes('renderDefaultSlot')) slots.add('default');
    map.set(compMatch[1], [...slots]);
  }
  return map;
}

function loadCoreExportsByComponent(root) {
  const map = new Map();
  const coreSrc = join(root, 'packages/core/src');
  for (const dir of ['core', 'domain']) {
    for (const f of walkFiles(join(coreSrc, dir), '.ts')) {
      const raw = readFileSync(f, 'utf8');
      const stem = basename(f, '.ts');
      const pascal = stem.charAt(0).toUpperCase() + stem.slice(1);
      const helpers = [...raw.matchAll(/^export\s+const\s+(\w+)/gm)].map((m) => m[1]);
      const types = [...raw.matchAll(/^export\s+(?:interface|type)\s+(\w+)/gm)].map((m) => m[1]);
      map.set(pascal, { helpers, types });
    }
  }
  return map;
}

function loadIconTokens(root) {
  const raw = readFileSync(join(root, 'packages/core/src/tokens/icons.ts'), 'utf8');
  const parseList = (constName) => {
    const m = raw.match(new RegExp(`export const ${constName}\\s*=\\s*\\[([\\s\\S]*?)\\]\\s*as const`));
    if (!m) return [];
    return [...m[1].matchAll(/'([^']+)'/g)].map((x) => x[1]);
  };
  return {
    iconNames: parseList('ICON_NAMES'),
    buttonIconNames: parseList('BUTTON_ICON_NAMES'),
  };
}

function loadHtmlDomHelpers(root) {
  const raw = readFileSync(join(root, 'packages/html/src/dom.ts'), 'utf8');
  const helpers = [];
  const fnRe = /(\/\*\*[\s\S]*?\*\/)?\s*export function (\w+)\(([\s\S]*?)\)\s*:\s*([^{]+)\{/g;
  let m;
  while ((m = fnRe.exec(raw)) !== null) {
    const doc = (m[1] || '')
      .replace(/^\/\*\*|\*\/$/g, '')
      .replace(/^\s*\*\s?/gm, '')
      .replace(/\s+/g, ' ')
      .trim();
    const name = m[2];
    const params = m[3].replace(/\s+/g, ' ').trim();
    const ret = m[4].trim();
    helpers.push({ name, params, ret, doc });
  }

  const interfaces = [];
  const ifRe = /export interface (\w+)\s*\{([\s\S]*?)\}/g;
  while ((m = ifRe.exec(raw)) !== null) {
    interfaces.push({ name: m[1], body: m[2].trim() });
  }
  return { helpers, interfaces };
}

function extractTier2Tokens(root) {
  const raw = readFileSync(join(root, 'packages/css/tokens/tokens.css'), 'utf8');
  const darkIdx = raw.indexOf('[data-theme="dark"]');
  const rootChunk = darkIdx >= 0 ? raw.slice(0, darkIdx) : raw;
  const rootBodyMatch = rootChunk.match(/:root\s*\{([\s\S]*)\}/);
  const body = rootBodyMatch ? rootBodyMatch[1] : rootChunk;

  const groups = [];
  let currentGroup = { title: 'General', tokens: [] };
  const pushGroup = (title) => {
    if (currentGroup.tokens.length > 0) groups.push(currentGroup);
    currentGroup = { title, tokens: [] };
  };

  let pendingComment = '';
  let i = 0;
  while (i < body.length) {
    // Skip whitespace
    if (/\s/.test(body[i])) {
      i++;
      continue;
    }
    // Block comment
    if (body[i] === '/' && body[i + 1] === '*') {
      const end = body.indexOf('*/', i + 2);
      if (end < 0) break;
      const commentRaw = body.slice(i + 2, end).trim();
      i = end + 2;

      const sectionMatch = commentRaw.match(/^---\s*(.+?)\s*---/);
      if (sectionMatch) {
        pushGroup(sectionMatch[1].trim());
        pendingComment = '';
      } else if (/^={4,}/.test(commentRaw)) {
        const headingLine = commentRaw
          .split('\n')
          .map((l) => l.trim())
          .find((l) => l && !/^=+$/.test(l));
        if (headingLine && /METRICS & TYPOGRAPHY/i.test(headingLine)) {
          pushGroup('Font families');
        }
        pendingComment = '';
      } else {
        const clean = commentRaw.replace(/\s+/g, ' ').trim();
        if (/^(Motion|Layering|Canonical pseudo-element)/i.test(clean)) {
          const title = clean.split(/[—:]/)[0].trim();
          pushGroup(title);
          pendingComment = '';
        } else {
          pendingComment = clean;
        }
      }
      continue;
    }
    // CSS custom property declaration
    if (body[i] === '-' && body[i + 1] === '-') {
      const colon = body.indexOf(':', i);
      const semi = body.indexOf(';', colon);
      if (colon < 0 || semi < 0) break;
      const name = body.slice(i, colon).trim();
      const value = body.slice(colon + 1, semi).replace(/\s+/g, ' ').trim();
      i = semi + 1;

      if (name.startsWith('--eevenkoto-space-') && currentGroup.title !== 'Spacing') {
        pushGroup('Spacing');
      } else if (name.startsWith('--eevenkoto-radius-') && currentGroup.title !== 'Radius') {
        pushGroup('Radius');
      } else if (name.startsWith('--eevenkoto-line-width-') && currentGroup.title !== 'Line widths') {
        pushGroup('Line widths');
      } else if (name.startsWith('--eevenkoto-line-height-') && currentGroup.title !== 'Line heights') {
        pushGroup('Line heights');
      }

      // Never print Tier 1 hue primitives or raw rem-ladder steps as consumer values
      let displayNote = pendingComment;
      if (!displayNote) {
        if (name.startsWith('--eevenkoto-icon-mask-')) {
          displayNote = '16×16 engraved chevron SVG mask for CSS `mask-image`';
        } else if (
          !/var\(\s*--eevenkoto-(?:color|font-size)-/.test(value) &&
          !value.startsWith('color-mix(')
        ) {
          displayNote = `\`${value}\``;
        } else if (name.startsWith('--eevenkoto-color-control-destructive-')) {
          displayNote = 'Token-only destructive role (no destructive Button variant yet)';
        } else if (name.startsWith('--eevenkoto-font-size-')) {
          displayNote = 'Semantic Tier 2 type size role';
        } else {
          displayNote = 'Semantic Tier 2 color token (auto-remaps in dark mode)';
        }
      }
      currentGroup.tokens.push({ name, note: displayNote });
      pendingComment = '';
      continue;
    }
    i++;
  }
  if (currentGroup.tokens.length > 0) groups.push(currentGroup);
  return groups;
}

function collectComponents(root, cssGraph, astroSlots, vueSlots, coreExports) {
  const dirs = [
    join(root, 'apps/storybook/src/core'),
    join(root, 'apps/storybook/src/domain'),
  ];
  const files = dirs
    .flatMap((d) => walkFiles(d, '.mdx'))
    .filter((p) => !SKIP_COMPONENT_MDX.has(basename(p)))
    .sort();

  const components = [];
  const docIdToComp = new Map();

  for (const abs of files) {
    const rel = relative(root, abs).replace(/\\/g, '/');
    const parts = rel.split('/'); // apps/storybook/src/<layer>/<tier>/<Comp>/<Comp>.mdx
    const layer = parts[3];
    const tier = parts[4];
    const compName = basename(abs, '.mdx');
    const raw = readFileSync(abs, 'utf8');
    const storyPath = storybookDocsPath(root, abs, raw);
    const docId = storyPath.replace(/^\/\?path=\/docs\//, '');
    const mdRaw = mdxToMarkdown(raw, { bulletCallouts: true });
    const title = (mdRaw.match(/^#\s+(.+)$/m) || [])[1]?.trim() || compName;
    const slug = slugifyAnchor(title);

    const cssSpec = COMP_HOST_CSS_OVERRIDES[compName] ?? `@eevenkoto/css/${toKebab(compName)}.css`;
    const autoImports = cssGraph.directAutoImports(cssSpec);

    const coExports = COMP_CO_EXPORTS[compName] ?? [];
    const entry = {
      abs,
      rel,
      raw,
      layer,
      tier,
      compName,
      coExports,
      allNames: [compName, ...coExports],
      title,
      slug,
      docId,
      cssSpec,
      autoImports,
      astroSlots: astroSlots.get(compName) ?? [],
      vueSlots: vueSlots.get(compName) ?? [],
      coreInfo: coreExports.get(compName) ?? { helpers: [], types: [] },
    };
    components.push(entry);
    docIdToComp.set(docId, entry);
  }

  // Sort by TIER_ORDER, then alphabetically by compName
  const orderIndex = new Map(TIER_ORDER.map((t, idx) => [`${t.layer}/${t.tier}`, idx]));
  components.sort((a, b) => {
    const oa = orderIndex.get(`${a.layer}/${a.tier}`) ?? 99;
    const ob = orderIndex.get(`${b.layer}/${b.tier}`) ?? 99;
    if (oa !== ob) return oa - ob;
    return a.compName.localeCompare(b.compName);
  });

  return { components, docIdToComp };
}

function makeOfflineLinkRewriter(docIdToComp, { currentDoc, hasTokensDoc, componentDocFile }) {
  const FOUNDATION_TARGETS = {
    'foundations-composition-recipes--docs': { doc: 'recipes', anchor: 'composition-recipes' },
    'foundations-class-entry-recipe--docs': { doc: 'recipes', anchor: 'class-entry-recipe' },
    'foundations-print-columns--docs': { doc: 'recipes', anchor: 'print-columns' },
    'foundations-decisions--docs': { doc: 'recipes', anchor: 'decisions' },
    'foundations-glossary--docs': { doc: 'recipes', anchor: 'glossary' },
    'foundations-tokens--docs': { doc: 'tokens', anchor: '' },
    'foundations-typography--docs': { doc: 'tokens', anchor: 'typography' },
    'foundations-minimum-class-defaults--docs': { doc: 'tokens', anchor: 'minimum-class-defaults' },
  };

  return (label, docId, hash) => {
    const comp = docIdToComp.get(docId);
    if (comp) {
      if (currentDoc === 'components') {
        return `[${label}](#${comp.slug})`;
      }
      return `[${label}](./${componentDocFile}#${comp.slug})`;
    }
    const foundation = FOUNDATION_TARGETS[docId];
    if (foundation) {
      const targetAnchor = hash || foundation.anchor;
      if (foundation.doc === 'tokens' && !hasTokensDoc) {
        return `**${label}** (\`@eevenkoto/css/docs/tokens.md\`)`;
      }
      if (foundation.doc === currentDoc) {
        return targetAnchor ? `[${label}](#${targetAnchor})` : `**${label}**`;
      }
      const file = foundation.doc === 'recipes' ? './recipes.md' : './tokens.md';
      return targetAnchor ? `[${label}](${file}#${targetAnchor})` : `[${label}](${file})`;
    }
    return `**${label}**`;
  };
}

function buildQuickChooser(pkgKind) {
  const ref = (name) => {
    if (pkgKind === 'html') return `\`render${name}\``;
    if (pkgKind === 'css') return `\`${toKebab(name)}.css\``;
    if (pkgKind === 'core') return `\`${name}Props\``;
    return `\`${name}\``;
  };
  return [
    '## Before building custom UI — quick component chooser',
    '',
    'Check this map before writing page-local CSS or ad-hoc wrappers:',
    '',
    '| Need | Use | CSS sheet(s) |',
    '| --- | --- | --- |',
    `| In-page action (\`<button>\`) | ${ref('Button')} | \`@eevenkoto/css/button.css\` (+ \`icon.css\` if \`icon\`) |`,
    `| Prominent URL CTA or action link (\`<a href>\`) | ${ref('LinkButton')} (never \`href\` on Button) | \`@eevenkoto/css/link-button.css\` (+ \`icon.css\` if \`icon\`) |`,
    `| Inline term / rules cross-reference in prose | ${ref('InlineRef')} / ${ref('EntityRef')} | \`@eevenkoto/css/inline-ref.css\` / \`entity-ref.css\` |`,
    `| Standalone sectioned content card (Calling Card) | ${ref('Card')} (\`surface\`, \`featured\`, \`current\`, \`layout="split"\`, \`eyebrow\`, \`titleSize\`) | \`@eevenkoto/css/card.css\` |`,
    `| Nested tray or prose box inside a Card / Disclosure / Workshop | ${ref('Panel')} (single hairline — never nest Cards) | \`@eevenkoto/css/panel.css\` |`,
    `| Thin portable bordered box (table/chart wrapper) | ${ref('Frame')} | \`@eevenkoto/css/frame.css\` |`,
    `| Status / warning / info banner | ${ref('Notice')} (never Card) | \`@eevenkoto/css/notice.css\` + \`icon.css\` |`,
    `| Transient feedback toast | ${ref('Toast')} (+ \`@eevenkoto/html/dom\` \`showToast\`) | \`@eevenkoto/css/toast.css\` + \`icon.css\` |`,
    `| Compact status stamp / readiness pip | ${ref('Badge')} / ${ref('StatusDot')} | \`@eevenkoto/css/badge.css\` / \`status-dot.css\` |`,
    `| Emphasized stat tile / attribute box (no custom left-bar!) | ${ref('PropertyList')} \`layout="cards"\` + \`emphasized\` / \`span: 'full'\` | \`@eevenkoto/css/property.css\` |`,
    `| Label/value metadata rows or grid | ${ref('PropertyList')} (\`inline\` / \`divided\` / \`grid\` / \`cards\` / \`stacked\`) | \`@eevenkoto/css/property.css\` |`,
    `| Static wrapping tag or swatch rows (non-interactive) | ${ref('List')} \`layout="tiles"\` + \`swatchColor\` (not Chip/Badge) | \`@eevenkoto/css/list.css\` |`,
    `| Clickable color-role trigger (opens a picker Panel) | ${ref('SwatchButton')} + ${ref('Panel')} | \`@eevenkoto/css/swatch-button.css\` + \`panel.css\` |`,
    `| Toggleable filter / palette swatch options | ${ref('ChipGroup')} (\`single\` / \`multiple\` / \`action\`, \`swatchColor\`) | \`@eevenkoto/css/chip-group.css\` |`,
    `| Dense entity index grid | ${ref('Catalog')} + ${ref('CatalogTile')} (not Card) | \`@eevenkoto/css/catalog.css\` |`,
    `| 2-column generator workbench or inline generator card | ${ref('Workshop')} (\`split\` / \`inline\`, \`width="wide"\`, \`toolbar\`, \`footer\`) | \`@eevenkoto/css/workshop.css\` |`,
    `| Preset selector bar inside a Workshop | ${ref('Field')} \`orientation="horizontal"\` + ${ref('Select')} + ${ref('Button')} | \`field.css\` + \`select.css\` + \`icon.css\` + \`button.css\` |`,
    `| Form row with visible label, hint, and error | ${ref('Field')} wrapping ${ref('Input')} / ${ref('Select')} | \`field.css\` + control sheet |`,
    `| Choice cards / multi-select / single-select / counter / mode toggle | ${ref('CheckboxGroup')} / ${ref('RadioGroup')} / ${ref('Stepper')} / ${ref('SegmentedControl')} | own sheet + companion (\`checkbox.css\` / \`radio.css\` / \`button.css\`) |`,
    `| Expandable section (\`<details>\`) | ${ref('Disclosure')} (\`card\` / \`subtle\` / \`flush\`, \`size="sm"\\|"md"\`) | \`@eevenkoto/css/disclosure.css\` |`,
    `| Long-form prose & vertical rhythm | ${ref('Prose')} + ${ref('Flow')} (\`.eevenkoto-prose.eevenkoto-flow\`) | \`@eevenkoto/css/prose.css\` + \`flow.css\` |`,
    `| Scrollable framed data table | ${ref('TableShell')} + ${ref('Table')} | \`table-shell.css\` + \`frame.css\` + \`scroll.css\` + \`table.css\` |`,
    `| Creature / Spell / Weapon-Armor / NPC / Paywall / Read-aloud | ${ref('Statblock')} / ${ref('Spellblock')} / ${ref('EquipmentBlock')} / ${ref('NpcCard')} / ${ref('ContentGate')} / ${ref('ReadAloudBox')} | own sheet + companion sheets (see component docs) |`,
    `| Interactive atlas / pan-zoom map lightbox, floating rail & map pins | ${ref('MapExplorer')} + ${ref('MapRail')} + ${ref('MapPin')} + ${ref('MapFrame')} | \`map-explorer.css\` + \`map-rail.css\` + \`map-pin.css\` + \`map-frame.css\` |`,
    `| Player class page / Account banner / Readiness legend / Adventure meta | **Composition recipes** (see \`./docs/recipes.md\`) | composed from existing sheets |`,
    `| Dialog, Tabs, Pager, Date picker, AppShell / Sidebar | **Out of scope** (app-owned; use \`--eevenkoto-z-*\` & \`--eevenkoto-color-depth-scrim\`) | \`@eevenkoto/css/styles.css\` |`,
  ].join('\n');
}

function buildCoreRulesSection(pkgKind, domHelpers) {
  const lines = [
    '## Core consumer rules',
    '',
    '1. **Zero bundled CSS — import explicitly:** Import `@eevenkoto/css/styles.css` once globally, then import each component\'s flat sheet (`@eevenkoto/css/<name>.css`) plus any non-auto-imported companion sheets listed per component.',
    '2. **Theming & dark mode:** Set `data-theme="light"` (default) or `data-theme="dark"` on `<html>`, or `data-surface-mode="dark"` on a local dark container. All Tier 2 semantic color tokens remap automatically — never write manual dark-mode token patches.',
    '3. **Tokens (Consume / Never):**',
    '   - **Consume** Tier 2 semantic colors (`--eevenkoto-color-surface-*`, `content-*`, `boundary-*`, `depth-*`, `control-*`, `feedback-*`, `form-input-*`, `link-*`) and single-tier metrics (`--eevenkoto-space-*`, `--eevenkoto-font-size-heading-*` / `body-*` / `control-*` / `caption`, `--eevenkoto-font-weight-*`, `--eevenkoto-line-height-*`, `--eevenkoto-radius-*`, `--eevenkoto-line-width-*`, `--eevenkoto-duration-*`, `--eevenkoto-ease-*`, `--eevenkoto-z-*`).',
    '   - **Customize components** only via public `--eevenkoto-<component>-*` override variables.',
    '   - **Never** reference Tier 1 hue primitives (`turquoise-*`, `parchment-*`, `obsidian-*`, `gold-*`, `green-*`, `orange-*`, `crimson-*`, `purple-*`), rem ladder steps (`--eevenkoto-font-size-xs`…`3xl`), private `--_eevenkoto-*` bridges, `opacity` for disabled UI, global `text-box-trim`, raw `z-index` numbers, or raw hex/oklch in app chrome.',
    '4. **Visual form language (1920s clubs, jazz & letterpress print):** Avoid generic rounded SaaS boxes, `9999px` status pills, and directional left accent stripes (`border-inline-start`). Interactive plates use `corner-shape: scoop`; feedback (`Notice`, `Badge`) uses sharp `0px` Playbill/Stamp rules; Calling Cards (`Card`, `TierCard`, `NpcCard`, `ContentGate`, `TooltipCard`) use `0px` guillotine trim + inner passe-partout + non-directional `featured`/`current` frames; nested trays use `Panel`; emphasized rows use symmetrical brass `PropertyList` `emphasized` rules.',
    '5. **Locale as data:** APIs and prop names are English; pass Finnish (or any locale) strings as props — including accessible label overrides (`scoreLabel`, `modifierLabel`, `saveLabel`, `proficientLabel`, `lockedLabel`, etc.).',
  ];

  if (pkgKind === 'astro') {
    lines.push(
      '6. **Astro usage:** Import components from `@eevenkoto/astro`. Components accept native `<slot />` + named slots (`header`, `headerActions`, `footer`, `icon`, `badge`, `action`, `actions`, `caption`, `summaryLead`, `summaryMeta`, `controls`, `toolbar`, `preview`) and sanitized `*Html` props for Markdown/rehype pipelines.',
    );
  } else if (pkgKind === 'react') {
    lines.push(
      '6. **React usage:** Import components from `@eevenkoto/react`. Wrappers (`Flow`, `Prose`, `Frame`, `Scroll`, `TableShell`, `Card`, `Panel`, `Workshop`, …) accept `children` and ReactNode slot props (`header`, `headerActions`, `footer`, `actions`, `controls`, `preview`, …). Compose bare-tag prose with rhythm via `<Prose className="eevenkoto-flow">`.',
    );
  } else if (pkgKind === 'vue') {
    lines.push(
      '6. **Vue usage:** Import components from `@eevenkoto/vue` (Vue ^3.5). Wrappers use the default slot and named slots (`#header`, `#headerActions`, `#footer`, `#actions`, `#controls`, `#preview`, …). CamelCase props can be passed as kebab-case in templates (`typeLine` → `type-line`).',
    );
  } else if (pkgKind === 'html') {
    const domList = domHelpers.helpers.map((h) => `\`${h.name}\``).join(', ');
    lines.push(
      `6. **HTML usage:** Import \`render*\` string renderers from \`@eevenkoto/html\` (\`content\` string prop for wrappers) and tree-shakeable SSR-safe client DOM sync helpers (${domList}) from \`@eevenkoto/html/dom\`.`,
    );
  } else if (pkgKind === 'css') {
    lines.push(
      '6. **CSS minimum-class defaults:** Every `.eevenkoto-<block>` host class renders its documented default without modifier classes. Bare HTML tags (`h1`–`h6`, `p`, `ul`, `ol`, `li`, `hr`, `blockquote`, `dl`, `a`) are styled only inside `.eevenkoto-prose` (compose with `.eevenkoto-flow` for vertical rhythm).',
    );
  } else if (pkgKind === 'core') {
    lines.push(
      '6. **Core usage:** Pure TypeScript prop types, `*ClassNames()` BEM helpers, and icon glyph tokens (`ICON_NAMES`, `BUTTON_ICON_NAMES`, `iconPaths`) with zero DOM or CSS runtime. Most apps consume this indirectly through `@eevenkoto/html`, `@eevenkoto/react`, `@eevenkoto/vue`, or `@eevenkoto/astro`.',
    );
  }

  return lines.join('\n');
}

function trimSummaryLine(raw, maxLen = 190) {
  // Strip inline links so llms.txt directory stays compact and never has broken relative paths
  const plain = raw.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\s+/g, ' ').trim();
  // Take first sentence without splitting on abbreviations like e.g. / i.e. / etc.
  const sentMatch = plain.match(/^.+?(?<!\be\.g|\bi\.e|\betc|\bvs)[.!?](?=\s|$)/);
  let out = sentMatch ? sentMatch[0] : plain;
  if (out.length <= maxLen) return out;
  // Truncate cleanly at a word boundary outside backticks
  let cut = out.slice(0, maxLen);
  const lastSpace = cut.lastIndexOf(' ');
  if (lastSpace > 80) cut = cut.slice(0, lastSpace);
  // If we cut inside an odd number of backticks, back up to before the opening backtick
  const ticks = (cut.match(/`/g) || []).length;
  if (ticks % 2 === 1) {
    const lastTick = cut.lastIndexOf('`');
    if (lastTick > 40) cut = cut.slice(0, lastTick).replace(/[\s(,:;-]+$/, '');
  }
  return `${cut.replace(/[\s(,:;-]+$/, '')}…`;
}

function buildComponentDirectory(components, pkgKind, docIdToComp, totalComponents) {
  const componentDocFile = pkgKind === 'core' ? './docs/api.md' : './docs/components.md';
  const rewriter = makeOfflineLinkRewriter(docIdToComp, {
    currentDoc: 'llms',
    hasTokensDoc: pkgKind === 'css',
    componentDocFile: pkgKind === 'core' ? 'docs/api.md' : 'docs/components.md',
  });

  const out = [`## Component directory (all ${totalComponents} components)`, ''];
  for (const group of TIER_ORDER) {
    const items = components.filter((c) => c.layer === group.layer && c.tier === group.tier);
    if (items.length === 0) continue;
    out.push(`### ${group.label}`, '');
    for (const comp of items) {
      const md = mdxToMarkdown(comp.raw, { bulletCallouts: false, rewriteStorybookLink: rewriter });
      const summary = trimSummaryLine(extractIntroSummary(md));

      const labelNames = comp.allNames
        .map((n) => (pkgKind === 'html' ? `render${n}` : n))
        .join(' / ');
      out.push(`- [${labelNames}](${componentDocFile}#${comp.slug}) (\`${comp.cssSpec}\`) — ${summary}`);
    }
    out.push('');
  }
  return out.join('\n').trim();
}

function buildPackageLlmsTxt({
  pkgName,
  pkgKind,
  version,
  components,
  docIdToComp,
  iconTokens,
  domHelpers,
  totalComponents,
}) {
  const docsLinks = [];
  if (pkgKind === 'css') {
    docsLinks.push(
      '- [docs/tokens.md](./docs/tokens.md) — Complete Tier 2 semantic colors & metrics catalog, typography scale, dark mode, and minimum-class defaults',
      `- [docs/components.md](./docs/components.md) — All ${totalComponents} components: BEM host markup, required/auto-imported CSS sheets, When/Do/Don't, comparisons, and public \`--eevenkoto-<component>-*\` override tokens`,
      '- [docs/recipes.md](./docs/recipes.md) — Composition recipes (status banner, readiness legend, adventure meta, highlight tiles, swatch picker, class entry), print columns, scope decisions, and glossary',
    );
  } else if (pkgKind === 'core') {
    docsLinks.push(
      `- [docs/api.md](./docs/api.md) — Complete \`*ClassNames()\` helper map, prop contracts across all ${totalComponents} components, and all ${iconTokens.iconNames.length} \`ICON_NAMES\` / ${iconTokens.buttonIconNames.length} \`BUTTON_ICON_NAMES\` glyph tokens`,
      '- [docs/recipes.md](./docs/recipes.md) — Composition recipes, class entry recipe, print columns, scope decisions, and canonical vocabulary (visible-string prop rules)',
      '- Companion CSS package (if installed): `../css/llms.txt` and `../css/docs/tokens.md`',
    );
  } else {
    const fwLabel = {
      html: 'HTML `render*` snippets + `@eevenkoto/html/dom` sync helpers',
      react: 'React TSX snippets + children/slot props',
      vue: 'Vue SFC snippets + named `#slot` maps',
      astro: 'Astro `.astro` snippets + native named `slot` maps',
    }[pkgKind];
    docsLinks.push(
      `- [docs/components.md](./docs/components.md) — All ${totalComponents} components: ${fwLabel}, required CSS imports, props, When/Do/Don't, comparisons, and public \`--eevenkoto-<component>-*\` CSS override tokens`,
      '- [docs/recipes.md](./docs/recipes.md) — Composition recipes (patterns intentionally NOT shipped as components), class entry recipe, print columns, scope decisions, and canonical vocabulary',
      '- Companion CSS package (if installed): `../css/llms.txt` and `../css/docs/tokens.md`',
    );
  }

  const parts = [
    `# ${pkgName} — Consumer & Agent Guide (v${version})`,
    '',
    '> Offline usage instructions shipped directly inside this npm package. Do not hand-edit — generated from the Eevenkoto DS sources of truth (`npm run generate:llms`).',
    '',
    '## Bundled documentation in this package',
    '',
    ...docsLinks,
    '',
    buildCoreRulesSection(pkgKind, domHelpers),
    '',
  ];

  if (pkgKind === 'core') {
    parts.push(
      '## Icon glyph tokens',
      '',
      `- \`ICON_NAMES\` (${iconTokens.iconNames.length}): ${iconTokens.iconNames.map((n) => `\`${n}\``).join(', ')}`,
      `- \`BUTTON_ICON_NAMES\` (${iconTokens.buttonIconNames.length}): excludes directional chevrons (\`chevron-down\`, \`chevron-right\`, \`chevron-left\`, \`chevron-up\`).`,
      '',
    );
  }

  parts.push(
    buildQuickChooser(pkgKind),
    '',
    buildComponentDirectory(components, pkgKind, docIdToComp, totalComponents),
    '',
  );

  return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function buildFrameworkComponentsDoc({
  pkgName,
  pkgKind,
  version,
  components,
  docIdToComp,
  domHelpers,
  totalComponents,
}) {
  const rewriter = makeOfflineLinkRewriter(docIdToComp, {
    currentDoc: 'components',
    hasTokensDoc: pkgKind === 'css',
    componentDocFile: 'components.md',
  });

  const langForKind = {
    html: 'ts',
    react: 'tsx',
    vue: 'vue',
    astro: 'astro',
  }[pkgKind];

  const introByKind = {
    css: `CSS-only and bare-HTML reference for all ${totalComponents} components: host stylesheets, auto-imported sheets, companion CSS notes, canonical HTML markup, usage guidance, and public \`--eevenkoto-<component>-*\` override tokens.`,
    html: `Vanilla HTML reference (\`render*\` functions) for all ${totalComponents} components plus \`@eevenkoto/html/dom\` client sync helpers. Import \`@eevenkoto/css/styles.css\` once globally plus the component sheets shown in each snippet.`,
    react: `React component reference for all ${totalComponents} components (\`@eevenkoto/react\`). Import \`@eevenkoto/css/styles.css\` once globally plus the component sheets shown in each snippet.`,
    vue: `Vue 3.5+ component reference for all ${totalComponents} components (\`@eevenkoto/vue\`). Import \`@eevenkoto/css/styles.css\` once globally plus the component sheets shown in each snippet.`,
    astro: `Astro component reference for all ${totalComponents} components (\`@eevenkoto/astro\`). Import \`@eevenkoto/css/styles.css\` once globally plus the component sheets shown in each snippet.`,
  }[pkgKind];

  const parts = [
    `# ${pkgName} — Component Reference (v${version})`,
    '',
    `> Offline reference shipped inside \`${pkgName}\`. Start with [llms.txt](../llms.txt) for rules and the quick chooser, and see [recipes.md](./recipes.md) for composition recipes.`,
    '',
    introByKind,
    '',
  ];

  for (const comp of components) {
    const md = cleanOfflineLinks(
      mdxToMarkdown(comp.raw, {
        bulletCallouts: true,
        rewriteStorybookLink: rewriter,
      }),
      { selfSlug: comp.slug },
    );
    const tierLabel = `${comp.layer === 'core' ? 'Core' : 'Domain'} · ${comp.tier.slice(0, -1).replace(/^./, (c) => c.toUpperCase())}`;
    const intro = extractIntroSummary(md);
    const why = extractFullSection(md, 'Why to use');
    const when = extractFullSection(md, 'When to use');
    const comparisons = extractComparisonSections(md);
    const fwData = extractFrameworkData(md);
    const apiSection = extractFullSection(md, 'API reference');
    const apiTables = extractApiTables(apiSection, { headingLevel: 4 });
    const stylesheetNote = extractStylesheetNote(apiSection);
    const overrideTokens = extractSubSection(md, 'Public CSS override tokens');
    const htmlExample = extractFirstHtmlBlock(md);

    const exportNames = comp.allNames.map((n) => (pkgKind === 'html' ? `render${n}` : n));

    parts.push(`## ${comp.title}`, '');

    const metaBits = [
      `**Layer:** ${tierLabel}`,
      pkgKind !== 'css' ? `**Exports:** ${exportNames.map((n) => `\`${n}\``).join(', ')}` : '',
      `**CSS:** \`${comp.cssSpec}\``,
      comp.autoImports.length > 0
        ? `**Auto-imports CSS:** ${comp.autoImports.map((s) => `\`${s}\``).join(', ')}`
        : '',
    ].filter(Boolean);
    parts.push(metaBits.join(' · '), '');

    if (pkgKind === 'astro' && comp.astroSlots.length > 0) {
      parts.push(`**Astro slots:** ${comp.astroSlots.map((s) => `\`${s}\``).join(', ')}`, '');
    } else if (pkgKind === 'vue' && comp.vueSlots.length > 0) {
      parts.push(`**Vue slots:** ${comp.vueSlots.map((s) => `\`#${s}\``).join(', ')}`, '');
    }

    if (intro) parts.push(intro, '');
    if (why) parts.push('### Why to use', '', why, '');
    if (when) parts.push('### When to use', '', when, '');

    for (const cmp of comparisons) {
      parts.push(`### ${cmp.heading}`, '', cmp.body, '');
    }

    if (pkgKind === 'css') {
      if (fwData.notes) parts.push(fwData.notes, '');
      if (stylesheetNote) parts.push(stylesheetNote, '');
      if (htmlExample) {
        parts.push('### Reference HTML', '', htmlExample, '');
      }
    } else {
      const snippets = fwData.snippets[langForKind] ?? [];
      if (snippets.length > 0 || fwData.notes || stylesheetNote) {
        parts.push('### Usage', '');
        if (fwData.notes) parts.push(fwData.notes, '');
        if (stylesheetNote) parts.push(stylesheetNote, '');
        for (const snippet of snippets) {
          parts.push(snippet, '');
        }
      }
    }

    if (apiTables && pkgKind !== 'css') {
      parts.push('### Props', '', apiTables, '');
    }

    if (overrideTokens) {
      parts.push('### Public CSS override tokens', '', overrideTokens, '');
    }

    parts.push('---', '');
  }

  if (pkgKind === 'html' && domHelpers.helpers.length > 0) {
    parts.push(
      '## Client DOM sync helpers (`@eevenkoto/html/dom`)',
      '',
      'Tree-shakeable, SSR-safe helpers for synchronizing rendered Eevenkoto controls in client-side scripts without re-implementing BEM class or ARIA state toggles:',
      '',
      '| Helper | Signature | Purpose |',
      '| --- | --- | --- |',
      ...domHelpers.helpers.map(
        (h) => `| \`${h.name}\` | \`(${h.params}) => ${h.ret}\` | ${h.doc} |`,
      ),
      '',
      '```ts',
      "import { showToast, hideToast, syncChipGroup, syncStepper, updateChoiceDescription } from '@eevenkoto/html/dom';",
      '',
      "const toast = document.querySelector<HTMLElement>('.eevenkoto-toast');",
      "showToast(toast, { text: 'Tallennettu', intent: 'success', durationMs: 2500 });",
      'hideToast(toast);',
      '',
      "const chips = document.querySelector<HTMLElement>('.eevenkoto-chip-group');",
      "syncChipGroup(chips, { value: 'dark', disabledValues: ['locked'] });",
      '',
      "const stepper = document.querySelector<HTMLElement>('.eevenkoto-stepper');",
      'syncStepper(stepper, { value: 3, min: 1, max: 6 });',
      '',
      "const radio = document.querySelector<HTMLElement>('.eevenkoto-radio');",
      "updateChoiceDescription(radio, 'Päivitetty kuvaus');",
      '```',
      '',
    );
  }

  return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function buildCoreApiDoc({ version, components, docIdToComp, iconTokens }) {
  const rewriter = makeOfflineLinkRewriter(docIdToComp, {
    currentDoc: 'components',
    hasTokensDoc: false,
    componentDocFile: 'api.md',
  });

  const parts = [
    `# @eevenkoto/core — API & Contract Reference (v${version})`,
    '',
    '> Offline API reference shipped inside `@eevenkoto/core`. Start with [llms.txt](../llms.txt) for rules and the quick chooser, and see [recipes.md](./recipes.md) for composition recipes and vocabulary.',
    '',
    '## Icon glyph tokens',
    '',
    'Icon paths are single-tier data tokens exported from `@eevenkoto/core` (`ICON_NAMES`, `BUTTON_ICON_NAMES`, `iconPaths`). Do not embed ad-hoc SVG path strings in components.',
    '',
    `- **\`ICON_NAMES\` (${iconTokens.iconNames.length} glyphs):** ${iconTokens.iconNames.map((n) => `\`${n}\``).join(', ')}`,
    `- **\`BUTTON_ICON_NAMES\` (${iconTokens.buttonIconNames.length} glyphs):** ${iconTokens.buttonIconNames.map((n) => `\`${n}\``).join(', ')}`,
    '',
    '---',
    '',
  ];

  for (const comp of components) {
    const md = cleanOfflineLinks(
      mdxToMarkdown(comp.raw, {
        bulletCallouts: true,
        rewriteStorybookLink: rewriter,
      }),
      { selfSlug: comp.slug },
    );
    const tierLabel = `${comp.layer === 'core' ? 'Core' : 'Domain'} · ${comp.tier.slice(0, -1).replace(/^./, (c) => c.toUpperCase())}`;
    const intro = extractIntroSummary(md);
    const why = extractFullSection(md, 'Why to use');
    const when = extractFullSection(md, 'When to use');
    const comparisons = extractComparisonSections(md);
    const apiSection = extractFullSection(md, 'API reference');
    const apiTables = extractApiTables(apiSection, { headingLevel: 4 });

    parts.push(`## ${comp.title}`, '');

    const metaBits = [
      `**Layer:** ${tierLabel}`,
      `**CSS:** \`${comp.cssSpec}\``,
      comp.coreInfo.helpers.length > 0
        ? `**Helpers:** ${comp.coreInfo.helpers.map((h) => `\`${h}\``).join(', ')}`
        : '',
    ].filter(Boolean);
    parts.push(metaBits.join(' · '), '');

    if (comp.coreInfo.types.length > 0) {
      parts.push(`**Types:** ${comp.coreInfo.types.map((t) => `\`${t}\``).join(', ')}`, '');
    }

    if (intro) parts.push(intro, '');
    if (why) parts.push('### Why to use', '', why, '');
    if (when) parts.push('### When to use', '', when, '');
    for (const cmp of comparisons) {
      parts.push(`### ${cmp.heading}`, '', cmp.body, '');
    }
    if (apiTables) {
      parts.push('### Props', '', apiTables, '');
    }
    parts.push('---', '');
  }

  return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function cleanOfflineLinks(md, { selfSlug = '' } = {}) {
  let s = md
    .replace(/\[([^\]]+)\]\(\/AGENTS\.md\)/g, '**$1**')
    .replace(/\[([^\]]+)\]\(\/llms(?:-full)?\.txt\)/g, '[$1](../llms.txt)');
  if (selfSlug) {
    s = s.replace(/\[([^\]]+)\]\(#api-reference\)/g, `[$1](#${selfSlug})`);
  }
  return s;
}

function demoteHeadings(md, delta = 1) {
  const fences = [];
  let s = md.replace(/^([ \t]*`{3,})[\s\S]*?^[ \t]*\1/gm, (block) => {
    const token = `\u0000DFENCE_${fences.length}\u0000`;
    fences.push(block);
    return token;
  });
  s = s.replace(/^(#{1,6})(\s+)/gm, (_m, hashes, space) => {
    const next = Math.min(6, hashes.length + delta);
    return `${'#'.repeat(next)}${space}`;
  });
  return s.replace(/\u0000DFENCE_(\d+)\u0000/g, (_m, idx) => fences[Number(idx)]);
}

function buildRecipesDoc({ root, pkgName, pkgKind, version, docIdToComp }) {
  const rewriter = makeOfflineLinkRewriter(docIdToComp, {
    currentDoc: 'recipes',
    hasTokensDoc: pkgKind === 'css',
    componentDocFile: pkgKind === 'core' ? 'api.md' : 'components.md',
  });

  const sections = [
    'apps/storybook/src/foundations/composition-recipes.mdx',
    'apps/storybook/src/foundations/class-entry-recipe.mdx',
    'apps/storybook/src/foundations/print-columns.mdx',
    'apps/storybook/src/foundations/decisions.mdx',
    'apps/storybook/src/foundations/glossary.mdx',
  ];

  const parts = [
    `# ${pkgName} — Composition Recipes, Scope & Vocabulary (v${version})`,
    '',
    `> Offline patterns & decisions shipped inside \`${pkgName}\`. Start with [llms.txt](../llms.txt) for rules and the quick chooser.`,
    '',
  ];

  for (const relPath of sections) {
    const abs = join(root, relPath);
    if (!existsSync(abs)) continue;
    const raw = readFileSync(abs, 'utf8');
    const md = cleanOfflineLinks(
      mdxToMarkdown(raw, { bulletCallouts: true, rewriteStorybookLink: rewriter }),
    );
    parts.push(demoteHeadings(md, 1), '', '---', '');
  }

  return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function buildCssTokensDoc({ root, version, docIdToComp, iconTokens }) {
  const rewriter = makeOfflineLinkRewriter(docIdToComp, {
    currentDoc: 'tokens',
    hasTokensDoc: true,
    componentDocFile: 'components.md',
  });

  const groups = extractTier2Tokens(root);
  const parts = [
    `# @eevenkoto/css — Tokens, Typography & Minimum-Class Defaults (v${version})`,
    '',
    '> Offline token & typography guide shipped inside `@eevenkoto/css`. Start with [llms.txt](../llms.txt) for the quick chooser, [components.md](./components.md) for component stylesheets & override hooks, and [recipes.md](./recipes.md) for composition recipes.',
    '',
    '## Consume / never rules & theming',
    '',
    '- **Import once:** `import \'@eevenkoto/css/styles.css\';` (pulls Google Fonts Inter + Outfit and imports `@eevenkoto/css/tokens.css`).',
    '- **Dark mode:** Set `data-theme="dark"` on `<html>` (or `data-surface-mode="dark"` on a dark island container). Every Tier 2 color token below remaps automatically.',
    '- **Never import** `@eevenkoto/css/primitive-tokens.css` in app stylesheets. Never reference Tier 1 hue primitives (`--eevenkoto-color-turquoise-*`, `parchment-*`, `obsidian-*`, `gold-*`, `green-*`, `orange-*`, `crimson-*`, `purple-*`), Tier 1 rem ladder steps (`--eevenkoto-font-size-xs`…`3xl`), or private `--_eevenkoto-*` component bridges.',
    '',
    '## Tier 2 semantic tokens & single-tier metrics',
    '',
    'Every consumable custom property defined in `@eevenkoto/css/tokens.css`:',
    '',
  ];

  for (const group of groups) {
    parts.push(`### ${group.title}`, '', '| Token | Notes / Value |', '| --- | --- |');
    for (const tok of group.tokens) {
      parts.push(`| \`${tok.name}\` | ${tok.note} |`);
    }
    parts.push('');
  }

  parts.push(
    '## Icons',
    '',
    `Glyph inventory lives in \`@eevenkoto/core\` (\`ICON_NAMES\` / \`iconPaths\`): **${iconTokens.iconNames.length}** engraved 16×16 \`fill="currentColor"\` silhouettes (**${iconTokens.buttonIconNames.length}** in \`BUTTON_ICON_NAMES\`, excluding directional chevrons). For CSS \`mask-image\` disclosure indicators, \`--eevenkoto-icon-mask-chevron-right\` and \`--eevenkoto-icon-mask-chevron-down\` in \`@eevenkoto/css/tokens.css\` mirror the engraved chevron paths.`,
    '',
    `- **\`ICON_NAMES\`:** ${iconTokens.iconNames.map((n) => `\`${n}\``).join(', ')}`,
    '',
  );

  for (const relPath of [
    'apps/storybook/src/foundations/typography.mdx',
    'apps/storybook/src/foundations/minimum-class-defaults.mdx',
  ]) {
    const abs = join(root, relPath);
    if (!existsSync(abs)) continue;
    const raw = readFileSync(abs, 'utf8');
    const md = cleanOfflineLinks(
      mdxToMarkdown(raw, { bulletCallouts: true, rewriteStorybookLink: rewriter }),
    );
    parts.push('---', '', demoteHeadings(md, 1), '');
  }

  return parts.join('\n').replace(/\n{3,}/g, '\n\n').trim() + '\n';
}

function writeDocFile(root, relPath, contents) {
  const abs = join(root, relPath);
  mkdirSync(dirname(abs), { recursive: true });
  writeFileSync(abs, contents, 'utf8');
  console.log(`wrote ${relPath}`);
}

export function generatePackageDocs(root) {
  const cssGraph = loadCssImportGraph(root);
  const astroSlots = loadAstroSlots(root);
  const vueSlots = loadVueSlots(root);
  const coreExports = loadCoreExportsByComponent(root);
  const iconTokens = loadIconTokens(root);
  const domHelpers = loadHtmlDomHelpers(root);
  const { components, docIdToComp } = collectComponents(
    root,
    cssGraph,
    astroSlots,
    vueSlots,
    coreExports,
  );
  const totalComponents = components.reduce((sum, c) => sum + c.allNames.length, 0);

  const packages = [
    { dir: 'css', name: '@eevenkoto/css', kind: 'css' },
    { dir: 'core', name: '@eevenkoto/core', kind: 'core' },
    { dir: 'html', name: '@eevenkoto/html', kind: 'html' },
    { dir: 'react', name: '@eevenkoto/react', kind: 'react' },
    { dir: 'vue', name: '@eevenkoto/vue', kind: 'vue' },
    { dir: 'astro', name: '@eevenkoto/astro', kind: 'astro' },
  ];

  for (const pkg of packages) {
    const pkgJson = readPkgJson(root, pkg.dir);
    const version = pkgJson.version;

    writeDocFile(
      root,
      `packages/${pkg.dir}/llms.txt`,
      buildPackageLlmsTxt({
        pkgName: pkg.name,
        pkgKind: pkg.kind,
        version,
        components,
        docIdToComp,
        iconTokens,
        domHelpers,
        totalComponents,
      }),
    );

    writeDocFile(
      root,
      `packages/${pkg.dir}/docs/recipes.md`,
      buildRecipesDoc({
        root,
        pkgName: pkg.name,
        pkgKind: pkg.kind,
        version,
        docIdToComp,
      }),
    );

    if (pkg.kind === 'css') {
      writeDocFile(
        root,
        'packages/css/docs/tokens.md',
        buildCssTokensDoc({ root, version, docIdToComp, iconTokens }),
      );
      writeDocFile(
        root,
        'packages/css/docs/components.md',
        buildFrameworkComponentsDoc({
          pkgName: pkg.name,
          pkgKind: 'css',
          version,
          components,
          docIdToComp,
          domHelpers,
          totalComponents,
        }),
      );
    } else if (pkg.kind === 'core') {
      writeDocFile(
        root,
        'packages/core/docs/api.md',
        buildCoreApiDoc({
          version,
          components,
          docIdToComp,
          iconTokens,
        }),
      );
    } else {
      writeDocFile(
        root,
        `packages/${pkg.dir}/docs/components.md`,
        buildFrameworkComponentsDoc({
          pkgName: pkg.name,
          pkgKind: pkg.kind,
          version,
          components,
          docIdToComp,
          domHelpers,
          totalComponents,
        }),
      );
    }
  }
}
