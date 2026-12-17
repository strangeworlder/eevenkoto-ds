import type { IconName } from '../../tokens/icons';
import type { MapPinShape } from '../../tokens/mapPinShapes';

export type { MapPinShape };

export type MapPinTone =
  | 'default'
  | 'accent'
  | 'info'
  | 'success'
  | 'caution'
  | 'critical'
  | 'admin';

export type MapPinVariant = 'solid' | 'light';

export type MapPinSize = 'sm' | 'md';

export type MapPinLabelVisibility = 'hover' | 'always' | 'never';

export type MapPinLabelDirection = 'top' | 'right' | 'bottom' | 'left';

export type MapPinPriority = 'primary' | 'secondary';

export interface MapPinProps {
  /** Optional DOM element `id` on `<button>` / `<span>`. */
  id?: string;
  /** Accessible name and optional Playbill Stamp label plaque text. */
  label: string;
  /** Inline-start coordinate on a map stage (number → `px`, or CSS length/percentage such as `'42%'`). */
  x?: number | string;
  /** Block-start coordinate on a map stage (number → `px`, or CSS length/percentage such as `'58%'`). */
  y?: number | string;
  /** Engraved glyph from `ICON_NAMES`. Defaults to `'pin'` when `symbol` and `iconHtml` are omitted (except `dot` / `oval`). */
  icon?: IconName;
  /** Short cartographic symbol, route code, or numeral (e.g. `'1'`, `'II'`, `'L4'`, `'M1'`). Takes precedence over the default `'pin'` glyph. */
  symbol?: string;
  /** Trusted custom inline SVG glyph escape hatch (slot `icon` in React/Vue/Astro). */
  iconHtml?: string;
  /** Category silhouette geometry (non-color visual distinction). Default: `'scoop'`. */
  shape?: MapPinShape;
  /** Enamel fill treatment: `'solid'` (colored plate, contrast ink) or `'light'` (bright raised plate with colored border & glyph, e.g. health/first aid). Default: `'solid'`. */
  variant?: MapPinVariant;
  /** Renders a dashed outer silhouette and label border for subterranean / underground features (e.g. tunnel mouths). Default: `false`. */
  dashed?: boolean;
  /** Semantic color role for the enamel medallion. Default: `'default'`. */
  tone?: MapPinTone;
  /** Pin medallion size. Default: `'md'`. */
  size?: MapPinSize;
  /** Selected / active state (`aria-pressed="true"`, `data-active="true"`, `--active`). Default: `false`. */
  active?: boolean;
  /** Controls when the Playbill Stamp label plaque is shown. Default: `'hover'`. */
  showLabel?: MapPinLabelVisibility;
  /** Collision-avoidance direction for the Playbill Stamp label plaque (`data-label-dir`). Default: `'top'`. */
  labelDirection?: MapPinLabelDirection;
  /** Semantic zoom tiering hint (`data-priority="primary|secondary"`): primary pins keep labels visible in `[data-zoom-tier="overview"]`, secondary pins stay quiet until hover/focus/active or `[data-zoom-tier="detail"]`. */
  priority?: MapPinPriority;
  /** Adds a downward coordinate needle stem anchored at the tip (`translate(-50%, -100%)`). Default: `false` (center-anchored `translate(-50%, -50%)` for silhouette purity and zero coordinate drift). Ignored on `route` and `dot`. */
  pointer?: boolean;
  /** Renders an interactive `<button type="button">` when `true`, or a static non-focusable `<span>` when `false` (ideal for transit route markers like `L4`). Default: `true`. */
  interactive?: boolean;
  /** Non-interactive disabled state (interactive pins only). Default: `false`. */
  disabled?: boolean;
  /** Optional custom CSS pigment applied to `--eevenkoto-map-pin-accent` (auto-contrasts via `contrast-color()`). */
  accentColor?: string;
}

export type MapPinClassNameProps = Pick<
  MapPinProps,
  'shape' | 'variant' | 'dashed' | 'tone' | 'size' | 'active' | 'showLabel' | 'pointer' | 'interactive'
> & {
  /** True when `x` or `y` positions the pin absolutely on a map stage. */
  positioned?: boolean;
};

export const formatMapCoord = (value: number | string | undefined): string | undefined => {
  if (value === undefined || value === '') return undefined;
  return typeof value === 'number' ? `${value}px` : value;
};

export const mapPinClassNames = (props: MapPinClassNameProps = {}): string => {
  const shape = props.shape ?? 'scoop';
  const variant = props.variant ?? 'solid';
  const tone = props.tone ?? 'default';
  const size = props.size ?? 'md';
  const showLabel = props.showLabel ?? 'hover';
  const allowPointer = Boolean(props.pointer) && shape !== 'route' && shape !== 'dot';
  return [
    'eevenkoto-map-pin',
    props.positioned ? 'eevenkoto-map-pin--positioned' : '',
    shape !== 'scoop' ? `eevenkoto-map-pin--shape-${shape}` : '',
    variant !== 'solid' ? `eevenkoto-map-pin--${variant}` : '',
    props.dashed ? 'eevenkoto-map-pin--dashed' : '',
    size !== 'md' ? `eevenkoto-map-pin--${size}` : '',
    tone !== 'default' ? `eevenkoto-map-pin--tone-${tone}` : '',
    props.active ? 'eevenkoto-map-pin--active' : '',
    allowPointer ? 'eevenkoto-map-pin--pointer' : '',
    props.interactive === false ? 'eevenkoto-map-pin--static' : '',
    showLabel === 'always'
      ? 'eevenkoto-map-pin--label-always'
      : showLabel === 'never'
        ? 'eevenkoto-map-pin--label-never'
        : '',
  ]
    .filter(Boolean)
    .join(' ');
};

export const mapPinMarkerClassNames = (): string => 'eevenkoto-map-pin__marker';
export const mapPinPlateClassNames = (): string => 'eevenkoto-map-pin__plate';
export const mapPinGlyphClassNames = (): string => 'eevenkoto-map-pin__glyph';
export const mapPinSymbolClassNames = (): string => 'eevenkoto-map-pin__symbol';
export const mapPinLabelClassNames = (): string => 'eevenkoto-map-pin__label';
