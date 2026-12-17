import {
  formatMapCoord,
  getMapPinShapeGeometry,
  mapPinClassNames,
  mapPinGlyphClassNames,
  mapPinLabelClassNames,
  mapPinMarkerClassNames,
  mapPinPlateClassNames,
  mapPinSymbolClassNames,
  type MapPinLabelDirection,
  type MapPinLabelVisibility,
  type MapPinPriority,
  type MapPinProps,
  type MapPinShape,
  type MapPinSize,
  type MapPinTone,
  type MapPinVariant,
} from '@eevenkoto/core';
import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from 'react';
import { Icon } from '../../core/atoms/Icon';

export type {
  MapPinProps,
  MapPinShape,
  MapPinVariant,
  MapPinTone,
  MapPinSize,
  MapPinLabelVisibility,
  MapPinLabelDirection,
  MapPinPriority,
};

export type MapPinComponentProps = Omit<HTMLAttributes<HTMLElement>, 'children'> &
  MapPinProps & {
    /** Custom icon glyph node. Takes precedence over `iconHtml`, `symbol`, and `icon`. */
    children?: ReactNode;
  };

export const MapPin = ({
  id,
  label,
  x,
  y,
  icon,
  symbol,
  iconHtml,
  shape = 'scoop',
  variant,
  dashed,
  tone,
  size,
  active,
  showLabel,
  labelDirection,
  priority,
  pointer,
  interactive = true,
  disabled,
  accentColor,
  className,
  style,
  children,
  ...rest
}: MapPinComponentProps): ReactElement => {
  const coordX = formatMapCoord(x);
  const coordY = formatMapCoord(y);
  const positioned = coordX !== undefined || coordY !== undefined;

  const classes = [
    mapPinClassNames({
      shape,
      variant,
      dashed,
      tone,
      size,
      active,
      showLabel,
      pointer,
      interactive,
      positioned,
    }),
    className,
  ]
    .filter(Boolean)
    .join(' ');

  const cssVars: Record<string, string> = {};
  if (coordX !== undefined) cssVars['--eevenkoto-map-pin-x'] = coordX;
  if (coordY !== undefined) cssVars['--eevenkoto-map-pin-y'] = coordY;
  if (accentColor) cssVars['--eevenkoto-map-pin-accent'] = accentColor;

  const mergedStyle: CSSProperties | undefined =
    Object.keys(cssVars).length > 0 || style
      ? ({ ...cssVars, ...style } as CSSProperties)
      : undefined;

  const hasChildren = children !== undefined && children !== null && children !== false;
  const geom = getMapPinShapeGeometry(shape);
  const omitDefaultGlyph = shape === 'dot' || shape === 'oval';

  const glyphNode = hasChildren ? (
    children
  ) : iconHtml !== undefined ? (
    <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: iconHtml }} />
  ) : symbol ? (
    <span className={mapPinSymbolClassNames()}>{symbol}</span>
  ) : icon ? (
    <Icon name={icon} size={size === 'sm' ? 'sm' : 'md'} />
  ) : omitDefaultGlyph ? null : (
    <Icon name="pin" size={size === 'sm' ? 'sm' : 'md'} />
  );

  const inner = (
    <>
      <span className={mapPinMarkerClassNames()} aria-hidden="true">
        {geom ? (
          <svg
            className={mapPinPlateClassNames()}
            viewBox={geom.viewBox}
            aria-hidden="true"
            focusable="false"
          >
            <path className="eevenkoto-map-pin__plate-ring" d={geom.outer} />
            <path className="eevenkoto-map-pin__plate-halo" d={geom.outer} />
            <path className="eevenkoto-map-pin__plate-body" d={geom.outer} />
            <path className="eevenkoto-map-pin__plate-bezel" d={geom.inner} />
          </svg>
        ) : null}
        {glyphNode !== null ? (
          <span className={mapPinGlyphClassNames()}>{glyphNode}</span>
        ) : null}
      </span>
      <span className={mapPinLabelClassNames()} aria-hidden="true">
        {label}
      </span>
    </>
  );

  if (!interactive) {
    return (
      <span
        id={id}
        className={classes}
        role="img"
        aria-label={label}
        data-active={active ? 'true' : 'false'}
        data-label-dir={labelDirection}
        data-priority={priority}
        style={mergedStyle}
        {...rest}
      >
        {inner}
      </span>
    );
  }

  return (
    <button
      type="button"
      id={id}
      className={classes}
      aria-label={label}
      aria-pressed={active ? 'true' : 'false'}
      data-active={active ? 'true' : 'false'}
      data-label-dir={labelDirection}
      data-priority={priority}
      disabled={disabled}
      style={mergedStyle}
      {...rest}
    >
      {inner}
    </button>
  );
};
