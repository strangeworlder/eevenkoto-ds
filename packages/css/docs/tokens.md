# @eevenkoto/css — Tokens, Typography & Minimum-Class Defaults (v0.17.1)

> Offline token & typography guide shipped inside `@eevenkoto/css`. Start with [llms.txt](../llms.txt) for the quick chooser, [components.md](./components.md) for component stylesheets & override hooks, and [recipes.md](./recipes.md) for composition recipes.

## Consume / never rules & theming

- **Import once:** `import '@eevenkoto/css/styles.css';` (pulls Google Fonts Inter + Outfit and imports `@eevenkoto/css/tokens.css`).
- **Dark mode:** Set `data-theme="dark"` on `<html>` (or `data-surface-mode="dark"` on a dark island container). Every Tier 2 color token below remaps automatically.
- **Never import** `@eevenkoto/css/primitive-tokens.css` in app stylesheets. Never reference Tier 1 hue primitives (`--eevenkoto-color-turquoise-*`, `parchment-*`, `obsidian-*`, `gold-*`, `green-*`, `orange-*`, `crimson-*`, `purple-*`), Tier 1 rem ladder steps (`--eevenkoto-font-size-xs`…`3xl`), or private `--_eevenkoto-*` component bridges.

## Tier 2 semantic tokens & single-tier metrics

Every consumable custom property defined in `@eevenkoto/css/tokens.css`:

### Surfaces & depth (light / subtractive)

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-surface-canvas` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-surface-subtle` | Quiet alternating / dense-data band (tables, calendars). Lighter than canvas in light. |
| `--eevenkoto-color-surface-sunken` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-surface-raised` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-depth-shadow-umbra` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-depth-shadow-penumbra` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-depth-shadow-control` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-depth-shadow-control-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-depth-scrim` | Semantic Tier 2 color token (auto-remaps in dark mode) |

### Content

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-content-primary` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-content-secondary` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-content-tertiary` | Metadata / Caption default — quieter than secondary body de-emphasis. |
| `--eevenkoto-color-content-accent` | Quiet chrome (ability labels, default chip borders, H2/H4/H6) — parchment in light, gold in dark. |
| `--eevenkoto-color-content-accent-strong` | Deep gold for emphasis chrome (e.g. proficient save shields) — clears 4.5:1 on sunken. |
| `--eevenkoto-color-content-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |

### Boundaries & focus

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-boundary-subtle` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-boundary-strong` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-boundary-focus-outer` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-boundary-focus-inner` | Semantic Tier 2 color token (auto-remaps in dark mode) |

### Controls: primary

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-control-primary-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-background-hover` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-background-active` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-border` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-tint-cool` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-tint-deep` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-background-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-text-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-border-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-primary-icon-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |

### Controls: secondary

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-control-secondary-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-secondary-background-hover` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-secondary-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-secondary-border` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-secondary-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-secondary-tint` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-secondary-background-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-secondary-text-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-secondary-border-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-secondary-icon-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |

### Controls: ghost

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-control-ghost-background` | `transparent` |
| `--eevenkoto-color-control-ghost-background-hover` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-ghost-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-ghost-border` | `transparent` |
| `--eevenkoto-color-control-ghost-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-ghost-background-disabled` | `transparent` |
| `--eevenkoto-color-control-ghost-text-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-control-ghost-border-disabled` | `transparent` |
| `--eevenkoto-color-control-ghost-icon-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |

