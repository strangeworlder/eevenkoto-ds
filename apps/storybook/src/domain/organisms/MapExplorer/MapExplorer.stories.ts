import type { Meta, StoryObj } from '@storybook/html-vite';
import { expect, userEvent } from 'storybook/test';
import '@eevenkoto/css/map-explorer.css';
import '@eevenkoto/css/map-pin.css';
import '@eevenkoto/css/chip.css';
import '@eevenkoto/css/badge.css';
import '@eevenkoto/css/link-button.css';
import '@eevenkoto/css/entity-preview.css';
import '@eevenkoto/css/list.css';
import '@eevenkoto/css/swatch.css';
import {
  renderBadge,
  renderButton,
  renderChip,
  renderEntityPreview,
  renderList,
  renderMapExplorer,
  renderMapPin,
  type MapExplorerProps,
} from '@eevenkoto/html';
import { syncMapPin, syncMapScaleBar, syncMapStage } from '@eevenkoto/html/dom';
import { kallioDistrictSvg } from './specimenMap';

const samplePins =
  renderMapPin({
    id: 'pin-kirkko',
    label: 'Kallion kirkko',
    shape: 'circle',
    icon: 'monogram',
    tone: 'accent',
    x: '49.2%',
    y: '31%',
    active: true,
    priority: 'primary',
    labelDirection: 'top',
    attributes: { 'data-pin-id': 'kirkko' },
  }) +
  renderMapPin({
    id: 'pin-halli',
    label: 'Hakaniemen kauppahalli',
    shape: 'diamond',
    icon: 'teacup',
    tone: 'default',
    x: '56%',
    y: '72%',
    priority: 'primary',
    labelDirection: 'right',
    attributes: { 'data-pin-id': 'halli' },
  }) +
  renderMapPin({
    id: 'pin-saksofoni',
    label: 'Salakapakka Kultainen Saksofoni',
    shape: 'arch',
    dashed: true,
    icon: 'saxophone',
    tone: 'admin',
    x: '31%',
    y: '53%',
    priority: 'secondary',
    labelDirection: 'left',
    attributes: { 'data-pin-id': 'saksofoni' },
  }) +
  renderMapPin({
    id: 'pin-opisto',
    label: 'Kallion opisto',
    shape: 'scoop',
    icon: 'drafting-compass',
    tone: 'success',
    x: '68%',
    y: '24%',
    priority: 'secondary',
    labelDirection: 'top',
    attributes: { 'data-pin-id': 'opisto' },
  }) +
  renderMapPin({
    id: 'pin-linja-4',
    label: 'Raitiolinja 4',
    shape: 'route',
    symbol: 'L4',
    accentColor: '#235b96',
    interactive: false,
    showLabel: 'never',
    x: '73%',
    y: '43%',
  }) +
  renderMapPin({
    id: 'pin-ensiapu',
    label: 'Siltasaaren ensiapu',
    shape: 'square',
    variant: 'light',
    icon: 'heartbeat',
    tone: 'critical',
    x: '34%',
    y: '29%',
    priority: 'secondary',
    labelDirection: 'left',
    attributes: { 'data-pin-id': 'ensiapu' },
  }) +
  renderMapPin({
    id: 'pin-silta',
    label: 'Pitkäsilta',
    shape: 'triangle',
    icon: 'exclamation',
    tone: 'caution',
    x: '42.6%',
    y: '85%',
    priority: 'secondary',
    labelDirection: 'left',
    attributes: { 'data-pin-id': 'silta' },
  }) +
  renderMapPin({
    id: 'pin-seikkailu',
    label: 'Seikkailupiste II',
    shape: 'double-circle',
    symbol: 'II',
    tone: 'critical',
    x: '61%',
    y: '53%',
    priority: 'secondary',
    labelDirection: 'right',
    attributes: { 'data-pin-id': 'seikkailu' },
  });

const sampleRegions =
  renderChip({ label: 'Koko alue', size: 'sm', selected: true }) +
  renderChip({ label: 'Linjat', size: 'sm' }) +
  renderChip({ label: 'Torkkelinmäki', size: 'sm' }) +
  renderChip({ label: 'Harju', size: 'sm' }) +
  renderChip({ label: 'Siltasaari', size: 'sm' });

const sampleLayers =
  renderChip({ label: 'Osa-alueet', size: 'sm', selected: true }) +
  renderChip({ label: 'Raitiolinjat', size: 'sm', selected: true }) +
  renderChip({ label: 'Maamerkit', size: 'sm', selected: true });

const sampleLegend = renderList({
  items: [
    { text: 'Osa-alueen rajat ja aktiivinen korostus', swatchColor: '#b0862b' },
    { text: 'Linja 4 (safiirinsininen & kulta)', swatchColor: '#235b96' },
    { text: 'Kauppa (salmiakki) · Kulttuuri (ympyrä) · Maanalainen (katkokaari)', swatchColor: '#6d397a' },
  ],
});

