import type { Meta, StoryObj } from '@storybook/html-vite';
import { expect } from 'storybook/test';
import '@eevenkoto/css/map-frame.css';
import '@eevenkoto/css/button.css';
import '@eevenkoto/css/icon.css';
import '@eevenkoto/css/chip.css';
import {
  renderButton,
  renderChip,
  renderMapFrame,
  type MapFrameProps,
} from '@eevenkoto/html';
import { kallioDistrictSvg } from '../../organisms/MapExplorer/specimenMap';

const base: MapFrameProps = {
  title: 'Luolaston kellari',
  scale: '1 ruutu = 5 jalkaa',
  svgHtml:
    '<svg viewBox="0 0 120 60" width="240" height="120" role="img" aria-label="Kartta"><rect x="4" y="4" width="112" height="52" fill="none" stroke="currentColor" stroke-width="2"/></svg>',
  caption: 'Kellarin pohjapiirros.',
};

const meta: Meta<MapFrameProps> = {
  title: 'Domain/Molecules/MapFrame',
  parameters: {
    docs: {
      description: {
        component:
          '1920s Baedeker lithograph map plate (`<figure>`) for inline SVG or image maps with parchment-grained cartouche header, title, scale, optional header actions, viewport inset plate, footer strip, and caption.',
      },
    },
  },
  argTypes: {
    id: { control: 'text', description: 'Optional `<figure id>`.' },
    title: { control: 'text', description: 'Map header title.' },
    scale: { control: 'text', description: 'Map scale note (e.g. `1 ruutu = 5 jalkaa`).' },
    svgHtml: { control: 'text', description: 'Trusted inline `<svg>` markup.' },
    src: { control: 'text', description: 'Image URL when not using `svgHtml`.' },
    alt: { control: 'text', description: 'Image `alt` text.' },
    caption: { control: 'text', description: 'Plain-text `<figcaption>`.' },
    captionHtml: { control: 'text', description: 'Trusted inline HTML `<figcaption>`.' },
    actionsHtml: { control: 'text', description: 'Trusted header actions HTML (slot `actions`).' },
    insetHtml: { control: 'text', description: 'Trusted corner inset plate HTML (slot `inset`).' },
    footerHtml: { control: 'text', description: 'Trusted footer strip HTML (slot `footer`).' },
    interactive: { control: 'boolean', description: 'Enables interactive SVG region hover highlight.' },
    className: { control: 'text', description: 'Additional host CSS classes.' },
    attributes: { control: 'object', description: 'HTML/data/ARIA attributes on `<figure>`.' },
  },
  args: base,
  render: (args) => renderMapFrame(args),
};

export default meta;
type Story = StoryObj<MapFrameProps>;

export const Default: Story = {
  play: async ({ canvasElement }) => {
    const frame = canvasElement.querySelector<HTMLElement>('.eevenkoto-map-frame');
    expect(frame).not.toBeNull();
    expect(getComputedStyle(frame!).borderRadius).toBe('0px');
  },
};

export const DistrictOverview: Story = {
  name: 'Interactive district overview (Kallio 1924)',
  args: {
    title: 'Kallio & Hakaniemi',
    scale: '1 : 5 000',
    interactive: true,
    svgHtml: kallioDistrictSvg,
    attributes: {
      style: '--eevenkoto-map-canvas-bg:#1b4a5e',
    },
    actionsHtml: renderButton({
      label: 'Avaa kartta',
      variant: 'secondary',
      size: 'sm',
      icon: 'search',
    }),
    insetHtml: '<strong>Aktiivinen alue:</strong> Torkkelinmäki · 4 maamerkkiä',
    footerHtml:
      `<div style="display:flex;flex-wrap:wrap;gap:var(--eevenkoto-space-1)">` +
      renderChip({ label: 'Linjat', size: 'sm' }) +
      renderChip({ label: 'Torkkelinmäki', size: 'sm', selected: true }) +
      renderChip({ label: 'Harju', size: 'sm' }) +
      renderChip({ label: 'Siltasaari', size: 'sm' }) +
      `</div>`,
    caption: 'Klikkaa osa-aluetta hypätäksesi luvun kohtaan tai avaa koko ruudun kartasto.',
  },
  render: (args) =>
    `<div style="max-inline-size:78rem;margin-inline:auto">${renderMapFrame(args)}</div>`,
  play: async ({ canvasElement }) => {
    expect(canvasElement.querySelector('.eevenkoto-map-frame--interactive')).not.toBeNull();
    expect(canvasElement.querySelector('.eevenkoto-map-frame__actions')).not.toBeNull();
    expect(canvasElement.querySelector('.eevenkoto-map-frame__inset')).not.toBeNull();
    expect(canvasElement.querySelector('.eevenkoto-map-frame__footer')).not.toBeNull();
  },
};

export const ImageSource: Story = {
  args: {
    svgHtml: undefined,
    src: 'https://placehold.co/320x160',
    alt: 'Kartta',
  },
};
