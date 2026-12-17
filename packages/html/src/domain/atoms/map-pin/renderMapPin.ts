import {
  formatMapCoord,
  getMapPinShapeGeometry,
  mapPinClassNames,
  mapPinGlyphClassNames,
  mapPinLabelClassNames,
  mapPinMarkerClassNames,
  mapPinPlateClassNames,
  mapPinSymbolClassNames,
  type MapAttributes,
  type MapPinProps as CoreMapPinProps,
} from '@eevenkoto/core';
import { escapeHtml } from '../../../utils/html';
import { renderIcon } from '../../../core/atoms/icon/renderIcon';
import template from './MapPin.html';

export type MapPinProps = CoreMapPinProps & {
  /** Additional CSS class names on `<button>` / `<span>`. */
  className?: string;
  /** Optional HTML/data/ARIA attributes forwarded onto `<button>` / `<span>`. */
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

export const renderMapPin = (args: MapPinProps): string => {
  const shape = args.shape ?? 'scoop';
  const interactive = args.interactive !== false;
  const tag = interactive ? 'button' : 'span';
  const x = formatMapCoord(args.x);
  const y = formatMapCoord(args.y);
  const positioned = x !== undefined || y !== undefined;

  const className = [
    mapPinClassNames({
      shape,
      variant: args.variant,
      dashed: args.dashed,
      tone: args.tone,
      size: args.size,
      active: args.active,
      showLabel: args.showLabel,
      pointer: args.pointer,
      interactive,
      positioned,
    }),
    args.className,
  ]
    .filter(Boolean)
    .join(' ');

  const styleParts: string[] = [];
  if (x !== undefined) styleParts.push(`--eevenkoto-map-pin-x:${x}`);
  if (y !== undefined) styleParts.push(`--eevenkoto-map-pin-y:${y}`);
  if (args.accentColor) styleParts.push(`--eevenkoto-map-pin-accent:${args.accentColor}`);

  const attrs = [
    interactive ? ' type="button"' : '',
    args.id ? ` id="${escapeHtml(args.id)}"` : '',
    interactive
      ? ` aria-label="${escapeHtml(args.label)}"`
      : ` role="img" aria-label="${escapeHtml(args.label)}"`,
    interactive ? ` aria-pressed="${args.active ? 'true' : 'false'}"` : '',
    ` data-active="${args.active ? 'true' : 'false'}"`,
    args.labelDirection ? ` data-label-dir="${escapeHtml(args.labelDirection)}"` : '',
    args.priority ? ` data-priority="${escapeHtml(args.priority)}"` : '',
    interactive && args.disabled ? ' disabled' : '',
    styleParts.length > 0 ? ` style="${escapeHtml(styleParts.join(';'))}"` : '',
    renderAttrs(args.attributes),
  ].join('');

  const geom = getMapPinShapeGeometry(shape);
  const plateSvg = geom
    ? `<svg class="${mapPinPlateClassNames()}" viewBox="${geom.viewBox}" aria-hidden="true" focusable="false"><path class="eevenkoto-map-pin__plate-ring" d="${geom.outer}"/><path class="eevenkoto-map-pin__plate-halo" d="${geom.outer}"/><path class="eevenkoto-map-pin__plate-body" d="${geom.outer}"/><path class="eevenkoto-map-pin__plate-bezel" d="${geom.inner}"/></svg>`
    : '';

  const omitDefaultGlyph = shape === 'dot' || shape === 'oval';
  const glyphInner =
    args.iconHtml !== undefined
      ? args.iconHtml
      : args.symbol
        ? `<span class="${mapPinSymbolClassNames()}">${escapeHtml(args.symbol)}</span>`
        : args.icon
          ? renderIcon({ name: args.icon, size: args.size === 'sm' ? 'sm' : 'md' })
          : omitDefaultGlyph
            ? ''
            : renderIcon({ name: 'pin', size: args.size === 'sm' ? 'sm' : 'md' });

  const glyphWrap = glyphInner
    ? `<span class="${mapPinGlyphClassNames()}">${glyphInner}</span>`
    : '';

  const content = `<span class="${mapPinMarkerClassNames()}" aria-hidden="true">${plateSvg}${glyphWrap}</span><span class="${mapPinLabelClassNames()}" aria-hidden="true">${escapeHtml(args.label)}</span>`;

  return template
    .replaceAll('{{tag}}', tag)
    .replace('{{attrs}}', attrs)
    .replace('{{className}}', className)
    .replace('{{content}}', () => content);
};
