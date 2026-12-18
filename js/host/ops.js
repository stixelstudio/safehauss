/* Host · Operations: Today (arrivals/departures/requests), Cleaner checklist per space (photo proof preview), Issues */
(function () {
  const SH = window.SH, { $, $$, esc, icon } = SH, H = window.HV, S = H.s;
  const { L, T, save, today, live, chan, isOTA, guestLink, thumb, dates, payOk, rentState, rentChip, statusChip, stayChip, income, propShort, card, h3, empty, tasks, taskRow, badge, bkRow, STAY, HK, NAV } = H;
  const render = (...a) => H.render(...a), openBk = (...a) => H.openBk(...a), tplSheet = (...a) => H.tplSheet(...a), renderList = (...a) => H.renderList(...a), salesNums = (...a) => H.salesNums(...a), nbRead = (...a) => H.nbRead(...a), nbReset = (...a) => H.nbReset(...a), nbErrors = (...a) => H.nbErrors(...a), nbCreate = (...a) => H.nbCreate(...a), priceOf = (...a) => H.priceOf(...a), docHTML = (...a) => H.docHTML(...a), act = (...a) => H.act(...a);
  const SPACES = [['kj', 'kj'], ['kk', 'room1'], ['kk', 'room2']];
  const lastOut = (p, u) => SH.state.bookings.filter((b) => b.prop === p && SH.blocks(u).includes(b.unit) && SH.active(b) && (b.checkOut <= today() || ['checkout_submitted', 'checked_out'].includes(b.stay))).sort((a, b) => b.checkOut.localeCompare(a.checkOut))[0];
  const nextIn = (p, u) => live().filter((b) => b.prop === p && SH.blocks(u).includes(b.unit) && b.checkIn >= today()).sort((a, b) => a.checkIn.localeCompare(b.checkIn))[0];
  const CLEAN = (p) => [
    ['linen', L('Change bedsheets & pillowcases', 'Tukar cadar & sarung bantal')], ['towels', L('Fresh towels', 'Tuala bersih')], ['bath', L('Bathroom scrubbed, toiletries refilled', 'Bilik air disental, toiletries diisi')],
    ['kitchen', L('Dishes washed, fridge emptied', 'Pinggan dibasuh, peti sejuk dikosongkan')], ['floor', L('Sweep & mop all floors', 'Sapu & mop semua lantai')], ['trash', L('Rubbish out, new bin bags', 'Buang sampah, beg sampah baru')],
    ['ac', L('Aircond & lights off, remotes in place', 'Aircond & lampu tutup, remote di tempat')], ['keys', p === 'kj' ? L('Access card back in mailbox', 'Kad akses dipulangkan ke mailbox') : L('Card & keys back in mailbox', 'Kad & kunci dipulangkan ke mailbox')]
  ];

  function vToday() {
    const td = today(), B = live(), tk = tasks();
    const in3 = B.filter((b) => b.checkIn >= td && b.checkIn <= SH.addIso(td, 3)).sort((a, b) => a.checkIn.localeCompare(b.checkIn));
    const outs = B.filter((b) => b.checkOut === td || b.stay === 'checkout_submitted');
    const req = B.filter((b) => (b.timeReq && b.timeReq.state === 'pending') || b.parkingApproval === 'pending');
    return `${tk[0] ? `<div class="notice ${tk[0].cls}">${icon('sparkle')}<div style="flex:1;min-width:0"><b>${L('Next best action', 'Tindakan seterusnya')}: ${tk[0].t}</b><span class="small">${tk[0].s}</span></div>${tk[0].b ? `<button class="btn sm primary" data-open="${tk[0].b.id}" ${tk[0].tab ? `data-tab="${tk[0].tab}"` : ''}>${tk[0].act}</button>` : ''}</div>` : ''}
      <div class="grid g2 collapse" style="align-items:start">
        ${card(h3('car', L('Arrivals · next 3 days', 'Ketibaan · 3 hari')), in3.map((b) => `<div class="task" style="flex-wrap:wrap">${SH.pic(thumb(b), { sizes: '44px', style: 'width:44px;height:44px;border-radius:12px;object-fit:cover' })}<div class="grow"><b>${esc(b.guest.pref)}</b> <span class="tiny muted">${b.id}</span><div class="tiny muted">${SH.fmtDate(b.checkIn)} · ${propShort(b.prop)} · ${SH.unitLabel(b)}${b.reg.eta ? ' · ETA ' + (b.reg.eta === 'unsure' ? '?' : SH.fmtTime(b.reg.eta)) : ''}</div><div class="row wrapf" style="gap:4px;margin-top:6px">${H.readiness(b).map(([l, ok]) => SH.chip(ok ? 'ok' : 'warn', l)).join('')}</div></div><button class="btn soft sm" data-open="${b.id}">${L('Open', 'Buka')}</button></div>`).join('') || empty(L('No arrivals', 'Tiada ketibaan')))}
        ${card(h3('door', L('Departures & key returns', 'Pelepasan & pemulangan kunci')), outs.map((b) => `<div class="task"><div class="grow"><b>${esc(b.guest.pref)}</b> <span class="tiny muted">${b.id}</span><div class="row wrapf" style="gap:4px;margin-top:6px">${stayChip(b)}${SH.chip(b.keysReturned ? 'ok' : 'warn', b.keysReturned ? L('Keys returned', 'Kunci dipulangkan') : L('Keys not confirmed', 'Kunci belum disahkan'))}${b.keyPhoto ? SH.chip('info', L('Photo received', 'Gambar diterima')) : ''}</div></div><button class="btn soft sm" data-open="${b.id}" data-tab="stay">${b.stay === 'checkout_submitted' ? L('Inspect', 'Periksa') : L('Open', 'Buka')}</button></div>`).join('') || empty(L('No departures today', 'Tiada pelepasan hari ini')))}
      </div>
      ${card(h3('clock', L('Guest requests', 'Permintaan tetamu')), req.length ? req.map((b) => taskRow({ cls: 'warn', ic: b.parkingApproval === 'pending' ? 'parking' : 'clock', b, tab: b.parkingApproval === 'pending' ? 'sum' : 'stay', t: b.parkingApproval === 'pending' ? L('Extra car — visitor parking', 'Kereta tambahan — parking visitor') : (b.timeReq.kind === 'early' ? L('Early check-in', 'Masuk awal') : L('Late checkout', 'Keluar lewat')) + ' ' + SH.fmtTime(b.timeReq.time), s: `${esc(b.guest.pref)} · ${b.id}`, act: L('Decide', 'Putuskan') })).join('') : empty(L('No pending requests', 'Tiada permintaan')))}`;
  }

  function vClean() {
    return `<p class="small muted">${L('A simple checklist the cleaner can tick on a phone. Photos are preview-only in this demo.', 'Senarai semak ringkas untuk pembersih di telefon. Gambar pratonton sahaja dalam demo ini.')}</p>
      ${SPACES.map(([p, u]) => {
        const b = lastOut(p, u), nx = nextIn(p, u), st = b ? b.hk : 'ready', items = CLEAN(p), chk = (b && b.hkCheck) || {}, done = items.filter(([k]) => chk[k]).length;
        const label = `${propShort(p)} · ${T(SH.PROPS[p].units[u].label)}`;
        return `<div class="clean-room"><h4><span class="ico-bubble ${st === 'pending' ? 'gold' : st === 'cleaning' ? 'sky' : 'sage'}" style="width:34px;height:34px">${icon('broom', 'sm')}</span><span style="flex:1;min-width:0">${label}<div class="tiny muted" style="font-weight:600">${nx ? L(`Next guest ${SH.fmtDate(nx.checkIn)} · ${SH.relDay(nx.checkIn)}`, `Tetamu seterusnya ${SH.fmtDate(nx.checkIn)} · ${SH.relDay(nx.checkIn)}`) : L('No upcoming guest', 'Tiada tetamu akan datang')}</div></span>${SH.chip(HK[st].cls, T(HK[st]))}</h4>
          ${b && ['pending', 'cleaning'].includes(st) ? items.map(([k, l]) => `<label><input type="checkbox" data-hk="${b.id}:${k}" ${chk[k] ? 'checked' : ''}><span>${l}</span></label>`).join('') + `<div style="padding:12px 14px;border-top:1px solid var(--line-2)"><div class="row spread small" style="margin-bottom:6px"><span>${done}/${items.length}</span></div><div class="progress"><i style="width:${done / items.length * 100}%"></i></div>
            <div class="drop" data-hkphoto="${b.id}" tabindex="0" role="button" style="margin-top:10px;padding:12px"><input type="file" accept="image/*" capture="environment"><span class="small">${icon('camera', 'sm')} ${b.hkPhoto ? esc(b.hkPhoto) : L('Add “after” photo (preview only)', 'Tambah gambar “selepas” (pratonton sahaja)')}</span></div>
            <button class="btn sage block" style="margin-top:10px" data-hkdone="${b.id}" ${done < items.length ? 'disabled' : ''}>${icon('checkc', 'sm')}${L('Done — ready for next guest', 'Siap — sedia untuk tetamu seterusnya')}</button></div>`
          : `<div style="padding:12px 14px" class="small muted">${st === 'inspected' || st === 'ready' ? L('Clean and ready.', 'Bersih dan sedia.') : ''}</div>`}</div>`;
      }).join('')}
      <p class="tiny muted">${L('Sutera Bay Entire Home uses both Room 1 and Room 2 — clean both before an Entire booking.', 'Seluruh Rumah Sutera Bay guna Room 1 dan Room 2 — bersihkan kedua-duanya sebelum tempahan Seluruh Rumah.')}</p>`;
  }

  function vIssues() {
    const is = SH.state.issues.slice().sort((a, b) => (b.open - a.open));
    return `<div class="row spread"><span class="small muted">${is.filter((i) => i.open).length} ${L('open', 'terbuka')}</span><button class="btn primary sm" data-q="issue">${icon('plus', 'sm')}${L('Report issue', 'Lapor isu')}</button></div>
      ${is.map((i) => `<div class="task"><span class="ico-bubble ${i.open ? (i.sev === 'bad' ? 'blush' : 'gold') : 'sage'}">${icon(i.open ? ((SH.ISSUE_CATS[i.cat] || {}).ic || 'tool') : 'checkc')}</span><div class="grow"><b>${esc(T(i))}</b><div class="tiny muted">${i.id} · ${propShort(i.prop)} · ${T(SH.PROPS[i.prop].units[i.unit].label)}${i.from ? ' · ' + i.from : ''}${i.at ? ' · ' + SH.ago(i.at) : ''}${i.photo ? ' · 📷' : ''}</div></div>${i.open ? `<button class="btn soft sm" data-resolve="${i.id}">${L('Resolve', 'Selesai')}</button>` : SH.chip('ok', L('Resolved', 'Selesai'))}</div>`).join('') || empty(L('No issues', 'Tiada isu'))}`;
  }

  H.views.ops = () => {
    if (S.param) { S.opsTab = S.param; S.param = ''; }
    const pend = SPACES.filter(([p, u]) => { const b = lastOut(p, u); return b && ['pending', 'cleaning'].includes(b.hk); }).length, oi = SH.state.issues.filter((i) => i.open).length;
    return `<div class="stack-lg fade-in"><div class="pill-tabs" role="tablist">${[['today', L('Today', 'Hari ini'), 0], ['clean', L('Cleaner checklist', 'Senarai pembersih'), pend], ['issues', L('Issues', 'Isu'), oi]].map(([k, l, n]) => `<button role="tab" data-otab="${k}" aria-selected="${S.opsTab === k}">${l}${n ? `<span class="n">${n}</span>` : ''}</button>`).join('')}</div>
      <div class="stack">${{ today: vToday, clean: vClean, issues: vIssues }[S.opsTab]()}</div></div>`;
  };
  H.after.ops = () => {
    $$('[data-hkphoto]').forEach((el) => SH.fileDrop(el, {}, (f) => { const b = SH.byId(el.dataset.hkphoto); b.hkPhoto = f.name; save(); SH.toast(L('Photo attached (preview only)', 'Gambar dilampirkan (pratonton sahaja)'), 'ok'); render(); }));
  };
  document.addEventListener('change', (e) => {
    const c = e.target.closest('[data-hk]'); if (!c) return;
    const [id, k] = c.dataset.hk.split(':'), b = SH.byId(id);
    b.hkCheck = b.hkCheck || {}; b.hkCheck[k] = c.checked; if (b.hk === 'pending') { b.hk = 'cleaning'; SH.log(b, 'Cleaning started', 'Pembersihan dimulakan'); }
    save(); render();
  });
  document.addEventListener('click', (e) => {
    const d = e.target.closest('[data-hkdone]'); if (!d || d.disabled) return;
    const b = SH.byId(d.dataset.hkdone); b.hk = 'inspected'; SH.log(b, 'Cleaning done — ready for next guest', 'Pembersihan siap — sedia untuk tetamu seterusnya'); save(); SH.confetti(); SH.toast(L('Ready for the next guest', 'Sedia untuk tetamu seterusnya'), 'ok'); render();
  });
})();
