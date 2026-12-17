import type { Meta, StoryObj } from '@storybook/html-vite';
import { expect } from 'storybook/test';
import '@eevenkoto/css/map-rail.css';
import '@eevenkoto/css/button.css';
import '@eevenkoto/css/icon.css';
import { renderButton, renderMapRail, type MapRailProps } from '@eevenkoto/html';
import { kallioRailSvg } from '../../organisms/MapExplorer/specimenMap';

const meta: Meta<MapRailProps> = {
  title: 'Domain/Molecules/MapRail',
  parameters: {
    docs: {
      description: {
        component:
          'Reading-companion cartographic locator (`<nav>`): a 1920s pocket-guidebook locator card in wide side rails (`variant="rail"`), a scooped two-compartment ticket-stub floating trigger plate on narrow viewports (`variant="floating"`), or responsive switching (`variant="auto"`).',
      },
    },
  },
  argTypes: {
    id: { control: 'text' },
    label: { control: 'text' },
    title: { control: 'text' },
    activeLabel: { control: 'text' },
    activeName: { control: 'text' },
    variant: { control: 'radio', options: ['rail', 'floating', 'auto'] },
    visible: { control: 'boolean' },
    openLabel: { control: 'text' },
    svgHtml: { control: 'text' },
    actionsHtml: { control: 'text' },
    footerHtml: { control: 'text' },
    triggerAttributes: { control: 'object' },
    activeLabelAttributes: { control: 'object' },
    activeNameAttributes: { control: 'object' },
    className: { control: 'text' },
    attributes: { control: 'object' },
  },
  args: {
    label: 'Kallion seurantakartta',
    title: 'Kallio 1924',
    activeLabel: 'Osa-alue II',
    activeName: 'Torkkelinmäki',
    variant: 'rail',
    visible: true,
    openLabel: 'Avaa kartta',
    svgHtml: kallioRailSvg,
    actionsHtml: renderButton({
      label: 'Avaa kartasto',
      variant: 'secondary',
      size: 'sm',
      icon: 'search',
      fullWidth: true,
    }),
    footerHtml: 'Klikkaa aluetta rullataksesi luvun kohtaan.',
  },
  render: (args) =>
    `<div style="max-inline-size:24rem">${renderMapRail(args)}</div>`,
};

export default meta;
type Story = StoryObj<MapRailProps>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const nav = canvasElement.querySelector<HTMLElement>('.eevenkoto-map-rail');
    expect(nav).not.toBeNull();
    expect(nav?.querySelector('.eevenkoto-map-rail__active-name')?.textContent).toBe(
      'Torkkelinmäki',
    );
  },
};

export const FloatingTicketPlate: Story = {
  name: 'Floating narrow-viewport trigger (ticket plaque)',
  args: {
    variant: 'floating',
    visible: true,
    activeLabel: 'Osa-alue II',
    activeName: 'Torkkelinmäki',
    openLabel: 'Avaa kartta',
  },
  render: (args) =>
    `<div style="position:relative;min-block-size:10rem;padding:var(--eevenkoto-space-4);background:var(--eevenkoto-color-surface-sunken)">
      <p style="margin:0;color:var(--eevenkoto-color-content-secondary);font-size:var(--eevenkoto-font-size-body-sm)">Kapeiden näyttöjen kelluva 1920-luvun kulkukorttilaatta (oikeassa alakulmassa, ilman 9999px-pilleriä).</p>
      ${renderMapRail(args)}
    </div>`,
  play: async ({ canvasElement }) => {
    const trigger = canvasElement.querySelector<HTMLButtonElement>('.eevenkoto-map-rail__trigger');
    expect(trigger).not.toBeNull();
    expect(trigger?.getAttribute('data-visible')).toBe('true');
    expect(trigger?.querySelector('.eevenkoto-map-rail__trigger-stub')).not.toBeNull();
  },
};
