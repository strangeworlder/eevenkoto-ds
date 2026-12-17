/**
 * Single-tier vector silhouette tokens for `MapPin` cartographic markers.
 * Each shape provides an outer enamel silhouette (`outer`) and an engraved
 * inner Art Deco hairline bezel (`inner`) within a shared SVG coordinate grid.
 *
 * Mirrors `tokens/icons.ts`: components consume geometry tokens from
 * `@eevenkoto/core` instead of embedding raw SVG path strings in templates.
 */

export const MAP_PIN_SHAPES = [
  'scoop',
  'chamfer',
  'shield',
  'octagon',
  'hexagon',
  'circle',
  'double-circle',
  'square',
  'arch',
  'triangle',
  'diamond',
  'oval',
  'dot',
  'route',
] as const;

export type MapPinShape = (typeof MAP_PIN_SHAPES)[number];

export interface MapPinShapeGeometry {
  /** SVG `viewBox` attribute matching the coordinate space of `outer` and `inner`. */
  viewBox: string;
  /** Outer enamel silhouette path (used for halo, fill, stroke, and active selection ring). */
  outer: string;
  /** Engraved Art Deco inner hairline bezel (or concentric ring on `double-circle` / `oval` / `dot`). */
  inner: string;
}

/**
 * Vector silhouette paths for all fixed-geometry `MapPin` shapes.
 * `route` uses flexible auto-width CSS enamel plate framing so codes (`L4`, `M1`, `V12`)
 * size naturally without distorting corner geometry.
 */
