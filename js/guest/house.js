/* Guest · House: Wi-Fi, home tips, beds, facilities (+videos), rules, gallery */
(function () {
  const { icon, t, L, esc } = SH;
  /* nearby places: each opens Google Maps (search) — helps guests explore */
  GV.nearbyHTML = () => {
    const B = GV.B, P = GV.P(), groups = SH.NEARBY[B.prop] || [];
    if (!groups.length) return '';
    const tone = ['gold', 'sky', 'sage', 'blush'];
    const head = `<div class="section-h"><div><h2>${L('Around the home', 'Sekitar rumah')}</h2><p class="small muted" style="margin-top:2px">${L('Food, shops, universities & essentials — tap Google Maps for the live route', 'Makan, kedai, universiti & keperluan — tekan Google Maps untuk laluan semasa')}</p></div></div>
      <div class="near-q">${SH.NEARBY_SEARCH.map((x) => `<a class="chip-link" href="${SH.mapsSearch(x.q + ' near ' + P.address)}" target="_blank" rel="noopener">${icon(x.ic, 'sm')}${t(x.t)}</a>`).join('')}</div>`;
    if (!groups[0].rich) return `<div class="section" id="nearby">${head}
      <div class="near-grid">${groups.map((g, i) => `<section class="card tint ${tone[i % 4]}"><div class="row" style="gap:10px;margin-bottom:8px"><span class="ico-bubble dark">${icon(g.ic)}</span><h3>${t(g.t)}</h3></div>
        <ul class="near-list">${g.items.map((x) => `<li><a href="${x.dir ? SH.mapsDir(x.q || x.n) : SH.mapsSearch(x.q || x.n)}" target="_blank" rel="noopener"><span style="min-width:0;flex:1"><b>${esc(x.n)}</b><span class="tiny muted">${t(x.d)}</span></span>${icon('map', 'sm')}</a></li>`).join('')}</ul></section>`).join('')}</div>
      <p class="tiny muted" style="margin-top:8px">${L('Suggestions only — check opening hours on Google Maps before you go.', 'Cadangan sahaja — semak waktu buka di Google Maps sebelum pergi.')}</p></div>`;
    const cur = groups.find((g) => g.key === GV.nbCat) || groups[0], from = SH.NEARBY_ORIGIN[B.prop] || P.address;
    const est = (e) => e ? `<div class="nb-est">${icon('car', 'sm')}<span><b>${esc(e[0])}</b> · ${esc(e[1])} min ${L('smooth', 'lancar')} · ${esc(e[2])} min ${L('peak', 'waktu puncak')}</span></div>` : `<div class="nb-est">${icon('car', 'sm')}<span>${L('Open Google Maps for the live distance & time', 'Buka Google Maps untuk jarak & masa semasa')}</span></div>`;
    const card = (x) => `<article class="nb-item">${x.img ? `<button type="button" class="nb-pic" data-img="${x.img}" data-cap="${esc(x.n)}">${SH.pic(x.img, { alt: x.n, sizes: '320px', style: 'width:100%;height:auto;display:block' })}</button>` : ''}
        <div class="nb-body"><div class="row" style="gap:6px;align-items:baseline;flex-wrap:wrap"><b>${esc(x.n)}</b>${x.extra ? `<span class="chip neutral tiny">${L('Further option', 'Pilihan tambahan')}</span>` : ''}</div>
        <span class="tiny muted">${esc(x.area)}</span>
        <p class="small" style="margin-top:4px">${t(x.d)}</p>
        ${SH.FACTS.shopHoursOk ? `<dl class="nb-kv"><dt>${L('Open', 'Buka')}</dt><dd>${esc(t(x.op))}</dd><dt>${L('Closed', 'Tutup')}</dt><dd>${esc(t(x.cl))}</dd></dl>` : `<p class="tiny muted" style="margin-top:4px">${icon('clock', 'sm')} ${t(SH.SHOP_HOURS_NOTE)}</p>`}
        ${x.near ? `<div class="nb-est">${icon('users', 'sm')}<span>${L('Walking distance', 'Jalan kaki')}</span></div>` : est(x.est)}
        <a class="btn sage sm block" style="margin-top:8px" href="${x.near ? SH.mapsSearch(x.q) : SH.mapsRoute(from, x.q)}" target="_blank" rel="noopener">${icon('map', 'sm')}${x.near ? L('Open in Google Maps', 'Buka Google Maps') : L('Route in Google Maps', 'Laluan Google Maps')}</a></div></article>`;
    return `<div class="section" id="nearby">${head}
      <div class="nb-cats" role="tablist">${groups.map((g) => `<button type="button" role="tab" data-nbcat="${g.key}" aria-selected="${g === cur}">${icon(g.ic, 'sm')}${t(g.t)} <span class="tiny">${g.items.length}</span></button>`).join('')}</div>
      <section class="card tint ${tone[groups.indexOf(cur) % 4]}" style="margin-top:10px"><div class="row" style="gap:10px"><span class="ico-bubble dark">${icon(cur.ic)}</span><div><h3>${t(cur.t)}</h3><p class="tiny muted">${t(cur.note)}</p></div></div>
        <div class="nb-list">${cur.items.map(card).join('')}</div></section>
      <div class="notice info" style="margin-top:10px">${icon('info')}<div class="tiny">${L('Distances and minutes are rough estimates, not live data. Hours, closing days and halal status can change — this is not a JAKIM certification for every branch. Tap Google Maps for the latest.', 'KM dan minit ialah anggaran awal sahaja, bukan data live. Waktu, hari tutup dan status halal boleh berubah — ini bukan pengesahan sijil halal JAKIM untuk setiap cawangan. Tekan Google Maps untuk maklumat terkini.')}</div></div></div>`;
  };
  /* going out & coming back during the stay (car / on foot + Grab) */
  GV.outInHTML = () => {
    const P = GV.P(), O = P.outIn; if (!O) return '';
    const m = GV.outMode || 'car', list = O[m === 'car' ? 'car' : 'walk'];
    const grp = (dir) => list.filter((x) => x.dir === dir);
    const steps = (arr) => `<ol class="steps-v">${arr.map((r) => `<li><span class="n"></span><div style="min-width:0;flex:1"><b class="small">${t(r.t)}</b><p class="small" style="margin-top:2px">${t(r.d)}</p>${r.ig ? GV.igHTML(r.ig, t(r.t)) : ''}${r.route ? GV.routeStrip(r.route) : ''}</div></li>`).join('')}</ol>`;
    return GV.card(GV.h('nav', L('Going out & coming back', 'Keluar & masuk semasa menginap')),
      `<div class="seg" role="group" style="margin-bottom:12px"><button type="button" data-outmode="car" aria-pressed="${m === 'car'}">${icon('car', 'sm')}${L('By car', 'Kereta')}</button><button type="button" data-outmode="walk" aria-pressed="${m !== 'car'}">${icon('taxi', 'sm')}${L('Walk / Grab', 'Jalan kaki / Grab')}</button></div>
      <div class="notice info" style="margin-bottom:12px">${icon('key')}<div class="small"><b>${L('Take the access card', 'Bawa kad akses')}</b>${t(O.note)}</div></div>
      <h3 class="h4" style="margin:6px 0 4px">${icon('right', 'sm')} ${L('Going out', 'Keluar')}</h3>${steps(grp('out'))}
      <h3 class="h4" style="margin:12px 0 4px">${icon('left', 'sm')} ${L('Coming back', 'Masuk semula')}</h3>${steps(grp('in'))}
      ${m === 'car' ? `<p class="tiny muted" style="margin-top:8px">${t(O.visitor)}</p>` : ''}`);
  };
  GV.pages.house = () => {
    const B = GV.B, P = GV.P(), U = GV.U();
    const hv = GV.vids().filter((v) => v.g === 'house');
    const wifi = B.prop === 'kj'
      ? `<dl class="kv"><dt>${L('Network', 'Rangkaian')}</dt><dd class="big mono">${esc(P.wifi.network)}</dd></dl><div style="margin-top:10px">${GV.secretBox(['wifi_password'])}</div><p class="tiny muted" style="margin-top:8px">${t(P.wifi)}</p>`
      : `<dl class="kv"><dt>${L('Network', 'Rangkaian')}</dt><dd class="big mono">${t(P.wifi.network)}</dd><dt>${L('Password', 'Kata laluan')}</dt><dd>${L('None (open)', 'Tiada (terbuka)')}</dd></dl><p class="tiny muted" style="margin-top:8px">${t(P.wifi)}</p>`;
    const nb = (SH.NEARBY[B.prop] || []).length, all = GV.gallery(), cat = GV.galCat || 'all', inCat = cat === 'all' ? all.length : all.filter((g) => g.cat === cat).length, lim = GV.galAll ? 0 : 12;
    const jump = [['hs-wifi', 'wifi', 'Wi-Fi'], ['hs-tips', 'info', L('Tips', 'Tip')], P.outIn ? ['hs-out', 'nav', L('Out & in', 'Keluar/masuk')] : null, ['hs-beds', 'bed', L('Beds', 'Katil')], ['hs-fac', 'pool', L('Facilities', 'Kemudahan')], ['hs-rules', 'book', L('Rules', 'Peraturan')], nb ? ['nearby', 'map', L('Nearby', 'Sekitar')] : null, ['hs-photos', 'image', L('Photos', 'Gambar')]].filter(Boolean);
    return `${GV.pageHead(L('Inside the home', 'Dalam rumah'), L('House info & tips', 'Info & tip rumah'), 'welcome')}
    <nav class="jump" aria-label="${L('Jump to', 'Lompat ke')}">${jump.map(([id, ic, l]) => `<a href="#${id}" data-jump="${id}">${icon(ic, 'sm')}${l}</a>`).join('')}</nav>
    <div class="section" id="hs-wifi"><section class="card tint sky deco fade-in"><div class="row" style="gap:14px"><span class="ico-bubble dark">${icon('wifi')}</span><h2 class="h3">Wi-Fi</h2></div><div style="margin-top:12px">${wifi}</div></section></div>
    ${B.prop === 'kk' ? `<div class="section">${GV.planCard()}</div>` : ''}
    <div class="section" id="hs-tips"><div class="section-h"><h2>${L('Good to know', 'Perlu tahu')}</h2></div><div class="tipgrid">${P.homeTips.map((x) => `<div class="tip"><b>${icon(x.ic, 'sm')}${t(x.t)}</b><p>${t(x.d)}</p></div>`).join('')}</div></div>
    ${P.homeGuide ? `<div class="section" id="hs-guide">${GV.homeGuideHTML()}</div>` : ''}
    ${P.outIn ? `<div class="section" id="hs-out">${GV.outInHTML()}</div>` : ''}
    ${P.foodOrder ? `<div class="section" id="hs-food">${GV.foodOrderHTML()}</div>` : ''}
    <div class="section" id="hs-beds">${GV.card(GV.h('bed', L('Beds', 'Katil')), `<div class="row wrapf" style="gap:8px">${U.beds.map((x) => `<span class="bed">${icon('bed', 'sm')}${t(x)}</span>`).join('')}<span class="bed">${icon('users', 'sm')}${L('Max', 'Maks')} ${U.max}</span></div>`)}</div>
    <div class="section" id="hs-fac">${GV.card(GV.h('pool', L('Facilities', 'Kemudahan')), `<ul class="list">${P.facilities.map((f) => `<li><span class="ico-bubble sage">${icon(f.ic)}</span><div style="min-width:0;flex:1"><b class="small">${t(f.t)}</b>${f.where && f.where !== '—' ? ` <span class="chip neutral" style="margin-left:4px">${f.where}</span>` : ''}${f.hours && t(f.hours) !== '—' ? `<div class="tiny muted" style="margin-top:2px">${icon('clock', 'sm')} ${t(f.hours)}</div>` : ''}<p class="small" style="margin-top:4px;color:var(--ink-2)">${t(f.notes)}</p></div></li>`).join('')}</ul>${P.facRoute ? `<b class="small" style="display:block;margin-top:10px">${L('How to get to the pool & playground (Level 6)', 'Cara ke kolam & taman permainan (Tingkat 6)')}</b>${GV.routeStrip(P.facRoute)}` : ''}${P.facExtra ? `<b class="small" style="display:block;margin-top:10px">${L('Showers, toilets & surau', 'Pancuran, tandas & surau')}</b>${GV.routeStrip(P.facExtra)}` : ''}<p class="tiny muted">${t(P.facilityNote)}</p>`)}</div>
    ${hv.length ? `<div class="section"><div class="section-h"><h2>${hv.every((v) => v.unit) ? L('Room tour video', 'Video lawatan bilik') : L('Facility videos', 'Video kemudahan')}</h2></div><div class="vstack">${hv.map((v) => SH.vcard(v, { wide: true })).join('')}</div></div>` : ''}
    <div class="section" id="hs-rules">${GV.card(GV.h('book', L('House rules', 'Peraturan rumah')), `<div class="rulegrid">${P.rules.map((r) => `<div>${icon(r.ic, 'sm')}<span>${t(r)}</span></div>`).join('')}</div>`)}</div>
    ${P.care ? `<div class="section" id="hs-care">${GV.careHTML()}</div>` : ''}
    ${GV.nearbyHTML()}
    <div class="section" id="hs-photos"><div class="section-h"><h2>${L('Photos', 'Gambar')}</h2><span class="small muted">${all.length}</span></div>${GV.galleryHTML(lim, false, true)}
      ${!GV.galAll && inCat > lim ? `<button type="button" class="btn ghost block" style="margin-top:12px" data-galall>${icon('image', 'sm')}${L(`Show all ${inCat} photos`, `Lihat semua ${inCat} gambar`)}</button>` : ''}</div>`;
  };
  GV.binds.house = () => {
    const bindOut = () => SH.$$('[data-outmode]').forEach((b) => b.addEventListener('click', () => { GV.outMode = b.dataset.outmode; const el = SH.$('#hs-out'); if (el) { el.innerHTML = GV.outInHTML(); bindOut(); } }));
    bindOut();
    const bindNb = () => SH.$$('[data-nbcat]').forEach((b) => b.addEventListener('click', () => { GV.nbCat = b.dataset.nbcat; const el = SH.$('#nearby'); if (el) { el.outerHTML = GV.nearbyHTML(); bindNb(); const c = SH.$('[data-nbcat][aria-selected="true"]'); if (c) c.scrollIntoView({ block: 'nearest', inline: 'center' }); } }));
    bindNb();
    GV.bindJump();
    const b = document.querySelector('[data-galall]'); if (b) b.onclick = () => { GV.galAll = true; GV.render(false); };
  };
})();
