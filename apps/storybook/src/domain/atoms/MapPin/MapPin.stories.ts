import type { Meta, StoryObj } from '@storybook/html-vite';
import { expect } from 'storybook/test';
import '@eevenkoto/css/map-pin.css';
import { ICON_NAMES, MAP_PIN_SHAPES } from '@eevenkoto/core';
import { renderMapPin, type MapPinProps } from '@eevenkoto/html';
import { syncMapPin } from '@eevenkoto/html/dom';

const meta: Meta<MapPinProps> = {
  title: 'Domain/Atoms/MapPin',
  parameters: {
    docs: {
      description: {
        component:
          '1920s Art Deco / Baedeker cartographic marker with 14 category silhouettes (`scoop`, `chamfer`, `shield`, `octagon`, `hexagon`, `circle`, `double-circle`, `square`, `arch`, `triangle`, `diamond`, `oval`, `dot`, `route`), high-contrast canvas halo, engraved inner bezel, solid/light enamel variants, dashed subterranean border, 4 collision-free Playbill Stamp label directions (`data-label-dir`), semantic zoom tiering (`data-priority`), and immovable geographic coordinate anchor.',
      },
    },
  },
  argTypes: {
    id: { control: 'text' },
    label: { control: 'text' },
    x: { control: 'text' },
    y: { control: 'text' },
    icon: { control: 'select', options: [undefined, ...ICON_NAMES] },
    symbol: { control: 'text' },
    iconHtml: { control: 'text' },
    shape: { control: 'select', options: [...MAP_PIN_SHAPES] },
    variant: { control: 'radio', options: ['solid', 'light'] },
    dashed: { control: 'boolean' },
    tone: {
      control: 'select',
      options: ['default', 'accent', 'info', 'success', 'caution', 'critical', 'admin'],
    },
    size: { control: 'radio', options: ['sm', 'md'] },
    active: { control: 'boolean' },
    showLabel: { control: 'radio', options: ['hover', 'always', 'never'] },
    labelDirection: { control: 'radio', options: ['top', 'right', 'bottom', 'left'] },
    priority: { control: 'radio', options: [undefined, 'primary', 'secondary'] },
    pointer: { control: 'boolean' },
    interactive: { control: 'boolean' },
    disabled: { control: 'boolean' },
    accentColor: { control: 'color' },
    className: { control: 'text' },
    attributes: { control: 'object' },
  },
  args: {
    label: 'Kallion kirkko',
    icon: 'monogram',
    shape: 'scoop',
    variant: 'solid',
    dashed: false,
    tone: 'default',
    size: 'md',
    active: false,
    showLabel: 'always',
    labelDirection: 'top',
    pointer: false,
    interactive: true,
    disabled: false,
  },
  render: (args) =>
    `<div style="padding:5rem 2rem 2.5rem;display:flex;justify-content:center;background:var(--eevenkoto-color-surface-sunken)">${renderMapPin(args)}</div>`,
};

export default meta;
type Story = StoryObj<MapPinProps>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const pin = canvasElement.querySelector<HTMLButtonElement>('.eevenkoto-map-pin');
    expect(pin).not.toBeNull();
    expect(pin?.getAttribute('aria-pressed')).toBe('false');
    expect(pin?.getAttribute('aria-label')).toBe('Kallion kirkko');
    expect(pin?.querySelector('svg.eevenkoto-map-pin__plate')).not.toBeNull();
  },
};