export const mapPinShapePaths: Record<Exclude<MapPinShape, 'route'>, MapPinShapeGeometry> = {
  /** 1920s concave-scooped Art Deco plaque (default; Science & Academy). */
  scoop: {
    viewBox: '0 0 40 40',
    outer:
      'M 10 4 L 30 4 A 6 6 0 0 0 36 10 L 36 30 A 6 6 0 0 0 30 36 L 10 36 A 6 6 0 0 0 4 30 L 4 10 A 6 6 0 0 0 10 4 Z',
    inner:
      'M 12.5 7 L 27.5 7 A 5.5 5.5 0 0 0 33 12.5 L 33 27.5 A 5.5 5.5 0 0 0 27.5 33 L 12.5 33 A 5.5 5.5 0 0 0 7 27.5 L 7 12.5 A 5.5 5.5 0 0 0 12.5 7 Z',
  },
  /** Wide-walled 45° architectural beveled plaque (Administration & Gates). */
  chamfer: {
    viewBox: '0 0 40 40',
    outer: 'M 9 4 L 31 4 L 36 9 L 36 31 L 31 36 L 9 36 L 4 31 L 4 9 Z',
    inner: 'M 11 7 L 29 7 L 33 11 L 33 29 L 29 33 L 11 33 L 7 29 L 7 11 Z',
  },
  /** Heraldic pointed escutcheon shield (Security & Guard). */
  shield: {
    viewBox: '0 0 40 40',
    outer: 'M 6 5 L 34 5 L 34 20 C 34 29 27.5 34.5 20 37.5 C 12.5 34.5 6 29 6 20 Z',
    inner: 'M 9 8 L 31 8 L 31 20 C 31 27.2 25.8 31.8 20 34.3 C 14.2 31.8 9 27.2 9 20 Z',
  },
  /** True regular 8-sided surveyor plate (Transit & Ascent). */
  octagon: {
    viewBox: '0 0 40 40',
    outer:
      'M 13.7 4.8 L 26.3 4.8 L 35.2 13.7 L 35.2 26.3 L 26.3 35.2 L 13.7 35.2 L 4.8 26.3 L 4.8 13.7 Z',
    inner:
      'M 14.9 7.8 L 25.1 7.8 L 32.2 14.9 L 32.2 25.1 L 25.1 32.2 L 14.9 32.2 L 7.8 25.1 L 7.8 14.9 Z',
  },
  /** Pointy-top vertical industrial hexagon (Heavy Industry). */
  hexagon: {
    viewBox: '0 0 40 40',
    outer: 'M 20 3 L 34.7 11.5 L 34.7 28.5 L 20 37 L 5.3 28.5 L 5.3 11.5 Z',
    inner: 'M 20 6.4 L 31.8 13.2 L 31.8 26.8 L 20 33.6 L 8.2 26.8 L 8.2 13.2 Z',
  },
  /** Classic circular medallion (Culture & History). */
  circle: {
    viewBox: '0 0 40 40',
    outer: 'M 20 4 A 16 16 0 1 0 20 36 A 16 16 0 1 0 20 4 Z',
    inner: 'M 20 7 A 13 13 0 1 0 20 33 A 13 13 0 1 0 20 7 Z',
  },
  /** Concentric double-ring brass token (Technical Utility & numbered Adventure pins). */
  'double-circle': {
    viewBox: '0 0 40 40',
    outer: 'M 20 3.5 A 16.5 16.5 0 1 0 20 36.5 A 16.5 16.5 0 1 0 20 3.5 Z',
    inner: 'M 20 7.5 A 12.5 12.5 0 1 0 20 32.5 A 12.5 12.5 0 1 0 20 7.5 Z',
  },
  /** Softened apothecary enamel tablet (Health & First Aid; pairs with `variant="light"`). */
  square: {
    viewBox: '0 0 40 40',
    outer:
      'M 8 4 L 32 4 A 4 4 0 0 1 36 8 L 36 32 A 4 4 0 0 1 32 36 L 8 36 A 4 4 0 0 1 4 32 L 4 8 A 4 4 0 0 1 8 4 Z',
    inner:
      'M 9.5 7 L 30.5 7 A 2.5 2.5 0 0 1 33 9.5 L 33 30.5 A 2.5 2.5 0 0 1 30.5 33 L 9.5 33 A 2.5 2.5 0 0 1 7 30.5 L 7 9.5 A 2.5 2.5 0 0 1 9.5 7 Z',
  },
  /** Romanesque arched portal (Underground & Ruins; add `dashed` for tunnel entrances). */
  arch: {
    viewBox: '0 0 40 40',
    outer: 'M 5.5 35 L 5.5 19.5 A 14.5 14.5 0 0 1 34.5 19.5 L 34.5 35 Z',
    inner: 'M 8.5 32 L 8.5 19.5 A 11.5 11.5 0 0 1 31.5 19.5 L 31.5 32 Z',
  },
  /** Upward-pointing warning delta (Conflict & Hazards). */
  triangle: {
    viewBox: '0 0 40 40',
    outer: 'M 20 3.5 L 36.5 34 L 3.5 34 Z',
    inner: 'M 20 9.8 L 31.5 31 L 8.5 31 Z',
  },
  /** 45° rotated lozenge / salmiakki (Commerce & Services). */
  diamond: {
    viewBox: '0 0 40 40',
    outer: 'M 20 2 L 38 20 L 20 38 L 2 20 Z',
    inner: 'M 20 6 L 34 20 L 20 34 L 6 20 Z',
  },
  /** Horizontal stadium oval with concentric inner arena track (Heittopallo Arenas). */
  oval: {
    viewBox: '0 0 48 34',
    outer: 'M 4 17 A 20 13 0 1 0 44 17 A 20 13 0 1 0 4 17 Z',
    inner: 'M 10 17 A 14 8 0 1 0 38 17 A 14 8 0 1 0 10 17 Z',
  },
  /** Compact circular bullseye coordinate point (Bridges & route waypoints). */
  dot: {
    viewBox: '0 0 24 24',
    outer: 'M 12 3.5 A 8.5 8.5 0 1 0 12 20.5 A 8.5 8.5 0 1 0 12 3.5 Z',
    inner: 'M 12 8 A 4 4 0 1 0 12 16 A 4 4 0 1 0 12 8 Z',
  },
};

export const getMapPinShapeGeometry = (shape: MapPinShape): MapPinShapeGeometry | undefined =>
  shape === 'route' ? undefined : mapPinShapePaths[shape];
