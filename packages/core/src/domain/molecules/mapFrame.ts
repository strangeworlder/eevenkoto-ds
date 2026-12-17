/** Safe HTML/data/ARIA attributes forwarded onto rendered map elements. */
export type MapAttributes = Record<string, string | boolean | undefined>;

export interface MapFrameProps {
  /** Optional DOM element `id` on `<figure>`. */
  id?: string;
  /** Map title shown in the header. */
  title?: string;
  /** Scale label shown beside the title (e.g. `'1 ruutu = 5 jalkaa'`). */
  scale?: string;
  /** Trusted inline SVG markup for the map. Takes precedence over `src`. */
  svgHtml?: string;
  /** Raster/vector image URL used when `svgHtml` is omitted. */
  src?: string;
  /** Alt text for `src`; also the accessible name of inline SVG maps. */
  alt?: string;
  /** Plain caption. */
  caption?: string;
  /** Trusted inline HTML caption. Takes precedence over `caption`. */
  captionHtml?: string;
  /** Trusted pre-rendered HTML for trailing header actions (slot `actions` in React/Vue/Astro). */
  actionsHtml?: string;
  /** Trusted pre-rendered HTML for a viewport corner inset plate (slot `inset` in React/Vue/Astro). */
  insetHtml?: string;
  /** Trusted pre-rendered HTML for a footer strip (slot `footer` in React/Vue/Astro). */
  footerHtml?: string;
  /** Enables interactive hover highlight styling on SVG map regions. Default: `false`. */
  interactive?: boolean;
}

export type MapFrameClassNameProps = Pick<MapFrameProps, 'interactive'>;

export const mapFrameClassNames = (props: MapFrameClassNameProps = {}): string =>
  ['eevenkoto-map-frame', props.interactive ? 'eevenkoto-map-frame--interactive' : '']
    .filter(Boolean)
    .join(' ');

export const mapFrameHeaderClassNames = (): string => 'eevenkoto-map-frame__header';
export const mapFrameHeaderMetaClassNames = (): string => 'eevenkoto-map-frame__header-meta';
export const mapFrameActionsClassNames = (): string => 'eevenkoto-map-frame__actions';
export const mapFrameViewportClassNames = (): string => 'eevenkoto-map-frame__viewport';
export const mapFrameInsetClassNames = (): string => 'eevenkoto-map-frame__inset';
export const mapFrameFooterClassNames = (): string => 'eevenkoto-map-frame__footer';
export const mapFrameCaptionClassNames = (): string => 'eevenkoto-map-frame__caption';
