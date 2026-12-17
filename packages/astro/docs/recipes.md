# @eevenkoto/astro — Composition Recipes, Scope & Vocabulary (v0.17.1)

> Offline patterns & decisions shipped inside `@eevenkoto/astro`. Start with [llms.txt](../llms.txt) for rules and the quick chooser.

## Composition recipes

Patterns the design system deliberately does **not** ship as components. Each is layout glue over parts that already exist; a dedicated component would add API surface without adding behavior. Copy the recipe, keep the classes, change the data.

All recipes use `@eevenkoto/html` for brevity. React, Vue and Astro take the same props and slots — see **Packages**.

### Account status banner

A signed-in greeting with a tier badge on the start side and one or two actions on the end side. Use `Card` with `layout="split"`: the main content stays on the inline-start side, `actions` on the inline-end side, and the card stacks on narrow containers.

```ts
import '@eevenkoto/css/card.css';
import '@eevenkoto/css/badge.css';
import '@eevenkoto/css/link-button.css';
import { renderCard, renderBadge, renderLinkButton } from '@eevenkoto/html';

renderCard({
  layout: 'split',
  elevated: true,
  titleHtml: 'Hei, <span class="user-name">Seikkailija</span>',
  titleLevel: 3,
  headerActions: renderBadge({ label: 'Kannattaja', intent: 'info' }),
  body: 'Tilauksesi on voimassa. Ennakkoversiot ovat avoinna.',
  actions: renderLinkButton({ href: '/tili', label: 'Hallitse tiliä', variant: 'secondary' }),
});
```

`titleHtml` accepts a hydration target (`<span class="user-name">`) for client-side personalisation.

### Readiness legend grid

An overview of readiness levels (what "ready", "preview" and "draft" mean). Use a sunken `Card` with a `StatusDot` + label per tile, laid out by your own CSS grid.

```ts
import '@eevenkoto/css/card.css';
import '@eevenkoto/css/status-dot.css';
import { renderCard, renderStatusDot } from '@eevenkoto/html';

const tile = (intent, label, text) =>
  renderCard({
    surface: 'sunken',
    title: label,
    titleLevel: 3,
    headerActions: renderStatusDot({ intent, label }),
    body: text,
  });

`<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(16rem,1fr));gap:var(--eevenkoto-space-3)">
  ${tile('success', 'Valmis', 'Lopullinen sisältö.')}
  ${tile('caution', 'Ennakko', 'Voi muuttua.')}
  ${tile('neutral', 'Luonnos', 'Keskeneräinen.')}
</div>`;
```

The grid wrapper is app layout. Keep gaps on `--eevenkoto-space-*` tokens.

### Adventure meta card

Key facts about an adventure (level range, length, players, system). Use `Card` with `featured: true` and a four-column `PropertyList`.

```ts
import '@eevenkoto/css/card.css';
import '@eevenkoto/css/property.css';
import { renderCard, renderPropertyList } from '@eevenkoto/html';

renderCard({
  featured: true,
  surface: 'subtle',
  title: 'Seikkailun tiedot',
  titleLevel: 2,
  bodyHtml: renderPropertyList({
    layout: 'grid',
    columns: 4,
    items: [
      { label: 'Taso', value: '3–5' },
      { label: 'Kesto', value: '4 h' },
      { label: 'Pelaajat', value: '3–5' },
      { label: 'Järjestelmä', value: 'Eevenkoto' },
    ],
  }),
});
```

Use `layout="cards"` with `PropertyItem.meta` and `PropertyItem.emphasized` for highlight tiles (symmetrical brass Stamp rules — no directional left bars), or a `featured` `Card` for a standalone attribute box.

### Highlight tile / attribute box

Emphasised facts inside a card or grid using `PropertyList` `layout="cards"` with `emphasized` and `span: 'full'` (no dedicated `HighlightTile` component).

```ts
import '@eevenkoto/css/card.css';
import '@eevenkoto/css/property.css';
import { renderCard, renderPropertyList } from '@eevenkoto/html';

renderCard({
  surface: 'subtle',
  bodyHtml: renderPropertyList({
    layout: 'cards',
    columns: 2,
    items: [
      { label: 'Kesto', value: '3 / 4', meta: ['Murskaus 4', 'Viilto 3'], emphasized: true, span: 'full' },
      { label: 'Paino', value: '2,5 kg' },
      { label: 'Hinta', value: '45 kr' },
    ],
  }),
});
```

### Version comparison preview

