/**
 * Shared 1924 Kallio & Hakaniemi specimen SVG maps for Storybook cartography demos.
 * Pure vector artwork with interactive `[data-map-region]` polygons, tramway layer,
 * and coastal water hatching.
 */

export const kallioDistrictSvg = `<svg viewBox="0 0 920 520" role="group" aria-label="Kallion ja Hakaniemen kaupunginosakartta 1924" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <pattern id="ek-water-hatch" width="16" height="10" patternUnits="userSpaceOnUse">
      <path d="M0 5 Q4 3 8 5 T16 5" fill="none" stroke="#8ab7c7" stroke-opacity="0.22" stroke-width="1"/>
    </pattern>
    <pattern id="ek-park-dots" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="3" cy="3" r="1" fill="#4f6d52" fill-opacity="0.28"/>
      <circle cx="9" cy="9" r="1" fill="#4f6d52" fill-opacity="0.22"/>
    </pattern>
  </defs>
  <!-- Baltic coastal bay -->
  <rect width="920" height="520" fill="#1b4a5e"/>
  <rect width="920" height="520" fill="url(#ek-water-hatch)"/>

  <!-- Landmass base (Kallio peninsula) -->
  <path d="M 155 25 L 795 25 L 815 305 Q 750 365 680 390 L 620 445 Q 545 455 475 430 L 405 455 Q 310 430 245 385 Q 170 340 145 240 Z" fill="#efe6d3" stroke="#8f7852" stroke-width="2.5"/>

  <!-- Parks -->
  <path d="M 215 155 Q 275 110 345 135 Q 355 195 290 225 Q 225 215 215 155 Z" fill="#cad6bd" stroke="#6c8061" stroke-width="1"/>
  <path d="M 215 155 Q 275 110 345 135 Q 355 195 290 225 Q 225 215 215 155 Z" fill="url(#ek-park-dots)"/>

  <!-- Subdistrict interactive regions -->
  <g data-layer="regions">
    <path data-map-region="linjat" data-map-subdistrict="linjat" tabindex="0" role="button" aria-label="Linjat"
      d="M 175 95 L 465 95 L 480 285 L 280 325 L 175 245 Z"
      fill="#e7dac0" fill-opacity="0.72" stroke="#7c6644" stroke-width="1.5"/>
    <path data-map-region="torkkelinmaki" data-map-subdistrict="torkkelinmaki" data-active="true" aria-current="location" tabindex="0" role="button" aria-label="Torkkelinmäki"
      d="M 465 95 L 740 95 L 755 255 L 480 285 Z"
      fill="#e3d3b4" fill-opacity="0.82" stroke="#7c6644" stroke-width="2"/>
    <path data-map-region="harju" data-map-subdistrict="harju" tabindex="0" role="button" aria-label="Harju"
      d="M 480 285 L 755 255 L 785 320 L 640 390 L 505 345 Z"
      fill="#e7dac0" fill-opacity="0.72" stroke="#7c6644" stroke-width="1.5"/>
    <path data-map-region="siltasaari" data-map-subdistrict="siltasaari" tabindex="0" role="button" aria-label="Siltasaari ja Hakaniemi"
      d="M 280 325 L 480 285 L 505 345 L 640 390 L 605 435 L 410 442 L 285 385 Z"
      fill="#e0cfa9" fill-opacity="0.78" stroke="#7c6644" stroke-width="1.5"/>
  </g>

  <!-- Street grid lines -->
  <g stroke="#9b8766" stroke-width="1" stroke-opacity="0.55" fill="none">
    <path d="M 205 145 L 725 145"/>
    <path d="M 195 205 L 740 198"/>
    <path d="M 250 265 L 750 245"/>
    <path d="M 315 345 L 650 345"/>
    <path d="M 452 65 L 452 438" stroke-width="2"/>
    <path d="M 565 70 L 580 420" stroke-width="1.5"/>
    <path d="M 335 80 L 355 405"/>
  </g>

  <!-- Pitkäsilta bridge -->
  <g stroke="#6c5432" stroke-width="6" stroke-linecap="square">
    <line x1="398" y1="436" x2="382" y2="508"/>
  </g>
  <line x1="398" y1="436" x2="382" y2="508" stroke="#efe6d3" stroke-width="2.5" stroke-dasharray="6 4"/>

  <!-- Tramway layer (canonical Line 4 sapphire #235b96 with brass/gold dashed centerline) -->
  <g data-layer="transit" fill="none">
    <path d="M 382 508 L 398 436 L 505 380 L 580 315 L 655 235 L 765 180" stroke="#235b96" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M 382 508 L 398 436 L 505 380 L 580 315 L 655 235 L 765 180" stroke="#e4c780" stroke-width="1.6" stroke-dasharray="7 5"/>
    <path d="M 505 380 L 452 260 L 452 85" stroke="#1c6e68" stroke-width="2.5" stroke-dasharray="8 5"/>
  </g>

  <!-- Cartographic region typography -->
  <g font-family="Outfit, system-ui, sans-serif" font-weight="700" letter-spacing="2.4" fill="#3a2d1b" text-anchor="middle" pointer-events="none">
    <text x="320" y="180" font-size="14">LINJAT</text>
    <text x="605" y="175" font-size="15">TORKKELINMÄKI</text>
    <text x="652" y="318" font-size="14">HARJU</text>
    <text x="472" y="388" font-size="14">SILTASAARI</text>
  </g>
  <g font-family="Outfit, system-ui, sans-serif" font-style="italic" font-size="12" letter-spacing="3" fill="#d8ecf2" pointer-events="none">
    <text x="148" y="486">KAISANIEMENLAHTI</text>
    <text x="888" y="486" text-anchor="end">KRUUNUVUORENSELKÄ</text>
  </g>

  <!-- Art Deco compass rose gleaming over deep Baltic water -->
  <g transform="translate(856 86)" stroke="#e4c780" fill="none" pointer-events="none">
    <circle r="24" stroke-width="1.2" stroke-opacity="0.85"/>
    <circle r="19" stroke-width="0.75" stroke-opacity="0.5"/>
    <polygon points="0,-21 4.5,-4 0,-7 -4.5,-4" fill="#e4c780"/>
    <polygon points="0,21 3,4 0,7 -3,4" fill="#a2cfdd" fill-opacity="0.7"/>
    <polygon points="21,0 4,3 7,0 4,-3" fill="#a2cfdd" fill-opacity="0.7"/>
    <polygon points="-21,0 -4,3 -7,0 -4,-3" fill="#a2cfdd" fill-opacity="0.7"/>
    <text x="0" y="-28" text-anchor="middle" font-family="Outfit, sans-serif" font-size="10.5" font-weight="700" fill="#f7efda" stroke="none">P</text>
  </g>
</svg>`;

