# @eevenkoto/core

Shared prop types and pure className helpers for Eevenkoto. No DOM, no templates, no CSS.

Source modules live under `core/` and `domain/` (Atoms / Molecules / Organisms). The package root barrel keeps a stable public API.

Most apps use this indirectly through `@eevenkoto/html`, `@eevenkoto/react`, `@eevenkoto/vue`, or `@eevenkoto/astro`.

## Install

```bash
npm install @eevenkoto/core
```

## Usage

```ts
import { buttonClassNames, type ButtonProps } from '@eevenkoto/core';

const className = buttonClassNames({
  variant: 'primary',
  size: 'sm',
  icon: 'star',
});
// "eevenkoto-button eevenkoto-button--primary eevenkoto-button--sm eevenkoto-button--icon-left"
```

Helpers include `buttonClassNames`, `linkButtonClassNames`, `badgeClassNames`, `statusDotClassNames`, `swatchClassNames`, `chipClassNames`, `chipGroupClassNames`, `dividerClassNames`, `progressBarClassNames`, `headingClassNames`, `iconClassNames`, `imageClassNames`, `inputClassNames`, `selectClassNames`, `checkboxClassNames`, `radioClassNames`, `stepperClassNames`, `toastClassNames`, `fieldClassNames`, `disclosureClassNames`, `floatingBannerClassNames`, `tableOfContentsClassNames`, `sectionHeaderClassNames`, `menuClassNames`, `catalogClassNames`, `popoverClassNames`, `noticeClassNames`, `cardClassNames`, `panelClassNames`, `swatchButtonClassNames`, `tierCardClassNames`, `accountMenuClassNames`, `workshopClassNames`, plus Domain helpers (`abilityNameClassNames`, `entityRefClassNames`, `abilityScoreClassNames`, `statblockClassNames`, `spellblockClassNames`, `equipmentBlockClassNames`, `equipmentWorkshopClassNames`, `licenseBarClassNames`, `documentHeaderClassNames`, `contentTableClassNames`, `entityPreviewClassNames`, `readAloudBoxClassNames`, `npcCardClassNames`, `npcCardGridClassNames`, `mapFrameClassNames`, `contentGateClassNames`, …) and `ICON_NAMES` / `BUTTON_ICON_NAMES` / `iconPaths`. Full export reference: [`docs/api.md`](./docs/api.md).

Pair with `@eevenkoto/css` for styling.

**Button vs LinkButton:** in-page actions → `buttonClassNames` / Button. Prominent “go to URL” CTAs → `linkButtonClassNames` / LinkButton (`<a>`, never `href` on Button). Terms in copy → InlineRef / EntityRef. Chooser: [`docs/recipes.md`](./docs/recipes.md).

## Bundled docs & AI agent instructions

This package ships version-locked offline documentation directly inside `node_modules/@eevenkoto/core/`:

- [`llms.txt`](./llms.txt) — Consumer & agent entrypoint: rules, icon glyph tokens, quick component chooser, and full 76-component directory
- [`docs/api.md`](./docs/api.md) — Complete `*ClassNames()` helper map, prop tables across all 76 components, and `ICON_NAMES` / `BUTTON_ICON_NAMES`
- [`docs/recipes.md`](./docs/recipes.md) — Composition recipes, class entry recipe, print columns, scope decisions, and canonical vocabulary

## Related

- `@eevenkoto/css` — tokens and component styles (bundled `llms.txt` and `docs/tokens.md` live there)
- `@eevenkoto/html` / `@eevenkoto/react` / `@eevenkoto/vue` / `@eevenkoto/astro` — markup bindings (each ships its own framework-tailored `llms.txt` and `docs/components.md`)
- DS repo `CHANGELOG.md` and `docs/migration-*.md` (0.12–0.16) — upgrade checklists for consuming sites (also in Storybook `/llms-full.txt`)