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
  type MapRailVariant,
} from '@eevenkoto/core';
import { defineComponent, h, type PropType, type VNodeChild } from 'vue';
import { Icon } from '../../core/atoms/Icon';

export type { MapRailProps, MapRailVariant };

const cleanAttrs = (attrs?: MapAttributes): Record<string, string | boolean> => {
  const out: Record<string, string | boolean> = {};
  for (const [k, v] of Object.entries(attrs ?? {})) {
    if (v !== undefined && v !== false) out[k] = v;
  }
  return out;
};

export const MapRail = defineComponent({
  name: 'EevenkotoMapRail',
  props: {
    id: { type: String, default: undefined },
    label: { type: String, default: 'Map navigation' },
    title: { type: String, default: undefined },
    activeLabel: { type: String, default: undefined },
    activeName: { type: String, default: undefined },
    variant: { type: String as PropType<MapRailVariant>, default: 'rail' },
    visible: { type: Boolean, default: false },
    openLabel: { type: String, default: 'Open map' },
    svgHtml: { type: String, default: undefined },
    actionsHtml: { type: String, default: undefined },
    footerHtml: { type: String, default: undefined },
    triggerAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    activeLabelAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    activeNameAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
  },
  emits: ['open'],
  setup(props, { slots, emit }) {
    return () => {
      const slot = slots.default?.();
      const actionsSlot = slots.actions?.();
      const footerSlot = slots.footer?.();

      const hasActiveLabel = Boolean(props.activeLabel || props.activeLabelAttributes);
      const hasRailActiveName = Boolean(props.activeName || props.activeNameAttributes);
      const labelAttrs = cleanAttrs(props.activeLabelAttributes);
      const nameAttrs = cleanAttrs(props.activeNameAttributes);
      const triggerAttrs = cleanAttrs(props.triggerAttributes);

      const children: VNodeChild[] = [];

      if (props.variant !== 'floating') {
        const cardParts: VNodeChild[] = [];
        if (props.title) {
          cardParts.push(
            h('div', { class: 'eevenkoto-map-rail__header' }, [
              h('p', { class: 'eevenkoto-map-rail__title' }, props.title),
            ]),
          );
        }
        if (hasActiveLabel || hasRailActiveName) {
          cardParts.push(
            h('div', { class: 'eevenkoto-map-rail__status' }, [
              h('span', { class: 'eevenkoto-map-rail__pip', 'aria-hidden': 'true' }),
              h('div', { class: 'eevenkoto-map-rail__status-copy' }, [
                hasActiveLabel
                  ? h(
                      'span',
                      { class: mapRailActiveLabelClassNames(), ...labelAttrs },
                      props.activeLabel ?? '',
                    )
                  : null,
                hasRailActiveName
                  ? h(
                      'span',
                      { class: mapRailActiveNameClassNames(), ...nameAttrs },
                      props.activeName ?? '',
                    )
                  : null,
              ]),
            ]),
          );
        }
        if (slot?.length) {
          cardParts.push(h('div', { class: mapRailViewportClassNames() }, slot));
        } else if (props.svgHtml !== undefined) {
          cardParts.push(
            h('div', { class: mapRailViewportClassNames(), innerHTML: props.svgHtml }),
          );
        }
        if (actionsSlot?.length) {
          cardParts.push(h('div', { class: 'eevenkoto-map-rail__actions' }, actionsSlot));
        } else if (props.actionsHtml) {
          cardParts.push(
            h('div', { class: 'eevenkoto-map-rail__actions', innerHTML: props.actionsHtml }),
          );
        }
        if (footerSlot?.length) {
          cardParts.push(h('div', { class: 'eevenkoto-map-rail__footer' }, footerSlot));
        } else if (props.footerHtml) {
          cardParts.push(
            h('div', { class: 'eevenkoto-map-rail__footer', innerHTML: props.footerHtml }),
          );
        }
        children.push(h('div', { class: mapRailCardClassNames() }, cardParts));
      }

      if (props.variant !== 'rail') {
        children.push(
          h('div', { class: mapRailFloatingClassNames() }, [
            h(
              'button',
              {
                type: 'button',
                class: mapRailTriggerClassNames(),
                'data-visible': props.visible ? 'true' : 'false',
                onClick: () => emit('open'),
                ...triggerAttrs,
              },
              [
                h('span', { class: 'eevenkoto-map-rail__trigger-stub', 'aria-hidden': 'true' }, [
                  h(Icon, { name: 'pin', size: 'sm' }),
                ]),
                h('span', { class: 'eevenkoto-map-rail__trigger-body' }, [
                  hasActiveLabel
                    ? h(
                        'span',
                        { class: mapRailActiveLabelClassNames(), ...labelAttrs },
                        props.activeLabel ?? '',
                      )
                    : null,
                  h(
                    'span',
                    { class: mapRailActiveNameClassNames(), ...nameAttrs },
                    props.activeName || props.openLabel,
                  ),
                ]),
                h('span', { class: 'eevenkoto-map-rail__trigger-cue', 'aria-hidden': 'true' }, [
                  h(Icon, { name: 'arrow-right', size: 'sm' }),
                ]),
              ],
            ),
          ]),
        );
      }

      return h(
        'nav',
        {
          id: props.id,
          class: mapRailClassNames({ variant: props.variant, visible: props.visible }),
          'aria-label': props.label,
          'data-visible': props.variant !== 'rail' ? (props.visible ? 'true' : 'false') : undefined,
        },
        children,
      );
    };
  },
});
