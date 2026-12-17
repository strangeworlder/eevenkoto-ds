# @eevenkoto/html

Canonical vanilla API for Eevenkoto: HTML templates + `render*` functions that return markup strings. Source lives under `core/` and `domain/` (Atoms / Molecules / Organisms); the package barrel keeps a stable public API.

## Install

```bash
npm install @eevenkoto/css @eevenkoto/html
```

## Usage

CSS is not injected for you — import it explicitly:

```ts
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/button.css';
import { renderButton } from '@eevenkoto/html';

document.body.innerHTML = renderButton({
  variant: 'primary',
  label: 'Save',
});
```

`@eevenkoto/css` is an **optional peer** — import it in the host or markup is unstyled.

**Core atoms:** `renderAvatar`, `renderBadge`, `renderButton`, `renderCaption`, `renderCheckbox`, `renderChip`, `renderDivider`, `renderFrame`, `renderHeading`, `renderIcon`, `renderImage`, `renderInlineRef`, `renderInput`, `renderLinkButton`, `renderListItem`, `renderParagraph`, `renderPopover`, `renderProgressBar`, `renderProperty`, `renderRadio`, `renderScroll`, `renderSelect`, `renderStat`, `renderStatusDot`, `renderSwatch`, `renderTableCell`, `renderToast`.

**Core molecules:** `renderCard`, `renderCatalog`, `renderCatalogTile`, `renderCheckboxGroup`, `renderChipGroup`, `renderDisclosure`, `renderField`, `renderFloatingBanner`, `renderFlow`, `renderList`, `renderMenu`, `renderNotice`, `renderPanel`, `renderPropertyList`, `renderProse`, `renderRadioGroup`, `renderSectionHeader`, `renderSegmentedControl`, `renderStepper`, `renderSwatchButton`, `renderTable`, `renderTableOfContents`, `renderTooltipCard`.

**Core organisms:** `renderAccountMenu`, `renderTableShell`, `renderTierCard`, `renderWorkshop`.

**Domain:** `renderAbilityName`, `renderEntityRef`, `renderMapPin`, `renderAbilityScore`, `renderAbilityScoreGroup`, `renderContentTable`, `renderDocumentHeader`, `renderEntityPreview`, `renderLicenseBar`, `renderMapFrame`, `renderMapRail`, `renderMapExplorer`, `renderNpcCard`, `renderNpcCardGrid`, `renderReadAloudBox`, `renderStatblockFeature`, `renderStatblockSection`, `renderStatblock`, `renderSpellblock`, `renderEquipmentBlock`, `renderEquipmentWorkshop`, `renderContentGate`.

**HTML utilities:** `escapeHtml`, `sanitizeInlineHtml`, `slugifyId`.

**Client DOM sync helpers (`@eevenkoto/html/dom`):** `showToast`, `hideToast`, `syncChipGroup`, `syncStepper`, `updateChoiceDescription`, `syncMapStage`, `syncMapScaleBar`, `syncMapPin`, `syncMapFloatingTrigger` (tree-shakeable, SSR-safe).

`renderFlow` / `renderProse` / `renderFrame` / `renderScroll` take a `content` string (concatenate child HTML yourself). React/Vue/Astro use children / slots instead. `renderEquipmentBlock` (like `renderStatblock` and `renderSpellblock`) composes companion stylesheets alongside `@eevenkoto/css/equipment-block.css` (`heading.css`, plus `caption.css`, `badge.css`, `chip.css`, `list.css`, `notice.css`, `button.css`, and `ability-name.css` for the sections you render).

Class names and prop types come from `@eevenkoto/core`.

**Button vs LinkButton:** `renderButton` is for in-page actions (`<button>`). Prominent “go to URL” CTAs and standalone action links (`primary` / `secondary` / `ghost`) use `renderLinkButton` (`<a href>`). Do not pass `href` into Button. Terms in running text use `renderInlineRef` / `renderEntityRef`. Same-site pages with a real URL still use LinkButton.

## Bundled docs & AI agent instructions

This package ships version-locked offline documentation directly inside `node_modules/@eevenkoto/html/`:

- [`llms.txt`](./llms.txt) — Consumer & agent entrypoint: rules, visual form language, quick component chooser, and full 76-component directory
- [`docs/components.md`](./docs/components.md) — All 76 `render*` components (HTML snippets, required CSS imports, props, When/Do/Don't, comparisons, public CSS override tokens) + `@eevenkoto/html/dom` helpers
- [`docs/recipes.md`](./docs/recipes.md) — Composition recipes, class entry recipe, print columns, scope decisions, and glossary

Add this line to your consuming project's `AGENTS.md` (or agent rules):

```md
Before building UI, read `node_modules/@eevenkoto/html/llms.txt` and `node_modules/@eevenkoto/css/llms.txt`.
```

## Related

- `@eevenkoto/css` — styles (consume / never rules, theming, and bundled `docs/tokens.md`)
- `@eevenkoto/core` — shared contract
- `@eevenkoto/react` / `@eevenkoto/vue` / `@eevenkoto/astro` — framework wrappers over the same classes
- DS repo `CHANGELOG.md` and `docs/migration-*.md` (0.12–0.16) — upgrade checklists for consuming sites (also in Storybook `/llms-full.txt`)