### Feedback (subtle default + solid emphasis)

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-feedback-neutral-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-neutral-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-neutral-border` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-neutral-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-neutral-solid-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-neutral-solid-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-neutral-solid-border` | `transparent` |
| `--eevenkoto-color-feedback-neutral-solid-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-info-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-info-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-info-border` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-info-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-info-solid-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-info-solid-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-info-solid-border` | `transparent` |
| `--eevenkoto-color-feedback-info-solid-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-success-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-success-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-success-border` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-success-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-success-solid-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-success-solid-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-success-solid-border` | `transparent` |
| `--eevenkoto-color-feedback-success-solid-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-caution-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-caution-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-caution-border` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-caution-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-caution-solid-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-caution-solid-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-caution-solid-border` | `transparent` |
| `--eevenkoto-color-feedback-caution-solid-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-critical-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-critical-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-critical-border` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-critical-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-critical-solid-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-critical-solid-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-critical-solid-border` | `transparent` |
| `--eevenkoto-color-feedback-critical-solid-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-admin-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-admin-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-admin-border` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-admin-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-admin-solid-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-admin-solid-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-feedback-admin-solid-border` | `transparent` |
| `--eevenkoto-color-feedback-admin-solid-icon` | Semantic Tier 2 color token (auto-remaps in dark mode) |

### Links

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-link-default` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-link-hover` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-link-visited` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-link-underline` | Semantic Tier 2 color token (auto-remaps in dark mode) |

### Form inputs & validation

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-form-input-background` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-text` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-placeholder` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-border` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-background-hover` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-border-focus` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-background-invalid` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-text-invalid` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-border-invalid` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-message-invalid` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-background-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-text-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |
| `--eevenkoto-color-form-input-border-disabled` | Semantic Tier 2 color token (auto-remaps in dark mode) |

### Controls: destructive

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-color-control-destructive-background` | Token-only destructive role (no destructive Button variant yet) |
| `--eevenkoto-color-control-destructive-background-hover` | Token-only destructive role (no destructive Button variant yet) |
| `--eevenkoto-color-control-destructive-background-active` | Token-only destructive role (no destructive Button variant yet) |
| `--eevenkoto-color-control-destructive-text` | Token-only destructive role (no destructive Button variant yet) |
| `--eevenkoto-color-control-destructive-border` | `transparent` |
| `--eevenkoto-color-control-destructive-icon` | Token-only destructive role (no destructive Button variant yet) |
| `--eevenkoto-color-control-destructive-background-disabled` | Token-only destructive role (no destructive Button variant yet) |
| `--eevenkoto-color-control-destructive-text-disabled` | Token-only destructive role (no destructive Button variant yet) |
| `--eevenkoto-color-control-destructive-border-disabled` | `transparent` |
| `--eevenkoto-color-control-destructive-icon-disabled` | Token-only destructive role (no destructive Button variant yet) |

### Font families

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-font-sans` | `'Inter', system-ui, sans-serif` |
| `--eevenkoto-font-serif` | `'Outfit', system-ui, sans-serif` |

### Single-tier face weights

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-font-weight-regular` | `400` |
| `--eevenkoto-font-weight-semibold` | `600` |
| `--eevenkoto-font-weight-bold` | `700` |

### Semantic font sizes (Tier 2)

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-font-size-heading-1` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-heading-2` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-heading-3` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-heading-4` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-heading-5` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-heading-6` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-body-sm` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-body-md` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-body-lg` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-body-xl` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-caption` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-control-sm` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-control-md` | Semantic Tier 2 type size role |
| `--eevenkoto-font-size-control-lg` | Semantic Tier 2 type size role |

### Line heights

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-line-height-tight` | `1` |
| `--eevenkoto-line-height-snug` | `1.25` |
| `--eevenkoto-line-height-body` | `1.5` |

### Spacing

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-space-1` | `0.4rem` |
| `--eevenkoto-space-2` | `0.8rem` |
| `--eevenkoto-space-3` | `1.2rem` |
| `--eevenkoto-space-4` | `1.6rem` |
| `--eevenkoto-space-6` | `2.4rem` |
| `--eevenkoto-space-8` | `3.2rem` |

### Radius

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-radius-sm` | `0.4rem` |
| `--eevenkoto-radius-md` | `0.8rem` |
| `--eevenkoto-radius-full` | Fully rounded caps (pill). Prefer this metric over raw 9999px in components. |

### Line widths

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-line-width-sm` | `0.1rem` |
| `--eevenkoto-line-width-md` | `0.2rem` |
| `--eevenkoto-line-width-lg` | `0.3rem` |

### Motion

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-duration-1` | `50ms` |
| `--eevenkoto-duration-2` | `100ms` |
| `--eevenkoto-duration-3` | `150ms` |
| `--eevenkoto-duration-4` | `200ms` |
| `--eevenkoto-ease-standard` | `cubic-bezier(0.4, 0, 0.2, 1)` |
| `--eevenkoto-ease-in-out` | `ease-in-out` |

