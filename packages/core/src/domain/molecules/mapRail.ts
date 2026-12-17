import type { MapAttributes } from './mapFrame';

export type MapRailVariant = 'rail' | 'floating' | 'auto';

export interface MapRailProps {
  /** Optional DOM element `id` on host `<nav>`. */
  id?: string;
  /** Accessible landmark name (`aria-label`). Default: `'Map navigation'`. */
  label?: string;
  /** Visible heading above the rail map (e.g. district title). */
  title?: string;
  /** Short active region eyebrow/code updated as the reader scrolls. */
  activeLabel?: string;
  /** Full active region name updated as the reader scrolls. */
  activeName?: string;
  /**
   * Presentation mode:
   * - `'rail'` (default): 1920s pocket-guidebook locator card for wide side rails
   * - `'floating'`: narrow-viewport scooped two-compartment cartographic trigger plate
   * - `'auto'`: floating trigger below `64rem` and side rail at `>= 64rem`
   */
  variant?: MapRailVariant;
  /** Visibility state of the `'floating'` trigger plate (`data-visible` + `--visible`). Default: `false`. */
  visible?: boolean;
  /** Fallback label / accessible prompt on the floating trigger when `activeName` is omitted. Default: `'Open map'`. */
  openLabel?: string;
  /** Trusted inline SVG markup for the compact rail map (slot `default` in React/Vue/Astro). */
  svgHtml?: string;
  /** Trusted pre-rendered HTML for rail action controls (slot `actions` in React/Vue/Astro). */
  actionsHtml?: string;
  /** Trusted pre-rendered HTML for rail footer copy/links (slot `footer` in React/Vue/Astro). */
  footerHtml?: string;
  /** Optional HTML/data/ARIA attributes forwarded onto the floating trigger `<button>`. */
  triggerAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the active short-label span. */
  activeLabelAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the active full-name span. */
  activeNameAttributes?: MapAttributes;
}

export type MapRailClassNameProps = Pick<MapRailProps, 'variant' | 'visible'>;

export const mapRailClassNames = (props: MapRailClassNameProps = {}): string => {
  const variant = props.variant ?? 'rail';
  return [
    'eevenkoto-map-rail',
    variant !== 'rail' ? `eevenkoto-map-rail--${variant}` : '',
    props.visible ? 'eevenkoto-map-rail--visible' : '',
  ]
    .filter(Boolean)
    .join(' ');
};

export const mapRailCardClassNames = (): string => 'eevenkoto-map-rail__card';
export const mapRailFloatingClassNames = (): string => 'eevenkoto-map-rail__floating';
export const mapRailTriggerClassNames = (): string => 'eevenkoto-map-rail__trigger';
export const mapRailViewportClassNames = (): string => 'eevenkoto-map-rail__viewport';
export const mapRailActiveLabelClassNames = (): string => 'eevenkoto-map-rail__active-label';
export const mapRailActiveNameClassNames = (): string => 'eevenkoto-map-rail__active-name';