export const ShapeCatalog: Story = {
  name: 'Category shape catalog (14 silhouettes)',
  render: () => {
    const tile = (title: string, metaText: string, pinHtml: string) =>
      `<div style="display:flex;flex-direction:column;align-items:center;gap:1rem;padding:1.6rem 1.2rem;background:var(--eevenkoto-color-surface-raised);border:1px solid var(--eevenkoto-color-boundary-subtle)">
        <div style="min-block-size:5rem;display:flex;align-items:center;justify-content:center">${pinHtml}</div>
        <div style="text-align:center">
          <div style="font-family:var(--eevenkoto-font-serif);font-size:var(--eevenkoto-font-size-body-sm);font-weight:700;color:var(--eevenkoto-color-content-primary)">${title}</div>
          <div style="font-size:var(--eevenkoto-font-size-caption);color:var(--eevenkoto-color-content-secondary)">${metaText}</div>
        </div>
      </div>`;

    return (
      `<div style="padding:2rem;display:grid;grid-template-columns:repeat(auto-fill,minmax(16.5rem,1fr));gap:1.2rem;background:var(--eevenkoto-color-surface-sunken)">` +
      tile(
        'Hallinto ja portit',
        'chamfer · admin',
        renderMapPin({ label: 'Raatihuone', shape: 'chamfer', icon: 'bank', tone: 'default' }),
      ) +
      tile(
        'Turva ja kaarti',
        'shield · guard',
        renderMapPin({ label: 'Kaartin kasarmi', shape: 'shield', icon: 'shield', tone: 'info' }),
      ) +
      tile(
        'Liikenne ja nousu',
        'octagon · transit',
        renderMapPin({ label: 'Nousutorni', shape: 'octagon', icon: 'train', tone: 'accent' }),
      ) +
      tile(
        'Raskas teollisuus',
        'hexagon · industry',
        renderMapPin({ label: 'Kaasulaitos', shape: 'hexagon', icon: 'industry', tone: 'caution' }),
      ) +
      tile(
        'Tekninen huolto',
        'double-circle · utility',
        renderMapPin({
          label: 'Pumppuasema',
          shape: 'double-circle',
          icon: 'water-pump',
          tone: 'info',
        }),
      ) +
      tile(
        'Kulttuuri ja historia',
        'circle · culture',
        renderMapPin({ label: 'Kallion teatteri', shape: 'circle', icon: 'mask', tone: 'admin' }),
      ) +
      tile(
        'Tiede ja opisto',
        'scoop · science',
        renderMapPin({
          label: 'Teknillinen opisto',
          shape: 'scoop',
          icon: 'drafting-compass',
          tone: 'success',
        }),
      ) +
      tile(
        'Terveys ja ensiapu',
        'square · light',
        renderMapPin({
          label: 'Ensiapuasema',
          shape: 'square',
          variant: 'light',
          icon: 'heartbeat',
          tone: 'critical',
        }),
      ) +
      tile(
        'Maanalainen ja rauniot',
        'arch · underground',
        renderMapPin({ label: 'Kalliosuoja', shape: 'arch', icon: 'gate', tone: 'accent' }),
      ) +
      tile(
        'Tunnelin suuaukko',
        'arch · dashed',
        renderMapPin({
          label: 'Alatorin tunneli',
          shape: 'arch',
          dashed: true,
          icon: 'door',
          tone: 'admin',
        }),
      ) +
      tile(
        'Konflikti ja vaarat',
        'triangle · conflict',
        renderMapPin({
          label: 'Rajaselkkaus',
          shape: 'triangle',
          icon: 'exclamation',
          tone: 'caution',
        }),
      ) +
      tile(
        'Kauppa ja palvelut',
        'diamond · commerce',
        renderMapPin({
          label: 'Hakaniemen halli',
          shape: 'diamond',
          icon: 'teacup',
          tone: 'accent',
        }),
      ) +
      tile(
        'Heittopalloareena',
        'oval · arena',
        renderMapPin({
          label: 'Eeven areena',
          shape: 'oval',
          icon: 'volleyball',
          tone: 'accent',
        }),
      ) +
      tile(
        'Siltapiste',
        'dot · waypoint',
        renderMapPin({ label: 'Pitkäsilta', shape: 'dot', tone: 'default' }),
      ) +
      tile(
        'Linjatunnuskilpi',
        'route · static (#235b96)',
        renderMapPin({
          label: 'Raitiolinja 4',
          shape: 'route',
          symbol: 'L4',
          accentColor: '#235b96',
          interactive: false,
          showLabel: 'never',
        }),
      ) +
      tile(
        'Seikkailunastat',
        'double-circle · 1 & II',
        `<div style="display:flex;gap:1.4rem;align-items:center">` +
          renderMapPin({
            label: 'Pelaajanasta 1',
            shape: 'double-circle',
            symbol: '1',
            tone: 'critical',
          }) +
          renderMapPin({
            label: 'PJ-nasta II',
            shape: 'double-circle',
            symbol: 'II',
            tone: 'admin',
          }) +
          `</div>`,
      ) +
      `</div>`
    );
  },
  play: async ({ canvasElement }) => {
    expect(canvasElement.querySelectorAll('.eevenkoto-map-pin').length).toBe(17);
    expect(canvasElement.querySelector('.eevenkoto-map-pin--shape-shield')).not.toBeNull();
    expect(canvasElement.querySelector('.eevenkoto-map-pin--dashed')).not.toBeNull();
    expect(canvasElement.querySelector('.eevenkoto-map-pin--light')).not.toBeNull();
    expect(canvasElement.querySelector('span.eevenkoto-map-pin--shape-route')).not.toBeNull();
  },
};