### Layering / Z-index

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-z-base` | `0` |
| `--eevenkoto-z-above` | `10` |
| `--eevenkoto-z-sticky` | `100` |
| `--eevenkoto-z-popover` | `400` |
| `--eevenkoto-z-overlay` | `600` |
| `--eevenkoto-z-drawer` | `700` |
| `--eevenkoto-z-modal` | `800` |
| `--eevenkoto-z-tooltip` | `900` |
| `--eevenkoto-z-toast` | `1000` |

### Canonical pseudo-element icon masks (synced with @eevenkoto/core iconPaths).

| Token | Notes / Value |
| --- | --- |
| `--eevenkoto-icon-mask-chevron-right` | 16×16 engraved chevron SVG mask for CSS `mask-image` |
| `--eevenkoto-icon-mask-chevron-down` | 16×16 engraved chevron SVG mask for CSS `mask-image` |

## Icons

Glyph inventory lives in `@eevenkoto/core` (`ICON_NAMES` / `iconPaths`): **92** engraved 16×16 `fill="currentColor"` silhouettes (**88** in `BUTTON_ICON_NAMES`, excluding directional chevrons). For CSS `mask-image` disclosure indicators, `--eevenkoto-icon-mask-chevron-right` and `--eevenkoto-icon-mask-chevron-down` in `@eevenkoto/css/tokens.css` mirror the engraved chevron paths.

- **`ICON_NAMES`:** `star`, `check`, `arrow`, `plus`, `close`, `copy`, `refresh`, `reroll`, `lock`, `logout`, `mail`, `info`, `warning`, `menu`, `chevron-down`, `chevron-right`, `search`, `user`, `external-link`, `shield`, `swords`, `sword`, `dice`, `arrow-left`, `arrow-right`, `blades`, `chevron-left`, `chevron-up`, `cocktail`, `download`, `fabric`, `flashlight`, `link`, `login`, `minus`, `monogram`, `neon-sign`, `newspaper`, `pin`, `pocket-watch`, `revolver`, `saxophone`, `section`, `teacup`, `typewriter`, `x`, `anchor`, `bank`, `baseball`, `bed`, `book`, `book-open`, `brightness`, `broadcast`, `cable-car`, `carpet`, `chemical`, `comment`, `compass`, `diamond`, `door`, `drafting-compass`, `exclamation`, `fire`, `flag`, `frost`, `gate`, `gem`, `heart`, `heartbeat`, `home`, `industry`, `key`, `lighthouse`, `magic-hat`, `mask`, `monument`, `moonset`, `music`, `paw`, `playcard`, `radar-chart`, `ramen`, `scale`, `ship`, `signal-tower`, `train`, `tree`, `volleyball`, `wall-clock`, `watchtower`, `water-pump`

---

## Typography

**Related:** **Tokens catalog** · [Minimum-class defaults](#minimum-class-defaults) · **Typography sample** · [Prose](./components.md#prose) · [Flow](./components.md#flow) · [Heading](./components.md#heading) · [Paragraph](./components.md#paragraph) · [List](./components.md#list) · [Caption](./components.md#caption)

Type roles and usage for UI. Live size specimens also appear under **Foundations → Tokens → Typography**. Color architecture is separate: **Color Tokens**.

Typography in Eevenkoto follows the same tier discipline as color: raw optical values live in Tier 1; roles that UI consumes live in Tier 2; component bridges live in Tier 3.

```
┌────────────────────────────────────────────────────────┐
│  Tier 1: Type scale (primitive-tokens.css)             │
│  --eevenkoto-font-size-xs … 3xl                        │
└──────────────────────────┬─────────────────────────────┘
                           │ Mapped to roles
                           ▼
┌────────────────────────────────────────────────────────┐
│  Tier 2: Semantic type & single-tier weights (tokens.css)│
│  heading-*, body-*, caption, control-*, font-weight-*  │
└──────────────────────────┬─────────────────────────────┘
                           │ Consumed by primitives / components
                           ▼
