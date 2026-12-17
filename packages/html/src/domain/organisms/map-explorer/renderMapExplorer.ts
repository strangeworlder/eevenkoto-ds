import {
  buttonClassNames,
  mapExplorerClassNames,
  mapExplorerControlsClassNames,
  mapExplorerDetailClassNames,
  mapExplorerHeaderClassNames,
  mapExplorerLegendClassNames,
  mapExplorerScaleClassNames,
  mapExplorerStageClassNames,
  mapExplorerToolbarClassNames,
  mapExplorerViewportClassNames,
  mapExplorerZoomClassNames,
  panelBodyClassNames,
  panelClassNames,
  panelHeaderClassNames,
  panelTitleClassNames,
  type MapAttributes,
  type MapExplorerProps as CoreMapExplorerProps,
} from '@eevenkoto/core';
import { escapeHtml, slugifyId } from '../../../utils/html';
import { renderIcon } from '../../../core/atoms/icon/renderIcon';
import template from './MapExplorer.html';

export type MapExplorerProps = CoreMapExplorerProps & {
  /** Additional CSS class names on `<dialog>` / `<section>`. */
  className?: string;
  /** Optional HTML/data/ARIA attributes forwarded onto `<dialog>` / `<section>`. */
  attributes?: MapAttributes;
};

const renderAttrs = (attrs?: MapAttributes): string =>
  Object.entries(attrs ?? {})
    .map(([key, value]) =>
      value === undefined || value === false
        ? ''
        : value === true
          ? ` ${escapeHtml(key)}`
          : ` ${escapeHtml(key)}="${escapeHtml(String(value))}"`,
    )
    .join('');