const sampleDetail = renderEntityPreview({
  title: 'Kallion kirkko',
  badge: { label: 'Maamerkki · Torkkelinmäki', intent: 'neutral', dot: true },
  body: 'Lars Sonckin suunnittelema graniittikirkko kohoaa Kallion harjulta ja näkyy koko Kruununvuorenselälle. Sen tornista tarkkaillaan kaupungin öisiä kulkijoita.',
  footerLink: { label: 'Siirry lukuun', href: '#torkkelinmaki', variant: 'secondary', size: 'sm', icon: 'arrow-right', iconPosition: 'right' },
});

const meta: Meta<MapExplorerProps> = {
  title: 'Domain/Organisms/MapExplorer',
  parameters: {
    docs: {
      description: {
        component:
          '1920s Cartographer\'s Light-Table / Brass-Trimmed Atlas Folio organism. Supports native `<dialog>` lightbox (`mode="dialog"`) and embedded workbench (`mode="inline"`) with categorized Regions | Layers ribbon, optical corner registration ticks, unified vertical surveyor zoom bar, 4-segment alternating lithograph scale bar, collapsible Panel legend, and responsive Calling Card detail dock.',
      },
    },
  },
  argTypes: {
    id: { control: 'text' },
    title: { control: 'text' },
    subtitle: { control: 'text' },
    ariaLabel: { control: 'text' },
    mode: { control: 'radio', options: ['dialog', 'inline'] },
    open: { control: 'boolean' },
    closeLabel: { control: 'text' },
    showZoomControls: { control: 'boolean' },
    zoomInLabel: { control: 'text' },
    zoomOutLabel: { control: 'text' },
    zoomResetLabel: { control: 'text' },
    scaleLabel: { control: 'text' },
    scaleBarWidth: { control: 'text' },
    legendLabel: { control: 'text' },
    legendOpen: { control: 'boolean' },
    detailOpen: { control: 'boolean' },
    zoomTier: { control: 'radio', options: ['overview', 'detail'] },
    deepZoom: { control: 'boolean' },
    regionsLabel: { control: 'text' },
    layersLabel: { control: 'text' },
    svgHtml: { control: 'text' },
    pinsHtml: { control: 'text' },
    regionsHtml: { control: 'text' },
    layersHtml: { control: 'text' },
    legendHtml: { control: 'text' },
    detailHtml: { control: 'text' },
    closeAttributes: { control: 'object' },
    viewportAttributes: { control: 'object' },
    stageAttributes: { control: 'object' },
    zoomInAttributes: { control: 'object' },
    zoomOutAttributes: { control: 'object' },
    zoomResetAttributes: { control: 'object' },
    scaleBarAttributes: { control: 'object' },
    scaleLabelAttributes: { control: 'object' },
    legendToggleAttributes: { control: 'object' },
    legendPanelAttributes: { control: 'object' },
    detailAttributes: { control: 'object' },
    className: { control: 'text' },
    attributes: { control: 'object' },
  },
  args: {
    id: 'kallio-atlas',
    title: 'Kallio & Hakaniemi 1924',
    subtitle: 'Helsingin neljäs kaupunginosa — interaktiivinen atlas',
    mode: 'inline',
    open: true,
    closeLabel: 'Sulje kartta',
    showZoomControls: true,
    zoomInLabel: 'Lähennä',
    zoomOutLabel: 'Loitonna',
    zoomResetLabel: 'Sovita koko alue',
    scaleLabel: '250 m',
    scaleBarWidth: '96px',
    legendLabel: 'Selite',
    legendOpen: false,
    detailOpen: true,
    zoomTier: 'overview',
    deepZoom: false,
    regionsLabel: 'Alueet',
    layersLabel: 'Kerrokset',
    svgHtml: kallioDistrictSvg,
    pinsHtml: samplePins,
    regionsHtml: sampleRegions,
    layersHtml: sampleLayers,
    legendHtml: sampleLegend,
    detailHtml: sampleDetail,
    attributes: {
      style: '--eevenkoto-map-canvas-bg:#1b4a5e;--eevenkoto-map-stage-aspect:1.7692',
    },
  },
  render: (args) => renderMapExplorer(args),
};

export default meta;
type Story = StoryObj<MapExplorerProps>;

