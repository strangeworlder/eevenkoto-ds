# @eevenkoto/vue — Component Reference (v0.17.1)

> Offline reference shipped inside `@eevenkoto/vue`. Start with [llms.txt](../llms.txt) for rules and the quick chooser, and see [recipes.md](./recipes.md) for composition recipes.

Vue 3.5+ component reference for all 76 components (`@eevenkoto/vue`). Import `@eevenkoto/css/styles.css` once globally plus the component sheets shown in each snippet.

## Avatar

**Layer:** Core · Atom · **Exports:** `Avatar` · **CSS:** `@eevenkoto/css/avatar.css`

Circular **portrait** for a named entity: a real image when `src` is set, otherwise a parchment placeholder with the shared `user` icon. Host alone is **md**. Chrome uses surface/content parchment tokens — not turquoise control tints.

### Why to use

Rules and roster UIs need a compact face mark for a character or account without inventing ad-hoc circles. Avatar is that portrait shell — image or quiet parchment placeholder — sized on the shared sm/md/lg ladder.

### When to use

**Do:**
- Pass `src` when you have a portrait asset.
- Omit `src` for the parchment user placeholder until an image exists.
- Always provide `name` for `alt` / `aria-label`.

**Don't:**
- Don’t encode online status or role on the avatar — use Badge or text nearby.
- Don’t invent initials or turquoise fills; the placeholder is the user icon on parchment.
- Don’t use Avatar as a Button — wrap a control if the portrait is interactive.

### Usage

Import `icon.css` alongside `avatar.css` whenever the placeholder may render (no `src`).

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/avatar.css';
import '@eevenkoto/css/icon.css';
import { Avatar } from '@eevenkoto/vue';
</script>

<template>
  <Avatar name="Elowen Karth" src="/portraits/elowen.webp" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Accessible name. |
| `src` | `string` | — | Portrait URL; omit for placeholder. |
| `size` | `'sm' \| 'md' \| 'lg'` | `md` | Diameter ladder. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-avatar-size` | Diameter (`space-6` / `space-8` / `4.8rem`) |
| `--eevenkoto-avatar-bg` | Placeholder well fill (`surface-sunken`) |
| `--eevenkoto-avatar-text` | Placeholder glyph ink (`content-tertiary`) |
| `--eevenkoto-avatar-border-color` | Ring stroke color (`boundary-subtle`) |
| `--eevenkoto-avatar-border-width` | Ring stroke width (`line-width-sm`) |

---

## Badge

**Layer:** Core · Atom · **Exports:** `Badge` · **CSS:** `@eevenkoto/css/badge.css`

A Badge is a 1920s Playbill stamp **status or metadata** label sharing the feedback design language of [Notice](#notice): sharp corners (`0px`), bold `2px` top/bottom ink rules with `1px` side hairlines, `Outfit` display type in sentence case, an optional `◆` diamond pip in its own hairline-divided stub, and warm bronze/brass `neutral` accents. Interactive filter chips belong to **`control`** ([Chip](#chip)). Unlabeled tree pips are [StatusDot](#status-dot).

### Why to use

Status and taxonomy need a compact, scannable marker beside content — readiness, severity, membership — without looking like a click target. Badge is that non-interactive chip so metadata stays visible without competing with Buttons or filters.

### When to use

**Do:**
- Status indicators with optional `dot` (readiness, validation state).
- Non-interactive entity or role tags beside headings or rows.
- Map product labels in the app (*Ready*, *Draft*) → DS `intent`; keep copy in the product.

**Don't:**
- Don’t use Badge as a clickable filter — that is [Chip](#chip).
- Don’t use Badge without a visible label in a nav tree — that is [StatusDot](#status-dot).
- Don’t invent local OKLCH in the component; finalize placeholder Tier 1 hues, then adjust Tier 2 mixes.
- Don’t put product-specific presets (*Guest*, *Spell*) into `@eevenkoto/core`.
- Don’t use ALL CAPS — sentence case + bold (P5).

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/badge.css';
import { Badge } from '@eevenkoto/vue';
</script>

<template>
  <Badge intent="success" label="Ready" :dot="true" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible text (sentence case). |
| `variant` | `'subtle' \| 'solid' \| 'outline'` | `'subtle'` | Surface recipe. |
| `intent` | `'neutral' \| 'info' \| 'success' \| 'caution' \| 'critical' \| 'admin'` | `'neutral'` | Feedback intent. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Shared size ladder. |
| `dot` | `boolean` | `false` | Art Deco diamond pip (`__dot`) with vertical hairline divider. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-badge-bg` | Fill color |
| `--eevenkoto-badge-text` | Label color |
| `--eevenkoto-badge-border-color` | Top & bottom Stamp rule color (`content-accent` on neutral) |
| `--eevenkoto-badge-border-width` | Top & bottom Stamp rule width (`line-width-md`) |
| `--eevenkoto-badge-inline-border-color` | Left/right side hairline & `dot` divider color |
| `--eevenkoto-badge-inline-border-width` | Left/right side hairline & `dot` divider width (`line-width-sm`) |
| `--eevenkoto-badge-dot-color` | Diamond pip fill (`content-accent` on neutral) |
| `--eevenkoto-badge-dot-size` | Diamond pip square side length (`0.42em`) |
| `--eevenkoto-badge-font-family` | Display font family (`font-serif` / Outfit) |
| `--eevenkoto-badge-font-size` | Type size (`control-*`) |
| `--eevenkoto-badge-font-weight` | Type weight (`font-weight-bold`) |
| `--eevenkoto-badge-tracking` | Letter-spacing (`0.015em`) |
| `--eevenkoto-badge-line-height` | Line height (`line-height-tight`) |
| `--eevenkoto-badge-pad-block` | Block padding |
| `--eevenkoto-badge-pad-inline` | Inline padding |
| `--eevenkoto-badge-gap` | Gap between diamond stub divider and label (`0.6rem`) |
| `--eevenkoto-badge-radius` | Corner radius (`0` for sharp Stamp edges) |

---

## Button

**Layer:** Core · Atom · **Exports:** `Button` · **CSS:** `@eevenkoto/css/button.css`

A Button triggers an action or confirms a choice when the user activates it.

### Why to use

Buttons execute actions in the interface: submitting a form, opening a dialog, cancelling an operation, or performing add/remove actions. They stand out from surrounding content and guide attention to the most important actions.

The button label must clearly communicate what happens when it is pressed (for example, “Delete all” or “Submit form”). Labels should typically start with a verb and use sentence case.

### When to use

Use a Button when the user needs to perform an explicit action — initiating a task, submitting information, confirming a decision, or opening additional functionality. Prefer a Button whenever the user is expected to *do* something, not only navigate or view content.

**Do:**
- Use a Button when an action changes data, advances a task, or opens an interaction.
- Use Primary for the main action in a section or flow.
- Use Secondary and Ghost for supporting or lower-priority actions.
- Use a Button for in-page actions (submit, dialog, add/remove). Same-site *pages* with a URL are still LinkButton.
- Use icon-only buttons only when the icon is widely recognized or space is limited — and always provide an accessible name.