Side-by-side reading modes (proprietary text vs. open SRD text). Use a `SegmentedControl` (links or radios mode) to pick the mode and sunken `Card` panels for each version; the host app swaps visibility. Reflect the active mode with `[data-content-license="open"]` on an ancestor so `DocumentHeader` headings follow, and with [`LicenseBar`](./components.md#licensebar).

```ts
import '@eevenkoto/css/segmented-control.css';
import '@eevenkoto/css/card.css';
import { renderSegmentedControl, renderCard } from '@eevenkoto/html';

`<div data-content-license="open">
  ${renderSegmentedControl({
    label: 'Lukutila',
    mode: 'radios',
    name: 'mode',
    selectedId: 'open',
    options: [
      { id: 'proprietary', label: 'Teksti' },
      { id: 'open', label: 'SRD' },
    ],
  })}
  ${renderCard({ surface: 'sunken', title: 'SRD', body: 'Avoin teksti (CC-BY 4.0).' })}
</div>`;
```

### Categorised swatch picker tray

A colour picker grouped by category (skin, hair, cloth). Compose [SwatchButton](./components.md#swatchbutton) role triggers with an inline [Panel](./components.md#panel) (`surface="sunken"`), or use `Disclosure` (one per category) with a `ChipGroup` of `swatchColor` options. Selection state and persistence belong to the app; the DS provides the markup (`data-value`, `aria-pressed`) and `@eevenkoto/html/dom` sync helpers (`syncChipGroup`, `showToast`).

```ts
import '@eevenkoto/css/disclosure.css';
import '@eevenkoto/css/chip-group.css';
import { renderDisclosure, renderChipGroup } from '@eevenkoto/html';

renderDisclosure({
  label: 'Hiukset',
  variant: 'subtle',
  open: true,
  bodyHtml: renderChipGroup({
    label: 'Hiusten väri',
    hideLegend: true,
    mode: 'single',
    options: [
      { value: 'dark', label: 'Tumma', selected: true, swatchColor: '#2b1d14' },
      { value: 'fair', label: 'Vaalea', swatchColor: '#e6c88b' },
    ],
  }),
});
```

Use `Disclosure` `summaryLead` for a leading `Swatch` and `summaryMeta` for a count or current value.

### Inline generator (formerly "GeneratorCard")

Use `Workshop` with `layout="inline"` — no separate component. `icon`, `title`, `subtitle` build the header, `toolbar` sits above the preview, and `footer` holds quick picks. Toolbars are `Workshop`'s `toolbar` prop, not a separate molecule.

### Application shell

Not a recipe, by design: see [Decisions](#decisions). Place `ProgressBar` (fixed), `FloatingBanner`, `AccountMenu`, `TableOfContents` and `LicenseBar` inside your own shell; z-order comes from the `--eevenkoto-z-*` tokens and the drawer scrim from `--eevenkoto-color-depth-scrim`.

---

## Class entry recipe

How to compose a **player class page** (Hurjapää and siblings) from shipped pieces. There is **no Classblock organism**. If this recipe is too easy to get wrong in product markup, consider a Domain organism later — do not invent Domain Heading variants.

Also read: [PropertyList](./components.md#propertylist) · [TableShell](./components.md#tableshell) · [StatblockFeature](./components.md#statblockfeature) · [Prose](./components.md#prose) · [Spellblock](./components.md#spellblock)

### Why to use

Class pages mix definitional stats, a level chart, and named features. Products that paint those as unlabeled paragraphs plus one-off CSS fight the Statblock/Spellblock stack. This recipe is the documented composition so eevenko.to can delete page-local class chrome.

### When to use

Use this recipe for class, background, species, or culture **entries**. Use [Spellblock](./components.md#spellblock) for spells and [Statblock](./components.md#statblock) for creatures. Use Catalog for indexes of those entries.

### Outline

Keep heading levels honest (H1 name → H2 sections → H3 features). Remap look on [Heading](./components.md#heading) `runIn` for feature names, not by skipping tags.

1. **Name** — page H1 via [DocumentHeader](./components.md#documentheader) (or Prose / Heading + optional readiness [Badge](./components.md#badge) in the page header, never inside the H1).
2. **Core (ydin)** — [PropertyList](./components.md#propertylist) for hit dice, proficiencies, typical abilities. Do not dump unlabeled bold-lead paragraphs.
3. **Level chart** — [Table](./components.md#table) inside [TableShell](./components.md#tableshell). Feature names in cells are [EntityRef](./components.md#entity-ref) `classFeature`.
4. **Features** — one [StatblockFeature](./components.md#statblockfeature) per named feature (run-in name + description). Subclass / manifest groups are [StatblockSection](./components.md#statblocksection) titles (H2) wrapping features (H3).
5. Wrap the article in **Prose + Flow**.

### Do / Don’t

- Do keep locale strings as data (Finnish names in the app).
- Do use EntityRef `kind: 'class'` for the class name and `classFeature` for Hurma / Tyyli ja asenne.
- Don’t invent a Classblock until this recipe fails in real pages.
- Don’t restyle Heading in Domain CSS for “class chrome.”

### Migration (eevenko.to)

Hurjapää today: prose dumps for “Hurjapään ydin” + a table + h3 features. Replace the ydin block with PropertyList; keep TableShell; map each feature heading + following paragraphs to StatblockFeature.

---

## Print columns

**Related:** [Prose](./components.md#prose) · [Flow](./components.md#flow) · [Decisions](#decisions) · [Heading](./components.md#heading)

Long-form Eevenkoto pages stay **one column on screen**. Printing the **same document** (Ctrl+P / Save as PDF) restyles outermost Prose into two snaking columns. There is no print route, no `eevenkoto-print-*` class, and no extra markup.

The live pattern is eevenko.to class pages: `article.eevenkoto-prose.eevenkoto-flow` wrapping nested `section.eevenkoto-prose.eevenkoto-flow`, bare `h1`–`h4`, TableShell, Notice, and EntityRef.

Print **this canvas** in Chrome and Firefox (the story iframe, not the Storybook manager). On screen the article must stay a single column with the lab sidebar visible.

### Architecture

Print is a restyle of existing hosts:

| Host | Print default |
| --- | --- |
| Outermost `.eevenkoto-prose` | `columns: 2`, `column-gap: space-8`, `column-fill: auto` |
| Nested `.eevenkoto-prose` | No columns (would nest fragmentainers) |
| Direct child `h1` / `h2` of Prose | `column-span: all` (excludes nested `eevenkoto-*` blocks; already `break-after: avoid`) |
| Statblock, Spellblock, EquipmentBlock, Card, TierCard, CatalogTile, Notice, Disclosure, ReadAloudBox, NpcCard, MapFrame, Image | `break-inside: avoid` |
| Table | `thead` repeats (`table-header-group`); `tbody > tr` `break-inside: avoid` |
| TableShell, AbilityScoreGroup | `column-span: all` + `break-inside: avoid` (sticky index cells reset to `position: static`) |
| Scroll, MapFrame viewport | `overflow: visible` |
| Workshop | Sticky columns reset to `position: static`; inline / non-sticky preview avoids breaks |
| InlineRef / EntityRef | Chip fill/border/underline cleared to plain inline text; `.eevenkoto-inline-ref__lock` hidden |
| Swatch | `print-color-adjust: exact` |
| Menu, AccountMenu, TableOfContents, Popover, TooltipCard, ProgressBar, FloatingBanner, edge LicenseBar (`--inline` stays visible), DocumentHeader license toggle, ContentGate actions/footer | `display: none` |
| `@page` (in `styles.css`) | A4, 18mm margin; transparent `html, body` with `print-color-adjust: exact` |

Headings **inside** Statblock or Spellblock do not span: that would pull the title out of the card.

### Tall boxed organisms

One default, no author-facing print switch: **keep the box intact** (`break-inside: avoid`). If a Statblock is taller than the remaining column, the engine leaves a hole and moves the whole card. That is the handout-grade tradeoff. Do not add `--span` or `--allow-break` modifiers.

AbilityScoreGroup and class tables span both columns so a six-wide grid is not crushed to ~90mm.

### Nested Prose (required)

```css
@media print {
  .eevenkoto-prose:not(.eevenkoto-prose .eevenkoto-prose) {
    columns: 2;
  }
}
```

Applying `columns` to every Prose host would columnize each `section.doc-section` separately.

### App chrome vs DS chrome

`.layout-shell` / `.content-wrapper` belong to the site. Menu hiding stops a 139-item nav dump. Ambient glow, login, and side ribbons stay the host app’s print sheet.

### What browsers will not do

Handout-grade, not a typesetter. Fragile: last-page `column-fill: auto`, `orphans` / `widows`, `box-decoration-break: clone` on split cards. Missing: footnotes, running heads from the current heading, “see page N”. Those need a paged-media engine (Prince, WeasyPrint, Paged.js), which is out of scope.

CSS Grid cannot snake a single prose stream. Do not print the article as two independent tracks.

### Verify

1. Screen: single column; nested sections; sidebar Menu visible.
2. Chrome Print / Save as PDF: two columns, H1/H2 span, table unclipped and full width, Menu gone, EntityRefs in-flow (no tooltip cards), short Statblock unsplit.
3. Firefox Print: same checks; note last-page fill if columns look balanced instead of newspaper-filled.

**Observed (Chromium print media, A4-width canvas):** outermost Prose `column-count: 2` / `column-fill: auto`; nested section Prose stays `column-count: auto`; H1 `column-span: all`; TableShell and AbilityScoreGroup span; Scroll `overflow: visible`; Menu `display: none`; Statblock `break-inside: avoid`. Firefox Print was not run in this lab (agent browser is Chromium only).

---

## Decisions

Short ADRs for product scope. Component APIs live on each component’s docs page.

### Content DS, not a full app kit

Eevenkoto is a **TTRPG content design system** (statblocks, entity refs, ability scores) plus **portable core chrome** (Button, Field, Menu, table stack, typography). It is not a general application kit.

**Shipped:** Core atoms/molecules/organisms listed in package READMEs (including StatusDot, Swatch, SwatchButton, Divider, Chip, ChipGroup, Toast, ProgressBar, FloatingBanner, Disclosure, Panel, TableOfContents, SectionHeader, Catalog, Menu `embedded` / `status` / `locked` / `destructive`, Input, Select, Checkbox, Radio, CheckboxGroup, RadioGroup, Stepper, SegmentedControl, TableShell, TierCard, AccountMenu, Workshop); Domain AbilityName + EntityRef (12 kinds) + MapPin → AbilityScore / AbilityScoreGroup → Statblock / Spellblock / EquipmentBlock / EquipmentWorkshop + LicenseBar, DocumentHeader, ContentTable, EntityPreview, ReadAloudBox, NpcCard, NpcCardGrid, MapFrame, MapRail, MapExplorer, ContentGate.

**Theming:** Light is the default. `[data-theme="dark"]` and `[data-surface-mode="dark"]` share the same Tier 2 remaps (Storybook toolbar). Contrast theme is not implemented (`@media (forced-colors: active)` is supported across interactive and framed surfaces).

**Token-only (no component yet):** modal surface roles, destructive Button variant (`control-destructive-*` tokens exist; Menu items support `tone="destructive"`), breadcrumb-as-link tokens. Do not assume a component exists because a Tier 2 token is named.

**0.12.0 additions:** portable page chrome that is _not_ an app shell — Swatch, Divider, ProgressBar, FloatingBanner, AccountMenu, TableOfContents, SectionHeader, Disclosure, ChipGroup, TierCard; Domain LicenseBar, DocumentHeader, ContentGate, ContentTable, EntityPreview, ReadAloudBox, NpcCard, NpcCardGrid, MapFrame. Existing components gained props (see CHANGELOG). Patterns that are only layout glue over these parts (status banner, readiness legend grid, adventure meta card, version-comparison preview) stay [composition recipes](#composition-recipes), not components.

**Not in scope:** Generic Core Dialog, Pager, Tabs, date pickers, **AppShell / Sidebar** (collapsible rail, drawer, scroll lock, history handling — host-app behavior; compose the shipped parts inside your own shell). Popover is CSS chrome; the host app owns focus trapping and dialog behavior. **Domain `MapExplorer`** (`0.16.0`) uses a native `<dialog>` top-layer lightbox (`mode="dialog"`) alongside an embedded `mode="inline"` workbench for TTRPG cartography, while keeping `showModal()` / `close()` and gesture math in the host app — generic application modal dialogs remain out of scope. Toast is a pure presentation atom (`.eevenkoto-toast`, accessible `status`/`alert` role, placement, and transitions); full runtime queueing and portal management remain the host app's domain. Compose class pages with the [Class entry recipe](#class-entry-recipe) — no Classblock organism yet.

### Vertical rhythm & leaf-only `text-box-trim`

Global `text-box: trim-both` on `*` was removed and banned by Stylelint (`eevenkoto/no-global-text-box-trim`): trimming block-edge half-leading while wrapped lines keep full leading inverts proximity and clips Finnish uppercase diacritics (`Ä`/`Ö`) at scrollport edges. `text-box-trim` is restricted to single-line leaf controls (`Button`, `LinkButton`). Multi-line headings (`H1`–`H3`), `Notice` titles, and `TableOfContents` links pair `--eevenkoto-line-height-snug` (`1.25`) with outer `margin-block-start` / `gap` rhythm (`Flow`, `Field`), and `.eevenkoto-prose` bare-tag selectors exclude `[class^="eevenkoto-"], [class*=" eevenkoto-"]` so nested DS components never inherit editorial tag overrides.

### Optional CSS peer

`@eevenkoto/html`, `@eevenkoto/react`, `@eevenkoto/vue`, and `@eevenkoto/astro` list `@eevenkoto/css` as an **optional** peer so markup can be assembled without styles. Appearance requires explicit CSS imports (`styles.css` + each component sheet).

### Google Fonts

Base `styles.css` imports Inter and Outfit from Google Fonts. Consumers who cannot use that CDN should override `font-family` on `:root` / `body` or self-host.

### Print is a media restyle, not a second view

Content pages keep their screen markup. `@media print` on existing hosts (outermost [Prose](./components.md#prose), Heading, Table, TableShell, Statblock, Spellblock, EquipmentBlock, AbilityScoreGroup, Card, TierCard, CatalogTile, Notice, Disclosure, ReadAloudBox, NpcCard, MapFrame, inline MapExplorer, Image, InlineRef, Scroll, Workshop, plus `display: none` on Menu, AccountMenu, TableOfContents, MapRail, dialog MapExplorer, Popover, TooltipCard, ProgressBar, FloatingBanner, edge LicenseBar) turns a long article into two snaking columns. No print-specific BEM, no `/print` route. Nested Prose sections must not open a second column context. Details: [Print columns](#print-columns).

---

## Glossary

Canonical vocabulary for Eevenkoto APIs, source layout, and docs. Prefer these names in props, types, file paths, and prose.

Also read: **Component taxonomy** · **Authoring composed components** · **Minimum-class defaults** (`@eevenkoto/css/docs/tokens.md`) · **Packages** (Button vs LinkButton chooser for agents)

### Locale policy

- **Public APIs are English** (prop names, type names, BEM blocks, defaults).
- **Product-language strings are data** — Finnish (or any locale) belongs in story / app props, not in `@eevenkoto/core`.
- English defaults (`Score`, `Modifier`, `Save`, `proficient`) may ship for AT labels; override them when the surrounding UI is localized (`scoreLabel`, `modifierLabel`, `saveLabel`, `proficientLabel`).

### Architecture terms

| Term | Meaning |
| --- | --- |
| **Core** | Product-agnostic chrome; no RPG vocabulary required |
| **Domain** | Eevenkoto content patterns (creatures, abilities, statblocks); may compose Core |
| **Atom** | One semantic unit + BEM classes |
| **Molecule** | Layout of atoms + local ARIA |
| **Organism** | Page-shaped composition, slots, outline |
| **Tier 1 / 2 / 3** | Token layers: primitives → semantics → component bridges |
| **Host default** | `.eevenkoto-<block>` alone = documented default look; see **Minimum-class defaults** (`@eevenkoto/css/docs/tokens.md`) |
| **Prose** | Scope for bare `h1`–`h6` / `p` / `ul` / `ol` / `li` / `hr` / `blockquote` / `dl` / `a` type styles (excludes `eevenkoto-*` classes; compose with Flow for rhythm) |
| **Flow** | Vertical rhythm (`margin-block-start`) for stacked primitives, boxed blocks, and Prose+Flow bare tags |

### Domain entry stack

| Term | Meaning | Prop / type |
| --- | --- | --- |
| **Statblock** | Creature / entity **entry** organism | `StatblockProps` |
| **name** | Creature title | `name`, `nameLevel` |
| **flavor** | Optional lead paragraph | `flavor` |
| **typeLine** | Size / type caption | `typeLine` |
| **vitals** | Combat vitals PropertyList (AbilityScoreGroup **header**) | `vitals: PropertyItem[]` |
| **abilities** | Ability columns | `abilities: AbilityScoreProps[]` |
| **details** | Skills, gear, senses, languages, CR (AbilityScoreGroup **footer**) | `details: PropertyItem[]` |
| **section** | Named block (Actions, Reactions, …) | `StatblockSectionProps.title` |
| **feature** | Named action / trait / reaction line | `StatblockFeatureProps` (`name`, `description`) |
| **AbilityScore** | One ability column (label + score + modifier + save) | `AbilityScoreProps` |
| **AbilityScoreGroup** | Sandwich organism (header + grid + footer) | `AbilityScoreGroupProps` |

Do **not** use **traits** for the footer PropertyList — that word collides with feature-style “traits” in rules prose. The footer rail is **`details`**.

### Domain spell entry

| Term | Meaning | Prop / type |
| --- | --- | --- |
| **Spellblock** | Spell **entry** organism (banded card) | `SpellblockProps` |
| **typeLine** | Level + school line, italic on the title plate | `typeLine` |
| **classes** | Optional catalog rail (classes that grant the spell) | `classes: PropertyItem[]` |
| **properties** | Casting time, range, components, duration — the boxed stat band | `properties: PropertyItem[]` |
| **paragraphs** | Effect prose, one entry per paragraph | `paragraphs` |
| **features** | Scaling entries (higher-level slot, cantrip upgrade) | `StatblockFeatureProps[]` |
| **deck** | Compact card variant for spell grids | `deck` |

Spellblock reuses **StatblockFeature** for scaling run-ins; there is no separate spell-feature molecule. Spell entries have no named **sections** — 5.5e prints no section title inside a spell, so the bands are visual only and the scaling run-in itself takes `nameLevel + 1` (H2 by default; H3 or H4 when embedded).

### Core display terms

| Term | Meaning |
| --- | --- |
| **Property** | One label → value pair (`dt` / `dd`, optional `meta`) |
| **PropertyList** | Stacked or gridded properties (`dl`: `inline` / `divided` / `grid` / `cards`) — Core **molecule** |
| **ListItem** | One content-list row (`li`, optional checklist `status`) |
| **List** | Stacked content items (`ul` / `ol`, `unordered` / `ordered` / `checklist`) — Core **molecule** (not PropertyList) |
| **Stat** | Numeric display chip (`disk` / `arch` / `shield`) |
| **StatusDot** | Unlabeled readiness pip (same intents as Badge) |
| **Swatch** | Arbitrary data pigment sample (`--eevenkoto-swatch-color`, hairline border) |
| **Chip** | Interactive control chip (`selected`, optional `icon` / `swatchColor`) |
| **ChipGroup** | Accessible `<fieldset>` of toggleable Chips (`single` / `multiple` mode) |
| **Catalog** | Dense index grid of CatalogTiles |
| **Popover** | Raised floating panel chrome (CSS only; app owns open/position) |
| **TooltipCard** | Header / body / footer chrome nested in Popover (or standalone) — native `header` / `footer`, self-capping scroll body that is also Prose; not an in-page Card |
| **Card** | In-page sectioned surface (`article` + native `header` / flow / `footer`, `surface`, `accent`, `split`) |
| **Disclosure** | Native `<details>` / `<summary>` expander (`card` / `subtle` / `flush`) |
| **TableOfContents** | In-page jump-link `<nav>` (`rail` / `collapsible` / `auto`) |
| **SectionHeader** | Editorial header lockup (eyebrow, logo, heading, lead, actions, note) |
| **Workshop** | Core 2-column `split` workbench or `inline` generator chassis |
| **TierCard** | Membership / pricing tier comparison card |
| **AccountMenu** | Signed-out CTA or signed-in trigger + Popover account menu |
| **ProgressBar** | Indeterminate or determinate progress indicator (`inline` or `fixed`) |
| **FloatingBanner** | Fixed viewport-bottom consent / announcement bar |
| **Toast** | Transient feedback notification atom (`subtle` / `solid`, `inline` / `fixed-*`) |
| **Divider** | Horizontal rule atom (and bare `<hr>` inside Prose) |
| **InlineRef** | Core inline reference chrome (`name`, optional `href`); Popover trigger in Core demos |
| **Input** | Single-line **control chrome** only (fill / border / focus). Nest inside Field for forms. Uses `ariaLabel`, not `label`. |
| **Field** | Form **row**: visible `label` + control slot + hint/error. Default choice for data entry. |
| **emphasis** | Generic Stat / EquipmentBlock stat highlight (thicker stroke, etc.) |
| **saveProficient** | Domain flag on AbilityScore; maps to Stat `emphasis` + AT suffix |

### Domain inline terms

| Term | Meaning | Prop / type |
| --- | --- | --- |
| **AbilityName** | Responsive TTRPG ability name atom (collapses full name to 3-letter uppercase in narrow containers while keeping full AT text) | `AbilityNameProps` (`name`, `short?`, `variant?`) |
| **EntityRef** | Domain specialization of InlineRef with closed kinds | `EntityRefProps` (`name`, `kind`, `href?`, `unlinked?`, `locked?`) |
| **kind** | Closed EntityRef taxonomy (`condition`, `mechanic`, `ability`, `classFeature`, `feat`, `class`, `species`, `culture`, `background`, `spell`, `item`, `creature`) | `EntityRefKind` |
| **unlinked** | Known term with no page (InlineRef / EntityRef) | `unlinked` |
| **locked** | Gated destination; trailing lock Icon | `locked`, `lockedLabel` |

**Stat** (chip) and **Statblock** (entry) are different concepts that share a root word on purpose.

### Visible-string props

Use the prop that matches the role — do not force one name everywhere.

| Prop | Use for |
| --- | --- |
| `label` | Visible control/chrome copy and definition terms (Button, LinkButton, Badge, Property, AbilityScore header, **Field** visible label). **Not** used on Input. |
| `ariaLabel` | Input / Select / FloatingBanner: `aria-label` when there is no Field / visible label. |
| `text` | Typography primitives (Heading, Paragraph, Caption, ListItem, TableCell body, Toast) |
| `name` | Named entity or inline reference (Statblock creature, Spellblock spell, EquipmentBlock item, NpcCard, TierCard, StatblockFeature, InlineRef, EntityRef, AbilityName) |
| `title` | Section or surface heading (StatblockSection, Card, TooltipCard, SectionHeader, Workshop, ContentGate, MapFrame) |
| `value` | Numeric or definitional payload (Stat, Property, ProgressBar, Stepper) |
| `description` | Feature or option body after the primary label |
| `content` | HTML-only string body for composed hosts (Flow, Prose, Frame, Scroll, Popover); React/Vue/Astro use `children` / slots |

In markup, a Property `label` is the definition **term** (`dt`). The prop name stays **`label`**.

### Variant vocabulary

| Surface | Prop | Values mean |
| --- | --- | --- |
| Button | `variant` | Action hierarchy: `primary` / `secondary` / `ghost` |
| LinkButton | `variant` | CTA / standalone link hierarchy: `primary` / `secondary` / `ghost` (in-prose links stay InlineRef or bare `<a>`) |
| Badge / Notice | `variant` | Surface recipe: `subtle` / `solid` / `outline` |
| Toast | `variant` | Surface recipe: `subtle` / `solid` |
| Badge / Notice / Toast / StatusDot | `intent` | Feedback severity: `neutral` / `info` / `success` / `caution` / `critical` / `admin` |
| Chip | `selected` | Control selected / unselected |
| Heading / Paragraph / List | `tone` | Content weight: `primary` / `secondary` |
| Caption | `tone` | Content weight: `secondary` (default → `content-tertiary`) / `primary` / `accent` |
| List | `variant` | List kind: `unordered` / `ordered` / `checklist` |

`primary` is overloaded by design (control hierarchy vs content weight vs token slots). Prefer the table above over inventing parallel words.

Feedback uses **`caution`** / **`critical`** (not `warning` / `error`). Destructive actions use control **`destructive`** tokens / Menu `tone="destructive"` — that is separate from Badge intent.

### Button vs LinkButton vs InlineRef

Never put `href` on Button or wrap a Button in an `<a>`. Pick by **what happens**, not by how prominent it looks.

| Situation | Use |
| --- | --- |
| Hero / campaign “Start playing”, “Get the book”, “Read the rules” | **LinkButton** (`<a>`, required `href`) |
| Same-site page that is still a real URL | **LinkButton** |
| Form submit, dialog confirm, add/remove, open a modal or drawer | **Button** (`<button>`) |
| “Read more” or a term inside a paragraph | **InlineRef** / **EntityRef** (or a prose link) — not LinkButton |
| One main destination + quieter standalone destinations | LinkButton **primary** + **secondary** / **ghost** |
| Destination is not ready | Omit the CTA; do not ship a disabled LinkButton as the only signal |

LinkButton looks related to Button on purpose (marketing CTAs) but stays a link: end-scoop shape, hover translate, no visited purple. Button is for **doing**; LinkButton is for **going**.

### Form controls chooser

Pick the control based on **selection cardinality** (how many items can be chosen), **option count**, and **canvas space / scanning demand**.

| User Task / Scenario | Recommended | Why | When NOT to use |
| --- | --- | --- | --- |
| **Independent on/off toggle** (e.g. "I accept rules", "Equipped") | **Checkbox** | Standard binary switch. | Do not use Radio for standalone toggles. |
| **Multi-select from a list (0 to N)** (e.g. weapon traits, skills) | **CheckboxGroup** | Fieldset grouping checkboxes; supports budget `badge`. | If only ONE choice is allowed, use RadioGroup or Select. |
| **Compact filter chips / color swatches** (e.g. spell level filter, dye tray) | **ChipGroup** | Wrapping `<fieldset>` of `aria-pressed` Chips with `icon` / `swatchColor`. | For form submissions with native inputs/descriptions, use CheckboxGroup or RadioGroup. |
| **Single choice from 2–5 visible options** (e.g. Melee vs Ranged) | **RadioGroup** | All options visible for rapid comparison and arrow navigation. | If there are 6+ options or space is tight, use Select. |
| **Single choice from 6+ options** (e.g. 15 weapon classes, categories) | **Select** | Compact single-row height; mobile OS pickers; `<optgroup>`. | If options need instant visual comparison, use RadioGroup. |
| **In-page view switcher or mode toggle** (2–4 items) | **SegmentedControl** | Horizontal connected pill toolbar for view modes. | Not for form surveys or options with mechanics copy. |
| **Bounded small integer quantity or rank** (e.g. ranks 0–5, quantities 1–10) | **Stepper** | One-tap `+` / `−` adjustments with min/max bounds. | For large open-ended numbers (e.g. 500 gold), use Input. |
| **Free-form text, search, or large numbers** | **Field + Input** | Standard text-box surface with label and error copy. | Do not use for choosing from a closed predefined list. |

#### Variant selection for Checkbox & Radio

- **`default` (inline)**: Compact, standard checkbox / radio circle with adjacent label. Best for simple one-line items in forms and settings.
- **`card`**: Rich card with title, optional description (mechanics copy), and optional badge (budget/tier). Best for item builders, spell selection, equipment loadouts.
- **`tile` (Radio only)**: Compact symmetric card with centered label and optional icon. Best in a 2–3 column grid (`layout="grid"`) for mutually exclusive modes, dice selection, or armor categories.

### Type layers

| Package | Canonical type name |
| --- | --- |
| `@eevenkoto/core` | `*Props` + `*ClassNames()` |
| `@eevenkoto/html` | `*Props` (HTML-only extensions stay as local `*Props` that extend core) |
| `@eevenkoto/react` | `*ComponentProps` (DOM attrs + core props) |
| `@eevenkoto/vue` | `*Props` on the component |
| `@eevenkoto/astro` | `*Props` in `.astro` frontmatter (`index.d.ts` re-exports) |

Do not introduce `*Args` aliases.

### File-name conventions

| Surface | Convention | Example |
| --- | --- | --- |
| Core TS sources | camelCase | `abilityScore.ts` |
| CSS / HTML folders & files | kebab-case | `ability-score/`, `primitive-tokens.css` |
| React / Vue / Astro / Storybook components | PascalCase | `AbilityScore.tsx`, `AbilityScore.astro` |
| BEM blocks | `eevenkoto-<block>` | `eevenkoto-ability-score` |
| camelCase props → BEM modifiers | kebab-case | `saveProficient` → `--save-proficient`, `runIn` → `--run-in` |

Public CSS import paths stay flat (`@eevenkoto/css/ability-score.css`) even when source lives under `core/` or `domain/`.

### Migration (0.1.x)

| Was | Use instead |
| --- | --- |
| `StatblockProps.traits` | `details` |
| HTML `*Args` (e.g. `ButtonArgs`) | `*Props` |
| Bare `StatblockFeature` / `StatblockSection` type aliases | `StatblockFeatureProps` / `StatblockSectionProps` |
| `primitivetokens.css` (legacy filename) | `primitive-tokens.css` |
| PropertyList under `core/atoms/` | `core/molecules/` |
| AbilityScoreGroup under `domain/molecules/` | `domain/organisms/` |

### Content license, readiness and gating (0.12)

| Term | Meaning | Prop / type |
| --- | --- | --- |
| **ContentLicense** | Which legal mode a text is read under | `'proprietary' \| 'open'` (never product names such as `teksti` / `srd`) |
| **LicenseBar** | Strip that shows the active license and legal links | `LicenseBarProps` (`activeLicense`, `placement`, `entries`) |
| **readiness** | Maturity of content (ready / preview / draft) | `readinessLabel` + `readinessIntent: BadgeIntent` |
| **ContentGate** | Page that explains why a document is locked | `ContentGateProps` (`currentTierLabel`, `requiredTierLabel`, `statusMessage`) |
| **tier** | A membership level | `*TierLabel`; `TierCard` for comparison |
| **checklist** | List variant with included / accent / excluded items | `List variant="checklist"`, `ListItemProps.status` |
| **details** | NPC / statblock footer PropertyList (never `traits`) | `NpcCardProps.details` |
| **svgHtml** | Trusted inline SVG for a map | `MapFrameProps.svgHtml`, `MapRailProps.svgHtml`, `MapExplorerProps.svgHtml` |
| **MapPin** | Art Deco scooped enamel cartographic landmark marker | `MapPinProps` (`label`, `x`, `y`, `icon` / `symbol` / `iconHtml`, `tone`, `active`, `showLabel`) |
| **MapRail** | Reading-companion map locator (`rail`, `floating` ticket plaque, or `auto`) | `MapRailProps` (`variant`, `activeLabel`, `activeName`, `visible`, `svgHtml`) |
| **MapExplorer** | Interactive pan/zoom atlas lightbox (`dialog`) or embedded workbench (`inline`) | `MapExplorerProps` (`mode`, `regionsHtml`, `layersHtml`, `pinsHtml`, `legendHtml`, `detailHtml`, `scaleLabel`) |

`*Html` props (`bodyHtml`, `descriptionHtml`, `captionHtml`, `nameHtml`, `valueHtml`) always accept pre-rendered inline/block HTML alongside plain strings and framework slots.

---
