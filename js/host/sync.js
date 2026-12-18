/* SafeHauss Journey — Host: "Import & calendar sync" page + notification bell.
   · Drag & drop Airbnb / Agoda CSV exports → read in this browser → preview → save to the server (owner, LIVE).
     In DEMO mode the file is only read and previewed here: nothing is saved.
   · iCal: add the Airbnb / Agoda calendar links per unit, sync now, copy the SafeHauss export link for each platform.
   · Bell: alerts from the server (receipts, requests, check-in/out, refunds, calendar clashes) — no Telegram needed.
   CSV contents (guest names) stay in memory only; nothing is written to browser storage. */
(function () {
  const SH = window.SH, H = window.HV, { $, $$, esc, icon } = SH;
  const L = (en, ms) => SH.L(en, ms);
  const S = { rows: [], files: [], plan: null, busy: false, ical: null, icalErr: '', unmapped: {} };

  /* ---------- nav entry (before Settings) ---------- */
  const at = H.NAV.findIndex((n) => n.k === 'settings');
  H.NAV.splice(at < 0 ? H.NAV.length : at, 0, { k: 'sync', ic: 'refresh', en: 'Import & calendar sync', ms: 'Import & sync kalendar' });

  /* ---------- CSV ---------- */
  function parseCsv(text) {
    const out = []; let row = [], f = '', q = false;
    text = String(text).replace(/^\uFEFF/, '');
    const first = text.split(/\r?\n/, 1)[0], sep = (first.match(/;/g) || []).length > (first.match(/,/g) || []).length ? ';' : ',';
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) { if (c === '"') { if (text[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; continue; }
      if (c === '"') q = true;
      else if (c === sep) { row.push(f); f = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(f); f = ''; if (row.some((x) => x.trim() !== '')) out.push(row); row = []; }
      else f += c;
    }
    row.push(f); if (row.some((x) => x.trim() !== '')) out.push(row);
    if (!out.length) return [];
    const head = out[0].map((h) => h.trim());
    return out.slice(1).map((r) => { const o = {}; head.forEach((h, i) => { o[h] = (r[i] || '').trim(); }); return o; });
  }
  const num = (v) => { const x = parseFloat(String(v || '').replace(/[^\d.\-]/g, '')); return isFinite(x) ? x : 0; };
  const pad = (n) => String(n).padStart(2, '0');
  /** 12/17/2026 · 12/17/2026 00:00:00 · 2026-12-17 · 17/12/2026 (when the first part > 12) */
  function dateOf(v) {
    v = String(v || '').trim().split(/[ T]/)[0];
    let m = /^(\d{4})-(\d{1,2})-(\d{1,2})$/.exec(v);
    if (m) return `${m[1]}-${pad(m[2])}-${pad(m[3])}`;
    m = /^(\d{1,2})[\/.](\d{1,2})[\/.](\d{4})$/.exec(v);
    if (!m) return '';
    let a = Number(m[1]), b = Number(m[2]);
    if (a > 12) [a, b] = [b, a]; // day first
    return `${m[3]}-${pad(a)}-${pad(b)}`;
  }
  /** listing / room name → [prop, unit] (owner's current listing names) */
  function unitOf(name) {
    const n = String(name || '');
    if (/canopy|kajang/i.test(n)) return ['kj', 'kj'];
    if (/room\s*1\b|3-pax|studio/i.test(n)) return ['kk', 'room1'];
    if (/room\s*2\b|4-pax|apartment/i.test(n)) return ['kk', 'room2'];
    if (/entire|whole|sutera/i.test(n)) return ['kk', 'entire'];
    return null;
  }
  const cancelled = (s) => /cancel/i.test(String(s || ''));

  /** Detects the export type by its column names. Returns { kind, rows:[import rows], skipped } */
  function readExport(list) {
    const h = list.length ? Object.keys(list[0]) : [];
    const has = (k) => h.includes(k);
    const out = [];
    if (has('Confirmation code') && has('Type')) { // Airbnb: Earnings → Transaction history (paid / upcoming)
      const by = {};
      list.forEach((r) => {
        if (!['Reservation', 'Cancellation Fee'].includes(r.Type) || !r['Confirmation code']) return;
        const k = r['Confirmation code'], x = by[k] || (by[k] = { r, gross: 0, fee: 0, payout: 0, cleaning: 0, cancelFee: false });
        if (r.Type === 'Cancellation Fee') { x.cancelFee = true; x.payout += num(r.Amount); return; }
        x.r = r; x.gross += num(r['Gross earnings']); x.fee += num(r['Service fee']); x.payout += num(r.Amount); x.cleaning += num(r['Cleaning fee']);
      });
      Object.values(by).forEach((x) => {
        const r = x.r, isC = x.cancelFee || cancelled(r['Booking status']);
        out.push({ channel: 'airbnb', ota_ref: r['Confirmation code'], listing: r.Listing, ci_date: dateOf(r['Start date']), co_date: dateOf(r['End date']),
          pax: Math.max(1, num(r.Adults) + num(r.Children)), name: r.Guest, phone: r.Contact, cancelled: isC, booked_on: dateOf(r['Booking date']),
          price: { gross: isC && x.cancelFee ? 0 : +x.gross.toFixed(2), fee: isC && x.cancelFee ? 0 : +x.fee.toFixed(2), payout: +x.payout.toFixed(2), cleaning: +x.cleaning.toFixed(2), source: 'airbnb_csv' } });
      });
      return { kind: 'Airbnb · ' + L('transaction history', 'sejarah transaksi'), rows: out };
    }
    if (has('Confirmation code') && (has('Guest name') || has('# of adults'))) { // Airbnb: Reservations → Export
      list.forEach((r) => out.push({ channel: 'airbnb', ota_ref: r['Confirmation code'], listing: r.Listing, ci_date: dateOf(r['Start date']), co_date: dateOf(r['End date']),
        pax: Math.max(1, num(r['# of adults']) + num(r['# of children'])), name: r['Guest name'], phone: r.Contact, cancelled: cancelled(r.Status), price: null }));
      return { kind: 'Airbnb · ' + L('reservations', 'tempahan'), rows: out };
    }
    if (has('BookingId') && has('CheckinDate')) { // Agoda YCS: Booking report
      list.forEach((r) => out.push({ channel: 'agoda', ota_ref: r.BookingId, listing: r.RoomTypeName || r.PropertyName, ci_date: dateOf(r.CheckinDate), co_date: dateOf(r.CheckoutDate),
        pax: Math.max(1, num(r.Adults) + num(r.Children)), name: r.GuestName, phone: '', cancelled: cancelled(r.Status || r.BookingStatus || r['Booking Status']), price: null }));
      return { kind: 'Agoda · ' + L('booking report', 'laporan tempahan'), rows: out };
    }
    return { kind: '', rows: [] };
  }

  function applyUnits() {
    S.rows.forEach((r) => {
      const u = S.unmapped[r.listing] || unitOf(r.listing);
      r.prop = u ? u[0] : ''; r.unit = u ? u[1] : '';
    });
  }

  async function addFiles(files) {
    const msgs = [];
    for (const f of files) {
      if (f.size > 5 * 1024 * 1024) { msgs.push(esc(f.name) + ': ' + L('over 5 MB', 'melebihi 5 MB')); continue; }
      if (!/\.csv$/i.test(f.name) && !/csv|text/.test(f.type)) { msgs.push(esc(f.name) + ': ' + L('not a CSV file', 'bukan fail CSV')); continue; }
      const res = readExport(parseCsv(await f.text()));
      if (!res.rows.length) { msgs.push(esc(f.name) + ': ' + L('format not recognised', 'format tidak dikenali')); continue; }
      res.rows.forEach((r) => { const i = S.rows.findIndex((x) => x.channel === r.channel && x.ota_ref === r.ota_ref); if (i >= 0) S.rows[i] = r; else S.rows.push(r); });
      S.files.push({ name: f.name, kind: res.kind, n: res.rows.length });
    }
    applyUnits(); S.plan = null;
    if (msgs.length) SH.toast(msgs.join('<br>'), 'warn');
    redraw();
    if (H.isLive && S.rows.length) check();
  }

  const payload = () => S.rows.filter((r) => r.prop).map((r) => ({ channel: r.channel, ota_ref: r.ota_ref, prop: r.prop, unit: r.unit, ci_date: r.ci_date, co_date: r.co_date, pax: r.pax, name: r.name, phone: r.phone, cancelled: r.cancelled, price: r.price, booked_on: r.booked_on }));

  async function check() {
    if (!H.isLive || !H.me || H.me.role !== 'owner') return;
    S.busy = true; redraw();
    try { S.plan = await SH.api.host('bk.import', { rows: payload(), dry: true }); }
    catch (e) { SH.toast(H.errText(e), 'bad'); S.plan = null; }
    S.busy = false; redraw();
  }
  async function save() {
    S.busy = true; redraw();
    try {
      const r = await SH.api.host('bk.import', { rows: payload(), dry: false });
      await H.reload();
      SH.toast(L(`Saved: ${r.count.new} new, ${r.count.update} updated`, `Disimpan: ${r.count.new} baharu, ${r.count.update} dikemas kini`), 'ok');
      S.plan = r; S.done = true;
    } catch (e) { SH.toast(H.errText(e), 'bad'); }
    S.busy = false; H.render();
  }

  /* ---------- view ---------- */
  const UNIT_OPTS = [['kj', 'kj', 'Kajang 2'], ['kk', 'room1', 'Sutera Bay · Room 1'], ['kk', 'room2', 'Sutera Bay · Room 2'], ['kk', 'entire', 'Sutera Bay · Entire']];
  const unitName = (p, u) => (UNIT_OPTS.find((x) => x[0] === p && x[1] === u) || [0, 0, '—'])[2];
  const ACT = {
    new: ['ok', L('New', 'Baharu')], update: ['info', L('Update', 'Kemas kini')], same: ['neutral', L('No change', 'Tiada perubahan')],
    conflict: ['bad', L('Clash — skipped', 'Bertindih — dilangkau')], invalid: ['bad', L('Invalid — skipped', 'Tidak sah — dilangkau')]
  };
  const CHG = { dates: L('dates', 'tarikh'), pax: L('guests', 'tetamu'), price: L('price', 'harga'), status: L('cancelled', 'dibatalkan') };

  function importCard() {
    const owner = !H.isLive || (H.me && H.me.role === 'owner');
    const listings = [...new Set(S.rows.filter((r) => !unitOf(r.listing)).map((r) => r.listing))];
    const sendable = payload();
    const planOf = (r) => { if (!S.plan) return null; const i = sendable.findIndex((x) => x.channel === r.channel && x.ota_ref === r.ota_ref); return i < 0 ? null : S.plan.rows[i]; };
    const rowsHtml = S.rows.map((r) => {
      const p = planOf(r), a = p ? ACT[p.action] : null;
      const st = !r.prop ? SH.chip('warn', L('Pick a unit', 'Pilih unit'), false) : a ? SH.chip(a[0], a[1] + (p.changes ? ': ' + p.changes.map((c) => CHG[c] || c).join(', ') : '') + (p.conflicts ? ' (' + p.conflicts.map((c) => esc(c.id)).join(', ') + ')' : ''), false) : H.isLive ? '<span class="muted tiny">…</span>' : SH.chip('demo', 'DEMO', false);
      const warn = (p && p.warn && /pax/.test(p.warn)) || (r.prop && r.pax > SH.PROPS[r.prop].units[r.unit].max) ? ` ${SH.chip('warn', L('over max guests', 'lebih had tetamu'), false)}` : '';
      return `<tr><td><b>${esc(r.ota_ref)}</b><div class="tiny muted">${r.channel === 'airbnb' ? 'Airbnb' : 'Agoda'}</div></td><td>${esc((r.name || '').split(' ')[0] || '—')}</td>
        <td>${r.prop ? unitName(r.prop, r.unit) : `<span class="muted">${esc(r.listing || '—')}</span>`}</td><td class="tiny" style="white-space:nowrap">${esc(r.ci_date)} → ${esc(r.co_date)}<div class="muted">${r.pax} ${L('pax', 'org')}${warn}</div></td>
        <td class="tiny">${r.price ? (r.price.payout < 0 ? '−RM' : 'RM') + Math.abs(r.price.payout).toFixed(2) : '—'}</td><td>${r.cancelled ? SH.chip('bad', L('Cancelled', 'Batal'), false) + ' ' : ''}${st}</td></tr>`;
    }).join('');
    const c = S.plan && S.plan.count;
    return H.card(H.h3('upload', L('Import bookings from CSV', 'Import tempahan dari CSV')), `
      <p class="small muted" style="margin-bottom:12px">${L('Drop the files exported from Airbnb and Agoda. New bookings are added, changed dates/prices are updated, cancellations are marked. The same file can be dropped again safely.', 'Letak fail yang dieksport dari Airbnb dan Agoda. Tempahan baharu ditambah, tarikh/harga yang berubah dikemas kini, pembatalan ditandakan. Fail yang sama boleh dimasukkan semula dengan selamat.')}</p>
      ${owner ? '' : `<div class="notice warn">${icon('lock')}<div class="small">${L('Only the owner can import.', 'Hanya pemilik boleh import.')}</div></div>`}
      <label class="drop" id="csvDrop" tabindex="0" style="display:block;${owner ? '' : 'opacity:.5;pointer-events:none'}">
        <input type="file" id="csvIn" accept=".csv,text/csv" multiple class="sr-only">
        <div style="font-size:28px;line-height:1">${icon('upload', 'lg')}</div>
        <b style="display:block;margin-top:6px">${L('Drag & drop CSV files here', 'Seret & lepas fail CSV di sini')}</b>
        <span class="small muted">${L('or tap to choose · Airbnb transaction history / reservations · Agoda booking report', 'atau tekan untuk pilih · Airbnb sejarah transaksi / tempahan · Agoda laporan tempahan')}</span>
      </label>
      <details style="margin-top:10px"><summary class="small"><b>${L('Where do I get these files?', 'Di mana nak dapatkan fail ini?')}</b></summary><ol class="small" style="margin:8px 0 0;padding-left:20px;line-height:1.7">
        <li><b>Airbnb</b> → Menu → ${L('Earnings', 'Pendapatan')} (Earnings) → <i>Transaction history</i> → ${L('pick dates', 'pilih tarikh')} → <i>Download CSV</i> (${L('“Paid” and “Upcoming” tabs', 'tab “Paid” dan “Upcoming”')}).</li>
        <li><b>Airbnb</b> → ${L('Today', 'Hari ini')} → ${L('Reservations', 'Tempahan')} → <i>All</i> → <i>Export</i> → CSV.</li>
        <li><b>Agoda YCS</b> → <i>Bookings</i> → ${L('pick dates', 'pilih tarikh')} → <i>Export / Download</i> → CSV (Booking report).</li></ol></details>
      ${S.files.length ? `<div class="row wrapf" style="gap:6px;margin-top:12px">${S.files.map((f) => SH.chip('info', esc(f.name) + ' · ' + esc(f.kind) + ' · ' + f.n, false)).join('')}<button class="btn ghost sm" data-imp="clear">${icon('x', 'sm')}${L('Clear', 'Kosongkan')}</button></div>` : ''}
      ${listings.length ? `<div class="notice warn" style="margin-top:12px">${icon('info')}<div class="small"><b>${L('Match these listing names to a unit', 'Padankan nama listing ini dengan unit')}</b>${listings.map((n, i) => `<div class="row wrapf" style="gap:8px;margin-top:6px"><span>${esc(n || '—')}</span><select class="input" style="max-width:240px" data-map="${i}"><option value="">${L('Choose…', 'Pilih…')}</option>${UNIT_OPTS.map((o) => `<option value="${o[0]}:${o[1]}" ${S.unmapped[n] && S.unmapped[n][1] === o[1] ? 'selected' : ''}>${o[2]}</option>`).join('')}</select></div>`).join('')}</div></div>` : ''}
      ${S.rows.length ? `
        ${c ? `<div class="row wrapf" style="gap:6px;margin-top:12px">${['new', 'update', 'same', 'conflict', 'invalid'].filter((k) => c[k]).map((k) => SH.chip(ACT[k][0], ACT[k][1] + ': ' + c[k], false)).join('')}</div>` : ''}
        <div class="table-wrap" tabindex="0" role="region" aria-label="Jadual / Table" style="margin-top:12px;max-height:440px;overflow:auto"><table class="table" style="min-width:640px"><thead><tr><th>${L('Code', 'Kod')}</th><th>${L('Guest', 'Tetamu')}</th><th>Unit</th><th>${L('Dates', 'Tarikh')}</th><th>${L('Payout', 'Bayaran')}</th><th>${L('Result', 'Keputusan')}</th></tr></thead><tbody>${rowsHtml}</tbody></table></div>
        ${H.isLive ? (S.done ? `<div class="notice ok" style="margin-top:12px">${icon('checkc')}<div class="small">${L('Saved to the Google Sheet. Drop more files any time.', 'Disimpan ke Google Sheet. Boleh letak fail lain bila-bila masa.')}</div></div>`
          : `<div class="row wrapf" style="gap:8px;margin-top:12px"><button class="btn primary" data-imp="save" ${S.busy || !S.plan || !(c.new + c.update) ? 'disabled' : ''}>${icon('check', 'sm')}${S.busy ? L('Working…', 'Sedang proses…') : L(`Save ${c ? c.new + c.update : ''} to the Sheet`, `Simpan ${c ? c.new + c.update : ''} ke Sheet`)}</button>
            <span class="tiny muted">${L('Clashes and invalid rows are skipped. Nothing is saved until you press Save.', 'Baris bertindih dan tidak sah dilangkau. Tiada apa disimpan sehingga anda tekan Simpan.')}</span></div>`)
          : `<div class="notice neutral" style="margin-top:12px">${icon('info')}<div class="small"><b>DEMO</b> ${L('The file was only read in this browser. Nothing was saved.', 'Fail hanya dibaca dalam pelayar ini. Tiada apa disimpan.')}</div></div>`}` : ''}`);
  }

  function icalCard() {
    const steps = `<details ${S.ical && S.ical.feeds.length ? '' : 'open'}><summary class="small"><b>${L('How to connect (one time, per unit)', 'Cara sambung (sekali sahaja, setiap unit)')}</b></summary>
      <ol class="small" style="margin:8px 0 0;padding-left:20px;line-height:1.75">
        <li><b>${L('Airbnb → SafeHauss', 'Airbnb → SafeHauss')}:</b> Airbnb → ${L('Listings', 'Listing')} → ${L('pick the listing', 'pilih listing')} → <i>Availability</i> → <i>Connect calendars</i> (${L('Sync calendars', 'Sync calendars')}) → <i>Export calendar</i> → ${L('copy the link', 'salin pautan')} → ${L('paste it below with the right unit', 'tampal di bawah dengan unit yang betul')}.</li>
        <li><b>${L('Agoda → SafeHauss', 'Agoda → SafeHauss')}:</b> YCS → <i>Calendar</i> / <i>Rates & availability</i> → <i>Calendar sync (iCal)</i> → ${L('copy the export link', 'salin pautan eksport')} → ${L('paste below', 'tampal di bawah')}. ${L('If your YCS has no iCal menu, keep using CSV import + close dates in YCS.', 'Jika YCS anda tiada menu iCal, terus guna import CSV + tutup tarikh dalam YCS.')}</li>
        <li><b>${L('SafeHauss → Airbnb / Agoda', 'SafeHauss → Airbnb / Agoda')}:</b> ${L('copy the SafeHauss link for that unit + platform (table below)', 'salin pautan SafeHauss untuk unit + platform itu (jadual di bawah)')} → Airbnb: <i>Connect calendars → Import calendar</i> · Agoda: <i>Calendar sync → Import</i>. ${L('Direct bookings, manual blocks and the other platform’s bookings then close those dates automatically.', 'Tempahan terus, sekatan manual dan tempahan platform lain akan menutup tarikh itu secara automatik.')}</li>
        <li>${L('SafeHauss checks the platform calendars every hour (or press “Sync now”). Airbnb/Agoda read the SafeHauss link on their own schedule (usually every 1–3 hours) — for a same-day booking, also close the date by hand.', 'SafeHauss semak kalendar platform setiap jam (atau tekan “Sync sekarang”). Airbnb/Agoda baca pautan SafeHauss ikut jadual mereka (biasanya setiap 1–3 jam) — untuk tempahan hari yang sama, tutup juga tarikh secara manual.')}</li>
        <li>${L('Room 1 / Room 2 / Entire follow the dual-key rule automatically: a Room 1 booking also closes Entire, and an Entire booking closes both rooms.', 'Room 1 / Room 2 / Entire ikut peraturan dual-key secara automatik: tempahan Room 1 turut menutup Entire, dan tempahan Entire menutup kedua-dua bilik.')}</li>
      </ol></details>`;
    if (!H.isLive) return H.card(H.h3('calendar', L('Calendar sync (iCal)', 'Sync kalendar (iCal)')), `${steps}<div class="notice neutral" style="margin-top:12px">${icon('info')}<div class="small"><b>DEMO</b> ${L('Calendar links work in LIVE mode only.', 'Pautan kalendar berfungsi dalam mod LIVE sahaja.')}</div></div>`);
    if (!H.me || H.me.role !== 'owner') return H.card(H.h3('calendar', L('Calendar sync (iCal)', 'Sync kalendar (iCal)')), `<p class="small muted">${L('Owner only.', 'Pemilik sahaja.')}</p>`);
    const d = S.ical;
    if (!d) return H.card(H.h3('calendar', L('Calendar sync (iCal)', 'Sync kalendar (iCal)')), `${steps}<p class="small muted" style="margin-top:10px">${S.icalErr || L('Loading…', 'Memuatkan…')}</p>`);
    const last = d.last ? `<div class="small" style="margin-top:8px">${L('Last sync', 'Sync terakhir')}: <b>${esc(d.last.at.slice(0, 16).replace('T', ' '))}</b> · ${(d.last.feeds || []).map((f) => SH.chip(f.ok ? 'ok' : 'bad', esc(f.feed) + (f.ok ? ' · ' + f.events : ' · ' + esc(f.err || '')), false)).join(' ')}${d.last.conflicts ? ' ' + SH.chip('bad', L('clashes', 'bertindih') + ': ' + d.last.conflicts, false) : ''}</div>` : '';
    const PLAT = { airbnb: 'Airbnb', agoda: 'Agoda', booking: 'Booking.com' };
    return H.card(H.h3('calendar', L('Calendar sync (iCal)', 'Sync kalendar (iCal)'), `<button class="btn ghost sm" data-ical="sync">${icon('refresh', 'sm')}${L('Sync now', 'Sync sekarang')}</button>`), `
      ${steps}
      <h4 style="margin:16px 0 8px">${L('1 · Platform calendars read by SafeHauss', '1 · Kalendar platform yang dibaca SafeHauss')}</h4>
      ${d.feeds.length ? `<div class="table-wrap" tabindex="0" role="region" aria-label="Jadual / Table"><table class="table"><thead><tr><th>${L('Platform', 'Platform')}</th><th>Unit</th><th>${L('Link (hidden)', 'Pautan (disembunyi)')}</th><th></th></tr></thead><tbody>${d.feeds.map((f) => `<tr><td><b>${PLAT[f.source] || esc(f.source)}</b></td><td>${unitName(f.prop, f.unit)}</td><td class="tiny muted">${esc(f.link)}</td><td><button class="btn ghost sm" data-ical="rm" data-i="${f.i}" aria-label="${L('Remove', 'Buang')}">${icon('trash', 'sm')}</button></td></tr>`).join('')}</tbody></table></div>` : `<p class="small muted">${L('No calendar links yet.', 'Belum ada pautan kalendar.')}</p>`}
      <div class="grid g2" style="gap:8px;margin-top:10px;align-items:end">
        <div class="field"><label for="icU">Unit</label><select class="input" id="icU">${UNIT_OPTS.map((o) => `<option value="${o[0]}:${o[1]}">${o[2]}</option>`).join('')}</select></div>
        <div class="field"><label for="icS">${L('Platform', 'Platform')}</label><select class="input" id="icS"><option value="airbnb">Airbnb</option><option value="agoda">Agoda</option><option value="booking">Booking.com</option></select></div>
      </div>
      <div class="field" style="margin-top:8px"><label for="icUrl">${L('Calendar export link (https://…ics)', 'Pautan eksport kalendar (https://…ics)')}</label><input class="input" id="icUrl" type="url" inputmode="url" autocomplete="off" placeholder="https://www.airbnb.com/calendar/ical/…"></div>
      <button class="btn primary" style="margin-top:8px" data-ical="add">${icon('plus', 'sm')}${L('Add link', 'Tambah pautan')}</button>
      ${last}
      <h4 style="margin:18px 0 8px">${L('2 · SafeHauss links to paste into Airbnb / Agoda', '2 · Pautan SafeHauss untuk ditampal dalam Airbnb / Agoda')}</h4>
      <div class="notice warn">${icon('shield')}<div class="small">${L('Private links — paste them only into your Airbnb / Agoda account. They show dates as “Not available” only (no names).', 'Pautan peribadi — tampal hanya dalam akaun Airbnb / Agoda anda. Ia hanya tunjuk tarikh sebagai “Not available” (tiada nama).')}</div></div>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Jadual / Table" style="margin-top:8px"><table class="table"><thead><tr><th>Unit</th><th>${L('For Airbnb', 'Untuk Airbnb')}</th><th>${L('For Agoda', 'Untuk Agoda')}</th></tr></thead><tbody>${d.exports.map((x) => `<tr><td><b>${unitName(x.prop, x.unit)}</b></td>${['airbnb', 'agoda'].map((ch) => `<td>${x.urls[ch] ? `<button class="btn ghost sm" data-ical="cp" data-url="${esc(x.urls[ch])}">${icon('copy', 'sm')}${L('Copy link', 'Salin pautan')}</button>` : '<span class="muted tiny">—</span>'}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`);
  }

  H.views.sync = () => `<div class="stack">${importCard()}${icalCard()}</div>`;
  H.after.sync = () => {
    const drop = $('#csvDrop'), inp = $('#csvIn');
    if (drop) {
      ['dragenter', 'dragover'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add('over'); }));
      ['dragleave', 'drop'].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove('over'); }));
      drop.addEventListener('drop', (e) => addFiles([...(e.dataTransfer.files || [])]));
      drop.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inp.click(); } });
      inp.addEventListener('change', () => { addFiles([...inp.files]); inp.value = ''; });
    }
    if (H.isLive && H.me && H.me.role === 'owner' && !S.ical && !S.icalLoading) loadIcal();
  };
  function redraw() { if (H.s.route === 'sync') H.render(); }

  async function loadIcal() {
    S.icalLoading = true;
    try { S.ical = await SH.api.host('ical.get'); S.icalErr = ''; } catch (e) { S.icalErr = H.errText(e); }
    S.icalLoading = false; redraw();
  }
  async function icalDo(action, body, okMsg) {
    try { const r = await SH.api.host(action, body); if (action === 'ical.sync') { await H.reload(); await loadIcal(); } else S.ical = r; SH.toast(okMsg, 'ok'); redraw(); }
    catch (e) { SH.toast(H.errText(e), 'bad'); }
  }

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-imp],[data-ical]');
    if (!el || e.target.closest('#sh-sheet')) return;
    const a = el.dataset.imp || el.dataset.ical;
    if (el.dataset.imp === 'clear') { Object.assign(S, { rows: [], files: [], plan: null, done: false, unmapped: {} }); return redraw(); }
    if (el.dataset.imp === 'save') { if (confirm(L('Save these bookings to the Google Sheet?', 'Simpan tempahan ini ke Google Sheet?'))) save(); return; }
    if (a === 'cp') return SH.copy(el.dataset.url);
    if (a === 'sync') return icalDo('ical.sync', {}, L('Calendars synced', 'Kalendar disync'));
    if (a === 'rm') { if (confirm(L('Remove this calendar link?', 'Buang pautan kalendar ini?'))) icalDo('ical.remove', { i: Number(el.dataset.i) }, L('Removed', 'Dibuang')); return; }
    if (a === 'add') {
      const [prop, unit] = $('#icU').value.split(':'), url = $('#icUrl').value.trim();
      if (!/^https:\/\//.test(url)) { SH.toast(L('Paste the https:// calendar link', 'Tampal pautan kalendar https://'), 'bad'); return; }
      icalDo('ical.add', { prop, unit, source: $('#icS').value, url }, L('Calendar link added — press Sync now', 'Pautan kalendar ditambah — tekan Sync sekarang'));
    }
  });
  document.addEventListener('change', (e) => {
    const el = e.target.closest('[data-map]'); if (!el) return;
    const listings = [...new Set(S.rows.filter((r) => !unitOf(r.listing)).map((r) => r.listing))], name = listings[Number(el.dataset.map)];
    if (el.value) S.unmapped[name] = el.value.split(':'); else delete S.unmapped[name];
    applyUnits(); S.plan = null; redraw(); if (H.isLive) check();
  });

  /* ---------- notification bell (LIVE) ---------- */
  const N = { items: [], unread: 0, timer: null, seen: '' };
  const KIND_IC = { request: 'chat', pay: 'receipt', checkin: 'key', checkout: 'door', refund: 'wallet', review: 'star', ical: 'calendar', security: 'shield', summary: 'list', info: 'info' };
  function bellHtml() { return `<button class="btn ghost sm" id="shBell" aria-label="${L('Notifications', 'Notifikasi')}${N.unread ? ' (' + N.unread + ')' : ''}" style="position:relative">${icon('bell', 'sm')}${N.unread ? `<span class="badge" style="position:absolute;top:-6px;right:-6px">${N.unread > 99 ? '99+' : N.unread}</span>` : ''}</button>`; }
  function placeBell() {
    const top = $('#hTop'); if (!top || !H.isLive || !H.me) return;
    const old = $('#shBell');
    if (old) { old.outerHTML = bellHtml(); return; }
    const q = top.querySelector('[data-quick]');
    if (q) q.insertAdjacentHTML('beforebegin', bellHtml()); else top.insertAdjacentHTML('beforeend', bellHtml());
  }
  async function poll(showToast) {
    if (!H.isLive || !H.me || !SH.api.session()) return;
    N.last = Date.now();
    try {
      const r = await SH.api.host('notice.list', { limit: 40 });
      const newest = r.items[0] ? r.items[0].id : '';
      if (showToast && N.seen && newest && newest !== N.seen && r.unread > N.unread) SH.toast(icon('bell', 'sm') + ' ' + esc(r.items[0].text.split('\n')[0]), 'warn');
      N.items = r.items; N.unread = r.unread; N.seen = newest; placeBell();
    } catch (e) { /* offline: try again next time */ }
  }
  function openNotices() {
    const rows = N.items.map((n) => `<div class="row" style="gap:10px;align-items:flex-start;padding:10px 0;border-bottom:1px solid var(--line-2);${n.read ? 'opacity:.65' : ''}">
      <span class="ico-bubble">${icon(KIND_IC[n.kind] || 'info', 'sm')}</span>
      <div style="flex:1;min-width:0"><div class="small" style="white-space:pre-line">${n.read ? '' : '<b>● </b>'}${esc(n.text)}</div>
      <div class="tiny muted">${esc(n.at.slice(0, 16).replace('T', ' '))}${n.booking_id ? ` · <a href="#booking/${encodeURIComponent(n.booking_id)}" data-ntgo>${esc(n.booking_id)}</a>` : ''}</div></div></div>`).join('');
    const s = SH.sheet(L('Notifications', 'Notifikasi'), `${N.unread ? `<button class="btn ghost sm" id="ntAll">${icon('check', 'sm')}${L('Mark all as read', 'Tandakan semua dibaca')}</button>` : ''}
      <div style="margin-top:6px">${rows || `<p class="small muted">${L('No notifications yet.', 'Tiada notifikasi lagi.')}</p>`}</div>
      <p class="tiny muted" style="margin-top:12px">${L('Kept for 90 days. Checked every 2 minutes while this page is open.', 'Disimpan 90 hari. Disemak setiap 2 minit semasa halaman ini dibuka.')}</p>`);
    const all = s.querySelector('#ntAll');
    if (all) all.onclick = async () => { try { await SH.api.host('notice.read', { all: true }); N.items.forEach((n) => { n.read = true; }); N.unread = 0; placeBell(); SH.closeSheet(); } catch (e) { SH.toast(H.errText(e), 'bad'); } };
    s.querySelectorAll('[data-ntgo]').forEach((a) => a.addEventListener('click', () => SH.closeSheet()));
  }
  document.addEventListener('click', (e) => { if (e.target.closest('#shBell')) openNotices(); });
  if (H.isLive) {
    const top = document.getElementById('hTop');
    if (top) new MutationObserver(() => { if (H.me && !document.getElementById('shBell')) placeBell(); }).observe(top, { childList: true });
    const startPoll = () => { if (N.timer || !H.me) return; poll(false); N.timer = setInterval(() => { if (document.visibilityState === 'visible') poll(true); }, 120000); };
    const iv = setInterval(() => { if (H.me && SH.state && SH.state.live) { clearInterval(iv); startPoll(); } }, 500);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') poll(true); });
    window.addEventListener('hashchange', () => { if (N.timer && Date.now() - (N.last || 0) > 30000) poll(true); }); // moving between pages also checks (at most every 30 s)
  }

  Object.assign(H, { csv: { parseCsv, readExport, dateOf, unitOf } });
})();
