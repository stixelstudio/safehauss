/* Host · Money: payments & refunds queue/ledger, documents, sales + trend + expenses */
(function () {
  const SH = window.SH, { $, $$, esc, icon } = SH, H = window.HV, S = H.s;
  const { L, T, save, today, live, chan, isOTA, guestLink, thumb, dates, payOk, rentState, rentChip, statusChip, stayChip, income, propShort, card, h3, empty, tasks, taskRow, badge, bkRow, STAY, HK, NAV } = H;
  const render = (...a) => H.render(...a), openBk = (...a) => H.openBk(...a), tplSheet = (...a) => H.tplSheet(...a), renderList = (...a) => H.renderList(...a), nbRead = (...a) => H.nbRead(...a), nbReset = (...a) => H.nbReset(...a), nbErrors = (...a) => H.nbErrors(...a), nbCreate = (...a) => H.nbCreate(...a), priceOf = (...a) => H.priceOf(...a), act = (...a) => H.act(...a);
  function vPayments() {
    const B = live(), proof = B.filter((b) => b.deposit.state === 'proof'), awaiting = B.filter((b) => b.deposit.state === 'awaiting' || b.deposit.state === 'rejected'), refund = B.filter((b) => b.deposit.state === 'refund_pending'), rentAw0 = B.filter((b) => rentState(b) === 'awaiting'), shown = new Set([...proof, ...awaiting, ...refund].map((b) => b.id)), rentAw = rentAw0.filter((b) => !shown.has(b.id));
    const held = B.filter((b) => ['verified', 'refund_pending'].includes(b.deposit.state)).reduce((s, b) => s + b.deposit.amount, 0);
    const refunded = SH.state.bookings.filter((b) => b.deposit.state === 'refunded').reduce((s, b) => s + (b.deposit.refundAmount ?? b.deposit.amount), 0);
    const kept = SH.state.bookings.filter((b) => b.deposit.state === 'refunded').reduce((s, b) => s + (b.deposit.amount - (b.deposit.refundAmount ?? b.deposit.amount)), 0);
    const grp = (ic, t, arr, note) => card(h3(ic, t, SH.chip(arr.length ? 'warn' : 'ok', String(arr.length))), (note ? `<p class="small muted" style="margin-bottom:10px">${note}</p>` : '') + (arr.map((b) => bkRow(b, rentAw0.includes(b) && arr !== rentAw ? SH.chip('warn', L('Rent not verified', 'Sewa belum disahkan')) : '')).join('') || empty(L('Nothing here', 'Tiada'))));
    return `<div class="stack-lg fade-in">
      <div class="grid g4">${[[L('Deposits held', 'Deposit dipegang'), SH.rm(held), L('liability', 'liabiliti')], [L('To verify', 'Perlu disahkan'), proof.length, L('proofs', 'bukti')], [L('Refunds due', 'Refund perlu'), refund.length, L('within 3 days', 'dalam 3 hari')], [L('Refunded', 'Dipulangkan'), SH.rm(refunded), kept ? `${SH.rm(kept)} ${L('deducted', 'dipotong')}` : '']].map(([l, v, s]) => `<div class="kpi"><div class="l">${l}</div><div class="v">${v}</div><div class="tiny muted">${s}</div></div>`).join('')}</div>
      <div class="notice warn">${icon('shield')}<div><b>${L('Uploaded never means paid', 'Dimuat naik ≠ dibayar')}</b>${L('Always confirm the credit in your bank app before pressing Verify. This demo moves no money.', 'Sentiasa sahkan wang masuk dalam aplikasi bank sebelum tekan Sahkan. Demo ini tidak memindahkan wang.')}</div></div>
      <div class="pill-tabs" role="tablist">${[['queue', L('Queue', 'Senarai tindakan')], ['ledger', L('Deposit ledger', 'Lejar deposit')]].map(([k, l]) => `<button role="tab" data-ptab="${k}" aria-selected="${S.payTab === k}">${l}</button>`).join('')}</div>
      ${S.payTab === 'queue' ? `<div class="stack">${grp('receipt', L('Deposit proof to verify', 'Bukti deposit untuk disahkan'), proof)}${grp('wallet', L('Refunds due', 'Refund perlu dibuat'), refund, L('Refund the eligible balance within 3 calendar days after inspection.', 'Pulangkan baki layak dalam 3 hari kalendar selepas pemeriksaan.'))}${grp('clock', L('Waiting for guest deposit', 'Menunggu deposit tetamu'), awaiting)}${grp('calendar', L('Direct rent not yet verified', 'Sewa terus belum disahkan'), rentAw)}</div>`
        : `<div class="table-wrap" tabindex="0" role="region" aria-label="Jadual / Table"><table class="table"><thead><tr><th>${L('Booking', 'Tempahan')}</th><th>${L('Channel', 'Saluran')}</th><th>${L('Deposit', 'Deposit')}</th><th>${L('Status', 'Status')}</th><th style="text-align:right">${L('Held', 'Dipegang')}</th><th style="text-align:right">${L('Refunded', 'Dipulang')}</th><th style="text-align:right">${L('Deducted', 'Dipotong')}</th></tr></thead><tbody>
          ${SH.state.bookings.filter((b) => b.deposit.required).map((b) => { const st = b.deposit.state, hd = ['verified', 'refund_pending'].includes(st) ? b.deposit.amount : 0, rf = st === 'refunded' ? (b.deposit.refundAmount ?? b.deposit.amount) : 0, dd = st === 'refunded' ? b.deposit.amount - rf : 0; return `<tr data-open="${b.id}" style="cursor:pointer"><td><b>${b.id}</b><br><span class="tiny muted">${esc(b.guest.pref)}</span></td><td>${chan(b)}</td><td>${SH.rm(b.deposit.amount)}</td><td>${SH.payChip(st)}</td><td style="text-align:right">${SH.rm(hd)}</td><td style="text-align:right">${SH.rm(rf)}</td><td style="text-align:right">${SH.rm(dd)}</td></tr>`; }).join('')}
          </tbody></table></div><p class="tiny muted">${L('Deposits are tracked separately from rental revenue. Only deducted amounts (with a documented reason) may later be recognised as income.', 'Deposit direkod berasingan daripada pendapatan sewa. Hanya jumlah dipotong (dengan sebab berdokumen) boleh diiktiraf sebagai pendapatan kemudian.')}</p>`}
    </div>`;
  }
  H.views.payments = vPayments;
  /* ---------- documents (definitions + drawing live in js/docs.js) ---------- */
  const DOCS = [...SH.docs.DEFS, { k: 'settlement', ic: 'chart', en: 'Owner settlement', ms: 'Penyata pemilik', ok: () => true }];
  H.DOCS = DOCS;
  const D_ = SH.docs;
  function settlementHTML(prop) {
    const P = SH.PROPS[prop];
    const head = `${H.isLive ? '' : '<div class="wm" aria-hidden="true" data-wm="DEMO"></div>'}<div style="display:flex;justify-content:space-between;gap:20px;align-items:flex-start;flex-wrap:wrap"><div><img src="assets/brand/safehauss-logo.png" alt="SafeHauss" style="height:46px"><div style="margin-top:8px;color:#555">${esc(P.name)}<br>${esc(T(P.area))}</div></div><div style="text-align:right"><div style="font-size:20px;font-weight:800;color:#48382F">${L('OWNER SETTLEMENT', 'PENYATA PEMILIK')}</div><div>${L('Internal report · not numbered', 'Laporan dalaman · tiada nombor')}</div><div>${SH.fmtDate(today(), { y: 1 })}</div></div></div>`;
    const bs = SH.state.bookings.filter((x) => x.prop === prop && x.status !== 'cancelled');
    const inc = bs.reduce((s, x) => s + income(x), 0), ota = bs.reduce((s, x) => s + (x.fees.ota || 0), 0), exp = SH.state.expenses.filter((e) => e.prop === prop), ex = exp.reduce((s, e) => s + e.amt, 0);
    return `<div class="doc">${head}<table><thead><tr><th>${L('Booking', 'Tempahan')}</th><th>${L('Unit', 'Unit')}</th><th>${L('Channel', 'Saluran')}</th><th class="r">${L('Nights', 'Malam')}</th><th class="r">${L('Income', 'Pendapatan')}</th><th class="r">${L('OTA fee', 'Fi OTA')}</th></tr></thead><tbody>${bs.map((x) => `<tr><td>${x.id}</td><td>${SH.unitLabel(x)}</td><td>${chan(x)}</td><td class="r">${SH.nights(x.checkIn, x.checkOut)}</td><td class="r">${SH.rm(income(x))}</td><td class="r">${SH.rm(x.fees.ota || 0)}</td></tr>`).join('')}
      ${exp.map((e) => `<tr><td colspan="5">${L('Expense', 'Perbelanjaan')}: ${esc(e.cat)}</td><td class="r">− ${SH.rm(e.amt)}</td></tr>`).join('')}
      <tr class="tot"><td colspan="5">${L('Net to owner (income − OTA fees − expenses)', 'Bersih kepada pemilik (pendapatan − fi OTA − perbelanjaan)')}</td><td class="r">${SH.rm(inc - ota - ex)}</td></tr></tbody></table><p style="margin-top:10px;color:#555">${L('Security deposits are excluded (held for guests).', 'Deposit keselamatan dikecualikan (dipegang untuk tetamu).')}</p><p style="margin-top:24px;color:#767676;font-size:11px">${H.isLive ? L('Generated by SafeHauss from booking records.', 'Dijana oleh SafeHauss dari rekod tempahan.') : L('Demo with fictional data.', 'Demo dengan data rekaan.')}</p></div>`;
  }
  function docHTML(k, b, prop) { return k === 'settlement' ? settlementHTML(prop) : D_.html(k, b, { demo: !H.isLive, link: guestLink(b) }); }

  /* ---------- document actions: issue / void / void & reissue / share ---------- */
  const docsArr = () => SH.state.docs || (SH.state.docs = []);
  const nowIso = () => new Date(SH.nowMs()).toISOString();
  const waNum = (p) => { let d = String(p || '').replace(/\D/g, ''); if (d.startsWith('0')) d = '6' + d; return d; };
  function issue(k, b, rep) {
    if (H.isLive) return H.run('doc.issue', { kind: k, booking_id: b.id, snap: JSON.stringify(D_.snap(b)), replaces: rep ? rep.no : '', reason: rep ? rep.reason : '' }, L('Document issued', 'Dokumen dikeluarkan'), (r) => { S.docSel.no = r && r.doc ? r.doc.no : ''; H.render(); });
    const arr = docsArr(), d = { no: D_.nextNo(k, arr, true), k, bid: b.id, prop: b.prop, at: nowIso(), by: 'Host', status: 'issued', voidAt: '', voidReason: '', replaces: '', replacedBy: '', sharedAt: '', snap: D_.snap(b) };
    if (rep) { const old = arr.find((x) => x.no === rep.no); Object.assign(old, { status: 'void', voidAt: d.at, voidReason: rep.reason, replacedBy: d.no }); d.replaces = old.no; SH.log(b, `Document ${old.no} voided (${rep.reason}) → reissued as ${d.no}`, `Dokumen ${old.no} dibatalkan (${rep.reason}) → dikeluarkan semula sebagai ${d.no}`); }
    else SH.log(b, `Document issued: ${d.no}`, `Dokumen dikeluarkan: ${d.no}`);
    arr.push(d); S.docSel.no = ''; save(); SH.toast(L(`Issued ${d.no}`, `Dikeluarkan ${d.no}`), 'ok'); render();
  }
  function voidDoc(d, reason) {
    if (H.isLive) return H.run('doc.void', { no: d.no, reason }, L('Document voided', 'Dokumen dibatalkan'));
    Object.assign(d, { status: 'void', voidAt: nowIso(), voidReason: reason });
    const b = SH.byId(d.bid); if (b) SH.log(b, `Document ${d.no} voided (${reason})`, `Dokumen ${d.no} dibatalkan (${reason})`);
    save(); SH.toast(L(`${d.no} voided`, `${d.no} dibatalkan`), 'ok'); render();
  }
  function share(d, b) {
    const docName = T(D_.def(d.k)), tail = H.isLive ? '' : '\n' + guestLink(b);
    const msg = SH.lang === 'en'
      ? [`📄 *Hi ${b.guest.pref}! Your document is ready* 🤎`, '', `🧾 ${docName}: *${d.no}*`, `🔖 Booking: ${b.id}`, `🗓️ ${SH.fmtDate(b.checkIn)} → ${SH.fmtDate(b.checkOut)}`, '',
        '👉 *How to view:*', '1️⃣ Open your SafeHauss guest link', '2️⃣ Home → *My documents*', '3️⃣ Tap the document → *Save as PDF*', '', '💬 Questions? Just reply here.', '— *SafeHauss*'].join('\n') + tail
      : [`📄 *Salam ${b.guest.pref}! Dokumen anda sudah sedia* 🤎`, '', `🧾 ${docName}: *${d.no}*`, `🔖 Tempahan: ${b.id}`, `🗓️ ${SH.fmtDate(b.checkIn)} → ${SH.fmtDate(b.checkOut)}`, '',
        '👉 *Cara lihat:*', '1️⃣ Buka pautan tetamu SafeHauss anda', '2️⃣ Utama → *Dokumen saya*', '3️⃣ Tekan dokumen → *Simpan sebagai PDF*', '', '💬 Ada soalan? Balas sahaja mesej ini.', '— *SafeHauss*'].join('\n') + tail;
    window.open(SH.wa(waNum(b.guest.phone), msg), '_blank', 'noopener');
    if (H.isLive) return H.run('doc.share', { no: d.no }, L('Shared with the guest', 'Dikongsi dengan tetamu'));
    d.sharedAt = nowIso(); SH.log(b, `Document ${d.no} shared with guest`, `Dokumen ${d.no} dikongsi dengan tetamu`); save(); SH.toast(L('Shared — the guest can now see it in their link', 'Dikongsi — tetamu kini boleh lihat dalam pautan mereka'), 'ok'); render();
  }
  function voidSheet(d, reissue) {
    const s = SH.sheet(reissue ? L('Void & reissue', 'Batal & keluarkan semula') : L('Void document', 'Batalkan dokumen'), `<div class="stack">
      <p class="small">${reissue ? L(`${d.no} will be marked VOID and a new number is issued from the current booking details. The old document stays in the register.`, `${d.no} akan ditanda BATAL dan nombor baharu dikeluarkan daripada butiran tempahan semasa. Dokumen lama kekal dalam daftar.`) : L(`${d.no} will be marked VOID. It is never deleted.`, `${d.no} akan ditanda BATAL. Ia tidak dipadam.`)}</p>
      <div class="field"><label for="vdR">${L('Reason (required)', 'Sebab (wajib)')}</label><input id="vdR" class="input" maxlength="120" placeholder="${L('e.g. wrong dates, price changed', 'cth. tarikh salah, harga berubah')}"></div>
      <p class="small" id="vdE" style="color:var(--bad-fg)" role="alert"></p>
      <div class="row wrapf" style="gap:8px"><button class="btn primary" id="vdGo">${reissue ? L('Void & reissue', 'Batal & keluarkan semula') : L('Void', 'Batalkan')}</button><button class="btn ghost" id="vdNo">${L('Keep it', 'Jangan batal')}</button></div></div>`);
    const inp = s.querySelector('#vdR'); setTimeout(() => inp.focus(), 50); s.querySelector('#vdNo').onclick = SH.closeSheet;
    s.querySelector('#vdGo').onclick = () => {
      const r = inp.value.trim();
      if (r.length < 3) { s.querySelector('#vdE').textContent = L('Please give a short reason', 'Sila nyatakan sebab ringkas'); inp.focus(); return; }
      SH.closeSheet();
      if (reissue) issue(d.k, SH.byId(d.bid), { no: d.no, reason: r }); else voidDoc(d, r);
    };
  }
  H.docAct = (a, no) => {
    const d = docsArr().find((x) => x.no === no), b = d ? SH.byId(d.bid) : SH.byId(S.docSel.id);
    if (a === 'issue') return issue(S.docSel.k, b);
    if (!d) return;
    if (a === 'share') return share(d, b);
    if (a === 'void') return voidSheet(d, false);
    if (a === 'reissue') return voidSheet(d, true);
    if (a === 'open') { S.docSel = { k: d.k, id: d.bid, prop: d.prop, no: d.no }; render(); const t = $('#docTop'); if (t) t.scrollIntoView({ block: 'start' }); }
  };

  const docChip = (d) => d.status === 'void' ? SH.chip('bad', L('Void', 'Batal')) : SH.chip('ok', L('Issued', 'Dikeluarkan'));
  function register() {
    const arr = docsArr().slice().sort((a, b) => b.at.localeCompare(a.at));
    if (!arr.length) return empty(L('No documents issued yet. Issue one above — it gets the next number.', 'Belum ada dokumen dikeluarkan. Keluarkan satu di atas — ia akan dapat nombor seterusnya.'));
    return `<div class="table-wrap" tabindex="0" role="region" aria-label="${L('Document register', 'Daftar dokumen')}"><table class="table"><thead><tr><th>${L('No.', 'No.')}</th><th>${L('Document', 'Dokumen')}</th><th>${L('Booking', 'Tempahan')}</th><th>${L('Issued', 'Dikeluarkan')}</th><th>${L('Status', 'Status')}</th><th>${L('Guest', 'Tetamu')}</th></tr></thead><tbody>
      ${arr.map((d) => `<tr><td><button class="linkish" data-docact="open" data-no="${esc(d.no)}"><b>${esc(d.no)}</b></button></td><td>${T(D_.def(d.k))}</td><td>${esc(d.bid)}<br><span class="tiny muted">${esc(d.snap.guest.pref)}</span></td><td>${SH.fmtDate(d.at.slice(0, 10), { y: 1 })}</td><td>${docChip(d)}${d.replacedBy ? `<div class="tiny muted">→ ${esc(d.replacedBy)}</div>` : ''}${d.replaces ? `<div class="tiny muted">${L('replaces', 'ganti')} ${esc(d.replaces)}</div>` : ''}</td><td>${d.sharedAt ? SH.chip('info', L('Shared', 'Dikongsi')) : `<span class="tiny muted">${L('Not shared', 'Belum')}</span>`}</td></tr>`).join('')}
      </tbody></table></div>`;
  }

  function vDocs() {
    const D = DOCS.find((d) => d.k === S.docSel.k) || DOCS[0], b = SH.byId(S.docSel.id) || live()[0];
    const pick = S.docSel.no && docsArr().find((x) => x.no === S.docSel.no && x.k === D.k && x.bid === (b && b.id));
    const cur = D.k === 'settlement' ? null : (pick || D_.active(b.id, D.k));
    const owner = !H.isLive || (H.me && H.me.role === 'owner');
    let panel;
    if (D.k === 'settlement') panel = `<div class="row wrapf" style="gap:8px"><button class="btn primary" data-print>${icon('print', 'sm')}${L('Print / Save PDF', 'Cetak / Simpan PDF')}</button></div><div style="overflow-x:auto">${settlementHTML(S.docSel.prop)}</div>`;
    else if (cur) {
      const isStale = D_.stale(cur, b), voided = cur.status === 'void';
      panel = `<div class="card tight"><div class="row spread wrapf" style="gap:8px"><div><b style="font-size:17px">${esc(cur.no)}</b> ${docChip(cur)} ${cur.sharedAt ? SH.chip('info', L('Shared with guest', 'Dikongsi dengan tetamu')) : ''}<div class="tiny muted">${L('Issued', 'Dikeluarkan')} ${SH.fmtDate(cur.at.slice(0, 10), { y: 1 })}${cur.by ? ' · ' + esc(cur.by) : ''}${voided ? ` · ${L('voided', 'dibatalkan')}: ${esc(cur.voidReason)}` : ''}${cur.replacedBy ? ` · ${L('replaced by', 'diganti oleh')} ${esc(cur.replacedBy)}` : ''}</div></div></div>
        ${isStale ? `<div class="notice warn" style="margin-top:10px">${icon('alert')}<div class="small"><b>${L('The booking changed after this was issued', 'Tempahan berubah selepas dokumen ini dikeluarkan')}</b>${L('The document keeps the details from the day it was issued. Use “Void & reissue” to give the guest an updated copy with a new number.', 'Dokumen kekal dengan butiran pada hari ia dikeluarkan. Guna “Batal & keluarkan semula” untuk beri salinan terkini dengan nombor baharu.')}</div></div>` : ''}
        <div class="row wrapf" style="gap:8px;margin-top:12px"><button class="btn ${voided ? 'ghost' : 'soft'}" data-print>${icon('print', 'sm')}${L('Print / Save PDF', 'Cetak / Simpan PDF')}</button>
        ${!voided && owner ? `<button class="btn primary" data-docact="share" data-no="${esc(cur.no)}">${SH.waIcon('sm')}${cur.sharedAt ? L('Send again', 'Hantar semula') : L('Send to guest', 'Hantar kepada tetamu')}</button><button class="btn ghost" data-docact="reissue" data-no="${esc(cur.no)}">${icon('edit', 'sm')}${L('Void & reissue', 'Batal & keluarkan semula')}</button><button class="btn ghost" data-docact="void" data-no="${esc(cur.no)}">${L('Void', 'Batalkan')}</button>` : ''}
        ${voided && cur.replacedBy ? `<button class="btn ghost" data-docact="open" data-no="${esc(cur.replacedBy)}">${L('Open replacement', 'Buka pengganti')} ${esc(cur.replacedBy)}</button>` : ''}</div></div>
        <div style="overflow-x:auto">${D_.htmlOf(cur, { link: guestLink(b) })}</div>`;
    } else if (!D.ok(b)) panel = `<div class="notice warn">${icon('lock')}<div><b>${L('Not available yet', 'Belum tersedia')}</b>${T(D.why)}</div></div>`;
    else panel = `<div class="card tight"><div class="row spread wrapf" style="gap:8px"><div><b>${L('Draft', 'Draf')}</b> ${SH.chip('warn', L('Not issued', 'Belum dikeluarkan'))}<div class="tiny muted">${L('Check the preview. Issuing gives it the next number and freezes the details.', 'Semak pratonton. Bila dikeluarkan, ia dapat nombor seterusnya dan butiran dibekukan.')}</div></div>
        ${owner ? `<button class="btn primary" data-docact="issue">${icon('checkc', 'sm')}${L('Issue document', 'Keluarkan dokumen')}</button>` : ''}</div></div>
        <div style="overflow-x:auto">${docHTML(D.k, b)}</div>`;
    return `<div class="stack-lg fade-in" id="docTop">
      <div class="notice neutral">${icon('print')}<div><b>${L('Draft → Issue → Send', 'Draf → Keluarkan → Hantar')}</b>${L('Each issued document gets its own number (e.g. INV-2026-0001), is frozen, and can be sent to the guest. Mistakes are voided with a reason, never deleted. Not a tax invoice.', 'Setiap dokumen yang dikeluarkan dapat nombor sendiri (cth. INV-2026-0001), dibekukan, dan boleh dihantar kepada tetamu. Kesilapan dibatalkan dengan sebab, tidak dipadam. Bukan invois cukai.')}${H.isLive ? '' : ' ' + L('Demo numbers start with DEMO-.', 'Nombor demo bermula dengan DEMO-.')}</div></div>
      <div class="grid g2 collapse">
        <div class="field"><label for="docK">${L('Document', 'Dokumen')}</label><select id="docK" class="input">${DOCS.map((d) => `<option value="${d.k}" ${d.k === D.k ? 'selected' : ''}>${T(d)}</option>`).join('')}</select></div>
        ${D.k === 'settlement' ? `<div class="field"><label for="docP">${L('Property', 'Hartanah')}</label><select id="docP" class="input">${['kj', 'kk'].map((p) => `<option value="${p}" ${S.docSel.prop === p ? 'selected' : ''}>${SH.PROPS[p].name}</option>`).join('')}</select></div>`
        : `<div class="field"><label for="docB">${L('Booking', 'Tempahan')}</label><select id="docB" class="input">${SH.state.bookings.map((x) => { const a = D_.active(x.id, D.k); return `<option value="${x.id}" ${x.id === b.id ? 'selected' : ''}>${x.id} · ${esc(x.guest.pref)}${a ? ' — ' + a.no : D.ok(x) ? '' : ' — ' + L('not available', 'belum tersedia')}</option>`; }).join('')}</select></div>`}
      </div>
      ${panel}
      ${card(h3('list', L('Document register', 'Daftar dokumen'), SH.chip('neutral', String(docsArr().length))), register())}
    </div>`;
  }
  H.docHTML = docHTML; H.views.docs = vDocs;
  /* share of a booking's nights inside the chosen period: 'month' = this calendar month (pro-rated like the dashboard), 'all' = every booking */
  const perShare = (b, per) => {
    const n = SH.nights(b.checkIn, b.checkOut); if (!(n > 0)) return 0;
    if (per !== 'month') return 1;
    const mk = today().slice(0, 7), [y, m] = mk.split('-').map(Number), first = mk + '-01', last = SH.iso(new Date(y, m, 1));
    let inM = 0; for (let d = b.checkIn; d < b.checkOut; d = SH.addIso(d, 1)) if (d >= first && d < last) inM++;
    return inM / n;
  };
  H.perShare = perShare;
  function salesNums(per = S.salesPer || 'month') {
    const mk = today().slice(0, 7), B = live().map((b) => [b, perShare(b, per)]).filter(([, f]) => f > 0);
    const inc = B.reduce((s, [b, f]) => s + Math.round(income(b) * f), 0), ota = B.reduce((s, [b, f]) => s + Math.round((b.fees.ota || 0) * f), 0);
    const ex = SH.state.expenses.filter((e) => per !== 'month' || (e.date || '').slice(0, 7) === mk).reduce((s, e) => s + e.amt, 0);
    const nights = B.reduce((s, [b, f]) => s + Math.round(SH.nights(b.checkIn, b.checkOut) * f), 0);
    const held = live().filter((b) => ['verified', 'refund_pending'].includes(b.deposit.state)).reduce((s, b) => s + b.deposit.amount, 0);
    return { income: inc, ota, ex, net: inc - ota - ex, nights, held, adr: nights ? inc / nights : 0, n: B.length, rows: B };
  }
  function vSales() {
    const per = S.salesPer || 'month', k = salesNums(per);
    const by = (keyFn, labelFn) => { const m = {}; k.rows.forEach(([b, f]) => { const kk = keyFn(b); m[kk] = (m[kk] || 0) + Math.round(income(b) * f); }); if (!Object.keys(m).length) return empty(L('No bookings in this period', 'Tiada tempahan dalam tempoh ini')); const mx = Math.max(1, ...Object.values(m)); return Object.entries(m).sort((a, b) => b[1] - a[1]).map(([kk, v]) => `<div class="b"><span class="trunc">${labelFn(kk)}</span><span class="t"><i style="width:${(v / mx) * 100}%;background:var(--mocha-500)"></i></span><b style="text-align:right">${SH.rm(v)}</b></div>`).join(''); };
    const ul = { 'kj:kj': 'Kajang 2', 'kk:room1': 'KK · Room 1', 'kk:room2': 'KK · Room 2', 'kk:entire': 'KK · Entire' };
    return `<div class="stack-lg fade-in">
      <div class="section-h" style="margin-bottom:0"><h2>${L('Summary', 'Ringkasan')}</h2><div class="seg" role="group" aria-label="${L('Period', 'Tempoh')}"><button type="button" data-sper="month" aria-pressed="${per === 'month'}">${L('This month', 'Bulan ini')}</button><button type="button" data-sper="all" aria-pressed="${per === 'all'}">${L('All bookings', 'Semua tempahan')}</button></div></div>
      <div class="notice info">${icon('info')}<div class="small">${per === 'month' ? L(`${SH.fmtMonth(+today().slice(0, 4), +today().slice(5, 7))}: nights inside this month only (a stay that crosses months is split by night) — the same figures as the dashboard and the table above.`, `${SH.fmtMonth(+today().slice(0, 4), +today().slice(5, 7))}: malam dalam bulan ini sahaja (penginapan merentas bulan dibahagi ikut malam) — sama dengan papan utama dan jadual di atas.`) : L('Every booking in the system, whatever the month (cancelled excluded).', 'Semua tempahan dalam sistem, tanpa mengira bulan (yang dibatalkan dikecualikan).')} ${H.isLive ? L('Platform price before fees.', 'Harga platform sebelum fi.') : L('Fictional demo bookings.', 'Tempahan demo rekaan.')} ${L('Deposits are never revenue.', 'Deposit bukan pendapatan.')}</div></div>
      <div class="grid g4">${[[L('Rental income', 'Pendapatan sewa'), SH.rm(k.income)], [L('Nights sold', 'Malam dijual'), k.nights], [L('Avg nightly rate', 'Purata kadar semalam'), SH.rm(Math.round(k.adr))], [L('Bookings', 'Tempahan'), k.n]].map(([l, v]) => `<div class="kpi"><div class="l">${l}</div><div class="v">${v}</div></div>`).join('')}</div>
      <div class="grid g2 collapse" style="align-items:start">
        ${card(h3('home', L('Income by unit', 'Pendapatan ikut unit')), `<div class="bars">${by((b) => b.prop + ':' + b.unit, (x) => ul[x])}</div>`)}
        ${card(h3('globe', L('Income by channel', 'Pendapatan ikut saluran')), `<div class="bars">${by((b) => b.channel, (x) => T(SH.CHANNELS[x]))}</div>`)}
      </div>
      ${card(h3('wallet', L('Owner view', 'Paparan pemilik')), `<dl class="kv"><dt>${L('Rental income', 'Pendapatan sewa')}</dt><dd>${SH.rm(k.income)}</dd><dt>${L('OTA / platform fees', 'Fi OTA / platform')}</dt><dd>− ${SH.rm(k.ota)}</dd><dt>${L('Expenses (cleaning, laundry)', 'Perbelanjaan (pembersihan, dobi)')}</dt><dd>− ${SH.rm(k.ex)}</dd><dt><b>${L('Net to owner', 'Bersih kepada pemilik')}</b></dt><dd class="amount" style="font-size:18px">${SH.rm(k.net)}</dd><dt>${L('Deposits held (liability, not income)', 'Deposit dipegang (liabiliti, bukan pendapatan)')}</dt><dd>${SH.rm(k.held)}</dd></dl><div class="row wrapf" style="gap:8px;margin-top:12px"><button class="btn ghost sm" data-settle="kj">${icon('file', 'sm')}${L('Settlement · Kajang 2', 'Penyata · Kajang 2')}</button><button class="btn ghost sm" data-settle="kk">${icon('file', 'sm')}${L('Settlement · Sutera Bay', 'Penyata · Sutera Bay')}</button></div>`)}
    </div>`;
  }
  H.salesNums = salesNums;
  H.views.sales = () => {
    const sr = H.series(), cur = sr[sr.length - 1], td = today(), mk = td.slice(0, 7);
    const ex = SH.state.expenses.filter((e) => (e.date || '').slice(0, 7) === mk).sort((a, b) => (b.date || '').localeCompare(a.date || ''));
    const byCat = {}; ex.forEach((e) => byCat[e.cat] = (byCat[e.cat] || 0) + e.amt); const mx = Math.max(1, ...Object.values(byCat));
    const top = `${card(h3('chart', L('Income & occupancy · 6 months', 'Pendapatan & penghunian · 6 bulan')), `<div class="trend">${H.trendSVG(sr)}</div>
      <div class="table-wrap" tabindex="0" role="region" aria-label="Jadual / Table" style="margin-top:12px"><table class="table"><thead><tr><th>${L('Month', 'Bulan')}</th><th style="text-align:right">Kajang 2</th><th style="text-align:right">Sutera Bay</th><th style="text-align:right">${L('Fees', 'Fi')}</th><th style="text-align:right">${L('Expenses', 'Belanja')}</th><th style="text-align:right">${L('Net', 'Bersih')}</th><th style="text-align:right">${L('Occ.', 'Huni')}</th></tr></thead><tbody>${sr.slice().reverse().map((s) => `<tr><td><b>${s.label}</b></td><td style="text-align:right">${SH.rm(s.rev.kj)}</td><td style="text-align:right">${SH.rm(s.rev.kk)}</td><td style="text-align:right">${s.otaT ? '− ' + SH.rm(s.otaT) : '—'}</td><td style="text-align:right">− ${SH.rm(s.exp.kj + s.exp.kk)}</td><td style="text-align:right"><b>${SH.rm(s.net)}</b></td><td style="text-align:right">${s.occ}%</td></tr>`).join('')}</tbody></table></div>`)}
      ${card(h3('receipt', L('Expenses this month', 'Belanja bulan ini'), `<button class="btn primary sm" data-q="exp">${icon('plus', 'sm')}${L('Add expense', 'Tambah belanja')}</button>`),
        `${Object.keys(byCat).length ? `<div class="bars" style="margin-bottom:12px">${Object.entries(byCat).sort((a, b) => b[1] - a[1]).map(([k, v]) => `<div class="b"><span class="trunc">${T(SH.EXP_CATS[k] || { en: k, ms: k })}</span><span class="t"><i style="width:${v / mx * 100}%;background:var(--sand-500)"></i></span><b style="text-align:right">${SH.rm(v)}</b></div>`).join('')}</div>` : ''}
        ${ex.map((e) => `<div class="task"><span class="ico-bubble gold">${icon((SH.EXP_CATS[e.cat] || {}).ic || 'list')}</span><div class="grow"><b>${T(SH.EXP_CATS[e.cat] || { en: e.cat, ms: e.cat })} · ${SH.rm(e.amt)}</b><div class="tiny muted">${SH.fmtDate(e.date)} · ${propShort(e.prop)}${e.note ? ' · ' + esc(e.note) : ''}</div></div><button class="icon-btn" data-delexp="${e.id}" aria-label="${L('Delete', 'Padam')}">${icon('trash', 'sm')}</button></div>`).join('') || empty(L('No expenses recorded this month', 'Tiada belanja direkod bulan ini'))}`)}`;
    return vSales().replace('<div class="stack-lg fade-in">', '<div class="stack-lg fade-in">' + top);
  };
})();
