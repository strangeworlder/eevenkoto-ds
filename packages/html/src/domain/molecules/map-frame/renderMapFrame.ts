import {
  mapFrameActionsClassNames,
  mapFrameCaptionClassNames,
  mapFrameClassNames,
  mapFrameFooterClassNames,
  mapFrameHeaderClassNames,
  mapFrameHeaderMetaClassNames,
  mapFrameInsetClassNames,
  mapFrameViewportClassNames,
  type MapAttributes,
  type MapFrameProps as CoreMapFrameProps,
} from '@eevenkoto/core';
import { escapeHtml, sanitizeInlineHtml } from '../../../utils/html';
import template from './MapFrame.html';

export type MapFrameProps = CoreMapFrameProps & {
  /** Additional CSS class names on `<figure>`. */
  className?: string;
  /** Optional HTML/data/ARIA attributes forwarded onto `<figure>`. */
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

export const renderMapFrame = (args: MapFrameProps): string => {
  const hasMeta = Boolean(args.title || args.scale);
  const hasActions = Boolean(args.actionsHtml);
  const headerMeta = hasMeta
    ? `<div class="${mapFrameHeaderMetaClassNames()}">${
        args.title ? `<span class="eevenkoto-map-frame__title">${escapeHtml(args.title)}</span>` : ''
      }${args.scale ? `<span class="eevenkoto-map-frame__scale">${escapeHtml(args.scale)}</span>` : ''}</div>`
    : '';
  const headerActions = hasActions
    ? `<div class="${mapFrameActionsClassNames()}">${args.actionsHtml}</div>`
    : '';
  const header =
    hasMeta || hasActions
      ? `<div class="${mapFrameHeaderClassNames()}">${headerMeta}${headerActions}</div>`
      : '';

  const media =
    args.svgHtml !== undefined
      ? args.svgHtml
      : args.src
        ? `<img src="${escapeHtml(args.src)}" alt="${escapeHtml(args.alt ?? '')}" />`
        : '';
  const inset = args.insetHtml
    ? `<div class="${mapFrameInsetClassNames()}">${args.insetHtml}</div>`
    : '';
  const viewport = `<div class="${mapFrameViewportClassNames()}">${media}${inset}</div>`;

  const footer = args.footerHtml
    ? `<div class="${mapFrameFooterClassNames()}">${args.footerHtml}</div>`
    : '';

  const captionInner =
    args.captionHtml !== undefined
      ? sanitizeInlineHtml(args.captionHtml)
      : escapeHtml(args.caption ?? '');
  const caption = captionInner
    ? `<figcaption class="${mapFrameCaptionClassNames()}">${captionInner}</figcaption>`
    : '';

  const className = [mapFrameClassNames({ interactive: args.interactive }), args.className]
    .filter(Boolean)
    .join(' ');
  const attrs = `${args.id ? ` id="${escapeHtml(args.id)}"` : ''}${renderAttrs(args.attributes)}`;

  return template
    .replace('{{attrs}}', attrs)
    .replace('{{className}}', className)
    .replace('{{content}}', () => `${header}${viewport}${footer}${caption}`);
};
