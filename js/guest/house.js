/* Guest · House: Wi-Fi, home tips, beds, facilities (+videos), rules, gallery */
(function () {
  const { icon, t, L, esc } = SH;
  /* nearby places: each opens Google Maps (search) — helps guests explore */
  GV.nearbyHTML = () => {
    const B = GV.B, P = GV.P(), groups = SH.NEARBY[B.prop] || [];
    if (!groups.length) return '';
    const tone = ['gold', 'sky', 'sage', 'blush'];
    return `<div class="section" id="nearby"><div class="section-h"><div><h2>${L('Around the home', 'Sekitar rumah')}</h2><p class="small muted" style="margin-top:2px">${L('Good food, universities & places to explore — tap to open Google Maps', 'Makanan best, universiti & tempat menarik — tekan untuk buka Google Maps')}</p></div></div>
      <div class="near-q">${SH.NEARBY_SEARCH.map((x) => `<a class="chip-link" href="${SH.mapsSearch(x.q + ' near ' + P.address)}" target="_blank" rel="noopener">${icon(x.ic, 'sm')}${t(x.t)}</a>`).join('')}</div>
      <div class="near-grid">${groups.map((g, i) => `<section class="card tint ${tone[i % 4]}"><div class="row" style="gap:10px;margin-bottom:8px"><span class="ico-bubble dark">${icon(g.ic)}</span><h3>${t(g.t)}</h3></div>
        <ul class="near-list">${g.items.map((x) => `<li><a href="${x.dir ? SH.mapsDir(x.q || x.n) : SH.mapsSearch(x.q || x.n)}" target="_blank" rel="noopener"><span style="min-width:0;flex:1"><b>${esc(x.n)}</b><span class="tiny muted">${t(x.d)}</span></span>${icon('map', 'sm')}</a></li>`).join('')}</ul></section>`).join('')}</div>
      <p class="tiny muted" style="margin-top:8px">${L('Suggestions only — check opening hours on Google Maps before you go.', 'Cadangan sahaja — semak waktu buka di Google Maps sebelum pergi.')}</p></div>`;
  };
  /* going out & coming back during the stay (car / on foot + Grab) */
  GV.outInHTML = () => {
    const P = GV.P(), O = P.outIn; if (!O) return '';
    const m = GV.outMode || 'car', list = O[m === 'car' ? 'car' : 'walk'];
    const grp = (dir) => list.filter((x) => x.dir === dir);
    const steps = (arr) => `<ol class="steps-v">${arr.map((r) => `<li><span class="n"></span><div style="min-width:0;flex:1"><b class="small">${t(r.t)}</b><p class="small" style="margin-top:2px">${t(r.d)}</p>${r.route ? GV.routeStrip(r.route) : ''}</div></li>`).join('')}</ol>`;
    return GV.card(GV.h('nav', L('Going out & coming back', 'Keluar & masuk semasa menginap')),
      `<div class="seg" role="group" style="margin-bottom:12px"><button type="button" data-outmode="car" aria-pressed="${m === 'car'}">${icon('car', 'sm')}${L('By car', 'Kereta')}</button><button type="button" data-outmode="walk" aria-pressed="${m !== 'car'}">${icon('taxi', 'sm')}${L('Walk / Grab', 'Jalan kaki / Grab')}</button></div>
      <div class="notice info" style="margin-bottom:12px">${icon('key')}<div class="small"><b>${L('Take the access card', 'Bawa kad akses')}</b>${t(O.note)}</div></div>
      <h3 class="h4" style="margin:6px 0 4px">${icon('right', 'sm')} ${L('Going out', 'Keluar')}</h3>${steps(grp('out'))}
      <h3 class="h4" style="margin:12px 0 4px">${icon('left', 'sm')} ${L('Coming back', 'Masuk semula')}</h3>${steps(grp('in'))}
      ${m === 'car' ? `<p class="tiny muted" style="margin-top:8px">${t(O.visitor)}</p>` : ''}`);
  };
  GV.pages.house = () => {
    const B = GV.B, P = GV.P(), U = GV.U();
    const hv = P.videos.filter((v) => v.g === 'house');
    const wifi = B.prop === 'kj'
      ? `<dl class="kv"><dt>${L('Network', 'Rangkaian')}</dt><dd class="big mono">${esc(P.wifi.network)}</dd></dl><div style="margin-top:10px">${GV.secretBox(['wifi_password'])}</div><p class="tiny muted" style="margin-top:8px">${t(P.wifi)}</p>`
      : `<dl class="kv"><dt>${L('Network', 'Rangkaian')}</dt><dd class="big mono">${t(P.wifi.network)}</dd><dt>${L('Password', 'Kata laluan')}</dt><dd>${L('None (open)', 'Tiada (terbuka)')}</dd></dl><p class="tiny muted" style="margin-top:8px">${t(P.wifi)}</p>`;
    const nb = (SH.NEARBY[B.prop] || []).length, all = GV.gallery(), cat = GV.galCat || 'all', inCat = cat === 'all' ? all.length : all.filter((g) => g.cat === cat).length, lim = GV.galAll ? 0 : 12;
    const jump = [['hs-wifi', 'wifi', 'Wi-Fi'], ['hs-tips', 'info', L('Tips', 'Tip')], P.outIn ? ['hs-out', 'nav', L('Out & in', 'Keluar/masuk')] : null, ['hs-beds', 'bed', L('Beds', 'Katil')], ['hs-fac', 'pool', L('Facilities', 'Kemudahan')], ['hs-rules', 'book', L('Rules', 'Peraturan')], nb ? ['nearby', 'map', L('Nearby', 'Sekitar')] : null, ['hs-photos', 'image', L('Photos', 'Gambar')]].filter(Boolean);
    return `${GV.pageHead(L('Inside the home', 'Dalam rumah'), L('House info & tips', 'Info & tip rumah'), 'welcome')}
    <nav class="jump" aria-label="${L('Jump to', 'Lompat ke')}">${jump.map(([id, ic, l]) => `<a href="#${id}" data-jump="${id}">${icon(ic, 'sm')}${l}</a>`).join('')}</nav>
    <div class="section" id="hs-wifi"><section class="card tint sky deco fade-in"><div class="row" style="gap:14px"><span class="ico-bubble dark">${icon('wifi')}</span><h2 class="h3">Wi-Fi</h2></div><div style="margin-top:12px">${wifi}</div></section></div>
    ${B.prop === 'kk' ? `<div class="section"><div class="notice info">${icon('door')}<div class="small"><b>${L('Dual-key home', 'Rumah dual-key')}</b>${t(P.dualKey)}</div></div></div>` : ''}
    <div class="section" id="hs-tips"><div class="section-h"><h2>${L('Good to know', 'Perlu tahu')}</h2></div><div class="tipgrid">${P.homeTips.map((x) => `<div class="tip"><b>${icon(x.ic, 'sm')}${t(x.t)}</b><p>${t(x.d)}</p></div>`).join('')}</div></div>
    ${P.homeGuide ? `<div class="section" id="hs-guide">${GV.homeGuideHTML()}</div>` : ''}
    ${P.outIn ? `<div class="section" id="hs-out">${GV.outInHTML()}</div>` : ''}
    ${P.foodOrder ? `<div class="section" id="hs-food">${GV.foodOrderHTML()}</div>` : ''}
    <div class="section" id="hs-beds">${GV.card(GV.h('bed', L('Beds', 'Katil')), `<div class="row wrapf" style="gap:8px">${U.beds.map((x) => `<span class="bed">${icon('bed', 'sm')}${t(x)}</span>`).join('')}<span class="bed">${icon('users', 'sm')}${L('Max', 'Maks')} ${U.max}</span></div>`)}</div>
    <div class="section" id="hs-fac">${GV.card(GV.h('pool', L('Facilities', 'Kemudahan')), `<ul class="list">${P.facilities.map((f) => `<li><span class="ico-bubble sage">${icon(f.ic)}</span><div style="min-width:0;flex:1"><b class="small">${t(f.t)}</b>${f.where && f.where !== '—' ? ` <span class="chip neutral" style="margin-left:4px">${f.where}</span>` : ''}${f.hours && t(f.hours) !== '—' ? `<div class="tiny muted" style="margin-top:2px">${icon('clock', 'sm')} ${t(f.hours)}</div>` : ''}<p class="small" style="margin-top:4px;color:var(--ink-2)">${t(f.notes)}</p></div></li>`).join('')}</ul><p class="tiny muted">${t(P.facilityNote)}</p>`)}</div>
    ${hv.length ? `<div class="section"><div class="section-h"><h2>${L('Facility videos', 'Video kemudahan')}</h2></div><div class="vstack">${hv.map((v) => SH.vcard(v, { wide: true })).join('')}</div></div>` : ''}
    <div class="section" id="hs-rules">${GV.card(GV.h('book', L('House rules', 'Peraturan rumah')), `<div class="rulegrid">${P.rules.map((r) => `<div>${icon(r.ic, 'sm')}<span>${t(r)}</span></div>`).join('')}</div>`)}</div>
    ${P.care ? `<div class="section" id="hs-care">${GV.careHTML()}</div>` : ''}
    ${GV.nearbyHTML()}
    <div class="section" id="hs-photos"><div class="section-h"><h2>${L('Photos', 'Gambar')}</h2><span class="small muted">${all.length}</span></div>${GV.galleryHTML(lim, false, true)}
      ${!GV.galAll && inCat > lim ? `<button type="button" class="btn ghost block" style="margin-top:12px" data-galall>${icon('image', 'sm')}${L(`Show all ${inCat} photos`, `Lihat semua ${inCat} gambar`)}</button>` : ''}</div>`;
  };
  GV.binds.house = () => {
    const bindOut = () => SH.$$('[data-outmode]').forEach((b) => b.addEventListener('click', () => { GV.outMode = b.dataset.outmode; const el = SH.$('#hs-out'); if (el) { el.innerHTML = GV.outInHTML(); bindOut(); } }));
    bindOut();
    GV.bindJump();
    const b = document.querySelector('[data-galall]'); if (b) b.onclick = () => { GV.galAll = true; GV.render(false); };
  };
})();
