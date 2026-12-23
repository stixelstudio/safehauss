/* Host · Bookings: list + search, 14-day & month calendars (tap to create), booking detail in tabs, actions */
(function () {
  const SH = window.SH, { $, $$, esc, icon } = SH, H = window.HV, S = H.s;
  const { L, T, save, today, live, chan, isOTA, guestLink, thumb, dates, payOk, rentState, rentChip, statusChip, stayChip, income, propShort, card, h3, empty, tasks, taskRow, badge, bkRow, STAY, HK, NAV } = H;
  const render = (...a) => H.render(...a), renderList = (...a) => H.renderList(...a), salesNums = (...a) => H.salesNums(...a), nbRead = (...a) => H.nbRead(...a), nbReset = (...a) => H.nbReset(...a), nbErrors = (...a) => H.nbErrors(...a), nbCreate = (...a) => H.nbCreate(...a), priceOf = (...a) => H.priceOf(...a), docHTML = (...a) => H.docHTML(...a);
  const FILTERS = () => [
    ['all', L('All', 'Semua')], ['action', L('Needs action', 'Perlu tindakan')], ['upcoming', L('Upcoming', 'Akan datang')], ['inhouse', L('In-house', 'Menginap')],
    ['reg', L('Registration incomplete', 'Pendaftaran belum lengkap')], ['conflict', L('Conflicts', 'Konflik')], ['past', L('Past', 'Lepas')], ['cancelled', L('Cancelled', 'Dibatalkan')]
  ];
  function filtered() {
    const td = today(), q = S.bf.q.trim().toLowerCase();
    return SH.state.bookings.filter((b) => {
      if (S.bf.prop !== 'all' && b.prop !== S.bf.prop) return false;
      if (q && ![b.id, b.guest.full, b.guest.pref, b.ref, SH.unitLabel(b)].join(' ').toLowerCase().includes(q)) return false;
      if (S.bf.tab === 'cancelled') return b.status === 'cancelled';
      if (b.status === 'cancelled') return S.bf.tab === 'all';
      return { all: true, action: !!H.nextTask(b), upcoming: b.checkIn > td, inhouse: b.checkIn <= td && b.checkOut >= td && b.stay !== 'checked_out', reg: !SH.regComplete(b) && b.checkOut >= td, conflict: SH.conflicts(b, b.id).length > 0, past: b.checkOut < td || b.stay === 'checked_out' }[S.bf.tab];
    }).sort((a, b) => { const fa = a.checkOut >= td, fb = b.checkOut >= td; return fa !== fb ? (fa ? -1 : 1) : fa ? a.checkIn.localeCompare(b.checkIn) : b.checkIn.localeCompare(a.checkIn); });
  }
  /* ---------- 14-day calendar: Kajang row + ONE merged Sutera Bay row (R1 top · R2 bottom · Entire full) ---------- */
  function cal14() {
    const days = Array.from({ length: 14 }, (_, i) => SH.addDays(SH.today(), i)), td = today(), sel = S.calSel;
    const occ = (p, ds) => live().filter((b) => b.prop === p && b.checkIn <= ds && b.checkOut > ds);
    const blk = (p, ds) => (SH.state.blocks || []).filter((x) => x.prop === p && x.from <= ds && x.to > ds);
    const tip = (b) => `${esc(b.guest.full)} · ${SH.unitLabel(b)} · ${SH.fmtDate(b.checkIn, { wd: false })} → ${SH.fmtDate(b.checkOut, { wd: false })} (${SH.nights(b.checkIn, b.checkOut)} ${L('nights', 'malam')}) · ${L('tap to open', 'tekan untuk buka')}`;
    const lab = (b, ds, i) => (b.checkIn === ds || i === 0) ? esc(b.guest ? b.guest.pref : '') : '';
    const selCls = (p, ds) => sel && sel.prop === p && (ds === sel.a || (sel.b && ds >= sel.a && ds < sel.b)) ? ' sel' : '';
    let h = `<div class="cal"><div class="hd"></div>${days.map((d) => { const ds = SH.iso(d); return `<div class="hd ${SH.isWeekend(d) ? 'we' : ''} ${ds === td ? 'td' : ''}">${d.toLocaleDateString(SH.lang === 'ms' ? 'ms-MY' : 'en-GB', { weekday: 'narrow' })}<br>${d.getDate()}</div>`; }).join('')}`;
    h += `<div class="lb">Kajang 2<small>${L('Entire apt', 'Apartment')}</small></div>`;
    days.forEach((d, i) => {
      const ds = SH.iso(d), on = occ('kj', ds), bl = blk('kj', ds);
      let cell = '';
      if (on.length + bl.length > 1) cell = `<i class="cf" data-open="${(on[0] || {}).id || ''}" title="${L('Conflict', 'Konflik')}: ${on.map((x) => esc(x.guest.pref) + ' ' + x.id).join(', ')}">!</i>`;
      else if (on.length) cell = `<i class="bk" data-open="${on[0].id}" title="${tip(on[0])}">${lab(on[0], ds, i)}</i>`;
      else if (bl.length) cell = `<i class="blk" data-blk="${bl[0].id}" title="${esc(bl[0].reason || '')}">${i === 0 || bl[0].from === ds ? '⛔' : ''}</i>`;
      h += `<div class="c one${selCls('kj', ds)}" data-cell="kj|${ds}">${cell}</div>`;
    });
    h += `<div class="lb">Sutera Bay<small>R1 · R2 · ${L('Entire', 'Seluruh')}</small></div>`;
    days.forEach((d, i) => {
      const ds = SH.iso(d), on = occ('kk', ds), bl = blk('kk', ds);
      const all = on.concat(bl.map((x) => ({ id: '', unit: x.unit, blk: x }))), en = all.filter((x) => x.unit === 'entire'), r1 = all.filter((x) => x.unit === 'room1'), r2 = all.filter((x) => x.unit === 'room2');
      const bad = en.length > 1 || (en.length && (r1.length || r2.length)) || r1.length > 1 || r2.length > 1;
      const one = (x, cls) => x.blk ? `<i class="blk" data-blk="${x.blk.id}">${i === 0 || x.blk.from === ds ? '⛔' : ''}</i>` : `<i class="${cls}" data-open="${x.id}" title="${tip(x)}">${lab(x, ds, i)}</i>`;
      let cell;
      if (bad) cell = `<i class="cf" data-open="${(on[0] || {}).id || ''}" style="height:39px" title="${L('Conflict', 'Konflik')}: ${on.map((x) => esc(x.guest.pref) + ' ' + x.id).join(', ')}">!</i>`;
      else if (en.length) cell = one(en[0], 'en');
      else cell = (r1.length ? one(r1[0], 'r1') : '<i class="empty"></i>') + (r2.length ? one(r2[0], 'r2') : '<i class="empty"></i>');
      h += `<div class="c${selCls('kk', ds)}" data-cell="kk|${ds}">${cell}</div>`;
    });
    return `<div class="table-wrap" tabindex="0" role="region" aria-label="Jadual / Table" style="border:0">${h}</div></div>`;
  }
  const legend = () => `<div class="row wrapf tiny muted" style="gap:14px;margin-top:10px">${[['#DCCBB8', 'Kajang 2'], ['#D9C3A9', 'Room 1'], ['#C8D8CC', 'Room 2'], ['#7A6055', L('Entire home', 'Seluruh rumah')], ['repeating-linear-gradient(-45deg,#E5DACD,#E5DACD 3px,#F7F2EC 3px,#F7F2EC 6px)', L('Blocked', 'Disekat')], ['#FBE6E3', L('Conflict', 'Konflik')]].map(([c, l]) => `<span class="row" style="gap:6px"><i style="width:14px;height:10px;border-radius:3px;background:${c};display:inline-block"></i>${l}</span>`).join('')}</div>`;

  /* ---------- month calendar ---------- */
  function calMonth() {
    const base = S.calMonth || today().slice(0, 7), [y, m] = base.split('-').map(Number), first = new Date(y, m - 1, 1), lead = (first.getDay() + 6) % 7, days = new Date(y, m, 0).getDate(), td = today();
    const wd = SH.lang === 'ms' ? ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'] : ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    let c = wd.map((w) => `<span class="wd">${w}</span>`).join('');
    for (let i = 0; i < lead; i++) c += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const ds = SH.iso(new Date(y, m - 1, d)), on = live().filter((b) => b.checkIn <= ds && b.checkOut > ds);
      const cf = on.some((b) => SH.conflicts(b, b.id).some((x) => !x.block));
      c += `<button type="button" class="d ${ds === td ? 'td' : ''}" data-day="${ds}" aria-label="${SH.fmtDate(ds, { long: true })}: ${on.length}"><span class="n">${d}</span>${on.slice(0, 3).map((b) => `<i class="${cf ? 'cf' : b.prop}">${esc(b.guest.pref)}${b.prop === 'kk' ? ' · ' + ({ room1: 'R1', room2: 'R2', entire: 'E' })[b.unit] : ''}</i>`).join('')}${on.length > 3 ? `<i>+${on.length - 3}</i>` : ''}</button>`;
    }
    return `<div class="row spread" style="margin-bottom:10px"><button class="icon-btn" data-cm="-1" aria-label="${L('Previous month', 'Bulan sebelum')}">${icon('left')}</button><b>${SH.fmtMonth(y, m)}</b><button class="icon-btn" data-cm="1" aria-label="${L('Next month', 'Bulan seterusnya')}">${icon('right')}</button></div><div class="mcal">${c}</div>
      <div class="row wrapf tiny muted" style="gap:14px;margin-top:10px"><span class="row" style="gap:6px"><i style="width:14px;height:10px;border-radius:3px;background:var(--sand-100);display:inline-block"></i>Kajang 2</span><span class="row" style="gap:6px"><i style="width:14px;height:10px;border-radius:3px;background:var(--sage-100);display:inline-block"></i>Sutera Bay</span><span>${L('Tap a day for details', 'Tekan hari untuk butiran')}</span></div>`;
  }
  H.daySheet = (ds) => {
    const on = live().filter((b) => b.checkIn <= ds && b.checkOut >= ds);
    const sh = SH.sheet(SH.fmtDate(ds, { long: true, y: true }), `<div class="stack">${on.map((b) => bkRow(b, b.checkIn === ds ? SH.chip('ok', L('Arrives', 'Tiba')) : b.checkOut === ds ? SH.chip('warn', L('Leaves', 'Keluar')) : '')).join('') || empty(L('No bookings this day', 'Tiada tempahan hari ini'))}
      <button class="btn primary block" data-newfrom="${ds}">${icon('plus', 'sm')}${L('New booking from this date', 'Tempahan baru dari tarikh ini')}</button></div>`);
    /* the page-level click handler ignores sheets, so this sheet wires its own buttons */
    sh.onclick = (e) => {
      const t = (q) => e.target.closest(q); let el;
      if ((el = t('[data-tplnew]'))) { SH.closeSheet(); return H.tplSheet(SH.byId(el.dataset.tplnew), 'confirmed'); }
      if ((el = t('[data-open]'))) { SH.closeSheet(); return openBk(el.dataset.open, false, el.dataset.tab); }
      if ((el = t('[data-newfrom]'))) { H.nbReset(); Object.assign(S.nb, { checkIn: el.dataset.newfrom, step: 1 }); SH.closeSheet(); location.hash = 'new'; }
    };
    sh.onkeydown = (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.bk-row[data-open]')) { e.preventDefault(); SH.closeSheet(); openBk(e.target.dataset.open); } };
  };

  H.views.bookings = () => {
    if (S.param) { S.bf.tab = S.param; S.param = ''; }
    const v = S.calView;
    return `<div class="stack-lg fade-in">
      ${card(`<h2 class="h3">${icon('calendar')}<span>${L('Availability', 'Kekosongan')}</span></h2><div class="seg" role="group"><button type="button" data-cv="14" aria-pressed="${v === '14'}">14 ${L('days', 'hari')}</button><button type="button" data-cv="m" aria-pressed="${v === 'm'}">${L('Month', 'Bulan')}</button></div>`,
        v === '14' ? `${S.calSel ? `<div class="notice info" style="margin-bottom:10px">${icon('info')}<div class="small" style="flex:1">${S.calSel.b ? `${SH.fmtDate(S.calSel.a)} → ${SH.fmtDate(S.calSel.b)}` : L('Now tap the checkout day on the same row.', 'Sekarang tekan hari checkout pada baris yang sama.')}</div><button class="btn ghost sm" data-calclear>${L('Clear', 'Kosongkan')}</button></div>` : `<p class="tiny muted" style="margin-bottom:8px">${icon('sparkle', 'sm')} ${L('Tip: tap a free day, then the checkout day, to start a new booking.', 'Tip: tekan hari kosong, kemudian hari checkout, untuk mula tempahan baru.')}</p>`}${cal14()}${legend()}<p class="tiny muted" style="margin-top:6px">${L('Sutera Bay dual-key: Entire blocks both rooms; a room blocks Entire.', 'Sutera Bay dual-key: Seluruh rumah sekat kedua-dua bilik; bilik sekat Seluruh rumah.')}</p>` : calMonth())}
      <div class="stack">
        <div class="row wrapf" style="gap:10px"><div class="field" style="flex:1 1 220px"><label class="sr-only" for="bkQ">${L('Search', 'Cari')}</label><input id="bkQ" class="input" type="search" placeholder="${L('Search name, ID, reference…', 'Cari nama, ID, rujukan…')}" value="${esc(S.bf.q)}"></div>
          <div class="seg" role="group" style="flex:0 1 auto">${[['all', L('All', 'Semua')], ['kj', 'Kajang 2'], ['kk', 'Sutera Bay']].map(([k, l]) => `<button type="button" data-bprop="${k}" aria-pressed="${S.bf.prop === k}">${l}</button>`).join('')}</div></div>
        <div class="pill-tabs" role="tablist">${FILTERS().map(([k, l]) => `<button role="tab" data-btab="${k}" aria-selected="${S.bf.tab === k}">${l}</button>`).join('')}</div>
        <div id="bkList"></div>
      </div></div>`;
  };
  H.renderList = () => {
    const el = $('#bkList'); if (!el) return;
    const r = filtered();
    const td = today(), wk = SH.addIso(td, 7);
    const grp = (b) => b.status === 'cancelled' ? 4 : (b.checkOut < td || b.stay === 'checked_out') ? 3 : b.checkIn <= td ? 0 : b.checkIn <= wk ? 1 : 2;
    const GL = [L('Today & in-house', 'Hari ini & menginap'), L('Next 7 days', '7 hari akan datang'), L('Later', 'Akan datang'), L('Past', 'Lepas'), L('Cancelled', 'Dibatalkan')];
    let last = -1;
    el.innerHTML = r.length ? r.map((b) => { const g = grp(b), head = g !== last ? `<h3 class="bk-grp">${GL[g]}<span>${r.filter((x) => grp(x) === g).length}</span></h3>` : ''; last = g; return head + bkRow(b, S.bf.tab === 'reg' ? `<span class="chip neutral">${SH.journey(b).regPct}%</span>` : ''); }).join('')
      : S.bf.tab === 'action' ? empty(L('Nothing needs you right now 🎉', 'Tiada tindakan diperlukan sekarang 🎉')) : empty(L('No bookings match', 'Tiada tempahan sepadan'));
  };
  H.after.bookings = () => H.renderList();

  /* tap two cells on one row → prefill a new booking */
  H.cellTap = (prop, ds) => {
    const s = S.calSel;
    if (!s || s.prop !== prop || s.b || ds <= s.a) {
      const busy = prop === 'kj' ? SH.busyNights('kj', 'kj') : null;
      if (busy && busy.has(ds)) { SH.toast(L('That night is booked', 'Malam itu sudah ditempah'), 'bad'); return; }
      S.calSel = { prop, a: ds, b: null }; render(); return;
    }
    s.b = ds; render();
    const units = prop === 'kj' ? [['kj', 'Kajang 2']] : [['room1', 'Room 1'], ['room2', 'Room 2'], ['entire', L('Entire home', 'Seluruh rumah')]];
    const free = (u) => !SH.conflicts({ prop, unit: u, checkIn: s.a, checkOut: s.b }).length;
    const sh = SH.sheet(L('New booking from calendar', 'Tempahan baru dari kalendar'), `<p><b>${SH.fmtDate(s.a)} → ${SH.fmtDate(s.b)}</b> · ${SH.nights(s.a, s.b)} ${L('night(s)', 'malam')}</p>
      <div class="stack" style="margin-top:12px">${units.map(([u, l]) => free(u) ? `<button class="btn ghost block" data-pref="${prop}:${u}">${icon('plus', 'sm')}${l} — ${L('available', 'tersedia')}</button>` : `<button class="btn ghost block" disabled>${l} — ${L('not available', 'tidak tersedia')}</button>`).join('')}</div>`);
    sh.onclick = (e) => { const p = e.target.closest('[data-pref]'); if (!p) return; const [pp, uu] = p.dataset.pref.split(':'); H.nbReset(); Object.assign(S.nb, { prop: pp, unit: uu, checkIn: s.a, checkOut: s.b, step: 2 }); S.calSel = null; SH.closeSheet(); location.hash = 'new'; };
  };

  /* =================== BOOKING DETAIL (tabs) =================== */
  const TABS = () => [['sum', L('Summary', 'Ringkasan'), 'users'], ['pay', L('Payment', 'Bayaran'), 'wallet'], ['acc', L('Access', 'Akses'), 'key'], ['stay', L('Stay', 'Penginapan'), 'door'], ['msg', L('Messages', 'Mesej'), 'chat'], ['log', L('Log', 'Log'), 'clock']];
  function openBk(id, keepScroll, tab) {
    const b = SH.byId(id); if (!b) return;
    if (tab) S.bkTab = tab; else if (!keepScroll && H._lastBk !== id) S.bkTab = 'sum';
    H._lastBk = id;
    const prev = keepScroll && $('#sh-sheet .sh-b') ? $('#sh-sheet .sh-b').scrollTop : 0;
    const j = SH.journey(b), cf = SH.conflicts(b, b.id), u = SH.unit(b), td = today();
    const canApprove = SH.regComplete(b) && payOk(b) && !cf.length && b.status !== 'cancelled';
    const sec = (ic, t, inner, extra = '') => `<div class="card flat tight">${`<div class="card-h">${h3(ic, t, extra)}</div>`}${inner}</div>`;
    const tpls = SH.tplFor(b);
    const I = [
      `<div class="row wrapf" style="gap:6px">${statusChip(b)}${stayChip(b)}${SH.accessChip(SH.accessNow(b))}${SH.chip('neutral', chan(b), false)}</div>`,
      `${cf.length ? `<div class="notice bad">${icon('alert')}<div><b>${L('Inventory conflict', 'Konflik inventori')}</b>${L(`Overlaps ${cf.map((x) => `${x.id} (${SH.unitLabel(x)})`).join(', ')}. Under the dual-key rule these cannot both stay. Cancel or move one booking.`, `Bertindih dengan ${cf.map((x) => `${x.id} (${SH.unitLabel(x)})`).join(', ')}. Mengikut peraturan dual-key, kedua-duanya tidak boleh menginap. Batalkan atau pindahkan satu tempahan.`)}<div class="row wrapf" style="gap:8px;margin-top:8px">${cf.map((x) => `<button class="btn ghost sm" data-open2="${x.id}">${L('Open', 'Buka')} ${x.id}</button>`).join('')}<button class="btn danger sm" data-a="cancel">${L('Cancel this booking', 'Batalkan tempahan ini')}</button></div></div></div>` : ''}`,
      `${H.isLive ? sec('send', L('Guest link', 'Pautan tetamu'), `<button class="btn soft" data-a="copylink">${icon('send', 'sm')}${L('Create & send guest link', 'Jana & hantar pautan tetamu')}</button><p class="tiny muted" style="margin-top:6px">${L('A new private link is made each time (shown once). The previous link stops working.', 'Pautan peribadi baharu dijana setiap kali (dipapar sekali). Pautan sebelum ini tidak berfungsi lagi.')}</p>`) : sec('send', L('Guest link', 'Pautan tetamu'), `<div class="row" style="gap:8px"><input class="input" readonly value="${guestLink(b)}" aria-label="${L('Guest link', 'Pautan tetamu')}" style="min-height:42px;font-size:13px"><button class="btn soft sm" data-a="copylink">${icon('copy', 'sm')}${L('Copy', 'Salin')}</button><a class="btn ghost sm" href="${guestLink(b)}" target="_blank" rel="noopener">${icon('right', 'sm')}</a></div><p class="tiny muted" style="margin-top:6px">${L('Demo token. Phase 2: random server token, stored hashed, expires 11:00 PM on checkout day.', 'Token demo. Fasa 2: token rawak server, disimpan secara hash, tamat 11:00 malam hari checkout.')}</p>`)}`,
      `${sec('users', L('Summary', 'Ringkasan'), `<dl class="kv"><dt>${L('Guest', 'Tetamu')}</dt><dd>${esc(b.guest.full)}</dd><dt>${L('Phone', 'Telefon')}</dt><dd>${esc(b.guest.phone)}</dd><dt>${L('Home', 'Rumah')}</dt><dd>${propShort(b.prop)} · ${SH.unitLabel(b)}</dd><dt>${L('Dates', 'Tarikh')}</dt><dd>${dates(b)}</dd><dt>${L('Guests', 'Tetamu')}</dt><dd>${b.adults} ${L('adults', 'dewasa')}${b.children ? ` + ${b.children} ${L('children', 'kanak-kanak')}` : ''} · max ${u.max}</dd><dt>${L('Channel / ref', 'Saluran / rujukan')}</dt><dd>${chan(b)} · ${esc(b.ref)}</dd><dt>${L('Rent', 'Sewa')}</dt><dd>${SH.rm(b.rent)}${b.discount ? ` − ${SH.rm(b.discount)}` : ''}${b.fees.late ? ` + ${SH.rm(b.fees.late)} ${L('late/early fee', 'caj lewat/awal')}` : ''}</dd><dt>${L('Deposit', 'Deposit')}</dt><dd>${b.deposit.required ? SH.rm(b.deposit.amount) : L('Not collected (platform booking)', 'Tidak dikutip (tempahan platform)')}</dd></dl>`)}`,
      `${sec('clipboard', L('Registration', 'Pendaftaran'), `<div class="row spread small" style="margin-bottom:6px"><span>${L('Progress', 'Kemajuan')}</span><b>${j.regPct}%</b></div><div class="progress"><i style="width:${j.regPct}%"></i></div>
        <ul class="list small" style="margin-top:8px"><li>${icon(b.reg.arrival ? 'checkc' : 'clock', 'sm')}<span>${L('Arrival details', 'Maklumat ketibaan')}${b.reg.eta ? ' · ETA ' + (b.reg.eta === 'unsure' ? '?' : SH.fmtTime(b.reg.eta)) : ''}${b.reg.transport ? ' · ' + (b.reg.transport === 'car' ? L('Car', 'Kereta') : L('E-hailing / taxi', 'E-hailing / teksi')) : ''}</span></li><li>${icon(b.reg.rules ? 'checkc' : 'clock', 'sm')}<span>${L('House rules acknowledged', 'Peraturan rumah dipersetujui')}${b.reg.rulesAt ? ' · ' + SH.fmtStamp(b.reg.rulesAt) : ''}</span></li></ul>
        ${b.reg.vehicles.length ? `<div class="table-wrap" tabindex="0" role="region" aria-label="Jadual / Table" style="margin-top:8px"><table class="table"><thead><tr><th>${L('Driver', 'Pemandu')}</th><th>${L('Plate', 'Plat')}</th><th>${L('Car', 'Kereta')}</th></tr></thead><tbody>${b.reg.vehicles.map((v) => `<tr><td>${esc(v.driver)}</td><td><b>${esc(v.plate)}</b></td><td>${esc(v.model)} · ${SH.colorName(v.color)}</td></tr>`).join('')}</tbody></table></div>` : ''}
        ${b.prop === 'kj' && b.reg.vehicles.length ? `<p class="tiny muted" style="margin-top:6px">${L('Use these details to create the Visitor QR pass in the building system (outside this demo).', 'Guna maklumat ini untuk jana Visitor QR dalam sistem bangunan (di luar demo ini).')}</p>` : ''}
        ${b.parkingApproval ? `<div class="notice ${b.parkingApproval === 'approved' ? 'ok' : b.parkingApproval === 'declined' ? 'bad' : 'warn'}" style="margin-top:10px">${icon('parking')}<div style="flex:1"><b>${L('Extra car — overnight visitor parking', 'Kereta tambahan — parking visitor bermalam')}: ${{ pending: L('pending', 'menunggu'), approved: L('approved', 'diluluskan'), declined: L('not approved', 'tidak diluluskan') }[b.parkingApproval]}</b>${L('Register the overnight Visitor parking with management (guest should tell you 3+ days before).', 'Daftarkan parking Visitor overnight dengan pengurusan (tetamu patut maklum 3+ hari sebelum).')}${b.parkingApproval === 'pending' ? `<div class="row wrapf" style="gap:8px;margin-top:8px"><button class="btn sage sm" data-a="park_ok">${L('Mark approved', 'Tanda diluluskan')}</button><button class="btn danger sm" data-a="park_no">${L('Not approved', 'Tidak diluluskan')}</button></div>` : ''}</div></div>` : ''}
        ${!SH.regComplete(b) ? `<button class="btn ghost sm" style="margin-top:10px" data-tpl="${b.prop === 'kj' && !b.reg.vehicles.length ? 'visitor' : 'confirmed'}">${icon('chat', 'sm')}${L('Send registration reminder', 'Hantar peringatan pendaftaran')}</button>` : ''}`)}`,
      `${sec('wallet', L('Payments', 'Bayaran'), `<div class="row wrapf" style="gap:6px;margin-bottom:10px">${rentChip(b)}${b.deposit.required ? SH.payChip(b.deposit.state) : ''}</div>
        ${rentState(b) === 'awaiting' ? `<div class="row" style="gap:8px;margin-bottom:10px"><input class="input" id="rentRef" placeholder="${L('Bank ref for rent (demo)', 'Rujukan bank sewa (demo)')}" style="min-height:42px"><button class="btn sage sm" data-a="rent_ok">${L('Verify rent', 'Sahkan sewa')}</button></div>` : ''}
        ${depositBlock(b)}`)}`,
      `${sec('key', L('Check-in access', 'Akses check-in'), `<div class="locked">${icon('lock')}<div class="small"><b>${SH.LOCKED[SH.lang] || SH.t(SH.LOCKED)}</b><br><span class="muted">${L('Unit no., mailbox PIN, door PIN & parking bay are never stored in this demo. In Phase 2 the server releases them only to an approved, unexpired link.', 'No. unit, PIN mailbox, PIN pintu & petak parking tidak disimpan dalam demo ini. Dalam Fasa 2, server hanya keluarkan kepada pautan yang diluluskan & belum tamat.')}</span></div></div>
        ${!canApprove && ['locked', 'denied'].includes(b.access) ? `<div class="notice warn" style="margin-top:10px">${icon('info')}<div>${!SH.regComplete(b) ? L('Registration incomplete.', 'Pendaftaran belum lengkap.') : ''} ${!payOk(b) ? L('Deposit not verified.', 'Deposit belum disahkan.') : ''} ${cf.length ? L('Resolve conflict first.', 'Selesaikan konflik dahulu.') : ''}</div></div>` : ''}
        <div class="row wrapf" style="gap:8px;margin-top:10px">
          ${['locked', 'denied'].includes(b.access) ? `<button class="btn sage sm" data-a="acc_ok" ${canApprove ? '' : 'disabled'}>${icon('unlock', 'sm')}${L('Verify & show to guest now', 'Sahkan & papar kepada tetamu sekarang')}</button>` : ''}
          ${b.access === 'locked' ? `<button class="btn danger sm" data-a="acc_no">${L('Deny', 'Tolak')}</button>` : ''}
          ${['scheduled', 'approved'].includes(b.access) ? `<button class="btn danger sm" data-a="acc_revoke">${icon('lock', 'sm')}${L('Revoke access', 'Tarik balik akses')}</button>` : ''}
        </div><p class="tiny muted" style="margin-top:8px">${L('Auto-expiry: 11:00 PM on checkout day (Asia/Kuala_Lumpur · Asia/Kuching).', 'Tamat automatik: 11:00 malam hari checkout (Asia/Kuala_Lumpur · Asia/Kuching).')}</p>`)}`,
      `${sec('door', L('Stay & housekeeping', 'Penginapan & pengemasan'), `<div class="row wrapf" style="gap:6px;margin-bottom:10px">${stayChip(b)}${SH.chip(HK[b.hk].cls, L('Housekeeping', 'Pengemasan') + ': ' + T(HK[b.hk]))}${b.keysReturned ? SH.chip('ok', L('Keys returned', 'Kunci dipulangkan')) : ''}</div>
        ${b.keyPhoto ? `<p class="small muted">${icon('camera', 'sm')} ${L('Key-return photo', 'Gambar pemulangan kunci')}: ${esc(b.keyPhoto)} (${L('preview only', 'pratonton sahaja')})</p>` : ''}
        ${b.timeReq ? `<div class="notice ${b.timeReq.state === 'approved' ? 'ok' : b.timeReq.state === 'declined' ? 'bad' : 'warn'}" style="margin:10px 0">${icon('clock')}<div style="flex:1"><b>${b.timeReq.kind === 'early' ? L('Early check-in', 'Masuk awal') : L('Late checkout', 'Keluar lewat')} · ${SH.fmtTime(b.timeReq.time)} · ${{ pending: L('pending', 'menunggu'), approved: L('approved', 'diluluskan'), declined: L('declined', 'ditolak') }[b.timeReq.state]}</b>${b.timeReq.state === 'approved' ? `${L('Fee', 'Caj')}: ${SH.rm(b.timeReq.fee)}` : ''}
          ${b.timeReq.state === 'pending' ? `<div class="row wrapf" style="gap:8px;margin-top:8px"><label class="small" for="trFee">${L('Fee (RM, after approval)', 'Caj (RM, selepas kelulusan)')}</label><input id="trFee" class="input" type="number" min="0" step="1" value="${SH.state.settings.lateFeeHint}" style="width:100px;min-height:38px"><button class="btn sage sm" data-a="tr_ok">${L('Approve', 'Lulus')}</button><button class="btn danger sm" data-a="tr_no">${L('Decline', 'Tolak')}</button></div>` : ''}</div></div>` : ''}
        <div class="row wrapf" style="gap:8px">
          ${['booked', 'ready'].includes(b.stay) && b.checkIn <= td ? `<button class="btn soft sm" data-a="checkin">${L('Mark checked in', 'Tanda daftar masuk')}</button>` : ''}
          ${b.stay === 'checked_in' ? `<button class="btn soft sm" data-a="checkout">${L('Mark checked out', 'Tanda checkout')}</button>` : ''}
          ${b.stay === 'checkout_submitted' ? `<button class="btn sage sm" data-a="inspect_ok">${icon('checkc', 'sm')}${L('Keys OK · inspection passed', 'Kunci OK · pemeriksaan lulus')}</button><button class="btn danger sm" data-a="damage">${L('Record damage', 'Rekod kerosakan')}</button>` : ''}
          ${['pending', 'cleaning'].includes(b.hk) ? `<button class="btn ghost sm" data-a="hk_next">${b.hk === 'pending' ? L('Start cleaning', 'Mula kemas') : L('Mark cleaned', 'Tanda siap')}</button>` : ''}
        </div>`)}`,
      `${sec('chat', L('Messages', 'Mesej'), `<div class="row wrapf" style="gap:8px">${tpls.slice(0, 20).map((x) => `<button class="btn ghost sm" data-tpl="${x.k}">${T(x.t)}</button>`).join('')}</div>`)}`,
      `${sec('file', L('Documents', 'Dokumen'), `<div class="row wrapf" style="gap:8px">${H.DOCS.filter((d) => d.k !== 'settlement').map((d) => { const a = SH.docs.active(b.id, d.k), ok = a || d.ok(b); return `<button class="btn ${a ? 'soft' : ok ? 'ghost' : 'ghost'} sm" data-doc="${d.k}" ${ok ? '' : `disabled title="${esc(T(d.why))}"`}>${icon(a ? 'checkc' : d.ic, 'sm')}${T(d)}${a ? ` · <span class="tiny">${esc(a.no)}</span>` : ''}</button>`; }).join('')}</div><p class="tiny muted" style="margin-top:8px">${L('Tick = issued with a number. Others open as a draft to check and issue.', 'Tanda ✓ = sudah dikeluarkan dengan nombor. Yang lain dibuka sebagai draf untuk disemak dan dikeluarkan.')}</p>`)}`,
      `${sec('clock', L('Timeline', 'Garis masa'), `<ul class="list small">${b.timeline.slice().reverse().map((e) => `<li><span class="tiny muted" style="flex:none;width:92px">${new Date(e.at).toLocaleDateString(SH.lang === 'ms' ? 'ms-MY' : 'en-GB', { day: 'numeric', month: 'short' })}</span><span>${esc(SH.lang === 'ms' ? e.ms : e.en)}</span></li>`).join('')}</ul>`)}`,
      `${b.status !== 'cancelled' && !cf.length && b.stay !== 'checked_out' ? `<button class="btn danger block" data-a="cancel">${icon('trash', 'sm')}${L('Cancel booking', 'Batalkan tempahan')}</button>` : ''}`,
      H.priceCard(b),
    ];
    const MAP = { sum: [1, 3, 12, 2, 4, 11], pay: [12, 5, 9], acc: [6], stay: [7], msg: [8], log: [10] };
    const dot = { pay: ['proof', 'refund_pending'].includes(b.deposit.state), acc: canApprove && b.access === 'locked', stay: b.stay === 'checkout_submitted' || (b.timeReq && b.timeReq.state === 'pending'), sum: !SH.regComplete(b) || b.parkingApproval === 'pending' || cf.length > 0, log: !!(b.review && b.review.stars <= 3 && !b.review.handled) };
    const review = b.review ? `<div class="card flat tight tint gold"><div class="row spread wrapf"><b>${L('Guest rating', 'Penilaian tetamu')}: <span style="color:#E7A93B">${'★'.repeat(b.review.stars)}${'☆'.repeat(5 - b.review.stars)}</span></b>${b.review.stars <= 3 && !b.review.handled ? `<button class="btn soft sm" data-a="rev_ok">${L('Mark followed up', 'Tanda sudah dihubungi')}</button>` : ''}</div>${b.review.text ? `<p class="small" style="margin-top:6px">“${esc(b.review.text)}”</p>` : ''}${(b.review.topics || []).length ? `<p class="tiny muted">${b.review.topics.join(' · ')}</p>` : ''}</div>` : '';
    const html = `<div class="row wrapf" style="gap:6px;margin-bottom:10px">${statusChip(b)}${stayChip(b)}${SH.accessChip(SH.accessNow(b))}${SH.chip('neutral', chan(b), false)}</div>
      <div class="tabs-u" role="tablist">${TABS().map(([k, l, ic]) => `<button role="tab" data-bt="${k}" aria-selected="${S.bkTab === k}">${icon(ic, 'sm')}${l}${dot[k] ? '<span class="d"></span>' : ''}</button>`).join('')}</div>
      <div class="stack">${S.bkTab === 'log' ? review : ''}${MAP[S.bkTab].map((i) => I[i]).join('')}</div>`;
    const s = SH.sheet(`${esc(b.guest.pref)} · <span class="muted">${b.id}</span>`, html, { wide: true });
    if (prev) s.querySelector('.sh-b').scrollTop = prev;
    s.onclick = (e) => {
      const bt = e.target.closest('[data-bt]'); if (bt) { S.bkTab = bt.dataset.bt; return openBk(b.id, false, bt.dataset.bt); }
      const o2 = e.target.closest('[data-open2]'); if (o2) return openBk(o2.dataset.open2);
      const tp = e.target.closest('[data-tpl]'); if (tp) return tplSheet(b, tp.dataset.tpl);
      const dc = e.target.closest('[data-doc]'); if (dc && !dc.disabled) { SH.closeSheet(); S.docSel = { k: dc.dataset.doc, id: b.id, prop: b.prop, no: '' }; if (location.hash === '#docs') H.render(); else location.hash = 'docs'; return; }
      const a = e.target.closest('[data-a]'); if (!a || a.disabled) return;
      act(b, a.dataset.a);
    };
    const dd = s.querySelector('#refundDrop');
    if (dd) SH.fileDrop(dd, { pdf: true }, (f) => { s._refundProof = f; s.querySelector('#refundPrev').innerHTML = SH.previewHTML(f); s.querySelector('#refundPrev [data-remove]').onclick = (ev) => { ev.stopPropagation(); s._refundProof = null; s.querySelector('#refundPrev').innerHTML = ''; }; });
  }
  H.openBk = openBk;
  function depositBlock(b) {
    if (!b.deposit.required) return `<p class="small muted">${L('No deposit for this booking (switched off for this channel in Settings → Channel rules). Damage claims go through the platform.', 'Tiada deposit untuk tempahan ini (dimatikan untuk saluran ini di Tetapan → Peraturan saluran). Tuntutan kerosakan melalui platform.')}</p>`;
    const st = b.deposit.state;
    if (st === 'awaiting') return `<p class="small muted">${L('Waiting for the guest to transfer and upload proof. Uploaded never means paid — verify against your bank first.', 'Menunggu tetamu buat pindahan & muat naik bukti. Dimuat naik ≠ dibayar — semak dengan bank dahulu.')}</p><button class="btn ghost sm" style="margin-top:8px" data-tpl="deposit">${icon('chat', 'sm')}${L('Send deposit request', 'Hantar permintaan deposit')}</button>`;
    if (st === 'proof') return `<div class="preview"><div class="pdf" style="background:var(--sand-50);color:var(--mocha-700)">${icon('receipt')}</div><div style="flex:1;min-width:0"><b class="trunc" style="display:block">${esc(b.deposit.proofName || 'receipt-demo.jpg')}</b><span class="tiny muted">${L('Guest-uploaded proof (demo placeholder). Check your bank app before verifying.', 'Bukti dimuat naik tetamu (contoh demo). Semak aplikasi bank sebelum mengesahkan.')}</span></div></div>
      <div class="row" style="gap:8px;margin-top:10px"><input class="input" id="depRef" placeholder="${L('Bank transaction ref', 'Rujukan transaksi bank')}" style="min-height:42px"></div>
      <div class="row wrapf" style="gap:8px;margin-top:8px"><button class="btn sage sm" data-a="dep_ok">${icon('checkc', 'sm')}${L('Verify — received in bank', 'Sahkan — diterima di bank')}</button><button class="btn danger sm" data-a="dep_no">${L('Reject proof', 'Tolak bukti')}</button></div>`;
    if (st === 'rejected') return `<p class="small muted">${L('Guest has been asked to resend proof.', 'Tetamu diminta hantar semula bukti.')}</p>`;
    if (st === 'verified') return `<p class="small muted">${L('Deposit held as a liability (not revenue). Refund opens after checkout & inspection.', 'Deposit dipegang sebagai liabiliti (bukan pendapatan). Refund dibuka selepas checkout & pemeriksaan.')}</p>`;
    if (st === 'refund_pending') {
      const ded = b.deposit.deduct || 0;
      return `<div class="notice info">${icon('wallet')}<div><b>${L('Refund due', 'Refund perlu dibuat')}: ${SH.rm(b.deposit.amount - ded)}</b>${ded ? `${L('Deduction', 'Potongan')} ${SH.rm(ded)} · ${esc(b.deposit.deductNote || '')}<br>` : ''}${b.refundInfo ? `${L('Guest refund details', 'Maklumat refund tetamu')}: <b>${esc(b.refundInfo.label)}</b>` : L('Guest has not sent refund details yet.', 'Tetamu belum hantar maklumat refund.')}</div></div>
        <div class="grid g2 collapse" style="margin-top:10px;gap:8px"><div class="field"><label for="rfAmt">${L('Refund amount (RM)', 'Jumlah refund (RM)')}</label><input id="rfAmt" class="input" type="number" min="0" max="${b.deposit.amount}" value="${b.deposit.amount - ded}"></div><div class="field"><label for="rfRef">${L('Transfer reference', 'Rujukan pindahan')}</label><input id="rfRef" class="input" placeholder="DEMO-RF-…"></div></div>
        <div class="drop" id="refundDrop" tabindex="0" role="button" style="margin-top:8px;padding:14px"><input type="file" accept="image/*,application/pdf"><span class="small">${icon('upload', 'sm')} ${L('Attach transfer slip (preview only)', 'Lampir slip pindahan (pratonton sahaja)')}</span></div><div id="refundPrev" style="margin-top:8px"></div>
        <button class="btn sage sm" style="margin-top:10px" data-a="refund">${L('Mark refunded', 'Tanda sudah refund')}</button>`;
    }
    if (st === 'refunded') return `<p class="small">${L('Refunded', 'Dipulangkan')} <b>${SH.rm(b.deposit.refundAmount ?? b.deposit.amount)}</b> · ${esc(b.deposit.refundRef || '')}</p>`;
    return '';
  }
  function act(b, a) {
    if (a === 'price_edit') return H.priceEdit(b);
    if (H.isLive && H.liveAct(b, a, (id) => ($('#sh-sheet').querySelector('#' + id) || {}).value)) return; // live: sent to the server
    if (a === 'rev_ok') { b.review.handled = true; SH.log(b, 'Feedback followed up by host', 'Maklum balas dihubungi host'); save(); render(); openBk(b.id, true); return; }
    const s = $('#sh-sheet'), v = (id) => (s.querySelector('#' + id) || {}).value;
    const td = today();
    switch (a) {
      case 'copylink': SH.copy(guestLink(b)); return;
      case 'rent_ok': { const r = (v('rentRef') || '').trim(); if (!r) { SH.toast(L('Enter the bank reference first', 'Masukkan rujukan bank dahulu'), 'bad'); return; } b.payments.push({ type: 'rent', amt: income(b), ref: r, verified: true }); SH.log(b, `Rent verified (${r})`, `Sewa disahkan (${r})`); break; }
      case 'dep_ok': { const r = (v('depRef') || '').trim() || 'DEMO-TRX-' + Date.now().toString().slice(-4); b.deposit.state = 'verified'; b.payments.push({ type: 'deposit', amt: b.deposit.amount, ref: r, verified: true }); SH.log(b, `Deposit ${SH.rm(b.deposit.amount)} verified (${r})`, `Deposit ${SH.rm(b.deposit.amount)} disahkan (${r})`); if (b.stay === 'booked' && b.reg.arrival && b.reg.rules) b.stay = 'ready'; break; }
      case 'dep_no': b.deposit.state = 'rejected'; SH.log(b, 'Deposit proof rejected — guest asked to resend', 'Bukti deposit ditolak — tetamu diminta hantar semula'); break;
      case 'refund': { const amt = Number(v('rfAmt')); const ref = (v('rfRef') || '').trim(); if (!(amt >= 0 && amt <= b.deposit.amount)) { SH.toast(L('Amount must be between 0 and the deposit', 'Jumlah mesti antara 0 dan deposit'), 'bad'); return; } if (!ref) { SH.toast(L('Enter the transfer reference', 'Masukkan rujukan pindahan'), 'bad'); return; } b.deposit.state = 'refunded'; b.deposit.refundAmount = amt; b.deposit.refundRef = ref; b.deposit.refundAt = new Date().toISOString(); SH.log(b, `Deposit refunded ${SH.rm(amt)} (${ref})`, `Deposit dipulangkan ${SH.rm(amt)} (${ref})`); SH.confetti(); break; }
      case 'acc_ok': b.access = 'approved'; if (b.stay === 'booked') b.stay = 'ready'; SH.log(b, 'Access verified — private details visible to guest until 11 PM on checkout day', 'Akses disahkan — maklumat peribadi dipapar kepada tetamu hingga 11 malam hari checkout'); break;
      case 'acc_no': b.access = 'denied'; SH.log(b, 'Access not approved', 'Akses tidak diluluskan'); break;
      case 'acc_revoke': if (!confirm(L('Revoke guest access now?', 'Tarik balik akses tetamu sekarang?'))) return; b.access = 'revoked'; SH.log(b, 'Access revoked by host', 'Akses ditarik balik oleh host'); break;
      case 'park_ok': b.parkingApproval = 'approved'; SH.log(b, 'Extra-car visitor parking approved (management)', 'Parking visitor kereta tambahan diluluskan (pengurusan)'); break;
      case 'park_no': b.parkingApproval = 'declined'; SH.log(b, 'Extra-car parking not approved', 'Parking kereta tambahan tidak diluluskan'); break;
      case 'tr_ok': { const fee = Math.max(0, Number(v('trFee')) || 0); b.timeReq.state = 'approved'; b.timeReq.fee = fee; b.fees.late = (b.fees.late || 0) + fee; SH.log(b, `${b.timeReq.kind} request approved · fee ${SH.rm(fee)}`, `Permintaan ${b.timeReq.kind === 'early' ? 'masuk awal' : 'keluar lewat'} diluluskan · caj ${SH.rm(fee)}`); break; }
      case 'tr_no': b.timeReq.state = 'declined'; SH.log(b, 'Time request declined', 'Permintaan waktu ditolak'); break;
      case 'checkin': b.stay = 'checked_in'; if (b.access === 'scheduled') b.access = 'approved'; SH.log(b, 'Checked in', 'Daftar masuk'); break;
      case 'checkout': b.stay = 'checkout_submitted'; b.access = 'revoked'; b.hk = 'pending'; if (b.deposit.state === 'verified') b.deposit.state = 'refund_pending'; SH.log(b, 'Checked out (host) — access revoked', 'Checkout (host) — akses ditarik balik'); break;
      case 'inspect_ok': b.stay = 'checked_out'; b.keysReturned = true; b.hk = b.hk === 'inspected' ? 'inspected' : 'cleaning'; if (b.deposit.state === 'verified') b.deposit.state = 'refund_pending'; SH.log(b, 'Keys confirmed · inspection passed', 'Kunci disahkan · pemeriksaan lulus'); break;
      case 'damage': { const amt = Number(prompt(L('Deduction amount (RM, max deposit):', 'Jumlah potongan (RM, maks deposit):'), '30')); if (!(amt > 0)) return; const note = prompt(L('Short description (shared with guest):', 'Penerangan ringkas (dikongsi dengan tetamu):'), L('Broken glass', 'Gelas pecah')) || ''; b.deposit.deduct = Math.min(amt, b.deposit.amount || amt); b.deposit.deductNote = note; b.stay = 'checked_out'; b.keysReturned = true; b.hk = 'cleaning'; if (b.deposit.state === 'verified') b.deposit.state = 'refund_pending'; SH.state.issues.push({ id: 'ISS-' + Date.now().toString().slice(-4), prop: b.prop, unit: b.unit, en: 'Damage: ' + note, ms: 'Kerosakan: ' + note, sev: 'bad', open: true, from: b.id }); SH.log(b, `Damage recorded ${SH.rm(b.deposit.deduct)}: ${note}`, `Kerosakan direkod ${SH.rm(b.deposit.deduct)}: ${note}`); break; }
      case 'hk_next': b.hk = b.hk === 'pending' ? 'cleaning' : 'inspected'; SH.log(b, 'Housekeeping: ' + HK[b.hk].en, 'Pengemasan: ' + HK[b.hk].ms); break;
      case 'cancel': if (!confirm(L(`Cancel ${b.id}? This frees the dates (demo).`, `Batalkan ${b.id}? Tarikh akan dibebaskan (demo).`))) return; b.status = 'cancelled'; b.access = 'revoked'; SH.log(b, 'Booking cancelled', 'Tempahan dibatalkan'); SH.state.bookings.forEach((x) => { if (x.status === 'conflict' && !SH.conflicts(x, x.id).length) x.status = 'confirmed'; }); break;
      default: return;
    }
    if (b.status === 'conflict' && !SH.conflicts(b, b.id).length) b.status = 'confirmed';
    save(); SH.toast(L('Updated', 'Dikemas kini'), 'ok'); render(); openBk(b.id, true);
  }
  /* ---------- message template sheet ---------- */
  function tplSheet(b, k) {
    const tpl = SH.TEMPLATES.find((x) => x.k === k) || SH.TEMPLATES[0];
    const draw = () => {
      const txt = SH.renderTpl(tpl, b, S.tplLang);
      const s = SH.sheet(`${T(tpl.t)} · <span class="muted">${esc(b.guest.pref)}</span>`, `<div class="stack"><div class="row spread wrapf"><div class="seg" role="group" aria-label="${L('Message language', 'Bahasa mesej')}"><button type="button" data-tl="ms" aria-pressed="${S.tplLang === 'ms'}">BM</button><button type="button" data-tl="en" aria-pressed="${S.tplLang === 'en'}">EN</button></div><button class="btn ghost sm" data-back>${icon('left', 'sm')}${L('Back to booking', 'Kembali ke tempahan')}</button></div>
        ${H.isLive && b.live && tpl.k !== 'inquiry' && SH.renderTpl(tpl, Object.assign({}, b, { live: false, token: '§LINK§' }), S.tplLang).includes('§LINK§') ? (SH.liveLinks[b.id] ? `<div class="notice ok">${icon('check')}<div class="small">${L('Private guest link added to the message. Send it to this guest only.', 'Pautan peribadi tetamu dimasukkan dalam mesej. Hantar kepada tetamu ini sahaja.')}</div></div>` : `<div class="notice warn">${icon('send')}<div class="small"><b>${L('This message needs the guest link', 'Mesej ini perlukan pautan tetamu')}</b><br>${L('Making a new link stops any older link for this booking.', 'Pautan baharu akan membatalkan pautan lama untuk tempahan ini.')}</div><button class="btn primary sm" type="button" data-mklink2>${L('Create link', 'Jana pautan')}</button></div>`) : ''}
        <div class="tpl" id="tplTxt" tabindex="0">${esc(txt)}</div>
        <div class="notice info">${icon('shield')}<div class="small">${L('🔒 placeholders stay locked. Real codes are never in templates — Phase 2 sends them only through the approved guest link.', 'Ruang 🔒 kekal dikunci. Kod sebenar tidak ada dalam templat — Fasa 2 hanya hantar melalui pautan tetamu yang diluluskan.')}</div></div>
        <div class="row wrapf" style="gap:8px"><button class="btn primary" data-cp>${icon('copy', 'sm')}${L('Copy message', 'Salin mesej')}</button><a class="btn sage" href="${SH.wa(b.guest.phone || '', txt)}" target="_blank" rel="noopener">${SH.waIcon('sm')}${L('Open WhatsApp', 'Buka WhatsApp')}</a></div>
        <p class="tiny muted">${L('Demo: WhatsApp opens with the text only — you choose the contact and press send yourself.', 'Demo: WhatsApp dibuka dengan teks sahaja — anda pilih kenalan dan tekan hantar sendiri.')}</p></div>`, { wide: true });
      s.onclick = async (e) => {
        const tl = e.target.closest('[data-tl]'); if (tl) { S.tplLang = tl.dataset.tl; draw(); } if (e.target.closest('[data-cp]')) SH.copy(txt); if (e.target.closest('[data-back]')) openBk(b.id);
        const mk = e.target.closest('[data-mklink2]');
        if (mk) {
          mk.disabled = true; mk.textContent = L('Creating…', 'Menjana…');
          try { const r = await SH.api.host('bk.link', { id: b.id }); SH.liveLinks[b.id] = r.url; SH.toast(L('Guest link added', 'Pautan tetamu dimasukkan'), 'ok'); draw(); }
          catch (err) { SH.toast(H.errText ? H.errText(err) : L('Something went wrong', 'Ada masalah'), 'bad'); mk.disabled = false; mk.textContent = L('Create link', 'Jana pautan'); }
        }
      };
    };
    draw();
  }
  H.tplSheet = tplSheet; H.act = act;
})();