**Don't:**
- Don’t use a Button for navigation — use [LinkButton](#linkbutton) for CTAs, or [InlineRef](#inline-ref) for terms in running text.
- Don’t use a Button when the action is ambiguous or a menu would better support the flow.
- Don’t use multiple Primary buttons in the same section — it weakens the main action.
- Don’t use disabled buttons as the only way to explain why something can’t be done — provide helper or error text nearby.
- Don’t use the sm size as the default, especially on touch devices.

### Usage

When rendering an `icon`, also import `@eevenkoto/css/icon.css`.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/button.css';
import { Button } from '@eevenkoto/vue';
</script>

<template>
  <Button label="Save" />
</template>
```

### Props

| Arg / concern | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `variant` | `'primary' \| 'secondary' \| 'ghost'` | No | `'primary'` | Maps to `eevenkoto-button--{variant}`. Host alone is also primary in CSS. |
| `label` | `string` | Yes | — | Visible text; also `aria-label` when `iconPosition` is `only`. |
| `size` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Maps to `eevenkoto-button--sm` / `--md` / `--lg`. |
| `disabled` | `boolean` | No | `false` | Sets the native `disabled` attribute. |
| `icon` | `ButtonIconName` | No | — | From token `BUTTON_ICON_NAMES` (renders Icon). |
| `iconPosition` | `'left' \| 'right' \| 'only'` | No | `'left'` when icon is set | Maps to `eevenkoto-button--icon-*`. |
| `fullWidth` | `boolean` | No | `false` | Stretches the button to `inline-size: 100%` (`eevenkoto-button--full-width`). |

### Public CSS override tokens

Parents may contextualize Button appearance via public custom properties (bridged privately inside the component):

| Token | Purpose |
| --- | --- |
| `--eevenkoto-button-bg` | Resting background |
| `--eevenkoto-button-text` | Resting label color |
| `--eevenkoto-button-border-color` | Resting border color |
| `--eevenkoto-button-border-width` | Border stroke width |
| `--eevenkoto-button-icon` | Resting icon color |
| `--eevenkoto-button-bg-hover` | Hover background |
| `--eevenkoto-button-border-color-hover` | Hover border color |
| `--eevenkoto-button-bg-active` | Active/pressed background |
| `--eevenkoto-button-bg-disabled` | Disabled background |
| `--eevenkoto-button-text-disabled` | Disabled label color |
| `--eevenkoto-button-border-color-disabled` | Disabled border color |
| `--eevenkoto-button-icon-disabled` | Disabled icon color |
| `--eevenkoto-button-pad-block` | Block padding |
| `--eevenkoto-button-pad-inline` | Inline padding |
| `--eevenkoto-button-radius` | Corner radius |
| `--eevenkoto-button-font-size` | Type size (defaults to `--eevenkoto-font-size-control-*`) |
| `--eevenkoto-button-font-weight` | Type weight (defaults to `--eevenkoto-font-weight-bold`) |
| `--eevenkoto-button-line-height` | Line height (defaults to `--eevenkoto-line-height-tight`) |
| `--eevenkoto-button-text-shadow` | Label depth shadow |
| `--eevenkoto-button-box-shadow` | Control elevation shadow |
| `--eevenkoto-button-gradient-start` / `--eevenkoto-button-gradient-middle` / `--eevenkoto-button-gradient-end` | Resting gradient stops |
| `--eevenkoto-button-gradient-start-hover` / `--eevenkoto-button-gradient-middle-hover` / `--eevenkoto-button-gradient-end-hover` | Hover gradient stops |

See **Tier 3 — Component Scoping** for the private-bridge pattern and governance rules.

---

## Caption

**Layer:** Core · Atom · **Exports:** `Caption` · **CSS:** `@eevenkoto/css/caption.css`

Caption styles short supporting or metadata text with `--eevenkoto-font-size-caption`.

### Why to use

Captions keep timestamps, helper hints, and field metadata visually quieter than body copy — smaller type and tertiary ink — without inventing a one-off rem or gray.

### When to use

Use Caption under form fields, on cards, or beside status metadata. Prefer Paragraph for multi-sentence prose and Heading for titles.

**Do:**
- Use Caption for metadata, timestamps, and short helper text.
- Keep the default quiet tone (`secondary` → `content-tertiary`).
- Reach for Paragraph when the copy is body prose, even if you want it softer.

**Don't:**
- Don’t use Caption for main body paragraphs.
- Don’t use Caption as a section title — use Heading.
- Don’t fake Caption with Paragraph `sm` + `secondary` — that stays body size roles and secondary ink, not caption/tertiary.

### Caption vs Paragraph

| Need | Use |
| --- | --- |
| Multi-sentence body or supporting prose | **[Paragraph](#paragraph)** |
| Timestamp, status line, or short helper under a control | **Caption** |
| De-emphasize a full paragraph (still body copy) | Paragraph `tone="secondary"` (`content-secondary`) |
| Quiet metadata ink | Caption default (`content-tertiary`) — quieter than Paragraph secondary |

Agents: if the string is a sentence people read as content, use Paragraph. If it is a label-adjacent hint, timestamp, or chrome metadata, use Caption.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/caption.css';
import { Caption } from '@eevenkoto/vue';
</script>

<template>
  <Caption text="Updated 2 hours ago" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | Supporting or metadata copy (Astro also accepts the default slot). |
| `tone` | `'secondary' \| 'primary' \| 'accent'` | `'secondary'` | Ink role (`secondary` maps to `content-tertiary`). |
| `variant` | `'default' \| 'eyebrow'` | `'default'` | Sentence-case metadata or tracked uppercase kicker (`--eyebrow`). |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-caption-color` | Text color (`content-tertiary` by default) |
| `--eevenkoto-caption-font-size` | Font size (`font-size-caption`) |
| `--eevenkoto-caption-font-family` | Font family (`font-sans`) |
| `--eevenkoto-caption-font-weight` | Font weight |
| `--eevenkoto-caption-line-height` | Line height (`line-height-body`) |
| `--eevenkoto-caption-margin-block` | Outer block margin |

---

## Checkbox

**Layer:** Core · Atom · **Exports:** `Checkbox` · **CSS:** `@eevenkoto/css/checkbox.css`

**Vue slots:** `#badge`

Accessible checkbox control consuming Tier 2 form and control tokens (`--eevenkoto-color-control-secondary-*`, `--eevenkoto-color-surface-sunken`). Renders a native `<input type="checkbox">` wrapped in a `<label class="eevenkoto-checkbox">`.

### Why to use

Form controls in TTRPG toolchains (character builders, equipment customizers, feature selectors) need clear visual states for selection, multi-line descriptions, and selectable card layouts without losing native keyboard and assistive technology ergonomics.

### When to use

**Do:**
- Use Checkbox for binary independent choices or multi-select lists.
- Use `variant="card"` for rich selectable panels with titles, descriptions, and price badges.
- Group related checkboxes with **CheckboxGroup** to provide a shared `<legend>` and validation messaging.

**Don't:**
- Don't use Checkbox when only one option can be selected from a set — use **Radio** or **RadioGroup**.
- Don't replace Checkbox with non-interactive Badges or Chips for selectable state.

### Checkbox vs other form controls

| User Task | Recommended Component | Why | When NOT to use Checkbox |
| --- | --- | --- | --- |
| **Independent on/off toggle** (e.g. "I accept rules", "Show homebrew") | **Checkbox** (standalone) | Standard binary switch. Does not affect any other selection. | If user must choose between mutually exclusive alternatives, use **Radio**. |
| **Select any number of options (0 to N)** (e.g. weapon traits, skill proficiencies) | **CheckboxGroup** (wrapping Checkbox) | Multi-select fieldset with shared legend and optional budget counter (`badge`). | If only ONE option can be active at a time, use **RadioGroup** or **Select**. |
| **Select 1 option from 2–5 visible choices** (e.g. Melee vs Ranged) | **Radio** / **RadioGroup** | Mutually exclusive. Native arrow-key navigation. | Never use Checkbox for mutually exclusive states. |
| **Select 1 option from 6+ choices** (e.g. Weapon class, 15 items) | **Select** | Compact dropdown. Keeps dialogs and forms scannable without huge vertical lists. | Checkbox is for multi-select, not single selection from lists. |
| **Adjust numeric rank or count** (e.g. +1…+3 armor reinforcement) | **Stepper** | One-tap `+` / `−` adjustments with min/max bounds. | Don't stack multiple checkboxes (e.g. 3 boxes for rank 3) — use Stepper. |

### Choosing Checkbox variants: Default vs Card

- **Use default inline Checkbox** (`variant="default"`): For simple single-line choices without descriptive prose (e.g. "Remember my choice", dense lists of 10+ inventory items or skills in a sidebar).
- **Use card Checkbox** (`variant="card"`): Whenever the option contains **secondary mechanics prose** (`description`), **price / budget badges** (`badge`), or is part of a rich configuration panel like the Varusteverstas / EquipmentWorkshop. The bordered card provides a large tap target and clear checked tint.

### Usage

Import `@eevenkoto/css/checkbox.css` (and `@eevenkoto/css/badge.css` when passing `badge`).

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/checkbox.css';
import { Checkbox } from '@eevenkoto/vue';

const checked = ref(false);
</script>

<template>
  <Checkbox
    label="Tarkkuus"
    description="Käytä KET tai VOI."
    variant="card"
    v-model:checked="checked"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Native `<input id>`. |
| `name` | `string` | — | Native `<input name>`. |
| `value` | `string` | — | Value submitted when checked. |
| `label` | `string` | **required** | Accessible label text. |
| `description` | `string` | — | Optional secondary descriptive text. |
| `badge` | `string` | — | Optional badge or price label on the right. |
| `checked` | `boolean` | `false` | Controlled checked state. |
| `defaultChecked` | `boolean` | — | Initial checked state when uncontrolled. |
| `disabled` | `boolean` | `false` | Disabled interaction. |
| `invalid` | `boolean` | `false` | Invalid validation state (`aria-invalid="true"`). |
| `variant` | `'default' \| 'card'` | `'default'` | Visual display variant. |
| `card` | `boolean` | `false` | Convenience boolean alias for `variant="card"`. |
| `size` | `'sm' \| 'md'` | `'md'` | Sizing scale. |
| `ariaLabel` | `string` | — | `aria-label` override on the `<input>`. |
| `ariaDescribedBy` | `string` | — | `aria-describedby` id(s) on the `<input>`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-checkbox-bg` | Row/card background |
| `--eevenkoto-checkbox-text` | Label color |
| `--eevenkoto-checkbox-desc-color` | Secondary description color |
| `--eevenkoto-checkbox-border-color` | Row/card border color |
| `--eevenkoto-checkbox-border-width` | Row/card border width |
| `--eevenkoto-checkbox-radius` | Row/card corner radius |
| `--eevenkoto-checkbox-pad-block` / `--eevenkoto-checkbox-pad-inline` | Row/card padding |
| `--eevenkoto-checkbox-gap` | Gap between indicator and label |
| `--eevenkoto-checkbox-control-size` | Indicator box size |
| `--eevenkoto-checkbox-control-bg` / `--eevenkoto-checkbox-control-bg-hover` | Unchecked indicator fill |
| `--eevenkoto-checkbox-control-border` / `--eevenkoto-checkbox-control-border-hover` | Unchecked indicator border |
| `--eevenkoto-checkbox-control-border-width` | Indicator border width |
| `--eevenkoto-checkbox-control-radius` | Indicator corner radius |
| `--eevenkoto-checkbox-mark` | Default checkmark ink |
| `--eevenkoto-checkbox-checked-bg` / `--eevenkoto-checkbox-checked-bg-hover` | Checked indicator fill |
| `--eevenkoto-checkbox-checked-border` / `--eevenkoto-checkbox-checked-border-hover` | Checked indicator border |
| `--eevenkoto-checkbox-checked-mark` | Checked mark ink |
| `--eevenkoto-checkbox-invalid-border` | Invalid indicator/card border |
| `--eevenkoto-checkbox-disabled-bg` / `--eevenkoto-checkbox-disabled-border` / `--eevenkoto-checkbox-disabled-mark` | Disabled indicator tuple |

---

## Chip

**Layer:** Core · Atom · **Exports:** `Chip` · **CSS:** `@eevenkoto/css/chip.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`, `@eevenkoto/css/swatch.css`

An interactive **filter or role** chip. Consumes Tier 2 **`control`** (not feedback). Host alone is **unselected** + **md**. Selected is `--selected`. Renders as `<button>` or `<a href>`.

### Why to use

Dev role switchers and small exclusive tags need a clickable chip that is not a Badge (feedback, non-interactive) and not a full Button. Chip is that control so eevenko.to can drop `.role-chip` / `.dev-chip`.

### When to use

**Do:**
- Toggleable filters or role presets the user can select.
- Use `href` when the chip navigates (still a Chip, not LinkButton).
- Use [Segmented Control](#segmented-control) when the set is exclusive and always visible as one track (Full text ↔ SRD).

**Don't:**
- Don’t use Chip for non-interactive readiness — that is [Badge](#badge) or [StatusDot](#status-dot).
- Don’t paint Chip with feedback intents; selected uses control primary.
- Don’t replace a hamburger or search control with Chip — that is Button icon-only.

### Usage

`chip.css` imports `icon.css` and `swatch.css` automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/chip.css';
import { Chip } from '@eevenkoto/vue';
</script>

<template>
  <Chip label="Seuraaja" :selected="true" size="sm" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible text. |
| `selected` | `boolean` | `false` | Pressed / current. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Shared control ladder. |
| `icon` | `IconName` | — | Optional leading decorative glyph (`size="sm"`). |
| `swatchColor` | `string` | — | Optional leading decorative Swatch (`size="sm"`). |
| `href` | `string` | — | When set, renders as `<a>`. |
| `disabled` | `boolean` | `false` | Non-interactive (opaque disabled tokens). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-chip-bg` | Chip fill |
| `--eevenkoto-chip-text` | Chip label color |
| `--eevenkoto-chip-border-color` | Border color |
| `--eevenkoto-chip-border-width` | Border width |
| `--eevenkoto-chip-radius` | Corner radius |
| `--eevenkoto-chip-pad-block` / `--eevenkoto-chip-pad-inline` | Padding |
| `--eevenkoto-chip-gap` | Gap between leading swatch/icon and label |
| `--eevenkoto-chip-font-size` | Font size (`control-*`) |
| `--eevenkoto-chip-font-weight` | Font weight |

---

## Divider

**Layer:** Core · Atom · **Exports:** `Divider` · **CSS:** `@eevenkoto/css/divider.css`

A thematic break between sections. Host alone renders a **solid** rule with **lg** spacing; bare `<hr>` inside `.eevenkoto-prose` receives the same styling.

### Why to use

One rule for every section break, tied to `--eevenkoto-color-boundary-subtle` and the shared space scale, with `forced-colors` support.

### When to use

- Use between unrelated sections of a page or document.
- Use `spacing="sm"` inside dense cards, `dashed` for softer secondary breaks.
- Don't use it as a card or table border — use the host component's own border.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/divider.css';
import { Divider } from '@eevenkoto/vue';
</script>

<template>
  <Divider spacing="md" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `spacing` | `'sm' \| 'md' \| 'lg'` | `'lg'` | Block margin (`space-3` / `space-4` / `space-6`). |
| `variant` | `'solid' \| 'dashed'` | `'solid'` | Stroke style. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-divider-color` | Rule color (`boundary-subtle`) |
| `--eevenkoto-divider-width` | Rule thickness (`line-width-sm`) |
| `--eevenkoto-divider-style` | Rule stroke style (`solid` / `dashed`) |
| `--eevenkoto-divider-margin-block` | Block margin (`space-6` by default) |

---

## Frame

**Layer:** Core · Atom · **Exports:** `Frame` · **CSS:** `@eevenkoto/css/frame.css`

**Vue slots:** `#default`

Portable bordered surface (“chart in a box”). TableShell uses Frame by default; Frame is reusable beyond tables.

### Why to use

Dense charts and token boards need a portable bordered panel so they read as contained rulebook surfaces instead of bleeding into the page canvas. Frame is that host — TableShell uses it by default, and other panels can reuse the same border without a one-off box.

### When to use

Wrap dense charts, token panels, or any content that should read as a contained rulebook panel. Prefer bare layout when the page canvas is enough.

**Do:**
- Use Frame for portable bordered hosts.
- Compose Frame inside TableShell for rulebook charts.

**Don't:**
- Don’t nest Frames for decoration alone.
- Don’t put product vocabulary into Frame APIs.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/frame.css';
import { Frame } from '@eevenkoto/vue';
</script>

<template>
  <Frame>…</Frame>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string` | — | HTML package: inner HTML (`children` / default slot in React, Vue, and Astro). |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-frame-bg` | Frame surface (`surface-canvas`) |
| `--eevenkoto-frame-border-color` | Frame stroke (`boundary-strong`) |
| `--eevenkoto-frame-border-width` | Frame stroke width (`line-width-md`) |
| `--eevenkoto-frame-radius` | Corner radius (`radius-sm`) |
| `--eevenkoto-frame-padding` | Inner padding (`0` by default) |

---

## Heading

**Layer:** Core · Atom · **Exports:** `Heading` · **CSS:** `@eevenkoto/css/heading.css`

Heading establishes page and section structure with a **multi-axis** six-level system: size, weight, family, case, posture, spacing, and light structural rules — not six pure size steps.

### Why to use

Pages need a scannable outline readers and assistive tech can trust. Heading gives six structured levels — size, weight, family, case, posture, and light rules — so titles stay consistent without faking hierarchy with bold Paragraphs or skipped levels for looks alone.

### When to use

Use Heading for page titles and section labels. One `h1` per view; nest levels without skipping for style alone.

### Minimum class & tag inference

| Markup | Level look |
| --- | --- |
| `<h1 class="eevenkoto-heading">` | H1 |
| `<h2 class="eevenkoto-heading">` | H2 |
| … through `<h6 class="eevenkoto-heading">` | H6 |
| `<h1 class="eevenkoto-heading eevenkoto-heading--3">` | **H3** (modifier overrides the tag) |
| Bare `<h1>` outside Prose | Not styled by the DS |

Tag maps use `:where(hN)` so specificity stays low and `--M` modifiers win by source order. For CMS / markdown HTML without classes, wrap in [Prose](#prose).

**Do:**
- Use macro bottom rules on H1/H2 and sunken section bands on H5.
- Differentiate H5/H6 with case, banding, and posture — never smaller than body copy.
- Prefer H6 or H3 run-in for the lowest label when the next line is body copy.

**Don't:**
- Don’t invent a sixth size step that undercuts body copy.
- Don’t shade every heading level — reserve the sunken band for H5 subsections.
- Don’t fake titles with a bold Paragraph.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/heading.css';
import { Heading } from '@eevenkoto/vue';
</script>

<template>
  <Heading :level="2" text="Section title" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `level` | `1 \| 2 \| 3 \| 4 \| 5 \| 6` | `2` | Semantic heading level (`h1`–`h6`). |
| `text` | `string` | — | Heading copy (Astro also accepts the default slot). |
| `tone` | `'primary' \| 'secondary'` | `'primary'` | Content color tone. |
| `runIn` | `boolean` | `false` | Levels `2`–`6`: flows the heading inline into the following Paragraph. |
| `id` | `string` | — | Element `id` for anchor jumps and `aria-labelledby` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-heading-color` | Heading text color |
| `--eevenkoto-heading-font-size` | Heading size (`font-size-heading-*`) |
| `--eevenkoto-heading-font-family` | Font family (`font-serif` / `font-sans`) |
| `--eevenkoto-heading-font-weight` | Font weight |
| `--eevenkoto-heading-font-style` | Font style (`normal` / `italic`) |
| `--eevenkoto-heading-font-variant-caps` | Small-caps treatment |
| `--eevenkoto-heading-letter-spacing` | Tracking |
| `--eevenkoto-heading-line-height` | Line height |
| `--eevenkoto-heading-margin-block` | Block margin |
| `--eevenkoto-heading-padding` | Block/inline padding |
| `--eevenkoto-heading-pad-inline` / `--eevenkoto-heading-bleed` | Inline padding and negative bleed |
| `--eevenkoto-heading-background` | Heading plate background |
| `--eevenkoto-heading-radius` | Plate corner radius |
| `--eevenkoto-heading-border-block-end` | Macro underline rule (`h1` / `h2`) |
| `--eevenkoto-heading-display` | Display mode (`block` or `inline` when `runIn`) |
| `--eevenkoto-heading-run-in-gap` | Space after run-in suffix (`0.35em`) |
| `--eevenkoto-heading-run-in-suffix` | Run-in punctuation (`". "`) |

---

## Icon

**Layer:** Core · Atom · **Exports:** `Icon` · **CSS:** `@eevenkoto/css/icon.css`

Inline SVG **chrome** on a 16×16 viewBox: size ladder + 1920s engraved single-path `fill="currentColor"` silhouettes (`92` glyphs in `ICON_NAMES`, `88` in `BUTTON_ICON_NAMES`). Icon does **not** own the glyph list.

### Why to use

Chrome needs the same glyphs in Button, adornments, and product UI without each consumer pasting SVG path strings. Icon is the shared renderer (size ladder + `currentColor`); the name inventory stays in core tokens so the catalog has one source of truth.

### When to use

**Do:**
- Pick names from the **Icons token catalog** (`@eevenkoto/css/docs/tokens.md`) — add glyphs only in `tokens/icons.ts`.
- Let the parent set color (`currentColor`). Omit `label` when decorative (`aria-hidden`).
- Use Button’s `icon` prop for `BUTTON_ICON_NAMES` (16×16 filled chrome glyphs); use Icon directly everywhere else.

**Don't:**
- Don’t paste path strings into Button, Menu, or product CSS.
- Don’t grow a parallel icon map next to `iconPaths`.
- Don’t apply CSS `stroke` onto `.eevenkoto-icon` — all glyphs are filled 16×16 engraved silhouettes (`fill="currentColor"`) intended for `sm` (`1.2rem`) or larger.
- Don’t treat Icon as a click target — wrap Button or a link when the glyph is interactive.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/icon.css';
import { Icon } from '@eevenkoto/vue';
</script>

<template>
  <Icon name="star" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `IconName` | — | From token `ICON_NAMES`. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Size ladder. |
| `label` | `string` | — | Accessible name; omit when decorative. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-icon-size` | Glyph inline and block size (`space-3` / `space-4` / `space-6`) |

---

## Image

**Layer:** Core · Atom · **Exports:** `Image` · **CSS:** `@eevenkoto/css/image.css`

**Vue slots:** `#caption`

Responsive **editorial media element** for TTRPG rulebooks, campaign journals, handouts, and worldbuilding articles. Host alone is a **paragraph-wide block** image. Modifiers support spot illustrations that float left or right with running text wrapping around them.

### Why to use

Narrative rules and sourcebooks depend on visual rhythm to break up dense rule columns. Using bare unstyled `<img>` tags often leads to layout shifts during loading, leaking floats that ruin subsequent headings, or cramped text ribbons on narrow screens.

Image standardizes figure/caption semantics, ensures adjacent text starts flush with the top of floated spot art, automatically collapses floats in narrow containers using container queries, and gently softens high-contrast illustrations in dark mode.

### When to use

**Do:**
- Use the default host for paragraph-wide scene illustrations, maps, and diagrams.
- Use `layout="float-right"` or `layout="float-left"` for spot art, magic items, or creature vignettes embedded in narrative copy.
- Always provide a descriptive `alt` text (or an explicit empty string `alt=""` if purely decorative).
- Provide `width` and `height`, or `aspectRatio`, to eliminate Cumulative Layout Shift (CLS).
- Pair with `caption` to render an accessible `<figcaption>` formatted with Eevenkoto caption typography.
- Compose inside `.eevenkoto-prose.eevenkoto-flow` for automatic clearance and baseline alignment.

**Don't:**
- Don’t use bare unstyled `<img>` tags inside content columns.
- Don’t use Image for user/character profile avatars — use [Avatar](#avatar).
- Don’t use manual CSS floats or clearfix hacks — Image handles wrapping, responsive collapse, and heading clearance automatically.
- Don’t force floated spot art inside narrow sidebars — Image will collapse them to block when container width is under 32rem.
- Don’t duplicate the caption in the `alt` text.

### Image vs Icon vs Avatar vs Frame

| Need | Use | Why |
| --- | --- | --- |
| In-flow editorial illustration, spot art, map, or artifact plate | **Image** | Rich multi-color visual asset with aspect-ratio, float/block layout, and optional `<figcaption>`. |
| Action glyph, control adornment, or inline status symbol | **[Icon](#icon)** | Monochromatic SVG path token scaling with the control ladder (`sm` / `md` / `lg`) and tracking text ink (`currentColor`). |
| Circular character / account portrait with fallback | **[Avatar](#avatar)** | Specialized circle crop with fallback to a quiet parchment user glyph. |
| Bordered surface container for tables or custom widgets | **[Frame](#frame)** | Structural surface wrapper ("chart in a box") with no intrinsic media semantics. |

### When to choose Icon vs Image

- **Use [Icon](#icon)** for UI affordances and functional symbols (e.g. search magnifying glass, lock indicator, chevron, heart, sword, coin). Icons are single-color SVG paths defined in `@eevenkoto/core` (`ICON_NAMES`) that inherit text color (`currentColor`) and sit inline with labels or inside controls.
- **Use Image** for content artwork (paintings, sketches, cartography, monster spot art, weapon illustrations). Images are standalone raster or complex vector assets with their own colors, intrinsic proportions, and captioning needs.
- **Do not embed raster images inside Icon**, and **do not use Image for simple interface buttons or pips**.

### Alt text vs Captions

`alt` and `caption` serve distinct roles in accessible editorial design. Both are important, but they address different needs and must never be identical duplicates.

| Attribute | Audience | Purpose | Rendering | Example |
| --- | --- | --- | --- | --- |
| **`alt`** | Assistive technology (screen readers) & failed loads | Describes what the image visually depicts | Hidden from sighted users; spoken by screen readers | `"Carved granite obelisk etched with glowing turquoise runes, standing at a crossroads"` |
| **`caption`** | All readers (visible editorial context) | Provides figure numbering, lore, attribution, or instructions | Visible `<figcaption>` styled with caption typography | `"Kuva 3: Pohjolan tienviitta, pystytetty Kolmannen Liiton aikana."` |

### Rules for Alt text (`alt`)

1. **Informative artwork**: Describe the visual details that convey meaning or narrative context. Focus on what someone listening to the page needs to know:
   ```html
   <!-- GOOD: describes visual content -->
   <figure class="eevenkoto-image">
     <img
       class="eevenkoto-image__media"
       src="/art/potion.webp"
       alt="Glass vial filled with shimmering violet liquid and sealed with gold wax"
     />
     <figcaption class="eevenkoto-image__caption eevenkoto-caption">
       Kuva 2: Kirkkauden eliksiiri.
     </figcaption>
   </figure>
   ```
2. **Decorative artwork**: If an image is purely decorative mood art that duplicates information already fully explained in the adjacent paragraph, set `alt=""`:
   ```html
   <!-- Purely ambient mood art -->
   <img class="eevenkoto-image__media" src="/art/divider-flourish.webp" alt="" />
   ```
   Screen readers will silently skip the image instead of announcing an unhelpful `"Image: divider flourish"`.
3. **Never duplicate the caption verbatim**: If `alt` and `caption` contain identical text, screen readers announce the exact same sentence twice in a row:
   ```html
   <!-- BAD: screen reader reads "Kuva 1: Kartta. Kuva 1: Kartta." -->
   <figure class="eevenkoto-image">
     <img src="/map.webp" alt="Kuva 1: Kartta" />
     <figcaption>Kuva 1: Kartta</figcaption>
   </figure>

   <!-- GOOD: alt describes the visual content; caption gives the editorial label -->
   <figure class="eevenkoto-image">
     <img
       src="/map.webp"
       alt="Topografinen kartta Pohjolan laaksosta ja sen kolmesta vartiotornista"
     />
     <figcaption class="eevenkoto-image__caption eevenkoto-caption">
       Kuva 1: Tutkimusretken reittikartta vuodelta 1420.
     </figcaption>
   </figure>
   ```

### Rules for Captions (`caption`)

- Use `caption` to provide **visible editorial metadata**: figure numbers ("Figure 1"), lore background, artist credits, or instructions on what details the reader should notice.
- Captions automatically inherit Eevenkoto caption typography (`--eevenkoto-font-size-caption`, `--eevenkoto-color-content-tertiary`).
- If no visible context or figure label is needed, omit `caption` entirely (the `<figcaption>` tag will not render).

### Usage

Import `caption.css` alongside `image.css` whenever `caption` is rendered.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/image.css';
import '@eevenkoto/css/caption.css';
import { Image } from '@eevenkoto/vue';
</script>

<template>
  <Image
    src="/art/amulet.webp"
    alt="Amulet of Warding"
    layout="float-right"
    framed
    width="300"
    height="300"
    caption="Found amulet artifact."
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `src` | `string` | — | Image asset URL. |
| `alt` | `string` | — | Accessible description (empty string if decorative). |
| `caption` | `string` | — | Optional figcaption copy. |
| `layout` | `'block' \| 'float-left' \| 'float-right'` | `'block'` | Layout presentation and float wrapping mode. |
| `framed` | `boolean` | `false` | Whether to render a bordered boundary frame. |
| `width` | `number \| string` | — | Intrinsic width attribute (prevents CLS). |
| `height` | `number \| string` | — | Intrinsic height attribute (prevents CLS). |
| `aspectRatio` | `string` | — | CSS aspect ratio (e.g. `'16/9'`, `'4/3'`, `'1/1'`). |
| `fit` | `'cover' \| 'contain' \| 'fill' \| 'scale-down' \| 'none'` | `'cover'` | Object-fit mode for media. |
| `loading` | `'lazy' \| 'eager'` | `'lazy'` | Native browser loading strategy. |
| `decoding` | `'async' \| 'sync' \| 'auto'` | `'async'` | Image decoding strategy. |
| `fetchPriority` | `'high' \| 'low' \| 'auto'` | — | Priority hint for LCP scheduling. |
| `srcSet` | `string` | — | Responsive srcset attribute. |
| `sizes` | `string` | — | Responsive sizes attribute. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-image-bg` | Placeholder/backdrop surface (`surface-sunken`) |
| `--eevenkoto-image-border-color` | Frame border color (`boundary-strong`) |
| `--eevenkoto-image-border-width` | Frame border width (`0` by default, `line-width-sm` when `framed`) |
| `--eevenkoto-image-radius` | Media corner radius (`radius-sm`) |
| `--eevenkoto-image-float-width` | Inline size in `--float-left` / `--float-right` (`45%`) |
| `--eevenkoto-image-caption-color` | Caption text color (`content-tertiary`) |
| `--eevenkoto-image-aspect-ratio` | Aspect ratio (`auto`) |
| `--eevenkoto-image-object-fit` | Object fit (`cover`) |

---

## Inline Ref

**Layer:** Core · Atom · **Exports:** `InlineRef` · **CSS:** `@eevenkoto/css/inline-ref.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`

An **InlineRef** is Core’s product-agnostic inline reference: mark a term in running text with ink at rest and a chip on hover. Optional `href` makes it a link (dotted underline). `unlinked` marks a known term with no page. `locked` adds a trailing lock (gated destination). Host alone is **neutral** feedback chrome.

### Why to use

Body copy often points at another page, a previewable term, a name that has no page yet, or a destination the reader cannot open. InlineRef is that mark without Button chrome, Badge status, or product vocabulary — so Core Popover triggers stay Core and eevenko.to can drop `.unlinked-term` / `.tooltip-ref-locked`.

### When to use

**Do:**
- Mark an inline term that can open a Popover / TooltipCard preview.
- Prefer a real `href` when the term has a destination URL.
- Set `unlinked` when the term is known but has no page (italic + dotted underline, never a link).
- Set `locked` when the destination is gated; keep `href` if login still navigates. Override `lockedLabel` when the UI is localized (*Lukittu*).
- Use Domain [EntityRef](#entity-ref) when you need closed rules kinds (`spell`, `condition`, `creature`, …).

**Don't:**
- Don’t invent Domain kinds on InlineRef — that is EntityRef.
- Don’t use InlineRef for status or readiness — that is Badge.
- Don’t wrap InlineRef in a Button; the link (or tag) is the trigger.
- Don’t embed Lucide (or other) lock SVGs — use `locked` and the Icon token.
- Don’t set both `unlinked` and `href` expecting a link; unlinked always renders a `span`.

### Usage

`inline-ref.css` imports `icon.css` automatically for the `locked` indicator.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/inline-ref.css';
import { InlineRef } from '@eevenkoto/vue';
</script>

<template>
  <InlineRef name="Cure Wounds" href="/spells/cure-wounds" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Visible label. |
| `href` | `string` | — | When set (and not `unlinked`), renders as `<a>`. |
| `unlinked` | `boolean` | `false` | Known term, no destination (`span` + `--unlinked`). |
| `locked` | `boolean` | `false` | Trailing lock Icon + visually hidden `lockedLabel`. |
| `lockedLabel` | `string` | `'Locked'` | Accessible lock name; override when localized. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-inline-ref-bg` | Hover/focus chip fill |
| `--eevenkoto-inline-ref-text` | Reference ink |
| `--eevenkoto-inline-ref-border-color` | Hover/focus chip border |
| `--eevenkoto-inline-ref-underline` | Link underline color |
| `--eevenkoto-inline-ref-border-width` | Chip border width |
| `--eevenkoto-inline-ref-radius` | Chip corner radius |
| `--eevenkoto-inline-ref-pad-block` / `--eevenkoto-inline-ref-pad-inline` | Inline chip padding |

---

## Input

**Layer:** Core · Atom · **Exports:** `Input` · **CSS:** `@eevenkoto/css/input.css`

**Vue slots:** `#icon`

Single-line **control chrome** from Tier 2 **`form-input`** tokens: fill, border, focus ring, invalid paint, sizes, optional search icon. The host is `.eevenkoto-input`; the native element is `.eevenkoto-input__field` (BEM element — **not** the [Field](#field) molecule).

### Why to use

Every product form should not invent its own text-box surface. Input owns fill, border, focus, and invalid chrome once; Field (or equivalent host markup) owns the labeling contract around it.

### When to use

**Do:**
- Nest Input inside **Field** for forms; pass matching `id` / `describedBy` / `invalid` from the Field message.
- Use `ariaLabel` only when there is genuinely no visible label (chrome search).
- Treat `placeholder` as an example value — never as the accessible name.

**Don't:**
- Don’t treat Input as a complete form field (no visible label + no Field).
- Don’t pass a visible-label string as Input `ariaLabel` when Field already has `label` — that duplicates the name.
- Don’t show `invalid` chrome without Field `error` text linked via `describedBy`.

### Input vs Field

| Need | Use |
| --- | --- |
| Form data entry (visible label, optional hint/error) | **[Field](#field)** wrapping Input |
| Shared text-box chrome only (this page) | **Input** |
| Header / toolbar search with no room for a visible label | **Input** + `ariaLabel` |
| Accessible name for a form control | Field’s visible `label` + `htmlFor` — **not** Input `ariaLabel` |
| Error / helper copy | Field `error` / `hint` — Input only receives `invalid` + `describedBy` |

Agents: default to **Field** for anything that looks like a form. Reach for bare Input only for chrome-only controls.

### Usage

Import `@eevenkoto/css/input.css` (and `@eevenkoto/css/icon.css` when `search` is enabled or a leading icon is rendered).

Form composition (label + error) lives on [Field](#field).

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/input.css';
import '@eevenkoto/css/icon.css';
import { Input } from '@eevenkoto/vue';

const query = ref('');
</script>

<template>
  <Input v-model:value="query" search aria-label="Search spells" placeholder="Fireball…" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Wire to Field `htmlFor` / `<label for>`. |
| `name` | `string` | — | Native `<input name>` for form submission. |
| `type` | `'text' \| 'search' \| 'email' \| 'password' \| 'tel' \| 'url' \| 'number'` | `'text'` (`'search'` when `search` is true) | Native `<input type>`. |
| `value` | `string` | — | Current input value. |
| `placeholder` | `string` | — | Example hint, not the accessible name. |
| `size` | `'sm' \| 'md'` | `'md'` | Control height/font scale (`control-sm` / `control-md`). |
| `ariaLabel` | `string` | — | `aria-label` when **no** visible Field label. |
| `describedBy` | `string` | — | `aria-describedby` (Field message id). |
| `invalid` | `boolean` | `false` | Invalid paint + `aria-invalid`. |
| `disabled` | `boolean` | `false` | Sets native `disabled` and opaque disabled tokens. |
| `search` | `boolean` | `false` | Pill + leading `search` Icon recipe. |
| `icon` | `string \| ReactNode` (slot in Vue/Astro) | `search` glyph when `search` is true | Custom leading icon (`icon` prop in HTML/React; `#icon` / `slot="icon"` in Vue/Astro). |
| `fullWidth` | `boolean` | `false` | Stretches wrapper to `inline-size: 100%` (`eevenkoto-input--full-width`). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-input-bg` | Field wrapper background |
| `--eevenkoto-input-text` | Input text color |
| `--eevenkoto-input-placeholder` | Placeholder ink |
| `--eevenkoto-input-icon` | Leading icon color |
| `--eevenkoto-input-border-color` | Field wrapper border color |
| `--eevenkoto-input-border-width` | Field wrapper border width |
| `--eevenkoto-input-radius` | Corner radius (`radius-full` when `search`) |
| `--eevenkoto-input-pad-block` / `--eevenkoto-input-pad-inline` | Wrapper padding |
| `--eevenkoto-input-gap` | Gap between leading icon and `<input>` |
| `--eevenkoto-input-font-size` | Font size (`control-*`) |

---

## LinkButton

**Layer:** Core · Atom · **Exports:** `LinkButton` · **CSS:** `@eevenkoto/css/link-button.css`

A LinkButton is a **real `<a>`** styled as a prominent marketing CTA. It looks related to [Button](#button) but is never a `<button>` and never shares `.eevenkoto-button`.

### Why to use

Call-to-action navigation needs a control that *looks* like a button so it can compete with surrounding chrome, but it must remain a link: it has a destination, can be opened in a new tab, and participates in the browser’s link model. Putting `href` on Button (or wrapping Button in an anchor) mixes those roles.

LinkButton keeps Button’s **control** color recipe so CTAs feel on-brand, then breaks the pressable silhouette: scooped corners only on the **inline-end**, and a forward **translate** on hover instead of Button’s press scale. Visited color is neutralized so a marketing CTA does not look “spent.”

### When to use

Use a LinkButton when the user should **go somewhere** and that destination is a primary, secondary, or ghost action link (hero, empty state, campaign banner, quiet back-to-catalog chrome). Use [Button](#button) when the user **does** something on the page. Use [InlineRef](#inline-ref) for terms inside running text.

**Do:**
- Use LinkButton for prominent “go to this URL” CTAs (Start playing, Get the book, Read the rules) and quiet chrome navigation (`ghost`).
- Use Primary for the main destination in a section; Secondary for a supporting destination; Ghost for low-emphasis back/utility navigation.
- Keep a visible `label` — CTAs are not icon-only.
- Use a trailing arrow when you want to reinforce forward motion (default icon position is right).
- Use `target="_blank"` only when a new tab is useful; wrappers automatically add `noopener noreferrer`.

**Don't:**
- Don’t put `href` on Button or wrap a Button in an `<a>`.
- Don’t use LinkButton for submit, dialog, or in-page actions — that is Button.
- Don’t use LinkButton inside a paragraph for a term — that is InlineRef (or a prose link).
- Don’t rely on a disabled LinkButton as the only explanation that a destination isn’t ready — prefer omitting it.

| Situation | Use |
| --- | --- |
| Hero / campaign “Start playing”, “Get the book” | LinkButton |
| Same-site page with a real URL | LinkButton |
| Form submit, dialog, add/remove, open a modal | Button |
| Term or “read more” in a paragraph | InlineRef (or prose link) |
| Destination not ready | Omit the CTA |

### Usage

When passing an `icon`, also import `@eevenkoto/css/icon.css`.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/link-button.css';
import { LinkButton } from '@eevenkoto/vue';
</script>

<template>
  <LinkButton href="/play" label="Start playing" />
</template>
```

### Props

| Arg / concern | Type | Required | Default | Description |
| --- | --- | --- | --- | --- |
| `href` | `string` | Yes | — | Destination URL. |
| `variant` | `'primary' \| 'secondary' \| 'ghost'` | No | `'primary'` | Maps to `eevenkoto-link-button--{variant}`. Host alone is also primary. |
| `label` | `string` | Yes | — | Visible chrome copy. |
| `size` | `'sm' \| 'md' \| 'lg'` | No | `'md'` | Maps to `--sm` / `--md` / `--lg`. |
| `disabled` | `boolean` | No | `false` | Removes `href`; adds `aria-disabled` + `tabindex="-1"`. Prefer omitting. |
| `icon` | `ButtonIconName` | No | — | From `BUTTON_ICON_NAMES`. |
| `iconPosition` | `'left' \| 'right'` | No | `'right'` when icon is set | Maps to `--icon-*`. |
| `target` | `string` | No | — | Native `target`. |
| `rel` | `string` | No | — | Native `rel`; `_blank` automatically adds `noopener noreferrer`. |
| `fullWidth` | `boolean` | No | `false` | Stretches the CTA across its container (`eevenkoto-link-button--full-width`). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-link-button-bg` | Resting background |
| `--eevenkoto-link-button-text` | Resting label color |
| `--eevenkoto-link-button-border-color` | Resting border color |
| `--eevenkoto-link-button-border-width` | Border stroke width |
| `--eevenkoto-link-button-icon` | Resting icon color |
| `--eevenkoto-link-button-bg-hover` | Hover background |
| `--eevenkoto-link-button-border-color-hover` | Hover border color |
| `--eevenkoto-link-button-bg-active` | Active/pressed background |
| `--eevenkoto-link-button-bg-disabled` | Disabled background |
| `--eevenkoto-link-button-text-disabled` | Disabled label color |
| `--eevenkoto-link-button-border-color-disabled` | Disabled border color |
| `--eevenkoto-link-button-icon-disabled` | Disabled icon color |
| `--eevenkoto-link-button-pad-block` | Block padding |
| `--eevenkoto-link-button-pad-inline` | Inline padding |
| `--eevenkoto-link-button-radius` | End-side corner radius |
| `--eevenkoto-link-button-nudge` | Hover/active translate distance |
| `--eevenkoto-link-button-font-size` | Type size (`control-*`) |
| `--eevenkoto-link-button-font-weight` | Type weight (`font-weight-bold`) |
| `--eevenkoto-link-button-line-height` | Line height (`line-height-tight`) |
| `--eevenkoto-link-button-text-shadow` | Label depth shadow |
| `--eevenkoto-link-button-box-shadow` | Control elevation shadow |
| `--eevenkoto-link-button-gradient-start` / `--eevenkoto-link-button-gradient-middle` / `--eevenkoto-link-button-gradient-end` | Resting gradient stops |
| `--eevenkoto-link-button-gradient-start-hover` / `--eevenkoto-link-button-gradient-middle-hover` / `--eevenkoto-link-button-gradient-end-hover` | Hover gradient stops |

See **Tier 3 — Component Scoping** for the private-bridge pattern.

---

## Paragraph

**Layer:** Core · Atom · **Exports:** `Paragraph` · **CSS:** `@eevenkoto/css/paragraph.css`

Paragraph styles body copy using Tier 2 `--eevenkoto-font-size-body-*` tokens (never raw `sm`/`md`/`lg` scale steps).

### Why to use

Consistent body type keeps reading rhythm stable across pages and themes. Semantic sizes let density or theme remaps change roles without renaming the rem ladder.

### When to use

Use Paragraph for multi-sentence body copy. Prefer Heading for titles and Caption for short metadata.

**Do:**
- Use Paragraph for body copy and supporting prose.
- Pick size from body roles (`sm` / `md` / `lg`).
- Use Secondary tone for de-emphasized supporting paragraphs.

**Don't:**
- Don’t use Paragraph as a page or section title — use Heading.
- Don’t use Paragraph for one-line metadata — use Caption.
- Don’t combine `sm` + `secondary` to fake Caption — Caption owns caption size and tertiary ink.
- Don’t hard-code rem or Tier 1 `--eevenkoto-font-size-md` in local CSS.

### Paragraph vs Caption

| Need | Use |
| --- | --- |
| Multi-sentence body or supporting prose | **Paragraph** |
| Timestamp, field helper, or one-line metadata | **[Caption](#caption)** |
| Softer body copy (still a paragraph) | Paragraph `tone="secondary"` |
| Quiet metadata (not body) | Caption — uses `content-tertiary`, not Paragraph secondary |

Agents: default to Paragraph for readable content. Caption is for chrome/metadata beside UI, not a smaller paragraph.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/paragraph.css';
import { Paragraph } from '@eevenkoto/vue';
</script>

<template>
  <Paragraph text="Body copy." size="md" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | Body copy (Astro also accepts the default slot). |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Semantic body size role (`body-sm` / `body-md` / `body-lg`). |
| `tone` | `'primary' \| 'secondary'` | `'primary'` | Content color tone. |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-paragraph-color` | Body text color (`content-primary`) |
| `--eevenkoto-paragraph-font-size` | Body size (`font-size-body-*`) |
| `--eevenkoto-paragraph-font-family` | Font family (`font-sans`) |
| `--eevenkoto-paragraph-font-weight` | Font weight (`font-weight-regular`) |
| `--eevenkoto-paragraph-line-height` | Line height (`line-height-body`) |
| `--eevenkoto-paragraph-margin-block` | Block margin |

---

## Popover

**Layer:** Core · Atom · **Exports:** `Popover` · **CSS:** `@eevenkoto/css/popover.css`

**Vue slots:** `#default`

A **Popover** is a raised floating panel: `surface-raised` fill plus the umbra + penumbra depth shadows. It is a **panel only** — CSS chrome, placement, optional arrow, and a portal open recipe. The DS does **not** ship open/close JS, focus traps, or collision flipping.

### Why to use

Short-lived secondary content — entity previews, compact help, a small menu shell — needs an elevated surface next to a trigger without the weight of a dialog. Popover is that chrome; the app still owns show/hide, focus, and collision.

### When to use

**Do:**
- Use the panel as chrome and let the **app** own show/hide, delays, Escape, and collision.
- Anchor preview tooltips on **InlineRef links** (Core). Use Domain [EntityRef](#entity-ref) when closed kinds are required.
- Nest [TooltipCard](#tooltip-card) for header / body / footer inside the panel.
- Prefer `fixed` + portal to `body` when the trigger lives in scrolling or overflowing prose.

**Don't:**
- Don’t assume a Button trigger — Storybook demos once used buttons for convenience only.
- Don’t put Floating UI / Popper inside `@eevenkoto/css`. Positioning math stays in the app (or a future optional helper package).
- Don’t use Popover for blocking multi-step flows — that is a dialog pattern with focus management you own carefully.
- Don’t double chrome: either plain content in Popover, or TooltipCard nested (it sheds its own border/shadow as a direct child).

**Danger:** Popover is CSS-only. Without app script the absolute demos stay visible for Storybook; in product you must toggle visibility (`hidden`, `--open` / `data-open`, or the native Popover API) and manage focus for `role="dialog"`.

### What the DS owns vs the app

| Concern | Owner |
| --- | --- |
| Surface, shadow, arrow, placement classes | DS (`popover.css`) |
| `fixed` open motion (`duration-4`) | DS |
| Hover / focus delays, Escape, scroll reposition | App (e.g. TooltipManager) |
| Collision flipping / viewport clamp | App |
| Entity lookup + HTML body | App |
| Trigger markup | App — typically InlineRef (Core) or EntityRef (Domain) |
| Focus trap / restore for `role="dialog"` | App — the DS does not ship dialog behavior |

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/popover.css';
import { Popover } from '@eevenkoto/vue';
</script>

<template>
  <Popover placement="bottom" :arrow="true" label="Paralyzed" role="note">
    …
  </Popover>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placement` | `'top' \| 'top-start' \| 'top-end' \| 'bottom' \| 'bottom-start' \| 'bottom-end' \| 'left' \| 'right'` | `'bottom'` | Absolute placement. Ignored when `fixed`. |
| `arrow` | `boolean` | `false` | Renders `__arrow`. |
| `fixed` | `boolean` | `false` | Portal / JS-positioned overlay (`z-tooltip`). |
| `open` | `boolean` | `false` | Visible state for `fixed` panels. |
| `matchTriggerWidth` | `boolean` | `false` | Sets `min-inline-size: 100%` (and stretches nested Menu) in anchored mode. |
| `label` | `string` | — | `aria-label` on the panel. |
| `id` | `string` | — | Panel element `id` for `aria-controls` / `aria-describedby` (React, Vue, and Astro HTML attributes). |
| `content` | `string` | — | HTML package: panel inner HTML. |
| `role` | `'dialog' \| 'tooltip' \| 'note' \| 'group'` | — | Optional ARIA role. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-popover-bg` | Panel fill (`surface-raised`) |
| `--eevenkoto-popover-text` | Panel ink (`content-primary`) |
| `--eevenkoto-popover-border-color` | Panel and arrow stroke (`boundary-subtle`) |
| `--eevenkoto-popover-border-width` | Panel and arrow stroke width (`line-width-sm`) |
| `--eevenkoto-popover-radius` | Panel corner radius (`radius-md`) |
| `--eevenkoto-popover-padding` | Inner padding (`space-3`) |
| `--eevenkoto-popover-shadow` | Umbra + penumbra depth shadow |
| `--eevenkoto-popover-offset` | Gap between trigger and anchored panel (`space-2`) |
| `--eevenkoto-popover-max-inline-size` | Max panel inline size (`32rem`) |
| `--eevenkoto-popover-arrow-size` | Rotated square arrow size (`space-2`) |

---

## ProgressBar

**Layer:** Core · Atom · **Exports:** `ProgressBar` · **CSS:** `@eevenkoto/css/progress-bar.css`

A thin `role="progressbar"` indicator. Hidden until `active`; **indeterminate** unless `value` is given. With `fixed` it becomes a `0.3rem` bar at the viewport top (`--eevenkoto-z-toast`).

### Why to use

Shared motion, `prefers-reduced-motion` fallback (static 65% fill), forced-colors and print behavior for page-transition and upload feedback.

### When to use

- Use `fixed` + `tone="accent"` or `"primary"` for page-navigation progress; toggle `active` from your router.
- Use `value` for known-length work like uploads.
- Don't use it for form-step position — use [Stepper](#stepper).

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/progress-bar.css';
import { ProgressBar } from '@eevenkoto/vue';
</script>

<template>
  <ProgressBar :active="true" :fixed="true" :value="40" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | DOM id. |
| `active` | `boolean` | `false` | Visible; sets `aria-busy`. Otherwise `aria-hidden`. |
| `tone` | `'primary' \| 'accent'` | `'primary'` | Turquoise or gold fill. |
| `fixed` | `boolean` | `false` | Pin to viewport top. |
| `label` | `string` | `'Loading'` | Accessible name. |
| `value` | `number` | — | Determinate 0–100 (clamped). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-progress-bar-track-bg` | Track background (`surface-sunken`) |
| `--eevenkoto-progress-bar-fill-bg` | Active fill (`control-primary` or `content-accent-strong`) |
| `--eevenkoto-progress-bar-height` | Track thickness (`0.4rem`) |
| `--eevenkoto-progress-bar-scale` | Determinate fill ratio (`0`–`1`, set from `value`) |

---

## Property

**Layer:** Core · Atom · **Exports:** `Property` · **CSS:** `@eevenkoto/css/property.css`

**Vue slots:** `#default`

A Property is one label → value row inside a definition list. Use [PropertyList](#propertylist) when you have several rows (statblock vitals, details).

### Why to use

Pair a definition term with its value without inventing a new layout. The atom keeps `dt`/`dd` semantics so assistive tech reads the association.

### When to use

Use Property inside a `dl` (PropertyList) for keyed facts. Do not use it for running prose or for interactive form fields (use Field).

### Usage

Wrap standalone `Property` rows inside a `<dl>` (or use `PropertyList`).

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/property.css';
import { Property } from '@eevenkoto/vue';
</script>

<template>
  <dl class="eevenkoto-property-list">
    <Property label="Puolustus" value="15" />
  </dl>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | **required** | Definition term (`<dt>`). CSS appends the colon. |
| `value` | `string` (HTML/Vue/Astro) / `ReactNode` (React) | — | Definition value (`<dd>`; Vue and Astro also accept the default slot). |
| `valueHtml` | `string` | — | Trusted pre-rendered inline HTML for `<dd>` (takes precedence over `value`). |
| `meta` | `string \| string[]` | — | Optional secondary metadata line(s) stacked inside `<dd>` (`.eevenkoto-property__meta`). |
| `id` | `string` | — | Row wrapper `<div id>` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

`property.css` covers both `Property` and `PropertyList`:

| Token | Purpose |
| --- | --- |
| `--eevenkoto-property-label-color` | `<dt>` ink (`content-primary`) |
| `--eevenkoto-property-value-color` | `<dd>` ink (`content-primary`) |
| `--eevenkoto-property-meta-color` | Secondary `.eevenkoto-property__meta` ink (`content-secondary`) |
| `--eevenkoto-property-card-bg` | Card layout tile background (`surface-subtle`) |
| `--eevenkoto-property-card-border-color` | Card layout tile border (`boundary-subtle`) |
| `--eevenkoto-property-emphasis-border-color` | Top/bottom brass Stamp border on `emphasized` items (`content-accent-strong`) |
| `--eevenkoto-property-font-size` | Row font size (`font-size-body-md`) |
| `--eevenkoto-property-font-family` | Row font family (`font-sans`) |
| `--eevenkoto-property-line-height` | Row line height (`line-height-body`) |
| `--eevenkoto-property-label-weight` | `<dt>` font weight (`font-weight-bold`) |
| `--eevenkoto-property-gap` | Gap after `<dt>` colon (`0.35em`) |
| `--eevenkoto-property-list-gap` | Gap between `PropertyList` rows (`space-3`) |
| `--eevenkoto-property-list-margin-block` | `PropertyList` block margin (`0`) |
| `--eevenkoto-property-list-cols` | Grid column count (`2` by default) |
| `--eevenkoto-property-list-divider-color` | Divided layout hairline (`boundary-subtle`) |

---

## Radio

**Layer:** Core · Atom · **Exports:** `Radio` · **CSS:** `@eevenkoto/css/radio.css`

**Vue slots:** `#badge`

Accessible single-choice radio button consuming Tier 2 form tokens (`--eevenkoto-color-control-secondary-*`, `--eevenkoto-color-surface-sunken`). Renders a native `<input type="radio">` wrapped in a `<label class="eevenkoto-radio">`.

### Why to use

Mutually exclusive choices need clear affordance, keyboard arrow navigation, and flexible presentations ranging from compact inline options to rich trait cards or selection tiles.

### When to use

**Do:**
- Use Radio for mutually exclusive options in a list or group.
- Use `variant="card"` for descriptive options with secondary text and pricing.
- Use `variant="tile"` for compact grid-aligned options (e.g. dice steps or category tags).
- Group related options with **RadioGroup** to provide a shared `<legend>` and managed value state.

**Don't:**
- Don't use Radio when multiple selections are allowed — use **Checkbox**.
- Don't leave a radio button without a matching `name` attribute connecting it to its set.

### Radio vs other form controls

| User Task | Recommended Component | Why | When NOT to use Radio |
| --- | --- | --- | --- |
| **Pick 1 from 2–5 visible options** (e.g. Melee vs Ranged, Light/Medium/Heavy) | **Radio** / **RadioGroup** | Mutually exclusive. All options are visible simultaneously for instant scanning. | If user can select more than one, use **Checkbox** / **CheckboxGroup**. |
| **Pick 1 from 6+ options** (e.g. 12 weapon classes, 20 spells) | **Select** | Compact dropdown. Prevents long lists from cluttering the viewport. | Don't use Radio when vertical space is limited and option count > 5. |
| **Switch views, document tabs, or modes** (2–4 short choices) | **SegmentedControl** | Compact horizontal connected pill toolbar. Optimized for in-page views/tabs. | Not for detailed forms or options needing mechanics descriptions. |
| **Independent on/off toggle** (e.g. "I accept rules") | **Checkbox** | Standard binary state. Radios should never be used alone without a counterpart. | Never use a single radio button as an on/off switch. |
| **Numeric rank or quantity** (e.g. ranks 0–5) | **Stepper** | One-tap `+` / `−` adjustments with min/max bounds. | Don't create 6 radio buttons for numbers 0, 1, 2, 3, 4, 5. |

### Choosing Radio variants: Default vs Card vs Tile

- **Use default inline Radio** (`variant="default"`): For simple single-line options in standard vertical form lists without secondary copy.
- **Use card Radio** (`variant="card"`): When options require **secondary descriptions**, **mechanics explanations**, or **price badges** (e.g. Melee vs Ranged weapon types with reach/range rules).
- **Use tile Radio** (`variant="tile"`): For compact, categorical choices arranged in a multi-column grid (e.g. Armor categories: "Kevyt", "Keskiraskas", "Raskas" in a 3-column row, or dice tier pickers).

### Usage

Import `@eevenkoto/css/radio.css` (and `@eevenkoto/css/badge.css` when passing `badge`).

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/radio.css';
import { Radio } from '@eevenkoto/vue';

const val = ref('kantama');
</script>

<template>
  <Radio
    name="weaponType"
    value="kantama"
    label="Kantama-ase"
    description="KET · Kantama 20/60 m"
    variant="card"
    :checked="val === 'kantama'"
    @change="val = 'kantama'"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Native `<input id>`. |
| `name` | `string` | — | Name of the radio button group (inherited when inside `RadioGroup`; provide on standalone radios). |
| `value` | `string` | **required** | Value submitted when selected. |
| `label` | `string` | **required** | Accessible visible label. |
| `description` | `string` | — | Secondary descriptive copy. |
| `badge` | `string` | — | Right-aligned badge or tag. |
| `checked` | `boolean` | `false` | Controlled checked state. |
| `defaultChecked` | `boolean` | — | Initial checked state when uncontrolled. |
| `disabled` | `boolean` | `false` | Disabled state. |
| `invalid` | `boolean` | `false` | Invalid validation state (`aria-invalid="true"`). |
| `variant` | `'default' \| 'card' \| 'tile'` | `'default'` | Visual display variant. |
| `card` | `boolean` | `false` | Convenience boolean alias for `variant="card"`. |
| `size` | `'sm' \| 'md'` | `'md'` | Sizing scale. |
| `ariaLabel` | `string` | — | `aria-label` override on the `<input>`. |
| `ariaDescribedBy` | `string` | — | `aria-describedby` id(s) on the `<input>`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-radio-bg` | Row/card/tile background |
| `--eevenkoto-radio-text` | Label color |
| `--eevenkoto-radio-desc-color` | Secondary description color |
| `--eevenkoto-radio-border-color` | Row/card/tile border color |
| `--eevenkoto-radio-border-width` | Row/card/tile border width |
| `--eevenkoto-radio-radius` | Row/card/tile corner radius |
| `--eevenkoto-radio-pad-block` / `--eevenkoto-radio-pad-inline` | Row/card/tile padding |
| `--eevenkoto-radio-gap` | Gap between indicator and label |
| `--eevenkoto-radio-control-size` | Radio circle diameter |
| `--eevenkoto-radio-control-bg` / `--eevenkoto-radio-control-bg-hover` | Unchecked circle fill |
| `--eevenkoto-radio-control-border` / `--eevenkoto-radio-control-border-hover` | Unchecked circle border |
| `--eevenkoto-radio-control-border-width` | Circle border width |
| `--eevenkoto-radio-dot` | Default inner dot fill |
| `--eevenkoto-radio-checked-border` / `--eevenkoto-radio-checked-border-hover` | Checked circle border |
| `--eevenkoto-radio-checked-dot` / `--eevenkoto-radio-checked-dot-hover` | Checked inner dot fill |
| `--eevenkoto-radio-invalid-border` | Invalid circle/card border |
| `--eevenkoto-radio-disabled-bg` / `--eevenkoto-radio-disabled-border` / `--eevenkoto-radio-disabled-dot` | Disabled circle tuple |

---

## Scroll

**Layer:** Core · Atom · **Exports:** `Scroll` · **CSS:** `@eevenkoto/css/scroll.css`

**Vue slots:** `#default`

Portable overflow host. Default axis is horizontal (`x`) for wide tables.

### Why to use

Wide tables and tall panels overflow the frame. Scroll owns the overflow axis (and sticky cues when composed) so hosts like TableShell do not invent one-off `overflow` CSS per layout.

### When to use

Wrap content that may exceed the viewport or frame. TableShell enables Scroll by default around Table.

**Do:**
- Use Scroll for overflow, not for decorative clipping alone.
- Pair with sticky index columns via TableShell.

**Don't:**
- Don’t hide essential content behind scroll without a sticky cue when possible.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/scroll.css';
import { Scroll } from '@eevenkoto/vue';
</script>

<template>
  <Scroll axis="x">…</Scroll>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `axis` | `'x' \| 'y' \| 'both'` | `'x'` | Overflow axis (`eevenkoto-scroll--x` / `--y` / `--both`). |
| `content` | `string` | — | HTML package: inner HTML (`children` / default slot in React, Vue, and Astro). |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-scroll-max-block` | Maximum block size when scrolling vertically (`--y` / `--both`) |

---

## Select

**Layer:** Core · Atom · **Exports:** `Select` · **CSS:** `@eevenkoto/css/select.css`

**Vue slots:** `#default`, `#icon`

Native dropdown picker wrapped in styled `.eevenkoto-select` chrome (`<span class="eevenkoto-select">` + `<select class="eevenkoto-select__field">` + `chevron-down` Icon). Consumes Tier 2 **`form-input`** tokens: border, background, focus ring, and invalid states.

### Why to use

Dropdown selection from a list of 5+ mutually exclusive choices without taking up vertical canvas space. Native `<select>` guarantees touch platform support (iOS / Android wheel pickers), keyboard typeahead, and full accessibility support out of the box.

### When to use

**Do:**
- Use Select when space is limited and there are 5 or more options.
- Use grouped options (`optgroup`) to organize large option sets into categories.
- Wrap with **Field** for visible labels, hints, and error messaging in forms.

**Don't:**
- Don't use Select for binary choices (Yes/No) — use **Checkbox** or **RadioGroup**.
- Don't use Select when options should be scannable simultaneously — use **RadioGroup** or **SegmentedControl**.

### Select vs other form controls

| User Task | Recommended Component | Why | When NOT to use Select |
| --- | --- | --- | --- |
| **Pick 1 from 6+ choices** (e.g. Weapon class, 15 preset equipment items, languages) | **Select** | Compact single-line control. Native OS pickers on mobile devices. Supports `<optgroup>`. | If there are only 2–5 options, prefer **RadioGroup** so all options are visible. |
| **Pick 1 from 2–5 visible choices** (e.g. Melee vs Ranged, Light/Medium/Heavy) | **RadioGroup** | Options are visible simultaneously without requiring an initial click/tap to open. | If canvas space is strictly constrained (e.g. dense table cells), Select is acceptable. |
| **Switch views, tabs, or document versions** (2–4 short choices) | **SegmentedControl** | Horizontal connected pill layout designed for in-page mode switching. | Select is for form data collection, not layout switching. |
| **Pick multiple items (0 to N)** | **CheckboxGroup** | Select is single-choice native dropdown in Eevenkoto. | Never use Select for multi-select. |
| **Bounded numeric step** (e.g. ranks 0–5) | **Stepper** | One-tap `+` / `−` adjustments with min/max bounds. | Don't create dropdown lists for numbers 0 to 5. |

### Decision Guide: Option count & canvas space

1. **2–4 options**:
   - For view/mode switching → **SegmentedControl**
   - For form data entry → **RadioGroup** (all choices visible for comparison)
2. **5–7 options**:
   - If options have secondary mechanics descriptions → **RadioGroup `variant="card"`**
   - If space is limited or options are simple strings → **Select**
3. **8+ options**:
   - Always choose **Select**. Use `optgroup` (via `groups: [{ label: 'Group', options: [...] }]`) to organize large lists into scannable subcategories.

### Usage

Import both `@eevenkoto/css/select.css` and `@eevenkoto/css/icon.css` (Select renders the `chevron-down` Icon atom).

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/select.css';
import '@eevenkoto/css/icon.css';
import { Select } from '@eevenkoto/vue';

const quality = ref('standard');
</script>

<template>
  <Select
    v-model:value="quality"
    :options="[
      { value: 'crude', label: 'Karkea' },
      { value: 'standard', label: 'Tavallinen' },
    ]"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Wire to Field `htmlFor` / `<label for>`. |
| `name` | `string` | — | Native `<select name>` attribute. |
| `options` | `SelectOption[]` | `[]` | Flat `<option>` items (`{ value, label, disabled? }`). |
| `groups` | `SelectOptionGroup[]` | `[]` | Categorized `<optgroup>` sets (`{ label, options }`); may be combined with `options`. |
| `value` | `string` | — | Controlled selected value. |
| `defaultValue` | `string` | — | Initial selected value when `value` is omitted. |
| `placeholder` | `string` | — | Disabled placeholder `<option value="">` for empty selection. |
| `ariaLabel` | `string` | — | `aria-label` when **no** visible Field label. |
| `describedBy` | `string` | — | `aria-describedby` (Field message id). |
| `disabled` | `boolean` | `false` | Disabled state (`eevenkoto-select--disabled` + native `disabled`). |
| `invalid` | `boolean` | `false` | Invalid validation state (`eevenkoto-select--invalid` + `aria-invalid="true"`). |
| `size` | `'sm' \| 'md'` | `'md'` | Sizing scale. |
| `fullWidth` | `boolean` | `false` | Stretches wrapper to `inline-size: 100%` (`eevenkoto-select--full-width`). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-select-bg` | Field wrapper background |
| `--eevenkoto-select-text` | Selected option text color |
| `--eevenkoto-select-icon` | Trailing chevron icon color |
| `--eevenkoto-select-border-color` | Field wrapper border color |
| `--eevenkoto-select-border-width` | Field wrapper border width |
| `--eevenkoto-select-radius` | Corner radius (`radius-sm`) |
| `--eevenkoto-select-pad-block` / `--eevenkoto-select-pad-inline` | Field padding |
| `--eevenkoto-select-pad-inline-end` | Trailing space reserved for chevron |
| `--eevenkoto-select-font-size` | Font size (`control-*`) |

---

## Stat

**Layer:** Core · Atom · **Exports:** `Stat` · **CSS:** `@eevenkoto/css/stat.css`

**Stat** is a numeric **display chip** for content (scores, modifiers, saves). It consumes surface / content / accent tokens — **not** the feedback domain. Interactive or status chips stay on [Badge](#badge) / [Chip](#chip).

### Why to use

Ability math needs scannable glyphs with distinctive silhouettes. Stat encodes that geometry once so AbilityScore can compose three chips without one-off CSS per cell.

### When to use

**Do:**
- Ability score / modifier / save glyphs.
- Other prominent numeric badges that are not feedback status.
- Compose via AbilityScore when building the standard triad.

**Don't:**
- Don’t use Stat for readiness / severity — that is [Badge](#badge).
- Don’t invent local OKLCH; bridge to Tier 2 (`surface-*`, `content-accent`).
- Don’t hard-code `9999px` for disks — use `--eevenkoto-radius-full`.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/stat.css';
import { Stat } from '@eevenkoto/vue';
</script>

<template>
  <Stat value="+3" shape="arch" size="lg" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | — | Displayed number / signed modifier. |
| `shape` | `'disk' \| 'arch' \| 'shield'` | `'disk'` | Geometry. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Shared size ladder. |
| `emphasis` | `boolean` | `false` | Deep accent border + thicker stroke/outline. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-stat-bg` | Fill (`arch` sets a subtle gradient by default) |
| `--eevenkoto-stat-text` | Value ink |
| `--eevenkoto-stat-border-color` | Stroke (defaults to `content-accent`) |
| `--eevenkoto-stat-border-width` | Stroke width |
| `--eevenkoto-stat-emphasis-outline` | Outer ring color when `emphasis` is set (`content-accent-strong`) |
| `--eevenkoto-stat-size` | Inline box size (`4rem` default) |
| `--eevenkoto-stat-height` | Block box size (defaults to `--eevenkoto-stat-size`; taller on `shield`) |
| `--eevenkoto-stat-radius` | Corner recipe |
| `--eevenkoto-stat-font-family` | Font family (`font-sans`) |
| `--eevenkoto-stat-font-weight` | Font weight (`font-weight-bold`) |
| `--eevenkoto-stat-font-size` | Type size |
| `--eevenkoto-stat-shadow` | Depth shadow |

Required CSS: `stat.css`.

---

## Status Dot

**Layer:** Core · Atom · **Exports:** `StatusDot` · **CSS:** `@eevenkoto/css/status-dot.css`

An unlabeled **readiness pip**. Same `intent` set as [Badge](#badge). Host alone is **neutral**. A `--eevenkoto-color-surface-canvas` ring keeps the pip readable on a sunken sidebar.

### Why to use

Tree navigation and dense catalogs need a color + shape cue for draft vs ready without a word beside every row. StatusDot is that pip so products do not hide Badge labels or invent `.nav-valmius` CSS.

### When to use

**Do:**
- Put a pip at the **end** of a [Menu](#menu) item (`status` on the entry).
- Put a pip at the **start** of a [CatalogTile](#catalog).
- Always pass `label` for assistive tech; localize it (*Valmis*, *Vedos*).

**Don't:**
- Don’t replace a labeled page-header chip (“Valmis”) with StatusDot — that is [Badge](#badge) (`dot` + label).
- Don’t use StatusDot as a click target — that is Chip or Menu.
- Don’t omit `label`; a pip without a name is silent to AT.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/status-dot.css';
import { StatusDot } from '@eevenkoto/vue';
</script>

<template>
  <StatusDot intent="success" label="Valmis" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Accessible name (`aria-label`). No visible text. |
| `intent` | `'neutral' \| 'info' \| 'success' \| 'caution' \| 'critical' \| 'admin'` | `'neutral'` | Feedback fill. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-status-dot-fill` | Pip fill (`feedback-*-solid-background`) |
| `--eevenkoto-status-dot-ring` | Contrast ring (`surface-canvas`) |
| `--eevenkoto-status-dot-size` | Pip diameter (`0.7rem`) |

---

## Swatch

**Layer:** Core · Atom · **Exports:** `Swatch` · **CSS:** `@eevenkoto/css/swatch.css`

A **color sample** atom for arbitrary data pigments — heraldry tinctures, dye swatches, character token colors, or filter chips. Host alone renders **md** (`1.6rem`) + **circle** (`--eevenkoto-radius-full`) with a `--eevenkoto-color-boundary-strong` hairline so light and dark fills hold their edge on every surface.

### Why to use

Product data often carries user-chosen or world-authored colors (faction banners, dye vials, map markers) that do not belong to the semantic feedback palette. Swatch encapsulates the inline `--eevenkoto-swatch-color` bridge, hairline contrast boundary, `forced-colors: active` preservation (`forced-color-adjust: none`), and `print-color-adjust: exact` in one shared atom.

### When to use

**Do:**
- Render data-driven pigments (heraldry, equipment dyes, map layers) with a hairline boundary.
- Pass `label` when the swatch stands alone; omit `label` when paired next to visible text (decorative `aria-hidden="true"`) or use [Chip](#chip) `swatchColor`.
- Use `shape="rounded"` when matching square/tile controls, or keep the default `circle` alongside inline labels.

**Don't:**
- Don’t use Swatch for workflow readiness or status — use [StatusDot](#status-dot) or [Badge](#badge).
- Don’t make Swatch an interactive button — use [Chip](#chip) with `swatchColor` when the user selects or toggles a color filter.
- Don’t pass a duplicate `label` when the color name is already printed next to it.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/swatch.css';
import { Swatch } from '@eevenkoto/vue';
</script>

<template>
  <Swatch color="#2c7a7b" label="Myrskynvihreä" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `color` | `string` | — | CSS color value bound to `--eevenkoto-swatch-color`. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Sample box size (`1.2rem` / `1.6rem` / `2.4rem`). |
| `shape` | `'circle' \| 'rounded'` | `'circle'` | Circle (`radius-full`) or rounded square (`radius-sm`). |
| `label` | `string` | — | Accessible name (`role="img"` + `aria-label`). Omit when decorative. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-swatch-color` | Sampled CSS color value (`transparent` fallback) |
| `--eevenkoto-swatch-size` | Sample box size (`1.2rem` / `1.6rem` / `2.4rem`) |
| `--eevenkoto-swatch-radius` | Corner radius (`radius-full` or `radius-sm`) |
| `--eevenkoto-swatch-border-color` | Contrast stroke (`boundary-strong`) |
| `--eevenkoto-swatch-border-width` | Contrast stroke width (`line-width-sm`) |

---

## TableCell

**Layer:** Core · Atom · **Exports:** `TableCell` · **CSS:** `@eevenkoto/css/table-cell.css`

**Vue slots:** `#default`

`th` / `td` atom with kinds `index`, `numeric`, and `text`. The Table molecule composes these cells.

### Why to use

Tabular columns need distinct alignment and width roles (`index`, `numeric`, `text`) plus optional angled numeric headers without repeating cell CSS across custom tables.

### When to use

Compose `TableCell` automatically via [Table](#table), or use `TableCell` directly when building custom `<thead>` / `<tbody>` rows (pass `inTable` under `.eevenkoto-table` to omit redundant default classes).

### Usage

HTML uses a `text` (or `html`) prop. React, Vue, and Astro use children / the default slot.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/table-cell.css';
import { TableCell } from '@eevenkoto/vue';
</script>

<template>
  <tr>
    <TableCell header scope="col" kind="numeric" angled>Lvl</TableCell>
    <TableCell>Body cell</TableCell>
  </tr>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `kind` | `'index' \| 'numeric' \| 'text'` | `'text'` | Column role (`eevenkoto-table-cell--*`). |
| `inTable` | `boolean` | `false` | Omits redundant host/`--text` classes when nested under `.eevenkoto-table`. |
| `text` | `string` | — | Plain-text cell copy (`children` / default slot in React, Vue, and Astro). |
| `html` | `string` | — | Trusted pre-rendered inline HTML (takes precedence over `text`). |
| `header` | `boolean` | `false` | Renders `<th>` instead of `<td>`. |
| `scope` | `'col' \| 'row' \| 'colgroup' \| 'rowgroup'` | — | `scope` attribute when `header` is `true`. |
| `colSpan` | `number` | — | `colspan` attribute. |
| `rowSpan` | `number` | — | `rowspan` attribute. |
| `angled` | `boolean` | `false` | Wraps header label for angled numeric heads (`numeric` + `header`). |
| `attributes` | `TableElementAttributes` | — | Extra HTML/data/ARIA attributes on `<th>` / `<td>`. |
| `tabIndex` | `number` | — | `tabindex` attribute (HTML/Astro; React/Vue via host attributes). |
| `id` | `string` | — | Cell element `id` (React, Vue, and Astro HTML attributes, or `attributes.id` in HTML). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-table-cell-color` | Cell text color (`content-primary`) |
| `--eevenkoto-table-cell-font-size` | Cell font size (`font-size-body-md`) |
| `--eevenkoto-table-cell-font-family` | Cell font family (`font-sans`) |
| `--eevenkoto-table-cell-padding-block` | Block cell padding (`space-2`) |
| `--eevenkoto-table-cell-padding-inline` | Inline cell padding (`space-3`) |
| `--eevenkoto-table-cell-border-color` | Bottom rule color (`boundary-subtle`) |
| `--eevenkoto-table-cell-border-width` | Bottom rule thickness (`line-width-sm`) |

---

## Toast

**Layer:** Core · Atom · **Exports:** `Toast` · **CSS:** `@eevenkoto/css/toast.css`

**Vue slots:** `#default`

A lightweight, accessible **floating feedback notification** atom. Host alone is **subtle**, **neutral**, **inline**, and **visible**.

### Why to use

Interactive tools, workshops, and content authoring flows require immediate, unobtrusive confirmation after actions like copying to clipboard, auto-saving, or toggling state. Toast encapsulates the visual presentation, icon mapping, accessible ARIA roles, and motion transitions without coupling you to a complex singleton runtime.

### When to use

**Do:**
- Use for transient success, status updates, or brief non-blocking warnings (e.g., "Kopioitu leikepöydälle!").
- Let `intent` automatically select appropriate icons and ARIA attributes (`status` vs `alert`).
- Pair with `placement="fixed-bottom-right"` or `placement="fixed-bottom-center"` when anchoring to viewport edge.
- Use `visible={false}` / `--hidden` to smoothly transition out.

**Don't:**
- Don't use Toast for critical errors requiring explicit user confirmation — use a permanent [Notice](#notice) or dialog instead.
- Don't put interactive links or action buttons inside a Toast; toasts are transient and disappear quickly.
- Don't overload toasts with paragraphs of text; keep them to a single concise sentence.

### Usage

Import `@eevenkoto/css/icon.css` alongside `@eevenkoto/css/toast.css` (Toast renders an intent Icon unless `icon: false`).

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/toast.css';
import '@eevenkoto/css/icon.css';
import { Toast } from '@eevenkoto/vue';

const showToast = ref(true);
</script>

<template>
  <Toast
    text="Varustetiedot kopioitu!"
    intent="success"
    placement="fixed-bottom-right"
    :visible="showToast"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `text` | `string` | — | Toast message content. |
| `intent` | `'neutral' \| 'info' \| 'success' \| 'caution' \| 'critical' \| 'admin'` | `'neutral'` | Semantic feedback intent and default icon. |
| `variant` | `'subtle' \| 'solid'` | `'subtle'` | Fill intensity variant. |
| `placement` | `'inline' \| 'fixed-bottom-right' \| 'fixed-bottom-center'` | `'inline'` | Positioning strategy. |
| `visible` | `boolean` | `true` | Visibility state for entry/exit transitions. |
| `hidden` | `boolean` | `false` | Convenience inverse alias for `visible={false}` (`eevenkoto-toast--hidden`). |
| `icon` | `IconName \| false` | *intent default* | Optional icon override, or `false` to omit icon. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-toast-bg` | Surface background (`surface-raised` in subtle, `feedback-*-solid-background` in solid) |
| `--eevenkoto-toast-text` | Message ink |
| `--eevenkoto-toast-icon` | Leading icon color |
| `--eevenkoto-toast-border-color` | Toast border color |
| `--eevenkoto-toast-border-width` | Toast border width |
| `--eevenkoto-toast-radius` | Corner radius (`radius-md`) |
| `--eevenkoto-toast-pad-block` / `--eevenkoto-toast-pad-inline` | Padding |
| `--eevenkoto-toast-gap` | Gap between icon and message |
| `--eevenkoto-toast-font-size` | Font size (`control-md`) |
| `--eevenkoto-toast-box-shadow` | Elevation shadow |

---

## Card

**Layer:** Core · Molecule · **Exports:** `Card` · **CSS:** `@eevenkoto/css/card.css`

**Vue slots:** `#headerActions`, `#header`, `#default`, `#actions`, `#footer`

Self-contained **1920s Letterpress Calling Card** surface. The host is an `<article>` wrapping optional `<header>`, flow (`<p>`, …), and `<footer>`, framed by a guillotine-cut `0px` outer border, a `4px` paper margin, and a concave-scooped inner passe-partout hairline (`::before`). The host class alone styles those tags — no region BEM is required for the default look. Host alone is a flat raised calling card with compartment dividers and no interaction affordance.

### Why to use

Item entries, paywall summaries, and other self-contained chunks need a surface with optional title and footer chrome — not a full page layout and not a bare Frame. Card owns that sectioned calling card so products do not invent one-off bordered panels for every teaser. Copy-paste HTML is a document (`article` + heading), not a div sandwich.

### When to use

**Do:**
- Author real `<article>` / `<header>` / `<h2>` / `<p>` / `<footer>` (or pass `title` / `body` / `footer` to `renderCard`).
- Group related content that reads as one unit (item card, gate summary, teaser).
- Omit unused sections — body-only is still a valid Card.
- Use `elevated` when the card should lift off the page with a crisp cardstock shadow (overlays, pinned summaries).
- Keep the host as `<article>` and put `href` on an inner `<a>` so `header` / `footer` stay scoped to the card (eevenko.to `.doc-card`).
- Use [Catalog](#catalog) for dense entity indexes (`.entity-item`), not Card.

**Don't:**
- Don’t use Card for dense entity indexes — that is Catalog.
- Don’t use Card for status or gate banners — that is Notice.
- Don’t nest Cards for decoration alone.
- Don’t swap the host to `<a>` — inner `header` / `footer` would belong to the page, not the card.
- Don’t mark a Card interactive without a real `href` (or button) — hover alone is not enough.
- Don’t bake product layout or paywall copy into the Card API — keep strings as data.

### Card vs Frame / Notice

| Need | Use |
| --- | --- |
| Thin portable bordered box (charts, tables, token panels) | **[Frame](#frame)** |
| Sectioned content with header / body / footer rhythm | **Card** |
| Elevation or clickable summary tile | Card `--elevated` / `--interactive` |
| Dense entity index (name + pip) | **[Catalog](#catalog)** |
| Status / gate / warning banner (intent-colored) | **[Notice](#notice)** — not Card |

### Usage

Hand-authored HTML is the reference. `renderCard` emits the same tags from `title` / `body` / `footer`.

Pair `--interactive` with a real inner link so keyboard activation works; `aria-disabled="true"` on the article or the inner `a` carries the disabled recipe.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/card.css';
import { Card } from '@eevenkoto/vue';
</script>

<template>
  <Card title="Cloak of Elvenkind">
    While you wear this cloak with its hood up, Wisdom (Perception) checks made to see you have
    disadvantage.
    <template #footer>Wondrous item, uncommon</template>
  </Card>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `surface` | `'raised' \| 'subtle' \| 'sunken'` | `'raised'` | Surface fill tier (`eevenkoto-card--surface-*`). |
| `featured` | `boolean` | `false` | Highlights the card with a gilded brass passe-partout frame (`eevenkoto-card--featured`). |
| `current` | `boolean` | `false` | Active/selected card with a club-turquoise passe-partout frame (`eevenkoto-card--current`). |
| `layout` | `'stack' \| 'split'` | `'stack'` | Content/actions arrangement (`eevenkoto-card--split`). |
| `elevated` | `boolean` | `false` | Adds crisp cardstock shadow (`eevenkoto-card--elevated`). |
| `interactive` | `boolean` | `false` | Hover/focus affordance for inner link/button (`eevenkoto-card--interactive`). |
| `title` | `string` | — | Heading text inside `<header>`. |
| `titleHtml` | `string` | — | Trusted pre-rendered inline HTML for `<header>` heading (takes precedence over `title`). |
| `titleLevel` | `2 \| 3` | `2` | Heading level (`h2` or `h3`) for `title` / `titleHtml`. |
| `header` | `string` / slot | — | Custom `<header>` content (`header` prop in HTML/React; `#header` / `slot="header"` in Vue/Astro). |
| `headerActions` | `string` / slot | — | Trailing chrome inside `<header>` (`.eevenkoto-card__header-actions`). |
| `body` | `string` | — | Body copy rendered as `<p>` when slots/`bodyHtml` are omitted. |
| `bodyHtml` | `string` | — | Trusted pre-rendered HTML for card body copy (takes precedence over `body`). |
| `content` | `string` / slot | — | Main card body (`content` in `@eevenkoto/html`; `children` / default slot in React, Vue, and Astro). |
| `actions` | `string` / slot | — | Action group slot (`.eevenkoto-card__actions`), inline-end in `split` layout. |
| `footer` | `string` / slot | — | Footer content inside `<footer>`. |
| `href` | `string` | — | Wraps inner content in `<a href>` and enables `--interactive` across HTML, React, Vue, and Astro. |
| `id` | `string` | — | Host `<article id>` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-card-bg` | Card surface fill (`surface-raised` by default) |
| `--eevenkoto-card-text` | Body text color (`content-primary`) |
| `--eevenkoto-card-muted` | Muted footer ink (`content-secondary`) |
| `--eevenkoto-card-border-color` | Outer trim border (`boundary-strong`; `content-accent-strong` on `--featured`; `feedback-info-icon` on `--current`) |
| `--eevenkoto-card-border-width` | Outer trim border width (`line-width-sm`; `line-width-md` on `--featured` / `--current`) |
| `--eevenkoto-card-inner-border-color` | Inner passe-partout hairline (`boundary-subtle`; `content-accent` on `--featured`; `feedback-info-border` on `--current`) |
| `--eevenkoto-card-inner-border-width` | Inner passe-partout hairline width (`line-width-sm`) |
| `--eevenkoto-card-frame-gap` | Paper margin between outer trim and inner passe-partout (`space-1`) |
| `--eevenkoto-card-radius` | Outer cardstock corner radius (`0`) |
| `--eevenkoto-card-inner-radius` | Inner passe-partout corner scoop radius (`radius-sm`) |
| `--eevenkoto-card-pad-block` / `--eevenkoto-card-pad-inline` | Section padding (`space-3` / `space-4`) |
| `--eevenkoto-card-gap` | Gap between card sections (`space-2`) |
| `--eevenkoto-card-shadow` | Crisp cardstock shadow (`none` unless `--elevated` or `--interactive` hover) |
| `--eevenkoto-card-divider-color` / `--eevenkoto-card-divider-width` | Header and footer compartment rule (`boundary-subtle` / `line-width-sm`; `content-accent` on `--featured`; `feedback-info-border` on `--current`) |
| `--eevenkoto-card-title-weight` / `--eevenkoto-card-title-tracking` | Header title weight (`font-weight-bold`) and tracking (`0.015em`) |
| `--eevenkoto-card-title-font-size` | Header title size (`heading-4` default, `heading-2` on `titleSize="lg"`) |
| `--eevenkoto-card-eyebrow-color` | Header eyebrow label color (`content-accent-strong`) |

---

## Catalog

**Layer:** Core · Molecule · **Exports:** `Catalog`, `CatalogTile` · **CSS:** `@eevenkoto/css/catalog.css` · **Auto-imports CSS:** `@eevenkoto/css/status-dot.css`, `@eevenkoto/css/icon.css`

A **dense index grid** of linked tiles. Each [CatalogTile](#catalog) is a raised hairline row (optional StatusDot + name + lock). The Catalog host is `repeat(auto-fill, minmax(12.5rem, 1fr))` — not a general layout kit.

### Why to use

Spell, creature, and culture indexes need compact linked rows in a wrapping grid. Card is too tall; List is a vertical stack; Menu is navigation chrome. Catalog is that index so eevenko.to can drop `.entity-grid` / `.entity-item`.

### When to use

**Do:**
- Entity or page indexes (spells, opponents, cultures).
- Use [Card](#card) `--interactive` for sectioned teasers (category / title / meta — eevenko.to `.doc-card`).
- Use [Menu](#menu) for the worldbook sidebar, not a catalog of pages.

**Don't:**
- Don’t use Catalog for a three-part teaser card — that is Card.
- Don’t use Catalog for running prose lists — that is List / Prose.
- Don’t invent a layout utility kit; Catalog’s grid is specific to these tiles.

### Usage

`catalog.css` imports `status-dot.css` and `icon.css` automatically. Both `Catalog` (`renderCatalog`) and standalone `CatalogTile` (`renderCatalogTile`) are exported.

```vue
<script setup lang="ts">
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/catalog.css';
import { Catalog, CatalogTile, type CatalogTileProps } from '@eevenkoto/vue';

const tiles: CatalogTileProps[] = [
  { name: 'Aavevalo', href: '/spells/aavevalo', status: 'success', statusLabel: 'Valmis' },
];
</script>

<template>
  <Catalog label="Loitsut" :tiles="tiles" />
  <CatalogTile name="Tulipallo" href="/spells/tulipallo" :locked="true" />
</template>
```

### Props

#### Catalog

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tiles` | `CatalogTileProps[]` | — | Grid items. |
| `label` | `string` | — | Accessible name for the list. |

#### CatalogTile

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Visible label. |
| `href` | `string` | — | Destination (required). |
| `status` | `BadgeIntent` | — | Leading StatusDot. |
| `statusLabel` | `string` | `'Ready'` | AT name for the pip. |
| `locked` | `boolean` | `false` | Trailing lock. |
| `lockedLabel` | `string` | `'Locked'` | AT name for the lock. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-catalog-tile-bg` | Tile fill (`surface-raised`, `surface-subtle` on hover/focus) |
| `--eevenkoto-catalog-tile-text` | Tile label color (`content-secondary` at rest, `content-primary` on hover/focus) |
| `--eevenkoto-catalog-tile-border-color` | Tile hairline (`boundary-subtle`) |
| `--eevenkoto-catalog-tile-lock-color` | Trailing lock icon color (`content-accent-strong`) |

---

## CheckboxGroup

**Layer:** Core · Molecule · **Exports:** `CheckboxGroup` · **CSS:** `@eevenkoto/css/checkbox-group.css`

**Vue slots:** `#badge`, `#default`

Semantic grouping of multiple checkboxes inside an accessible `<fieldset>` with `<legend>`. Supports header badges (e.g. trait budgets), vertical stack and multi-column grid layouts, and validation feedback.

### Why to use

Lists of related checkboxes require an accessible group name for screen readers, visual alignment, and frequently need capacity tracking badges (such as "2 / 3 valittu" in equipment craft systems or character creators). CheckboxGroup standardizes this layout and accessibility pattern.

### When to use

**Do:**
- Use CheckboxGroup whenever 2 or more checkboxes form a conceptual set.
- Use the `badge` and `badgeIntent` props to display live counters or resource limits.
- Use `layout="grid"` for compact multi-column card selectors.

**Don't:**
- Don't group unrelated checkboxes under a single arbitrary fieldset.
- Don't omit the `label` — use `legendVisuallyHidden` if the label is already evident from adjacent headings.

### CheckboxGroup vs RadioGroup vs Field

| Scenario | Recommended Component | Why |
| --- | --- | --- |
| **User can select 0, 1, or multiple items from a list** | **CheckboxGroup** | Fieldset grouping independent checkboxes. Supports budget badges (`badge="2 / 3 käytetty"`). |
| **User must select exactly 1 item from 2–5 options** | **RadioGroup** | Mutually exclusive radio buttons with shared name. |
| **User must select 1 item from 6+ options** | **Field + Select** | Compact dropdown. CheckboxGroup would take excessive vertical space. |
| **Single text input or single control row** | **Field + Input** | Field provides label + input + message for single values. |

### Layout chooser: Stack vs Grid

- **`layout="stack"` (default)**: Use when options have multi-line `description` copy or varying heights (e.g. Weapon traits with extensive mechanics).
- **`layout="grid"` with `columns={2}` or `{3}`**: Use when options are uniform cards with short text, allowing 2 or 3 items per row on wider viewports.

### Usage

Import `@eevenkoto/css/checkbox.css` alongside `@eevenkoto/css/checkbox-group.css` (plus `@eevenkoto/css/badge.css` when `badge` is used on the group or items).

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/checkbox.css';
import '@eevenkoto/css/checkbox-group.css';
import '@eevenkoto/css/badge.css';
import { CheckboxGroup, Checkbox } from '@eevenkoto/vue';

const hasTarkkuus = ref(true);
const hasUlottuva = ref(false);
</script>

<template>
  <CheckboxGroup label="Pääpiirteet" badge="2 / 3 käytetty">
    <Checkbox label="Tarkkuus" variant="card" v-model:checked="hasTarkkuus" />
    <Checkbox label="Ulottuva" variant="card" v-model:checked="hasUlottuva" />
  </CheckboxGroup>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Fieldset `id` (React, Vue, and Astro HTML attributes). |
| `name` | `string` | — | Shared `name` passed to declarative `items` when item `name` is omitted. |
| `label` | `string` | **required** | Group legend label. |
| `legendVisuallyHidden` | `boolean` | `false` | Visually hide the legend while keeping it accessible (`eevenkoto-visually-hidden`). |
| `hideLegend` | `boolean` | `false` | Convenience alias for `legendVisuallyHidden`. |
| `layout` | `'stack' \| 'grid'` | `'stack'` (`'grid'` when `columns` is set) | Arrangement of items. |
| `columns` | `2 \| 3` | `2` | Column count for grid layout (automatically infers `layout="grid"` if `layout` is omitted). |
| `badge` | `string` | — | Header badge counter text. |
| `badgeIntent` | `'neutral' \| 'critical'` | `'neutral'` | Color intent of the badge. |
| `hint` | `string` | — | Explanatory helper text. |
| `error` | `string` | — | Validation error text (`role="alert"`). |
| `items` | `CheckboxGroupItemProps[]` | — | Declarative list of checkboxes. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-checkbox-group-gap` | Gap between header, item list, and message |
| `--eevenkoto-checkbox-group-legend-color` | Legend ink (`content-primary`) |
| `--eevenkoto-checkbox-group-legend-size` | Legend font size (`control-md`) |
| `--eevenkoto-checkbox-group-message-color` | Helper hint ink (`content-secondary`) |
| `--eevenkoto-checkbox-group-message-error` | Error message ink (`form-input-message-invalid`) |

---

## ChipGroup

**Layer:** Core · Molecule · **Exports:** `ChipGroup` · **CSS:** `@eevenkoto/css/chip-group.css` · **Auto-imports CSS:** `@eevenkoto/css/chip.css`

**Vue slots:** `#headerAction`

A `<fieldset>` with a `<legend>` and a wrapping list of [Chip](#chip)s. Each chip carries `data-value` so host scripts can wire selection; `mode` is exposed as `data-selection-mode`.

### Why to use

One accessible structure (group name, per-chip `aria-pressed`) for filters and color pickers, with leading `icon` and `swatchColor` support and disabled chips that keep their contrast.

### When to use

- Use for compact, visible filter or picker options.
- Use `hideLegend` when the heading is already on screen (the legend stays for screen readers).
- Don't use for exclusive form choices that need native radios — use [RadioGroup](#radiogroup).

### Usage

`chip-group.css` imports `chip.css` (and transitively `icon.css` + `swatch.css`) automatically.

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/chip-group.css';
import { ChipGroup } from '@eevenkoto/vue';

const selected = ref('1');
</script>

<template>
  <ChipGroup
    label="Level"
    :options="[
      { value: '1', label: 'Level 1', selected: selected === '1' },
      { value: '2', label: 'Level 2', selected: selected === '2' },
    ]"
    @select="(v) => (selected = v)"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | DOM id on `<fieldset>`. |
| `label` | `string` | — | Legend text. |
| `hideLegend` | `boolean` | `false` | Visually hide the legend. |
| `mode` | `'single' \| 'multiple'` | `'single'` | Selection semantics (`data-selection-mode`). |
| `size` | `ChipSize` | `'sm'` | Chip size. |
| `hidden` | `boolean` | `false` | Hide the whole group. |
| `options` | `ChipGroupOption[]` | — | `{ value, label, selected?, disabled?, title?, icon?, swatchColor?, href?, attributes? }`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-chip-group-legend-color` | Legend text color (`content-primary`) |

---

## Disclosure

**Layer:** Core · Molecule · **Exports:** `Disclosure` · **CSS:** `@eevenkoto/css/disclosure.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`, `@eevenkoto/css/prose.css`

**Vue slots:** `#summaryLead`, `#summaryMeta`, `#default`

A native `<details>`/`<summary>` expander. The summary carries a label, optional secondary text, optional leading and trailing slots, and a chevron that rotates when open. The body is wrapped in `.eevenkoto-prose`.

### Why to use

Keyboard- and screen-reader-accessible expand/collapse with no JavaScript, tokenized surfaces and focus ring, and forced-colors and print support.

### When to use

- Use for optional detail, FAQs, and grouped filters.
- Use `variant="flush"` inside cards or lists, `emphasized` for a focal item.
- Don't use it for primary navigation — use [Menu](#menu).

### Usage

`disclosure.css` imports `icon.css` and `prose.css` automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/disclosure.css';
import { Disclosure } from '@eevenkoto/vue';
</script>

<template>
  <Disclosure label="Details">Hidden copy.</Disclosure>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | DOM id on `<details>`. |
| `label` | `string` | — | Summary label. |
| `summaryText` | `string` | — | Muted secondary summary text. |
| `variant` | `'card' \| 'subtle' \| 'flush'` | `'card'` | Surface treatment. |
| `size` | `'sm' \| 'md'` | `'md'` | Compact or default padding and typography density. |
| `open` | `boolean` | `false` | Start expanded. |
| `emphasized` | `boolean` | `false` | Accent border. |
| `body` / `bodyHtml` | `string` | — | Plain or trusted HTML (slot/children wins). |
| `summaryLead` / `summaryMeta` | slot / prop | — | Leading and trailing summary content. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-disclosure-bg` | Panel fill (`surface-raised` on `card`) |
| `--eevenkoto-disclosure-text` | Summary and body text color |
| `--eevenkoto-disclosure-muted` | Secondary summary text and chevron color |
| `--eevenkoto-disclosure-border-color` | Panel stroke |
| `--eevenkoto-disclosure-border-width` | Panel stroke width |
| `--eevenkoto-disclosure-radius` | Corner radius |
| `--eevenkoto-disclosure-pad-block` / `--eevenkoto-disclosure-pad-inline` | Summary and body padding |
| `--eevenkoto-disclosure-font-size` | Disclosure typography scale (`body-md` default, `body-sm` on `size="sm"`) |

---

## Field

**Layer:** Core · Molecule · **Exports:** `Field` · **CSS:** `@eevenkoto/css/field.css`

**Vue slots:** `#action`, `#default`

A **Field** is a labeled form control: visible `<label for>`, a control slot (usually [Input](#input)), and an optional hint or error message. It exists so forms meet basic WCAG — a real label, and errors as **text**, not color alone.

### Why to use

Form controls fail WCAG when the name is only a placeholder, or when invalid state is red chrome with no words. Field owns the visible label and the hint/error message so that contract stays consistent — Input stays control chrome, not a half-built form row.

### When to use

**Do:**
- Always show a visible label for form data entry.
- When invalid, set `error` on Field and `invalid` + `describedBy` on Input (same message id).
- Use `hint` for helper text; it yields to `error` when both would apply.
- Keep placeholder as an example value only.

**Don't:**
- Don’t mark a field invalid with red chrome and no error string.
- Don’t use placeholder (or aria-label alone) instead of a visible label in forms.
- Don’t omit `htmlFor` / matching Input `id` — the label must associate.

### Field vs Input

| | **Field** (molecule) | **Input** (atom) |
| --- | --- | --- |
| Owns | Visible `label`, hint/error message, stack layout | Fill / border / focus / invalid **chrome** |
| `label` prop | Visible `<label for>` text | — (Input uses `ariaLabel` only for chrome-only names) |
| Typical use | Every form row | Nested **inside** Field’s control slot |
| Alone? | Yes — this is the form row | Only for toolbar search / no visible label |
| BEM note | `.eevenkoto-field` | `.eevenkoto-input__field` = the native `<input>`, not this molecule |

Agents: if the UI has a label above a text box, start with **Field** and nest Input. Do not invent a second label API on Input.

### Usage

Import `@eevenkoto/css/field.css` plus the stylesheet of the wrapped control (`input.css`, `select.css` + `icon.css`, etc., and `button.css` when passing a Button to `action`).

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/field.css';
import '@eevenkoto/css/input.css';
import { Field, Input } from '@eevenkoto/vue';
</script>

<template>
  <Field
    label="Email"
    html-for="email"
    error="Enter an email address that includes @."
    message-id="email-message"
  >
    <Input id="email" type="email" :invalid="true" described-by="email-message" value="elowen" />
  </Field>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Visible label. |
| `htmlFor` | `string` | slug from label (HTML) | Control id. |
| `orientation` | `'vertical' \| 'horizontal'` | `'vertical'` | Label/control layout axis. |
| `hint` | `string` | — | Helper text when no error. |
| `error` | `string` | — | Error text (takes priority over hint). |
| `messageId` | `string` | `` `${htmlFor}-message` `` | Id for `aria-describedby`. |
| `control` | `string` | — | HTML package: nested control markup. |
| `action` | `string \| ReactNode` (slot in Vue/Astro) | — | Optional trailing inline action inside `__control-group`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-field-gap` | Vertical gap between label, control, and message (`space-2`) |
| `--eevenkoto-field-label-text` | Label color (`content-primary`) |
| `--eevenkoto-field-label-weight` | Label font weight (`font-weight-semibold`) |
| `--eevenkoto-field-label-size` | Label font size (`control-md`) |
| `--eevenkoto-field-message-text` | Hint message ink (`content-tertiary`) |
| `--eevenkoto-field-message-size` | Hint/error font size (`font-size-caption`) |
| `--eevenkoto-field-message-error-text` | Error message ink (`form-input-message-invalid`) |

---

## FloatingBanner

**Layer:** Core · Molecule · **Exports:** `FloatingBanner` · **CSS:** `@eevenkoto/css/floating-banner.css` · **Auto-imports CSS:** `@eevenkoto/css/button.css`

**Vue slots:** `#default`, `#actions`

A **fixed**, elevated notice anchored to the bottom of the viewport. It pairs compact body copy (with inline links) with a non-wrapping primary button, and stacks into a column below `40rem`. Hidden in print.

### Why to use

One accessible, token-driven pattern for consent and announcement bars: `aside` landmark, `--eevenkoto-z-overlay` layering, responsive stacking, forced-colors support.

### When to use

- Use for persistent, dismissible site-level notices (cookies, policy changes).
- Wire dismissal yourself: toggle `open`, or listen via `confirmId` (HTML), `onConfirm` (React), `@confirm` (Vue).
- Don't use it for transient feedback — use [Toast](#toast); for inline messages use [Notice](#notice).

### Usage

`floating-banner.css` imports `button.css` automatically.

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/floating-banner.css';
import { FloatingBanner } from '@eevenkoto/vue';

const open = ref(true);
</script>

<template>
  <FloatingBanner
    :open="open"
    aria-label="Cookie notice"
    confirm-label="OK"
    @confirm="open = false"
  >
    We only use essential cookies.
  </FloatingBanner>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | DOM id. |
| `open` | `boolean` | `false` | Show the banner. |
| `placement` | `'bottom-center' \| 'bottom-right'` | `'bottom-center'` | Viewport anchor. |
| `ariaLabel` | `string` | — | Landmark name (required). |
| `body` / `bodyHtml` | `string` | — | Plain or trusted HTML copy (slot/children wins). |
| `secondaryLink` | `{ label; href }` | — | Inline link after the copy. |
| `confirmLabel` / `confirmId` | `string` | — | Built-in primary button and its id. |
| `actions` | slot / prop | — | Replaces the built-in button. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-floating-banner-bg` | Banner surface (`surface-raised`) |
| `--eevenkoto-floating-banner-text` | Copy ink (`content-secondary`) |
| `--eevenkoto-floating-banner-border-color` | Frame border (`boundary-strong`) |
| `--eevenkoto-floating-banner-link-color` | Inline link ink (`link-default`) |
| `--eevenkoto-floating-banner-shadow` | Elevation shadow |

---

## Flow

**Layer:** Core · Molecule · **Exports:** `Flow` · **CSS:** `@eevenkoto/css/flow.css`

**Vue slots:** `#default`

Flow is the vertical rhythm container for stacked primitives. It resets child block margins and applies pair-aware gaps so Heading, Paragraph, Caption, and List never invent competing space.

### Why to use

Type primitives carry default block margins for standalone stories, but bare margins collapse unpredictably in mixed stacks and boxed components (`Notice`, `Card`, `TableShell`, `Divider`) need consistent outer separation around them. Flow resets child block margins and applies pair-aware `margin-block-start` gaps instead.

### When to use

Wrap any vertical stack of Heading / Paragraph / Caption / List, boxed blocks, and nested Flows in `eevenkoto-flow`. For bare CMS/`h*`/`p`/`ul`/`ol` markup, compose with [Prose](#prose) (`eevenkoto-prose eevenkoto-flow`).

**Do:**
- Compose reading layouts inside Flow.
- Use density modifiers or public `--eevenkoto-flow-gap-*` tokens to tune rhythm.
- Nest Flows for section groups when you want macro separation between clusters.

**Don't:**
- Don’t add one-off margin utilities on every Heading/Paragraph in a page.
- Don’t nest arbitrary wrappers that reintroduce their own vertical margins.

### Usage

HTML takes a `content` string. React, Vue, and Astro use children / the default slot instead. Import the stylesheets of any child components placed inside `Flow`.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/flow.css';
import '@eevenkoto/css/heading.css';
import '@eevenkoto/css/paragraph.css';
import { Flow, Heading, Paragraph } from '@eevenkoto/vue';
</script>

<template>
  <Flow>
    <Heading :level="2" text="Title" />
    <Paragraph text="Body." />
  </Flow>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `density` | `'tight' \| 'loose'` | — | Optional vertical rhythm scale (`eevenkoto-flow--tight` / `--loose`). |
| `content` | `string` | — | HTML package: inner HTML (`children` / default slot in React, Vue, and Astro). |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-flow-gap` | Base sibling rhythm (`space-4` default; `space-2` in `--tight`, `space-6` in `--loose`) |
| `--eevenkoto-flow-gap-block` | Gap around boxed DS surfaces (`space-6` default; `space-4` in `--tight`, `space-8` in `--loose`) |
| `--eevenkoto-flow-gap-after-heading` | Pair gap immediately after H1–H2 (`space-4` default; `space-2` in `--tight`) |
| `--eevenkoto-flow-gap-after-subheading` | Pair gap immediately after H3–H4 (`space-2` default; `space-1` in `--tight`, `space-3` in `--loose`) |
| `--eevenkoto-flow-gap-before-heading` | Section break gap before H3–H5 (`space-6` default; `space-4` in `--tight`, `space-8` in `--loose`) |
| `--eevenkoto-flow-gap-before-heading-macro` | Chapter/section break gap before H1–H2 (`space-8` default; `space-6` in `--tight`) |
| `--eevenkoto-flow-gap-paragraph` | Gap between consecutive paragraphs/lists |
| `--eevenkoto-flow-gap-caption` | Gap between a Caption/eyebrow and its paired block (`space-2`) |

---

## List

**Layer:** Core · Molecule · **Exports:** `List`, `ListItem` · **CSS:** `@eevenkoto/css/list.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`, `@eevenkoto/css/swatch.css`

**List** is the Core **molecule** that stacks **ListItem** rows in a semantic content list (`ul` / `ol`). ListItem is the row atom (`li`). Use [PropertyList](#propertylist) for definitional label→value metadata (`dl`).

### Why to use

Reading content often needs bulleted or numbered steps. Real `ul` / `ol` / `li` keep semantics honest for assistive tech and let Prose style bare CMS tags the same way as classed Lists.

### When to use

Use List for unordered or ordered content lists in reading layouts. Prefer PropertyList for vitals and other definitional metadata. Prefer Paragraph for multi-sentence prose without markers.

**Do:**
- Use List for bulleted or numbered reading content.
- Pick size from body roles (`sm` / `md` / `lg`).
- Compose inside Flow (and Prose for bare tags) so gaps stay consistent.

**Don't:**
- Don’t use List for label→value metadata — use PropertyList.
- Don’t fake lists with Paragraph + manual bullets or line breaks.
- Don’t hard-code rem or Tier 1 `--eevenkoto-font-size-md` in local CSS.

### Usage

`list.css` imports `icon.css` automatically and styles both `List` (`renderList`) and `ListItem` (`renderListItem`).

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/list.css';
import { List, ListItem } from '@eevenkoto/vue';
</script>

<template>
  <List
    variant="ordered"
    :items="[{ text: 'First step.' }, { text: 'Second step.' }]"
  />
  <ul class="eevenkoto-list eevenkoto-list--checklist">
    <ListItem status="included">Early access</ListItem>
  </ul>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `ListItemProps[]` | — | Rows to render. |
| `variant` | `'unordered' \| 'ordered' \| 'checklist'` | `unordered` | List kind / element. |
| `size` | `'sm' \| 'md' \| 'lg'` | `md` | Body type size. |
| `tone` | `'primary' \| 'secondary'` | `primary` | Content color. |
| `text` (item) | `string` | — | Item copy. |
| `html` (item) | `string` | — | Trusted pre-rendered inline HTML (takes precedence over `text`). |
| `status` (item) | `'included' \| 'accent' \| 'excluded'` | `'included'` (in checklist) | Checklist row status icon and treatment. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-list-color` | List text color (`content-primary`) |
| `--eevenkoto-list-marker-color` | Bullet/number marker color |
| `--eevenkoto-list-font-size` | Body size (`font-size-body-*`) |
| `--eevenkoto-list-font-family` | Font family (`font-sans`) |
| `--eevenkoto-list-font-weight` | Font weight |
| `--eevenkoto-list-line-height` | Line height (`line-height-body`) |
| `--eevenkoto-list-margin-block` | Outer block margin |
| `--eevenkoto-list-pad-inline-start` | Marker gutter indent |
| `--eevenkoto-list-item-gap` | Gap between sibling items |
| `--eevenkoto-list-style-type` | Marker style (`disc` / `decimal` / `none`) |
| `--eevenkoto-list-nested-margin-block` | Nested sublist block margin |
| `--eevenkoto-list-nested-pad-inline-start` | Nested sublist indent |
| `--eevenkoto-list-item-pad-block` | `ListItem` block padding |
| `--eevenkoto-list-item-color` | Checklist `ListItem` text color |
| `--eevenkoto-list-item-icon-color` | Checklist `ListItem` status icon color |
| `--eevenkoto-list-cols` | Column count when `layout="tiles"` (`2` default) |
| `--eevenkoto-list-tile-bg` | Tile fill when `layout="tiles"` (`surface-subtle`) |
| `--eevenkoto-list-tile-border-color` | Tile hairline border when `layout="tiles"` (`boundary-subtle`) |

---

## Menu

**Layer:** Core · Molecule · **Exports:** `Menu` · **CSS:** `@eevenkoto/css/menu.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`, `@eevenkoto/css/status-dot.css`

Vertical **navigation** list. The host is a `<nav>` wrapping nested `<ul>` / `<li>` / `<a>`. Branches are native `<details>` / `<summary>`. The host class alone renders a scooped, raised parchment plaque and styles descendant rows — no item BEM is required for the default look. Current page uses `aria-current="page"`.

### Why to use

Account menus, view switchers, and worldbook sidebars all need a compact vertical list of destinations. Menu owns that chrome — flat rows for standalone plaques and [Popover](#popover) menus, nested `group` branches for eevenko.to-style trees — without baking open/position or routing into the DS. Copy-paste HTML navigates with no app JS.

### When to use

**Do:**
- Author real `<a href>` rows (or pass `href` to `renderMenu`) so the menu works as a document.
- Use flat items (+ header/separator) for account and action menus, standalone or inside [Popover](#popover) (Menu sheds its redundant outer plaque automatically when nested directly inside Popover).
- Use nested `kind: 'group'` for multi-level nav (chapter → subsection → leaf links), as on eevenko.to. Hand HTML is `<li><details>` with a nested `<ul>`.
- Put an overview page as the first child link when a section has both an index and children (e.g. “Lajit” link under the Lajit branch).
- Set `expanded` on a group (or the `open` attribute on `details`) when that branch should start open (current section).
- Set `embedded` when the menu sits in a sunken sidebar (transparent, flush, no plaque border).
- Pass `icon` for an optional leading [Icon](#icon), `status` + `statusLabel` for a trailing [StatusDot](#status-dot), or `locked` for a gating lock glyph. Labels truncate with ellipsis.

**Don't:**
- Don’t default to inert `<button>` rows in HTML. Buttons are an escape hatch for in-page commands with no URL.
- Don’t fake nesting with only `header` + visual indent — use `group` / `details`.
- Don’t put role="menu" + arrow-key behavior on the host unless the app also implements that contract (host is `<nav>`).
- Don’t wrap Menu in a second `<nav>` — the host is already the landmark.
- Don’t use Menu for page body outlines — that is Heading + Flow / Prose.

### Usage

`menu.css` imports `icon.css` and `status-dot.css` automatically. Hand-authored HTML is the reference; `renderMenu` emits the same tags from `entries`.

The host is `<nav>`, not `role="menu"`. Add menu semantics and arrow-key handling in the app only when you also implement the keyboard contract. Nested expand/collapse uses native `<details>`.

```vue
<script setup lang="ts">
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/menu.css';
import { Menu, type MenuEntry } from '@eevenkoto/vue';

const entries: MenuEntry[] = [
  {
    kind: 'group',
    id: 'species',
    label: 'Lajit',
    expanded: true,
    children: [
      { id: 'human', label: 'Ihminen', href: '/lajit/ihminen', selected: true },
      { id: 'troll', label: 'Peikko', href: '/lajit/peikko' },
    ],
  },
];
</script>

<template>
  <Menu label="Worldbook" :entries="entries" />
</template>
```

### Props

| Entry `kind` | Fields |
| --- | --- |
| `item` (default) | `id`, `label`, `icon?`, `tone?` (`'default' \| 'destructive'`), `href?`, `selected?`, `disabled?`, `locked?`, `lockedLabel?`, `status?`, `statusLabel?`, `attributes?` (`MenuAttributes` for framework hooks such as HTMX / data attributes) |
| `header` | `id?`, `label`, `attributes?` |
| `separator` | `id?`, `attributes?` |
| `group` | `id`, `label`, `icon?`, `expanded?`, `attributes?`, `children: MenuEntry[]` |

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `entries` | `MenuEntry[]` | — | List data. |
| `label` | `string` | — | Accessible name (`aria-label` on `nav`). |
| `size` | `'sm' \| 'md'` | `'md'` | Shared control size ladder (`eevenkoto-menu--sm` / `--md`). |
| `embedded` | `boolean` | `false` | Transparent flush surface for sidebars. |
| `id` | `string` | — | Host `<nav id>` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

Parents may contextualize Menu via public Tier 3 custom properties (bridged privately inside `menu.css`):

| Token | Purpose |
| --- | --- |
| `--eevenkoto-menu-bg` / `--eevenkoto-menu-noise` | Plaque surface fill and parchment grain |
| `--eevenkoto-menu-border-color` / `--eevenkoto-menu-border-width` / `--eevenkoto-menu-shadow` | Plaque framing and depth |
| `--eevenkoto-menu-radius` / `--eevenkoto-menu-pad-block` / `--eevenkoto-menu-pad-inline` | Plaque geometry |
| `--eevenkoto-menu-min-inline-size` / `--eevenkoto-menu-font-size` / `--eevenkoto-menu-row-gap` | Plaque minimum width, font size, and row spacing |
| `--eevenkoto-menu-header-text` / `--eevenkoto-menu-header-border-color` / `--eevenkoto-menu-separator-color` | Section header ink, header rule, and `<hr>` separator |
| `--eevenkoto-menu-tree-border-color` / `--eevenkoto-menu-tree-offset` / `--eevenkoto-menu-indent` | Nested branch guide rail and indentation |
| `--eevenkoto-menu-item-bg` / `--eevenkoto-menu-item-text` / `--eevenkoto-menu-item-border-color` / `--eevenkoto-menu-item-border-start-width` / `--eevenkoto-menu-item-icon` | Resting row tuple |
| `--eevenkoto-menu-item-gradient-start` / `--eevenkoto-menu-item-gradient-middle` / `--eevenkoto-menu-item-gradient-end` | Row surface gradient stops |
| `--eevenkoto-menu-item-pad-block` / `--eevenkoto-menu-item-pad-inline` / `--eevenkoto-menu-item-radius` | Row geometry |
| `--eevenkoto-menu-item-font-family` / `--eevenkoto-menu-item-font-weight` | Row typography |
| `--eevenkoto-menu-item-text-shadow` / `--eevenkoto-menu-item-box-shadow` / `--eevenkoto-menu-item-nudge` | Row depth shadows and hover nudge |
| `--eevenkoto-menu-item-bg-hover` / `--eevenkoto-menu-item-text-hover` / `--eevenkoto-menu-item-border-color-hover` / `--eevenkoto-menu-item-icon-hover` | Unselected hover tuple |
| `--eevenkoto-menu-item-selected-bg` / `--eevenkoto-menu-item-selected-text` / `--eevenkoto-menu-item-selected-border-color` / `--eevenkoto-menu-item-selected-icon` / `--eevenkoto-menu-item-selected-bg-hover` | Selected row tuple |
| `--eevenkoto-menu-item-destructive-text` / `--eevenkoto-menu-item-destructive-icon` | Destructive row resting tuple |
| `--eevenkoto-menu-item-destructive-bg-hover` / `--eevenkoto-menu-item-destructive-text-hover` / `--eevenkoto-menu-item-destructive-border-color-hover` / `--eevenkoto-menu-item-destructive-icon-hover` | Destructive row hover tuple |
| `--eevenkoto-menu-item-bg-disabled` / `--eevenkoto-menu-item-text-disabled` / `--eevenkoto-menu-item-border-color-disabled` / `--eevenkoto-menu-item-icon-disabled` / `--eevenkoto-menu-item-destructive-text-disabled` / `--eevenkoto-menu-item-destructive-icon-disabled` | Disabled row tuples |
| `--eevenkoto-menu-icon-filter` / `--eevenkoto-menu-lock-color` | Leading icon drop-shadow filter and trailing lock color |
| `--eevenkoto-menu-chevron` / `--eevenkoto-menu-chevron-mask` | Disclosure chevron color and mask image |

---

## Notice

**Layer:** Core · Molecule · **Exports:** `Notice` · **CSS:** `@eevenkoto/css/notice.css`

**Vue slots:** `#default`, `#actions`, `#icon`

A **Notice** is a 1920s Playbill / broadsheet feedback callout or banner. It consumes Tier 2 **`feedback`** intents (same set as Badge) inside open-sided Oxford double rules (`3px` outer ink rule, transparent air gap, `1px` inner hairline), a centered vignette icon column with a hairline divider, and compact secondary-scale typography (`body-sm`, `Outfit` title at equal size).

### Why to use

Readers need a scannable block that signals status — locked section, success, caution — with the same intent language as Badge, but as a banner rather than a chip. Notice owns that feedback surface so products do not paint Card or Paragraph in feedback colors.

### When to use

**Do:**
- Announce status, gates, warnings, and confirmations with the matching `intent`.
- Let `role` follow intent (`status` on neutral/info/success/admin, `alert` on caution/critical), or pass `role="note"` / `"status"` explicitly when a static callout should not interrupt AT.
- Put actions (Sign in, Dismiss) in the actions slot — compose Button, don’t invent local CTAs.
- Pick `subtle` / `outline` / `solid` for how loud the banner is.

**Don't:**
- Don’t use Notice as a content Card (item entries, teasers, sectioned articles).
- Don’t restyle Card with feedback fills to fake a Notice.
- Don’t bake paywall layout or product chrome into the Notice API — keep title/body/actions as data.
- Don’t force `role="alert"` on informational notices — it interrupts AT unnecessarily.

### Notice vs Card

| Need | Use |
| --- | --- |
| Status, validation, gate, or system message (intent-colored) | **Notice** |
| Sectioned content tile (header / body / footer), item teaser | **[Card](#card)** |
| Elevate or make a content summary clickable | Card `--elevated` / `--interactive` |
| Feedback chrome inside a larger layout | Notice (optionally **inside** a Card — do not restyle Card as a Notice) |

Agents: if the copy is about what went wrong, what’s locked, or what succeeded, start with **Notice**. If it’s a self-contained content chunk (item, teaser), start with **Card**.

### Usage

Import `@eevenkoto/css/notice.css` and `@eevenkoto/css/icon.css` (Notice renders an intent Icon by default unless `icon: false`).

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/notice.css';
import '@eevenkoto/css/icon.css';
import { Notice } from '@eevenkoto/vue';
</script>

<template>
  <Notice intent="caution" title="Ennakkoversio">
    Säännöt saattavat päivittyä ennen julkaisua.
  </Notice>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `intent` | `'neutral' \| 'info' \| 'success' \| 'caution' \| 'critical' \| 'admin'` | `'neutral'` | Feedback color intent (`eevenkoto-notice--{intent}`). |
| `variant` | `'subtle' \| 'outline' \| 'solid'` | `'subtle'` | Surface loudness (`eevenkoto-notice--{variant}`). |
| `title` | `string` | — | Bold heading line in `__title` (`line-height-snug`). |
| `body` | `string` | — | Plain-text body copy in `__body` (optional when using slots or `bodyHtml`). |
| `bodyHtml` | `string` | — | Trusted pre-rendered HTML for `__body` (takes precedence over `body`). |
| `icon` | `IconName \| false` | intent default (`section`, `info`, `check`, `warning`, `monogram`) | Leading decorative Icon, or `false` to omit. |
| `role` | `'status' \| 'alert' \| 'note' \| 'region'` | `'alert'` for `caution`/`critical`, `'status'` otherwise | ARIA landmark/live-region role. |
| `statusText` | `string` | — | Polite live-region confirmation line (`__status`). |
| `actions` | `string` / slot | — | Action controls rendered inside `__actions`. |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-notice-bg` | Callout surface (`feedback-*-background` in subtle) |
| `--eevenkoto-notice-text` | Title and body ink |
| `--eevenkoto-notice-border-color` | Outer Oxford block rule color (`content-accent` on neutral) |
| `--eevenkoto-notice-border-width` | Outer Oxford block rule width (`line-width-lg`) |
| `--eevenkoto-notice-inner-border-color` | Inner Oxford hairline and vignette column divider color |
| `--eevenkoto-notice-inner-border-width` | Inner Oxford hairline and vignette column divider width (`line-width-sm`) |
| `--eevenkoto-notice-rule-gap` | Transparent air gap between outer and inner Oxford rules (`line-width-lg`) |
| `--eevenkoto-notice-icon` | Leading vignette icon ink (`content-accent` on neutral) |
| `--eevenkoto-notice-icon-size` | Leading vignette icon size (`2em`) |
| `--eevenkoto-notice-radius` | Corner radius (`0` for sharp Playbill edges) |
| `--eevenkoto-notice-pad-block` | Block padding inside the inner hairlines (`space-3`) |
| `--eevenkoto-notice-padding` | Content column inline padding (`space-4`) |
| `--eevenkoto-notice-gap` | Vignette column inline padding (`space-4`) |
| `--eevenkoto-notice-title-font-family` | Title font family (`font-serif`) |
| `--eevenkoto-notice-title-weight` | Title font weight (`font-weight-bold`) |
| `--eevenkoto-notice-title-tracking` | Title letter-spacing (`0.015em`) |
| `--eevenkoto-notice-font-size` | Notice scale font size for both title and body (`font-size-body-sm`) |
| `--eevenkoto-notice-link-color` | Inline bare `<a href>` ink (defaults to `currentColor` for feedback contrast safety) |
| `--eevenkoto-notice-link-underline` | Inline bare `<a href>` underline color (`currentColor`) |

---

## Panel

**Layer:** Core · Molecule · **Exports:** `Panel` · **CSS:** `@eevenkoto/css/panel.css` · **Auto-imports CSS:** `@eevenkoto/css/prose.css`

**Vue slots:** `#headerLead`, `#headerActions`, `#default`

A lightweight inset surface container (`sunken`, `subtle`, or `raised`) with crisp `0px` architectural trim, an optional header row (`headerLead`, `title`, `headerActions`), and a `.eevenkoto-prose` body slot.

### Why to use

In `0.14+`, [Card](#card) carries the full 1920s Letterpress Calling Card double frame (`4px` paper margin + inner scooped passe-partout). Nesting a `Card` inside another `Card` or an open [Disclosure](#disclosure) creates heavy visual clutter. `Panel` provides a clean single-hairline inset surface for nested trays and prose boxes.

### When to use

- **Use `Panel` (`surface="sunken"`)** as a conditional inline tray controlled by an external trigger such as [SwatchButton](#swatchbutton).
- **Use `Panel` (`surface="raised"` / `"subtle"`)** for framed prose passages inside an open `Disclosure` or `Workshop`.
- **Don't use `Panel`** for standalone top-level content cards — use `Card`.

### Usage

`panel.css` imports `prose.css` automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/panel.css';
import { Panel } from '@eevenkoto/vue';
</script>

<template>
  <Panel surface="sunken" title="Valitse sävy">
    <p>Sävyn kuvaus.</p>
  </Panel>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Optional host element `id`. |
| `label` | `string` | — | Accessible region label (renders `<section role="region">` when set). |
| `surface` | `'sunken' \| 'subtle' \| 'raised'` | `'sunken'` | Surface fill tier. |
| `density` | `'default' \| 'compact'` | `'default'` | Padding and spacing density. |
| `title` | `string` | — | Optional header heading. |
| `titleLevel` | `2 \| 3 \| 4` | `3` | Heading level for `title`. |
| `hidden` | `boolean` | `false` | Hides the panel (`hidden` attribute). |
| `body` / `bodyHtml` | `string` | — | Plain or trusted HTML body copy (`children` / `content` / default slot takes precedence). |
| `headerLead` / `headerActions` | slot / prop | — | Leading (`Swatch`) and trailing (`Button`) header chrome. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-panel-bg` | Panel fill (`surface-sunken` default) |
| `--eevenkoto-panel-text` | Body text color |
| `--eevenkoto-panel-border-color` | Hairline border (`boundary-subtle` default) |
| `--eevenkoto-panel-border-width` | Border width |
| `--eevenkoto-panel-radius` | Corner radius (`0` default) |
| `--eevenkoto-panel-pad-block` / `--eevenkoto-panel-pad-inline` | Internal padding |
| `--eevenkoto-panel-gap` | Vertical gap between header and body blocks |

---

## PropertyList

**Layer:** Core · Molecule · **Exports:** `PropertyList` · **CSS:** `@eevenkoto/css/property.css`

**PropertyList** is the Core **molecule** that arranges **Property** rows in a semantic definition list (`dl`). Property itself is the row atom (`dt` / `dd` inside a grouping `div`).

### Why to use

Combat vitals, casting bands, equipment stats, skills, senses, and summary tiles are definitional metadata. A real `dl` exposes that relationship to assistive tech across stacked rows, hairline-divided lists, multi-column bands, and bordered stat cards — without bold Paragraph + `<br>` scaffolding.

### When to use

**Do:**
- Vitals and details inside AbilityScoreGroup header/footer rails (`inline`).
- Summary drawers or sidebars that benefit from row hairlines (`divided`).
- Casting-property bands or 2–4 column metadata strips (`grid`).
- Equipment / character summary tiles with secondary `meta` lines (`cards`).

**Don't:**
- Don’t fake properties with `<strong>Label:</strong>` and line breaks.
- Don’t include the colon in `label` — CSS appends or omits it per layout.
- Don’t render a bare Property outside a PropertyList `dl` (invalid / incomplete semantics).

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/property.css';
import { PropertyList } from '@eevenkoto/vue';

const items = [
  { label: 'Puolustus', value: '15' },
  { label: 'Aloite', value: '+1 (11)' },
];
</script>

<template>
  <PropertyList layout="divided" :items="items" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` (list) | `PropertyItem[]` | — | Rows to render. |
| `layout` (list) | `'inline' \| 'divided' \| 'grid' \| 'cards' \| 'stacked'` | `'inline'` | Visual arrangement of definition pairs. |
| `columns` (list) | `1 \| 2 \| 3 \| 4` | `4` (`grid`) / `2` (`cards`) | Column count for `grid` and `cards` layouts. |
| `label` (item) | `string` | — | Term (no colon). |
| `value` (item) | `string` | — | Primary detail text. |
| `valueHtml` (item) | `string` | — | Trusted pre-rendered inline HTML for `dd`. |
| `meta` (item) | `string \| string[]` | — | Optional secondary metadata line(s) stacked below `value`. |
| `emphasized` (item) | `boolean` | `false` | Symmetrical brass Stamp rules (`border-block`) for focal items. |
| `span` (item) | `'auto' \| 'full'` | `'auto'` | Span full row width inside multi-column `grid` or `cards`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-property-list-gap` | Gap between rows / grid cells |
| `--eevenkoto-property-list-margin-block` | List block margins |
| `--eevenkoto-property-list-cols` | Grid / cards column count |
| `--eevenkoto-property-list-divider-color` | Divider hairline in `--divided` |
| `--eevenkoto-property-label-color` / `--eevenkoto-property-value-color` / `--eevenkoto-property-meta-color` | Term, value, and secondary metadata ink overrides |
| `--eevenkoto-property-card-bg` / `--eevenkoto-property-card-border-color` | Tile fill & border in `--cards` |
| `--eevenkoto-property-emphasis-border-color` | Top/bottom brass Stamp border on `emphasized` items (`content-accent-strong`) |
| `--eevenkoto-property-font-size` / `--eevenkoto-property-font-family` / `--eevenkoto-property-line-height` | Row typography (`body-md`, `font-sans`, `line-height-body`) |
| `--eevenkoto-property-gap` | Label↔value gap |
| `--eevenkoto-property-label-weight` | Term weight (defaults to bold) |

Required CSS: `property.css`.

---

## Prose

**Layer:** Core · Molecule · **Exports:** `Prose` · **CSS:** `@eevenkoto/css/prose.css` · **Auto-imports CSS:** `@eevenkoto/css/heading.css`, `@eevenkoto/css/paragraph.css`, `@eevenkoto/css/list.css`, `@eevenkoto/css/divider.css`

**Vue slots:** `#default`

Prose is the scope host for **bare** `h1`–`h6`, `p`, `ul`, `ol`, `li`, `hr`, `blockquote`, `dl` (`dt`/`dd`), `img`, and unclassed `a` links. Those tags receive the same default look as `eevenkoto-heading` / `eevenkoto-paragraph` / `eevenkoto-list` / `eevenkoto-divider` and Tier 2 `link-*` tokens, while `:where(:not([class^="eevenkoto-"], [class*=" eevenkoto-"]))` prevents Prose rules from bleeding into nested DS components. Prose trims leading/trailing block margins on its first and last direct children and gives boxed DS blocks (`Notice`, `Card`, `Table`, `Statblock`, `Spellblock`, `EquipmentBlock`, `Workshop`, etc.) `space-6` block breathing room when used standalone; compose with [Flow](#flow) for full pair-aware vertical rhythm. Printing the outermost Prose host columnizes long articles; nested Prose sections do not ([Print columns](./recipes.md#print-columns)).

### Why to use

CMS HTML, markdown, and editorial content often ship tags without DS classes. Prose opts those tags into the type system without restyling every `h1`/`p`/`ul` in the document.

### When to use

Use Prose around rendered Markdown, CMS HTML, or long-form editorial sections where elements arrive without BEM classes; add `eevenkoto-flow` alongside `eevenkoto-prose` when you want pair-aware vertical rhythm.

**Do:**
- Wrap reading/CMS content in `eevenkoto-prose` — bare `ul`/`ol` match List.
- Compose `eevenkoto-prose eevenkoto-flow` when you need pair-aware gaps.
- Prefer classed Heading/Paragraph/List outside Prose when you control the markup.

**Don't:**
- Don’t expect bare tags to style outside Prose.
- Don’t use Prose as a substitute for Flow on classed primitive stacks.
- Don’t style global `h1`/`p`/`ul` in app CSS — keep the opt-in scope.

### Usage

`prose.css` imports `heading.css`, `paragraph.css`, `list.css`, and `divider.css` automatically. Compose with `@eevenkoto/css/flow.css` (`class="eevenkoto-flow"`) for vertical rhythm. HTML takes a `content` string; React, Vue, and Astro use children / the default slot.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/prose.css';
import '@eevenkoto/css/flow.css';
import { Prose } from '@eevenkoto/vue';
</script>

<template>
  <Prose class="eevenkoto-flow">
    <h1>Title</h1>
    <p>Body.</p>
    <ul>
      <li>Item</li>
    </ul>
  </Prose>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `content` | `string` | — | HTML package: inner HTML string (`children` / default slot in React, Vue, and Astro). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-prose-blockquote-border` | Bare `<blockquote>` inline-start border (`boundary-strong`) |
| `--eevenkoto-prose-blockquote-color` | Bare `<blockquote>` text color (`content-secondary`) |
| `--eevenkoto-prose-link-color` | Bare `<a href>` resting ink (`link-default`) |
| `--eevenkoto-prose-link-underline` | Bare `<a href>` underline color (`link-underline`) |
| `--eevenkoto-prose-link-visited` | Bare `<a href>:visited` ink (`link-visited`) |

---

## RadioGroup

**Layer:** Core · Molecule · **Exports:** `RadioGroup` · **CSS:** `@eevenkoto/css/radio-group.css`

**Vue slots:** `#badge`, `#default`

Semantic fieldset grouping mutually exclusive radio options with an accessible `<legend>`. Supports uniform styling via `variant="card"` or `variant="tile"`, vertical stack or grid layouts, and error messaging.

### Why to use

Groups of mutually exclusive choices need an accessible group name for screen readers, keyboard arrow navigation between options, and layout options for cards with rich descriptions or compact grid tiles.

### When to use

**Do:**
- Use RadioGroup when the user must select exactly one option from 2 to 7 visible choices.
- Use `variant="card"` when options have descriptive subtitles or mechanics text.
- Use `variant="tile"` with `layout="grid"` for compact multi-column selectors.

**Don't:**
- Don't use RadioGroup when multiple selections are allowed — use **CheckboxGroup**.
- Don't use RadioGroup for long lists (8+ items) in cramped dialogs — use **Select**.

### RadioGroup vs other single-select controls

| Need | Recommended Component | Option Count | Layout & Scanning |
| --- | --- | --- | --- |
| **Form data choice (high visibility, scannable)** | **RadioGroup** | 2–5 | All options exposed simultaneously. Arrow keys navigate. Can show mechanics descriptions. |
| **Long list of choices (space constrained)** | **Select** | 6–50+ | Single-row collapsed height. Opens OS native picker. Supports `<optgroup>`. |
| **In-page view switcher / mode toggle** | **SegmentedControl** | 2–4 | Connected horizontal pills. For layout/document mode changes, not form questionnaires. |
| **Multi-select (0 to N items)** | **CheckboxGroup** | Any | Checkboxes with independent states. Optional budget counter badge. |

### Variant chooser: Default vs Card vs Tile

- **`variant="default"`**: Plain inline radio buttons for standard vertical form questions (e.g. "Difficulty: Easy / Normal / Hard").
- **`variant="card"`**: Rich cards with border and background tint, with room for subtitle `description` and price badges (e.g. Weapon type choice in Varusteverstas).
- **`variant="tile"` + `layout="grid"`**: Symmetric compact tiles arranged in 2 or 3 columns (e.g. Armor categories "Kevyt", "Keskiraskas", "Raskas", or die chains "1n6", "1n8", "1n10").

### Usage

Import `@eevenkoto/css/radio.css` alongside `@eevenkoto/css/radio-group.css` (plus `@eevenkoto/css/badge.css` when `badge` is used on the group or options).

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/radio.css';
import '@eevenkoto/css/radio-group.css';
import { RadioGroup } from '@eevenkoto/vue';

const weaponType = ref('lahitaistelu');
</script>

<template>
  <RadioGroup
    name="weaponType"
    label="Asetyyppi"
    v-model:value="weaponType"
    variant="card"
    :options="[
      { value: 'lahitaistelu', label: 'Lähitaisteluase' },
      { value: 'kantama', label: 'Kantama-ase' },
    ]"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Fieldset `id` (React, Vue, and Astro HTML attributes). |
| `name` | `string` | **required** | Shared name attribute for child radios. |
| `label` | `string` | **required** | Group legend label. |
| `legendVisuallyHidden` | `boolean` | `false` | Visually hide the legend while keeping it accessible (`eevenkoto-visually-hidden`). |
| `hideLegend` | `boolean` | `false` | Convenience alias for `legendVisuallyHidden`. |
| `value` | `string` | — | Currently selected value. |
| `defaultValue` | `string` | — | Initial selected value if uncontrolled. |
| `layout` | `'stack' \| 'grid'` | `'stack'` (`'grid'` when `columns` is set) | Arrangement of items. |
| `columns` | `2 \| 3` | `2` | Column count for grid layout (automatically infers `layout="grid"` if `layout` is omitted). |
| `variant` | `'default' \| 'card' \| 'tile'` | `'default'` | Shared option variant. |
| `badge` | `string` | — | Optional header badge text. |
| `badgeIntent` | `'neutral' \| 'critical'` | `'neutral'` | Color intent of the header badge. |
| `hint` | `string` | — | Explanatory helper text. |
| `error` | `string` | — | Validation error text (`role="alert"`). |
| `options` | `RadioGroupOptionProps[]` | — | Declarative list of radio options. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-radio-group-gap` | Gap between header, option list, and message |
| `--eevenkoto-radio-group-legend-color` | Legend ink (`content-primary`) |
| `--eevenkoto-radio-group-legend-size` | Legend font size (`control-md`) |
| `--eevenkoto-radio-group-message-color` | Helper hint ink (`content-secondary`) |
| `--eevenkoto-radio-group-message-error` | Error message ink (`form-input-message-invalid`) |

---

## SectionHeader

**Layer:** Core · Molecule · **Exports:** `SectionHeader` · **CSS:** `@eevenkoto/css/section-header.css` · **Auto-imports CSS:** `@eevenkoto/css/caption.css`, `@eevenkoto/css/heading.css`, `@eevenkoto/css/paragraph.css`, `@eevenkoto/css/icon.css`

**Vue slots:** `#actions`

A standard header lockup for editorial sections and hero blocks: an accent **eyebrow**, optional **logo**, a semantic **heading**, a **lead** paragraph, an **actions** row and a reassurance **note**. Child margins and the heading underline are neutralized so spacing comes from the lockup's gap.

### Why to use

Pages repeat the same kicker/title/lead/CTA arrangement. SectionHeader keeps heading levels explicit (`titleLevel`) and spacing consistent while composing Caption, Heading and Paragraph.

### When to use

- Use at the top of a page section or as a centered hero.
- Choose `titleLevel` from document structure, not from desired size.
- Don't use it for card titles — use [Card](#card).

### Usage

`section-header.css` imports `caption.css`, `heading.css`, `paragraph.css`, and `icon.css` automatically. Import `link-button.css` / `button.css` when passing action controls.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/section-header.css';
import '@eevenkoto/css/link-button.css';
import { SectionHeader, LinkButton } from '@eevenkoto/vue';
</script>

<template>
  <SectionHeader title="Getting started">
    <template #actions>
      <LinkButton href="#start" label="Start" />
    </template>
  </SectionHeader>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `eyebrow` | `string` | — | Uppercase accent kicker. |
| `title` / `titleHtml` | `string` | — | Heading text or trusted inline HTML. |
| `titleLevel` | `1 \| 2 \| 3` | `2` | Semantic heading level. |
| `logo` | `{ src, alt, width?, height? }` | — | Brand image. |
| `lead` / `leadHtml` | `string` | — | Lead paragraph. |
| `align` | `'start' \| 'center'` | `'start'` | Alignment. |
| `note` | `{ icon?, text?, html? }` | — | Reassurance line. |
| `actions` | slot / prop | — | Buttons or links row. |
| `id` | `string` | — | Host element `id`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-section-header-note-color` | Reassurance note text and icon color (`content-secondary`) |

---

## Segmented Control

**Layer:** Core · Molecule · **Exports:** `SegmentedControl` · **CSS:** `@eevenkoto/css/segmented-control.css`

An exclusive **option group** for short choices. It consumes Tier 2 **`control`** (primary / secondary). Host alone is **md** + **radios**; each option defaults to **primary** tone when selected.

### Why to use

Mutually exclusive short options often need to stay visible as a compact track — not hidden in a select or scattered as separate Buttons. Segmented Control is that exclusive-choice chrome for in-page radios or navigational link sets.

### When to use

**Do:**
- **Radios** for an in-page setting that stays on this document.
- **Links** when each option is a different URL (Full text vs Short SRD).
- Give each option its own `tone` when selected fills should differ (e.g. Text = primary, SRD = secondary).
- Keep option labels short. Provide an accessible name via `label` (legend / `aria-label`).

**Don't:**
- Don’t put `--selected` on radio labels — it sticks after a native change. Radios paint selection only from `:checked`.
- Don’t use buttons + `aria-pressed` for a whole exclusive track — that is this component, not a row of Chips.
- Don’t use `role="switch"` for labeled alternatives (Text / SRD).
- Don’t use Segmented Control for multi-select filters — use [ChipGroup](#chipgroup) or [CheckboxGroup](#checkboxgroup).

### Usage

Import `@eevenkoto/css/segmented-control.css` (and `@eevenkoto/css/icon.css` when options pass `icon`).

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/segmented-control.css';
import { SegmentedControl } from '@eevenkoto/vue';

const version = ref('text');
</script>

<template>
  <SegmentedControl
    name="doc-version"
    label="Document version"
    :selected-id="version"
    :options="[
      { id: 'text', label: 'Text', tone: 'primary' },
      { id: 'srd', label: 'SRD', tone: 'secondary' },
    ]"
    @change="(id) => (version = id)"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `options` | `SegmentedControlOption[]` | **required** | Exclusive options (`{ id, label, icon?, href?, disabled?, tone? }`). |
| `mode` | `'radios' \| 'links'` | `'radios'` | `radios` (`<fieldset>` + native radios) or `links` (`<nav>` + `<a href>`). |
| `selectedId` | `string` | — | Initial `checked` radio (`radios`) or `aria-current="page"` + `--selected` (`links`). |
| `name` | `string` | — | Shared radio group `name` (required when `mode="radios"`). |
| `tone` | `'primary' \| 'secondary'` | `'primary'` | Default selected fill tone when an option omits `tone`. |
| `size` | `'sm' \| 'md'` | `'md'` | Shared control size ladder (`control-sm` / `control-md`). |
| `label` | `string` | — | Accessible name (visually-hidden `<legend>` or `<nav aria-label>`). |
| `fullWidth` | `boolean` | `false` | Stretches track and options across available inline space (`eevenkoto-segmented-control--full-width`). |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-segmented-control-track-bg` | Outer track background (`surface-sunken`) |
| `--eevenkoto-segmented-control-track-border` | Outer track border (`boundary-subtle`) |
| `--eevenkoto-segmented-control-border-width` | Outer track border width (`line-width-sm`) |
| `--eevenkoto-segmented-control-radius` | Outer track corner radius (`radius-sm`) |
| `--eevenkoto-segmented-control-pad-block` / `--eevenkoto-segmented-control-pad-inline` | Option segment padding |
| `--eevenkoto-segmented-control-gap` | Gap between option segments (`space-1`) |
| `--eevenkoto-segmented-control-font-size` | Option font size (`control-*`) |
| `--eevenkoto-segmented-control-option-bg` / `--eevenkoto-segmented-control-option-text` / `--eevenkoto-segmented-control-option-border` | Resting unselected segment tuple |
| `--eevenkoto-segmented-control-option-hover-bg` | Unselected hover tint source |
| `--eevenkoto-segmented-control-option-selected-bg` / `--eevenkoto-segmented-control-option-selected-text` / `--eevenkoto-segmented-control-option-selected-border` | Selected segment tuple |

---

## Stepper

**Layer:** Core · Molecule · **Exports:** `Stepper` · **CSS:** `@eevenkoto/css/stepper.css`

Accessible numeric step control with increment and decrement buttons, live region value readout, and optional trait description copy. Consumes Tier 2 **`control-secondary`** buttons and **`surface-canvas`** container styling.

### Why to use

TTRPG systems regularly feature bounded small integer increments (armor reinforcement ranks, damage bonus pips, inventory quantities). Free-form text fields often fail validation or require extra typing on mobile devices. Steppers provide fast one-tap adjustment and bound enforcement.

### When to use

**Do:**
- Use Stepper for small integer values typically adjusted by 1 (e.g. ranks 0–5, quantities 1–20).
- Use descriptions to explain what each increment grants in game mechanics (e.g. "+1 PL (+50 % hinta)").
- Specify `min` and `max` to prevent illegal system states.

**Don't:**
- Don't use Stepper for large arbitrary numbers (e.g. 5,000 gold pieces) — use **Input** with `type="number"`.
- Don't use Stepper without a clear `label` identifying what is being adjusted.

### Stepper vs other form controls

| User Task | Recommended Component | Why | When NOT to use Stepper |
| --- | --- | --- | --- |
| **Bounded small integer (e.g. 0–5 ranks, 1–20 ammo/rations)** | **Stepper** | One-tap `+` / `−` adjustments with min/max enforcement. No mobile keyboard shifts or parsing errors. | If the number range is large (e.g. 0 to 1,000), Stepper requires too many clicks. |
| **Open-ended or large numbers (e.g. 500 gold, weight in grams)** | **Input** (`type="number"`) | Fast direct typing on numeric keypad. | Don't use raw text inputs for ranks 0–3 where a user might accidentally type invalid numbers. |
| **Discrete named tiers (e.g. "None", "Minor", "Major", "Supreme")** | **RadioGroup** (`variant="card"` or `tile`) | Discrete named stages with unique mechanics are clearer as radio options than numeric digits. | Stepper only displays numeric values. |
| **Pick 1 from options** | **RadioGroup** / **Select** | Stepper is strictly for numeric increments, not categorical choices. | Never use Stepper to cycle through non-numeric options. |

### Usage

Import both `@eevenkoto/css/stepper.css` and `@eevenkoto/css/button.css` (Stepper composes secondary `sm` `Button` controls).

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/button.css';
import '@eevenkoto/css/stepper.css';
import { Stepper } from '@eevenkoto/vue';

const val = ref(1);
</script>

<template>
  <Stepper
    name="reinforce"
    label="Vahvistettu"
    description="+1 PL"
    :min="0"
    :max="3"
    v-model:value="val"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Group element `id` (React, Vue, and Astro). |
| `name` | `string` | — | Optional field identifier (`data-field` / `data-stepper-val` in HTML renderer). |
| `label` | `string` | **required** | Primary visible title. |
| `description` | `string` | — | Optional mechanics explanation. |
| `value` | `number` | **required** | Current numeric value. |
| `min` | `number` | `0` | Minimum allowed value. |
| `max` | `number` | — | Optional maximum allowed value. |
| `step` | `number` | `1` | Increment / decrement step size. |
| `disabled` | `boolean` | `false` | Disabled state. |
| `decreaseAriaLabel` | `string` | `'Vähennä'` | Accessible label on the decrement button. |
| `increaseAriaLabel` | `string` | `'Lisää'` | Accessible label on the increment button. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-stepper-bg` | Row surface (`surface-sunken`) |
| `--eevenkoto-stepper-text` | Label and value ink (`content-primary`) |
| `--eevenkoto-stepper-desc` | Secondary description ink (`content-secondary`) |
| `--eevenkoto-stepper-border-color` | Row border (`boundary-subtle`) |
| `--eevenkoto-stepper-border-width` | Row border width (`line-width-sm`) |
| `--eevenkoto-stepper-radius` | Corner radius (`radius-sm`) |
| `--eevenkoto-stepper-pad-block` / `--eevenkoto-stepper-pad-inline` | Row padding |
| `--eevenkoto-stepper-gap` | Gap between `−` / value / `+` controls |

---

## SwatchButton

**Layer:** Core · Molecule · **Exports:** `SwatchButton` · **CSS:** `@eevenkoto/css/swatch-button.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`

An interactive color-role selector (`<button type="button">`) styled as a 1920s tactile control plate with concave scooped corners (`corner-shape: scoop`), a full-bleed swatch background (`--eevenkoto-swatch-button-color`), automatic `contrast-color()` foreground text/icon contrast, a three-tier text stack (`roleLabel`, `label`, `hint`), and an engraved `chevron-down` [Icon](#icon) that rotates when `expanded` is `true`.

### Why to use

Use `SwatchButton` when a color slot needs full `<button>` semantics (`aria-expanded`, `aria-controls`), a three-tier label stack, and full-bleed color visibility with automatic `contrast-color()` legibility across light and dark hues.

### When to use

- **Use `SwatchButton`** to toggle an inline [Panel](#panel) containing color [ChipGroup](#chipgroup) options.
- **Don't use `SwatchButton` for individual palette options** — use `Chip` with `swatchColor` inside `ChipGroup`.
- **Don't use `SwatchButton` for static non-interactive color items** — use `List` with `ListItem` `swatchColor`.

### Usage

`swatch-button.css` imports `icon.css` automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/swatch-button.css';
import { SwatchButton } from '@eevenkoto/vue';
</script>

<template>
  <SwatchButton
    color="#2c5e4f"
    roleLabel="60 % Pääväri"
    label="Sammaleenvihreä"
    hint="Vaihda"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Optional `<button id>`. |
| `color` | `string` | — | CSS color value applied to the button background via `--eevenkoto-swatch-button-color`. |
| `roleLabel` | `string` | — | Optional uppercase role label above `label`. |
| `label` | `string` | — | Primary shade or selection name. |
| `hint` | `string` | — | Optional muted action hint below `label`. |
| `expanded` | `boolean` | — | Sets `aria-expanded` and active highlight when `true`. |
| `active` | `boolean` | `false` | Highlights the button as active. |
| `disabled` | `boolean` | `false` | Disables interaction. |
| `controls` | `string` | — | Sets `aria-controls` pointing to the controlled `Panel` id. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-swatch-button-color` | Swatch color value applied to button background |
| `--eevenkoto-swatch-button-bg` | Button fill override (defaults to `--eevenkoto-swatch-button-color`) |
| `--eevenkoto-swatch-button-text` | Primary label color (`contrast-color()` when supported) |
| `--eevenkoto-swatch-button-muted` | Role and hint copy color (`contrast-color()` when supported) |
| `--eevenkoto-swatch-button-border-color` | Stroke color (`boundary-strong` default) |
| `--eevenkoto-swatch-button-border-width` | Stroke width |
| `--eevenkoto-swatch-button-radius` | Corner radius (paired with `corner-shape: scoop`) |
| `--eevenkoto-swatch-button-pad-block` / `--eevenkoto-swatch-button-pad-inline` | Internal padding |
| `--eevenkoto-swatch-button-gap` | Gap between content and chevron |
| `--eevenkoto-swatch-button-icon` | Chevron glyph color (`contrast-color()` when supported) |
| `--eevenkoto-swatch-button-shadow` | Elevation shadow on hover / active states |

---

## Table

**Layer:** Core · Molecule · **Exports:** `Table` · **CSS:** `@eevenkoto/css/table.css` · **Auto-imports CSS:** `@eevenkoto/css/table-cell.css`

Core **molecule** for real `<table>` charts. Composes [TableCell](#tablecell) atoms. For framed/scrollable product charts, wrap with [TableShell](#tableshell).

### Why to use

Rulebooks and tools rely on real `<table>` charts (class progression, roll lookups, equipment catalogs) with tabular numerals, angled numeric headers, and row/column striping that work in screen readers and print without ad-hoc table CSS.

### When to use

Use Table for true multi-column tabular data or roll/index lookup charts. Wrap wide tables in [TableShell](#tableshell) (or Domain [ContentTable](#contenttable) when rows carry readiness states or spanning locked-tier Notices), and use [PropertyList](#propertylist) for single-entity label→value pairs.

### Usage

`table.css` imports `table-cell.css` automatically.

```vue
<script setup lang="ts">
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/table.css';
import { Table, type TableColumn } from '@eevenkoto/vue';

const columns: TableColumn[] = [
  { key: 'class', header: 'Class', kind: 'index' },
  { key: 'hit', header: 'Hit die', kind: 'text' },
];
const rows = [
  ['Fighter', 'd10'],
  ['Wizard', 'd6'],
];
</script>

<template>
  <Table variant="pair" caption="Class progression" :columns="columns" :rows="rows" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `columns` | `TableColumn[]` | **required** | Header columns (`{ key, header, kind? }`). |
| `rows` | `TableRowInput[]` | **required** | Row cells (`string[][]`, `TableCellObject[]`, or `TableRowObject` with `attributes` + `cells`). |
| `caption` | `string` | — | Optional `<caption>` copy. |
| `variant` | `'default' \| 'numeric' \| 'pair'` | `'default'` | Table layout recipe (`eevenkoto-table--numeric` / `--pair`). |
| `stripe` | `'row' \| 'column' \| 'none'` | `'row'` | Alternating surface band (`eevenkoto-table--stripe-column` / `--stripe-none`). |
| `id` | `string` | — | Host `<table id>` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-table-bg` | Table surface (`surface-canvas`) |
| `--eevenkoto-table-header-bg` | `<thead>` row background (`surface-sunken`) |
| `--eevenkoto-table-header-color` | `<thead>` header ink (`content-accent`) |
| `--eevenkoto-table-header-border-color` | `<thead>` bottom rule color (`boundary-strong`) |
| `--eevenkoto-table-header-border-width` | `<thead>` bottom rule thickness (`line-width-md`) |
| `--eevenkoto-table-stripe-bg` | Alternating row stripe fill (`surface-subtle`) |
| `--eevenkoto-table-col-highlight` | Alternating column stripe fill (`--stripe-column`) |
| `--eevenkoto-table-caption-color` | `<caption>` ink (`content-secondary`) |
| `--eevenkoto-table-caption-font-size` | `<caption>` font size (`font-size-caption`) |

---

## TableOfContents

**Layer:** Core · Molecule · **Exports:** `TableOfContents` · **CSS:** `@eevenkoto/css/table-of-contents.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`

A `<nav>` outline of in-page jump links. It replaces horizontal chip bars with a real list: a vertical **rail** on wide layouts and a sticky **disclosure** on narrow ones. The current location is shown with `aria-current="location"` plus a thick accent border and heavier weight, so it never relies on color alone.

### Why to use

Long documents need a navigable outline that works without JavaScript, stays reachable on mobile, and is skipped in print. Links use `data-toc-target` (never duplicate ids), so one scrollspy updates both presentations.

### When to use

- Use `variant="auto"` for document pages with a side column.
- Use `rail` inside a layout you already control, `collapsible` for single-column pages.
- Don't use it for site navigation — use [Menu](#menu).

### Usage

`table-of-contents.css` imports `icon.css` automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/table-of-contents.css';
import { TableOfContents } from '@eevenkoto/vue';

const groups = [{ items: [{ id: 'a', href: '#a', label: 'Overview', current: true }] }];
</script>

<template>
  <TableOfContents :groups="groups" variant="auto" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | DOM id on `<nav>`. |
| `label` | `string` | `'Table of contents'` | Landmark `aria-label`. |
| `groups` | `TableOfContentsGroup[]` | — | `{ id?, label?, items: { id, href, label, current? }[] }`. |
| `variant` | `'auto' \| 'rail' \| 'collapsible'` | `'auto'` | Presentation. |
| `toggleLabel` | `string` | `'On this page'` | Rail heading and disclosure summary. |
| `open` | `boolean` | `false` | Start the disclosure open. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-toc-muted` | Toggle summary muted ink (`content-secondary`) |
| `--eevenkoto-toc-eyebrow` | Group heading eyebrow ink (`content-accent-strong`) |
| `--eevenkoto-toc-text` | Active item ink (`content-primary`) |
| `--eevenkoto-toc-surface` | Collapsible panel surface (`surface-raised`) |
| `--eevenkoto-toc-border-color` | Rail/panel border (`boundary-subtle`) |
| `--eevenkoto-toc-link-color` | Resting item link ink |
| `--eevenkoto-toc-link-bg` | Item row background (`transparent` at rest) |
| `--eevenkoto-toc-link-border-color` | Active indicator rail border |
| `--eevenkoto-toc-link-weight` | Item font weight |

---

## Tooltip Card

**Layer:** Core · Molecule · **Exports:** `TooltipCard` · **CSS:** `@eevenkoto/css/tooltip-card.css` · **Auto-imports CSS:** `@eevenkoto/css/prose.css`

**Vue slots:** `#header`, `#default`, `#footer`

Header / body / footer Calling Card preview surface: `surface-raised` with a `0px` outer trim, `4px` paper margin, concave-scooped inner passe-partout, and crisp cardstock shadow. Standalone it reads as a compact elevated Calling Card; nested in [Popover](#popover) it snaps Popover to `0px` Calling Card trim and sheds its duplicate outer stroke while retaining the inner passe-partout.

### Why to use

Preview panels need a compact elevated surface with an optional title, scrollable body, and footer link — without inventing a one-off panel or overloading page [Card](#card). TooltipCard is that chrome; Popover owns placement.

### When to use

**Do:**
- Nest TooltipCard as a direct Popover child for entity / topic previews.
- Author real `<header>` / `<h2>` / `<footer>` (or pass `title` / `footer` to `renderTooltipCard`).
- Raise `--eevenkoto-tooltip-card-body-max-block-size` when a panel should show more before it scrolls.
- Keep footer actions as data (e.g. “Avaa sivu”) — not baked into the molecule API.
- Pair with InlineRef (Core) or EntityRef (Domain) as the trigger — app owns open / position.

**Don't:**
- Don’t use TooltipCard as an in-page Card for item listings or teasers.
- Don’t use Card inside Popover as a substitute for TooltipCard (double chrome / wrong elevation recipe).
- Don’t make Core demos depend on Domain EntityRef — use InlineRef.
- Don’t ship tooltip show/hide JS in the DS — that stays in the app.

### TooltipCard vs Card / InlineRef / EntityRef

| Need | Use |
| --- | --- |
| In-page sectioned content tile (header / body / footer) | **[Card](#card)** |
| Floating preview panel chrome (often inside Popover) | **TooltipCard** |
| Inline term trigger in body copy (Core) | **[InlineRef](#inline-ref)** |
| Inline term with closed rules kinds (Domain) | **[EntityRef](#entity-ref)** |
| Positioning / arrow shell | [Popover](#popover) |

Agents: Core docs compose **InlineRef → Popover → TooltipCard**. Do not import Domain EntityRef from Core stories. EntityRef may replace InlineRef in product when kinds matter.

### Usage

`tooltip-card.css` imports `prose.css` automatically. Nest directly inside `Popover` to shed duplicate outer border/shadow.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/tooltip-card.css';
import { TooltipCard } from '@eevenkoto/vue';
</script>

<template>
  <TooltipCard title="Paralyzed">
    <p>A paralyzed creature is incapacitated and cannot move or speak.</p>
  </TooltipCard>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Visible heading inside `<header>`. |
| `titleLevel` | `2 \| 3` | `2` | Heading level (`h2` or `h3`) for `title`. |
| `header` | `string` / slot | — | Custom `<header>` content (`header` prop in HTML/React; `#header` / `slot="header"` in Vue/Astro). |
| `body` | `string` | — | Plain-text body copy rendered in `__body` (compact `body-sm` interior rhythm). |
| `bodyHtml` | `string` | — | Trusted pre-rendered HTML for `__body` (takes precedence over `body`). |
| `content` | `string` / slot | — | Scrollable body content (`content` in `@eevenkoto/html`; `children` / default slot in React, Vue, and Astro). |
| `footer` | `string` / slot | — | Pinned footer content inside `<footer>`. |
| `flush` | `boolean` | `false` | Zeroes `__body` padding for full-bleed embedded blocks (`eevenkoto-tooltip-card--flush`). |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-tooltip-card-bg` | Card fill (`surface-raised`) |
| `--eevenkoto-tooltip-card-text` | Body ink (`content-primary`) |
| `--eevenkoto-tooltip-card-muted` | Muted metadata/footer ink (`content-secondary`) |
| `--eevenkoto-tooltip-card-divider` | Header/footer divider hairline (`boundary-subtle`) |
| `--eevenkoto-tooltip-card-border-color` | Standalone outer trim border (`boundary-strong`) |
| `--eevenkoto-tooltip-card-border-width` | Standalone outer trim border width (`line-width-sm`) |
| `--eevenkoto-tooltip-card-inner-border-color` | Inner passe-partout hairline (`boundary-subtle`) |
| `--eevenkoto-tooltip-card-inner-border-width` | Inner passe-partout and compartment divider width (`line-width-sm`) |
| `--eevenkoto-tooltip-card-frame-gap` | Paper margin between outer trim and inner passe-partout (`space-1`) |
| `--eevenkoto-tooltip-card-radius` | Standalone outer cardstock corner radius (`0`) |
| `--eevenkoto-tooltip-card-inner-radius` | Inner passe-partout corner scoop radius (`radius-sm`) |
| `--eevenkoto-tooltip-card-pad-block` / `--eevenkoto-tooltip-card-pad-inline` | Header and footer padding (`space-2` / `space-3`) |
| `--eevenkoto-tooltip-card-body-pad` | Scrollable body padding (`0` when `flush`) |
| `--eevenkoto-tooltip-card-gap` | Gap inside body sections (`space-1`) |
| `--eevenkoto-tooltip-card-shadow` | Standalone crisp cardstock elevation shadow |
| `--eevenkoto-tooltip-card-max-inline-size` | Max card inline width (`32rem`) |
| `--eevenkoto-tooltip-card-body-max-block-size` | Max scrollable body height (`16rem`) |

---

## AccountMenu

**Layer:** Core · Organism · **Exports:** `AccountMenu` · **CSS:** `@eevenkoto/css/account-menu.css` · **Auto-imports CSS:** `@eevenkoto/css/avatar.css`, `@eevenkoto/css/badge.css`, `@eevenkoto/css/icon.css`, `@eevenkoto/css/link-button.css`, `@eevenkoto/css/popover.css`, `@eevenkoto/css/menu.css`

**Vue slots:** `#footer`

Account entry point. Signed out it renders a full-width secondary sign-in [LinkButton](#linkbutton) with a leading `user` [Icon](#icon). Signed in it renders a trigger (small [Avatar](#avatar), single-line name, tier [Badge](#badge), rotating chevron) and a trigger-width [Popover](#popover) with a profile summary, an embedded [Menu](#menu) and an optional footer.

### Why to use

Encodes the trigger's `aria-haspopup` / `aria-expanded` wiring, ellipsis for long names, and destructive sign-out styling (`tone: 'destructive'` on the Menu entry) in one place.

### When to use

- Use once per app, typically in a sidebar or header.
- Toggle `open` from your own handler (`onToggle` in React, `toggle` event in Vue); close on outside click and Escape yourself.
- Don't use it for generic dropdowns — compose [Popover](#popover) with [Menu](#menu).

### Usage

`account-menu.css` imports `avatar.css`, `badge.css`, `icon.css`, `link-button.css`, `popover.css`, and `menu.css` automatically.

```vue
<script setup>
import { ref } from 'vue';
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/account-menu.css';
import { AccountMenu } from '@eevenkoto/vue';

const open = ref(false);
const entries = [{ id: 'settings', label: 'Asetukset', href: '/tili' }];
</script>

<template>
  <AccountMenu
    :authenticated="true"
    user-name="Aino"
    :open="open"
    :entries="entries"
    @toggle="open = !open"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `authenticated` | `boolean` | — | Signed-in state. |
| `loginHref` / `loginLabel` | `string` | `'#login'` / `'Sign in'` | Signed-out link. |
| `userName` / `userEmail` | `string` | — | Identity (email omitted when empty). |
| `avatarSrc` | `string` | — | Avatar image. |
| `tierLabel` / `tierIntent` | `string` / `BadgeIntent` | — / `'neutral'` | Tier badge. |
| `menuLabel` / `popoverLabel` | `string` | `'Account menu'` / `'Account'` | Accessible names. |
| `entries` | `MenuEntry[]` | — | Popover menu entries. |
| `open` | `boolean` | `false` | Popover expanded. |
| `footer` | slot / prop | — | Popover footer. |
| `id` | `string` | — | Host element `id` (also seeds popover `aria-controls` id). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-account-menu-text` | Summary user name ink (`content-primary`) |
| `--eevenkoto-account-menu-muted` | Summary email/footer ink (`content-secondary`) |
| `--eevenkoto-account-menu-border-color` | Summary/footer divider color (`boundary-subtle`) |
| `--eevenkoto-account-menu-trigger-bg` | Signed-in trigger pill fill |
| `--eevenkoto-account-menu-trigger-text` | Signed-in trigger ink |
| `--eevenkoto-account-menu-trigger-border-color` | Signed-in trigger border |

---

## TableShell

**Layer:** Core · Organism · **Exports:** `TableShell` · **CSS:** `@eevenkoto/css/table-shell.css`

**Vue slots:** `#default`, `#footer`

First **Core organism**: nests [Frame](#frame) + [Scroll](#scroll) around a [Table](#table), and exposes a **footer** slot for a future Pager.

### Why to use

Wide progression and catalog tables need a bordered [Frame](#frame), horizontal [Scroll](#scroll) with sticky `--index` columns, and an optional footer slot without baking frame or overflow wrappers into `Table` itself.

### When to use

Wrap [Table](#table) in `TableShell` whenever a table needs framing or overflow scrolling in product layouts. For compendium tables with per-row readiness pips or spanning locked-tier Notices, see Domain [ContentTable](#contenttable).

### Usage

HTML nests a `renderTable` string. React, Vue, and Astro nest `<Table>` as children / default slot; footer is a prop (React) or `footer` slot (Vue and Astro). Import `frame.css`, `scroll.css`, `table.css`, and `table-shell.css` (plus `caption.css` when rendering a Caption).

```vue
<script setup lang="ts">
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/frame.css';
import '@eevenkoto/css/scroll.css';
import '@eevenkoto/css/table.css';
import '@eevenkoto/css/table-shell.css';
import { Table, TableShell, type TableColumn } from '@eevenkoto/vue';

const columns: TableColumn[] = [
  { key: 'lvl', header: 'Lvl', kind: 'index' },
  { key: 'xp', header: 'XP', kind: 'numeric' },
];
const rows = [
  ['1', '0'],
  ['2', '300'],
];
</script>

<template>
  <TableShell>
    <Table variant="numeric" :columns="columns" :rows="rows" />
    <template #footer><p>Source: SRD 5.2</p></template>
  </TableShell>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `table` | `string` / slot | — | Rendered [Table](#table) (`children` / default slot in React, Vue, and Astro). |
| `frame` | `boolean` | `true` | Wraps the scroll/table in [Frame](#frame). |
| `scroll` | `boolean` | `true` | Wraps the table in [Scroll](#scroll). |
| `scrollAxis` | `'x' \| 'y' \| 'both'` | `'x'` | Axis passed to `Scroll`. |
| `footer` | `string` / slot | — | Optional footer slot below the frame (`.eevenkoto-table-shell__footer`). |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-table-shell-gap` | Gap between frame and footer (`space-3`) |
| `--eevenkoto-table-shell-index-header-bg` | Sticky index header cell background |
| `--eevenkoto-table-shell-index-bg` | Sticky index body cell background (`surface-canvas`) |
| `--eevenkoto-table-shell-index-stripe-bg` | Sticky index striped-row cell background (`surface-subtle`) |

---

## TierCard

**Layer:** Core · Organism · **Exports:** `TierCard` · **CSS:** `@eevenkoto/css/tier-card.css` · **Auto-imports CSS:** `@eevenkoto/css/card.css`, `@eevenkoto/css/badge.css`, `@eevenkoto/css/list.css`, `@eevenkoto/css/link-button.css`

**Vue slots:** `#footer`

A comparison card for membership or pricing tiers. It composes [Card](#card) (elevated; `featured` → gilded brass passe-partout; `current` → club-turquoise passe-partout), a [Badge](#badge), a checklist [List](#list) and a full-width [LinkButton](#linkbutton). The CTA sits at the bottom so cards in a grid align.

### Why to use

Tier comparison needs consistent structure, a non-color cue for excluded features (visually hidden text plus strikethrough), and a clear active-tier state.

### When to use

- Use in a grid of 2–5 tiers.
- Set `current` on the user's active tier and `featured` on the recommended one (they may both apply).
- Don't use it for generic content cards — use [Card](#card).

### Usage

`tier-card.css` imports `card.css`, `badge.css`, `list.css`, and `link-button.css` automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/tier-card.css';
import { TierCard } from '@eevenkoto/vue';

const features = [{ text: 'Early access' }];
</script>

<template>
  <TierCard name="Patron" price="5 €" period="/ mo" :features="features" :featured="true" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Tier name. |
| `nameLevel` | `2 \| 3` | `2` | Heading level. |
| `badge` | `BadgeProps` | — | Header status/tier Badge. |
| `price` / `period` | `string` | — | Price and cadence. |
| `description` / `descriptionHtml` | `string` | — | Summary copy. |
| `features` | `ListItemProps[]` | — | Checklist items (`included` / `accent` / `excluded`). |
| `featured` / `current` | `boolean` | `false` | Gilded brass passe-partout / club-turquoise active-tier passe-partout. |
| `cta` | `LinkButtonProps` | — | Full-width CTA (or use `footer`). |
| `id` | `string` | — | Host `<article id>`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-tier-card-name-color` | Tier heading ink (`content-primary`) |
| `--eevenkoto-tier-card-price-color` | Price numeral ink (`content-primary`) |
| `--eevenkoto-tier-card-muted-color` | Billing period and description ink (`content-secondary`) |

---

## Workshop

**Layer:** Core · Organism · **Exports:** `Workshop` · **CSS:** `@eevenkoto/css/workshop.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`

**Vue slots:** `#header`, `#controls`, `#default`, `#toolbar`, `#preview`, `#footer`

Core workbench and generator layout organism (`eevenkoto-workshop`) supporting both a 2-column `split` workbench and a single-column `inline` generator card, with structured header lockups, sunken preview toolbars, sticky column modes, container-query stacking, and a footer tray.

### Why to use

Interactive TTRPG generators (Creature, Encounter, Magic Item, Rumor rollers, and Equipment builders) share the same chassis ergonomics: structured header lockups, form controls, and a live statblock/card preview that collapses cleanly via `@container eevenkoto-workshop (max-width: 56rem)` without viewport breakout hacks.

### When to use

- **`layout="split"` (default):** Full 2-column builders where controls sit on the inline-start rail and the live preview sticks on the inline-end rail (`sticky="preview"` by default, or `sticky="controls"` / `sticky="none"`).
- **`layout="inline"`:** Compact single-column random tables and inline prose generators (`sticky` defaults to `'none'`).
- Customize the controls track width via `controlsWidth` or `--eevenkoto-workshop-controls-width` (for example `minmax(0, 1fr)` for 50/50 columns or `24rem` for a fixed rail). Domain `EquipmentWorkshop` builds directly on `Workshop`.

### Usage

`workshop.css` imports `icon.css` automatically; also import the stylesheets of any controls or preview cards placed inside its slots.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/workshop.css';
import { Workshop } from '@eevenkoto/vue';
</script>

<template>
  <Workshop title="Creature Generator">
    <template #default>…</template>
    <template #preview>…</template>
  </Workshop>
</template>
```

### Props

| Prop | Type | Default | Notes |
| --- | --- | --- | --- |
| `layout` | `'split' \| 'inline'` | `'split'` | 2-column workbench (`'split'`) or single-column generator (`'inline'`) |
| `sticky` | `'preview' \| 'controls' \| 'none'` | `'preview'` (`'none'` in `inline`) | Sticky column behavior above `56rem` container width |
| `icon` | `IconName` | — | Optional decorative glyph inside `.eevenkoto-workshop__icon-badge` |
| `title` | `string` | — | Structured header title (`.eevenkoto-workshop__title`) |
| `titleLevel` | `2 \| 3` | `2` | Semantic heading tag level for `title` |
| `subtitle` | `string` | — | Optional muted subtitle (`.eevenkoto-workshop__subtitle`) |
| `header` | `string \| ReactNode` | — | Optional top header actions (mode switcher, presets, reroll button) |
| `controls` | `string \| ReactNode` | — | Controls column/stack (or default slot/children) |
| `toolbar` | `string \| ReactNode` | — | Sunken summary/export bar inside `.eevenkoto-workshop__preview` |
| `preview` | `string \| ReactNode` | — | Live output sheet |
| `footer` | `string \| ReactNode` | — | Top-bordered footer tray below `.eevenkoto-workshop__body` |
| `controlsWidth` | `string` | `minmax(0, 1.35fr)` | Sets `--eevenkoto-workshop-controls-width` |
| `label` | `string` | — | Adds `role="region"` + `aria-label` |
| `id` | `string` | — | Explicit host `<div id>` |
| `idSuffix` | `string` | — | Generates `workshop{idSuffix}` when `id` is omitted |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-workshop-bg` | Workbench card background (`surface-raised`) |
| `--eevenkoto-workshop-text` | Primary text color (`content-primary`) |
| `--eevenkoto-workshop-muted` | Subtitle, toolbar, and hint color (`content-secondary`) |
| `--eevenkoto-workshop-border-color` | Outer and band hairline border (`boundary-subtle`) |
| `--eevenkoto-workshop-border-width` | Border width (`line-width-sm`) |
| `--eevenkoto-workshop-radius` | Corner radius (`radius-md`) |
| `--eevenkoto-workshop-pad` | Section padding (`space-6`) |
| `--eevenkoto-workshop-gap` | Column and stack gap (`space-6`) |
| `--eevenkoto-workshop-item-bg` | Sunken toolbar and group tile background (`surface-sunken`) |
| `--eevenkoto-workshop-badge-bg` | Header icon badge fill (`surface-sunken`) |
| `--eevenkoto-workshop-badge-color` | Header icon badge glyph color (`content-accent`) |
| `--eevenkoto-workshop-controls-width` | Controls column grid track (`minmax(0, 1.35fr)`) |
| `--eevenkoto-workshop-preview-width` | Preview column grid track (`minmax(0, 1fr)`) |
| `--eevenkoto-workshop-max-width` | Maximum breakout width when `width="wide"` (`72rem`) |
| `--eevenkoto-workshop-available-width` | Available viewport width for `width="wide"` (`calc(100vw - space-8)`) |

---

## AbilityName

**Layer:** Domain · Atom · **Exports:** `AbilityName` · **CSS:** `@eevenkoto/css/ability-name.css`

**Vue slots:** `#default`

**AbilityName** is the domain atom for RPG ability names (e.g. *Voimakkuus*, *Ketteryys*, *Sitkeys*, *Älykkyys*, *Viisaus*, *Karisma*, *Sisu*, *Mieli*, *Käsityö*). It renders the full ability name when space permits, and automatically collapses to a 3-letter ALLCAPS abbreviation (e.g. `VOI`, `KET`, `SIS`) when container space is constrained.

### Why to use

Rules text and equipment blocks frequently reference abilities in constrained spaces (such as weapon stat cards or compact tables):
- **Full readability by default:** Displays the full Finnish name (`Voimakkuus`) whenever space permits.
- **Graceful degradation:** When space is cramped (e.g. in multi-column weapon stat cards or mobile screens), collapses automatically to the standard 3-letter abbreviation (`VOI`).
- **Accessible:** Keeps the unabbreviated name in the accessibility tree via visually-hidden text while marking the 3-letter abbreviation `aria-hidden="true"`, so assistive technology reads the full ability name without prohibited ARIA attributes on generic inline spans.

### When to use

**Do:**
- Use for presenting ability references in equipment cards, stat blocks, or rules text.
- Compose multiple abilities with conjunctions like `tai` or `/`.
- Let responsive CSS handle abbreviation whenever possible.

**Don't:**
- Don't wrap entire phrases like "Voimakkuus tai Ketteryys" in a single AbilityName atom. Wrap each ability individually.
- Don't hardcode fixed abbreviations in content markup without an accessible full-name fallback.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/ability-name.css';
import { AbilityName } from '@eevenkoto/vue';
</script>

<template>
  <AbilityName>Voimakkuus</AbilityName>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Full ability name (e.g. `Voimakkuus` or `Sisu`). |
| `children` | `string \| ReactNode` | — | Alternative to `name` in Core, React, Vue, and Astro (`<AbilityName>Voimakkuus</AbilityName>`). |
| `short` | `string` | `3-letter ALLCAPS` | Optional custom abbreviation override. |
| `variant` | `'auto' \| 'full' \| 'short'` | `'auto'` | Force full or short display, or let container queries respond automatically. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-ability-name-text` | Ability name ink (`inherit` by default) |

---

## Entity Ref

**Layer:** Domain · Atom · **Exports:** `EntityRef` · **CSS:** `@eevenkoto/css/entity-ref.css` · **Auto-imports CSS:** `@eevenkoto/css/inline-ref.css`

An **EntityRef** is an inline pointer to a rules entity (condition, spell, item, …). It **specializes** Core [InlineRef](#inline-ref): same chrome (`eevenkoto-inline-ref`), plus Domain `kind` modifiers. It lives in **Domain** because the kind set is product vocabulary. Host alone is **item** (neutral).

### Why to use

Rules prose names other entities constantly. EntityRef marks those names with **kind-colored** ink so readers can tell a referenced term from ordinary words — without Badge chrome or a Button. Prefer bare [InlineRef](#inline-ref) when you do not need a closed kind.

### When to use

**Do:**
- Point at another rules entity inside body copy (*Frightened*, *Advantage*, *Cure Wounds*) when a kind color matters.
- Prefer a real `href` when the entity has a page — tooltips and deep links hang off that link.
- Keep the visible string as the entity **name**; localize the name in app data, not in the kind API.
- Use the closed `kind` set so ink and hover chip map to the right Tier 2 tuple.
- Use `kind: &apos;class&apos;` for class names (*Hurjapää*, *mystikko*) and `classFeature` for features (*Hurma*). Use `creature` for opponents (*Haukka*). Map gear (*tikari*, varuste/esine) to `item` — do not add a Finnish kind.
- Pass `locked` / `unlinked` from Core InlineRef instead of product lock SVGs or `.unlinked-term`.

**Don't:**
- Don’t use EntityRef for a generic Core preview trigger — that is [InlineRef](#inline-ref).
- Don’t use EntityRef for status or readiness — that is [Badge](#badge).
- Don’t invent open-ended kinds in props. New kinds are a design decision (CSS + `EntityRefKind`), not a free string. Don’t add `varuste` — that is `item`.
- Don’t keep a `.tooltip-ref` class that reassigns InlineRef bridges from `data-ref-tyyppi`.
- Don’t wrap EntityRef in a Button. The trigger for entity tooltips is the link itself.
- Don’t rely on a permanent filled chip in dense prose — rest state is ink + underline only.

### Links vs plain text

| Form | Markup | Cue |
| --- | --- | --- |
| Link | `<a class="eevenkoto-inline-ref eevenkoto-entity-ref …">` | Dotted underline → solid on hover / focus |
| Tag | `<span class="eevenkoto-inline-ref eevenkoto-entity-ref …">` | Kind ink only (no underline) |

Product entity tooltips should use the **link** form so the preview is extra content on top of navigation, not a substitute for it.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/entity-ref.css';
import { EntityRef } from '@eevenkoto/vue';
</script>

<template>
  <EntityRef kind="condition" name="Frightened" href="/conditions/frightened" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Visible entity name. |
| `kind` | `EntityRefKind` | `'item'` | Closed kind set. |
| `href` | `string` | — | When set (and not `unlinked`), renders as `<a>`. |
| `unlinked` | `boolean` | `false` | Inherited from InlineRef. |
| `locked` | `boolean` | `false` | Inherited from InlineRef. |
| `lockedLabel` | `string` | `'Locked'` | Inherited from InlineRef. |

---

## MapPin

**Layer:** Domain · Atom · **Exports:** `MapPin` · **CSS:** `@eevenkoto/css/map-pin.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`

**Vue slots:** `#icon`, `#default`

**MapPin** renders a 1920s Art Deco / Baedeker cartographic marker positioned on a map stage. Category meaning is carried simultaneously by **14 distinct vector silhouettes**, **solid/light enamel contrast**, and **engraved glyphs or numerals** — ensuring instant readability over colorful district fills and for color-vision-deficient readers.

### Usage

`map-pin.css` imports `icon.css` automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/map-pin.css';
import { MapPin } from '@eevenkoto/vue';
</script>

<template>
  <MapPin
    label="Alatorin tunneli"
    shape="arch"
    :dashed="true"
    icon="door"
    label-direction="left"
    x="32%"
    y="53%"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | required | Accessible `aria-label` and Playbill Stamp label plaque text. |
| `x` / `y` | `number \| string` | — | Stage coordinates (numbers become `px`, strings like `'48%'` pass through). Adds `--positioned`. |
| `shape` | `MapPinShape` | `'scoop'` | Vector silhouette geometry (`scoop`, `chamfer`, `shield`, `octagon`, `hexagon`, `circle`, `double-circle`, `square`, `arch`, `triangle`, `diamond`, `oval`, `dot`, `route`). |
| `variant` | `'solid' \| 'light'` | `'solid'` | Enamel fill treatment (`'light'` renders a raised bright plate with colored border & glyph, e.g. Health & First Aid). |
| `dashed` | `boolean` | `false` | Dashed outer silhouette and label plaque border for subterranean features (e.g. tunnel mouths). |
| `icon` | `IconName` | `'pin'` | Engraved glyph from `@eevenkoto/core` `ICON_NAMES` (omitted by default on `dot` and `oval`). |
| `symbol` | `string` | — | Short cartographic code or numeral (e.g. `'1'`, `'II'`, `'L4'`). Takes precedence over the default `'pin'` glyph. |
| `iconHtml` | `string` | — | Trusted custom inline SVG glyph escape hatch (slot `icon` / `children` in Astro/Vue/React). |
| `tone` | `'default' \| 'accent' \| 'info' \| 'success' \| 'caution' \| 'critical' \| 'admin'` | `'default'` | Tier 2 solid/light color tuple for the enamel fill. |
| `size` | `'sm' \| 'md'` | `'md'` | Medallion size (`2.8rem` vs `3.6rem`; interactive touch target stays ≥40px). |
| `active` | `boolean` | `false` | Sets `aria-pressed="true"`, `data-active="true"`, silhouette double-bezel halo, and visible label plaque without shifting coordinates. |
| `showLabel` | `'hover' \| 'always' \| 'never'` | `'hover'` | Label plaque visibility policy. |
| `labelDirection` | `'top' \| 'right' \| 'bottom' \| 'left'` | `'top'` | Collision-avoidance direction written to `data-label-dir`. |
| `priority` | `'primary' \| 'secondary'` | — | Semantic zoom tiering written to `data-priority`. |
| `pointer` | `boolean` | `false` | Opt-in downward coordinate stem (`translate(-50%, -100%)`); ignored on `route` and `dot`. |
| `interactive` | `boolean` | `true` | Renders `<button type="button">` when `true`, or non-interactive `<span role="img">` when `false`. |
| `accentColor` | `string` | — | Custom pigment assigned to `--eevenkoto-map-pin-accent` (auto-contrasts via `contrast-color()`). |
| `disabled` | `boolean` | `false` | Disables interaction using opaque disabled control tokens. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-map-pin-bg` | Enamel fill (`--eevenkoto-map-pin-accent` or `control-primary-background`) |
| `--eevenkoto-map-pin-accent` | Custom category pigment (auto-contrasts foreground when `contrast-color()` is supported) |
| `--eevenkoto-map-pin-text` | Glyph or symbol ink (`control-primary-text`) |
| `--eevenkoto-map-pin-border-color` | Medallion outer border (`boundary-strong`) |
| `--eevenkoto-map-pin-bezel-color` | Inner engraved hairline bezel |
| `--eevenkoto-map-pin-halo-color` | Outer contrast halo ring (`surface-canvas`) |
| `--eevenkoto-map-pin-size` | Medallion dimension (`3.6rem` default, `2.8rem` when `--sm`) |
| `--eevenkoto-map-pin-radius` | Scooped corner radius for CSS plate / `route` (`radius-sm`) |
| `--eevenkoto-map-pin-shadow` | Cardstock elevation shadow |
| `--eevenkoto-map-pin-label-bg` / `--eevenkoto-map-pin-label-text` | Playbill Stamp label plaque fill (`surface-raised`) and ink (`content-primary`) |
| `--eevenkoto-map-pin-label-border-color` / `--eevenkoto-map-pin-label-inline-border-color` | Label top/bottom rule (`content-accent`) and side hairlines (`boundary-strong`) |
| `--eevenkoto-map-pin-ring-color` | Selected silhouette double-bezel ring (`boundary-focus-outer`) |
| `--eevenkoto-map-pin-x` / `--eevenkoto-map-pin-y` | Stage anchor coordinates (`50%` fallback when `--positioned`) |

---

## AbilityScore

**Layer:** Domain · Molecule · **Exports:** `AbilityScore` · **CSS:** `@eevenkoto/css/ability-score.css`

**AbilityScore** is one ability **column**: gold label + three [Stat](#stat) chips (arch modifier, disk score, shield save).

### Why to use

Ability columns are decorative and positional (orbiting chips), but still need accessible terms for score / modifier / save. AbilityScore owns that column AT contract.

### When to use

**Do:**
- Pass ability names as data (*Karisma*, *Ketteryys*) — never as core enums.
- Override `scoreLabel` / `modifierLabel` / `saveLabel` / `proficientLabel` for Finnish (*Arvo*, *Muuttuja*, *Pelastus*, *pätevä*).
- Set `saveProficient` when the creature is proficient — bright shield border only.

**Don't:**
- Don’t use Badge for these numbers — Badge is feedback; Stat is content display.
- Don’t use bright gold on every chip — reserve `content-accent-strong` for proficient saves.
- Don’t style adjacent paragraphs into a sandwich — compose [AbilityScoreGroup](#abilityscoregroup).

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/stat.css';
import '@eevenkoto/css/ability-score.css';
import { AbilityScore } from '@eevenkoto/vue';
</script>

<template>
  <AbilityScore
    label="Karisma"
    score="16"
    modifier="+3"
    save="+5"
    save-proficient
    proficient-label="pätevä"
    score-label="Arvo"
    modifier-label="Muuttuja"
    save-label="Pelastus"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | — | Ability name (column header). |
| `labelId` | `string` | derived | Optional stable id for `aria-labelledby`. |
| `score` | `string` | — | Base score. |
| `modifier` | `string` | — | Modifier (typically signed). |
| `save` | `string` | — | Save bonus (typically signed). |
| `scoreLabel` | `string` | `'Score'` | Visually hidden term. |
| `modifierLabel` | `string` | `'Modifier'` | Visually hidden term. |
| `saveLabel` | `string` | `'Save'` | Visually hidden term. |
| `saveProficient` | `boolean` | `false` | Emphasized shield + proficient suffix in the hidden term. |
| `proficientLabel` | `string` | `'proficient'` | Suffix inside the hidden save term when proficient. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-ability-score-label-color` | Column header ink (defaults to `content-accent`) |
| `--eevenkoto-ability-score-label-border` | Column header accent underline (`content-accent`) |
| `--eevenkoto-ability-score-label-bg` | Column header background (`transparent`) |
| `--eevenkoto-ability-score-pad-block` | Column block padding (`space-2`) |
| `--eevenkoto-ability-score-pad-inline` | Column inline padding (`space-3`) |

Required CSS: `stat.css`, `ability-score.css` (group sandwich tokens `--eevenkoto-ability-score-group-*` live in the same stylesheet — see [AbilityScoreGroup](#abilityscoregroup)).

---

## ContentTable

**Layer:** Domain · Molecule · **Exports:** `ContentTable` · **CSS:** `@eevenkoto/css/content-table.css` · **Auto-imports CSS:** `@eevenkoto/css/table.css`, `@eevenkoto/css/notice.css`

Table with per-row `readiness` and spanning `locked` rows that carry a Notice. Builds on Table, so columns, variants and stripes work the same.

### Why to use

Catalog tables mix available and gated entries. A locked row spans all columns with a Notice, keeping the row/column grid intact instead of faking cells.

### When to use

- Use for spell, item or monster lists where entries differ in readiness or access.
- Use plain Table when no row is gated or flagged.

### Usage

`content-table.css` imports `table.css` and `notice.css` automatically (also import `icon.css` when `locked` rows render Notice icons).

```vue
<script setup lang="ts">
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/content-table.css';
import '@eevenkoto/css/icon.css';
import { ContentTable, type ContentTableProps } from '@eevenkoto/vue';

const columns: ContentTableProps['columns'] = [{ key: 'name', header: 'Nimi' }];
const rows: ContentTableProps['rows'] = [{ readiness: 'success', cells: ['Tulipallo'] }];
</script>

<template>
  <ContentTable :columns="columns" :rows="rows" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `rows` | `ContentTableRow[]` | **required** | Data rows (`readiness`, `attributes`, `cells`) or `{ kind: 'locked', colSpan?, notice }`. |
| `columns` | `TableColumn[]` | **required** | Header columns (`{ key, header, kind? }`), as in [Table](#table). |
| `caption` | `string` | — | Optional `<caption>` copy forwarded to Table. |
| `variant` | `'default' \| 'numeric' \| 'pair'` | `'default'` | Table layout recipe forwarded to Table. |
| `stripe` | `'row' \| 'column' \| 'none'` | `'row'` | Alternating surface band forwarded to Table. |
| `id` | `string` | — | Host `<table id>` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-content-table-edge-width` | Readiness stripe width on the first cell (`line-width-lg`) |
| `--eevenkoto-content-table-edge-color` | Readiness stripe color (`transparent` default; `feedback-success-icon`, `content-accent-strong`, or `boundary-strong` by `data-readiness`) |

---

## DocumentHeader

**Layer:** Domain · Molecule · **Exports:** `DocumentHeader` · **CSS:** `@eevenkoto/css/document-header.css` · **Auto-imports CSS:** `@eevenkoto/css/badge.css`, `@eevenkoto/css/heading.css`, `@eevenkoto/css/segmented-control.css`

**Vue slots:** `#default`

Page-title row: heading, readiness Badge and an optional content-license toggle. Under `selectedLicense="open"` (or any `[data-content-license="open"]` ancestor) the H1 underline turns primary.

### Why to use

Document pages repeat the same title row. Centralising it keeps readiness and license cues consistent and lets the license accent follow the active mode.

### When to use

- Use at the top of a document or chapter page.
- Pass the heading markup as the default slot / children (`heading` in `@eevenkoto/html`).
- Enable `showLicenseToggle` only where the reader may switch between proprietary and open text.

### Usage

`document-header.css` imports `badge.css`, `heading.css`, and `segmented-control.css` automatically (also import `icon.css` if `licenseOptions` include icons).

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/document-header.css';
import { DocumentHeader } from '@eevenkoto/vue';
</script>

<template>
  <DocumentHeader readiness-label="Valmis" readiness-intent="success">
    <h1 class="eevenkoto-heading">Velhon käsikirja</h1>
  </DocumentHeader>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Element `id` on `<header>`; prefixes the toggle input `name`. |
| `heading` | `string` / slot | — | Pre-rendered heading HTML in `@eevenkoto/html` (`children` / default slot in React, Vue, and Astro). |
| `showLicenseToggle` | `boolean` | `false` | Render the SegmentedControl edition toggle. |
| `selectedLicense` | `'proprietary' \| 'open'` | `'proprietary'` | Active license (`'open'` sets `eevenkoto-document-header--open`). |
| `licenseOptions` | `SegmentedControlOption[]` | — | Toggle options (links or radios for alternate editions). |
| `licenseLabel` | `string` | `'License'` | Toggle accessible label. |
| `readinessLabel` / `readinessIntent` | `string` / `BadgeIntent` | — / `'neutral'` | Optional readiness Badge. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-document-header-gap` | Gap between title and readiness/license controls (`space-3`) |

---

## EntityPreview

**Layer:** Domain · Molecule · **Exports:** `EntityPreview` · **CSS:** `@eevenkoto/css/entity-preview.css` · **Auto-imports CSS:** `@eevenkoto/css/tooltip-card.css`, `@eevenkoto/css/badge.css`

**Vue slots:** `#default`

TooltipCard specialised for referenced entities: optional kind badge, body, truncated note and footer link. A Statblock/Spellblock in the body renders flush.

### Why to use

Hover and popover previews for entity references all share structure and chrome; this keeps them consistent and avoids double borders around embedded blocks.

### When to use

- Use inside a Popover or tooltip target for EntityRef previews.
- Use TooltipCard for non-entity tooltips.

### Usage

`entity-preview.css` imports `tooltip-card.css` and `badge.css` automatically. Also import `@eevenkoto/css/link-button.css` when `footerLink` is passed (plus `icon.css` if `footerLink.icon` is set, and the stylesheets of any `Statblock` / `Spellblock` embedded in `body`).

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/entity-preview.css';
import '@eevenkoto/css/link-button.css';
import { EntityPreview } from '@eevenkoto/vue';
</script>

<template>
  <EntityPreview
    title="Tulipallo"
    kind="spell"
    body="Räjähtävä pallo tulta."
    :footer-link="{ href: '/loitsut/tulipallo', label: 'Avaa sivu' }"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `titleLevel` | `string` / `2 \| 3` | — / `2` | Header title and heading tag level. |
| `kind` | `EntityRefKind` | — | Sets `data-entity-kind` on the root card. |
| `badge` | `BadgeProps` | — | Optional kind / readiness Badge inside `.eevenkoto-entity-preview__meta`. |
| `body` / `bodyHtml` | `string` | — | Plain-text or trusted HTML body copy (`bodyHtml` wraps in `.eevenkoto-entity-preview__html`). |
| `content` | `string` / slot | — | Pre-rendered body HTML in `@eevenkoto/html` (`children` / default slot in React, Vue, and Astro). |
| `truncatedLabel` | `string` | — | Note shown when the preview was truncated. |
| `footerLink` | `LinkButtonProps` | — | Footer LinkButton to the full entry. |
| `flush` | `boolean` | `false` | Removes body padding for full-bleed embedded blocks. |

---

## LicenseBar

**Layer:** Domain · Molecule · **Exports:** `LicenseBar` · **CSS:** `@eevenkoto/css/license-bar.css`

Legal-license strip. `edge` placement is a fixed vertical stripe on the inline-end viewport edge; `inline` renders a plain row. Only the entry for `activeLicense` is visible.

### Why to use

Which license a reading mode falls under is legal information that must be visible and consistent. The strip pairs a neutral readable surface with a thick hue edge (accent for proprietary, primary for open), so contrast never depends on a coloured fill.

### When to use

- Use once per page to show the active content license and legal links.
- Provide one entry per license; the active one is shown and the rest are `hidden`.
- Use `placement="inline"` inside content or in print-oriented layouts; the `edge` stripe is hidden in print.

### Usage

```vue
<script setup lang="ts">
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/license-bar.css';
import { LicenseBar, type LicenseBarProps } from '@eevenkoto/vue';

const entries: LicenseBarProps['entries'] = [
  { license: 'open', links: [{ label: 'SRD (CC-BY 4.0)', href: '/lisenssi' }] },
];
</script>

<template>
  <LicenseBar :entries="entries" active-license="open" placement="inline" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Element `id` on `<aside>`. |
| `activeLicense` | `'proprietary' \| 'open'` | `'proprietary'` | Visible entry; `'open'` recolours the stripe (`eevenkoto-license-bar--open`). |
| `placement` | `'edge' \| 'inline'` | `'edge'` | Fixed vertical viewport stripe vs static inline row. |
| `entries` | `LicenseBarEntry[]` | **required** | License + links per mode (`{ license, links }`). |
| `separator` | `string` | `' · '` | Text separator between links. |
| `ariaLabel` | `string` | `'License'` | Accessible landmark name for the `<aside>`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-license-bar-bg` | Edge stripe background (`surface-raised`) |
| `--eevenkoto-license-bar-text` | Separator/copy ink (`content-primary`) |
| `--eevenkoto-license-bar-link-color` | License link ink (`link-default`) |
| `--eevenkoto-license-bar-edge-color` | Accent edge stripe (`content-accent-strong`, or `control-primary-background` in `--open`) |
| `--eevenkoto-license-bar-edge-width` | Accent edge stripe thickness (`line-width-lg`) |
| `--eevenkoto-license-bar-size` | Edge stripe cross-axis width (`2rem`, `1.4rem` on narrow viewports) |

---

## MapFrame

**Layer:** Domain · Molecule · **Exports:** `MapFrame` · **CSS:** `@eevenkoto/css/map-frame.css`

**Vue slots:** `#default`, `#actions`, `#inset`, `#footer`

1920s Baedeker lithograph map plate (`<figure>`) for inline SVG or image maps with parchment-grained cartouche header, title, scale, optional header actions, viewport corner inset plate, footer strip, and caption.

### Why to use

Maps inside adventure and district chapters need an unmistakable 1920s cartographic plate frame — sharp guillotine-cut trim, inner passe-partout, optical registration ticks, and clean compartments for actions, inset keys, and region controls — while staying print-safe across pages.

### When to use

- Use for static tactical/dungeon maps (`svgHtml` / children or `src`) and interactive chapter overview maps (`interactive`, `actions`, `inset`, `footer`).
- Pair with [MapRail](#maprail) for scroll-tracking reading companions and [MapExplorer](#mapexplorer) for full-screen pan/zoom exploration.
- Provide `alt` for raster images; use `role="img"` + `aria-label` on static inline SVG maps, and `role="group"` + `aria-label` on interactive SVG maps containing focusable `[role="button"]` or `<a>` regions (avoid `role="img"` with focusable descendants — axe `nested-interactive`).

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/map-frame.css';
import { MapFrame } from '@eevenkoto/vue';
</script>

<template>
  <MapFrame title="Kellari" src="/map.png" alt="Kellarin kartta" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` / `scale` | `string` | — | Header cartouche title and scale notation (separated by a brass diamond pip). |
| `svgHtml` | `string` | — | Trusted inline SVG markup (takes precedence over `src`; default slot takes precedence). |
| `src` / `alt` | `string` | — | Image source URL and accessible text alternative. |
| `actionsHtml` | `string` | — | Trusted trailing header actions HTML (slot `actions` in React/Vue/Astro). |
| `insetHtml` | `string` | — | Trusted corner inset plate HTML overlaid inside the viewport (slot `inset` in React/Vue/Astro). |
| `footerHtml` | `string` | — | Trusted footer strip HTML above the caption (slot `footer` in React/Vue/Astro). |
| `interactive` | `boolean` | `false` | Enables hover highlight styling on interactive SVG region elements. |
| `caption` / `captionHtml` | `string` | — | Plain or trusted inline HTML `<figcaption>`. |
| `id` | `string` | — | Host `<figure id>`. |

### Public CSS override tokens

Set `--eevenkoto-map-canvas-bg`, `--eevenkoto-map-highlight-stroke`, or `--eevenkoto-map-highlight-fill` on a parent map container to theme `MapFrame`, `MapRail`, and `MapExplorer` together, or override per-component tokens below:

| Token | Purpose |
| --- | --- |
| `--eevenkoto-map-frame-bg` | Outer frame background (`surface-raised`) |
| `--eevenkoto-map-frame-header-bg` | Cartouche header band fill (`surface-subtle`) |
| `--eevenkoto-map-frame-viewport-bg` | Map canvas well background (`--eevenkoto-map-canvas-bg` or `surface-sunken`) |
| `--eevenkoto-map-frame-border-color` / `--eevenkoto-map-frame-border-width` | Outer guillotine trim (`boundary-strong`, `line-width-sm`) |
| `--eevenkoto-map-frame-inner-border-color` / `--eevenkoto-map-frame-inner-border-width` | Inner scooped passe-partout and compartment hairlines (`boundary-subtle`, `line-width-sm`) |
| `--eevenkoto-map-frame-accent-color` | Header brass accent rule, scale diamond pip, and corner ticks (`content-accent`) |
| `--eevenkoto-map-frame-frame-gap` | Paper margin between outer trim and inner passe-partout (`space-1`) |
| `--eevenkoto-map-frame-radius` / `--eevenkoto-map-frame-inner-radius` | Outer radius (`0`) and inner scoop radius (`radius-sm`) |
| `--eevenkoto-map-frame-text` | Title ink (`content-primary`) |
| `--eevenkoto-map-frame-muted` | Scale and caption ink (`content-secondary`) |
| `--eevenkoto-map-frame-shadow` | Cardstock elevation shadow |
| `--eevenkoto-map-frame-highlight-stroke` / `--eevenkoto-map-frame-highlight-fill` | Interactive / active SVG region stroke and wash (`boundary-focus-outer`) |

---

## MapRail

**Layer:** Domain · Molecule · **Exports:** `MapRail` · **CSS:** `@eevenkoto/css/map-rail.css` · **Auto-imports CSS:** `@eevenkoto/css/icon.css`

**Vue slots:** `#default`, `#actions`, `#footer`

Reading-companion cartographic locator (`<nav>`): renders a 1920s pocket-guidebook locator card in wide side rails (`variant="rail"`), a scooped two-compartment Art Deco ticket-stub trigger plate fixed at the bottom-end of narrow viewports (`variant="floating"`), or responsive switching (`variant="auto"`).

### Why to use

Long regional and district chapters benefit from a persistent mini-map that highlights whichever subdistrict the reader is currently reading and lets them jump to other sections or launch [MapExplorer](#mapexplorer). On narrow screens where the side rail is hidden, a compact scooped two-compartment ticket plaque replaces generic rounded pills while preserving Eevenkoto's 1920s form language.

### When to use

- Mount `variant="rail"` inside a wide right-rail column (sibling to [TableOfContents](#tableofcontents)).
- Mount `variant="floating"` inside the main chapter column when your layout hides its sidebar on mobile (`display: none`), and toggle visibility via `syncMapFloatingTrigger` from `@eevenkoto/html/dom` or `data-visible="true|false"`.
- Mount `variant="auto"` when a single container remains visible across breakpoints (`64rem` switch).
- **Accessibility note:** Do **not** attach `aria-live` to scroll-spy active-region readouts; mark active jump links with `aria-current="location"` instead so screen readers are not interrupted while reading prose.

### Usage

`map-rail.css` imports `icon.css` automatically. Import `button.css` when placing a `Button` in `actions`.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/map-rail.css';
import { MapRail } from '@eevenkoto/vue';
</script>

<template>
  <MapRail title="Kallio 1924" active-label="Osa-alue II" active-name="Torkkelinmäki">
    <svg viewBox="0 0 200 140" />
  </MapRail>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Optional host `<nav id>`. |
| `label` | `string` | `'Map navigation'` | Accessible `<nav aria-label>`. |
| `title` | `string` | — | Cartouche heading in rail mode. |
| `activeLabel` / `activeName` | `string` | — | Short code/eyebrow and full active region name updated on scroll. |
| `variant` | `'rail' \| 'floating' \| 'auto'` | `'rail'` | Presentation mode (`auto` switches at `64rem`). |
| `visible` | `boolean` | `false` | Shows the floating ticket plaque (`data-visible="true"` + `--visible`). |
| `openLabel` | `string` | `'Open map'` | Fallback floating trigger label when `activeName` is empty. |
| `svgHtml` | `string` | — | Trusted inline SVG for the rail map (default slot takes precedence). |
| `actionsHtml` / `footerHtml` | `string` | — | Pre-rendered rail actions and footer copy (`actions` / `footer` slots in React/Vue/Astro). |
| `triggerAttributes` / `activeLabelAttributes` / `activeNameAttributes` | `MapAttributes` | — | Extra `data-*` / `aria-*` hooks forwarded onto the floating button and active text spans. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-map-rail-bg` | Rail card and floating plate fill (`surface-raised`) |
| `--eevenkoto-map-rail-header-bg` | Cartouche header fill (`surface-subtle`) |
| `--eevenkoto-map-rail-canvas-bg` | Compact map well fill (`--eevenkoto-map-canvas-bg` or `surface-sunken`) |
| `--eevenkoto-map-rail-text` / `--eevenkoto-map-rail-muted` | Primary (`content-primary`) and metadata (`content-secondary`) inks |
| `--eevenkoto-map-rail-border-color` / `--eevenkoto-map-rail-inner-border-color` | Outer trim (`boundary-strong`) and inner passe-partout / dividers (`boundary-subtle`) |
| `--eevenkoto-map-rail-accent-color` | Header accent rule, corner ticks, and floating cue (`content-accent`) |
| `--eevenkoto-map-rail-pip-color` | Active-region diamond pip (`feedback-info-icon`) |
| `--eevenkoto-map-rail-stub-bg` / `--eevenkoto-map-rail-stub-text` | Floating ticket-stub emblem fill (`control-primary-background`) and icon (`control-primary-text`) |
| `--eevenkoto-map-rail-frame-gap` | Rail paper margin (`space-1`) |
| `--eevenkoto-map-rail-shadow` / `--eevenkoto-map-rail-floating-shadow` | Cardstock shadows for rail card and floating plate |
| `--eevenkoto-map-rail-highlight-stroke` / `--eevenkoto-map-rail-highlight-fill` | Active / hovered SVG region stroke (`boundary-focus-outer`) and wash |

---

## NpcCard

**Layer:** Domain · Molecule · **Exports:** `NpcCard` · **CSS:** `@eevenkoto/css/npc-card.css` · **Auto-imports CSS:** `@eevenkoto/css/heading.css`, `@eevenkoto/css/property.css`, `@eevenkoto/css/prose.css`

**Vue slots:** `#default`

Compact NPC entry: name, role, divided `details` (PropertyList) and body copy.

### Why to use

NPC entries recur in adventures. A shared structure gives consistent heading levels (outline-safe) and a divided details list.

### When to use

- Use for single NPC entries or compose several in NpcCardGrid.
- Use Statblock for full combat stats.

### Usage

`npc-card.css` imports `heading.css`, `property.css`, and `prose.css` automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/npc-card.css';
import { NpcCard } from '@eevenkoto/vue';

const details = [{ label: 'Asenne', value: 'Ystävällinen' }];
</script>

<template>
  <NpcCard name="Aino Karhu" role="Kauppias" :details="details" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` / `nameHtml` | `string` | — | NPC name (`name` required unless `nameHtml` is passed; `nameHtml` is sanitized inline HTML). |
| `nameLevel` | `2 \| 3 \| 4` | `3` | Semantic heading level (`line-height-snug`). |
| `role` / `roleHtml` | `string` | — | Role / epithet line below the name. |
| `details` | `PropertyItem[]` | — | Divided PropertyList rows (`details`, never `traits`). |
| `body` / `bodyHtml` | `string` | — | Plain-text or trusted HTML description copy. |
| `id` | `string` | — | Host `<article id>`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-npc-card-bg` | Card fill (`surface-raised`) |
| `--eevenkoto-npc-card-border-color` | Outer trim border (`boundary-strong`) |
| `--eevenkoto-npc-card-border-width` | Outer trim border width (`line-width-sm`) |
| `--eevenkoto-npc-card-inner-border-color` | Inner passe-partout and header divider hairline (`boundary-subtle`) |
| `--eevenkoto-npc-card-inner-border-width` | Inner passe-partout and header divider width (`line-width-sm`) |
| `--eevenkoto-npc-card-frame-gap` | Paper margin between outer trim and inner passe-partout (`space-1`) |
| `--eevenkoto-npc-card-radius` | Outer cardstock corner radius (`0`) |
| `--eevenkoto-npc-card-inner-radius` | Inner passe-partout corner scoop radius (`radius-sm`) |
| `--eevenkoto-npc-card-pad-block` / `--eevenkoto-npc-card-pad-inline` | Section padding inside passe-partout (`space-3` / `space-4`) |
| `--eevenkoto-npc-card-role-color` | Role subtitle ink (`content-secondary`) |

---

## ReadAloudBox

**Layer:** Domain · Molecule · **Exports:** `ReadAloudBox` · **CSS:** `@eevenkoto/css/read-aloud-box.css` · **Auto-imports CSS:** `@eevenkoto/css/prose.css`

**Vue slots:** `#default`

Boxed text meant to be read aloud to players: thick accent inline-start rule, optional ornament, serif narration typography (cascading `--eevenkoto-font-serif` to nested `Paragraph` and `List` blocks), and `break-inside: avoid` so it never splits across printed pages.

### Why to use

Read-aloud text is a recognisable adventure convention. A dedicated component keeps it semantically an aside and visually consistent.

### When to use

- Use for narration meant for players.
- Do not use for GM-only notes — use Notice.

### Usage

`read-aloud-box.css` imports `prose.css` automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/read-aloud-box.css';
import { ReadAloudBox } from '@eevenkoto/vue';
</script>

<template>
  <ReadAloudBox body="Tunkkainen ilma…" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Host `<aside id>`. |
| `label` | `string` | — | Accessible `aria-label` for the `<aside>`. |
| `ornament` | `string \| false` | `'❖'` | Decorative glyph; `false` hides it. |
| `body` / `bodyHtml` | `string` | — | Plain-text or trusted inline/block HTML copy (or default slot/children). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-read-aloud-box-bg` | Box surface (`surface-subtle`) |
| `--eevenkoto-read-aloud-box-text` | Read-aloud copy ink (`content-primary`) |
| `--eevenkoto-read-aloud-box-rule-color` | Inline-start accent rule (`content-accent-strong`) |
| `--eevenkoto-read-aloud-box-rule-width` | Inline-start accent rule width (`line-width-lg`) |
| `--eevenkoto-read-aloud-box-ornament-color` | Decorative ornament glyph color (`content-accent-strong`) |

---

## StatblockFeature

**Layer:** Domain · Molecule · **Exports:** `StatblockFeature` · **CSS:** `@eevenkoto/css/statblock-feature.css`

**Vue slots:** `#default`

**StatblockFeature** is the small molecule for a named **action, trait, or reaction**: a **run-in heading** flowing into a Paragraph. The name defaults to H3, which is correct under a section H2; visual weight matches micro H6 (sans, bold italic) at every level.

### Why to use

Feature names should participate in the document outline without orphaning a full-width heading above a one-line mechanic. Run-in H3 keeps the name on the same line as the body while remaining a real heading.

### When to use

**Do:**
- Attacks, traits, bonus actions, reactions, legendary actions.
- Nest under [StatblockSection](#statblocksection) (or any H2 cluster).
- Pass the name without a trailing period — CSS appends `.` via `::after`.

**Don't:**
- Don’t fake the name with `<strong><em>` inside a Paragraph.
- Don’t use H6 for features inside a Statblock — that skips levels; use the run-in at the level the outline needs.
- Don’t put the colon or period in the `name` string.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/heading.css';
import '@eevenkoto/css/paragraph.css';
import '@eevenkoto/css/statblock-feature.css';
import { StatblockFeature } from '@eevenkoto/vue';
</script>

<template>
  <StatblockFeature name="Kalpa">
    <em>Lähitaisteluhyökkäys:</em> +3…
  </StatblockFeature>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Feature title (run-in heading). |
| `level` | `2 \| 3 \| 4 \| 5 \| 6` | `3` | Semantic heading level for `name`. Appearance is identical at every level. |
| `description` | `string` (HTML/Vue) / `ReactNode` (React) | — | Body after the run-in (Vue/Astro also support default slot). |
| `descriptionHtml` | `string` | — | Trusted pre-rendered inline HTML for the feature body (takes precedence over `description`). |
| `id` | `string` | — | Host element `id` (React, Vue, and Astro HTML attributes). |

---

## StatblockSection

**Layer:** Domain · Molecule · **Exports:** `StatblockSection` · **CSS:** `@eevenkoto/css/statblock-section.css`

**Vue slots:** `#default`

**StatblockSection** is the section molecule: a semantic **H2** title plus a stack of [StatblockFeature](#statblockfeature) entries. Visual weight for the title matches meso H3 (no macro bottom rule).

### Why to use

Grouping features under a real H2 keeps the outline contiguous under the creature H1 and gives a clear landmark for Actions, Reactions, Legendary Actions, and similar clusters.

### When to use

**Do:**
- Actions, bonus actions, reactions, legendary / lair actions, traits clusters.
- Reuse outside a full Statblock when a rules page only needs one section.
- Pass product copy for `title` (*Toiminnot*, *Reaktiot*) — no DS enums.

**Don't:**
- Don’t use H3 or H5 for the section title inside a Statblock — that breaks H1 → H2 → H3.
- Don’t put feature bodies directly under the H2 without StatblockFeature (loses run-in + remap).
- Don’t invent a second visual heading scale; remap happens here via Tier 3 bridges.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/heading.css';
import '@eevenkoto/css/paragraph.css';
import '@eevenkoto/css/statblock-feature.css';
import '@eevenkoto/css/statblock-section.css';
import { StatblockSection } from '@eevenkoto/vue';

const features = [{ name: 'Kalpa', description: 'Lähitaisteluhyökkäys: +3…' }];
</script>

<template>
  <StatblockSection title="Toiminnot" :features="features" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `string` | — | Section heading (visual meso H3). |
| `titleLevel` | `2 \| 3 \| 4` | `2` | Semantic heading tag level (`3` or `4` when embedded under H2/H3). |
| `bodyHtml` | `string` | — | Optional introductory HTML before `features`. |
| `features` | `StatblockFeatureProps[]` | — | Stacked feature entries (default `level` cascades to `titleLevel + 1`). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-statblock-section-gap` | Gap between title and features / between features |

Required CSS: `heading.css`, `paragraph.css`, `statblock-feature.css`, `statblock-section.css`.

---

## AbilityScoreGroup

**Layer:** Domain · Organism · **Exports:** `AbilityScoreGroup` · **CSS:** `@eevenkoto/css/ability-score.css`

**Vue slots:** `#header`, `#footer`

**AbilityScoreGroup** is the Domain **organism** sandwich: optional header/footer rails + a responsive six→three column grid of [AbilityScore](#abilityscore) columns. It replaces the legacy `kykylistaus-*` table and sibling-paragraph CSS.

### Why to use

Ability grids need a panel, noise surface, scoop corners, and a container query. AbilityScore owns one column; AbilityScoreGroup owns the sandwich layout.

### When to use

**Do:**
- Put vitals in `header` and details in `footer` as PropertyLists.
- Compose from AbilityScore columns — never invent a display:`table` reordering hack.
- Use explicit slots instead of `:has(+.wrapper)` sibling styling.

**Don't:**
- Don’t put the creature name or section headings here — those live on Statblock.
- Don’t use Badge for ability numbers — Stat is content display.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/property.css';
import '@eevenkoto/css/stat.css';
import '@eevenkoto/css/ability-score.css';
import { AbilityScoreGroup, PropertyList } from '@eevenkoto/vue';

const abilities = [
  {
    label: 'Karisma',
    score: '16',
    modifier: '+3',
    save: '+5',
    saveProficient: true,
    proficientLabel: 'pätevä',
    scoreLabel: 'Arvo',
    modifierLabel: 'Muuttuja',
    saveLabel: 'Pelastus',
  },
];
const vitals = [{ label: 'Puolustus', value: '15' }];
const details = [{ label: 'Taidot', value: 'huijaus +5' }];
</script>

<template>
  <AbilityScoreGroup :abilities="abilities">
    <template #header><PropertyList :items="vitals" /></template>
    <template #footer><PropertyList :items="details" /></template>
  </AbilityScoreGroup>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `abilities` | `AbilityScoreProps[]` | — | Columns. |
| `header` | HTML string / `ReactNode` / Vue & Astro `header` slot | — | Inset rail (typically PropertyList). |
| `footer` | HTML string / `ReactNode` / Vue & Astro `footer` slot | — | Inset rail (typically PropertyList). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-ability-score-group-bg` | Panel surface (`surface-sunken`) |
| `--eevenkoto-ability-score-group-border-color` | Panel border (`boundary-subtle`) |
| `--eevenkoto-ability-score-group-shadow` | Panel depth shadow |
| `--eevenkoto-ability-score-group-radius` | Scoop radius (`1rem`) |
| `--eevenkoto-ability-score-group-inset-inline` | Header/footer side inset on wide containers |
| `--eevenkoto-ability-score-group-rail-pad-block` | Header/footer rail block padding |
| `--eevenkoto-ability-score-group-rail-pad-inline` | Header/footer rail inline padding |

Required CSS: `stat.css`, `ability-score.css` (+ `property.css` when using PropertyList rails). Public import path stays `@eevenkoto/css/ability-score.css` (column tokens `--eevenkoto-ability-score-*` live in the same stylesheet — see [AbilityScore](#abilityscore)).

---

## ContentGate

**Layer:** Domain · Organism · **Exports:** `ContentGate` · **CSS:** `@eevenkoto/css/content-gate.css` · **Auto-imports CSS:** `@eevenkoto/css/badge.css`, `@eevenkoto/css/icon.css`, `@eevenkoto/css/heading.css`, `@eevenkoto/css/prose.css`

**Vue slots:** `#default`, `#actions`, `#footer`

Full-page gate shown when the reader's tier cannot open a document: neutral Calling Card passe-partout, readiness Badge + lock, heading, copy, current-vs-required tier comparison strip, actions, live status line and an optional dev footer.

### Why to use

Gating a document needs a consistent, accessible explanation: what is locked, why, and what to do. A live status region announces async results without relying on colour.

### When to use

- Use when the reader cannot access a document and no public fallback exists.
- The status line is hidden until `statusMessage` is set.
- Put developer-only controls in the `footer` slot.

### Usage

`content-gate.css` imports `badge.css`, `icon.css`, `heading.css`, and `prose.css` automatically. Also import `link-button.css` / `button.css` for any CTAs placed inside `actions`.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/content-gate.css';
import '@eevenkoto/css/link-button.css';
import { ContentGate, LinkButton } from '@eevenkoto/vue';
</script>

<template>
  <ContentGate
    readiness-label="Ennakko"
    readiness-intent="caution"
    title="Lukittu"
    current-tier-label="Seuraaja"
    required-tier-label="Kannattaja"
  >
    <template #actions>
      <LinkButton href="#join" label="Liity" />
    </template>
  </ContentGate>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `readinessLabel` / `readinessIntent` | `string` / `BadgeIntent` | **required** | Readiness Badge label and intent. |
| `lockLabel` | `string` | `'Locked'` | Accessible label for the lock Icon. |
| `title` / `titleLevel` | `string` / `1 \| 2 \| 3` | **required** / `2` | Gate heading text and tag level. |
| `description` / `descriptionHtml` | `string` | — | Plain-text or trusted HTML explanatory copy (or default slot/children). |
| `currentTierLabel` / `requiredTierLabel` | `string` | **required** | Comparison strip values. |
| `currentTierPrefix` / `requiredTierPrefix` | `string` | `'Current tier:'` / `'Required tier:'` | Localised comparison prefixes. |
| `statusMessage` | `string` | — | Live-region text; hidden when empty. |
| `actions` / `footer` | `string` / slot | — | Primary action buttons and optional dev-only footer. |
| `id` | `string` | — | Host `<section id>`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-content-gate-bg` | Gate card background (`surface-raised`) |
| `--eevenkoto-content-gate-text` | Heading and strip ink (`content-primary`) |
| `--eevenkoto-content-gate-muted` | Description and lock icon ink (`content-secondary`) |
| `--eevenkoto-content-gate-border-color` | Outer trim border and comparison strip block rules (`boundary-strong`) |
| `--eevenkoto-content-gate-border-width` | Outer trim border width (`line-width-sm`) |
| `--eevenkoto-content-gate-inner-border-color` | Inner passe-partout, strip dividers, and footer hairline (`boundary-subtle`) |
| `--eevenkoto-content-gate-inner-border-width` | Inner passe-partout, strip dividers, and footer hairline width (`line-width-sm`) |
| `--eevenkoto-content-gate-frame-gap` | Paper margin between outer trim and inner passe-partout (`space-1`) |
| `--eevenkoto-content-gate-radius` | Outer cardstock corner radius (`0`) |
| `--eevenkoto-content-gate-inner-radius` | Inner passe-partout corner scoop radius (`radius-sm`) |
| `--eevenkoto-content-gate-pill-bg` | Current-vs-required comparison strip fill (`surface-sunken`) |
| `--eevenkoto-content-gate-shadow` | Crisp cardstock elevation shadow |

---

## EquipmentBlock

**Layer:** Domain · Organism · **Exports:** `EquipmentBlock` · **CSS:** `@eevenkoto/css/equipment-block.css`

**EquipmentBlock** is the presentation card organism for TTRPG weapons, armor, and gear. Analogous to `Statblock` and `Spellblock`, it frames item header, price badge, key stat columns, damage kesto breakdown, trait chips, rules/effects, and an optional copy-to-clipboard action.

### Why to use

Rules and compendium pages need a standardized, accessible display card for equipment:

- **Consistent parchment card styling** matching Statblock and Spellblock.
- **Structured damage kesto** breakdowns (base, bludgeoning, slashing, piercing) for armor and shields.
- **Container-query responsive grid** adapting seamlessly between narrow sidebar callouts and wide full-page catalogs.
- **Accessible copy-to-clipboard** hook for character sheet exports.

### When to use

**Do:**
- Use for presenting individual weapons, armor, shields, or equipment in rules catalogs and compendiums.
- Use as the live preview card inside interactive crafters or workshops (such as `EquipmentWorkshop`).
- Pass Finnish game terminology as props and data.

**Don't:**
- Don't build one-off Frankenstein cards with arbitrary ad-hoc tables and inline styles.
- Don't hardcode rule math or Finnish strings in CSS or component class names.
- Don't use generic Card when an equipment entity with stats, kesto, and traits is being rendered.

### Usage

**Stylesheet note:** `equipment-block.css` styles the organism bands and layout. Import companion stylesheets for the composed pieces you render: `heading.css` (name), `caption.css` (`category`), `badge.css` (`price`), `chip.css` (`traits`), `list.css` (`notes`), `notice.css` (`warnings`), `button.css` (`showCopyButton`), and `ability-name.css` (`abilities` stats).

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/heading.css';
import '@eevenkoto/css/caption.css';
import '@eevenkoto/css/badge.css';
import '@eevenkoto/css/chip.css';
import '@eevenkoto/css/equipment-block.css';
import { EquipmentBlock } from '@eevenkoto/vue';

const stats = [{ label: 'Vahinko', value: '1n8 viiltovahinko' }];
const traits = ['Viiltävä'];
</script>

<template>
  <EquipmentBlock
    name="Miekka"
    category="Sota-ase · Lähitaistelu"
    price="20 kr"
    :stats="stats"
    :traits="traits"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `string` | — | Equipment name. |
| `nameLevel` | `1 \| 2` | `1` | Heading level for the name (use `2` when embedded). |
| `category` | `string` | — | Category/type line (e.g. `Sota-ase · Lähitaistelu`). |
| `price` | `string` | — | Price string formatted with currency (e.g. `20 kr`). |
| `stats` | `EquipmentStatItem[]` | — | Array of stat items (supports `emphasis`, `subValue`, `subItems`, `abilities`). |
| `kesto` | `EquipmentKestoBreakdown` | — | Optional damage resistance breakdown. |
| `traits` | `string[]` | — | Array of trait names displayed as chips. |
| `emptyTraitsText` | `string` | `'Ei erikoispiirteitä'` | Placeholder when no traits are selected. |
| `traitsTitle` | `string` | `'Valitut piirteet'` | Title for traits section. |
| `notesTitle` | `string` | `'Säännöt & vaikutukset'` | Title for notes section. |
| `notes` | `string[]` | — | Rules and special effects paragraphs. |
| `warnings` | `string[]` | — | Validation or budget warning messages. |
| `copyText` | `string` | — | Text to copy to clipboard. |
| `copyLabel` | `string` | `'Kopioi hahmolomakkeelle'` | Label for the copy button. |
| `showCopyButton` | `boolean` | `false` | Whether to show the copy button in footer. |
| `id` | `string` | — | Optional anchor `id` on `<article>` (React, Vue, and Astro HTML attributes). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-equipment-block-bg` | Card background color (`surface-raised`) |
| `--eevenkoto-equipment-block-plate-bg` | Header plate background (`surface-sunken`) |
| `--eevenkoto-equipment-block-stat-bg` | Stat tile background (`surface-sunken`) |
| `--eevenkoto-equipment-block-stat-emphasis-bg` | Emphasized stat tile background (`surface-raised`) |
| `--eevenkoto-equipment-block-stat-emphasis-border` | Emphasized stat tile border (`content-accent`) |
| `--eevenkoto-equipment-block-stat-emphasis-indicator` | Emphasized stat top indicator bar (`content-accent-strong`) |
| `--eevenkoto-equipment-block-stat-emphasis-text` | Emphasized stat value ink (`content-accent-strong`) |
| `--eevenkoto-equipment-block-tag-bg` | Kesto breakdown tag fill (`surface-raised`) |
| `--eevenkoto-equipment-block-text` | Primary card ink (`content-primary`) |
| `--eevenkoto-equipment-block-muted` | Secondary label/subtitle ink (`content-secondary`) |
| `--eevenkoto-equipment-block-border-color` | Card and band hairline border (`boundary-subtle`) |
| `--eevenkoto-equipment-block-border-width` | Card and band hairline width (`line-width-sm`) |
| `--eevenkoto-equipment-block-accent-rule-color` | Rule under the header plate (`content-accent`) |
| `--eevenkoto-equipment-block-accent-rule-width` | Rule thickness (`line-width-md`) |
| `--eevenkoto-equipment-block-radius` | Card corner radius (`radius-md`) |
| `--eevenkoto-equipment-block-shadow` | Card depth shadow |
| `--eevenkoto-equipment-block-pad-block` | Band block padding (`space-4`) |
| `--eevenkoto-equipment-block-pad-inline` | Band inline padding (`space-4`) |
| `--eevenkoto-equipment-block-gap` | Intra-band vertical gap (`space-3`) |

---

## EquipmentWorkshop

**Layer:** Domain · Organism · **Exports:** `EquipmentWorkshop` · **CSS:** `@eevenkoto/css/equipment-workshop.css` · **Auto-imports CSS:** `@eevenkoto/css/workshop.css`

**Vue slots:** `#header`, `#controls`, `#default`, `#toolbar`, `#preview`, `#footer`

**EquipmentWorkshop** (*Varusteverstas*) is the Domain **workbench chassis** for weapon, armor, and gear crafting UIs. It specializes Core [Workshop](#workshop) (`eevenkoto-workshop` + `eevenkoto-equipment-workshop`) with equipment-specific control grouping helpers while pairing with [EquipmentBlock](#equipmentblock) in the sticky preview rail.

### Why to use

Crafting tools need a responsive split workbench (controls on the inline-start rail, sticky `EquipmentBlock` preview on the inline-end rail, optional header/toolbar/footer) without hardcoding game math into `@eevenkoto/core` or inventing ad-hoc flex/grid wrappers per builder.

### When to use

Use `EquipmentWorkshop` for weapon, armor, and item builders paired with `EquipmentBlock`. For generic creature, encounter, or random-table generators that do not need the equipment control-group helpers, use Core [Workshop](#workshop) directly.

**Do:**
- Use `EquipmentWorkshop` for weapon, armor, and item crafters alongside `EquipmentBlock`.
- Place form controls in `controls` (or children / default slot) and the live card in `preview`.
- Use the control-group helper classes (such as `.eevenkoto-equipment-workshop__control-group` and `__stepper-grid`) to structure dense trait forms.

**Don't:**
- Don’t build one-off flex/grid workbench layouts in product CSS.
- Don’t hardcode rule-engine formulas or presets inside Design System packages.

### Usage

`equipment-workshop.css` imports `workshop.css` (and `icon.css`) automatically. Also import the stylesheets of the form controls and `EquipmentBlock` companion sheets placed inside `controls` and `preview`.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/heading.css';
import '@eevenkoto/css/caption.css';
import '@eevenkoto/css/badge.css';
import '@eevenkoto/css/chip.css';
import '@eevenkoto/css/equipment-block.css';
import '@eevenkoto/css/equipment-workshop.css';
import { EquipmentWorkshop, EquipmentBlock } from '@eevenkoto/vue';
</script>

<template>
  <EquipmentWorkshop>
    <template #header><strong>Aseverstas</strong></template>
    <template #controls>…</template>
    <template #preview>
      <EquipmentBlock name="Korppiterä" price="25 kr" :traits="['Viiltävä']" />
    </template>
  </EquipmentWorkshop>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `layout` | `'split' \| 'inline'` | `'split'` | Workbench geometry (`'split'` 2-column or `'inline'` single-column). |
| `sticky` | `'preview' \| 'controls' \| 'none'` | `'preview'` (`'none'` in `inline`) | Sticky column behavior above `56rem` container width. |
| `header` | `ReactNode \| string` | — | Top header bar (title, mode switcher, preset picker). |
| `controls` | `ReactNode \| string` | — | Inline-start form controls column (or children / default slot). |
| `toolbar` | `ReactNode \| string` | — | Optional sunken summary/export bar above `preview`. |
| `preview` | `ReactNode \| string` | — | Inline-end live preview rail (typically `EquipmentBlock`). |
| `footer` | `ReactNode \| string` | — | Optional top-bordered footer tray below the body. |
| `id` | `string` | — | Explicit host element `id` (React, Vue, and Astro HTML attributes). |
| `idSuffix` | `string` | — | Appends `equipment-workshop{idSuffix}` as the host `id`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-equipment-workshop-bg` | Workbench card background (`surface-raised`) |
| `--eevenkoto-equipment-workshop-text` | Primary text color (`content-primary`) |
| `--eevenkoto-equipment-workshop-muted` | Hint and preset label ink (`content-secondary`) |
| `--eevenkoto-equipment-workshop-border-color` | Outer and band border (`boundary-subtle`) |
| `--eevenkoto-equipment-workshop-border-width` | Border stroke width (`line-width-sm`) |
| `--eevenkoto-equipment-workshop-radius` | Corner radius (`radius-md`) |
| `--eevenkoto-equipment-workshop-pad` | Band padding (`space-6`) |
| `--eevenkoto-equipment-workshop-gap` | Column and stack gap (`space-6`) |
| `--eevenkoto-equipment-workshop-item-bg` | Sunken preset/toolbar fill (`surface-sunken`) |
| `--eevenkoto-equipment-workshop-controls-width` | Controls column grid track (`minmax(0, 1.35fr)`) |
| `--eevenkoto-equipment-workshop-preview-width` | Preview column grid track (`minmax(0, 1fr)`) |

---

## MapExplorer

**Layer:** Domain · Organism · **Exports:** `MapExplorer` · **CSS:** `@eevenkoto/css/map-explorer.css` · **Auto-imports CSS:** `@eevenkoto/css/button.css`, `@eevenkoto/css/icon.css`, `@eevenkoto/css/panel.css`

**Vue slots:** `#default`, `#pins`, `#regions`, `#layers`, `#legend`, `#detail`

1920s Cartographer's Light-Table / Brass-Trimmed Atlas Folio organism for pan/zoom exploration of TTRPG district, overland, and dungeon maps. Ships as a native `<dialog>` top-layer lightbox (`mode="dialog"`, default) or an embedded workbench (`mode="inline"`), keeping gesture math and dialog lifecycle in the host app while providing complete accessible markup, HUD instruments, and 1920s cartographic chrome.

### Why to use

Interactive district and campaign maps require coordinated framing across a parchment cartouche header, categorized region focus vs. layer toggles, an optical pan/zoom viewport with corner registration marks, an opaque surveyor zoom bar, a dynamic 4-segment alternating lithograph scale bar, a collapsible legend panel, and a responsive landmark detail dock. `MapExplorer` composes Eevenkoto's existing atoms (`Button`, `Icon`, `Chip`, `Panel`, `MapPin`, `EntityPreview` / `Card`) into a cohesive, contrast-safe atlas surface without shipping a generic Core `Dialog`.

### When to use

- Use `mode="dialog"` (default) when launching an interactive atlas from a chapter [MapFrame](#mapframe) or [MapRail](#maprail). Your app owns `dialog.showModal()`, `dialog.close()`, focus return, and pointer pan/zoom math — use `syncMapStage`, `syncMapScaleBar`, and `syncMapPin` from `@eevenkoto/html/dom` to drive the CSS custom properties cleanly.
- Use `mode="inline"` for dedicated full-page atlas routes, Storybook demos, and printable embedded map workbenches.
- Compose [EntityPreview](#entitypreview) or [Card](#card) inside the `detail` slot instead of inventing custom landmark card chrome.
- **Companion stylesheets:** `map-explorer.css` imports `button.css`, `icon.css`, and `panel.css` automatically. Import `@eevenkoto/css/map-pin.css`, `@eevenkoto/css/chip.css`, `@eevenkoto/css/badge.css`, `@eevenkoto/css/link-button.css`, and `@eevenkoto/css/entity-preview.css` (or `card.css`) for the slotted elements you render.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/map-explorer.css';
import '@eevenkoto/css/map-pin.css';
import { MapExplorer, MapPin } from '@eevenkoto/vue';
</script>

<template>
  <MapExplorer title="Kallio 1924" mode="inline" scale-label="250 m">
    <svg viewBox="0 0 800 520" />
    <template #pins>
      <MapPin label="Kallion kirkko" x="49%" y="34%" />
    </template>
  </MapExplorer>
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Optional host `<dialog>` / `<section>` `id`. |
| `title` / `subtitle` | `string` | required / — | Cartouche header heading and optional subtitle. |
| `ariaLabel` | `string` | — | Overrides `aria-labelledby` pointing at the header title. |
| `mode` | `'dialog' \| 'inline'` | `'dialog'` | Native `<dialog>` lightbox vs. embedded `<section>` workbench. |
| `open` | `boolean` | `false` | Sets `open`, `data-open`, and `--open` in dialog mode. |
| `closeLabel` | `string` | `'Close map'` | Accessible label on the dialog close button. |
| `showZoomControls` | `boolean` | `true` | Renders the vertical `+` / `−` / `reset` surveyor zoom bar. |
| `zoomInLabel` / `zoomOutLabel` / `zoomResetLabel` | `string` | English defaults | Accessible labels for zoom controls (override when localized). |
| `scaleLabel` / `scaleBarWidth` | `string` | — | Formatted scale distance (`250 m`) and graphical bar width (`96px`). |
| `legendLabel` / `legendOpen` | `string` / `boolean` | `'Legend'` / `false` | Toggle button + `Panel` title and initial expanded state. |
| `detailOpen` | `boolean` | `false` | Initial open state of the landmark detail dock (`hidden` when `false`). |
| `zoomTier` / `deepZoom` | `'overview' \| 'detail'` / `boolean` | `'overview'` / `false` | Written to viewport `data-zoom-tier` and `data-deep-zoom` (reveals `MapPin` labels in `detail`). |
| `regionsLabel` / `layersLabel` | `string` | — | Optional uppercase micro-labels separating camera focus controls from layer toggles. |
| `svgHtml` / `pinsHtml` / `regionsHtml` / `layersHtml` / `legendHtml` / `detailHtml` | `string` | — | Pre-rendered HTML inputs mirroring native Astro/Vue/React slots 1:1. |
| `*Attributes` | `MapAttributes` | — | Targeted `data-*` / `aria-*` forwarding (`closeAttributes`, `viewportAttributes`, `stageAttributes`, `zoomInAttributes`, `zoomOutAttributes`, `zoomResetAttributes`, `scaleBarAttributes`, `scaleLabelAttributes`, `legendToggleAttributes`, `legendPanelAttributes`, `detailAttributes`). |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-map-explorer-bg` | Atlas frame and HUD surface fill (`surface-raised`) |
| `--eevenkoto-map-explorer-header-bg` | Cartouche header fill (`surface-subtle`) |
| `--eevenkoto-map-explorer-toolbar-bg` | Instrument ribbon fill (`surface-subtle`) |
| `--eevenkoto-map-explorer-canvas-bg` | Map viewport canvas fill (`--eevenkoto-map-canvas-bg` or `surface-sunken`) |
| `--eevenkoto-map-explorer-text` / `--eevenkoto-map-explorer-muted` | Primary (`content-primary`) and secondary (`content-secondary`) inks |
| `--eevenkoto-map-explorer-border-color` / `--eevenkoto-map-explorer-inner-border-color` | Outer trim (`boundary-strong`) and inner passe-partout / hairlines (`boundary-subtle`) |
| `--eevenkoto-map-explorer-accent-color` / `--eevenkoto-map-explorer-accent-strong` | Header rule & corner ticks (`content-accent`) and mobile sheet top bar (`content-accent-strong`) |
| `--eevenkoto-map-explorer-scrim` | Native `<dialog>::backdrop` scrim (`depth-scrim`) |
| `--eevenkoto-map-explorer-shadow` / `--eevenkoto-map-explorer-hud-shadow` | Outer atlas and floating HUD elevation shadows |
| `--eevenkoto-map-explorer-height` | Workbench block-size in `--inline` mode (`56rem`) |
| `--eevenkoto-map-explorer-highlight-stroke` / `--eevenkoto-map-explorer-highlight-fill` | Active SVG region highlight (`boundary-focus-outer`) |
| `--eevenkoto-map-stage-width` / `--eevenkoto-map-stage-height` / `--eevenkoto-map-stage-aspect` / `--eevenkoto-map-stage-x` / `--eevenkoto-map-stage-y` / `--eevenkoto-map-stage-scale` / `--eevenkoto-map-stage-inv-scale` | Live stage sizing, optional aspect lock (unitless `width / height` ratio for static/SSR pin alignment), transform, and pin counter-scale variables driven by `syncMapStage()` |
| `--eevenkoto-map-scale-bar-width` | Live lithograph scale bar length driven by `syncMapScaleBar()` (`8rem` default) |

---

## NpcCardGrid

**Layer:** Domain · Organism · **Exports:** `NpcCardGrid` · **CSS:** `@eevenkoto/css/npc-card-grid.css` · **Auto-imports CSS:** `@eevenkoto/css/npc-card.css`

**Vue slots:** `#default`

Responsive grid of NpcCards: two columns on wide containers, one on narrow.

### Why to use

NPC lists should scan as a grid without every adventure re-implementing the layout.

### When to use

- Use for 2+ NPC entries.
- Use `columns={1}` for long entries.

### Usage

`npc-card-grid.css` imports `npc-card.css` (and transitively `heading.css`, `property.css`, `prose.css`) automatically.

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/npc-card-grid.css';
import { NpcCardGrid } from '@eevenkoto/vue';

const cards = [{ name: 'Aino Karhu', role: 'Kauppias' }];
</script>

<template>
  <NpcCardGrid :cards="cards" />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `cards` | `NpcCardProps[]` | — | Card data (or pass `NpcCard` children / default slot). |
| `columns` | `1 \| 2` | `2` | Maximum columns on wide containers. |
| `id` | `string` | — | Host element `id`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-npc-card-grid-gap` | Grid gap (`space-4`) |
| `--eevenkoto-npc-card-grid-min` | Minimum card track width (`24rem`, `100%` when `columns={1}`) |

---

## Spellblock

**Layer:** Domain · Organism · **Exports:** `Spellblock` · **CSS:** `@eevenkoto/css/spellblock.css`

**Spellblock** is the spell **entry organism** for rules content, rendered as a **card**: a title plate, a boxed casting-stat band, effect prose, and scaling run-ins. It follows the 5.5e spell layout.

### Why to use

Spell pages need the same structure a printed spell has: find the school line, then Range and Duration, then read the effect. Spellblock gives you one organism that:

- Puts casting time / range / components / duration in a **banded stat block** instead of bold-label paragraphs with `<br>`
- Keeps a contiguous heading outline (**H1 → H2 run-in**) while the card chrome carries the visual weight
- Reuses Heading, Caption, Paragraph, PropertyList, and StatblockFeature
- Ships a **deck** variant for browsing many spells at once

### When to use

**Do:**
- Spell entries on rules pages, and spell catalogs via `deck`.
- Keep level, school, ritual tags, and component copy in the product — map them into props.
- Put the whole level/school string in `typeLine`, exactly as it is printed.

**Don't:**
- Don’t rebuild the legacy `<strong>Kantama:</strong>` + `<br>` paragraph block.
- Don’t add school / ritual / concentration enums to `@eevenkoto/core` — they are strings.
- Don’t use Spellblock for creatures — that is [Statblock](#statblock).
- Don’t nest a Spellblock inside a Core Card; the organism already owns its surface.

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/heading.css';
import '@eevenkoto/css/paragraph.css';
import '@eevenkoto/css/caption.css';
import '@eevenkoto/css/property.css';
import '@eevenkoto/css/statblock-feature.css';
import '@eevenkoto/css/spellblock.css';
import { Spellblock } from '@eevenkoto/vue';

const properties = [
  { label: 'Loitsimisviive', value: '1 toiminto' },
  { label: 'Kantama', value: '20 metriä' },
  { label: 'Komponentit', value: 'taikasana, ele' },
  { label: 'Kesto', value: 'välitön' },
];
const features = [
  {
    name: 'Taikakonstin voimistuminen',
    description: 'Aavevalo tekee 1n8 lisää kuolonvahinkoa kun saavutat hahmotason 5 (2n8)…',
  },
];
</script>

<template>
  <Spellblock
    name="Aavevalo"
    type-line="Taikakonsti, luominen"
    lang="fi"
    :properties="properties"
    :paragraphs="['Lähetät tuonpuoleisesta eetteripallon olentoon tai esineeseen kantamalla…']"
    :features="features"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Optional anchor `id` applied to the outer `<article>`. |
| `headingId` | `string` | — | Optional anchor `id` applied to the spell name heading. |
| `name` | `string` | — | Spell name. |
| `nameHtml` | `string` | — | Trusted inline HTML for the spell name heading (sanitized in HTML renderer). Takes precedence over `name`. |
| `nameLevel` | `1 \| 2 \| 3` | `1` | Heading level for the name (`2` or `3` in embeds; scaling features cascade to `nameLevel + 1`). |
| `typeLine` | `string` | — | Italic level / school line on the plate. |
| `typeLineHtml` | `string` | — | Trusted inline HTML for the type line (takes precedence over `typeLine`). |
| `classes` | `PropertyItem[]` | — | Optional catalog rail under the type line. |
| `properties` | `PropertyItem[]` | — | Casting time, range, components, duration. |
| `paragraphs` | `string[]` | — | Effect prose, one entry per paragraph. |
| `paragraphsHtml` | `string[]` | — | Trusted inline HTML entries for effect paragraphs (takes precedence over `paragraphs`). |
| `bodyHtml` | `string` | — | Trusted pre-rendered HTML for `__body` (e.g. Markdown output with embedded tables/lists; takes precedence over `paragraphsHtml`). |
| `features` | `StatblockFeatureProps[]` | — | Scaling run-ins. Default `level` cascades from `nameLevel` (`2`, `3`, or `4`). |
| `deck` | `boolean` | `false` | Compact card for grids. |
| `lang` | `string` | — | BCP 47 tag on the article; enables `hyphens: auto`. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-spellblock-bg` | Card fill |
| `--eevenkoto-spellblock-band-bg` | Plate / footer band fill |
| `--eevenkoto-spellblock-text` | Card ink |
| `--eevenkoto-spellblock-border-color` | Card border and band hairlines |
| `--eevenkoto-spellblock-border-width` | Card border and hairline width |
| `--eevenkoto-spellblock-accent-rule-color` | Rule under the title plate |
| `--eevenkoto-spellblock-accent-rule-width` | Rule thickness |
| `--eevenkoto-spellblock-radius` | Corner radius |
| `--eevenkoto-spellblock-shadow` | Card shadow |
| `--eevenkoto-spellblock-pad-block` | Band block padding |
| `--eevenkoto-spellblock-pad-inline` | Band inline padding |
| `--eevenkoto-spellblock-gap` | Gap between footer children |
| `--eevenkoto-spellblock-prose-gap` | Gap between effect paragraphs |
| `--eevenkoto-spellblock-deck-width` | Deck card width |

---

## Statblock

**Layer:** Domain · Organism · **Exports:** `Statblock` · **CSS:** `@eevenkoto/css/statblock.css`

**Statblock** is the creature / entity **entry organism** for rules content — name, flavor, type line, ability sandwich, and named sections (actions, reactions, …). It replaces the legacy Markdown table + sibling-paragraph CSS (`kykylistaus-*`) with composable DS pieces.

### Why to use

Rules pages need a stable, accessible structure for NPC and monster entries. Statblock gives you one organism that:

- Preserves a contiguous heading outline (**H1 → H2 → H3**)
- Frames vitals / abilities / details as an explicit sandwich (no `:has(+)` hacks)
- Reuses Heading, Paragraph, Caption, PropertyList, AbilityScoreGroup, StatblockSection, and StatblockFeature

### When to use

**Do:**
- Full NPC, monster, or archetype entries in rules docs.
- Keep ability names, vitals labels, and feature copy in the product — map them into props.
- Compose from smaller molecules when you only need a grid, a section, or a single feature.

**Don't:**
- Don’t revive the Markdown `<table class="kykylistaus-table">` + sibling-paragraph sandwich.
- Don’t put Finnish ability enums or CR math into `@eevenkoto/core`.
- Don’t skip heading levels for style (e.g. H1 → H6) — use H2 / H3 run-in; visuals remap on the molecules.
- Don’t use Statblock for generic page chrome — it is an entry organism, not a Card.

### Heading outline vs visual weight

Semantic levels stay honest. Visual remaps live on the **molecules**, not as product presets on Heading:

| Role | Element | Looks like |
| --- | --- | --- |
| Creature name | H1 | Macro H1 |
| Section (`Toiminnot`) | H2 | Meso H3 (no macro rule) |
| Feature (`Kalpa`) | H3 + `runIn` | Micro H6 (sans, italic, inline) |

See [Heading — runIn](#heading) for the shared run-in behavior (levels 2–6).

### Usage

```vue
<script setup>
import '@eevenkoto/css/styles.css';
import '@eevenkoto/css/heading.css';
import '@eevenkoto/css/paragraph.css';
import '@eevenkoto/css/caption.css';
import '@eevenkoto/css/property.css';
import '@eevenkoto/css/stat.css';
import '@eevenkoto/css/ability-score.css';
import '@eevenkoto/css/statblock-feature.css';
import '@eevenkoto/css/statblock-section.css';
import '@eevenkoto/css/statblock.css';
import { Statblock } from '@eevenkoto/vue';

const vitals = [{ label: 'Puolustus', value: '15' }];
const abilities = [
  {
    label: 'Karisma',
    score: '16',
    modifier: '+3',
    save: '+5',
    saveProficient: true,
    proficientLabel: 'pätevä',
    scoreLabel: 'Arvo',
    modifierLabel: 'Muuttuja',
    saveLabel: 'Pelastus',
  },
];
const details = [{ label: 'Taidot', value: 'huijaus +5' }];
const sections = [
  {
    title: 'Toiminnot',
    features: [{ name: 'Kalpa', description: 'Lähitaisteluhyökkäys: +3…' }],
  },
];
</script>

<template>
  <Statblock
    name="Aatelinen"
    type-line="Keskikokoinen humanoidi"
    :vitals="vitals"
    :abilities="abilities"
    :details="details"
    :sections="sections"
  />
</template>
```

### Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `id` | `string` | — | Optional anchor `id` applied to the outer `<article>`. |
| `headingId` | `string` | — | Optional anchor `id` applied to the creature name heading. |
| `name` | `string` | — | Creature / entity title. |
| `nameHtml` | `string` | — | Trusted inline HTML for the creature name heading (sanitized in HTML renderer). Takes precedence over `name`. |
| `nameLevel` | `1 \| 2 \| 3` | `1` | Heading level for the name (`2` or `3` in embedded outlines; cascades section `titleLevel` and feature `level`). |
| `flavor` | `string` | — | Optional flavor Paragraph. |
| `flavorHtml` | `string` | — | Trusted inline HTML for the flavor Paragraph (takes precedence over `flavor`). |
| `typeLine` | `string` | — | Optional italic type line. |
| `typeLineHtml` | `string` | — | Trusted inline HTML for the type line (takes precedence over `typeLine`). |
| `vitals` | `PropertyItem[]` | — | Combat vitals → AbilityScoreGroup header. |
| `abilities` | `AbilityScoreProps[]` | — | Ability columns. |
| `details` | `PropertyItem[]` | — | Skills / senses / languages / CR → footer. |
| `sections` | `StatblockSectionProps[]` | — | Actions, reactions, etc. |
| `bodyHtml` | `string` | — | Trusted pre-rendered HTML rendered after `AbilityScoreGroup` when `sections` are pre-rendered or supplemented by Markdown. |

### Public CSS override tokens

| Token | Purpose |
| --- | --- |
| `--eevenkoto-statblock-gap` | Vertical gap between organism children |

---
