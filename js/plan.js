/* SafeHauss Sutera Bay KK — dual-key floor plan (schematic, not to scale).
   SH.plan(unit, { lang }) → inline SVG. unit: 'room1' | 'room2' | 'entire'.
   Shows ONLY the layout: no unit number, no door codes. */
(function () {
  const SH = window.SH = window.SH || {};
  const C = {
    wall: '#2F2620', win: '#8EC5E8', off: '#F1EEEA', offInk: '#A39890', fix: '#FFFFFF', fixLine: '#B9ADA3',
    room1: { fill: '#DCEDE2', ink: '#2F6B52', pill: '#356A57' },
    room2: { fill: '#F6E3C3', ink: '#8A5A14', pill: '#A8772E' },
    entire: { fill: '#EFDCD2', ink: '#6A4636', pill: '#7A5446' },
    foyer: '#FFF7E8', foyerLine: '#C9A36B'
  };
  const TX = {
    en: { studio: 'Studio', living: 'Living room', bedroom: 'BEDROOM', bath: 'BATHROOM', kitchen: 'KITCHENETTE', foyer: 'SHARED FOYER', foyerOnly: 'FOYER', entrance: 'ENTRANCE', off: 'Not included', r1: 'ROOM 1', r2: 'ROOM 2', door: 'own locked door' },
    ms: { studio: 'Studio', living: 'Ruang tamu', bedroom: 'BILIK TIDUR', bath: 'BILIK AIR', kitchen: 'KITCHENETTE', foyer: 'FOYER BERKONGSI', foyerOnly: 'FOYER', entrance: 'PINTU MASUK', off: 'Tidak termasuk', r1: 'ROOM 1', r2: 'ROOM 2', door: 'pintu berkunci sendiri' }
  };

  SH.plan = (unit, o = {}) => {
    const lang = o.lang || SH.lang || 'en', T = TX[lang] || TX.en;
    const has1 = unit === 'room1' || unit === 'entire', has2 = unit === 'room2' || unit === 'entire';
    const c1 = unit === 'entire' ? C.entire : C.room1, c2 = unit === 'entire' ? C.entire : C.room2;
    const f1 = has1 ? c1.fill : C.off, f2 = has2 ? c2.fill : C.off;
    const foyer = unit === 'entire' ? C.entire.fill : C.foyer;
    const r = (x, y, w, h, fill, extra = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" ${extra}/>`;
    const txt = (x, y, s, size, fill, weight = 800, extra = '') => `<text x="${x}" y="${y}" font-size="${size}" font-weight="${weight}" fill="${fill}" text-anchor="middle" ${extra}>${s}</text>`;
    const pill = (x, y, s, on, col, sub2, showOff = true) => {
      const w = Math.max(150, s.length * 21 + 56);
      return on ? `<rect x="${x - w / 2}" y="${y - 32}" width="${w}" height="64" rx="32" fill="${col.pill}"/>${txt(x, y + 11, s, 32, '#fff')}${sub2 ? txt(x, y + 66, sub2, 28, col.ink, 800) : ''}`
        : `<rect x="${x - w / 2}" y="${y - 30}" width="${w}" height="60" rx="30" fill="#D3CBC3"/>${txt(x, y + 10, s, 30, '#fff')}${showOff ? txt(x, y + 64, T.off, 27, C.offInk, 600, 'font-style="italic"') : ''}`;
    };
    const small = (x, y, s, on) => txt(x, y, s, 22, on ? '#3B2F27' : C.offInk, 800);
    // fixtures
    const toilet = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})" stroke="${C.fixLine}" stroke-width="2" fill="${C.fix}"><rect x="-16" y="-26" width="32" height="12" rx="3"/><ellipse cx="0" cy="4" rx="14" ry="18"/></g>`;
    const sink = (x, y) => `<g stroke="${C.fixLine}" stroke-width="2" fill="${C.fix}"><rect x="${x - 18}" y="${y - 14}" width="36" height="28" rx="6"/><circle cx="${x}" cy="${y}" r="5"/></g>`;
    const hob = (x, y) => `<g stroke="${C.fixLine}" stroke-width="2" fill="${C.fix}"><rect x="${x - 18}" y="${y - 18}" width="36" height="36" rx="4"/><circle cx="${x - 8}" cy="${y - 8}" r="4"/><circle cx="${x + 8}" cy="${y - 8}" r="4"/><circle cx="${x - 8}" cy="${y + 8}" r="4"/><circle cx="${x + 8}" cy="${y + 8}" r="4"/></g>`;
    const shower = (x, y) => `<g stroke="${C.fixLine}" stroke-width="2" fill="${C.fix}"><circle cx="${x}" cy="${y}" r="11"/><circle cx="${x}" cy="${y}" r="3"/></g>`;
    const bed = (x, y, w, h) => `<g stroke="${C.fixLine}" stroke-width="2" fill="${C.fix}" opacity=".95"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/><rect x="${x + 8}" y="${y + 8}" width="${w - 16}" height="${Math.min(34, h * .18)}" rx="6"/><line x1="${x}" y1="${y + h * .42}" x2="${x + w}" y2="${y + h * .42}"/></g>`;
    const bedH = (x, y, len, wid, head) => {
      const pw = Math.min(36, len * .18), px = head === 'L' ? x + 8 : x + len - 8 - pw, fx = head === 'L' ? x + len * .58 : x + len * .42;
      const pillows = wid > 120 ? `<rect x="${px}" y="${y + 10}" width="${pw}" height="${wid / 2 - 15}" rx="6"/><rect x="${px}" y="${y + wid / 2 + 5}" width="${pw}" height="${wid / 2 - 15}" rx="6"/>` : `<rect x="${px}" y="${y + 10}" width="${pw}" height="${wid - 20}" rx="6"/>`;
      return `<g stroke="${C.fixLine}" stroke-width="2" fill="${C.fix}" opacity=".95"><rect x="${x}" y="${y}" width="${len}" height="${wid}" rx="8"/>${pillows}<line x1="${fx}" y1="${y}" x2="${fx}" y2="${y + wid}"/></g>`;
    };
    const table = (x, y) => `<g stroke="${C.fixLine}" stroke-width="2" fill="${C.fix}"><rect x="${x}" y="${y}" width="96" height="62" rx="6"/><rect x="${x + 10}" y="${y - 20}" width="28" height="16" rx="4"/><rect x="${x + 58}" y="${y - 20}" width="28" height="16" rx="4"/><rect x="${x + 10}" y="${y + 66}" width="28" height="16" rx="4"/><rect x="${x + 58}" y="${y + 66}" width="28" height="16" rx="4"/></g>`;
    const counter = (x, y, w, h) => r(x, y, w, h, '#FFFFFF', `stroke="${C.fixLine}" stroke-width="2"`);
    // door: hinge (hx,hy), radius, start angle → swing 90°, colour
    const door = (hx, hy, rad, a0, a1, col, w = 4) => {
      const p = (a) => [hx + rad * Math.cos(a * Math.PI / 180), hy + rad * Math.sin(a * Math.PI / 180)];
      const [x0, y0] = p(a0), [x1, y1] = p(a1);
      return `<path d="M${hx} ${hy} L${x1} ${y1}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/><path d="M${x0} ${y0} A${rad} ${rad} 0 0 ${a1 > a0 ? 1 : 0} ${x1} ${y1}" fill="none" stroke="${col}" stroke-width="2" stroke-dasharray="6 5"/>`;
    };
    const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#fff"/><rect x="${x + 4}" y="${y + h / 2 - 4}" width="${w - 8}" height="8" rx="2" fill="${C.win}"/>`;
    const gap = (x, y, w, h, fill) => r(x, y, w, h, fill);

    /* optional tap targets (sales page): open real photos of each included area */
    const ZT = { r1studio: [T.r1 + ' · ' + T.studio, 55, 420, 317, 530, has1], r1bath: [T.r1 + ' · ' + T.bath, 55, 950, 175, 245, has1], r1kit: [T.r1 + ' · ' + T.kitchen, 230, 1090, 142, 105, has1],
      r2living: [T.r2 + ' · ' + T.living, 384, 420, 348, 580, has2], r2kit: [T.r2 + ' · ' + T.kitchen, 560, 1012, 185, 183, has2], r2bed: [T.r2 + ' · ' + T.bedroom, 744, 560, 321, 470, has2], r2bath: [T.r2 + ' · ' + T.bath, 744, 1042, 321, 153, has2] };
    const zones = () => Object.entries(ZT).filter(([, z]) => z[5]).map(([k, [lab, x, y, w, h]]) => `<rect class="pz" data-zone="${k}" x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="transparent" tabindex="0" role="button" aria-label="${lab}"><title>${lab}</title></rect>`).join('');
    const doorCol1 = has1 ? c1.pill : '#BDB3AA', doorCol2 = has2 ? c2.pill : '#BDB3AA';

    return `<svg viewBox="20 380 1080 900" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${unit}" font-family="Plus Jakarta Sans, ui-sans-serif, system-ui, sans-serif" style="width:100%;height:auto;display:block">
  <!-- floors -->
  ${r(55, 420, 317, 775, f1)}
  ${r(384, 420, 348, 592, f2)}${r(560, 1012, 185, 183, f2)}
  ${r(744, 420, 321, 128, has2 ? '#F7F3EF' : '#F6F3F0')}
  ${r(744, 560, 321, 470, f2)}
  ${r(744, 1042, 321, 153, has2 ? (unit === 'entire' ? C.entire.fill : '#E6F0F8') : C.off)}
  ${r(55, 950, 175, 245, has1 ? (unit === 'entire' ? C.entire.fill : '#E6F0F8') : C.off)}
  ${r(384, 1012, 164, 183, foyer)}
  ${unit !== 'entire' ? `<rect x="390" y="1018" width="152" height="171" fill="none" stroke="${C.foyerLine}" stroke-width="3" stroke-dasharray="10 7" rx="4"/>` : ''}
  <!-- balcony ledge -->
  <g stroke="${C.fixLine}" stroke-width="2" fill="#fff"><circle cx="960" cy="480" r="15"/><circle cx="1010" cy="480" r="15"/></g>
  <!-- furniture -->
  ${bedH(72, 448, 205, 152, 'L')}${bedH(72, 616, 205, 98, 'L')}
  ${bedH(500, 446, 205, 96, 'R')}${bedH(500, 558, 205, 96, 'R')}${table(515, 880)}
  ${bedH(828, 592, 220, 175, 'R')}
  ${counter(244, 1148, 116, 40)}${sink(270, 1168)}${hob(320, 1168)}
  ${counter(566, 1018, 40, 170)}${counter(606, 1148, 130, 40)}${sink(586, 1048)}${hob(586, 1100)}<circle cx="700" cy="1168" r="15" fill="#fff" stroke="${C.fixLine}" stroke-width="2"/>
  ${toilet(110, 1050)}${sink(100, 985)}${shower(200, 1160)}
  ${toilet(880, 1150, 0)}${sink(800, 1160)}${shower(1035, 1080)}
  <!-- walls -->
  <g stroke="${C.wall}" stroke-width="24" stroke-linecap="square" fill="none">
    <path d="M43 408 V1207 H1077 V408 H43"/>
    <path d="M372 408 V1207"/>
    <path d="M372 1000 H560 V1207"/>
    <path d="M732 408 V1030"/>
    <path d="M744 548 H1077"/>
    <path d="M870 408 V548"/>
    <path d="M744 1030 H1077"/>
    <path d="M744 1030 V1207"/>
    <path d="M43 950 H230 V1207"/>
  </g>
  <!-- door openings (cut the walls) -->
  ${gap(395, 1195, 100, 24, '#fff')}
  ${gap(360, 1035, 24, 74, foyer)}
  ${gap(400, 988, 80, 24, f2)}
  ${gap(720, 870, 24, 82, f2)}
  ${gap(732, 1062, 24, 70, f2)}
  ${gap(218, 975, 24, 72, f1)}
  <!-- doors -->
  ${door(495, 1207, 78, 180, 270, C.wall, 5)}
  ${door(372, 1035, 70, 90, 180, doorCol1)}
  ${door(400, 1000, 78, 0, -90, doorCol2)}
  ${door(732, 870, 80, 90, 0, has2 ? c2.pill : '#BDB3AA')}
  ${door(744, 1062, 68, 90, 0, has2 ? c2.pill : '#BDB3AA')}
  ${door(230, 975, 70, 90, 180, has1 ? c1.pill : '#BDB3AA')}
  <!-- windows -->
  ${win(78, 397, 270, 22)}${win(404, 397, 304, 22)}${win(756, 537, 100, 22)}${win(884, 537, 168, 22)}
  <!-- labels -->
  ${pill(213, 800, T.r1, has1, c1, T.studio)}
  ${pill(558, 735, T.r2, has2, c2, T.living)}
  ${pill(905, 860, T.bedroom, has2, c2, '', false)}
  ${small(142, 1128, T.bath, has1)}${txt(298, 1134, T.kitchen, 16, has1 ? '#3B2F27' : C.offInk)}
  ${small(930, 1090, T.bath, has2)}${small(662, 1132, T.kitchen, has2)}
  ${unit === 'entire' ? txt(466, 1062, T.foyerOnly, 26, '#3B2F27') : txt(466, 1052, T.foyer.split(' ')[0], 25, '#3B2F27') + txt(466, 1080, T.foyer.split(' ').slice(1).join(' '), 25, '#3B2F27')}
  <!-- entrance -->
  <path d="M445 1272 V1232 M430 1246 L445 1228 L460 1246" stroke="${C.wall}" stroke-width="6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
  <text x="470" y="1266" font-size="28" font-weight="800" fill="${C.wall}">${T.entrance}</text>
  ${o.zones ? zones() : ''}
</svg>`;
  };

  /* small legend + one-line explanation for the plan */
  SH.planNote = (unit) => {
    const L = SH.L;
    const col = unit === 'room1' ? C.room1.pill : unit === 'room2' ? C.room2.pill : C.entire.pill;
    return unit === 'entire'
      ? `<div class="plan-legend"><span><i style="background:${C.entire.fill};border-color:${col}"></i>${L('The whole home is yours: both spaces, both bathrooms, both kitchenettes', 'Seluruh rumah milik anda: kedua-dua ruang, 2 bilik air, 2 kitchenette')}</span></div>`
      : `<div class="plan-legend"><span><i style="background:${unit === 'room1' ? C.room1.fill : C.room2.fill};border-color:${col}"></i>${L('Your private space (own locked door)', 'Ruang private anda (pintu berkunci sendiri)')}</span><span><i class="dash" style="background:${C.foyer};border-color:${C.foyerLine}"></i>${L('Shared foyer: entrance only', 'Foyer berkongsi: laluan masuk sahaja')}</span><span><i style="background:${C.off};border-color:#CFC7BF"></i>${L('Other guest’s space: not included', 'Ruang tetamu lain: tidak termasuk')}</span></div>`;
  };
})();
