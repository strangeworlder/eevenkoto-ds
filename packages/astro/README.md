# `@eevenkoto/astro`

Official **Astro** component wrappers for the Eevenkoto design system (`^4.0.0 || ^5.0.0 || ^6.0.0 || ^7.0.0`), mirroring `@eevenkoto/core` and `@eevenkoto/html` 1:1 with native Astro `<slot />` composition.

Pair with **`@eevenkoto/css`** — components ship **zero bundled CSS**.

## Install

```bash
npm install @eevenkoto/astro @eevenkoto/css
```

## Usage

Import `@eevenkoto/css/styles.css` plus the component stylesheets you need in your Astro layout or page, then import components from `@eevenkoto/astro`:

```astro
---
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/card.css';
import '@eevenkoto/css/button.css';
import '@eevenkoto/css/icon.css';
import { Card, Button } from '@eevenkoto/astro';
---

<Card title="Aavevalo">
  <p>Luo haalea lyhty pimeään käytävään.</p>
  <Button slot="footer" variant="secondary" icon="copy" label="Kopioi" />
</Card>
```

### Named slots & pre-rendered inline HTML

Components accept both native Astro slots (`default`, `header`, `headerActions`, `footer`, `icon`, `badge`, `action`, `actions`, `caption`, `summaryLead`, `summaryMeta`, `controls`, `toolbar`, `preview`) and sanitized `*Html` props (`nameHtml`, `titleHtml`, `leadHtml`, `roleHtml`, `captionHtml`, `bodyHtml`, `descriptionHtml`, `valueHtml`, `paragraphsHtml`, `flavorHtml`, `typeLineHtml`, `svgHtml`) for Markdown/rehype build pipelines that pre-render `EntityRef` / `InlineRef` links.

### Recursive `<Menu>` & `attributes`

`<Menu>` supports arbitrary-depth `MenuGroupEntry` nesting via `<Astro.self />` and forwards `attributes?: Record<string, string | boolean | undefined>` (`data-*`, `aria-*`, etc.) onto rendered menu controls and `<details>` branches for client-side tree filtering.

### Core

- Atoms: `Avatar`, `Badge`, `Button`, `Caption`, `Checkbox`, `Chip`, `Divider`, `Frame`, `Heading`, `Icon`, `Image`, `InlineRef`, `Input`, `LinkButton`, `ListItem`, `Paragraph`, `Popover`, `ProgressBar`, `Property`, `Radio`, `Scroll`, `Select`, `Stat`, `StatusDot`, `Swatch`, `TableCell`, `Toast`
- Molecules: `Card`, `Catalog`, `CatalogTile`, `CheckboxGroup`, `ChipGroup`, `Disclosure`, `Field`, `FloatingBanner`, `Flow`, `List`, `Menu`, `Notice`, `Panel`, `PropertyList`, `Prose`, `RadioGroup`, `SectionHeader`, `SegmentedControl`, `Stepper`, `SwatchButton`, `Table`, `TableOfContents`, `TooltipCard`
- Organisms: `AccountMenu`, `TableShell`, `TierCard`, `Workshop`

### Domain

- Atoms: `AbilityName`, `EntityRef`, `MapPin`
- Molecules: `AbilityScore`, `ContentTable`, `DocumentHeader`, `EntityPreview`, `LicenseBar`, `MapFrame`, `MapRail`, `NpcCard`, `ReadAloudBox`, `StatblockFeature`, `StatblockSection`
- Organisms: `AbilityScoreGroup`, `ContentGate`, `EquipmentBlock`, `EquipmentWorkshop`, `MapExplorer`, `NpcCardGrid`, `Spellblock`, `Statblock`

`EquipmentBlock` (like `Statblock` and `Spellblock`) composes companion stylesheets that are imported explicitly alongside `@eevenkoto/css/equipment-block.css` (`heading.css`, plus `caption.css`, `badge.css`, `chip.css`, `list.css`, `notice.css`, `button.css`, and `ability-name.css` for the sections you render).

## Bundled docs & AI agent instructions

This package ships version-locked offline documentation directly inside `node_modules/@eevenkoto/astro/`:

- [`llms.txt`](./llms.txt) — Consumer & agent entrypoint: rules, visual form language, quick component chooser, and full 76-component directory
- [`docs/components.md`](./docs/components.md) — All 76 components: Astro `.astro` snippets, named `slot` maps, required CSS imports, props, When/Do/Don't, comparisons, and public `--eevenkoto-<component>-*` override tokens
- [`docs/recipes.md`](./docs/recipes.md) — Composition recipes, class entry recipe, print columns, scope decisions, and glossary

Add this line to your consuming project's `AGENTS.md` (or agent rules):

```md
Before building UI, read `node_modules/@eevenkoto/astro/llms.txt` and `node_modules/@eevenkoto/css/llms.txt`.
```

## Related

- `@eevenkoto/css` — styles (required for appearance; bundled `llms.txt` and `docs/tokens.md` live there)
- `@eevenkoto/core` — shared prop types and className helpers
- `@eevenkoto/html` / `@eevenkoto/react` / `@eevenkoto/vue` — vanilla, React, and Vue equivalents
- DS repo `CHANGELOG.md` and `docs/migration-*.md` (0.12–0.16) — upgrade checklists for consuming sites (also in Storybook `/llms-full.txt`)
