/* Host · New booking: 4-step wizard, tap calendar (busy nights blocked), guest steppers, time chips, sticky price */
(function () {
  const SH = window.SH, { $, $$, esc, icon } = SH, H = window.HV, S = H.s;
  const { L, T, save, today, live, chan, isOTA, guestLink, thumb, dates, payOk, rentState, rentChip, statusChip, stayChip, income, propShort, card, h3, empty, tasks, taskRow, badge, bkRow, STAY, HK, NAV } = H;
  const render = (...a) => H.render(...a), openBk = (...a) => H.openBk(...a), tplSheet = (...a) => H.tplSheet(...a), renderList = (...a) => H.renderList(...a), salesNums = (...a) => H.salesNums(...a), nbReset = (...a) => H.nbReset(...a), docHTML = (...a) => H.docHTML(...a), act = (...a) => H.act(...a);
  H.nbReset = () => { S.nb = { step: 1, prop: 'kj', unit: 'kj', channel: 'direct', checkIn: null, checkOut: null, ciTime: '15:00', adults: 2, children: 0, full: '', pref: '', phone: '', ref: '', custom: '', platform: '', overReason: 'special', discount: 0, note: '', created: null }; };
  H.nbReset();
  /* ================= pricing engine (demo, editable rates in Settings) =================
     Direct: weekday/weekend nights × direct rate (weekend = Fri & Sat nights).
     Airbnb/Agoda/Booking: reference rate is only an ESTIMATE — host may key in the actual platform amount.
     Manual price is optional (special rate, promo, negotiated) and is written to the price log. */
  const rateSet = (prop, unit, channel) => {
    const st = SH.state.settings, src = channel === 'direct' ? st.rates : (st.otaRates || {});
    return ((src[prop] || {})[unit]) || { wd: null, we: null };
  };
  const has = (v) => v != null && v !== '' && !isNaN(Number(v));
  function priceOf(n) {
    const nights = n.checkIn && n.checkOut ? SH.nights(n.checkIn, n.checkOut) : 0, ota = n.channel !== 'direct', r = rateSet(n.prop, n.unit, n.channel);
    const res = { nights: Math.max(0, nights), ota, wd: has(r.wd) ? Number(r.wd) : null, we: has(r.we) ? Number(r.we) : null, wdN: 0, weN: 0, lines: [], calc: null };
    if (!(nights > 0)) return res;
    for (let i = 0; i < nights; i++) { const d = SH.addDays(SH.parse(n.checkIn), i), we = SH.isWeekend(d), iso = SH.iso(d), cu = !ota && SH.rateOn ? SH.rateOn(n.prop, n.unit, iso, { wd: res.wd, we: res.we }, (SH.state.settings.dateRates || {})[n.prop]) : null, custom = cu && cu.kind === 'custom'; res.lines.push({ d: iso, we, custom, rate: custom ? cu.v : we ? res.we : res.wd }); if (custom) { res.cuN = (res.cuN || 0) + 1; res.cuSum = (res.cuSum || 0) + cu.v; } else we ? res.weN++ : res.wdN++; }
    const ok = (!res.wdN || res.wd != null) && (!res.weN || res.we != null);
    res.calc = ok ? res.wdN * (res.wd || 0) + res.weN * (res.we || 0) + (res.cuSum || 0) : null;
    return res;
  }
  const REASONS = () => [['special', L('Special rate', 'Harga khas')], ['promo', L('Promotion', 'Promosi')], ['negotiated', L('Negotiated', 'Dirunding')], ['repeat', L('Repeat guest', 'Tetamu berulang')], ['other', L('Other', 'Lain-lain')]];
  H.REASONS = REASONS;
  H.reasonLabel = (k) => (REASONS().find((x) => x[0] === k) || [k, k || '—'])[1];
  H.quote = (n) => {
    const p = priceOf(n), st = SH.state.settings;
    const platform = p.ota && Number(n.platform) > 0 ? Number(n.platform) : null, over = Number(n.custom) > 0 ? Number(n.custom) : null;
    const dep = n.channel === 'direct' && st.channelDeposit.direct ? Number(st.deposits[n.prop]) || 0 : 0;
    let base, mode;
    if (over != null) { base = over; mode = 'override'; } else if (platform != null) { base = platform; mode = 'platform'; } else { base = p.calc; mode = p.ota ? 'estimate' : 'auto'; }
    const disc = Math.max(0, Number(n.discount) || 0), accom = base == null ? null : Math.max(0, base - disc);
    return Object.assign(p, { platform, over, base, mode, disc, dep, accom, payable: accom == null ? null : p.ota ? dep : accom + dep, reason: n.overReason || 'special', channel: n.channel });
  };
  /* clear price breakdown (used in New booking, review, booking sheet) */
  H.priceBreak = (q) => {
    const ch = T(SH.CHANNELS[q.channel] || SH.CHANNELS.direct), row = (l, v, cls = '') => `<div class="pb-row ${cls}"><span>${l}</span><b>${v}</b></div>`;
    const ratePart = (n, r, lbl) => n ? row(`${lbl} · ${n} × ${r == null ? '—' : SH.rm(r)}`, r == null ? '—' : SH.rm(n * r), q.mode === 'auto' || q.mode === 'estimate' ? '' : 'muted strike') : '';
    let h = `<div class="pb">`;
    h += ratePart(q.wdN, q.wd, q.ota ? L('Weekday (reference)', 'Hari biasa (rujukan)') : L('Weekday nights', 'Malam hari biasa'));
    h += ratePart(q.weN, q.we, q.ota ? L('Weekend (reference)', 'Hujung minggu (rujukan)') : L('Weekend nights (Fri–Sat)', 'Malam hujung minggu (Jum–Sab)'));
    if (q.cuN) h += row(`${L('Custom date price', 'Harga tarikh khas')} · ${q.cuN} ${L('night(s)', 'malam')}`, SH.rm(q.cuSum), q.mode === 'auto' ? '' : 'muted strike');
    if (q.mode === 'estimate' && q.calc != null) h += `<p class="tiny muted pb-note">${L(`Estimate only — ${ch} price varies with fees & promotions. Key in the actual platform amount if you have it.`, `Anggaran sahaja — harga ${ch} berubah ikut caj & promosi. Masukkan jumlah sebenar platform jika ada.`)}</p>`;
    if (q.mode === 'platform') h += row(L(`Actual ${ch} amount`, `Jumlah sebenar ${ch}`), SH.rm(q.platform));
    if (q.mode === 'override') h += row(`${L('Manual price', 'Harga manual')} · ${H.reasonLabel(q.reason)}`, SH.rm(q.over));
    if (q.disc) h += row(L('Discount', 'Diskaun'), '− ' + SH.rm(q.disc), 'good');
    h += row(L('Accommodation', 'Penginapan'), q.accom == null ? '—' : SH.rm(q.accom), 'sub');
    if (q.dep) h += row(L('Refundable security deposit', 'Deposit keselamatan (dipulangkan)'), SH.rm(q.dep), 'muted');
    h += q.ota ? row(L('Paid by guest', 'Dibayar tetamu'), L(`Through ${ch}`, `Melalui ${ch}`), 'total') : row(L('Total payable', 'Jumlah perlu dibayar'), q.payable == null ? '—' : SH.rm(q.payable), 'total');
    if (!q.ota && q.dep) h += `<p class="tiny muted pb-note">${L('Deposit is refunded after checkout — it is not income.', 'Deposit dipulangkan selepas checkout — bukan pendapatan.')}</p>`;
    return h + '</div>';
  };
  /* price of an existing booking (uses its stored price record) */
  H.bkQuote = (b) => {
    const pr = b.price || {};
    const q = H.quote({ prop: b.prop, unit: b.unit, channel: b.channel, checkIn: b.checkIn, checkOut: b.checkOut, discount: b.discount, platform: pr.platform, custom: pr.over, overReason: pr.reason });
    if (!b.price && b.rent != null && q.calc !== Number(b.rent)) { q.over = Number(b.rent); q.base = q.over; q.mode = 'override'; q.reason = 'other'; q.accom = Math.max(0, q.base - q.disc); q.payable = q.ota ? q.dep : q.accom + q.dep; }
    q.dep = b.deposit.required ? Number(b.deposit.amount) || 0 : 0; if (!q.ota && q.accom != null) q.payable = q.accom + q.dep;
    return q;
  };
  /* edit price of an existing booking — every change goes to the price log */
  H.priceEdit = (b) => {
    const q = H.bkQuote(b), ota = q.ota;
    const s = SH.sheet(L('Change price', 'Ubah harga') + ` · ${b.id}`, `<div class="stack">
      <p class="small muted">${L('Now', 'Sekarang')}: <b>${q.base == null ? '—' : SH.rm(q.base)}</b> ${q.calc != null ? `· ${ota ? L('reference', 'rujukan') : L('rate calc', 'kiraan kadar')} ${SH.rm(q.calc)}` : ''}</p>
      <div class="field"><label for="peAmt">${ota ? L(`Actual ${chan(b)} amount (RM)`, `Jumlah sebenar ${chan(b)} (RM)`) : L('New accommodation price (RM)', 'Harga penginapan baru (RM)')}</label><input class="input" id="peAmt" type="number" min="0" inputmode="numeric" value="${q.base ?? ''}"></div>
      ${ota ? '' : `<div class="field"><span class="label">${L('Reason', 'Sebab')}</span>${SH.chips('peR', REASONS().map(([v, l]) => ({ v, label: l })), 'special')}</div>`}
      <div class="field"><label for="peNote">${L('Note (optional)', 'Nota (pilihan)')}</label><input class="input" id="peNote"></div>
      <div class="row wrapf" style="gap:8px"><button class="btn primary" id="peSave">${L('Save price', 'Simpan harga')}</button>${q.calc != null && !ota ? `<button class="btn ghost" id="peAuto">${L('Back to rate calculation', 'Kembali ke kiraan kadar')} (${SH.rm(q.calc)})</button>` : ''}</div>
      <p class="tiny muted">${L('Every change is recorded in the price log (who, when, from → to, reason).', 'Setiap perubahan direkod dalam log harga (siapa, bila, dari → ke, sebab).')}</p></div>`);
    const commit = (to, reason, kind) => {
      if (H.isLive) return H.livePrice(b, to, reason, kind, (s.querySelector('#peNote').value || '').trim());
      const from = q.base;
      b.priceLog = b.priceLog || []; b.priceLog.push({ at: new Date(SH.nowMs()).toISOString(), by: 'Host', from, to, reason, kind, note: (s.querySelector('#peNote').value || '').trim() });
      b.rent = to; b.price = Object.assign({}, b.price || {}, kind === 'auto' ? { mode: 'auto', over: null, platform: null } : ota ? { mode: 'platform', platform: to, over: null } : { mode: 'override', over: to, reason });
      SH.log(b, `Price changed ${SH.rm(from || 0)} → ${SH.rm(to)} (${H.reasonLabel(reason)})`, `Harga diubah ${SH.rm(from || 0)} → ${SH.rm(to)} (${H.reasonLabel(reason)})`);
      save(); SH.closeSheet(); SH.toast(L('Price saved & logged', 'Harga disimpan & direkod'), 'ok'); render(); H.openBk(b.id, true);
    };
    s.querySelector('#peSave').onclick = () => { const v = Number(s.querySelector('#peAmt').value); if (!(v > 0)) { SH.toast(L('Enter an amount', 'Masukkan jumlah'), 'bad'); return; } commit(v, ota ? 'platform' : SH.chipVal(s, 'peR') || 'special', ota ? 'platform' : 'override'); };
    const au = s.querySelector('#peAuto'); if (au) au.onclick = () => commit(q.calc, 'auto', 'auto');
  };
  H.priceCard = (b) => {
    const q = H.bkQuote(b), log = b.priceLog || [];
    return `<div class="card flat tight"><div class="card-h"><h2 class="h3">${icon('receipt')}${L('Price', 'Harga')}</h2><button class="btn ghost sm" data-a="price_edit">${icon('edit', 'sm')}${L('Change', 'Ubah')}</button></div>${H.priceBreak(q)}
      ${log.length ? `<details class="acc" style="margin-top:10px"><summary>${icon('list', 'sm')}<span>${L('Price log', 'Log harga')} (${log.length})</span><span class="chev">${icon('chevron', 'sm')}</span></summary><div class="acc-b"><ul class="list small">${log.slice().reverse().map((x) => `<li><span style="flex:1">${SH.fmtStamp(x.at)} · ${esc(x.by)}<br><span class="tiny muted">${H.reasonLabel(x.reason)}${x.note ? ' · ' + esc(x.note) : ''}</span></span><b>${x.from == null ? '—' : SH.rm(x.from)} → ${SH.rm(x.to)}</b></li>`).join('')}</ul></div></details>` : ''}</div>`;
  };
  function nbErrors(n, step) {
    const e = {}, max = SH.PROPS[n.prop].units[n.unit].max, pax = n.adults + n.children;
    if (step >= 2) {
      if (!((n.checkOut ? SH.nights(n.checkIn, n.checkOut) : 0) > 0)) e.dates = L('Tap a check-in and a checkout date', 'Tekan tarikh check-in dan checkout');
      else if (n.checkIn < today()) e.dates = L('Check-in cannot be in the past', 'Check-in tidak boleh pada tarikh lepas');
      if (n.adults < 1) e.pax = L('At least 1 adult', 'Sekurang-kurangnya 1 dewasa');
      else if (pax > max) e.pax = L(`Max ${max} guests for this unit (incl. children)`, `Maksimum ${max} tetamu untuk unit ini (termasuk kanak-kanak)`);
      if (!e.dates && SH.conflicts(n).length) e.conflict = SH.conflicts(n);
    }
    if (step >= 3) {
      if (n.full.trim().length < 3) e.full = L('Enter the guest’s full name', 'Masukkan nama penuh tetamu');
      if (!n.pref.trim()) e.pref = L('Enter a preferred name', 'Masukkan nama panggilan');
      if (H.quote(n).accom == null) e.rent = n.channel === 'direct' ? L('No rate set for this home — set it in Settings or enter a manual price', 'Tiada kadar untuk rumah ini — tetapkan di Tetapan atau masukkan harga manual') : L('No reference rate — enter the actual platform amount', 'Tiada kadar rujukan — masukkan jumlah sebenar platform');
      if (n.channel !== 'direct' && !n.ref.trim()) e.ref = L('Enter the platform confirmation code', 'Masukkan kod pengesahan platform');
    }
    return e;
  }
  function nbRead() {
    const g = (id) => { const el = $('#' + id); return el ? el.value : null; }, n = S.nb;
    if (g('nbFull') != null) { n.full = g('nbFull'); n.pref = g('nbPref'); n.phone = g('nbPhone'); n.ref = g('nbRef'); n.note = g('nbNote'); }
    if (g('nbCustom') != null) n.custom = g('nbCustom');
    if (g('nbPlat') != null) n.platform = g('nbPlat');
  }

  H.priceOf = priceOf; H.nbErrors = nbErrors;
  const stepper = (k, v, min, max) => `<div class="stepper-n"><button type="button" class="icon-btn" data-nbstep="${k}" data-d="-1" aria-label="−" ${v <= min ? 'disabled' : ''}>−</button><output aria-live="polite">${v}</output><button type="button" class="icon-btn" data-nbstep="${k}" data-d="1" aria-label="+" ${v >= max ? 'disabled' : ''}>+</button></div>`;

  H.stickySum = (p, n) => `<div class="card tint sand" style="padding:14px 16px;box-shadow:var(--sh-2)"><div class="row spread wrapf" style="gap:10px"><div class="small"><b>${p.nights || 0} ${L('night(s)', 'malam')}</b> · ${SH.unitLabel({ prop: n.prop, unit: n.unit })}<div class="tiny muted">${p.wdN ? `${p.wdN} ${L('weekday', 'hari biasa')}` : ''}${p.wdN && p.weN ? ' + ' : ''}${p.weN ? `${p.weN} ${L('weekend', 'hujung minggu')}` : ''}${p.accom != null ? ` · ${L('Stay', 'Penginapan')} ${SH.rm(p.accom)}` : ''}${p.dep ? ` + ${L('deposit', 'deposit')} ${SH.rm(p.dep)}` : ''}${p.mode === 'override' ? ' · ' + L('manual', 'manual') : p.mode === 'estimate' ? ' · ' + L('estimate', 'anggaran') : ''}</div></div><div class="amount" style="font-size:22px">${p.ota ? L('Via platform', 'Melalui platform') : p.payable == null ? '—' : SH.rm(p.payable)}</div></div></div>`;
  H.views.new = () => {
    const n = S.nb, u = SH.PROPS[n.prop].units[n.unit], err = nbErrors(n, n.step), dep = n.channel === 'direct' && SH.state.settings.channelDeposit.direct ? SH.state.settings.deposits[n.prop] : 0;
    const p = H.quote(n);
    const labels = [L('Home', 'Rumah'), L('Dates', 'Tarikh'), L('Guest', 'Tetamu'), L('Review', 'Semak')];
    if (n.created) {
      const b = SH.byId(n.created);
      return `<div class="stack-lg fade-in" style="max-width:720px">${card('', `<div style="text-align:center" class="stack"><img src="assets/mascot/thanks.webp" alt="" style="width:110px;margin:0 auto"><h2>${L('Booking created', 'Tempahan dicipta')} · ${b.id}</h2><p class="muted">${esc(b.guest.full)} · ${propShort(b.prop)} · ${SH.unitLabel(b)} · ${dates(b)}</p>
        ${H.isLive ? `<div class="row wrapf" style="gap:8px;justify-content:center"><button class="btn primary" data-mklink="${b.id}">${icon('send', 'sm')}${L('Create guest link', 'Jana pautan tetamu')}</button><button class="btn ghost" data-open="${b.id}">${L('View booking', 'Lihat tempahan')}</button><button class="btn ghost" data-nbreset>${L('New booking', 'Tempahan baru')}</button></div>
        <p class="tiny muted">${L('Saved to your Google Sheet. The guest link is private: it is shown once, with a WhatsApp button. Making a new one stops the old one.', 'Disimpan dalam Google Sheet anda. Pautan tetamu adalah peribadi: dipapar sekali sahaja, dengan butang WhatsApp. Menjana pautan baharu membatalkan yang lama.')}</p></div>` : `<div class="row" style="gap:8px"><input class="input" readonly value="${guestLink(b)}" aria-label="${L('Guest link', 'Pautan tetamu')}"><button class="btn soft" data-cplink="${b.id}">${icon('copy', 'sm')}${L('Copy', 'Salin')}</button></div>
        <div class="row wrapf" style="gap:8px;justify-content:center"><button class="btn primary" data-tplnew="${b.id}">${icon('chat', 'sm')}${L('Confirmation message', 'Mesej pengesahan')}</button><a class="btn ghost" href="${guestLink(b)}" target="_blank" rel="noopener">${L('Open guest view', 'Buka paparan tetamu')}</a><button class="btn ghost" data-open="${b.id}">${L('View booking', 'Lihat tempahan')}</button><button class="btn ghost" data-nbreset>${L('New booking', 'Tempahan baru')}</button></div>
        <p class="tiny muted">${L('Mock ID & token (demo). Nothing was sent or charged.', 'ID & token rekaan (demo). Tiada yang dihantar atau dicaj.')}</p></div>`}`, 'deco')}</div>`;
    }
    let inner = '';
    if (n.step === 1) {
      const opts = [['kj', 'kj'], ['kk', 'room1'], ['kk', 'room2'], ['kk', 'entire']];
      inner = `<div class="grid g2 collapse">${opts.map(([pp, uu]) => { const uo = SH.PROPS[pp].units[uu], on = n.prop === pp && n.unit === uu; return `<button type="button" class="l-card pick" data-pick="${pp}:${uu}" aria-pressed="${on}" style="cursor:pointer;${on ? 'outline:3px solid var(--mocha-800);outline-offset:-3px' : ''}">${SH.pic(uo.hero || SH.PROPS[pp].hero, { sizes: '300px', style: 'aspect-ratio:16/8;object-fit:cover;width:100%' })}<span class="b"><b>${propShort(pp)} · ${T(uo.label)}</b><span class="tiny muted">${L('Max', 'Maks')} ${uo.max} · ${uo.beds.map(T).join(' · ')}</span></span></button>`; }).join('')}</div>
        <div class="field" style="margin-top:16px"><span class="label">${L('Booked via', 'Ditempah melalui')}</span>${SH.chips('nbch', Object.keys(SH.CHANNELS).map((c) => ({ v: c, label: T(SH.CHANNELS[c]) })), n.channel)}<span class="hint">${n.channel === 'direct' ? L(`Direct: deposit ${SH.rm(SH.state.settings.deposits[n.prop])} + guest registration link.`, `Terus: deposit ${SH.rm(SH.state.settings.deposits[n.prop])} + pautan pendaftaran tetamu.`) : L('Platform booking: no external QR or deposit by default.', 'Tempahan platform: tiada QR atau deposit luar secara lalai.')}</span></div>
        ${n.prop === 'kk' ? `<div class="notice info" style="margin-top:12px">${icon('info')}<div class="small">${L('Dual-key: Room 1 blocks Room 1 + Entire · Room 2 blocks Room 2 + Entire · Entire blocks all.', 'Dual-key: Room 1 sekat Room 1 + Seluruh · Room 2 sekat Room 2 + Seluruh · Seluruh sekat semua.')}</div></div>` : ''}`;
    } else if (n.step === 2) {
      inner = `<div id="nbDp"></div>${err.dates && n.checkIn ? `<p class="small" style="color:var(--bad-fg);margin-top:6px">${err.dates}</p>` : ''}
        <div class="field" style="margin-top:16px"><span class="label">${L('Check-in time', 'Waktu check-in')}</span>${SH.chips('nbci', [['12:00', L('early', 'awal')], ['13:00', L('early', 'awal')], ['14:00', L('early', 'awal')], ['15:00', L('standard', 'biasa')]].map(([v, sub]) => ({ v, label: SH.fmtTime(v), sub })), n.ciTime)}<span class="hint">${L('Checkout by', 'Checkout sebelum')} ${SH.fmtTime(SH.state.settings.hours.out)}</span></div>
        <div class="grid g2" style="margin-top:14px"><div class="field"><span class="label">${L('Adults', 'Dewasa')}</span>${stepper('adults', n.adults, 1, u.max)}</div><div class="field"><span class="label">${L('Children', 'Kanak-kanak')}</span>${stepper('children', n.children, 0, u.max - 1)}</div></div>
        <div class="field ${err.pax ? 'invalid' : ''}"><span class="hint">${L('Capacity', 'Kapasiti')}: <b>${n.adults + n.children} / ${u.max}</b> ${n.prop === 'kj' ? L('(Kajang 2 strictly max 5)', '(Kajang 2 maksimum 5)') : ''}</span><span class="err">${err.pax || ''}</span></div>
        ${err.conflict ? `<div class="notice bad" style="margin-top:12px">${icon('alert')}<div><b>${L('Not available', 'Tidak tersedia')}</b>${L('Blocked by', 'Disekat oleh')} ${err.conflict.map((x) => `${x.id} (${SH.fmtDate(x.checkIn)}–${SH.fmtDate(x.checkOut)})`).join('; ')}</div></div>` : !err.dates && !err.pax ? `<div class="notice ok" style="margin-top:12px">${icon('checkc')}<div><b>${L('Available', 'Tersedia')}</b>${p.nights} ${L('night(s) · no conflicts', 'malam · tiada konflik')}</div></div>` : ''}`;
    } else if (n.step === 3) {
      inner = `<div class="grid g2 collapse"><div class="field ${err.full ? 'invalid' : ''}"><label for="nbFull">${L('Full name', 'Nama penuh')}</label><input id="nbFull" class="input" value="${esc(n.full)}" autocomplete="off" placeholder="${L('Fictional for demo', 'Rekaan untuk demo')}"><span class="err">${err.full || ''}</span></div>
        <div class="field ${err.pref ? 'invalid' : ''}"><label for="nbPref">${L('Preferred name', 'Nama panggilan')}</label><input id="nbPref" class="input" value="${esc(n.pref)}" autocomplete="off"><span class="err">${err.pref || ''}</span></div>
        <div class="field"><label for="nbPhone">${L('Phone (demo — do not enter real numbers)', 'Telefon (demo — jangan masukkan nombor sebenar)')}</label><input id="nbPhone" class="input" value="${esc(n.phone)}" inputmode="tel" placeholder="+60 12-000 0000"></div>
        <div class="field ${err.ref ? 'invalid' : ''}"><label for="nbRef">${n.channel === 'direct' ? L('Reference (optional)', 'Rujukan (pilihan)') : L('Platform confirmation code', 'Kod pengesahan platform')}</label><input id="nbRef" class="input" value="${esc(n.ref)}"><span class="err">${err.ref || ''}</span></div></div>
        <div class="card flat tight sand" style="margin-top:14px"><div class="card-h"><h2 class="h3">${icon('receipt')}${L('Price', 'Harga')}</h2>${SH.chip(p.ota ? 'info' : 'ok', p.ota ? L('Platform booking', 'Tempahan platform') : L('Auto-calculated', 'Dikira automatik'), false)}</div>
          <div id="nbBreak">${H.priceBreak(p)}</div>
          ${p.ota ? `<div class="field ${err.rent ? 'invalid' : ''}" style="margin-top:12px"><label for="nbPlat">${L(`Actual ${T(SH.CHANNELS[n.channel])} amount (RM) — optional`, `Jumlah sebenar ${T(SH.CHANNELS[n.channel])} (RM) — pilihan`)}</label><input id="nbPlat" class="input" type="number" min="0" inputmode="numeric" value="${esc(n.platform)}" placeholder="${p.calc ?? ''}"><span class="hint">${L('Copy the guest total from the platform. Leave blank to keep the reference estimate.', 'Salin jumlah tetamu dari platform. Biarkan kosong untuk guna anggaran rujukan.')}</span><span class="err">${err.rent || ''}</span></div>` : ''}
          <details class="acc" style="margin-top:12px" ${n.custom || (!p.ota && err.rent) ? 'open' : ''}><summary>${icon('edit', 'sm')}<span>${L('Special price / manual override (optional)', 'Harga khas / ubah manual (pilihan)')}</span><span class="chev">${icon('chevron', 'sm')}</span></summary><div class="acc-b">
            <div class="field ${!p.ota && err.rent ? 'invalid' : ''}"><label for="nbCustom">${L('Accommodation price (RM)', 'Harga penginapan (RM)')}</label><input id="nbCustom" class="input" type="number" min="0" inputmode="numeric" value="${esc(n.custom)}" placeholder="${p.calc ?? ''}"><span class="hint">${L('Leave blank to use the calculated price.', 'Biarkan kosong untuk guna harga dikira.')}</span><span class="err">${!p.ota ? err.rent || '' : ''}</span></div>
            <div class="field" style="margin-top:8px"><span class="label">${L('Reason (saved in price log)', 'Sebab (direkod dalam log harga)')}</span>${SH.chips('nbreason', H.REASONS().map(([v, l]) => ({ v, label: l })), n.overReason)}</div></div></details>
          <div class="field" style="margin-top:12px"><span class="label">${L('Discount', 'Diskaun')}</span>${SH.chips('nbdisc', [0, 10, 20, 50].map((v) => ({ v, label: v ? SH.rm(v) : L('None', 'Tiada') })), n.discount || 0)}</div></div>
        <div class="field" style="margin-top:12px"><label for="nbNote">${L('Internal note', 'Nota dalaman')}</label><textarea id="nbNote" class="input">${esc(n.note)}</textarea></div>`;
    } else {
      inner = `<dl class="kv"><dt>${L('Home', 'Rumah')}</dt><dd>${propShort(n.prop)} · ${T(u.label)}</dd><dt>${L('Channel', 'Saluran')}</dt><dd>${T(SH.CHANNELS[n.channel])}${n.ref ? ' · ' + esc(n.ref) : ''}</dd><dt>${L('Dates', 'Tarikh')}</dt><dd>${SH.fmtDate(n.checkIn)} ${SH.fmtTime(n.ciTime)} → ${SH.fmtDate(n.checkOut)} (${p.nights} ${L('nights', 'malam')})</dd><dt>${L('Guests', 'Tetamu')}</dt><dd>${n.adults + n.children} / ${u.max}</dd><dt>${L('Guest', 'Tetamu')}</dt><dd>${esc(n.full)} (${esc(n.pref)})</dd></dl>
        <div class="card flat tight sand" style="margin-top:12px"><div class="card-h"><h2 class="h3">${icon('receipt')}${L('Price breakdown', 'Pecahan harga')}</h2></div>${H.priceBreak(p)}</div>
        ${err.conflict ? `<div class="notice bad" style="margin-top:12px">${icon('alert')}<div>${L('Conflict appeared — go back to dates.', 'Konflik wujud — kembali ke tarikh.')}</div></div>` : `<div class="notice ok" style="margin-top:12px">${icon('shield')}<div class="small">${L('Creating generates a mock booking ID and a private guest link. No message is sent and no payment is taken.', 'Mencipta akan menjana ID tempahan rekaan dan pautan tetamu peribadi. Tiada mesej dihantar dan tiada bayaran diambil.')}</div></div>`}`;
    }
    const sum = n.step >= 2 ? `<div class="sticky-sum" id="nbSum">${H.stickySum(p, n)}</div>` : '';
    return `<div class="stack-lg fade-in" style="max-width:820px">${SH.stepperHTML(labels, n.step - 1)}${card(`<h2 class="h3">${labels[n.step - 1]}</h2><span class="tiny muted">${L('Step', 'Langkah')} ${n.step}/4</span>`, inner)}
      <div class="row spread"><button class="btn ghost" data-nb="back" ${n.step === 1 ? 'disabled' : ''}>${icon('left', 'sm')}${L('Back', 'Kembali')}</button>${n.step < 4 ? `<button class="btn primary" data-nb="next">${L('Continue', 'Teruskan')}${icon('right', 'sm')}</button>` : `<button class="btn sage" data-nb="create" ${err.conflict ? 'disabled' : ''}>${icon('checkc', 'sm')}${L('Create booking', 'Cipta tempahan')}</button>`}</div>${sum}</div>`;
  };
  H.after.new = () => {
    const el = $('#nbDp'); if (!el) return;
    const n = S.nb;
    SH.datePicker(el, { start: n.checkIn, end: n.checkOut, min: today(), busy: SH.busyNights(n.prop, n.unit), onChange: (a, b) => { n.checkIn = a; n.checkOut = b; if (b) render(); } });
  };
  document.addEventListener('chips', (e) => {
    if (S.route !== 'new') return;
    const n = S.nb, v = e.detail.value;
    if (e.detail.name === 'nbch') { n.channel = v; render(); }
    if (e.detail.name === 'nbci') n.ciTime = v;
    if (e.detail.name === 'nbdisc') { nbRead(); n.discount = +v; render(); }
    if (e.detail.name === 'nbreason') { nbRead(); n.overReason = v; render(); }
  });
  document.addEventListener('input', (e) => {
    if (S.route !== 'new' || !['nbCustom', 'nbPlat'].includes(e.target.id)) return;
    nbRead(); const q = H.quote(S.nb), bk = $('#nbBreak'), sm = $('#nbSum');
    if (bk) bk.innerHTML = H.priceBreak(q); if (sm) sm.innerHTML = H.stickySum(q, S.nb);
  });
  H.nbRead = nbRead;
  function nbCreate() { if (H.isLive) return H.liveCreate(S.nb);
    const n = S.nb, pre = n.prop === 'kj' ? 'SH-KJ2-' : 'SH-KK-';
    const num = Math.max(0, ...SH.state.bookings.map((b) => Number(b.id.split('-').pop()) || 0)) + 1;
    const id = pre + String(num).padStart(3, '0');
    const token = 'demo-' + (n.pref.toLowerCase().replace(/[^a-z]/g, '').slice(0, 8) || 'guest') + '-' + Math.random().toString(36).slice(2, 6);
    const q = H.quote(n), rent = q.base;
    const dep = n.channel === 'direct' && SH.state.settings.channelDeposit.direct ? SH.state.settings.deposits[n.prop] : 0;
    const b = {
      id, token, prop: n.prop, unit: n.unit, guest: { full: n.full.trim(), pref: n.pref.trim(), phone: n.phone.trim() || '(demo)' }, adults: n.adults, children: n.children, checkIn: n.checkIn, checkOut: n.checkOut,
      channel: n.channel, ref: n.ref.trim() || (n.channel === 'direct' ? 'WA-DIRECT' : '—'), rent, discount: q.disc, price: { mode: q.mode, wdN: q.wdN, weN: q.weN, wd: q.wd, we: q.we, calc: q.calc, platform: q.platform, over: q.over, reason: q.mode === 'override' ? q.reason : null }, priceLog: q.mode === 'override' || q.mode === 'platform' ? [{ at: new Date(SH.nowMs()).toISOString(), by: 'Host', from: q.calc, to: q.base, reason: q.mode === 'platform' ? 'platform' : q.reason, kind: q.mode, note: '' }] : [], note: n.note, status: 'confirmed', staff: 'Host',
      fees: { cleaning: 0, ota: n.channel === 'direct' ? 0 : Math.round(rent * 0.15), late: 0 },
      deposit: { required: dep > 0, amount: dep, state: dep > 0 ? 'awaiting' : 'na' },
      reg: { arrival: false, rules: false, rulesAt: null, transport: null, vehicles: [], eta: '' }, access: 'locked', stay: 'booked', hk: 'ready', keysReturned: false, keyPhoto: null, refundInfo: null, payments: [], timeline: []
    };
    if (n.ciTime && n.ciTime < '15:00') b.timeReq = { kind: 'early', time: n.ciTime, state: 'approved', fee: 0 }; b.review = null; b.timeline = b.timeline || [];
    SH.log(b, `Booking created (${T(SH.CHANNELS[n.channel])}) by host`, `Tempahan dicipta (${T(SH.CHANNELS[n.channel])}) oleh host`);
    SH.state.bookings.push(b); save(); n.created = id; SH.confetti(); SH.toast(L('Booking created', 'Tempahan dicipta'), 'ok');
  }
  H.nbCreate = nbCreate;
})();
