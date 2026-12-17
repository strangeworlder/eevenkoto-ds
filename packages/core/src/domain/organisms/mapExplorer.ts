import type { MapAttributes } from '../molecules/mapFrame';

export type MapExplorerMode = 'dialog' | 'inline';
export type MapZoomTier = 'overview' | 'detail';

export interface MapExplorerProps {
  /** Optional DOM element `id` on `<dialog>` / `<section>`. */
  id?: string;
  /** Explorer title rendered in the cartouche header. */
  title: string;
  /** Optional subtitle / active area summary beside or under the title. */
  subtitle?: string;
  /** Optional accessible name override (`aria-label`). Defaults to `aria-labelledby` pointing at the title. */
  ariaLabel?: string;
  /** Presentation mode: `'dialog'` (native `<dialog>`, default) or `'inline'` (embedded `<section>`). */
  mode?: MapExplorerMode;
  /** Open state (`open` attribute on `<dialog>`, `data-open`, `--open`). Default: `false` in dialog mode. */
  open?: boolean;
  /** Accessible label for the close button (dialog mode). Default: `'Close map'`. */
  closeLabel?: string;
  /** Render the built-in vertical surveyor zoom control bar (`+`, `−`, reset). Default: `true`. */
  showZoomControls?: boolean;
  /** Accessible label for zoom-in button. Default: `'Zoom in'`. */
  zoomInLabel?: string;
  /** Accessible label for zoom-out button. Default: `'Zoom out'`. */
  zoomOutLabel?: string;
  /** Accessible label for reset-view button. Default: `'Reset map view'`. */
  zoomResetLabel?: string;
  /** Dynamic distance text for the lithograph scale bar (e.g. `'250 m'`). Omit to omit scale bar. */
  scaleLabel?: string;
  /** Scale bar CSS width (e.g. `'96px'` or `'8rem'`). Sets `--eevenkoto-map-scale-bar-width`. */
  scaleBarWidth?: string;
  /** Label for the legend toggle button and legend Panel heading. Default: `'Legend'`. */
  legendLabel?: string;
  /** Whether the legend Panel starts expanded. Default: `false`. */
  legendOpen?: boolean;
  /** Whether the selected landmark detail dock starts open. Default: `false`. */
  detailOpen?: boolean;
  /** Current zoom tier (`'overview'` | `'detail'`) written to viewport `data-zoom-tier`. Default: `'overview'`. */
  zoomTier?: MapZoomTier;
  /** Deep-zoom flag written to viewport `data-deep-zoom`. Default: `false`. */
  deepZoom?: boolean;
  /** Optional uppercase micro-label for the regions toolbar group (e.g. `'Alueet'`). */
  regionsLabel?: string;
  /** Optional uppercase micro-label for the layers toolbar group (e.g. `'Kerrokset'`). */
  layersLabel?: string;
  /** Trusted inline SVG map markup inside the transformable stage (slot `default` in React/Vue/Astro). */
  svgHtml?: string;
  /** Pre-rendered pin markup layered over the SVG inside the stage (slot `pins` in React/Vue/Astro). */
  pinsHtml?: string;
  /** Pre-rendered region focus controls inside the toolbar (slot `regions` in React/Vue/Astro). */
  regionsHtml?: string;
  /** Pre-rendered layer toggle controls inside the toolbar (slot `layers` in React/Vue/Astro). */
  layersHtml?: string;
  /** Pre-rendered legend body HTML inside the collapsible Panel (slot `legend` in React/Vue/Astro). */
  legendHtml?: string;
  /** Pre-rendered landmark detail card HTML inside the detail dock (slot `detail` in React/Vue/Astro). */
  detailHtml?: string;
  /** Optional HTML/data/ARIA attributes forwarded onto the close `<button>`. */
  closeAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the interactive viewport element. */
  viewportAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the transformable stage element. */
  stageAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the zoom-in `<button>`. */
  zoomInAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the zoom-out `<button>`. */
  zoomOutAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the zoom-reset `<button>`. */
  zoomResetAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the scale bar element. */
  scaleBarAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the scale distance label element. */
  scaleLabelAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the legend toggle `<button>`. */
  legendToggleAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the collapsible legend Panel. */
  legendPanelAttributes?: MapAttributes;
  /** Optional HTML/data/ARIA attributes forwarded onto the detail card dock container. */
  detailAttributes?: MapAttributes;
}

export type MapExplorerClassNameProps = Pick<MapExplorerProps, 'mode' | 'open'>;

export const mapExplorerClassNames = (props: MapExplorerClassNameProps = {}): string => {
  const mode = props.mode ?? 'dialog';
  return [
    'eevenkoto-map-explorer',
    mode === 'inline' ? 'eevenkoto-map-explorer--inline' : '',
    props.open ? 'eevenkoto-map-explorer--open' : '',
  ]
    .filter(Boolean)
    .join(' ');
};

export const mapExplorerHeaderClassNames = (): string => 'eevenkoto-map-explorer__header';
export const mapExplorerToolbarClassNames = (): string => 'eevenkoto-map-explorer__toolbar';
export const mapExplorerViewportClassNames = (): string => 'eevenkoto-map-explorer__viewport';
export const mapExplorerStageClassNames = (): string => 'eevenkoto-map-explorer__stage';
export const mapExplorerControlsClassNames = (): string => 'eevenkoto-map-explorer__controls';
export const mapExplorerZoomClassNames = (): string => 'eevenkoto-map-explorer__zoom';
export const mapExplorerScaleClassNames = (): string => 'eevenkoto-map-explorer__scale';
export const mapExplorerLegendClassNames = (): string => 'eevenkoto-map-explorer__legend';
export const mapExplorerDetailClassNames = (): string => 'eevenkoto-map-explorer__detail';
