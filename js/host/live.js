/* SafeHauss Journey — Host workspace LIVE mode (Phase 2).
   Active only when js/api.js has an API_URL and the page is not opened with ?demo=1.
   Sign in with Google → bookings, requests, payments and settings come from the server (Apps Script).
   Supported actions are sent to the server; nothing live is written to localStorage.
   Features the server does not have yet (expenses, housekeeping, manual rent records) stay on this screen only and say so. */
(function () {
  const SH = window.SH, H = window.HV, { $, esc, icon } = SH;
  const L = (en, ms) => SH.L(en, ms);
  H.isLive = !!(SH.api && SH.api.live());
  if (!H.isLive) return;

  SH.save = () => { }; // never keep live data in browser storage
  SH.reset = () => { };
  H.me = null;

  /* ---------- server → the booking shape the host screens already use ---------- */
  const REQ_STATE = { open: 'pending', ok: 'approved', no: 'declined', done: 'approved' };
  function depositOf(v) {
    if (!(v.deposit > 0)) return { required: false, amount: 0, state: 'na' };
    let state = { uploaded: 'proof', verified: 'verified' }[v.pay_status] || 'awaiting';
    if (v.refund_status === 'requested') state = 'refund_pending';
    else if (v.refund_status === 'paid' || v.refund_status === 'deducted') state = 'refunded';
    else if (state === 'verified' && ['checked_out', 'closed'].includes(v.status)) state = 'refund_pending';
    return { required: true, amount: v.deposit, state };
  }
  function toBooking(v, extra) {
    const pr = v.price || {}, own = H.me && H.me.role === 'owner';
    const pay = extra.payments.find((p) => p.booking_id === v.id), rf = extra.refunds.find((r) => r.booking_id === v.id);
    const tr = extra.requests.filter((r) => r.booking_id === v.id && (r.type === 'early_ci' || r.type === 'late_co')).pop();
    const stay = { checked_in: 'checked_in', checked_out: 'checkout_submitted', closed: 'checked_out' }[v.status] || (v.guest.registered ? 'ready' : 'booked');
    return {
      live: true, id: v.id, token: v.id, prop: v.prop, unit: v.unit, channel: v.channel, ref: v.ota_ref || (v.channel === 'direct' ? 'DIRECT' : '—'),
      status: v.status === 'cancelled' ? 'cancelled' : 'confirmed', staff: 'Host', note: v.note_host || '',
      guest: { full: v.guest.name, pref: v.guest.pref_name || v.guest.name, phone: v.guest.phone || '' }, adults: v.pax, children: 0,
      checkIn: v.ci_date, checkOut: v.co_date, ciTime: v.ci_time, coTime: v.co_time,
      rent: own ? (pr.base != null ? pr.base : pr.accom || 0) : 0, discount: own ? pr.disc || 0 : 0,
      price: own ? { mode: pr.mode, wdN: pr.wdN, weN: pr.weN, wd: pr.wd, we: pr.we, calc: pr.calc, platform: pr.platform, over: pr.over, reason: pr.reason } : null,
      priceLog: (v.price_log || []).map((x) => ({ at: x.at, by: x.by, from: x.from, to: x.to, reason: x.reason, kind: x.kind, note: x.note })),
      fees: { cleaning: 0, ota: own ? Number(pr.fee) || 0 : 0, late: 0 }, deposit: own ? depositOf(v) : { required: false, amount: 0, state: 'na' },
      reg: { arrival: v.guest.registered, rules: v.guest.registered, rulesAt: null, transport: v.guest.transport || null, eta: v.guest.eta || '', vehicles: (v.guest.cars || []).map((c) => ({ driver: c.driver || '', plate: c.plate, model: c.model, color: c.color })) },
      access: v.access === 'locked' && (v.status === 'closed' || v.co_date < SH.myToday()) ? 'expired' : v.access, stay, hk: v.status === 'closed' ? 'inspected' : v.status === 'checked_out' ? 'pending' : 'ready',
      keysReturned: ['checked_out', 'closed'].includes(v.status), keyPhoto: v.has_key_photo ? L('photo on server', 'gambar di server') : null, checkoutAt: v.checked_out_at || null,
      refundInfo: rf ? { method: rf.has_qr ? 'qr' : 'bank', label: (rf.has_qr && !rf.acc_last4 ? 'DuitNow QR' : `${rf.bank_name} ••••${rf.acc_last4}`), at: rf.requested_at } : null,
      review: v.review_stars ? { stars: v.review_stars, text: v.review_text || '', topics: [], handled: v.review_stars >= 4 } : null,
      timeReq: tr ? { kind: tr.type === 'early_ci' ? 'early' : 'late', time: tr.wanted_time, state: REQ_STATE[tr.status] || 'pending', id: tr.id } : null,
      payments: [], timeline: [], _pay: pay || null, _refund: rf || null
    };
  }

  /* ---------- load everything from the server ---------- */
  /* Each call to Apps Script costs ~2 s, so:
     - full (start-up, settings): ONE call "host.boot" (older servers: the 5 separate calls)
     - after an action: the action's own reply carries the fresh data ("sync"), so no extra call
     - otherwise: bookings + dashboard only (settings, audit and documents are kept) */
  const range = () => { const today = SH.myToday(); return { from: SH.addIso(today, -800), to: SH.addIso(today, 400) }; };
  H.range = range;
  H.reload = async (full = true, pre = null) => {
    const today = SH.myToday();
    let list, dash, set = null, aud = null, dl = null;
    if (pre) { list = pre.list; dash = pre.dash; dl = pre.docs ? { docs: pre.docs } : null; }
    else if (full) {
      try {
        const r = await SH.api.host('host.boot', { sync: range() });
        H.me = r.me; list = r.sync.list; dash = r.sync.dash; dl = r.sync.docs ? { docs: r.sync.docs } : null; set = r.settings || null; aud = r.audit || null;
      } catch (e) {
        if (e.code !== 'NOT_FOUND') throw e; // older server without host.boot
        if (!H.me) H.me = await SH.api.host('host.me');
        const own = H.me.role === 'owner';
        [list, dash, set, aud, dl] = await Promise.all([
          SH.api.host('bk.list', range()), SH.api.host('host.dashboard'),
          own ? SH.api.host('settings.get') : Promise.resolve(null),
          own ? SH.api.host('audit.list', { action: 'settings.set', limit: 100 }) : Promise.resolve(null),
          own ? SH.api.host('doc.list') : Promise.resolve(null)
        ]);
      }
    } else {
      [list, dash] = await Promise.all([SH.api.host('bk.list', range()), SH.api.host('host.dashboard')]);
    }
    const extra = { payments: dash.payments || [], refunds: dash.refunds || [], requests: dash.requests || [] };
    const old = SH.state || {};
    const st = {
      v: 3, live: true,
      /* current & upcoming first (soonest first), then past stays (newest first) */
      bookings: list.bookings.map((v) => toBooking(v, extra)).sort((a, b) => {
        const fa = a.checkOut >= today, fb = b.checkOut >= today;
        if (fa !== fb) return fa ? -1 : 1;
        return fa ? a.checkIn.localeCompare(b.checkIn) : b.checkIn.localeCompare(a.checkIn);
      }),
      blocks: list.blocks.map((x) => ({ id: x.id, prop: x.prop, unit: x.unit, from: x.from, to: x.to, reason: x.source, label: x.source === 'manual' ? (x.note || L('Blocked', 'Disekat')) : x.source.replace('_ical', '') + ' ' + L('calendar', 'kalendar') })),
      issues: extra.requests.filter((r) => r.type === 'issue' || r.type === 'other').map((r) => {
        const b = list.bookings.find((x) => x.id === r.booking_id) || { prop: 'kj', unit: 'kj' };
        return { id: r.id, prop: b.prop, unit: b.unit, en: r.detail, ms: r.detail, cat: 'other', sev: 'warn', open: true, from: r.booking_id, photo: r.has_photo ? 'photo' : null, at: r.created_at };
      }),
      expenses: old.live ? old.expenses : [], history: [], docs: dl ? dl.docs : (old.docs || []),
      settings: old.live ? old.settings : {}, priceAudit: aud ? aud.items.map((x) => ({ at: x.at, path: x.detail && x.detail.key, from: x.detail && x.detail.from, to: x.detail && x.detail.to })).reverse() : (old.priceAudit || [])
    };
    if (set) {
      const s = set.settings;
      st.settings = { rates: s.rates, otaRates: s.otaRates, deposits: s.deposits, hours: { in: s.hours.ci, out: s.hours.co, accessExpiry: s.hours.exp }, channelDeposit: Object.assign({ direct: true, airbnb: true, agoda: false, booking: true }, s.depositChannels || {}, { direct: true }) };
      H.configured = set.configured;
    }
    SH.state = st;
    /* real 6-month history from the bookings (past 5 months; the current month is added by H.series) */
    st.history = [5, 4, 3, 2, 1].map((i) => { const t = SH.today(), d = new Date(t.getFullYear(), t.getMonth() - i, 1); return H.monthStats(d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0')); });
    H.ensureSettings();
    H.conflictsSrv = dash.conflicts || [];
    return st;
  };

  /* ---------- send an action, then reload and redraw ---------- */
  const errText = (e) => ({
    AUTH: L('Please sign in again', 'Sila log masuk semula'), FORBIDDEN: L('Only the owner can do this', 'Hanya pemilik boleh buat ini'),
    CONFLICT: L('Dates clash with another booking or block', 'Tarikh bertindih dengan tempahan atau sekatan lain') + (e && e.data ? ': ' + e.data.map((x) => x.id).join(', ') : ''),
    NETWORK: L('No connection — try again', 'Tiada sambungan — cuba lagi'), RATE: L('Too many tries — wait a minute', 'Terlalu banyak cubaan — tunggu seminit')
  }[e && e.code] || (e && e.message) || L('Something went wrong', 'Ada masalah'));
  H.errText = errText;
  /* Send one action. With `local`, the screen changes AT ONCE (optimistic) and the server is asked in the
     background; if the server refuses, the true state is reloaded and the host is told. The same action
     cannot be sent twice while it is still on its way (no double taps). */
  const inFlight = new Set();
  H.run = async (action, body, okMsg, after, local) => {
    const full = /^settings\./.test(action), key = action + JSON.stringify(body || {});
    if (inFlight.has(key)) { SH.toast(L('Still saving — please wait', 'Masih menyimpan — sila tunggu'), 'warn'); return null; }
    inFlight.add(key);
    document.body.classList.add('h-busy');
    let shown = false;
    const bk0 = H._lastBk;
    if (local) {
      try { local(); shown = true; H.render(); SH.toast(okMsg || L('Saved', 'Disimpan'), 'ok'); if (after) after(null); } catch (e) { shown = false; }
    }
    try {
      const r = await SH.api.host(action, full ? body : Object.assign({}, body, { sync: range() }));
      if (!shown) SH.toast(okMsg || L('Saved', 'Disimpan'), 'ok');
      await H.reload(full, r && r.sync ? r.sync : null);
      H.render();
      if (!shown && after) after(r);
      else if (shown && after) { const sh = document.querySelector('#sh-sheet'); if (sh && sh.classList.contains('on') && H._lastBk === bk0) after(r); } // redraw the open booking with the server's data
      return r;
    } catch (e) {
      SH.toast((shown ? L('Not saved: ', 'Tidak disimpan: ') : '') + errText(e), 'bad');
      if (e.code === 'AUTH') H.showSignIn();
      else if (shown) { try { await H.reload(false); H.render(); if (after) after(null); } catch (x) { console.warn('reload after refusal failed', x); } }
      return null;
    } finally { inFlight.delete(key); if (!inFlight.size) document.body.classList.remove('h-busy'); }
  };
  const localOnly = () => setTimeout(() => SH.toast(L('Shown here only — not saved to the server yet', 'Dipapar di sini sahaja — belum disimpan ke server'), 'warn'), 60);

  /* the WhatsApp message that carries a new guest link (always BM, like the guest messages) */
  const msDate = (iso) => SH.parse(iso).toLocaleDateString('ms-MY', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const msTime = (hm) => { const [h, m] = String(hm || '').split(':').map(Number); if (isNaN(h)) return ''; const w = h < 12 ? 'pagi' : h < 14 ? 'tengah hari' : h < 19 ? 'petang' : 'malam'; return `${h % 12 || 12}:${String(m || 0).padStart(2, '0')} ${w}`; };
  H.linkMsg = (b, url) => {
    const P = SH.PROPS[b.prop], u = P.units[b.unit], n = SH.nights(b.checkIn, b.checkOut);
    const place = P.name + (b.prop === 'kk' && u ? ` — ${u.label.ms}` : '');
    const dep = b.deposit && b.deposit.required && b.deposit.amount > 0;
    const ch = { airbnb: 'Airbnb', agoda: 'Agoda', booking: 'Booking.com' }[b.channel];
    const steps = [
      'Buka pautan di atas',
      `Isi *pendaftaran tetamu* (± 2 minit)${b.prop === 'kj' ? ' — sediakan nombor plat kereta jika memandu' : ''}`,
      'Baca & setuju peraturan rumah',
      ...(dep ? [`Bayar *deposit RM${b.deposit.amount}* (dipulangkan) sebelum check-in — QR ada dalam pautan`] : [])
    ];
    const num = ['1️⃣', '2️⃣', '3️⃣', '4️⃣', '5️⃣'];
    return [
      `🏡 *Salam ${b.guest.pref || ''}! Selamat datang ke SafeHauss* 🤎`, '',
      `Terima kasih kerana menempah *${place}*${ch ? ` melalui ${ch}` : ''}. Kami tak sabar menyambut anda 😊`, '',
      '━━━━━━━━━━━━━━',
      '🗓️ *BUTIRAN TEMPAHAN*',
      `🔖 No. tempahan: *${b.id}*`,
      `🟢 Check-in: *${msDate(b.checkIn)}*, dari ${msTime(b.ciTime || '15:00')}`,
      `🔴 Check-out: *${msDate(b.checkOut)}*, sebelum ${msTime(b.coTime || '11:00')}`,
      `🌙 ${n} malam  ·  👥 ${SH.guests ? SH.guests(b) : b.adults} tetamu`,
      ...(ch ? [`💳 Sewa: telah dibayar melalui ${ch}`] : []),
      ...(ch && dep ? [`🔒 Deposit keselamatan: *RM${b.deposit.amount}* (dipulangkan selepas check-out) — bayar melalui QR dalam pautan`] : []),
      ...(ch && !dep ? ['🔒 Tiada deposit tambahan'] : []),
      '━━━━━━━━━━━━━━', '',
      '🔗 *PAUTAN TETAMU PERIBADI ANDA*', url, '',
      '✅ *SEBELUM TIBA, SILA:*',
      ...steps.map((x, i) => `${num[i]} ${x}`), '',
      '🔐 Info masuk rumah (mailbox, PIN pintu & Wi-Fi) akan *dibuka dalam pautan* selepas host sahkan — tiada kod dihantar di WhatsApp.',
      `📍 Lokasi: ${P.maps}`, '',
      '⚠️ Pautan ini khas untuk anda — sila jangan kongsi.',
      '💬 Ada soalan? Balas sahaja mesej ini.', '',
      'Jumpa nanti! 🌿',
      '— *SafeHauss* · Stay. Chill. Repeat.'
    ].join('\n');
  };

  /* booking sheet actions (bookings.js act) — return true when handled here */
  H.liveAct = (b, a, v) => {
    const reopen = () => H.openBk(b.id, true);
    switch (a) {
      case 'copylink':
        { const bt = document.querySelector('#sh-sheet [data-a="copylink"]'); if (bt) { bt.disabled = true; bt.textContent = L('Creating link…', 'Menjana pautan…'); } }
        /* show the link as soon as the server answers (no full reload: a new link changes nothing else on screen) */
        SH.api.host('bk.link', { id: b.id }).then((r) => {
          SH.toast(L('New guest link created', 'Pautan tetamu baharu dijana'), 'ok');
          SH.liveLinks[b.id] = r.url; r.wa = SH.wa(b.guest.phone || '', H.linkMsg(b, r.url));
          const s = SH.sheet(L('Guest link', 'Pautan tetamu') + ' · ' + esc(b.guest.pref), `<div class="stack">
            <div class="notice warn">${icon('shield')}<div class="small">${L('Shown only once. Send it to this guest only — the previous link no longer works.', 'Dipapar sekali sahaja. Hantar kepada tetamu ini sahaja — pautan sebelum ini tidak berfungsi lagi.')}</div></div>
            <input class="input" readonly value="${esc(r.url)}" id="lkUrl" style="font-size:13px">
            <div class="row wrapf" style="gap:8px"><button class="btn primary" id="lkCp">${icon('copy', 'sm')}${L('Copy', 'Salin')}</button><a class="btn sage" href="${esc(r.wa)}" target="_blank" rel="noopener">${SH.waIcon('sm')}WhatsApp</a></div></div>`);
          s.querySelector('#lkCp').onclick = () => SH.copy(r.url);
        }).catch((e) => {
          SH.toast(errText(e), 'bad');
          if (e.code === 'AUTH') return H.showSignIn();
          reopen();
        });
        return true;
      case 'dep_ok':
        if (!b._pay) { SH.toast(L('No uploaded receipt to verify', 'Tiada resit untuk disahkan'), 'bad'); return true; }
        H.run('pay.verify', { payment_id: b._pay.id, amount: b.deposit.amount, note: (v('depRef') || '').trim() }, L('Deposit verified', 'Deposit disahkan'), reopen, () => { b.deposit.state = 'verified'; }); return true;
      case 'dep_no':
        if (!b._pay) return true;
        H.run('pay.reject', { payment_id: b._pay.id }, L('Receipt rejected', 'Resit ditolak'), reopen, () => { b.deposit.state = 'awaiting'; }); return true;
      case 'refund': {
        if (!b._refund) { SH.toast(L('The guest has not sent refund details yet', 'Tetamu belum hantar maklumat refund'), 'bad'); return true; }
        const amt = Number(v('rfAmt'));
        if (!(amt >= 0 && amt <= b.deposit.amount)) { SH.toast(L('Amount must be between 0 and the deposit', 'Jumlah mesti antara 0 dan deposit'), 'bad'); return true; }
        const ded = b.deposit.amount - amt;
        H.run('refund.paid', { refund_id: b._refund.id, deduct_amount: ded, deduct_reason: ded > 0 ? (b.deposit.deductNote || (v('rfRef') || '').trim() || L('Deduction', 'Potongan')) : '' }, L('Refund recorded', 'Refund direkod'), () => { SH.confetti(); reopen(); });
        return true;
      }
      case 'acc_ok': H.run('bk.access', { id: b.id, op: 'approve' }, L('Access approved — guest can see the details now', 'Akses diluluskan — tetamu boleh lihat maklumat sekarang'), reopen, () => { b.access = 'approved'; }); return true;
      case 'acc_no': H.run('bk.access', { id: b.id, op: 'revoke' }, L('Access not approved', 'Akses tidak diluluskan'), reopen, () => { b.access = 'locked'; }); return true;
      case 'acc_revoke':
        if (!confirm(L('Revoke guest access now?', 'Tarik balik akses tetamu sekarang?'))) return true;
        H.run('bk.access', { id: b.id, op: 'revoke' }, L('Access revoked', 'Akses ditarik balik'), reopen, () => { b.access = 'locked'; }); return true;
      case 'tr_ok': case 'tr_no':
        if (!b.timeReq || !b.timeReq.id) return true;
        H.run('req.resolve', { request_id: b.timeReq.id, status: a === 'tr_ok' ? 'ok' : 'no' }, L('Guest request answered', 'Permintaan tetamu dijawab'), reopen, () => { b.timeReq.state = a === 'tr_ok' ? 'approved' : 'declined'; }); return true;
      case 'checkin': H.run('bk.update', { id: b.id, patch: { status: 'checked_in' } }, L('Checked in', 'Daftar masuk'), reopen, () => { b.stay = 'checked_in'; }); return true;
      case 'checkout': H.run('bk.update', { id: b.id, patch: { status: 'checked_out' } }, L('Checked out — access hidden', 'Checkout — akses disembunyikan'), reopen, () => { b.stay = 'checkout_submitted'; b.keysReturned = true; }); return true;
      case 'inspect_ok': H.run('bk.update', { id: b.id, patch: { status: 'closed' } }, L('Keys & unit confirmed', 'Kunci & unit disahkan'), reopen, () => { b.stay = 'checked_out'; b.hk = 'inspected'; }); return true;
      case 'cancel':
        if (!confirm(L(`Cancel ${b.id}? The guest link stops working and the dates are freed.`, `Batalkan ${b.id}? Pautan tetamu tidak berfungsi lagi dan tarikh dibebaskan.`))) return true;
        H.run('bk.cancel', { id: b.id }, L('Booking cancelled', 'Tempahan dibatalkan'), () => SH.closeSheet(), () => { b.status = 'cancelled'; }); return true;
      default:
        localOnly(); return false; // rent record, parking, housekeeping, damage note: local only for now
    }
  };

  H.liveCreate = (n) => {
    const body = {
      prop: n.prop, unit: n.unit, channel: n.channel, ci_date: n.checkIn, co_date: n.checkOut, pax: (n.adults || 0) + (n.children || 0),
      guest: { name: (n.full || '').trim(), pref_name: (n.pref || '').trim(), phone: (n.phone || '').trim() },
      ota_ref: (n.ref || '').trim(), platform: Number(n.platform) > 0 ? Number(n.platform) : null, over: Number(n.custom) > 0 ? Number(n.custom) : null,
      reason: n.overReason || 'special', disc: Number(n.discount) || 0, ci_time: n.ciTime || '', note_host: (n.note || '').trim()
    };
    H.run('bk.create', body, L('Booking created', 'Tempahan dicipta'), (r) => { n.created = r.booking.id; SH.confetti(); H.render(); });
  };

  H.livePrice = (b, to, reason, kind, note) => {
    const body = kind === 'auto' ? { id: b.id, kind: 'auto', note } : b.channel !== 'direct' ? { id: b.id, kind: 'platform', amount: to, note } : { id: b.id, kind: 'override', amount: to, reason, note };
    H.run('bk.price', body, L('Price saved & logged', 'Harga disimpan & direkod'), () => { SH.closeSheet(); H.openBk(b.id, true); });
  };

  H.liveBlock = (p, u, from, to, label) => H.run('block.create', { prop: p, unit: u, from, to, note: label }, L('Dates blocked', 'Tarikh disekat'), () => SH.closeSheet());
  H.liveUnblock = (id) => H.run('block.delete', { id }, L('Dates reopened', 'Tarikh dibuka semula'), () => SH.closeSheet());
  H.liveResolve = (id) => H.run('req.resolve', { request_id: id, status: 'done' }, L('Issue resolved', 'Isu diselesaikan'), null, () => { const i = (SH.state.issues || []).find((x) => x.id === id); if (i) i.open = false; });

  const HOURS = { 'hours.in': 'hours.ci', 'hours.out': 'hours.co', 'hours.accessExpiry': 'hours.exp' };
  H.liveSetting = (path, value, el) => {
    const key = HOURS[path] || path;
    if (!/^(rates|otaRates)\.\w+\.\w+\.(wd|we)$|^deposits\.\w+$|^depositChannels\.(airbnb|agoda|booking)$|^hours\.(ci|co|exp)$/.test(key)) { localOnly(); return; }
    if (el) el.defaultValue = el.value;
    H.run('settings.set', { key, value }, L('Saved to server & logged', 'Disimpan ke server & direkod'));
  };

  /* ---------- top bar, sign-in, start-up ---------- */
  H.liveBar = () => `<div class="demo-bar" role="note" style="background:#2F4A3A"><b>LIVE</b><span>${H.me ? esc(H.me.email) + ' · ' + (H.me.role === 'owner' ? L('Owner', 'Pemilik') : L('Staff', 'Staf')) : ''}</span><button type="button" id="liveOut">${L('Sign out', 'Log keluar')}</button></div>`;
  document.addEventListener('click', (e) => { if (e.target.closest('#liveOut')) SH.api.signOut().then(() => location.reload()); });

  H.signInWith = async (credential) => {
    try { H.me = await SH.api.signIn(credential); await start(); } catch (e) { const m = $('#siMsg'); if (m) m.textContent = errText(e); }
  };
  H.showSignIn = () => {
    $('#demoBar').innerHTML = ''; $('#hSide').innerHTML = ''; $('#hBnav').innerHTML = ''; $('#hTop').innerHTML = '';
    $('#hBody').innerHTML = `<div style="max-width:420px;margin:60px auto;text-align:center" class="card">
      <img src="assets/brand/safehauss-logo.png" alt="SafeHauss" height="34" style="margin:0 auto 10px">
      <h2>${L('Host sign-in', 'Log masuk host')}</h2>
      <p class="small muted" style="margin:6px 0 16px">${L('Use the Google account the owner added.', 'Guna akaun Google yang telah ditambah oleh pemilik.')}</p>
      <div id="gsiBtn" style="display:flex;justify-content:center;min-height:44px"></div>
      <p class="small" id="siMsg" style="margin-top:12px;color:var(--bad-fg)"></p></div>`;
    const cid = SH.GOOGLE_CLIENT_ID;
    if (!cid) { $('#siMsg').textContent = 'GOOGLE_CLIENT_ID not set in js/api.js'; return; }
    const fail = () => { const m = $('#siMsg'); if (m) m.textContent = L('Could not load Google sign-in. Check your connection.', 'Gagal memuatkan log masuk Google. Semak sambungan.'); };
    const init = () => {
      try {
        const id = window.google && window.google.accounts && window.google.accounts.id;
        if (!id || !$('#gsiBtn')) return fail();
        id.initialize({ client_id: cid, callback: (r) => H.signInWith(r.credential) });
        id.renderButton($('#gsiBtn'), { theme: 'outline', size: 'large', text: 'signin_with' });
      } catch (e) { fail(); }
    };
    if (window.google && window.google.accounts) return init();
    if (document.getElementById('gsiScript')) return; // already loading
    const sc = document.createElement('script'); sc.id = 'gsiScript'; sc.src = 'https://accounts.google.com/gsi/client'; sc.async = true; sc.onload = init;
    sc.onerror = () => { sc.remove(); fail(); };
    document.head.appendChild(sc);
  };
  async function start() {
    $('#hBody').innerHTML = `<p class="small muted" style="text-align:center;margin-top:60px">${L('Loading…', 'Memuatkan…')}</p>`;
    try {
      await H.reload();
      H.parseHash(); H.render();
    } catch (e) {
      console.error('SafeHauss start failed', e);
      if (e && e.code === 'AUTH') return H.showSignIn();
      const detail = (e && e.code ? e.code + ' · ' : '') + (e && e.message ? e.message : String(e));
      $('#hBody').innerHTML = `<div style="max-width:460px;margin:60px auto;text-align:center" class="card">
        <h2>${L('Could not load your data', 'Gagal memuatkan data')}</h2>
        <p class="small muted" style="margin:6px 0 10px">${esc(errText(e))}</p>
        <p class="tiny muted" style="margin-bottom:14px">${L('Details', 'Butiran')}: <code>${esc(detail)}</code></p>
        <div class="row" style="gap:8px;justify-content:center"><button class="btn primary" type="button" id="liveRetry">${L('Try again', 'Cuba lagi')}</button><button class="btn ghost" type="button" id="liveOut2">${L('Sign out', 'Log keluar')}</button></div></div>`;
      $('#liveRetry').onclick = () => start();
      $('#liveOut2').onclick = () => SH.api.signOut().then(() => location.reload());
    }
  }
  H.boot = async () => {
    document.title = 'SafeHauss · Host';
    if (!SH.api.session()) return H.showSignIn();
    H.me = null; await start(); // host.boot checks the session and loads everything in one call
  };
})();
