import {
  mapRailActiveLabelClassNames,
  mapRailActiveNameClassNames,
  mapRailCardClassNames,
  mapRailClassNames,
  mapRailFloatingClassNames,
  mapRailTriggerClassNames,
  mapRailViewportClassNames,
  type MapAttributes,
  type MapRailProps as CoreMapRailProps,
} from '@eevenkoto/core';
import { escapeHtml } from '../../../utils/html';
import { renderIcon } from '../../../core/atoms/icon/renderIcon';
import template from './MapRail.html';

export type MapRailProps = CoreMapRailProps & {
  /** Additional CSS class names on `<nav>`. */
  className?: string;
  /** Optional HTML/data/ARIA attributes forwarded onto `<nav>`. */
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

export const renderMapRail = (args: MapRailProps = {}): string => {
  const variant = args.variant ?? 'rail';
  const label = args.label ?? 'Map navigation';
  const openLabel = args.openLabel ?? 'Open map';
  const visible = Boolean(args.visible);

  const className = [mapRailClassNames({ variant, visible }), args.className]
    .filter(Boolean)
    .join(' ');

  const activeLabelAttrs = renderAttrs(args.activeLabelAttributes);
  const activeNameAttrs = renderAttrs(args.activeNameAttributes);

  const activeLabelHtml =
    args.activeLabel || args.activeLabelAttributes
      ? `<span class="${mapRailActiveLabelClassNames()}"${activeLabelAttrs}>${escapeHtml(args.activeLabel ?? '')}</span>`
      : '';
  const railActiveNameHtml =
    args.activeName || args.activeNameAttributes
      ? `<span class="${mapRailActiveNameClassNames()}"${activeNameAttrs}>${escapeHtml(args.activeName ?? '')}</span>`
      : '';
  const floatingActiveNameHtml = `<span class="${mapRailActiveNameClassNames()}"${activeNameAttrs}>${escapeHtml(args.activeName || openLabel)}</span>`;

  let railCard = '';
  if (variant !== 'floating') {
    const header = args.title
      ? `<div class="eevenkoto-map-rail__header"><p class="eevenkoto-map-rail__title">${escapeHtml(args.title)}</p></div>`
      : '';
    const status =
      activeLabelHtml || railActiveNameHtml
        ? `<div class="eevenkoto-map-rail__status"><span class="eevenkoto-map-rail__pip" aria-hidden="true"></span><div class="eevenkoto-map-rail__status-copy">${activeLabelHtml}${railActiveNameHtml}</div></div>`
        : '';
    const viewport = args.svgHtml
      ? `<div class="${mapRailViewportClassNames()}">${args.svgHtml}</div>`
      : '';
    const actions = args.actionsHtml
      ? `<div class="eevenkoto-map-rail__actions">${args.actionsHtml}</div>`
      : '';
    const footer = args.footerHtml
      ? `<div class="eevenkoto-map-rail__footer">${args.footerHtml}</div>`
      : '';
    railCard = `<div class="${mapRailCardClassNames()}">${header}${status}${viewport}${actions}${footer}</div>`;
  }

  let floatingPlate = '';
  if (variant !== 'rail') {
    const triggerAttrs = renderAttrs(args.triggerAttributes);
    const pinIcon = renderIcon({ name: 'pin', size: 'sm' });
    const arrowIcon = renderIcon({ name: 'arrow-right', size: 'sm' });
    floatingPlate = `<div class="${mapRailFloatingClassNames()}"><button type="button" class="${mapRailTriggerClassNames()}" data-visible="${visible ? 'true' : 'false'}"${triggerAttrs}><span class="eevenkoto-map-rail__trigger-stub" aria-hidden="true">${pinIcon}</span><span class="eevenkoto-map-rail__trigger-body">${activeLabelHtml}${floatingActiveNameHtml}</span><span class="eevenkoto-map-rail__trigger-cue" aria-hidden="true">${arrowIcon}</span></button></div>`;
  }

  const attrs = [
    args.id ? ` id="${escapeHtml(args.id)}"` : '',
    ` aria-label="${escapeHtml(label)}"`,
    variant !== 'rail' ? ` data-visible="${visible ? 'true' : 'false'}"` : '',
    renderAttrs(args.attributes),
  ].join('');

  return template
    .replace('{{attrs}}', attrs)
    .replace('{{className}}', className)
    .replace('{{content}}', () => `${railCard}${floatingPlate}`);
};
