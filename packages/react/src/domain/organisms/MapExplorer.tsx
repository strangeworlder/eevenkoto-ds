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
  type MapExplorerProps,
} from '@eevenkoto/core';
import type { CSSProperties, HTMLAttributes, ReactElement, ReactNode } from 'react';
import { Icon } from '../../core/atoms/Icon';

export type { MapExplorerProps };

export type MapExplorerComponentProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> &
  MapExplorerProps & {
    /** Map SVG node inside the stage. Takes precedence over `svgHtml`. */
    children?: ReactNode;
    /** MapPin nodes layered inside the stage. Takes precedence over `pinsHtml`. */
    pins?: ReactNode;
    /** Region focus controls inside the toolbar. Takes precedence over `regionsHtml`. */
    regions?: ReactNode;
    /** Layer toggle controls inside the toolbar. Takes precedence over `layersHtml`. */
    layers?: ReactNode;
    /** Legend body inside the collapsible Panel. Takes precedence over `legendHtml`. */
    legend?: ReactNode;
    /** Selected landmark detail card inside the detail dock. Takes precedence over `detailHtml`. */
    detail?: ReactNode;
    /** Optional close button click callback (dialog mode). */
    onClose?: () => void;
    /** Optional zoom-in button click callback. */
    onZoomIn?: () => void;
    /** Optional zoom-out button click callback. */
    onZoomOut?: () => void;
    /** Optional reset-view button click callback. */
    onZoomReset?: () => void;
    /** Optional legend toggle click callback. */
    onLegendToggle?: () => void;
  };

const cleanAttrs = (attrs?: MapAttributes): Record<string, string | boolean> => {
  const out: Record<string, string | boolean> = {};
  for (const [k, v] of Object.entries(attrs ?? {})) {
    if (v !== undefined && v !== false) out[k] = v;
  }
  return out;
};

const slugify = (value: string): string =>
  value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'map';