export const kallioRailSvg = `<svg viewBox="0 0 260 190" role="group" aria-label="Kallion osa-alueiden seurantakartta" xmlns="http://www.w3.org/2000/svg">
  <rect width="260" height="190" fill="#1b4a5e"/>
  <path d="M 24 14 L 236 14 L 244 114 Q 212 142 184 152 L 154 166 Q 112 168 78 156 Q 38 134 24 88 Z" fill="#efe6d3" stroke="#8f7852" stroke-width="1.5"/>
  <path data-map-region="linjat" data-map-subdistrict="linjat" data-section-target="#linjat" tabindex="0" role="button" aria-label="Linjat"
    d="M 32 34 L 128 34 L 134 106 L 66 122 L 32 88 Z"
    fill="#e7dac0" stroke="#7c6644" stroke-width="1.2"/>
  <path data-map-region="torkkelinmaki" data-map-subdistrict="torkkelinmaki" data-section-target="#torkkelinmaki" data-active="true" aria-current="location" tabindex="0" role="button" aria-label="Torkkelinmäki"
    d="M 128 34 L 222 34 L 228 96 L 134 106 Z"
    fill="#e3d3b4" stroke="#7c6644" stroke-width="1.5"/>
  <path data-map-region="harju" data-map-subdistrict="harju" data-section-target="#harju" tabindex="0" role="button" aria-label="Harju"
    d="M 134 106 L 228 96 L 234 122 L 184 146 L 142 130 Z"
    fill="#e7dac0" stroke="#7c6644" stroke-width="1.2"/>
  <path data-map-region="siltasaari" data-map-subdistrict="siltasaari" data-section-target="#siltasaari" tabindex="0" role="button" aria-label="Siltasaari"
    d="M 66 122 L 134 106 L 142 130 L 184 146 L 166 162 L 106 164 L 68 144 Z"
    fill="#e0cfa9" stroke="#7c6644" stroke-width="1.2"/>
  <g font-family="Outfit, system-ui, sans-serif" font-weight="700" font-size="8.5" fill="#3a2d1b" text-anchor="middle" pointer-events="none">
    <text x="80" y="76">LINJAT</text>
    <text x="178" y="64">TORKKELIN-<tspan x="178" dy="10">MÄKI</tspan></text>
    <text x="188" y="124">HARJU</text>
    <text x="122" y="146">SILTASAARI</text>
  </g>
</svg>`;
