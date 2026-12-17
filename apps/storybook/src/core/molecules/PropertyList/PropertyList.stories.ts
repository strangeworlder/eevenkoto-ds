// apps/storybook/src/core/molecules/PropertyList/PropertyList.stories.ts
import type { Meta, StoryObj } from '@storybook/html-vite';
import { expect } from 'storybook/test';
import '@eevenkoto/css/property.css';
import { renderPropertyList, type PropertyListProps } from '@eevenkoto/html';

const meta: Meta<PropertyListProps> = {
  title: 'Core/Molecules/PropertyList',
  parameters: {
    docs: {
      description: {
        component:
          'PropertyList is a definition list of label → value rows (`dl` / `dt` / `dd`) with `inline`, `divided`, `grid`, and `cards` layouts. Property is the row atom inside the list.',
      },
    },
  },
  argTypes: {
    items: {
      control: 'object',
      description: 'Array of `{ label, value, valueHtml, meta }` pairs.',
      table: { type: { summary: 'PropertyItem[]' } },
    },
    layout: {
      control: 'select',
      options: ['inline', 'divided', 'grid', 'cards', 'stacked'],
      description: 'Visual arrangement of definition pairs.',
      table: {
        type: { summary: "'inline' | 'divided' | 'grid' | 'cards' | 'stacked'" },
        defaultValue: { summary: 'inline' },
      },
    },
    columns: {
      control: 'select',
      options: [undefined, 1, 2, 3, 4],
      description: 'Explicit column count when `layout` is `grid` (default 4) or `cards` (default 2).',
      table: {
        type: { summary: '1 | 2 | 3 | 4' },
      },
    },
  },
  render: (args) => renderPropertyList(args),
};

export default meta;
type Story = StoryObj<PropertyListProps>;

export const Default: Story = {
  args: {
    items: [
      { label: 'Defense', value: '15' },
      { label: 'Initiative', value: '+1 (11)' },
      { label: 'Hit points', value: '9 (2d8)' },
      { label: 'Speed', value: '12 m' },
    ],
  },
  play: async ({ canvasElement }) => {
    const labels = canvasElement.querySelectorAll<HTMLElement>('.eevenkoto-property__label');
    const values = canvasElement.querySelectorAll<HTMLElement>('.eevenkoto-property__value');
    expect(labels.length).toBe(4);
    labels.forEach((label, index) => {
      const labelStyle = getComputedStyle(label);
      const valueStyle = getComputedStyle(values[index]!);
      expect(labelStyle.display).not.toBe('none');
      expect(labelStyle.textTransform).toBe('none');
      expect(labelStyle.fontFamily).toBe(valueStyle.fontFamily);
    });
  },
};

export const FinnishVitals: Story = {
  name: 'Finnish vitals',
  args: {
    items: [
      { label: 'Puolustus', value: '15' },
      { label: 'Aloite', value: '+1 (11)' },
      { label: 'Osumapisteet', value: '9 (2n8)' },
      { label: 'Nopeus', value: '12 m' },
    ],
  },
};

export const Divided: Story = {
  args: {
    layout: 'divided',
    items: [
      { label: 'Puolustus', value: '15 (rengaspanssari)' },
      { label: 'Aloite', value: '+2 (12)' },
      { label: 'Osumapisteet', value: '27 (5n8 + 5)' },
      { label: 'Nopeus', value: '9 m' },
    ],
  },
};

export const Grid: Story = {
  args: {
    layout: 'grid',
    columns: 4,
    items: [
      { label: 'Loitsimisaika', value: '1 toiminto' },
      { label: 'Kantama', value: '18 m' },
      { label: 'Komponentit', value: 'Ä, E' },
      { label: 'Kesto', value: 'Keskittyminen, enintään 1 min' },
    ],
  },
  play: async ({ canvasElement }) => {
    const list = canvasElement.querySelector<HTMLElement>('.eevenkoto-property-list--grid');
    const labels = canvasElement.querySelectorAll<HTMLElement>('.eevenkoto-property__label');
    const values = canvasElement.querySelectorAll<HTMLElement>('.eevenkoto-property__value');
    expect(list).not.toBeNull();
    expect(getComputedStyle(list!).display).toBe('grid');
    expect(labels.length).toBe(4);
    labels.forEach((label, index) => {
      const labelStyle = getComputedStyle(label);
      const valueStyle = getComputedStyle(values[index]!);
      expect(labelStyle.display).not.toBe('none');
      expect(label.getBoundingClientRect().height).toBeGreaterThan(0);
      expect(labelStyle.textTransform).toBe('uppercase');
      expect(labelStyle.fontFamily).not.toBe(valueStyle.fontFamily);
    });
  },
};