export const Default: Story = {
  name: 'Inline atlas workbench (Kallio 1924)',
  play: async ({ canvasElement }) => {
    const root = canvasElement.querySelector<HTMLElement>('.eevenkoto-map-explorer');
    const stage = canvasElement.querySelector<HTMLElement>('.eevenkoto-map-explorer__stage');
    const scale = canvasElement.querySelector<HTMLElement>('.eevenkoto-map-explorer__scale');
    const legendBtn = canvasElement.querySelector<HTMLButtonElement>(
      '.eevenkoto-map-explorer__legend-toggle',
    );
    const legendPanel = canvasElement.querySelector<HTMLElement>('.eevenkoto-map-explorer__legend');

    expect(root).not.toBeNull();
    expect(stage).not.toBeNull();
    expect(scale).not.toBeNull();
    expect(legendBtn?.getAttribute('aria-expanded')).toBe('false');
    expect(legendPanel?.hidden).toBe(true);

    // Verify @eevenkoto/html/dom sync helpers work against rendered DOM
    syncMapStage(stage, { x: -24, y: -12, scale: 1.25 });
    expect(stage?.style.getPropertyValue('--eevenkoto-map-stage-scale')).toBe('1.25');
    expect(stage?.style.getPropertyValue('--eevenkoto-map-stage-inv-scale')).toBe('0.8');

    syncMapScaleBar(scale, { widthPx: 112, label: '200 m' });
    expect(scale?.querySelector('.eevenkoto-map-explorer__scale-label')?.textContent).toBe('200 m');

    const secondPin = canvasElement.querySelector<HTMLButtonElement>('#pin-saksofoni');
    syncMapPin(secondPin, { active: true });
    expect(secondPin?.getAttribute('aria-pressed')).toBe('true');

    // Reset stage back to clean CSS aspect-centered defaults for visual inspection
    stage?.style.removeProperty('--eevenkoto-map-stage-x');
    stage?.style.removeProperty('--eevenkoto-map-stage-y');
    stage?.style.removeProperty('--eevenkoto-map-stage-scale');
    stage?.style.removeProperty('--eevenkoto-map-stage-inv-scale');
    syncMapScaleBar(scale, { widthPx: 96, label: '250 m' });
    syncMapPin(secondPin, { active: false });
  },
};

export const DetailZoomWithLegend: Story = {
  name: 'Detail zoom tier with open legend',
  args: {
    id: 'kallio-detail',
    zoomTier: 'detail',
    deepZoom: true,
    legendOpen: true,
    detailOpen: false,
    scaleLabel: '100 m',
    scaleBarWidth: '112px',
  },
  play: async ({ canvasElement }) => {
    const viewport = canvasElement.querySelector<HTMLElement>('.eevenkoto-map-explorer__viewport');
    const legendPanel = canvasElement.querySelector<HTMLElement>('.eevenkoto-map-explorer__legend');
    expect(viewport?.getAttribute('data-zoom-tier')).toBe('detail');
    expect(legendPanel?.hidden).toBe(false);
  },
};

export const NativeDialogLightbox: Story = {
  name: 'Native <dialog> lightbox trigger',
  render: (args) => {
    const wrap = document.createElement('div');
    wrap.innerHTML =
      `<div style="display:flex;align-items:center;gap:var(--eevenkoto-space-3)">` +
      renderButton({
        label: 'Avaa Kallion atlas',
        variant: 'primary',
        icon: 'pin',
      }) +
      renderBadge({ label: 'Natiivi <dialog>', intent: 'neutral', dot: true }) +
      `</div>` +
      renderMapExplorer({
        ...args,
        id: 'kallio-dialog',
        mode: 'dialog',
        open: false,
        closeAttributes: { 'data-demo-close': 'true' },
        legendToggleAttributes: { 'data-demo-legend-toggle': 'true' },
      });

    const openBtn = wrap.querySelector<HTMLButtonElement>('.eevenkoto-button--primary');
    const dialog = wrap.querySelector<HTMLDialogElement>('dialog.eevenkoto-map-explorer');
    const closeBtn = wrap.querySelector<HTMLButtonElement>('[data-demo-close]');
    const legendBtn = wrap.querySelector<HTMLButtonElement>('[data-demo-legend-toggle]');
    const legendPanel = wrap.querySelector<HTMLElement>('.eevenkoto-map-explorer__legend');

    openBtn?.addEventListener('click', () => {
      if (dialog && !dialog.open) {
        dialog.showModal();
        dialog.setAttribute('data-open', 'true');
      }
    });
    closeBtn?.addEventListener('click', () => {
      dialog?.close();
      dialog?.setAttribute('data-open', 'false');
    });
    legendBtn?.addEventListener('click', () => {
      if (!legendPanel || !legendBtn) return;
      const next = legendPanel.hidden;
      legendPanel.hidden = !next;
      legendBtn.setAttribute('aria-expanded', next ? 'true' : 'false');
    });

    return wrap;
  },
  play: async ({ canvasElement }) => {
    const openBtn = canvasElement.querySelector<HTMLButtonElement>('.eevenkoto-button--primary');
    const dialog = canvasElement.querySelector<HTMLDialogElement>('dialog.eevenkoto-map-explorer');
    const closeBtn = canvasElement.querySelector<HTMLButtonElement>('[data-demo-close]');
    expect(dialog?.open).toBe(false);

    await userEvent.click(openBtn!);
    expect(dialog?.open).toBe(true);

    await userEvent.click(closeBtn!);
    expect(dialog?.open).toBe(false);
  },
};
