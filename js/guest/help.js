/* Guest · Help: WhatsApp, emergency, early/late request (time chips), issue report, FAQ + demo controls */
(function () {
  const { icon, t, L, esc, $, $$ } = SH;
  let reqKind = 'early';

  GV.pages.help = () => {
    const B = GV.B, P = GV.P(), tr = B.timeReq;
    const times = reqKind === 'early' ? ['12:00', '13:00', '14:00'] : ['12:00', '13:00', '14:00'];
    return `${GV.pageHead(L('We’re here for you', 'Kami sedia membantu'), L('Help & requests', 'Bantuan & permintaan'), 'help')}
    <div class="section"><div class="grid g2">
      <a class="card tint sage" style="text-decoration:none;color:inherit" href="${GV.wa()}" target="_blank" rel="noopener"><span class="ico-bubble" style="background:#25D366;color:#fff">${SH.waIcon()}</span><b style="display:block;margin-top:10px">WhatsApp host</b><span class="tiny muted">${t(P.support)}</span></a>
      <a class="card tint danger" style="text-decoration:none;color:inherit" href="tel:999"><span class="ico-bubble" style="background:var(--bad-fg);color:#fff">${icon('phone')}</span><b style="display:block;margin-top:10px">${L('Emergency 999', 'Kecemasan 999')}</b><span class="tiny muted">${L('Life-safety first', 'Keselamatan nyawa dahulu')}</span></a>
    </div></div>

    <div class="section">${GV.card(GV.h('clock', L('Early check-in / late checkout', 'Check-in awal / checkout lewat')),
      tr ? `<div class="notice ${tr.state === 'approved' ? 'ok' : tr.state === 'declined' ? 'bad' : 'warn'}">${icon('clock')}<div class="small" style="flex:1"><b>${tr.kind === 'early' ? L('Early check-in', 'Check-in awal') : L('Late checkout', 'Checkout lewat')} · ${SH.fmtTime(tr.time)}</b>${tr.state === 'approved' ? L('Approved by host', 'Diluluskan host') : tr.state === 'declined' ? L('Not available — sorry!', 'Tidak dapat — maaf!') : L('Waiting for host', 'Menunggu host')}</div><button class="btn ghost sm" id="trClear">${L('Change', 'Tukar')}</button></div>`
      : `<div class="seg" role="group"><button type="button" data-rk="early" aria-pressed="${reqKind === 'early'}">${L('Arrive earlier', 'Masuk awal')}</button><button type="button" data-rk="late" aria-pressed="${reqKind === 'late'}">${L('Leave later', 'Keluar lewat')}</button></div>
        <p class="small muted" style="margin-top:10px">${reqKind === 'early' ? L(`Standard check-in 3:00 PM, ${SH.fmtDate(B.checkIn)}. Tap the time you’d like:`, `Check-in biasa 3:00 ptg, ${SH.fmtDate(B.checkIn)}. Tekan waktu yang diingini:`) : L(`Standard checkout 11:00 AM, ${SH.fmtDate(B.checkOut)}. Tap the time you’d like:`, `Checkout biasa 11:00 pg, ${SH.fmtDate(B.checkOut)}. Tekan waktu yang diingini:`)}</p>
        <div style="margin-top:8px">${SH.chips('trTime', times.map((v) => ({ v, label: SH.fmtTime(v) })), null)}</div>
        <p class="tiny muted" style="margin-top:8px">${L('Depends on the previous/next guest and cleaning. Any charge is confirmed before approval.', 'Bergantung tetamu sebelum/selepas dan pembersihan. Sebarang caj dimaklumkan sebelum diluluskan.')}</p>
        <button class="btn primary block" id="trSend" style="margin-top:10px" disabled>${SH.waIcon('sm')}${L('Send request via WhatsApp', 'Hantar permintaan melalui WhatsApp')}</button><p class="tiny muted" style="margin-top:6px">${L('Opens WhatsApp with the message ready — just press Send. Your host also sees it on the dashboard.', 'WhatsApp dibuka dengan mesej siap — tekan Hantar sahaja. Host juga nampak di papan pemuka.')}</p>`)}</div>

    <div class="section">${GV.card(GV.h('flag', L('Report a problem', 'Laporkan masalah')),
      `${SH.chips('issCat', Object.keys(SH.ISSUE_CATS).map((k) => ({ v: k, ic: SH.ISSUE_CATS[k].ic, label: t(SH.ISSUE_CATS[k]) })), null)}
      <textarea class="input" id="iss" rows="3" style="margin-top:10px" placeholder="${L('What happened? Where?', 'Apa berlaku? Di mana?')}"></textarea>
      <div class="drop" id="issDrop" tabindex="0" role="button" style="margin-top:10px;padding:14px"><input type="file" accept="image/*"><span class="small">${icon('camera', 'sm')} ${GV.live ? L('Add a photo (optional)', 'Tambah gambar (pilihan)') : L('Add a photo (optional · preview only)', 'Tambah gambar (pilihan · pratonton sahaja)')}</span></div><div id="issPrev" style="margin-top:8px"></div>
      <button class="btn primary block" id="issSend" style="margin-top:10px">${GV.live ? icon('send', 'sm') : SH.waIcon('sm')}${GV.live ? L('Send to host', 'Hantar kepada host') : L('Send to host via WhatsApp', 'Hantar kepada host melalui WhatsApp')}</button>`)}</div>

    <div class="section"><div class="section-h"><h2>FAQ</h2></div>${SH.FAQ.common.concat(SH.FAQ[B.prop] || []).map((f) => `<details class="acc"><summary>${icon('help', 'sm')}<span>${t(f.q)}</span><span class="chev">${icon('chevron', 'sm')}</span></summary><div class="acc-b">${t(f.a)}</div></details>`).join('')}</div>
    <div class="section"><a class="btn ghost block" href="${P.youtube}" target="_blank" rel="noopener">${icon('youtube', 'sm')}${L('All SafeHauss videos on YouTube', 'Semua video SafeHauss di YouTube')}</a></div>`;
  };

  GV.binds.help = () => {
    const B = GV.B;
    $$('[data-rk]').forEach((b) => b.onclick = () => { reqKind = b.dataset.rk; GV.render(false); });
    const tg = document.querySelector('[data-chips=trTime]'); if (tg) tg.addEventListener('chips', () => { $('#trSend').disabled = !SH.chipVal(document, 'trTime'); });
    if ($('#trSend')) $('#trSend').onclick = () => { const v = SH.chipVal(document, 'trTime'); B.timeReq = { kind: reqKind, time: v, state: 'pending', at: new Date(SH.nowMs()).toISOString() }; GV.notifyHost(reqKind === 'early' ? L(`I’d like to request EARLY CHECK-IN at ${SH.fmtTime(v)} on ${SH.fmtDate(B.checkIn)}. Is it possible?`, `Saya ingin minta CHECK-IN AWAL pada ${SH.fmtTime(v)}, ${SH.fmtDate(B.checkIn)}. Boleh ke?`) : L(`I’d like to request LATE CHECKOUT at ${SH.fmtTime(v)} on ${SH.fmtDate(B.checkOut)}. Is it possible?`, `Saya ingin minta CHECKOUT LEWAT pada ${SH.fmtTime(v)}, ${SH.fmtDate(B.checkOut)}. Boleh ke?`)); SH.log(B, `Guest requested ${reqKind === 'early' ? 'early check-in' : 'late checkout'} ${v}`, `Tetamu minta ${reqKind === 'early' ? 'check-in awal' : 'checkout lewat'} ${v}`); GV.save(); GV.sync('request', { type: reqKind === 'early' ? 'early_ci' : 'late_co', time: v }); SH.toast(L('Request saved — send it in WhatsApp', 'Permintaan disimpan — hantar di WhatsApp'), 'ok'); GV.render(false); };
    if ($('#trClear')) $('#trClear').onclick = () => { B.timeReq = null; GV.save(); GV.render(false); };
    let photo = null;
    if ($('#issDrop')) SH.fileDrop($('#issDrop'), {}, (f) => { photo = f; $('#issPrev').innerHTML = SH.previewHTML(f); $('#issPrev [data-remove]').onclick = () => { photo = null; $('#issPrev').innerHTML = ''; }; });
    if ($('#issSend')) $('#issSend').onclick = () => {
      const v = $('#iss').value.trim(), cat = SH.chipVal(document, 'issCat');
      if (!cat && !v) { SH.toast(L('Choose a type or describe the problem', 'Pilih jenis atau terangkan masalah'), 'bad'); return; }
      const txt = v || t(SH.ISSUE_CATS[cat]);
      SH.state.issues.push({ id: 'ISS-' + String(SH.nowMs()).slice(-4), prop: B.prop, unit: B.unit, en: txt, ms: txt, cat: cat || 'other', sev: 'warn', open: true, from: B.id, photo: photo ? photo.name : null, at: new Date(SH.nowMs()).toISOString() });
      SH.log(B, 'Issue reported: ' + txt, 'Masalah dilaporkan: ' + txt); GV.save(); GV.sync('request', { type: 'issue', detail: txt, photo }); GV.notifyHost(L(`Problem report: ${txt}`, `Laporan masalah: ${txt}`) + (photo ? L(' (I’ll attach the photo here.)', ' (Saya lampirkan gambar di sini.)') : '')); SH.toast(GV.live ? L('Reported — host notified', 'Dilaporkan — host dimaklumkan') : L('Reported — host notified (demo)', 'Dilaporkan — host dimaklumkan (demo)'), 'ok'); GV.render(false);
    };
  };

  /* ---------- demo controls (time travel + states) ---------- */
  GV.demoControls = () => {
    const B = GV.B, opt = (o, v) => Object.keys(o).map((k) => `<option value="${k}" ${k === v ? 'selected' : ''}>${t(o[k])}</option>`).join('');
    const jumps = [
      ['now', L('Real time now', 'Masa sebenar'), null],
      ['pre', L('3 days before, 8 PM', '3 hari sebelum, 8 mlm'), SH.myTime(SH.addIso(B.checkIn, -3), '20:00')],
      ['ci-', L('Check-in day 2:55 PM', 'Hari check-in 2:55 ptg'), SH.myTime(B.checkIn, '14:55')],
      ['ci+', L('Check-in day 3:05 PM', 'Hari check-in 3:05 ptg'), SH.myTime(B.checkIn, '15:05')],
      ['co-', L('Checkout day 5:58 AM', 'Hari checkout 5:58 pg'), SH.myTime(B.checkOut, '05:58')],
      ['co', L('Checkout day 8:00 AM', 'Hari checkout 8:00 pg'), SH.myTime(B.checkOut, '08:00')],
      ['exp', L('Checkout day 11:05 PM', 'Hari checkout 11:05 mlm'), SH.myTime(B.checkOut, '23:05')],
      ['rf', L('3 days after checkout', '3 hari selepas checkout'), SH.myTime(SH.addIso(B.checkOut, 3), '12:00')]
    ];
    const s = SH.sheet(L('Demo controls', 'Kawalan demo'), `
      <div class="notice info" style="margin-bottom:14px">${icon('info')}<div class="small">${L('Simulated only. Nothing here can ever reveal real codes.', 'Simulasi sahaja. Tiada apa di sini boleh dedahkan kod sebenar.')}</div></div>
      <div class="field"><span class="label">${icon('clock', 'sm')} ${L('Time travel (Malaysia time)', 'Lompat masa (waktu Malaysia)')}</span><span class="hint">${L('Now', 'Sekarang')}: ${SH.fmtNow()}</span>${SH.chips('jump', jumps.map((j) => ({ v: j[0], label: j[1] })), null)}</div>
      <div class="grid g2 collapse" style="margin-top:14px">
        <div class="field"><label for="dm_a">${L('Access (stored)', 'Akses (disimpan)')}</label><select class="input" id="dm_a">${opt(SH.ACCESS_STATES, B.access)}</select></div>
        <div class="field"><label for="dm_p">${L('Deposit', 'Deposit')}</label><select class="input" id="dm_p">${opt(SH.PAY_STATES, B.deposit.state)}</select></div>
      </div>
      <div class="field" style="margin-top:10px"><label for="dm_s">${L('Stay stage', 'Peringkat penginapan')}</label><select class="input" id="dm_s">${opt(SH.STAY_STAGES, B.stay)}</select></div>
      <div class="grid g2" style="margin-top:14px"><button class="btn soft" id="dm_reg0">${L('Registration → 0%', 'Pendaftaran → 0%')}</button><button class="btn primary" id="dm_apply">${L('Apply', 'Guna')}</button></div>`);
    s.querySelector('[data-chips=jump]').addEventListener('chips', (e) => { const j = jumps.find((x) => x[0] === e.detail.value); SH.setClock(j[2]); SH.closeSheet(); SH.toast(`🕒 ${SH.fmtNow()}`, 'ok'); });
    s.querySelector('#dm_reg0').onclick = () => { B.reg = { arrival: false, rules: false, rulesAt: null, transport: null, vehicles: [], eta: '' }; if (B.deposit.required) B.deposit.state = 'awaiting'; B.access = 'locked'; B.stay = 'booked'; B.refundInfo = null; B.review = null; GV.draft = null; GV.regStep = null; GV.save(); SH.closeSheet(); GV.go('home'); };
    s.querySelector('#dm_apply').onclick = () => { B.access = $('#dm_a').value; B.deposit.state = $('#dm_p').value; if (!['na', 'not_required'].includes(B.deposit.state)) { B.deposit.required = true; B.deposit.amount = B.deposit.amount || 100; } B.stay = $('#dm_s').value; GV.save(); SH.closeSheet(); GV.render(); };
  };
})();