export const MapExplorer = ({
  id,
  title,
  subtitle,
  ariaLabel,
  mode = 'dialog',
  open = false,
  closeLabel = 'Close map',
  showZoomControls = true,
  zoomInLabel = 'Zoom in',
  zoomOutLabel = 'Zoom out',
  zoomResetLabel = 'Reset map view',
  scaleLabel,
  scaleBarWidth,
  legendLabel = 'Legend',
  legendOpen = false,
  detailOpen = false,
  zoomTier = 'overview',
  deepZoom = false,
  regionsLabel,
  layersLabel,
  svgHtml,
  pinsHtml,
  regionsHtml,
  layersHtml,
  legendHtml,
  detailHtml,
  closeAttributes,
  viewportAttributes,
  stageAttributes,
  zoomInAttributes,
  zoomOutAttributes,
  zoomResetAttributes,
  scaleBarAttributes,
  scaleLabelAttributes,
  legendToggleAttributes,
  legendPanelAttributes,
  detailAttributes,
  className,
  children,
  pins,
  regions,
  layers,
  legend,
  detail,
  onClose,
  onZoomIn,
  onZoomOut,
  onZoomReset,
  onLegendToggle,
  ...rest
}: MapExplorerComponentProps): ReactElement => {
  const baseId = id ?? `map-explorer-${slugify(title)}`;
  const titleId = `${baseId}-title`;
  const legendId = `${baseId}-legend`;

  const classes = [mapExplorerClassNames({ mode, open }), className].filter(Boolean).join(' ');
  const hasChildren = children !== undefined && children !== null && children !== false;
  const hasPins = (pins !== undefined && pins !== null && pins !== false) || Boolean(pinsHtml);
  const hasRegions =
    (regions !== undefined && regions !== null && regions !== false) || Boolean(regionsHtml);
  const hasLayers =
    (layers !== undefined && layers !== null && layers !== false) || Boolean(layersHtml);
  const hasLegend =
    (legend !== undefined && legend !== null && legend !== false) ||
    Boolean(legendHtml || legendPanelAttributes);
  const hasDetail =
    (detail !== undefined && detail !== null && detail !== false) ||
    Boolean(detailHtml !== undefined || detailAttributes);
  const hasScale = Boolean(
    scaleLabel !== undefined || scaleBarAttributes || scaleLabelAttributes,
  );

  const zoomBtnClass = buttonClassNames({
    variant: 'secondary',
    size: 'sm',
    icon: 'plus',
    iconPosition: 'only',
  });

  const scaleBarStyle: CSSProperties | undefined = scaleBarWidth
    ? ({ '--eevenkoto-map-scale-bar-width': scaleBarWidth } as CSSProperties)
    : undefined;

  const inner = (
    <>
      <header className={mapExplorerHeaderClassNames()}>
        <div className="eevenkoto-map-explorer__title-group">
          <span className="eevenkoto-map-explorer__emblem" aria-hidden="true">
            <Icon name="pin" size="lg" />
          </span>
          <div className="eevenkoto-map-explorer__title-stack">
            <h2 id={titleId} className="eevenkoto-map-explorer__title">
              {title}
            </h2>
            {subtitle ? <p className="eevenkoto-map-explorer__subtitle">{subtitle}</p> : null}
          </div>
        </div>
        {mode === 'dialog' ? (
          <div className="eevenkoto-map-explorer__header-actions">
            <button
              type="button"
              className={buttonClassNames({
                variant: 'secondary',
                size: 'sm',
                icon: 'close',
                iconPosition: 'only',
              })}
              aria-label={closeLabel}
              onClick={onClose}
              {...cleanAttrs(closeAttributes)}
            >
              <Icon name="close" />
            </button>
          </div>
        ) : null}
      </header>

      {hasRegions || hasLayers ? (
        <div className={mapExplorerToolbarClassNames()}>
          {hasRegions ? (
            <div className="eevenkoto-map-explorer__group">
              {regionsLabel ? (
                <span className="eevenkoto-map-explorer__group-label">{regionsLabel}</span>
              ) : null}
              {regions !== undefined && regions !== null && regions !== false ? (
                <div className="eevenkoto-map-explorer__group-items">{regions}</div>
              ) : (
                <div
                  className="eevenkoto-map-explorer__group-items"
                  dangerouslySetInnerHTML={{ __html: regionsHtml ?? '' }}
                />
              )}
            </div>
          ) : null}
          {hasLayers ? (
            <div className="eevenkoto-map-explorer__group">
              {layersLabel ? (
                <span className="eevenkoto-map-explorer__group-label">{layersLabel}</span>
              ) : null}
              {layers !== undefined && layers !== null && layers !== false ? (
                <div className="eevenkoto-map-explorer__group-items">{layers}</div>
              ) : (
                <div
                  className="eevenkoto-map-explorer__group-items"
                  dangerouslySetInnerHTML={{ __html: layersHtml ?? '' }}
                />
              )}
            </div>
          ) : null}
        </div>
      ) : null}

      <div
        className={mapExplorerViewportClassNames()}
        data-zoom-tier={zoomTier}
        data-deep-zoom={deepZoom ? 'true' : 'false'}
        {...cleanAttrs(viewportAttributes)}
      >
        <div className={mapExplorerStageClassNames()} {...cleanAttrs(stageAttributes)}>
          {hasChildren ? (
            <div className="eevenkoto-map-explorer__map">{children}</div>
          ) : (
            <div
              className="eevenkoto-map-explorer__map"
              dangerouslySetInnerHTML={{ __html: svgHtml ?? '' }}
            />
          )}
          {hasPins ? (
            pins !== undefined && pins !== null && pins !== false ? (
              <div className="eevenkoto-map-explorer__pins">{pins}</div>
            ) : (
              <div
                className="eevenkoto-map-explorer__pins"
                dangerouslySetInnerHTML={{ __html: pinsHtml ?? '' }}
              />
            )
          ) : null}
        </div>

        {showZoomControls ? (
          <div className={mapExplorerControlsClassNames()}>
            <div
              className={mapExplorerZoomClassNames()}
              role="group"
              aria-label={`${zoomInLabel} / ${zoomOutLabel}`}
            >
              <button
                type="button"
                className={zoomBtnClass}
                aria-label={zoomInLabel}
                onClick={onZoomIn}
                {...cleanAttrs(zoomInAttributes)}
              >
                <Icon name="plus" />
              </button>
              <button
                type="button"
                className={zoomBtnClass}
                aria-label={zoomOutLabel}
                onClick={onZoomOut}
                {...cleanAttrs(zoomOutAttributes)}
              >
                <Icon name="minus" />
              </button>
              <button
                type="button"
                className={zoomBtnClass}
                aria-label={zoomResetLabel}
                onClick={onZoomReset}
                {...cleanAttrs(zoomResetAttributes)}
              >
                <Icon name="refresh" />
              </button>
            </div>
          </div>
        ) : null}

        {hasLegend ? (
          <button
            type="button"
            className={`${buttonClassNames({ variant: 'secondary', size: 'sm', icon: 'info' })} eevenkoto-map-explorer__legend-toggle`}
            aria-expanded={legendOpen ? 'true' : 'false'}
            aria-controls={legendId}
            onClick={onLegendToggle}
            {...cleanAttrs(legendToggleAttributes)}
          >
            <Icon name="info" />
            {legendLabel}
          </button>
        ) : null}

        {hasLegend ? (
          <section
            id={legendId}
            role="region"
            aria-label={legendLabel}
            className={`${panelClassNames({ surface: 'raised', density: 'compact' })} ${mapExplorerLegendClassNames()}`}
            hidden={!legendOpen}
            {...cleanAttrs(legendPanelAttributes)}
          >
            <div className={panelHeaderClassNames()}>
              <h3 className={panelTitleClassNames()}>{legendLabel}</h3>
            </div>
            {legend !== undefined && legend !== null && legend !== false ? (
              <div className={panelBodyClassNames()}>{legend}</div>
            ) : (
              <div
                className={panelBodyClassNames()}
                dangerouslySetInnerHTML={{ __html: legendHtml ?? '' }}
              />
            )}
          </section>
        ) : null}

        {hasScale ? (
          <div className={mapExplorerScaleClassNames()}>
            <div className="eevenkoto-map-explorer__scale-ticks">
              <span>0</span>
              <span
                className="eevenkoto-map-explorer__scale-label"
                {...cleanAttrs(scaleLabelAttributes)}
              >
                {scaleLabel ?? ''}
              </span>
            </div>
            <div
              className="eevenkoto-map-explorer__scale-bar"
              style={scaleBarStyle}
              aria-hidden="true"
              {...cleanAttrs(scaleBarAttributes)}
            />
          </div>
        ) : null}

        {hasDetail ? (
          detail !== undefined && detail !== null && detail !== false ? (
            <div
              className={mapExplorerDetailClassNames()}
              data-open={detailOpen ? 'true' : 'false'}
              hidden={!detailOpen}
              {...cleanAttrs(detailAttributes)}
            >
              {detail}
            </div>
          ) : (
            <div
              className={mapExplorerDetailClassNames()}
              data-open={detailOpen ? 'true' : 'false'}
              hidden={!detailOpen}
              dangerouslySetInnerHTML={{ __html: detailHtml ?? '' }}
              {...cleanAttrs(detailAttributes)}
            />
          )
        ) : null}
      </div>
    </>
  );

  if (mode === 'inline') {
    return (
      <section
        id={id}
        className={classes}
        aria-label={ariaLabel}
        aria-labelledby={ariaLabel ? undefined : titleId}
        {...rest}
      >
        {inner}
      </section>
    );
  }

  return (
    <dialog
      id={id}
      className={classes}
      open={open || undefined}
      data-open={open ? 'true' : 'false'}
      aria-label={ariaLabel}
      aria-labelledby={ariaLabel ? undefined : titleId}
      {...(rest as HTMLAttributes<HTMLDialogElement>)}
    >
      {inner}
    </dialog>
  );
};