┌────────────────────────────────────────────────────────┐
│  Tier 3: Heading, Paragraph, List, Caption, Button, …  │
│  Private bridges + public override APIs                │
└────────────────────────────────────────────────────────┘
```

### Families

| Token | Face | Use |
| --- | --- | --- |
| `--eevenkoto-font-sans` | Inter | Body, UI controls, H4–H6 headings |
| `--eevenkoto-font-serif` | Outfit | Macro + H3 display headings |

### Heading hierarchy (multi-axis)

Six levels are grouped into three visual tiers. **Do not rely on size alone** — lower levels differentiate via family, case, posture, accent ink, and statblock banding.

| Visual tier | Levels | Primary tools |
| --- | --- | --- |
| **Macro** | H1, H2 | Outfit serif, distinct size jump (`3xl`, `2xl`), bottom rule; H2 uses `content-accent` |
| **Meso** | H3, H4 | H3 Outfit serif (`lg`, `content-primary`); H4 Inter sans semibold (`md`, `content-accent`) |
| **Micro / Statblock** | H5, H6 | H5 Inter sans bold `all-small-caps` (`lg`) on a full-bleed `surface-sunken` band; H6 Inter sans bold italic (`md` = `body-md`, `content-accent`) / run-in |

Details and examples live on [Heading](./components.md#heading).

### Font sizes — two tiers

#### Tier 1 (scale)

Sparse rem steps in `primitive-tokens.css`: `xs` → `3xl`. These answer “how large is this optical step?” **Never reference Tier 1 sizes from component stylesheets.**

#### Tier 2 (semantic)

Role aliases in `tokens.css`. Grammar: `--eevenkoto-font-size-[role]-[variant]`.

| Role | Tokens | Typical consumer |
| --- | --- | --- |
| `heading` | `heading-1` … `heading-6` | Heading primitive (`1`→3xl, `2`→2xl, `3`→lg, `4`→md, `5`→lg, `6`→md) |
| `body` | `body-sm`, `body-md`, `body-lg`, `body-xl` | Paragraph, List, Stat (`lg`), document `body` |
| `caption` | `caption` | Caption primitive, Field hint/error |
| `control` | `control-sm`, `control-md`, `control-lg` | Button, Badge, Chip, Input, Select |

#### Component size props (`sm | md | lg`)

Public size props across Button, Paragraph, List, and Badge use the same **`sm | md | lg`** names. Do not reintroduce `small` / `large`. Host CSS may omit `--md` (the base class is already md); framework helpers still emit an explicit `--md` when assembling class strings so the prop API stays aligned across controls.

| Prop value | Typical Tier 2 font role |
| --- | --- |
| `sm` | `control-sm` or `body-sm` |
| `md` | `control-md` or `body-md` (default) |
| `lg` | `control-lg` or `body-lg` |

Themes or density modes can remap a role without renaming the rem ladder.

```css
/* Correct: semantic intent */
.eevenkoto-button {
  font-size: var(--eevenkoto-font-size-control-md);
}

