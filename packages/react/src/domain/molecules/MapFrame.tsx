import {
  mapFrameActionsClassNames,
  mapFrameCaptionClassNames,
  mapFrameClassNames,
  mapFrameFooterClassNames,
  mapFrameHeaderClassNames,
  mapFrameHeaderMetaClassNames,
  mapFrameInsetClassNames,
  mapFrameViewportClassNames,
  type MapFrameProps,
} from '@eevenkoto/core';
import type { HTMLAttributes, ReactElement, ReactNode } from 'react';

export type { MapFrameProps };

export type MapFrameComponentProps = Omit<HTMLAttributes<HTMLElement>, 'title' | 'children'> &
  MapFrameProps & {
    /** Inline SVG / media node. Takes precedence over `svgHtml` and `src`. */
    children?: ReactNode;
    /** Trailing header actions node. Takes precedence over `actionsHtml`. */
    actions?: ReactNode;
    /** Viewport corner inset node. Takes precedence over `insetHtml`. */
    inset?: ReactNode;
    /** Footer strip node. Takes precedence over `footerHtml`. */
    footer?: ReactNode;
  };

export const MapFrame = ({
  id,
  title,
  scale,
  svgHtml,
  src,
  alt,
  caption,
  captionHtml,
  actionsHtml,
  insetHtml,
  footerHtml,
  interactive,
  className,
  children,
  actions,
  inset,
  footer,
  ...rest
}: MapFrameComponentProps): ReactElement => {
  const classes = [mapFrameClassNames({ interactive }), className].filter(Boolean).join(' ');
  const hasChildren = children !== undefined && children !== null && children !== false;
  const hasActions =
    (actions !== undefined && actions !== null && actions !== false) || Boolean(actionsHtml);
  const hasMeta = Boolean(title || scale);
  const hasInset =
    (inset !== undefined && inset !== null && inset !== false) || Boolean(insetHtml);
  const hasFooter =
    (footer !== undefined && footer !== null && footer !== false) || Boolean(footerHtml);
  const hasCaption = captionHtml !== undefined ? Boolean(captionHtml) : Boolean(caption);

  return (
    <figure id={id} className={classes} {...rest}>
      {hasMeta || hasActions ? (
        <div className={mapFrameHeaderClassNames()}>
          {hasMeta ? (
            <div className={mapFrameHeaderMetaClassNames()}>
              {title ? <span className="eevenkoto-map-frame__title">{title}</span> : null}
              {scale ? <span className="eevenkoto-map-frame__scale">{scale}</span> : null}
            </div>
          ) : null}
          {hasActions ? (
            actions !== undefined && actions !== null && actions !== false ? (
              <div className={mapFrameActionsClassNames()}>{actions}</div>
            ) : (
              <div
                className={mapFrameActionsClassNames()}
                dangerouslySetInnerHTML={{ __html: actionsHtml ?? '' }}
              />
            )
          ) : null}
        </div>
      ) : null}
      <div className={mapFrameViewportClassNames()}>
        {hasChildren ? (
          children
        ) : svgHtml !== undefined ? (
          <div style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: svgHtml }} />
        ) : src ? (
          <img src={src} alt={alt ?? ''} />
        ) : null}
        {hasInset ? (
          inset !== undefined && inset !== null && inset !== false ? (
            <div className={mapFrameInsetClassNames()}>{inset}</div>
          ) : (
            <div
              className={mapFrameInsetClassNames()}
              dangerouslySetInnerHTML={{ __html: insetHtml ?? '' }}
            />
          )
        ) : null}
      </div>
      {hasFooter ? (
        footer !== undefined && footer !== null && footer !== false ? (
          <div className={mapFrameFooterClassNames()}>{footer}</div>
        ) : (
          <div
            className={mapFrameFooterClassNames()}
            dangerouslySetInnerHTML={{ __html: footerHtml ?? '' }}
          />
        )
      ) : null}
      {hasCaption ? (
        captionHtml !== undefined ? (
          <figcaption
            className={mapFrameCaptionClassNames()}
            dangerouslySetInnerHTML={{ __html: captionHtml }}
          />
        ) : (
          <figcaption className={mapFrameCaptionClassNames()}>{caption}</figcaption>
        )
      ) : null}
    </figure>
  );
};
