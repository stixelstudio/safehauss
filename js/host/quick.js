/* Host · Quick key-in sheets: payment, expense, issue, block dates — tap chips + tap calendar */
(function () {
  const SH = window.SH, { $, $$, esc, icon } = SH, H = window.HV, S = H.s;
  const { L, T, save, today, live, chan, isOTA, guestLink, thumb, dates, payOk, rentState, rentChip, statusChip, stayChip, income, propShort, card, h3, empty, tasks, taskRow, badge, bkRow, STAY, HK, NAV } = H;
  const render = (...a) => H.render(...a), openBk = (...a) => H.openBk(...a), tplSheet = (...a) => H.tplSheet(...a), renderList = (...a) => H.renderList(...a), salesNums = (...a) => H.salesNums(...a), nbRead = (...a) => H.nbRead(...a), nbReset = (...a) => H.nbReset(...a), nbErrors = (...a) => H.nbErrors(...a), nbCreate = (...a) => H.nbCreate(...a), priceOf = (...a) => H.priceOf(...a), docHTML = (...a) => H.docHTML(...a), act = (...a) => H.act(...a);
  const UNITS = [['kj:kj', 'Kajang 2'], ['kk:room1', 'KK · Room 1'], ['kk:room2', 'KK · Room 2'], ['kk:entire', L('KK · Entire', 'KK · Seluruh')]];
  const amtField = (id, quick, val) => `<div class="field"><label for="${id}">${L('Amount (RM)', 'Jumlah (RM)')}</label>${SH.chips(id + 'q', quick.map((v) => ({ v, label: SH.rm(v) })), null)}<input class="input" id="${id}" type="number" min="0" inputmode="numeric" value="${val ?? ''}" style="margin-top:8px"></div>`;
  const bindAmt = (s, id) => s.addEventListener('chips', (e) => { if (e.detail.name === id + 'q') s.querySelector('#' + id).value = e.detail.value; });

  H.quick = (kind) => {
    if (kind === 'new') { location.hash = 'new'; return; }
    if (!kind) {
      const s = SH.sheet(L('Quick key-in', 'Isi pantas'), `<div class="grid g2">${[['new', 'plus', 'sand', L('New booking', 'Tempahan baru')], ['pay', 'wallet', 'sage', L('Record payment', 'Rekod bayaran')], ['exp', 'receipt', 'gold', L('Record expense', 'Rekod belanja')], ['issue', 'tool', 'blush', L('Report issue', 'Lapor isu')], ['block', 'ban', 'sky', L('Block dates', 'Sekat tarikh')]].map(([k, ic, tone, l]) => `<button class="card tint ${tone}" style="text-align:left;cursor:pointer" data-qk="${k}"><span class="ico-bubble dark">${icon(ic)}</span><b style="display:block;margin-top:10px">${l}</b></button>`).join('')}</div>`);
      s.onclick = (e) => { const b = e.target.closest('[data-qk]'); if (b) { SH.closeSheet(); H.quick(b.dataset.qk); } };
      return;
    }
    if (kind === 'pay') return payment();
    if (kind === 'exp') return expense();
    if (kind === 'issue') return issue();
    if (kind === 'block') return block();
  };

  function payment(preId) {
    const list = live().filter((b) => b.stay !== 'checked_out' && (b.channel === 'direct' || b.deposit.required)).sort((a, b) => a.checkIn.localeCompare(b.checkIn));
    const s = SH.sheet(L('Record payment', 'Rekod bayaran'), `<div class="stack">
      <div class="field"><span class="label">${L('Booking', 'Tempahan')}</span>${SH.chips('qpB', list.map((b) => ({ v: b.id, label: esc(b.guest.pref), sub: `${b.id.replace('SH-', '')} · ${SH.fmtDate(b.checkIn, { wd: false })}` })), preId || null)}</div>
      <div class="field"><span class="label">${L('Type', 'Jenis')}</span>${SH.chips('qpT', [{ v: 'rent', label: L('Rent', 'Sewa') }, { v: 'deposit', label: L('Deposit', 'Deposit') }, { v: 'other', label: L('Other', 'Lain-lain') }], 'rent')}</div>
      ${amtField('qpA', [100, 260, 460, 660])}
      <div class="field"><span class="label">${L('Method', 'Kaedah')}</span>${SH.chips('qpM', ['DuitNow', L('Bank transfer', 'Pindahan bank'), L('Cash', 'Tunai')].map((v) => ({ v, label: v })), 'DuitNow')}</div>
      <div class="field"><label for="qpR">${L('Bank reference', 'Rujukan bank')}</label><input class="input" id="qpR" placeholder="DEMO-TRX-…"></div>
      <div class="field"><span class="label">${L('Date received', 'Tarikh diterima')}</span><div id="qpD"></div></div>
      <div class="notice warn">${icon('shield')}<div class="small">${L('Record only after you see the credit in your bank app. Demo — no money moves.', 'Rekod hanya selepas wang masuk dalam app bank. Demo — tiada wang dipindah.')}</div></div>
      <button class="btn primary lg block" id="qpSave">${L('Save payment', 'Simpan bayaran')}</button></div>`);
    let date = today(); SH.datePicker(s.querySelector('#qpD'), { single: true, start: date, max: today(), onChange: (d) => date = d });
    bindAmt(s, 'qpA');
    s.addEventListener('chips', (e) => { if (e.detail.name === 'qpB' || e.detail.name === 'qpT') { const b = SH.byId(SH.chipVal(s, 'qpB')), t = SH.chipVal(s, 'qpT'); if (b) s.querySelector('#qpA').value = t === 'deposit' ? b.deposit.amount || 100 : t === 'rent' ? SH.total(b) : ''; } });
    s.querySelector('#qpSave').onclick = () => {
      const b = SH.byId(SH.chipVal(s, 'qpB')), t = SH.chipVal(s, 'qpT'), amt = Number(s.querySelector('#qpA').value), ref = s.querySelector('#qpR').value.trim() || 'DEMO-TRX-' + String(SH.nowMs()).slice(-4);
      if (!b || !(amt > 0)) { SH.toast(L('Choose a booking and amount', 'Pilih tempahan dan jumlah'), 'bad'); return; }
      b.payments.push({ type: t, amt, ref, verified: true, date, method: SH.chipVal(s, 'qpM') });
      if (t === 'deposit' && ['awaiting', 'proof', 'rejected'].includes(b.deposit.state)) { b.deposit.required = true; b.deposit.state = 'verified'; if (b.stay === 'booked' && b.reg.arrival && b.reg.rules) b.stay = 'ready'; }
      SH.log(b, `${t} payment recorded ${SH.rm(amt)} (${ref})`, `Bayaran ${t === 'rent' ? 'sewa' : t} direkod ${SH.rm(amt)} (${ref})`); save(); SH.closeSheet(); SH.toast(L('Payment saved', 'Bayaran disimpan'), 'ok'); render();
    };
  }
  H.quickPay = payment;

  function expense() {
    const s = SH.sheet(L('Record expense', 'Rekod belanja'), `<div class="stack">
      <div class="field"><span class="label">${L('Home', 'Rumah')}</span>${SH.chips('qeP', [{ v: 'kj', label: 'Kajang 2' }, { v: 'kk', label: 'Sutera Bay' }], 'kj')}</div>
      <div class="field"><span class="label">${L('Category', 'Kategori')}</span>${SH.chips('qeC', Object.keys(SH.EXP_CATS).map((k) => ({ v: k, ic: SH.EXP_CATS[k].ic, label: T(SH.EXP_CATS[k]) })), 'cleaning')}</div>
      ${amtField('qeA', [50, 80, 120, 200])}
      <div class="field"><span class="label">${L('Date', 'Tarikh')}</span><div id="qeD"></div></div>
      <div class="field"><label for="qeN">${L('Note (optional)', 'Nota (pilihan)')}</label><input class="input" id="qeN"></div>
      <div class="drop" id="qeR" tabindex="0" role="button" style="padding:12px"><input type="file" accept="image/*,application/pdf"><span class="small">${icon('camera', 'sm')} ${L('Snap the receipt (preview only)', 'Tangkap resit (pratonton sahaja)')}</span></div><div id="qeRp"></div>
      <button class="btn primary lg block" id="qeSave">${L('Save expense', 'Simpan belanja')}</button></div>`);
    let date = today(); SH.datePicker(s.querySelector('#qeD'), { single: true, start: date, max: today(), onChange: (d) => date = d });
    bindAmt(s, 'qeA');
    let rc = null; SH.fileDrop(s.querySelector('#qeR'), { pdf: true }, (f) => { rc = f; s.querySelector('#qeRp').innerHTML = SH.previewHTML(f); });
    s.querySelector('#qeSave').onclick = () => {
      const amt = Number(s.querySelector('#qeA').value);
      if (!(amt > 0)) { SH.toast(L('Enter an amount', 'Masukkan jumlah'), 'bad'); return; }
      SH.state.expenses.push({ id: 'EX-' + String(SH.nowMs()).slice(-5), date, prop: SH.chipVal(s, 'qeP'), cat: SH.chipVal(s, 'qeC'), amt, note: s.querySelector('#qeN').value.trim(), receipt: rc ? rc.name : null });
      save(); SH.closeSheet(); SH.toast(L('Expense saved', 'Belanja disimpan'), 'ok'); render();
    };
  }

  function issue() {
    const s = SH.sheet(L('Report issue', 'Lapor isu'), `<div class="stack">
      <div class="field"><span class="label">${L('Where', 'Di mana')}</span>${SH.chips('qiU', UNITS.slice(0, 3).map(([v, l]) => ({ v, label: l })), 'kj:kj')}</div>
      <div class="field"><span class="label">${L('Type', 'Jenis')}</span>${SH.chips('qiC', Object.keys(SH.ISSUE_CATS).map((k) => ({ v: k, ic: SH.ISSUE_CATS[k].ic, label: T(SH.ISSUE_CATS[k]) })), 'repair')}</div>
      <div class="field"><span class="label">${L('Urgency', 'Keutamaan')}</span>${SH.chips('qiS', [{ v: 'warn', label: L('Normal', 'Biasa') }, { v: 'bad', label: L('Urgent — before next guest', 'Segera — sebelum tetamu seterusnya') }], 'warn')}</div>
      <div class="field"><label for="qiT">${L('What happened?', 'Apa berlaku?')}</label><textarea class="input" id="qiT" rows="2"></textarea></div>
      <button class="btn primary lg block" id="qiSave">${L('Save issue', 'Simpan isu')}</button></div>`);
    s.querySelector('#qiSave').onclick = () => {
      const [p, u] = SH.chipVal(s, 'qiU').split(':'), cat = SH.chipVal(s, 'qiC'), txt = s.querySelector('#qiT').value.trim() || T(SH.ISSUE_CATS[cat]);
      SH.state.issues.push({ id: 'ISS-' + String(SH.nowMs()).slice(-4), prop: p, unit: u, en: txt, ms: txt, cat, sev: SH.chipVal(s, 'qiS'), open: true, at: new Date(SH.nowMs()).toISOString() });
      save(); SH.closeSheet(); SH.toast(L('Issue saved', 'Isu disimpan'), 'ok'); render();
    };
  }

  function block() {
    let pu = 'kj:kj', range = { a: null, b: null };
    const s = SH.sheet(L('Block dates', 'Sekat tarikh'), `<div class="stack">
      <div class="field"><span class="label">${L('Space', 'Ruang')}</span>${SH.chips('qbU', UNITS.map(([v, l]) => ({ v, label: l })), pu)}</div>
      <div class="field"><span class="label">${L('Dates (tap first night, then the day it reopens)', 'Tarikh (tekan malam pertama, kemudian hari dibuka semula)')}</span><div id="qbD"></div></div>
      <div class="field"><span class="label">${L('Reason', 'Sebab')}</span>${SH.chips('qbR', [['maint', L('Maintenance', 'Penyelenggaraan')], ['deep', L('Deep clean', 'Cuci besar')], ['owner', L('Owner use', 'Guna sendiri')], ['other', L('Other', 'Lain-lain')]].map(([v, l]) => ({ v, label: l })), 'maint')}</div>
      <div id="qbList"></div>
      <button class="btn primary lg block" id="qbSave">${L('Block these dates', 'Sekat tarikh ini')}</button></div>`);
    const draw = () => {
      const [p, u] = pu.split(':');
      SH.datePicker(s.querySelector('#qbD'), { min: today(), busy: SH.busyNights(p, u), onChange: (a, b) => { range = { a, b }; } });
      const ex = (SH.state.blocks || []).filter((x) => x.prop === p);
      s.querySelector('#qbList').innerHTML = ex.length ? `<div class="eyebrow" style="margin:4px 0 6px">${L('Current blocks', 'Sekatan semasa')}</div>` + ex.map((x) => `<div class="task"><div class="grow small"><b>${SH.fmtDate(x.from)} → ${SH.fmtDate(x.to)}</b> · ${esc(x.label || '')}</div><button class="btn ghost sm" data-unblock="${x.id}">${L('Remove', 'Buang')}</button></div>`).join('') : '';
    };
    draw();
    s.addEventListener('chips', (e) => { if (e.detail.name === 'qbU') { pu = e.detail.value; range = { a: null, b: null }; draw(); } });
    s.onclick = (e) => { const ub = e.target.closest('[data-unblock]'); if (ub && H.isLive) return H.liveUnblock(ub.dataset.unblock); if (ub) { SH.state.blocks = SH.state.blocks.filter((x) => x.id !== ub.dataset.unblock); save(); draw(); render(); } };
    s.querySelector('#qbSave').onclick = () => {
      if (!range.a || !range.b) { SH.toast(L('Tap a start and end date', 'Tekan tarikh mula dan akhir'), 'bad'); return; }
      const [p, u] = pu.split(':'), r = SH.chipVal(s, 'qbR');
      if (H.isLive) return H.liveBlock(p, u, range.a, range.b, s.querySelector(`[data-chips=qbR] [data-v=${r}]`).textContent);
      SH.state.blocks.push({ id: 'BLK-' + String(SH.nowMs()).slice(-5), prop: p, unit: u, from: range.a, to: range.b, reason: r, label: s.querySelector(`[data-chips=qbR] [data-v=${r}]`).textContent });
      save(); SH.closeSheet(); SH.toast(L('Dates blocked', 'Tarikh disekat'), 'ok'); render();
    };
  }
})();