export const LabelDirectionsAndZoom: Story = {
  name: '4 label directions, zoom tiering & stable anchor',
  render: () =>
    `<div style="position:relative;block-size:26rem;background:var(--eevenkoto-color-surface-sunken);border:1px solid var(--eevenkoto-color-boundary-subtle)" data-zoom-tier="overview">` +
    renderMapPin({
      id: 'dir-top',
      label: 'Pohjoinen (top)',
      shape: 'circle',
      icon: 'monogram',
      tone: 'accent',
      x: '50%',
      y: '32%',
      priority: 'primary',
      labelDirection: 'top',
    }) +
    renderMapPin({
      id: 'dir-right',
      label: 'Itä (right)',
      shape: 'diamond',
      icon: 'teacup',
      tone: 'default',
      x: '58%',
      y: '50%',
      priority: 'primary',
      labelDirection: 'right',
    }) +
    renderMapPin({
      id: 'dir-bottom',
      label: 'Etelä (bottom)',
      shape: 'triangle',
      icon: 'exclamation',
      tone: 'caution',
      x: '50%',
      y: '68%',
      priority: 'primary',
      labelDirection: 'bottom',
    }) +
    renderMapPin({
      id: 'dir-left',
      label: 'Länsi (left)',
      shape: 'shield',
      icon: 'shield',
      tone: 'info',
      x: '42%',
      y: '50%',
      priority: 'primary',
      labelDirection: 'left',
    }) +
    renderMapPin({
      id: 'secondary-quiet',
      label: 'Sekundaarinen kohde',
      shape: 'arch',
      dashed: true,
      icon: 'door',
      tone: 'admin',
      x: '18%',
      y: '50%',
      priority: 'secondary',
      labelDirection: 'right',
    }) +
    `</div>`,
  play: async ({ canvasElement }) => {
    const topPin = canvasElement.querySelector<HTMLButtonElement>('#dir-top')!;
    const rightPin = canvasElement.querySelector<HTMLButtonElement>('#dir-right')!;
    const secondaryPin = canvasElement.querySelector<HTMLButtonElement>('#secondary-quiet')!;

    expect(topPin.getAttribute('data-label-dir')).toBe('top');
    expect(rightPin.getAttribute('data-label-dir')).toBe('right');
    expect(getComputedStyle(secondaryPin.querySelector('.eevenkoto-map-pin__label')!).opacity).toBe(
      '0',
    );

    // Geographic coordinate anchor must not drift when active/pressed
    const before = topPin.getBoundingClientRect();
    const cxBefore = before.left + before.width / 2;
    const cyBefore = before.top + before.height / 2;

    syncMapPin(topPin, { active: true });
    const after = topPin.getBoundingClientRect();
    const cxAfter = after.left + after.width / 2;
    const cyAfter = after.top + after.height / 2;

    expect(Math.abs(cxAfter - cxBefore)).toBeLessThan(0.5);
    expect(Math.abs(cyAfter - cyBefore)).toBeLessThan(0.5);
  },
};

export const Active: Story = {
  args: {
    label: 'Salakapakka Kultainen Saksofoni',
    shape: 'circle',
    icon: 'saxophone',
    tone: 'accent',
    active: true,
    showLabel: 'hover',
  },
  play: async ({ canvasElement }) => {
    const pin = canvasElement.querySelector<HTMLButtonElement>('.eevenkoto-map-pin');
    expect(pin?.getAttribute('aria-pressed')).toBe('true');
    expect(pin?.classList.contains('eevenkoto-map-pin--active')).toBe(true);
  },
};

export const SmallPointerAndDisabled: Story = {
  name: 'Small size, opt-in pointer stem & disabled',
  render: () =>
    `<div style="padding:5rem 2rem 2rem;display:flex;flex-wrap:wrap;gap:5rem;justify-content:center;align-items:flex-end;background:var(--eevenkoto-color-surface-sunken)">` +
    renderMapPin({
      label: 'Pysäkki',
      shape: 'octagon',
      symbol: 'A',
      size: 'sm',
      showLabel: 'always',
    }) +
    renderMapPin({
      label: 'Kärkinasta',
      shape: 'scoop',
      icon: 'pin',
      tone: 'accent',
      pointer: true,
      showLabel: 'always',
    }) +
    renderMapPin({
      label: 'Suljettu kohde',
      shape: 'chamfer',
      icon: 'lock',
      disabled: true,
      showLabel: 'always',
    }) +
    `</div>`,
};
