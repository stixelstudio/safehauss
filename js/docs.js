/* SafeHauss Journey — documents (shared by host.html and guest.html).
   Per-booking documents: quotation, confirmation, invoice, receipt, deposit acknowledgement, refund receipt, adjustment note.
   (The owner settlement is a host-only report and lives in js/host/money.js.)

   Document register (SH.state.docs; in live mode the server's "Docs" sheet):
     { no, k, bid, prop, at, by, status: 'issued'|'void', voidAt, voidReason, replaces, replacedBy, sharedAt, snap }
   - A number is given only when the host ISSUES a document: PREFIX-YYYY-NNNN, counted per type per year, never reused.
     Demo numbers start with DEMO- so they can never be mistaken for real ones.
   - An issued document is frozen: it is always drawn from its snapshot (snap), not from the live booking.
   - Documents are never deleted. A wrong one is VOIDED with a reason; "void & reissue" gives a new number that points back.
   - The guest sees only documents the host has shared with them. */
(function () {
  const SH = window.SH, esc = SH.esc;
  const L = (en, ms) => SH.L(en, ms), T = (o) => SH.t(o);

  const isOTA = (b) => b.channel !== 'direct';
  const rentOk = (b) => !isOTA(b) && (b.payments || []).some((p) => p.type === 'rent' && p.verified);

  const DEFS = [
    { k: 'quote', pre: 'QUO', ic: 'file', en: 'Quotation', ms: 'Sebut harga', ok: () => true },
    { k: 'confirm', pre: 'CNF', ic: 'checkc', en: 'Booking confirmation', ms: 'Pengesahan tempahan', ok: (b) => b.status !== 'cancelled', why: { en: 'Booking cancelled', ms: 'Tempahan dibatalkan' } },
    { k: 'invoice', pre: 'INV', ic: 'receipt', en: 'Invoice', ms: 'Invois', ok: (b) => !isOTA(b) && b.status !== 'cancelled', why: { en: 'Platform bookings are invoiced by the platform (or the booking is cancelled)', ms: 'Tempahan platform diinvois oleh platform (atau tempahan dibatalkan)' } },
    { k: 'receipt', pre: 'RCT', ic: 'receipt', en: 'Receipt', ms: 'Resit', ok: rentOk, why: { en: 'Only after rent is verified (direct bookings)', ms: 'Hanya selepas sewa disahkan (tempahan direct)' } },
    { k: 'depack', pre: 'DEP', ic: 'shield', en: 'Deposit acknowledgement', ms: 'Akuan deposit', ok: (b) => ['verified', 'refund_pending', 'refunded'].includes(b.deposit.state), why: { en: 'Only after deposit is verified', ms: 'Hanya selepas deposit disahkan' } },
    { k: 'refund', pre: 'RFD', ic: 'wallet', en: 'Refund receipt', ms: 'Resit bayaran balik', ok: (b) => b.deposit.state === 'refunded', why: { en: 'Only after the refund is made', ms: 'Hanya selepas refund dibuat' } },
    { k: 'adjust', pre: 'ADJ', ic: 'edit', en: 'Adjustment note', ms: 'Nota pelarasan', ok: (b) => (b.fees.late || 0) > 0 || (b.deposit.deduct || 0) > 0 || (b.discount || 0) > 0, why: { en: 'No fee, discount or deduction recorded', ms: 'Tiada caj, diskaun atau potongan direkod' } }
  ];
  const def = (k) => DEFS.find((d) => d.k === k);

  /* Only the fields a guest-facing document prints. Nothing internal (notes, OTA fees, phone, access) is kept. */
  function snap(b) {
    return {
      id: b.id, ref: b.ref || '', prop: b.prop, unit: b.unit, channel: b.channel, status: b.status,
      checkIn: b.checkIn, checkOut: b.checkOut, adults: b.adults || 0, children: b.children || 0,
      guest: { full: b.guest.full || '', pref: b.guest.pref || '' },
      rent: b.rent || 0, discount: b.discount || 0, fees: { late: (b.fees && b.fees.late) || 0 },
      deposit: { required: !!b.deposit.required, amount: b.deposit.amount || 0, state: b.deposit.state, refundAmount: b.deposit.refundAmount ?? null, refundRef: b.deposit.refundRef || '', deduct: b.deposit.deduct || 0, deductNote: b.deposit.deductNote || '' },
      payments: (b.payments || []).filter((p) => p.type === 'rent' && p.verified).map((p) => ({ type: 'rent', verified: true, amt: p.amt, ref: p.ref || '' })),
      refundInfo: b.refundInfo ? { label: b.refundInfo.label || '' } : null
    };
  }

  /* ---------- numbering ---------- */
  const year = () => SH.myToday().slice(0, 4);
  function nextNo(k, docs, demo) {
    const base = (demo ? 'DEMO-' : '') + def(k).pre + '-' + year() + '-';
    const n = (docs || []).filter((d) => d.no.startsWith(base)).reduce((m, d) => Math.max(m, Number(d.no.slice(base.length)) || 0), 0);
    return base + String(n + 1).padStart(4, '0');
  }

  /* ---------- drawing ---------- */
  const lbl = (t) => `<div style="color:#767676;font-size:11px;text-transform:uppercase;letter-spacing:.08em">${t}</div>`;
  function head(D, b, o) {
    const P = SH.PROPS[b.prop], draft = !o.no, voided = o.status === 'void';
    const wm = voided ? L('VOID', 'BATAL') : draft ? L('DRAFT', 'DRAF') : o.demo ? 'DEMO' : '';
    const stamp = voided ? `<div style="margin-top:6px;display:inline-block;padding:3px 8px;border:1.5px solid #9A3329;color:#9A3329;font-weight:800;border-radius:6px;font-size:11px">${L('VOID', 'DIBATALKAN')}${o.voidReason ? ' — ' + esc(o.voidReason) : ''}</div>`
      : draft ? `<div style="margin-top:6px;display:inline-block;padding:3px 8px;border:1.5px solid #8A5A00;color:#8A5A00;font-weight:800;border-radius:6px;font-size:11px">${L('DRAFT — NOT ISSUED', 'DRAF — BELUM DIKELUARKAN')}</div>`
      : o.demo ? `<div style="margin-top:6px;display:inline-block;padding:3px 8px;border:1.5px solid #9A3329;color:#9A3329;font-weight:800;border-radius:6px;font-size:11px">${L('DEMO — NOT A VALID DOCUMENT', 'DEMO — BUKAN DOKUMEN SAH')}</div>` : '';
    return `${wm ? `<div class="wm" aria-hidden="true" data-wm="${wm}"></div>` : ''}<div style="display:flex;justify-content:space-between;gap:20px;align-items:flex-start;flex-wrap:wrap"><div><img src="assets/brand/safehauss-logo.png" alt="SafeHauss" style="height:46px"><div style="margin-top:8px;color:#555">${esc(P.name)}<br>${esc(T(P.area))}</div></div>
      <div style="text-align:right"><div style="font-size:20px;font-weight:800;color:#48382F">${T(D).toUpperCase()}</div>
      <div><b>${o.no ? esc(o.no) : L('No. given when issued', 'No. diberi bila dikeluarkan')}</b></div>
      <div>${SH.fmtDate((o.at || SH.myToday()).slice(0, 10), { y: 1 })}</div>
      ${o.replaces ? `<div style="font-size:11px;color:#555">${L('Replaces', 'Menggantikan')} ${esc(o.replaces)}</div>` : ''}${stamp}</div></div>`;
  }

  /* html(k, b, o): b = booking or snapshot; o = { no, at, status, voidReason, replaces, demo, link } */
  function html(k, b, o = {}) {
    const D = def(k), u = SH.unit(b), n = SH.nights(b.checkIn, b.checkOut);
    const billTo = `<div style="margin-top:22px;display:flex;justify-content:space-between;gap:20px;flex-wrap:wrap"><div>${lbl(L('Guest', 'Tetamu'))}<b>${esc(b.guest.full)}</b><br>${esc(b.id)}${b.ref && !/^(WA-)?DIRECT$/.test(b.ref) && b.ref !== '—' ? ' · ' + esc(b.ref) : ''}</div><div style="text-align:right">${lbl(L('Stay', 'Penginapan'))}<b>${T(u.label)}</b><br>${SH.fmtDate(b.checkIn, { y: 1 })} → ${SH.fmtDate(b.checkOut, { y: 1 })} · ${n} ${L('nights', 'malam')} · ${SH.guests(b)} ${L('guests', 'tetamu')}</div></div>`;
    const rows = (arr) => `<table><thead><tr><th>${L('Description', 'Butiran')}</th><th class="r">RM</th></tr></thead><tbody>${arr.map(([d, a, tot]) => `<tr ${tot ? 'class="tot"' : ''}><td>${d}</td><td class="r">${SH.rm(a)}</td></tr>`).join('')}</tbody></table>`;
    const rentRows = [[`${L('Accommodation', 'Penginapan')} · ${n} ${L('nights', 'malam')}`, b.rent], ...(b.discount ? [[L('Discount', 'Diskaun'), -b.discount]] : []), ...(b.fees.late ? [[L('Early check-in / late checkout (approved)', 'Masuk awal / keluar lewat (diluluskan)'), b.fees.late]] : [])];
    const sub = rentRows.reduce((s, r) => s + r[1], 0);
    const note = (t) => `<p style="margin-top:10px;color:#555">${t}</p>`;
    let main = '';
    if (k === 'quote' || k === 'invoice') main = rows([...rentRows, [L('Subtotal (rent)', 'Jumlah kecil (sewa)'), sub], ...(b.deposit.required ? [[L('Refundable security deposit (separate)', 'Deposit keselamatan boleh dipulangkan (berasingan)'), b.deposit.amount]] : []), [L('Total payable', 'Jumlah perlu dibayar'), sub + (b.deposit.required ? b.deposit.amount : 0), 1]])
      + note(L('Check-in from 3:00 PM · Checkout by 11:00 AM. Dates are locked only after payment is verified.', 'Masuk mulai 3:00 PTG · Keluar sebelum 11:00 PG. Tarikh dikunci hanya selepas bayaran disahkan.'))
      + (o.demo ? `<p style="margin-top:6px;font-weight:700;color:#9A3329">DEMO — NO PAYMENT REQUIRED</p>` : '');
    if (k === 'confirm') main = `<p style="margin-top:18px">${L(`Dear ${esc(b.guest.pref)}, your stay is confirmed. Your private guest link contains registration, the house guide and checkout. Access details unlock only after host approval and expire at 11:00 PM on checkout day.`, `${esc(b.guest.pref)} yang dihormati, penginapan anda disahkan. Pautan peribadi anda mengandungi pendaftaran, panduan rumah dan checkout. Maklumat akses dibuka selepas kelulusan host dan tamat 11:00 malam hari checkout.`)}</p>`
      + (o.link ? `<p style="margin-top:10px;word-break:break-all"><b>${esc(o.link)}</b></p>` : note(L('Your private guest link is sent to you on WhatsApp.', 'Pautan peribadi anda dihantar melalui WhatsApp.')))
      + note(L('Unit number, mailbox PIN and door PIN are intentionally not printed on this document.', 'Nombor unit, PIN mailbox dan PIN pintu sengaja tidak dicetak pada dokumen ini.'));
    if (k === 'receipt') { const ps = (b.payments || []).filter((p) => p.type === 'rent' && p.verified); main = rows([...ps.map((p) => [`${L('Rent received', 'Sewa diterima')}${p.ref ? ` · ${L('ref', 'rujukan')} ${esc(p.ref)}` : ''}`, p.amt]), [L('Total received', 'Jumlah diterima'), ps.reduce((s, p) => s + p.amt, 0), 1]]) + note(L('Issued only after the host verified the transfer.', 'Dikeluarkan hanya selepas host mengesahkan pindahan.')); }
    if (k === 'depack') main = rows([[L('Refundable security deposit received', 'Deposit keselamatan boleh dipulangkan diterima'), b.deposit.amount, 1]]) + note(L(`Held separately from rent. Eligible balance is returned within ${SH.prop(b).refundDays} calendar days after checkout inspection.`, `Dipegang berasingan daripada sewa. Baki layak dipulangkan dalam ${SH.prop(b).refundDays} hari kalendar selepas pemeriksaan checkout.`));
    if (k === 'refund') { const rf = b.deposit.refundAmount ?? b.deposit.amount; main = rows([[L('Deposit held', 'Deposit dipegang'), b.deposit.amount], ...(b.deposit.amount - rf ? [[`${L('Deduction', 'Potongan')}${b.deposit.deductNote ? ': ' + esc(b.deposit.deductNote) : ''}`, -(b.deposit.amount - rf)]] : []), [`${L('Refunded', 'Dipulangkan')}${b.deposit.refundRef ? ` · ${L('ref', 'rujukan')} ${esc(b.deposit.refundRef)}` : ''}`, rf, 1]]) + (b.refundInfo && b.refundInfo.label ? note(`${L('Paid to', 'Dibayar kepada')}: ${esc(b.refundInfo.label)}`) : ''); }
    if (k === 'adjust') main = rows([...(b.discount ? [[L('Discount applied', 'Diskaun diberi'), -b.discount]] : []), ...(b.fees.late ? [[L('Early/late fee (approved by host)', 'Caj awal/lewat (diluluskan host)'), b.fees.late]] : []), ...(b.deposit.deduct ? [[`${L('Deposit deduction', 'Potongan deposit')}${b.deposit.deductNote ? ': ' + esc(b.deposit.deductNote) : ''}`, -b.deposit.deduct]] : [])]);
    return `<div class="doc">${head(D, b, o)}${billTo}${main}${foot(o)}</div>`;
  }
  function foot(o) {
    return `<p style="margin-top:24px;color:#767676;font-size:11px">${o.demo
      ? L('Generated by the SafeHauss Journey demo with fictional data. No payment has been processed. Not a tax invoice.', 'Dijana oleh demo SafeHauss Journey dengan data rekaan. Tiada bayaran diproses. Bukan invois cukai.')
      : L('Generated by SafeHauss from booking records. Not a tax invoice.', 'Dijana oleh SafeHauss dari rekod tempahan. Bukan invois cukai.')}</p>`;
  }
  /* draw a register entry from its frozen snapshot */
  const htmlOf = (d, extra = {}) => html(d.k, d.snap, Object.assign({ no: d.no, at: d.at, status: d.status, voidReason: d.voidReason, replaces: d.replaces, demo: /^DEMO-/.test(d.no) }, extra));

  /* ---------- register helpers ---------- */
  const all = () => (SH.state && SH.state.docs) || [];
  const forBooking = (bid) => all().filter((d) => d.bid === bid);
  const active = (bid, k) => forBooking(bid).find((d) => d.k === k && d.status === 'issued') || null;
  /* has the booking changed since the document was issued? (compares what would be printed) */
  const stale = (d, b) => d.status === 'issued' && !!b && html(d.k, d.snap, { no: 'x', at: d.at }) !== html(d.k, snap(b), { no: 'x', at: d.at });

  SH.docs = { DEFS, def, snap, nextNo, html, htmlOf, all, forBooking, active, stale, isOTA, rentOk };
})();
