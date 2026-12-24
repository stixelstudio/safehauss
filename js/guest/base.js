/* SafeHauss Journey V7 — Guest app: shared state, helpers, router (DEMO) */
(function () {
  const { icon, t, L, esc, $, $$ } = SH;
  const qs = new URLSearchParams(location.search);
  const GV = window.GV = {
    pages: {}, binds: {},
    B: SH.byId(qs.get('b') || '') || null,
    view: (location.hash || '#home').slice(1) || 'home',
    regStep: null, transport: null, draft: null
  };
  GV.P = () => SH.prop(GV.B);
  GV.U = () => SH.unit(GV.B);
  GV.save = () => SH.save();
  GV.hero = () => (GV.B.prop === 'kk' ? GV.U().hero : GV.P().hero);
  GV.waText = (extra = '') => L(`Hi SafeHauss, this is ${GV.B.guest.pref} (booking ${GV.B.id}). `, `Hai SafeHauss, saya ${GV.B.guest.pref} (tempahan ${GV.B.id}). `) + extra;
  GV.wa = (extra, num) => SH.wa(num || GV.P().whatsapp, GV.waText(extra));
  /* open WhatsApp to the host with a ready message (must run inside a tap so the browser allows it).
     No WhatsApp API: the guest presses Send themselves; the host dashboard shows the same request. */
  GV.notifyHost = (msg) => { const u = GV.wa(msg), w = window.open(u, '_blank'); if (w) { try { w.opener = null; } catch (e) { } } else location.href = u; };
  GV.mode = () => GV.transport || (GV.B.reg.transport === 'ehailing' ? 'ehailing' : 'car');

  /* ---------- small builders ---------- */
  GV.card = (head, body, cls = '') => `<section class="card ${cls} fade-in">${head ? `<div class="card-h">${head}</div>` : ''}${body}</section>`;
  GV.h = (ic, title, right = '') => `<h2 class="h3">${icon(ic)}<span>${title}</span></h2>${right}`;
  GV.pageHead = (eyebrow, title, mascot) => `<div class="page-h"><div style="min-width:0"><div class="eyebrow">${eyebrow}</div><h1 style="font-size:24px;margin-top:4px">${title}</h1></div>${mascot ? `<img src="assets/mascot/${mascot}.webp" alt="" width="64" height="64">` : ''}</div>`;
  const fieldLabel = (k) => { const f = SH.PROTECTED_FIELDS.find((x) => x.key === k); return f ? t(f).replace(/\s*\(.*\)/, '') : k; };
  /* secrets are NEVER rendered: locked placeholder, or a note that the host sends them privately */
  /* Protected details. Real values NEVER exist in this public demo: Phase 2 fetches them from the server only
     after the host verifies access, and stops at 11 PM on checkout day. Here we show clearly-marked DEMO values. */
  const DEMO_VAL = { unit_number: 'DEMO-UNIT', mailbox_id: 'DEMO-MB', mailbox_pin: '0 0 0 0', door_pin: '0 0 0 0 0 0 #', parking_bay: 'DEMO-P', wifi_password: 'demo-wifi-0000', visitor_qr: () => L('Sent by host on WhatsApp', 'Dihantar host di WhatsApp') };
  GV.secretBox = (keys) => {
    const B = GV.B, acc = SH.accessNow(B), names = keys.map(fieldLabel).join(' · ');
    if (acc === 'approved') {
      const exp = SH.fmtDate(B.checkOut) + ' · ' + SH.fmtTime('23:00');
      const wm = `${esc(B.guest.pref)} · ${B.id} · ${SH.fmtNow()}`;
      return `<div class="vault show" data-vault aria-live="polite">
        <div class="vault-h">${icon('shield', 'sm')}<b>${L('Private details', 'Maklumat peribadi')}</b>${SH.chip('ok', L('Approved', 'Diluluskan'))}</div>
        <dl>${keys.map((k) => { const v = DEMO_VAL[k], live = GV.live && GV.SECRET_MAP[k], sv = live && GV.secrets ? GV.secrets[GV.SECRET_MAP[k]] : null; return `<dt>${fieldLabel(k)}</dt><dd class="${k === 'wifi_password' ? 'big mono' : ''}"><span class="val"${live ? ` data-k="${k}"` : ''}>${live ? (GV.secrets ? esc(sv || '—') : L('Loading…', 'Memuatkan…')) : typeof v === 'function' ? v() : v}</span></dd>`; }).join('')}</dl>
        <p class="tiny muted" style="margin-top:8px">${icon('nosmoke', 'sm')} ${L(`Please don’t screenshot or share. Available until ${exp}.`, `Jangan screenshot atau kongsi. Boleh dilihat sehingga ${exp}.`)} ${GV.live ? L('Each view is recorded.', 'Setiap paparan direkod.') : `<b>${L('DEMO values', 'Nilai DEMO')}</b> — ${L('real details come from the secure server in Phase 2.', 'nilai sebenar datang dari server selamat dalam Fasa 2.')}`}</p>
        <div class="wm" aria-hidden="true">${Array(8).fill(`<span>${wm}</span>`).join('')}</div></div>`;
    }
    const why = ['expired', 'revoked'].includes(acc) ? L('Hidden again after checkout (ends 11:00 PM on checkout day)', 'Disembunyikan semula selepas checkout (tamat 11:00 malam hari checkout)') : L('Locked until your host verifies your booking', 'Dikunci sehingga host sahkan tempahan anda');
    return `<div class="locked">${icon('lock')}<div class="small"><b>${names}</b><div class="muted">${why}</div></div></div>`;
  };
  /* live: fetch the private details once (only when approved) and fill every box on the page.
     Kept in memory for this tab only; never stored. Copy is blocked and the box blurs when the app is in the background. */
  GV.fillSecrets = () => {
    if (!GV.live || !document.querySelector('.vault .val[data-k]')) return;
    const fill = () => document.querySelectorAll('.vault .val[data-k]').forEach((el) => { el.textContent = (GV.secrets && GV.secrets[GV.SECRET_MAP[el.dataset.k]]) || '—'; });
    if (GV.secrets) return fill();
    if (GV._secretsBusy) return;
    GV._secretsBusy = true;
    SH.api.reveal().then((r) => { GV.secrets = r.items || {}; fill(); })
      .catch((e) => {
        SH.toast(GV.errText(e), 'bad');
        if (e.code === 'LOCKED' || e.code === 'EXPIRED') GV.refresh().then(() => GV.render(false)).catch(() => { });
      }).finally(() => { GV._secretsBusy = false; });
  };
  (function vaultGuard() {
    document.addEventListener('contextmenu', (e) => { if (e.target.closest('.vault')) e.preventDefault(); });
    document.addEventListener('copy', (e) => { if (e.target.closest && e.target.closest('.vault')) e.preventDefault(); });
    document.addEventListener('visibilitychange', () => document.body.classList.toggle('sh-away', document.hidden));
    window.addEventListener('blur', () => document.body.classList.add('sh-away'));
    window.addEventListener('focus', () => document.body.classList.remove('sh-away'));
  })();

  /* ---------- where is the guest in the stay? ---------- */
  GV.phase = () => {
    const B = GV.B, now = SH.nowMs(), T = SH.times(B);
    if (B.status === 'conflict') return 'review';
    if (['checkout_submitted', 'checked_out'].includes(B.stay)) return 'after';
    if (now >= T.coOpen) return 'checkout';
    if (B.stay === 'checked_in') return 'staying';
    if (SH.myToday() >= B.checkIn) return 'arrival';
    return 'pre';
  };
  GV.needsRefund = () => GV.B.deposit.required && GV.B.deposit.state !== 'refunded' && GV.B.deposit.state !== 'na';

  /* KK paid-parking rates as one short line, from P.parking.rates */
  GV.parkRates = () => (GV.P().parking.rates || []).map((r) => `<span style="display:flex;justify-content:space-between;gap:10px;max-width:300px"><span>${t(r)}</span><span style="font-weight:800">${t(r.v)}</span></span>`).join('');
  GV.parkNotice = (o = {}) => GV.B.prop === 'kk' ? `<div class="notice info"${o.style ? ` style="${o.style}"` : ''}>${icon('parking')}<div class="small"><b>${L('Paid building parking', 'Parking bangunan berbayar')}</b>${GV.parkRates()}<span style="display:block;margin-top:6px">${L('Park in any empty bay NOT marked RESERVED. No car details needed.', 'Parking di mana-mana petak kosong yang TIADA label RESERVED. Tiada maklumat kereta diperlukan.')}</span>${o.more ? `<div style="margin-top:8px"><button type="button" class="btn ghost sm" data-go="arrive">${L('Parking details', 'Butiran parking')}${icon('right', 'sm')}</button></div>` : ''}</div></div>` : '';
  /* KK dual-key: floor plan of the booked space (layout only, no unit number or codes) */
  GV.planCard = (o = {}) => {
    if (GV.B.prop !== 'kk' || !SH.plan) return '';
    const u = GV.B.unit, name = t(GV.U().label);
    const msg = u === 'entire'
      ? L('The whole apartment is yours: both spaces, 2 bathrooms and 2 kitchenettes. No other guests.', 'Seluruh apartment milik anda: kedua-dua ruang, 2 bilik air dan 2 kitchenette. Tiada tetamu lain.')
      : L('After the main door you are in a small shared foyer. Go straight to YOUR door: everything behind it is private. Never open the other door.', 'Selepas pintu utama, anda berada di foyer kecil yang dikongsi. Terus ke pintu ANDA: semua di sebaliknya adalah private. Jangan buka pintu yang satu lagi.');
    return GV.card(GV.h('grid', o.title || L('Your space · floor plan', 'Ruang anda · pelan lantai'), `<span class="chip neutral">${esc(name)}</span>`),
      `<button type="button" class="plan-box" data-planbig aria-label="${L('Enlarge floor plan', 'Besarkan pelan')}">${SH.plan(u)}</button>${u === 'entire' ? '' : SH.planNote(u)}<p class="small" style="margin-top:8px">${msg}</p>`);
  };
  /* videos for this booking: unit-tagged videos (KK room tours) show only for that unit, or for Entire home */
  GV.vids = () => (GV.P().videos || []).filter((v) => !v.unit || GV.B.unit === 'entire' || v.unit === GV.B.unit);
  /* ---------- gallery ---------- */
  GV.GCATS = [['all', 'All', 'Semua'], ['unit', 'Unit', 'Unit'], ['fac', 'Facilities', 'Kemudahan'], ['bld', 'Building', 'Bangunan'], ['near', 'Nearby', 'Berdekatan']];
  GV.gallery = () => GV.P().gallery.filter((g) => GV.B.prop !== 'kk' || GV.B.unit === 'entire' || g[3] === 'all' || g[3] === GV.B.unit)
    .map((g) => ({ file: g[0], path: SH.photo(g[0]), src: SH.picPath(SH.photo(g[0]), 1280), cap: L(g[1], g[2]), cat: g[4] || 'unit' }));
  /* limit → first N photos (Home). chips → category tabs (House). data-lb always indexes the full list, so the lightbox can swipe through every photo */
  GV.galleryHTML = (limit, big, chips) => {
    const items = GV.gallery(), cat = chips ? (GV.galCat || 'all') : 'all';
    const pick = !chips && limit && GV.P().galleryHome, all = items.map((g, i) => ({ g, i }));
    const picked = pick ? pick.map((f) => all.find((x) => x.g.file === f)).filter(Boolean) : [];
    const shown = pick ? picked.concat(all.filter((x) => !picked.includes(x))).slice(0, limit)
      : all.filter((x) => cat === 'all' || x.g.cat === cat).slice(0, limit || items.length);
    const tabs = chips ? `<div class="row wrapf galtabs" role="group" aria-label="${L('Photo categories', 'Kategori gambar')}">${GV.GCATS.filter((c) => c[0] === 'all' || items.some((g) => g.cat === c[0])).map((c) => `<button type="button" class="galtab${c[0] === cat ? ' on' : ''}" data-galcat="${c[0]}" aria-pressed="${c[0] === cat}">${L(c[1], c[2])} <span>${c[0] === 'all' ? items.length : items.filter((g) => g.cat === c[0]).length}</span></button>`).join('')}</div>` : '';
    return `${tabs}<div class="gal ${big ? 'big' : ''}" data-cat="${cat}">${shown.map(({ g, i }) => `<button type="button" data-lb="${i}" aria-label="${esc(g.cap)}">${SH.pic(g.path, { alt: g.cap, sizes: '33vw' })}</button>`).join('')}</div>`;
  };

  /* ---------- calendar file (local download, no server) ---------- */
  GV.ics = () => {
    const B = GV.B, P = GV.P(), T = SH.times(B), f = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    const txt = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//SafeHauss//Demo//EN', 'BEGIN:VEVENT', `UID:${B.id}@safehauss.demo`, `DTSTAMP:${f(Date.now())}`, `DTSTART:${f(T.ci)}`, `DTEND:${f(T.co)}`,
      `SUMMARY:${P.name} (${SH.unitLabel(B)})`, `LOCATION:${P.address}`, `DESCRIPTION:Booking ${B.id}. Check-in 3:00 PM · Checkout 11:00 AM.`, 'END:VEVENT', 'END:VCALENDAR'].join('\r\n');
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar' })); a.download = `SafeHauss-${B.id}.ics`; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
  };

  /* ---------- confirmation sheet ---------- */
  GV.confirmSheet = () => {
    const B = GV.B, P = GV.P(), n = SH.nights(B.checkIn, B.checkOut);
    SH.sheet(L('Booking confirmation', 'Pengesahan tempahan'), `
      <div class="pass tint sand deco card" style="margin-bottom:14px"><div class="row spread wrapf"><span class="eyebrow">${L('Confirmed', 'Disahkan')}</span>${SH.chip('ok', B.id)}</div>
      <h2 style="margin-top:6px">${P.name}</h2><p class="small muted">${SH.unitLabel(B)} · ${t(P.locationPublic)}</p></div>
      <dl class="kv">
        <dt>${L('Guest', 'Tetamu')}</dt><dd>${esc(B.guest.full)}</dd>
        <dt>Check-in</dt><dd>${SH.fmtDate(B.checkIn, { y: true })} · 3:00 ${L('PM', 'ptg')}</dd>
        <dt>Checkout</dt><dd>${SH.fmtDate(B.checkOut, { y: true })} · 11:00 ${L('AM', 'pagi')}</dd>
        <dt>${L('Nights', 'Malam')}</dt><dd>${n}</dd>
        <dt>${L('Guests', 'Tetamu')}</dt><dd>${B.adults} ${L('adults', 'dewasa')}${B.children ? ` · ${B.children} ${L('children', 'kanak-kanak')}` : ''} (${L('max', 'maks')} ${GV.U().max})</dd>
        <dt>${L('Booked via', 'Ditempah melalui')}</dt><dd>${t(SH.CHANNELS[B.channel])}</dd>
        ${B.channel === 'direct' ? `<dt>${L('Stay total', 'Jumlah penginapan')}</dt><dd>${SH.rm(SH.total(B))}</dd>` : `<dt>${L('Price & payment', 'Harga & bayaran')}</dt><dd>${L(`As shown in your ${t(SH.CHANNELS[B.channel])} app`, `Seperti dalam app ${t(SH.CHANNELS[B.channel])} anda`)}</dd>${B.deposit.required ? `<dt>${L('Security deposit', 'Deposit keselamatan')}</dt><dd>${SH.rm(B.deposit.amount)} · ${L('refundable, pay by QR here', 'dipulangkan, bayar melalui QR di sini')}</dd>` : ''}`}
        <dt>${L('Security deposit', 'Deposit keselamatan')}</dt><dd>${B.deposit.required ? `${SH.rm(B.deposit.amount)} · ${t(SH.PAY_STATES[B.deposit.state])}` : L('Not required', 'Tidak diperlukan')}</dd>
      </dl>
      <div class="notice neutral" style="margin-top:14px">${icon('shield')}<div class="small">${L('This is your personal link. Please don’t share it — it will show private check-in details once approved.', 'Ini pautan peribadi anda. Jangan kongsi — ia akan memaparkan maklumat check-in peribadi selepas diluluskan.')}</div></div>
      <div class="grid g2" style="margin-top:14px"><button class="btn ghost" id="icsBtn">${icon('calendar', 'sm')}${L('Add to calendar', 'Tambah ke kalendar')}</button>${GV.live ? '' : `<button class="btn ghost" id="cpLink">${icon('copy', 'sm')}${L('Copy my link', 'Salin pautan')}</button>`}</div>`);
    $('#icsBtn').onclick = GV.ics;
    if ($('#cpLink')) $('#cpLink').onclick = () => SH.copy(location.href.split('#')[0]);
  };

  /* ---------- deposit block (DEMO — no payment) ---------- */
  GV.depositHTML = () => {
    const B = GV.B, st = B.deposit.state;
    const head = `<div class="row spread wrapf" style="margin-bottom:10px"><div><div class="eyebrow">${L('Refundable security deposit', 'Deposit keselamatan (dipulangkan)')}</div><div class="amount" style="font-size:30px">${SH.rm(B.deposit.amount)}</div></div>${SH.payChip(st)}</div>`;
    if (['verified', 'refund_pending', 'refunded'].includes(st)) return head + `<div class="notice ok">${icon('checkc')}<div class="small"><b>${L('Deposit verified by host', 'Deposit disahkan host')}</b>${L(`Refunded within ${GV.P().refundDays} days after checkout & inspection.`, `Dipulangkan dalam ${GV.P().refundDays} hari selepas checkout & pemeriksaan.`)}</div></div>`;
    if (st === 'proof') return head + `<div class="notice warn">${icon('clock')}<div class="small"><b>${L('Proof received — waiting for host', 'Bukti diterima — menunggu host')}</b>${L('Uploaded does not mean paid until the host verifies it.', '“Dimuat naik” bukan bermaksud dibayar sehingga host sahkan.')}</div></div>`;
    const due = SH.myTime(B.checkIn, B.ciTime || '15:00'), late = SH.nowMs() >= due;
    const dueTxt = `${SH.fmtDate(B.checkIn)} · ${SH.fmtTime(B.ciTime || '15:00')}`;
    const dueBox = `<div class="notice ${late ? 'bad' : 'warn'}" style="margin-bottom:12px">${icon('clock')}<div class="small" style="flex:1"><b>${late ? L('Deposit is overdue — please pay now', 'Deposit sudah lewat — sila bayar sekarang') : L('Pay the deposit before check-in', 'Bayar deposit sebelum check-in')}</b>${dueTxt}${late ? '' : `<div style="margin-top:8px">${SH.countdown(due)}</div>`}</div></div>`;
    return head + dueBox + `
      ${st === 'rejected' ? `<div class="notice bad" style="margin-bottom:12px">${icon('alert')}<div class="small"><b>${L('Proof rejected', 'Bukti ditolak')}</b>${L('Please upload a clearer receipt.', 'Sila muat naik resit yang lebih jelas.')}</div></div>` : ''}
      ${GV.live ? '' : `<div class="notice warn" style="margin-bottom:12px">${icon('info')}<div class="small"><b>DEMO — ${L('NO PAYMENT REQUIRED', 'TIADA BAYARAN DIPERLUKAN')}</b>${L('In the real app the host’s DuitNow QR appears here. This demo shows a blurred placeholder only.', 'Dalam app sebenar QR DuitNow host dipaparkan di sini. Demo ini hanya tunjuk contoh kabur.')}</div></div>`}
      ${B.channel !== 'direct' ? `<div class="notice neutral" style="margin-bottom:12px">${icon('info')}<div class="small"><b>${L(`Your stay is already paid in ${t(SH.CHANNELS[B.channel])}`, `Sewa anda sudah dibayar dalam ${t(SH.CHANNELS[B.channel])}`)}</b>${L(`This ${SH.rm(B.deposit.amount)} is only a refundable security deposit, paid to the host by QR.`, `${SH.rm(B.deposit.amount)} ini hanya deposit keselamatan yang dipulangkan, dibayar kepada host melalui QR.`)}</div></div>` : ''}
      <div class="card flat tight sand pay-howto" style="margin-bottom:12px"><b class="small">${icon('wallet', 'sm')} ${L('How to pay the deposit', 'Cara bayar deposit')}</b>
        <ol class="howto">
          <li>${L('Open your bank or e-wallet app and choose <b>Scan QR / DuitNow</b>.', 'Buka app bank atau e-wallet anda, pilih <b>Scan QR / DuitNow</b>.')}<span class="tiny muted">${L('Using this same phone? Tap “Save QR” under the code, then in your bank app choose “scan from gallery / upload QR”.', 'Guna telefon yang sama? Tekan “Simpan QR” di bawah kod, kemudian dalam app bank pilih “scan dari galeri / muat naik QR”.')}</span></li>
          <li>${L(`Pay <b>${SH.rm(B.deposit.amount)}</b> and type the reference <b>${esc(B.id)}</b>.`, `Bayar <b>${SH.rm(B.deposit.amount)}</b> dan tulis rujukan <b>${esc(B.id)}</b>.`)}</li>
          <li>${L('Take a screenshot of the successful payment.', 'Tangkap layar (screenshot) resit bayaran berjaya.')}</li>
          <li>${L('Upload the screenshot below. The host checks it and confirms.', 'Muat naik screenshot di bawah. Host akan semak dan sahkan.')}</li>
        </ol>
      </div>
      <div class="grid g2 collapse" style="align-items:center">
        ${GV.live ? `<div class="qr-box" id="depQr" aria-live="polite"><p class="small muted" style="text-align:center;padding:12px">${L('Loading QR…', 'Memuatkan QR…')}</p></div>` : `<div class="qr-box redacted">${SH.fakeQR('deposit-' + B.id)}<div class="ov">DEMO<br>${L('NO PAYMENT REQUIRED', 'TIADA BAYARAN DIPERLUKAN')}</div></div>`}
        <div><ul class="perks"><li>${L('Use reference', 'Guna rujukan')} <b>${B.id}</b></li><li>${GV.P().refundOk ? L(`Refunded within ${GV.P().refundDays} calendar days after checkout & inspection`, `Dipulangkan dalam ${GV.P().refundDays} hari kalendar selepas checkout & pemeriksaan`) : L('Refunded after checkout & inspection — your host confirms the timing', 'Dipulangkan selepas checkout & pemeriksaan — host akan maklumkan tempohnya')}</li><li>${L('Host verifies before it counts as paid', 'Host sahkan sebelum dikira dibayar')}</li></ul>
        <button class="btn soft sm" type="button" data-copy="${B.id}">${icon('copy', 'sm')}${L('Copy reference', 'Salin rujukan')}</button></div>
      </div>
      <div class="drop big" id="proofDrop" tabindex="0" role="button" style="margin-top:14px"><input type="file" accept="image/*,application/pdf"><div class="ico">${icon('receipt', 'xl')}</div><strong>${L('Tap to choose your receipt', 'Tekan untuk pilih resit')}</strong><span class="small muted">${GV.live ? L('JPG, PNG or PDF · max 5 MB · sent privately to the host', 'JPG, PNG atau PDF · maks 5 MB · dihantar secara peribadi kepada host') : L('Image or PDF · max 8 MB · preview only (not uploaded)', 'Gambar atau PDF · maks 8 MB · pratonton sahaja (tidak dimuat naik)')}</span></div>
      <div id="proofPrev" style="margin-top:10px"></div>`;
  };
  GV.bindDeposit = (after) => {
    const pd = $('#proofDrop'); if (!pd) return;
    SH.fileDrop(pd, { pdf: true }, (f) => {
      pd.classList.add('has');
      $('#proofPrev').innerHTML = SH.previewHTML(f) + `<button class="btn sage block lg" style="margin-top:10px" id="proofSend">${icon('send', 'sm')}${L('Submit proof', 'Hantar bukti')}</button>`;
      $('#proofPrev [data-remove]').onclick = () => { $('#proofPrev').innerHTML = ''; pd.classList.remove('has'); };
      $('#proofSend').onclick = () => { const B = GV.B; B.deposit.state = 'proof'; B.deposit.proofName = f.name; SH.log(B, 'Deposit proof submitted — pending verification', 'Bukti deposit dihantar — menunggu pengesahan'); GV.save(); GV.sync('receipt', { file: f }); SH.toast(L('Proof received — awaiting host verification', 'Bukti diterima — menunggu pengesahan host'), 'ok'); after ? after() : GV.render(false); };
    });
  };

  /* ---------- router / render ---------- */
  const NAV = [['home', 'home', 'Home', 'Utama'], ['arrive', 'nav', 'Arrive', 'Tiba'], ['house', 'bed', 'House', 'Rumah'], ['checkout', 'logout', 'Checkout', 'Keluar'], ['help', 'help', 'Help', 'Bantuan']];
  GV.render = (scroll = true) => {
    const B = GV.B;
    $('#demoBar').innerHTML = GV.live ? '' : SH.demoBar();
    $('#langSlot').innerHTML = SH.langToggle();
    const cur = GV.view === 'register' ? 'home' : GV.view;
    $('#gNav').innerHTML = NAV.map(([k, ic, en, ms]) => `<a href="#${k}" ${cur === k ? 'aria-current="page"' : ''} aria-label="${L(en, ms)}">${icon(ic)}<span>${L(en, ms)}</span>${k === 'checkout' && GV.phase() === 'checkout' ? '<i style="width:7px;height:7px;border-radius:50%;background:#E7A93B;display:inline-block"></i>' : ''}</a>`).join('');
    $('#fabHelp').innerHTML = SH.waIcon();
    $('#fabHelp').href = GV.wa();
    const V = GV.pages[GV.view] || GV.pages.home;
    document.body.classList.toggle('g-flow', GV.view === 'register');
    $('#main').innerHTML = V();
    document.title = `SafeHauss · ${B.guest.pref} · ${GV.P().short}${GV.live ? '' : ' (Demo)'}`;
    GV.bindCommon();
    (GV.binds[GV.view] || (() => { }))();
    SH.nameTables && SH.nameTables($('#main'));
    GV.fillSecrets && GV.fillSecrets();
    GV.fillQr && GV.fillQr();
    SH.tick();
    if (scroll) window.scrollTo(0, 0);
  };
  GV.go = (view, o = {}) => {
    if (o.step != null) GV.regStep = +o.step;
    if (location.hash.slice(1) !== view) location.hash = view; else { GV.view = view; GV.render(); }
  };
  window.addEventListener('hashchange', () => { GV.view = location.hash.slice(1) || 'home'; SH.closeSheet(); GV.render(); $('#main').focus({ preventScroll: true }); });

  GV.bindJump = () => $$('[data-jump]').forEach((a) => a.onclick = (e) => { e.preventDefault(); const t = document.getElementById(a.dataset.jump); if (!t) return; const d = t.querySelector('details'); if (d) d.open = true; t.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  /* house-care guide (Kajang 2): what to do, with labelled example photos */
  const thumbs = (arr, cap) => `<div class="care-pics">${arr.map((p) => `<button type="button" data-img="${p}" data-cap="${esc(cap)}" aria-label="${L('Enlarge photo', 'Besarkan gambar')}: ${esc(cap)}">${SH.pic(p, { alt: cap, sizes: '160px' })}</button>`).join('')}</div>`;
  /* full infographic (not cropped), tap to enlarge */
  GV.igHTML = (src, cap) => `<button type="button" class="ig" data-img="${src}" data-cap="${esc(cap || '')}">${SH.pic(src, { alt: cap || '', style: 'width:100%;height:auto;display:block' })}<span>${icon('image', 'sm')}${L('Infographic · tap to enlarge', 'Infografik · tekan untuk besarkan')}</span></button>`;
  GV.photoList = (items) => `<ol class="care">${items.map((x) => { const v = x.video ? SH.video(GV.B.prop, x.video) : null; return `<li><span class="ico-bubble sage">${icon(x.ic)}</span><div style="min-width:0;flex:1"><b>${t(x.t)}</b><p class="small">${t(x.d)}</p>
        ${x.ig ? GV.igHTML(x.ig, t(x.t)) : ''}
        ${x.img ? thumbs(x.img, t(x.t)) : ''}
        ${x.route ? GV.routeStrip(x.route) : ''}
        ${v ? `<a class="btn soft sm" style="margin-top:8px" href="${SH.ytUrl(v)}" target="_blank" rel="noopener">${icon('youtube', 'sm')}${L('Video', 'Video')}: ${esc(t(v.t))}</a>` : ''}
        ${x.report ? `<a class="btn sage sm" style="margin-top:8px" href="${GV.wa(L('Hi, I need to report something in the home (photo attached):', 'Hai, saya nak maklumkan sesuatu dalam rumah (gambar dilampirkan):'))}" target="_blank" rel="noopener">${SH.waIcon('sm')}${L('Report to host', 'Maklum kepada host')}</a>` : ''}</div></li>`; }).join('')}</ol>`;
  GV.foodOrderHTML = () => { const P = GV.P(), F = P.foodOrder, cp = (v) => `<button class="btn soft sm" type="button" data-copy="${esc(v)}">${icon('copy', 'sm')}${L('Copy', 'Salin')}</button>`, row = (lb, v) => `<li><div style="min-width:0;flex:1"><span class="tiny muted">${lb}</span><b class="small" style="display:block">${esc(v)}</b></div>${cp(v)}</li>`;
    return GV.card(GV.h('cook', L('Ordering food? Fill in the app like this', 'Order makanan? Isi dalam app begini')), `<p class="small muted">${L('For Grab, Foodpanda, ShopeeFood and similar apps. Tap Copy and paste into the app.', 'Untuk GrabFood, Foodpanda, ShopeeFood dan lain-lain. Tekan Salin dan tampal dalam app.')}</p>
      <ul class="list" style="margin-top:10px">${row(L('Address', 'Alamat'), P.address)}${row(L('Note to rider', 'Nota untuk rider'), t(F.riderNote))}</ul>
      <div class="grid g2" style="margin-top:12px"><a class="btn primary sm" href="${P.maps}" target="_blank" rel="noopener">${icon('map', 'sm')}${L('Open pin (Maps)', 'Buka pin (Maps)')}</a>${cp(P.maps)}</div>
      <p class="tiny muted" style="margin-top:8px">${L('Set the pin at Residensi Rimbun, Canopy Hills. When the rider arrives, go down to the Loading Bay on Level 1.', 'Letak pin di Residensi Rimbun, Canopy Hills. Bila rider sampai, turun ke Loading Bay Tingkat 1.')}</p>`); };
  GV.homeGuideHTML = () => GV.card(GV.h('home', L('Where things are & how to use them', 'Di mana & cara guna')), `<p class="small muted">${L('Tap a photo to enlarge it.', 'Tekan gambar untuk besarkan.')}</p>${GV.photoList(GV.P().homeGuide)}`);
  GV.careHTML = () => {
    const C = GV.P().care;
    return GV.card(GV.h('broom', L('Caring for the home', 'Jaga rumah sepanjang menginap')), `<p class="small muted">${t(C.intro)}</p>
      ${GV.photoList(C.items)}
      <div class="notice warn" style="margin-top:12px">${icon('wallet')}<div class="small">${t(C.deposit)}</div></div>`);
  };

  /* every photo opens big. Photos inside one .route strip open as a swipeable step-by-step set */
  GV.bindImgs = (root) => {
    const item = (b) => ({ src: SH.picPath(b.dataset.img, 1280), cap: b.dataset.cap || '', n: b.dataset.n, bad: b.classList.contains('bad') });
    root.querySelectorAll('[data-img]').forEach((b) => b.onclick = () => {
      const grp = b.closest('.route');
      if (!grp) return SH.lightbox([item(b)], 0);
      const all = [...grp.querySelectorAll('[data-img]')];
      SH.lightbox(all.map(item), all.indexOf(b));
    });
  };

  GV.bindCommon = () => {
    $$('[data-planbig]').forEach((b) => b.onclick = () => SH.sheet(L('Floor plan', 'Pelan lantai'), `<div class="plan-big">${SH.plan(GV.B.unit)}</div>${SH.planNote(GV.B.unit)}`));
    $$('[data-go]').forEach((b) => b.onclick = (e) => { e.preventDefault(); GV.go(b.dataset.go, { step: b.dataset.step }); });
    const items = GV.gallery();
    $$('[data-lb]').forEach((b) => b.onclick = () => { const c = (b.closest('.gal') || {}).dataset?.cat || 'all', list = c === 'all' ? items : items.filter((g) => g.cat === c); SH.lightbox(list, Math.max(0, list.indexOf(items[+b.dataset.lb]))); });
    $$('[data-galcat]').forEach((b) => b.onclick = () => { GV.galCat = b.dataset.galcat; GV.render(false); const t = document.querySelector('.galtabs'); if (t) t.scrollIntoView({ block: 'nearest' }); });
    GV.bindImgs(document);
    $$('[data-copy]').forEach((b) => b.onclick = () => SH.copy(b.dataset.copy));
    $$('[data-pass]').forEach((b) => b.onclick = GV.confirmSheet);
    $$('[data-mydoc]').forEach((b) => b.onclick = () => GV.docSheet(b.dataset.mydoc));
    $$('[data-arrive]').forEach((b) => b.onclick = () => GV.arrivalMode && GV.arrivalMode());
    $$('[data-vqr]').forEach((b) => b.onclick = () => GV.visitorQR && GV.visitorQR());
  };

  /* ---------- "My documents": only what the host has issued AND shared with this guest ---------- */
  GV.myDocs = () => {
    const list = (SH.state.docs || []).filter((d) => d.bid === GV.B.id && d.sharedAt && d.k !== 'settlement').sort((a, b) => b.at.localeCompare(a.at));
    if (!list.length) return '';
    const { L, icon, esc } = SH;
    return `<div class="section">${GV.card(GV.h('file', L('My documents', 'Dokumen saya')), `<div class="doc-list">${list.map((d) => `<button type="button" data-mydoc="${esc(d.no)}"><span class="ico-bubble">${icon(SH.docs.def(d.k).ic)}</span><span class="grow"><b>${SH.t(SH.docs.def(d.k))}</b><span class="tiny muted" style="display:block">${esc(d.no)} · ${SH.fmtDate(d.at.slice(0, 10), { y: 1 })}</span></span>${d.status === 'void' ? SH.chip('bad', L('Void', 'Batal')) : icon('right', 'sm')}</button>`).join('')}</div>
      <p class="tiny muted" style="margin-top:10px">${L('Issued by your host. Open one to view, print or save as PDF. Not a tax invoice.', 'Dikeluarkan oleh host anda. Buka untuk lihat, cetak atau simpan sebagai PDF. Bukan invois cukai.')}</p>`)}</div>`;
  };
  GV.docSheet = (no) => {
    const { L, icon, esc } = SH, d = (SH.state.docs || []).find((x) => x.no === no && x.bid === GV.B.id && x.sharedAt);
    if (!d) return;
    const s = SH.sheet(`${SH.t(SH.docs.def(d.k))} · <span class="muted">${esc(d.no)}</span>`, `<div class="stack">
      ${d.status === 'void' ? `<div class="notice bad">${icon('alert')}<div class="small"><b>${L('This document was voided', 'Dokumen ini telah dibatalkan')}</b>${d.replacedBy ? L(`Use ${esc(d.replacedBy)} instead.`, `Guna ${esc(d.replacedBy)} sebagai ganti.`) : ''}</div></div>` : ''}
      <div style="overflow-x:auto">${SH.docs.htmlOf(d)}</div>
      <div class="row wrapf" style="gap:8px"><button class="btn primary" id="gdPrint">${icon('print', 'sm')}${L('Print / Save PDF', 'Cetak / Simpan PDF')}</button></div></div>`, { wide: true });
    s.querySelector('#gdPrint').onclick = () => {
      let pa = document.getElementById('printArea');
      if (!pa) { pa = document.createElement('div'); pa.id = 'printArea'; pa.setAttribute('aria-hidden', 'true'); document.body.appendChild(pa); }
      pa.innerHTML = s.querySelector('.doc').outerHTML; window.print();
    };
  };
  window.addEventListener('afterprint', () => { const pa = document.getElementById('printArea'); if (pa) pa.innerHTML = ''; });
})();