/* Incorrect: Tier 1 scale in a component */
.eevenkoto-button {
  font-size: var(--eevenkoto-font-size-md);
}
```

### Weights

Single-tier face weights in `tokens.css` (consumed directly by components and layouts):

| Token | Value |
| --- | --- |
| `--eevenkoto-font-weight-regular` | `400` |
| `--eevenkoto-font-weight-semibold` | `600` |
| `--eevenkoto-font-weight-bold` | `700` |

Italic bold is loaded for Inter so H6 can use bold italic posture.

### Line heights

| Token | Use |
| --- | --- |
| `--eevenkoto-line-height-tight` | Single-line controls and badges |
| `--eevenkoto-line-height-snug` | Multi-line headings (H1–H3), titles, outline navigation (`1.25`) |
| `--eevenkoto-line-height-body` | Paragraphs, captions, H4–H6, page body (`1.5`) |

### Content color

Pair type with `--eevenkoto-color-content-*` semantic tokens — never hue primitives.

| Role | Token | Typical component |
| --- | --- | --- |
| Body / titles | `content-primary` | Paragraph (default), Heading (H1, H3, H5) |
| Section & feature accents | `content-accent` | Heading (H2, H4, H6), StatblockFeature, AbilityScore label |
| High-emphasis chrome | `content-accent-strong` | Proficient Stat shield, EquipmentBlock emphasis value |
| De-emphasized body | `content-secondary` | Paragraph `--secondary` |
| Metadata / helpers | `content-tertiary` | Caption (default), Field hint |

### Caption vs Paragraph

| Need | Use |
| --- | --- |
| Multi-sentence body or supporting prose | **[Paragraph](./components.md#paragraph)** |
| One-line metadata, timestamp, or field helper | **[Caption](./components.md#caption)** |
| De-emphasize a full paragraph without making it metadata | Paragraph `tone="secondary"` |
| Quiet ink for Caption | Default (maps to `content-tertiary`) — not Paragraph secondary |

### Usage rules

- Prefer **Heading** for section structure; do not fake titles with bold Paragraph.
- Use **one `h1` per view**; do not skip levels only for visual size.
- Differentiate **H5/H6 with posture, case, and banding**, never a size smaller than `body-md`.
- Limit bottom rules to **macro** headings (H1/H2) and sunken section bands to **H5**.
- Use **Caption** for metadata and helper copy — not for main body text.
- Do not use **Paragraph `sm` + secondary** as a Caption substitute — size and ink roles differ.
- Button label size comes from **`control-*`**, not `body-*`.

See the **Tokens → Typography** story for live specimens.

---

## Minimum-class defaults

Every Tier 3 **host** (`.eevenkoto-<component>`) must look and behave as the **documented default** with no modifier classes. Modifiers are only for departing from that default. Framework `*ClassNames()` helpers may still emit explicit default aliases (`--primary`, `--md`, …) for a stable prop API.

Also read: **Tier 3 — Component Scoping** · [Typography](#typography) · **Packages** · **AGENTS.md**

### Rules for authors

1. **Host = default.** Put the full default recipe (colors, size, interactive states, elevation) on `.eevenkoto-<block>`, via private-bridge fallbacks and host-level state selectors where needed.
2. **Modifiers are opt-in.** `--secondary`, `--sm`, `--solid`, etc. only change what is not already the default.
3. **Default modifier classes are aliases.** `--primary`, `--md`, `--subtle`, `--text`, `--stripe-row` may exist for helpers/docs but must not be *required* for the default look.
4. **Tag inference (type only).** Heading levels may come from `:where(hN).eevenkoto-heading` (zero tag specificity so `--M` still overrides). Do not use bare global `h1` / `p` / `button` selectors.
5. **Prose vs Flow.** Bare `h1`–`h6` / `p` / `ul` / `ol` / `li` / `hr` / `blockquote` / `dl` / `a` get type styles only under `.eevenkoto-prose` (with `:not([class^="eevenkoto-"], [class*=" eevenkoto-"])` so nested DS components never bleed). Vertical rhythm stays on `.eevenkoto-flow`. Compose: `eevenkoto-prose eevenkoto-flow`.
6. **Helpers may still be explicit.** Core can emit default modifiers so Button / Paragraph / List / Badge size props stay aligned; CSS must not depend on those classes for the default.

### Checklist when adding or changing a component

- [ ] `.eevenkoto-<block>` alone matches the Storybook default canvas
- [ ] Hover / focus / active / disabled for the default variant work without the default variant class
- [ ] Non-default variants fully override host defaults (no leaked primary hover, etc.)
- [ ] Docs show minimum markup (`class="eevenkoto-button"`, not only the fully expanded class list)
- [ ] If introducing “none” / opt-out (e.g. table stripe), emit an explicit modifier (`--stripe-none`) rather than relying on absence of a required default class

### Current defaults (hand-authored minimum)

| Host | Minimum markup | Default meaning |
| --- | --- | --- |
| Heading | `<h2 class="eevenkoto-heading">` | Level from tag (`:where(hN)`); `--M` overrides |
| Paragraph | `<p class="eevenkoto-paragraph">` | `body-md` + primary |
| List | `<ul class="eevenkoto-list">` + bare `li` | unordered + `body-md` + primary (`ol` / `--ordered` for decimal); items via direct-child `> :where(li)` |
| Button | `<button class="eevenkoto-button">` | primary + md (full states) |
| LinkButton | `<a class="eevenkoto-link-button" href="…">` | primary + md + end-scoop (forward CTA link) |
| Badge | `<span class="eevenkoto-badge">` | subtle + neutral + md |
| Stat | `<span class="eevenkoto-stat">` | disk + md (`4rem`, `radius-full`) |
| StatusDot | `<span class="eevenkoto-status-dot">` | neutral pip |
| Chip | `<button class="eevenkoto-chip">` | unselected + md |
| CatalogTile | `<a class="eevenkoto-catalog-tile" href="…">` | raised hairline row |
| Menu | `<nav class="eevenkoto-menu">` + `ul` / `li` / `a` | raised scooped plaque + md; end-scoop rows from descendant `a` / `button` / `summary`; current page via `aria-current="page"` (`--embedded` flush sidebar) |
| Card | `<article class="eevenkoto-card">` + `header` / `p` / `footer` | flat raised calling card (0px outer trim + inner passe-partout); title look remapped on `header`; `--featured` / `--current` / `--elevated` / `--interactive` opt-in |
| Badge intent | `eevenkoto-badge eevenkoto-badge--success` | subtle + that intent |
| Badge surface | `eevenkoto-badge eevenkoto-badge--solid` | solid + neutral |
| Table | `<table class="eevenkoto-table">` + bare `tr` / `th` / `td` | default variant + row stripe; cells from host descendants (kinds via `--index` / `--numeric`) |
| TableCell | `<td class="eevenkoto-table-cell">` | text kind — for cells outside a Table host |
| Image | `<figure class="eevenkoto-image">` | full paragraph-wide block (`--float-left` / `--float-right` opt-in) |
| Prose | `<div class="eevenkoto-prose">` + bare `h*` / `p` / `ul` / `ol` / `li` / `hr` / `blockquote` / `dl` / `a` | same defaults as classed type + Tier 2 `link-*` (excludes nested `eevenkoto-*` classes) |
| Flow | Compose with Prose for bare-tag pair gaps | classed primitives and boxed blocks via `margin-block-start` |

### CSS patterns

#### Host carries default tokens and states

```css
.eevenkoto-button {
  --_eevenkoto-button-text: var(
    --eevenkoto-button-text,
    var(--eevenkoto-color-control-primary-text)
  );
  /* … full primary + md fallbacks, including elevation … */
}

