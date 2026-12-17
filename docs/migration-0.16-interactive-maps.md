# Migrating from 0.15.0 to 0.16.0 — Interactive Cartography Suite

Upgrade guide for consuming sites bumping `@eevenkoto/*` from **`^0.15.0`** to **`^0.16.0`** (lockstep across all installed `@eevenkoto/*` packages). Explains how to adopt `MapFrame`, `MapPin`, `MapRail`, and `MapExplorer`, retire local bridge stylesheets, and connect a headless map gesture engine (`src/lib/maps/`) cleanly using canonical `--eevenkoto-map-*` tokens and `@eevenkoto/html/dom`.

## 1. Design Decisions vs. Raw Consumer Briefing

| Need | DS resolution in `0.16.0` | Why this is cleaner |
| --- | --- | --- |
| **Overview chapter map** | Upgraded `MapFrame` (`@eevenkoto/css/map-frame.css`) with `actions` / `actionsHtml`, `inset` / `insetHtml`, `footer` / `footerHtml`, and `interactive` | Upgrades `MapFrame` to the 1920s Baedeker neatline silhouette (`0` trim, scooped inner passe-partout, parchment cartouche header, corner ticks) while preserving 100% backwards compatibility with static dungeon maps. |
| **Right-rail tracker + narrow-viewport floating button** | New `MapRail` (`@eevenkoto/css/map-rail.css`) with `variant="rail" \| "floating" \| "auto"` | Replaces generic `9999px` floating pills with a 1920s scooped two-compartment Art Deco ticket plaque. Mount `variant="rail"` inside desktop sidebars and `variant="floating"` inside the main chapter column (or `variant="auto"` when a single container stays visible across breakpoints). |
| **Landmark markers** | New `MapPin` (`@eevenkoto/css/map-pin.css`) | 1920s Art Deco / Baedeker cartographic markers with **14 distinct vector silhouettes** (`MAP_PIN_SHAPES`), solid & light enamel variants, dashed subterranean border (`dashed`), 4 collision-free Playbill Stamp label directions (`data-label-dir="top\|right\|bottom\|left"`), semantic zoom tiering (`data-priority="primary\|secondary"`), horizontal enamel transit route plates (`shape="route"`, `interactive={false}`), double-ring adventure pins (`shape="double-circle"`), ≥40×40px touch target, and **0px coordinate anchor drift** on selection. |
| **Full-screen atlas dialog** | New `MapExplorer` (`@eevenkoto/css/map-explorer.css`) with `mode="dialog" \| "inline"` | Keeps generic Core `Dialog` out of scope while providing a native `<dialog>` top-layer atlas folio (plus `inline` mode for dedicated pages/print) with surveyor zoom bar, 4-segment alternating lithograph scale bar, collapsible `Panel` legend, and Calling Card detail dock (`EntityPreview` / `Card`). |
| **Layer & region toggles** | `Chip` (`@eevenkoto/css/chip.css`) now reacts directly to `[aria-pressed='true']` | Headless engines toggling `aria-pressed="true\|false"` get automatic selected styling without manual class syncing. |
| **App-specific `data-map-*` hooks** | Targeted `*Attributes` props + `...rest` forwarding | Keeps the DS product-agnostic (works for city districts, dungeons, overland maps, and manors) while letting your app attach any `data-map-*` selectors cleanly. |

## 2. CSS Imports & Theme Variables

Import the new flat stylesheets alongside your existing DS imports:

```css
@import '@eevenkoto/css/map-frame.css';
@import '@eevenkoto/css/map-pin.css';
@import '@eevenkoto/css/map-rail.css';
@import '@eevenkoto/css/map-explorer.css';
/* Companion sheets for slotted controls & detail cards inside MapExplorer: */
@import '@eevenkoto/css/chip.css';
@import '@eevenkoto/css/badge.css';
@import '@eevenkoto/css/link-button.css';
@import '@eevenkoto/css/entity-preview.css';
```

### Coastal sea canvas & custom highlight override (replacing local bridge CSS)

