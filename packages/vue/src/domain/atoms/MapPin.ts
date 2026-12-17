import {
  formatMapCoord,
  getMapPinShapeGeometry,
  mapPinClassNames,
  mapPinGlyphClassNames,
  mapPinLabelClassNames,
  mapPinMarkerClassNames,
  mapPinPlateClassNames,
  mapPinSymbolClassNames,
  type IconName,
  type MapPinLabelDirection,
  type MapPinLabelVisibility,
  type MapPinPriority,
  type MapPinProps,
  type MapPinShape,
  type MapPinSize,
  type MapPinTone,
  type MapPinVariant,
} from '@eevenkoto/core';
import { defineComponent, h, type PropType } from 'vue';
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

export const MapPin = defineComponent({
  name: 'EevenkotoMapPin',
  props: {
    id: { type: String, default: undefined },
    label: { type: String, required: true },
    x: { type: [Number, String] as PropType<number | string>, default: undefined },
    y: { type: [Number, String] as PropType<number | string>, default: undefined },
    icon: { type: String as PropType<IconName>, default: undefined },
    symbol: { type: String, default: undefined },
    iconHtml: { type: String, default: undefined },
    shape: { type: String as PropType<MapPinShape>, default: 'scoop' },
    variant: { type: String as PropType<MapPinVariant>, default: 'solid' },
    dashed: { type: Boolean, default: false },
    tone: { type: String as PropType<MapPinTone>, default: 'default' },
    size: { type: String as PropType<MapPinSize>, default: 'md' },
    active: { type: Boolean, default: false },
    showLabel: { type: String as PropType<MapPinLabelVisibility>, default: 'hover' },
    labelDirection: { type: String as PropType<MapPinLabelDirection>, default: undefined },
    priority: { type: String as PropType<MapPinPriority>, default: undefined },
    pointer: { type: Boolean, default: false },
    interactive: { type: Boolean, default: true },
    disabled: { type: Boolean, default: false },
    accentColor: { type: String, default: undefined },
  },
  setup(props, { slots }) {
    return () => {
      const coordX = formatMapCoord(props.x);
      const coordY = formatMapCoord(props.y);
      const positioned = coordX !== undefined || coordY !== undefined;
      const shape = props.shape ?? 'scoop';
      const interactive = props.interactive !== false;

      const style: Record<string, string> = {};
      if (coordX !== undefined) style['--eevenkoto-map-pin-x'] = coordX;
      if (coordY !== undefined) style['--eevenkoto-map-pin-y'] = coordY;
      if (props.accentColor) style['--eevenkoto-map-pin-accent'] = props.accentColor;

      const geom = getMapPinShapeGeometry(shape);
      const plateNode = geom
        ? h(
            'svg',
            {
              class: mapPinPlateClassNames(),
              viewBox: geom.viewBox,
              'aria-hidden': 'true',
              focusable: 'false',
            },
            [
              h('path', { class: 'eevenkoto-map-pin__plate-ring', d: geom.outer }),
              h('path', { class: 'eevenkoto-map-pin__plate-halo', d: geom.outer }),
              h('path', { class: 'eevenkoto-map-pin__plate-body', d: geom.outer }),
              h('path', { class: 'eevenkoto-map-pin__plate-bezel', d: geom.inner }),
            ],
          )
        : null;

      const iconSlot = slots.icon?.() ?? slots.default?.();
      const omitDefaultGlyph = shape === 'dot' || shape === 'oval';
      const glyphChild = iconSlot?.length
        ? iconSlot
        : props.iconHtml !== undefined
          ? [h('span', { style: { display: 'contents' }, innerHTML: props.iconHtml })]
          : props.symbol
            ? [h('span', { class: mapPinSymbolClassNames() }, props.symbol)]
            : props.icon
              ? [h(Icon, { name: props.icon, size: props.size === 'sm' ? 'sm' : 'md' })]
              : omitDefaultGlyph
                ? null
                : [h(Icon, { name: 'pin', size: props.size === 'sm' ? 'sm' : 'md' })];

      const glyphNode = glyphChild
        ? h('span', { class: mapPinGlyphClassNames() }, glyphChild)
        : null;

      const tag = interactive ? 'button' : 'span';
      return h(
        tag,
        {
          type: interactive ? 'button' : undefined,
          id: props.id,
          class: mapPinClassNames({
            shape,
            variant: props.variant,
            dashed: props.dashed,
            tone: props.tone,
            size: props.size,
            active: props.active,
            showLabel: props.showLabel,
            pointer: props.pointer,
            interactive,
            positioned,
          }),
          role: interactive ? undefined : 'img',
          'aria-label': props.label,
          'aria-pressed': interactive ? (props.active ? 'true' : 'false') : undefined,
          'data-active': props.active ? 'true' : 'false',
          'data-label-dir': props.labelDirection,
          'data-priority': props.priority,
          disabled: interactive && props.disabled ? true : undefined,
          style: Object.keys(style).length > 0 ? style : undefined,
        },
        [
          h('span', { class: mapPinMarkerClassNames(), 'aria-hidden': 'true' }, [
            plateNode,
            glyphNode,
          ]),
          h('span', { class: mapPinLabelClassNames(), 'aria-hidden': 'true' }, props.label),
        ],
      );
    };
  },
});