/* Default interactive states on the host; exclude non-default variants */
.eevenkoto-button:hover:not(.eevenkoto-button--secondary):not(.eevenkoto-button--ghost) {
  /* primary hover publics */
}

.eevenkoto-button--primary {
  /* optional explicit alias — same publics as host defaults */
}
```

#### Tag maps with `:where` (Heading)

```css
/* Tag inference comes BEFORE explicit --1..--6 modifiers */
:where(h1).eevenkoto-heading,
.eevenkoto-prose :where(h1:not([class^="eevenkoto-"], [class*=" eevenkoto-"])) {
  /* level 1 publics */
}

.eevenkoto-heading--1 {
  /* explicit level 1 publics — overrides any h1..h6 tag cleanly */
}
```

`:where` keeps tag specificity at 0 and source order places `--1..--6` after tag inference, so `.eevenkoto-heading--3` wins on `h1` and `.eevenkoto-heading--1` wins on `h3`. Bare-tag rules exclude `eevenkoto-*` classes so nested DS components never inherit Prose overrides.

#### Intent / variant shortcuts (Badge)

Put the **default surface** recipe on intent-only classes; higher-specificity compounds cover non-default surfaces:

```css
.eevenkoto-badge--success { /* subtle success */ }
.eevenkoto-badge--solid { /* solid neutral */ }
.eevenkoto-badge--solid.eevenkoto-badge--success { /* solid success */ }
```

### Anti-patterns

- Requiring `--primary` / `--md` / `--subtle` / `--default` for the default look
- Putting default hover only on `.eevenkoto-button--primary:hover` so host-alone buttons look dead
- Bare `h1 { … }` or `button { … }` outside Prose / host compounds
- Treating Flow as a substitute for Prose (Flow owns gaps; Prose owns bare-tag type)

### 0.12 additions

Every component added in 0.12 renders its documented default from the host class alone:

| Host | Minimum markup | Default meaning |
| --- | --- | --- |
| Swatch | `<span class="eevenkoto-swatch" style="--eevenkoto-swatch-color: …">` | md circle |
| Divider | `<hr class="eevenkoto-divider">` (or bare `hr` in Prose) | lg spacing (`space-6`), solid |
| ProgressBar | `<div class="eevenkoto-progress-bar">` | inline, primary, hidden until `--active` |
| FloatingBanner | `<aside class="eevenkoto-floating-banner">` | bottom-center, hidden until `--open` |
| Disclosure | `<details class="eevenkoto-disclosure">` | card variant |
| TierCard | `<article class="eevenkoto-card eevenkoto-tier-card">` | neutral, not featured |
| LicenseBar | `<aside class="eevenkoto-license-bar">` | edge stripe, proprietary |
| ReadAloudBox / NpcCard / MapFrame / ContentGate | host class | documented default |

Modifier classes (`--open`, `--featured`, `--inline`, …) are opt-in.
