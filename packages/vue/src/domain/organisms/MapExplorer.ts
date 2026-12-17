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
  type MapExplorerMode,
  type MapExplorerProps,
  type MapZoomTier,
} from '@eevenkoto/core';
import { defineComponent, h, type PropType, type VNodeChild } from 'vue';
import { Icon } from '../../core/atoms/Icon';

export type { MapExplorerProps, MapExplorerMode, MapZoomTier };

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

export const MapExplorer = defineComponent({
  name: 'EevenkotoMapExplorer',
  props: {
    id: { type: String, default: undefined },
    title: { type: String, required: true },
    subtitle: { type: String, default: undefined },
    ariaLabel: { type: String, default: undefined },
    mode: { type: String as PropType<MapExplorerMode>, default: 'dialog' },
    open: { type: Boolean, default: false },
    closeLabel: { type: String, default: 'Close map' },
    showZoomControls: { type: Boolean, default: true },
    zoomInLabel: { type: String, default: 'Zoom in' },
    zoomOutLabel: { type: String, default: 'Zoom out' },
    zoomResetLabel: { type: String, default: 'Reset map view' },
    scaleLabel: { type: String, default: undefined },
    scaleBarWidth: { type: String, default: undefined },
    legendLabel: { type: String, default: 'Legend' },
    legendOpen: { type: Boolean, default: false },
    detailOpen: { type: Boolean, default: false },
    zoomTier: { type: String as PropType<MapZoomTier>, default: 'overview' },
    deepZoom: { type: Boolean, default: false },
    regionsLabel: { type: String, default: undefined },
    layersLabel: { type: String, default: undefined },
    svgHtml: { type: String, default: undefined },
    pinsHtml: { type: String, default: undefined },
    regionsHtml: { type: String, default: undefined },
    layersHtml: { type: String, default: undefined },
    legendHtml: { type: String, default: undefined },
    detailHtml: { type: String, default: undefined },
    closeAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    viewportAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    stageAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    zoomInAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    zoomOutAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    zoomResetAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    scaleBarAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    scaleLabelAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    legendToggleAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    legendPanelAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
    detailAttributes: { type: Object as PropType<MapAttributes>, default: undefined },
  },
  emits: ['close', 'zoomIn', 'zoomOut', 'zoomReset', 'legendToggle'],
  setup(props, { slots, emit }) {
    return () => {
      const baseId = props.id ?? `map-explorer-${slugify(props.title)}`;
      const titleId = `${baseId}-title`;
      const legendId = `${baseId}-legend`;

      const mapSlot = slots.default?.();
      const pinsSlot = slots.pins?.();
      const regionsSlot = slots.regions?.();
      const layersSlot = slots.layers?.();
      const legendSlot = slots.legend?.();
      const detailSlot = slots.detail?.();

      const hasPins = Boolean(pinsSlot?.length || props.pinsHtml);
      const hasRegions = Boolean(regionsSlot?.length || props.regionsHtml);
      const hasLayers = Boolean(layersSlot?.length || props.layersHtml);
      const hasLegend = Boolean(legendSlot?.length || props.legendHtml || props.legendPanelAttributes);
      const hasDetail = Boolean(
        detailSlot?.length || props.detailHtml !== undefined || props.detailAttributes,
      );
      const hasScale = Boolean(
        props.scaleLabel !== undefined || props.scaleBarAttributes || props.scaleLabelAttributes,
      );

      const zoomBtnClass = buttonClassNames({
        variant: 'secondary',
        size: 'sm',
        icon: 'plus',
        iconPosition: 'only',
      });

      const header = h('header', { class: mapExplorerHeaderClassNames() }, [
        h('div', { class: 'eevenkoto-map-explorer__title-group' }, [
          h('span', { class: 'eevenkoto-map-explorer__emblem', 'aria-hidden': 'true' }, [
            h(Icon, { name: 'pin', size: 'lg' }),
          ]),
          h('div', { class: 'eevenkoto-map-explorer__title-stack' }, [
            h('h2', { id: titleId, class: 'eevenkoto-map-explorer__title' }, props.title),
            props.subtitle
              ? h('p', { class: 'eevenkoto-map-explorer__subtitle' }, props.subtitle)
              : null,
          ]),
        ]),
        props.mode === 'dialog'
          ? h('div', { class: 'eevenkoto-map-explorer__header-actions' }, [
              h(
                'button',
                {
                  type: 'button',
                  class: buttonClassNames({
                    variant: 'secondary',
                    size: 'sm',
                    icon: 'close',
                    iconPosition: 'only',
                  }),
                  'aria-label': props.closeLabel,
                  onClick: () => emit('close'),
                  ...cleanAttrs(props.closeAttributes),
                },
                [h(Icon, { name: 'close' })],
              ),
            ])
          : null,
      ]);

      const toolbarGroups: VNodeChild[] = [];
      if (hasRegions) {
        toolbarGroups.push(
          h('div', { class: 'eevenkoto-map-explorer__group' }, [
            props.regionsLabel
              ? h('span', { class: 'eevenkoto-map-explorer__group-label' }, props.regionsLabel)
              : null,
            regionsSlot?.length
              ? h('div', { class: 'eevenkoto-map-explorer__group-items' }, regionsSlot)
              : h('div', {
                  class: 'eevenkoto-map-explorer__group-items',
                  innerHTML: props.regionsHtml,
                }),
          ]),
        );
      }
      if (hasLayers) {
        toolbarGroups.push(
          h('div', { class: 'eevenkoto-map-explorer__group' }, [
            props.layersLabel
              ? h('span', { class: 'eevenkoto-map-explorer__group-label' }, props.layersLabel)
              : null,
            layersSlot?.length
              ? h('div', { class: 'eevenkoto-map-explorer__group-items' }, layersSlot)
              : h('div', {
                  class: 'eevenkoto-map-explorer__group-items',
                  innerHTML: props.layersHtml,
                }),
          ]),
        );
      }
      const toolbar =
        toolbarGroups.length > 0
          ? h('div', { class: mapExplorerToolbarClassNames() }, toolbarGroups)
          : null;

      const stage = h(
        'div',
        { class: mapExplorerStageClassNames(), ...cleanAttrs(props.stageAttributes) },
        [
          mapSlot?.length
            ? h('div', { class: 'eevenkoto-map-explorer__map' }, mapSlot)
            : h('div', { class: 'eevenkoto-map-explorer__map', innerHTML: props.svgHtml ?? '' }),
          hasPins
            ? pinsSlot?.length
              ? h('div', { class: 'eevenkoto-map-explorer__pins' }, pinsSlot)
              : h('div', { class: 'eevenkoto-map-explorer__pins', innerHTML: props.pinsHtml })
            : null,
        ],
      );

      const controls = props.showZoomControls
        ? h('div', { class: mapExplorerControlsClassNames() }, [
            h(
              'div',
              {
                class: mapExplorerZoomClassNames(),
                role: 'group',
                'aria-label': `${props.zoomInLabel} / ${props.zoomOutLabel}`,
              },
              [
                h(
                  'button',
                  {
                    type: 'button',
                    class: zoomBtnClass,
                    'aria-label': props.zoomInLabel,
                    onClick: () => emit('zoomIn'),
                    ...cleanAttrs(props.zoomInAttributes),
                  },
                  [h(Icon, { name: 'plus' })],
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    class: zoomBtnClass,
                    'aria-label': props.zoomOutLabel,
                    onClick: () => emit('zoomOut'),
                    ...cleanAttrs(props.zoomOutAttributes),
                  },
                  [h(Icon, { name: 'minus' })],
                ),
                h(
                  'button',
                  {
                    type: 'button',
                    class: zoomBtnClass,
                    'aria-label': props.zoomResetLabel,
                    onClick: () => emit('zoomReset'),
                    ...cleanAttrs(props.zoomResetAttributes),
                  },
                  [h(Icon, { name: 'refresh' })],
                ),
              ],
            ),
          ])
        : null;

      const legendToggle = hasLegend
        ? h(
            'button',
            {
              type: 'button',
              class: `${buttonClassNames({ variant: 'secondary', size: 'sm', icon: 'info' })} eevenkoto-map-explorer__legend-toggle`,
              'aria-expanded': props.legendOpen ? 'true' : 'false',
              'aria-controls': legendId,
              onClick: () => emit('legendToggle'),
              ...cleanAttrs(props.legendToggleAttributes),
            },
            [h(Icon, { name: 'info' }), props.legendLabel],
          )
        : null;

      const legendPanel = hasLegend
        ? h(
            'section',
            {
              id: legendId,
              role: 'region',
              'aria-label': props.legendLabel,
              class: `${panelClassNames({ surface: 'raised', density: 'compact' })} ${mapExplorerLegendClassNames()}`,
              hidden: !props.legendOpen || undefined,
              ...cleanAttrs(props.legendPanelAttributes),
            },
            [
              h('div', { class: panelHeaderClassNames() }, [
                h('h3', { class: panelTitleClassNames() }, props.legendLabel),
              ]),
              legendSlot?.length
                ? h('div', { class: panelBodyClassNames() }, legendSlot)
                : h('div', { class: panelBodyClassNames(), innerHTML: props.legendHtml ?? '' }),
            ],
          )
        : null;

      const scale = hasScale
        ? h('div', { class: mapExplorerScaleClassNames() }, [
            h('div', { class: 'eevenkoto-map-explorer__scale-ticks' }, [
              h('span', '0'),
              h(
                'span',
                {
                  class: 'eevenkoto-map-explorer__scale-label',
                  ...cleanAttrs(props.scaleLabelAttributes),
                },
                props.scaleLabel ?? '',
              ),
            ]),
            h('div', {
              class: 'eevenkoto-map-explorer__scale-bar',
              style: props.scaleBarWidth
                ? { '--eevenkoto-map-scale-bar-width': props.scaleBarWidth }
                : undefined,
              'aria-hidden': 'true',
              ...cleanAttrs(props.scaleBarAttributes),
            }),
          ])
        : null;

      const detail = hasDetail
        ? detailSlot?.length
          ? h(
              'div',
              {
                class: mapExplorerDetailClassNames(),
                'data-open': props.detailOpen ? 'true' : 'false',
                hidden: !props.detailOpen || undefined,
                ...cleanAttrs(props.detailAttributes),
              },
              detailSlot,
            )
          : h('div', {
              class: mapExplorerDetailClassNames(),
              'data-open': props.detailOpen ? 'true' : 'false',
              hidden: !props.detailOpen || undefined,
              innerHTML: props.detailHtml ?? '',
              ...cleanAttrs(props.detailAttributes),
            })
        : null;

      const viewport = h(
        'div',
        {
          class: mapExplorerViewportClassNames(),
          'data-zoom-tier': props.zoomTier,
          'data-deep-zoom': props.deepZoom ? 'true' : 'false',
          ...cleanAttrs(props.viewportAttributes),
        },
        [stage, controls, legendToggle, legendPanel, scale, detail],
      );

      const tag = props.mode === 'inline' ? 'section' : 'dialog';
      return h(
        tag,
        {
          id: props.id,
          class: mapExplorerClassNames({ mode: props.mode, open: props.open }),
          open: props.mode === 'dialog' && props.open ? true : undefined,
          'data-open': props.mode === 'dialog' ? (props.open ? 'true' : 'false') : undefined,
          'aria-label': props.ariaLabel,
          'aria-labelledby': props.ariaLabel ? undefined : titleId,
        },
        [header, toolbar, viewport],
      );
    };
  },
});
