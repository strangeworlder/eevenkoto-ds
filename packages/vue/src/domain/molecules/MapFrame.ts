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
import { defineComponent, h, type VNodeChild } from 'vue';

export type { MapFrameProps };

export const MapFrame = defineComponent({
  name: 'EevenkotoMapFrame',
  props: {
    id: { type: String, default: undefined },
    title: { type: String, default: undefined },
    scale: { type: String, default: undefined },
    svgHtml: { type: String, default: undefined },
    src: { type: String, default: undefined },
    alt: { type: String, default: undefined },
    caption: { type: String, default: undefined },
    captionHtml: { type: String, default: undefined },
    actionsHtml: { type: String, default: undefined },
    insetHtml: { type: String, default: undefined },
    footerHtml: { type: String, default: undefined },
    interactive: { type: Boolean, default: false },
  },
  setup(props, { slots }) {
    return () => {
      const slot = slots.default?.();
      const actionsSlot = slots.actions?.();
      const insetSlot = slots.inset?.();
      const footerSlot = slots.footer?.();

      const hasMeta = Boolean(props.title || props.scale);
      const hasActions = Boolean(actionsSlot?.length || props.actionsHtml);
      const header =
        hasMeta || hasActions
          ? h('div', { class: mapFrameHeaderClassNames() }, [
              hasMeta
                ? h('div', { class: mapFrameHeaderMetaClassNames() }, [
                    props.title
                      ? h('span', { class: 'eevenkoto-map-frame__title' }, props.title)
                      : null,
                    props.scale
                      ? h('span', { class: 'eevenkoto-map-frame__scale' }, props.scale)
                      : null,
                  ])
                : null,
              hasActions
                ? actionsSlot?.length
                  ? h('div', { class: mapFrameActionsClassNames() }, actionsSlot)
                  : h('div', {
                      class: mapFrameActionsClassNames(),
                      innerHTML: props.actionsHtml,
                    })
                : null,
            ])
          : null;

      const viewportChildren: VNodeChild[] = [];
      if (slot?.length) {
        viewportChildren.push(slot);
      } else if (props.svgHtml !== undefined) {
        viewportChildren.push(
          h('div', { style: { display: 'contents' }, innerHTML: props.svgHtml }),
        );
      } else if (props.src) {
        viewportChildren.push(h('img', { src: props.src, alt: props.alt ?? '' }));
      }
      if (insetSlot?.length) {
        viewportChildren.push(h('div', { class: mapFrameInsetClassNames() }, insetSlot));
      } else if (props.insetHtml) {
        viewportChildren.push(
          h('div', { class: mapFrameInsetClassNames(), innerHTML: props.insetHtml }),
        );
      }
      const viewport = h('div', { class: mapFrameViewportClassNames() }, viewportChildren);

      const footer = footerSlot?.length
        ? h('div', { class: mapFrameFooterClassNames() }, footerSlot)
        : props.footerHtml
          ? h('div', { class: mapFrameFooterClassNames(), innerHTML: props.footerHtml })
          : null;

      const capProps = { class: mapFrameCaptionClassNames() };
      const caption =
        props.captionHtml !== undefined
          ? props.captionHtml
            ? h('figcaption', { ...capProps, innerHTML: props.captionHtml })
            : null
          : props.caption
            ? h('figcaption', capProps, props.caption)
            : null;

      return h(
        'figure',
        { id: props.id, class: mapFrameClassNames({ interactive: props.interactive }) },
        [header, viewport, footer, caption],
      );
    };
  },
});