export const CardsWithMeta: Story = {
  name: 'Cards with meta',
  args: {
    layout: 'cards',
    columns: 2,
    items: [
      {
        label: 'Pitkämiekka',
        value: '1n8 viilto',
        meta: ['Monipuolinen (1n10)', 'Paino 1,5 kg · 15 kr'],
      },
      {
        label: 'Kilpi',
        value: '+2 Puolustus',
        meta: 'Paino 3 kg · 10 kr',
      },
      {
        label: 'Lyhytjousi',
        value: '1n6 lävistys',
        meta: ['Kantama 24/96 m', 'Kahden käden · 25 kr'],
      },
      {
        label: 'Rengaspanssari',
        value: 'Puolustus 16',
        meta: ['Voimakkuus 13 · Häive: haitta', 'Paino 27,5 kg · 75 kr'],
      },
    ],
  },
};

export const Stacked: Story = {
  args: {
    layout: 'stacked',
    items: [
      { label: 'Syntymäseutu', value: 'Korpinpesän harju, vanha satamakaupunki' },
      { label: 'Kaarikuvaus', value: 'Kulkenut laivaston mukana kolmen meren yli ennen kotiutumista.' },
    ],
  },
};

export const EmphasizedMixedGrid: Story = {
  name: 'Emphasized & full-span cards',
  args: {
    layout: 'cards',
    columns: 2,
    items: [
      {
        label: 'Suku ja arvo',
        value: 'Erentarin hopeasuku',
        meta: 'Korkeasukulainen · kantaa sinettisormusta',
        emphasized: true,
        span: 'full',
      },
      { label: 'Syntymänimi', value: 'Aurelia', emphasized: true },
      { label: 'Kutsumanimi', value: 'Relia' },
    ],
  },
};

export const HiddenItemsInGridAndCards: Story = {
  name: 'Hidden items (grid & cards)',
  render: () =>
    `<div style="display:flex;flex-direction:column;gap:var(--eevenkoto-space-4)">` +
    renderPropertyList({
      layout: 'grid',
      columns: 2,
      items: [
        { label: 'Näkyvä otsikko', value: 'Näkyvä arvo' },
        { label: 'Piilotettu otsikko', value: 'Piilotettu arvo', hidden: true },
      ],
    }) +
    renderPropertyList({
      layout: 'cards',
      columns: 2,
      items: [
        { label: 'Näkyvä kortti', value: 'Näkyvä arvo' },
        { label: 'Piilotettu kortti', value: 'Piilotettu arvo', hidden: true },
      ],
    }) +
    `</div>`,
  play: async ({ canvasElement }) => {
    const visibleItems = canvasElement.querySelectorAll<HTMLElement>(
      '.eevenkoto-property:not([hidden])',
    );
    const hiddenItems = canvasElement.querySelectorAll<HTMLElement>('.eevenkoto-property[hidden]');
    expect(visibleItems.length).toBe(2);
    expect(hiddenItems.length).toBe(2);

    visibleItems.forEach((item) => {
      const label = item.querySelector<HTMLElement>('.eevenkoto-property__label');
      expect(label).not.toBeNull();
      expect(getComputedStyle(item).display).not.toBe('none');
      expect(getComputedStyle(label!).display).not.toBe('none');
      expect(label!.getBoundingClientRect().height).toBeGreaterThan(0);
    });

    hiddenItems.forEach((item) => {
      expect(getComputedStyle(item).display).toBe('none');
    });
  },
};
