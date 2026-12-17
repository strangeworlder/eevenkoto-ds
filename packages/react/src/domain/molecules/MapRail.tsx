import {
  mapRailActiveLabelClassNames,
  mapRailActiveNameClassNames,
  mapRailCardClassNames,
  mapRailClassNames,
  mapRailFloatingClassNames,
  mapRailTriggerClassNames,
  mapRailViewportClassNames,
  type MapAttributes,
  type MapRailProps,
} from '@eevenkoto/core';
import type { HTMLAttributes, ReactElement, ReactNode } from 'react';
import { Icon } from '../../core/atoms/Icon';

export type { MapRailProps };

export type MapRailComponentProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> &
  MapRailProps & {
    /** Inline SVG map node for the rail viewport. Takes precedence over `svgHtml`. */
    children?: ReactNode;
    /** Rail action controls node. Takes precedence over `actionsHtml`. */
    actions?: ReactNode;
    /** Rail footer node. Takes precedence over `footerHtml`. */
    footer?: ReactNode;
    /** Click handler for the narrow-viewport floating trigger button. */
    onOpen?: () => void;
  };

const cleanAttrs = (attrs?: MapAttributes): Record<string, string | boolean> => {
  const out: Record<string, string | boolean> = {};
  for (const [k, v] of Object.entries(attrs ?? {})) {
    if (v !== undefined && v !== false) out[k] = v;
  }
  return out;
};

export const MapRail = ({
  id,
  label = 'Map navigation',
  title,
  activeLabel,
  activeName,
  variant = 'rail',
  visible = false,
  openLabel = 'Open map',
  svgHtml,
  actionsHtml,
  footerHtml,
  triggerAttributes,
  activeLabelAttributes,
  activeNameAttributes,
  className,
  children,
  actions,
  footer,
  onOpen,
  ...rest
}: MapRailComponentProps): ReactElement => {
  const classes = [mapRailClassNames({ variant, visible }), className].filter(Boolean).join(' ');
  const hasChildren = children !== undefined && children !== null && children !== false;
  const hasActions =
    (actions !== undefined && actions !== null && actions !== false) || Boolean(actionsHtml);
  const hasFooter =
    (footer !== undefined && footer !== null && footer !== false) || Boolean(footerHtml);
  const hasActiveLabel = Boolean(activeLabel || activeLabelAttributes);
  const hasRailActiveName = Boolean(activeName || activeNameAttributes);
  const labelAttrs = cleanAttrs(activeLabelAttributes);
  const nameAttrs = cleanAttrs(activeNameAttributes);
  const triggerAttrs = cleanAttrs(triggerAttributes);

  return (
    <nav
      id={id}
      className={classes}
      aria-label={label}
      data-visible={variant !== 'rail' ? (visible ? 'true' : 'false') : undefined}
      {...rest}
    >
      {variant !== 'floating' ? (
        <div className={mapRailCardClassNames()}>
          {title ? (
            <div className="eevenkoto-map-rail__header">
              <p className="eevenkoto-map-rail__title">{title}</p>
            </div>
          ) : null}
          {hasActiveLabel || hasRailActiveName ? (
            <div className="eevenkoto-map-rail__status">
              <span className="eevenkoto-map-rail__pip" aria-hidden="true" />
              <div className="eevenkoto-map-rail__status-copy">
                {hasActiveLabel ? (
                  <span className={mapRailActiveLabelClassNames()} {...labelAttrs}>
                    {activeLabel ?? ''}
                  </span>
                ) : null}
                {hasRailActiveName ? (
                  <span className={mapRailActiveNameClassNames()} {...nameAttrs}>
                    {activeName ?? ''}
                  </span>
                ) : null}
              </div>
            </div>
          ) : null}
          {hasChildren ? (
            <div className={mapRailViewportClassNames()}>{children}</div>
          ) : svgHtml !== undefined ? (
            <div
              className={mapRailViewportClassNames()}
              dangerouslySetInnerHTML={{ __html: svgHtml }}
            />
          ) : null}
          {hasActions ? (
            actions !== undefined && actions !== null && actions !== false ? (
              <div className="eevenkoto-map-rail__actions">{actions}</div>
            ) : (
              <div
                className="eevenkoto-map-rail__actions"
                dangerouslySetInnerHTML={{ __html: actionsHtml ?? '' }}
              />
            )
          ) : null}
          {hasFooter ? (
            footer !== undefined && footer !== null && footer !== false ? (
              <div className="eevenkoto-map-rail__footer">{footer}</div>
            ) : (
              <div
                className="eevenkoto-map-rail__footer"
                dangerouslySetInnerHTML={{ __html: footerHtml ?? '' }}
              />
            )
          ) : null}
        </div>
      ) : null}
      {variant !== 'rail' ? (
        <div className={mapRailFloatingClassNames()}>
          <button
            type="button"
            className={mapRailTriggerClassNames()}
            data-visible={visible ? 'true' : 'false'}
            onClick={onOpen}
            {...triggerAttrs}
          >
            <span className="eevenkoto-map-rail__trigger-stub" aria-hidden="true">
              <Icon name="pin" size="sm" />
            </span>
            <span className="eevenkoto-map-rail__trigger-body">
              {hasActiveLabel ? (
                <span className={mapRailActiveLabelClassNames()} {...labelAttrs}>
                  {activeLabel ?? ''}
                </span>
              ) : null}
              <span className={mapRailActiveNameClassNames()} {...nameAttrs}>
                {activeName || openLabel}
              </span>
            </span>
            <span className="eevenkoto-map-rail__trigger-cue" aria-hidden="true">
              <Icon name="arrow-right" size="sm" />
            </span>
          </button>
        </div>
      ) : null}
    </nav>
  );
};