All three map surfaces (`MapFrame`, `MapRail`, `MapExplorer`) default to Tier 2 tokens (`surface-sunken` and `boundary-focus-outer`) so light and dark themes work out of the box. For a coastal city map whose SVG uses a specific sea tone or highlight stroke, set the shared map tokens once on your map wrapper element:

```css
.district-map-root {
  --eevenkoto-map-canvas-bg: var(--district-sea-color);
  --eevenkoto-map-highlight-stroke: var(--district-highlight-stroke);
}
```

## 3. Headless Engine Hookup (`@eevenkoto/html/dom`)

Replace app-private `--ek-map-*` variable writes in your headless pan/zoom engine with the tree-shakeable `@eevenkoto/html/dom` sync helpers (or write the canonical `--eevenkoto-map-*` custom properties directly):

```ts
import {
  syncMapFloatingTrigger,
  syncMapPin,
  syncMapScaleBar,
  syncMapStage,
} from '@eevenkoto/html/dom';

syncMapStage(stageEl, { width, height, x: tx, y: ty, scale });
syncMapScaleBar(scaleContainerEl, { widthPx, label: formattedDistance });
syncMapPin(pinEl, { active: isSelected });
syncMapFloatingTrigger(floatingRootEl, {
  visible: isOverviewOutOfView,
  activeLabel: currentSubdistrict.shortName,
  activeName: currentSubdistrict.name,
});
```

### Astro wiring example (`DistrictMap.astro` & `DistrictMapRail.astro`)

```astro
---
import { Button, Chip, EntityPreview, MapExplorer, MapFrame, MapPin, MapRail } from '@eevenkoto/astro';
---

<div data-map-root={docId}>
  <MapFrame
    title={district.title}
    scale={district.scale}
    interactive
    svgHtml={overviewSvgHtml}
    data-map-overview
  >
    <Button slot="actions" label="Avaa kartta" variant="secondary" size="sm" icon="search" data-map-open="all" />
  </MapFrame>

  <MapRail
    variant="floating"
    openLabel="Avaa kartta"
    activeLabel={initialSub.shortName}
    activeName={initialSub.name}
    triggerAttributes={{ 'data-map-floating-trigger': true, 'data-map-open': 'all' }}
    activeLabelAttributes={{ 'data-map-active-label': true }}
    activeNameAttributes={{ 'data-map-active-name': true }}
  />

  <MapExplorer
    title={district.title}
    mode="dialog"
    regionsLabel="Alueet"
    layersLabel="Kerrokset"
    scaleLabel="250 m"
    svgHtml={fullMapSvgHtml}
    data-map-dialog
    closeAttributes={{ 'data-map-close': true }}
    viewportAttributes={{ 'data-map-viewport': true }}
    stageAttributes={{ 'data-map-stage': true }}
    zoomInAttributes={{ 'data-map-zoom': 'in' }}
    zoomOutAttributes={{ 'data-map-zoom': 'out' }}
    zoomResetAttributes={{ 'data-map-zoom': 'reset' }}
    scaleBarAttributes={{ 'data-map-scale-bar': true }}
    scaleLabelAttributes={{ 'data-map-scale-label': true }}
    legendToggleAttributes={{ 'data-map-legend-toggle': true }}
    legendPanelAttributes={{ 'data-map-legend-panel': true }}
    detailAttributes={{ 'data-map-detail-card': true }}
  >
    <Fragment slot="regions">
      {subdistricts.map((s) => (
        <Chip label={s.name} size="sm" data-map-focus-subdistrict={s.id} aria-pressed="false" />
      ))}
    </Fragment>
    <Fragment slot="layers">
      <Chip label="Raitiolinjat" size="sm" selected data-map-layer-toggle="transit" aria-pressed="true" />
    </Fragment>
    <Fragment slot="pins">
      {landmarks.map((lm) => (
        <MapPin label={lm.name} x={lm.x} y={lm.y} icon={lm.icon} data-map-pin={lm.id} />
      ))}
    </Fragment>
    <EntityPreview slot="detail" title="" />
  </MapExplorer>
</div>
```