export const renderMapExplorer = (args: MapExplorerProps): string => {
  const mode = args.mode ?? 'dialog';
  const tag = mode === 'inline' ? 'section' : 'dialog';
  const baseId = args.id ?? `map-explorer-${slugifyId(args.title)}`;
  const titleId = `${baseId}-title`;
  const legendId = `${baseId}-legend`;

  const closeLabel = args.closeLabel ?? 'Close map';
  const showZoom = args.showZoomControls !== false;
  const zoomInLabel = args.zoomInLabel ?? 'Zoom in';
  const zoomOutLabel = args.zoomOutLabel ?? 'Zoom out';
  const zoomResetLabel = args.zoomResetLabel ?? 'Reset map view';
  const legendLabel = args.legendLabel ?? 'Legend';
  const zoomTier = args.zoomTier ?? 'overview';
  const deepZoom = Boolean(args.deepZoom);

  const className = [mapExplorerClassNames({ mode, open: args.open }), args.className]
    .filter(Boolean)
    .join(' ');

  const attrs = [
    args.id ? ` id="${escapeHtml(args.id)}"` : '',
    args.ariaLabel
      ? ` aria-label="${escapeHtml(args.ariaLabel)}"`
      : ` aria-labelledby="${escapeHtml(titleId)}"`,
    mode === 'dialog' && args.open ? ' open' : '',
    mode === 'dialog' ? ` data-open="${args.open ? 'true' : 'false'}"` : '',
    renderAttrs(args.attributes),
  ].join('');

  const closeButton =
    mode === 'dialog'
      ? `<div class="eevenkoto-map-explorer__header-actions"><button type="button" class="${buttonClassNames({ variant: 'secondary', size: 'sm', icon: 'close', iconPosition: 'only' })}" aria-label="${escapeHtml(closeLabel)}"${renderAttrs(args.closeAttributes)}>${renderIcon({ name: 'close' })}</button></div>`
      : '';

  const subtitleHtml = args.subtitle
    ? `<p class="eevenkoto-map-explorer__subtitle">${escapeHtml(args.subtitle)}</p>`
    : '';

  const header = `<header class="${mapExplorerHeaderClassNames()}"><div class="eevenkoto-map-explorer__title-group"><span class="eevenkoto-map-explorer__emblem" aria-hidden="true">${renderIcon({ name: 'pin', size: 'lg' })}</span><div class="eevenkoto-map-explorer__title-stack"><h2 id="${escapeHtml(titleId)}" class="eevenkoto-map-explorer__title">${escapeHtml(args.title)}</h2>${subtitleHtml}</div></div>${closeButton}</header>`;

  const regionsGroup = args.regionsHtml
    ? `<div class="eevenkoto-map-explorer__group">${
        args.regionsLabel
          ? `<span class="eevenkoto-map-explorer__group-label">${escapeHtml(args.regionsLabel)}</span>`
          : ''
      }<div class="eevenkoto-map-explorer__group-items">${args.regionsHtml}</div></div>`
    : '';

  const layersGroup = args.layersHtml
    ? `<div class="eevenkoto-map-explorer__group">${
        args.layersLabel
          ? `<span class="eevenkoto-map-explorer__group-label">${escapeHtml(args.layersLabel)}</span>`
          : ''
      }<div class="eevenkoto-map-explorer__group-items">${args.layersHtml}</div></div>`
    : '';

  const toolbar =
    regionsGroup || layersGroup
      ? `<div class="${mapExplorerToolbarClassNames()}">${regionsGroup}${layersGroup}</div>`
      : '';

  const zoomBtnClass = buttonClassNames({ variant: 'secondary', size: 'sm', icon: 'plus', iconPosition: 'only' });
  const zoomCluster = showZoom
    ? `<div class="${mapExplorerZoomClassNames()}" role="group" aria-label="${escapeHtml(zoomInLabel)} / ${escapeHtml(zoomOutLabel)}"><button type="button" class="${zoomBtnClass}" aria-label="${escapeHtml(zoomInLabel)}"${renderAttrs(args.zoomInAttributes)}>${renderIcon({ name: 'plus' })}</button><button type="button" class="${zoomBtnClass}" aria-label="${escapeHtml(zoomOutLabel)}"${renderAttrs(args.zoomOutAttributes)}>${renderIcon({ name: 'minus' })}</button><button type="button" class="${zoomBtnClass}" aria-label="${escapeHtml(zoomResetLabel)}"${renderAttrs(args.zoomResetAttributes)}>${renderIcon({ name: 'refresh' })}</button></div>`
    : '';

  const hasLegend = Boolean(args.legendHtml || args.legendPanelAttributes);
  const legendToggle = hasLegend
    ? `<button type="button" class="${buttonClassNames({ variant: 'secondary', size: 'sm', icon: 'info' })} eevenkoto-map-explorer__legend-toggle" aria-expanded="${args.legendOpen ? 'true' : 'false'}" aria-controls="${escapeHtml(legendId)}"${renderAttrs(args.legendToggleAttributes)}>${renderIcon({ name: 'info' })}${escapeHtml(legendLabel)}</button>`
    : '';

  const controls = zoomCluster
    ? `<div class="${mapExplorerControlsClassNames()}">${zoomCluster}</div>`
    : '';

  const legendPanel = hasLegend
    ? `<section id="${escapeHtml(legendId)}" role="region" aria-label="${escapeHtml(legendLabel)}" class="${panelClassNames({ surface: 'raised', density: 'compact' })} ${mapExplorerLegendClassNames()}"${args.legendOpen ? '' : ' hidden'}${renderAttrs(args.legendPanelAttributes)}><div class="${panelHeaderClassNames()}"><h3 class="${panelTitleClassNames()}">${escapeHtml(legendLabel)}</h3></div><div class="${panelBodyClassNames()}">${args.legendHtml ?? ''}</div></section>`
    : '';

  const hasScale = Boolean(
    args.scaleLabel !== undefined || args.scaleBarAttributes || args.scaleLabelAttributes,
  );
  const scaleBarStyle = args.scaleBarWidth
    ? ` style="--eevenkoto-map-scale-bar-width:${escapeHtml(args.scaleBarWidth)}"`
    : '';
  const scale = hasScale
    ? `<div class="${mapExplorerScaleClassNames()}"><div class="eevenkoto-map-explorer__scale-ticks"><span>0</span><span class="eevenkoto-map-explorer__scale-label"${renderAttrs(args.scaleLabelAttributes)}>${escapeHtml(args.scaleLabel ?? '')}</span></div><div class="eevenkoto-map-explorer__scale-bar"${scaleBarStyle}${renderAttrs(args.scaleBarAttributes)} aria-hidden="true"></div></div>`
    : '';

  const hasDetail = Boolean(args.detailHtml !== undefined || args.detailAttributes);
  const detail = hasDetail
    ? `<div class="${mapExplorerDetailClassNames()}" data-open="${args.detailOpen ? 'true' : 'false'}"${args.detailOpen ? '' : ' hidden'}${renderAttrs(args.detailAttributes)}>${args.detailHtml ?? ''}</div>`
    : '';

  const pinsLayer = args.pinsHtml
    ? `<div class="eevenkoto-map-explorer__pins">${args.pinsHtml}</div>`
    : '';

  const stage = `<div class="${mapExplorerStageClassNames()}"${renderAttrs(args.stageAttributes)}><div class="eevenkoto-map-explorer__map">${args.svgHtml ?? ''}</div>${pinsLayer}</div>`;

  const viewport = `<div class="${mapExplorerViewportClassNames()}" data-zoom-tier="${escapeHtml(zoomTier)}" data-deep-zoom="${deepZoom ? 'true' : 'false'}"${renderAttrs(args.viewportAttributes)}>${stage}${controls}${legendToggle}${legendPanel}${scale}${detail}</div>`;

  return template
    .replaceAll('{{tag}}', tag)
    .replace('{{attrs}}', attrs)
    .replace('{{className}}', className)
    .replace('{{content}}', () => `${header}${toolbar}${viewport}`);
};