After switching `DistrictMap.astro` and `DistrictMapRail.astro` to `@eevenkoto/astro`, delete your local `district-map-ds-bridge.css`.

## 4. Category Silhouette Catalog (`MapPin` `shape`)

Use `shape` alongside `tone`, `variant`, and `dashed` so every landmark category stays recognizable over saturated district fills and without relying on color alone:

| Category | `shape` | Recommended props | Notes |
| --- | --- | --- | --- |
| Hallinto ja portit (`admin`) | `chamfer` | `icon="bank"` | Wide-walled 45° beveled brass plaque (distinct from `octagon` & `scoop`) |
| Turva ja kaarti (`guard`) | `shield` | `icon="shield"` | Heraldic pointed escutcheon shield |
| Liikenne ja nousu (`transit`) | `octagon` | `icon="train"` / `"cable-car"` | Regular 8-sided surveyor plate |
| Raskas teollisuus (`industry`) | `hexagon` | `icon="industry"` | Pointy-top vertical industrial hexagon |
| Tekninen huolto (`utility`) | `double-circle` | `icon="water-pump"` | Concentric double-ring brass token |
| Kulttuuri ja historia (`culture`) | `circle` | `icon="mask"` / `"saxophone"` | Classic circular Art Deco medallion |
| Tiede ja opisto (`science`) | `scoop` | `icon="drafting-compass"` | Signature 1920s concave-scooped Art Deco plaque (distinct from convex polygons) |
| Terveys ja ensiapu (`health`) | `square` | `variant="light" tone="critical" icon="heartbeat"` | Bright raised enamel tablet with high-contrast crimson border & glyph |
| Maanalainen ja rauniot (`underground`) | `arch` | `icon="gate"` | Romanesque portal arch (solid) |
| Tunnelin suuaukko (`underground`) | `arch` | `dashed icon="door"` | Dashed outer silhouette & dashed Playbill Stamp border (= subterranean) |
| Konflikti ja vaarat (`conflict`) | `triangle` | `icon="exclamation"` | Upward warning delta with optical barycenter alignment |
| Kauppa ja palvelut (`commerce`) | `diamond` | `icon="teacup"` | 45° rotated lozenge / salmiakki with upright glyph |
| Heittopalloareenat (`arena`) | `oval` | `icon="volleyball"` | Horizontal stadium oval with concentric track ring |
| Viiva- ja siltapisteet (`waypoint`) | `dot` | — | Compact concentric bullseye point (zero default icon clutter) |
| Linjatunnukset (`L1–L8`, `M1–M2`, `V1–V2`) | `route` | `symbol="L4" accentColor="#235b96" interactive={false}` | Horizontal 1920s Art Deco enamel route plate (no `9999px` pill, no stem, static `<span>`) |
| Seikkailunastat (`1`, `II`) | `double-circle` | `symbol="1"` (`tone="critical"`) / `symbol="II"` (`tone="admin"`) | Numbered concentric double-ring adventure medallion |

### Label directions, semantic zoom tiering & immovable anchor

- Pass `labelDirection="top" | "right" | "bottom" | "left"` (or update `data-label-dir` dynamically from your collision solver / `syncMapPin(el, { active, labelDirection })`).
- Pass `priority="primary"` on key landmarks (labeled in both `overview` and `detail`) and `priority="secondary"` on secondary pins (symbol-only in `[data-zoom-tier="overview"]`, revealed on hover/focus/active or `[data-zoom-tier="detail"]`).
- Default center-anchored pins scale from `transform-origin: center center` with **0 px coordinate drift** when hovered or selected (`[data-active="true"]`).

> **Accessibility note for interactive SVGs:** Use `role="group" aria-label="..."` (not `role="img"`) on any inline `<svg>` that contains focusable `[data-map-subdistrict]` / `role="button"` / `<a>` descendants, so assistive technology and `axe-core` (`nested-interactive`) can reach every interactive map region.
