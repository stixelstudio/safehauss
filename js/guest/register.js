/* Guest · Registration: 3 steps (arrival → rules → deposit), tap-first inputs */
(function () {
  const { icon, t, L, esc, $, $$ } = SH;
  const PLATE = /^[A-Z]{1,4}\s?\d{1,4}\s?[A-Z]{0,2}$/;
  /* field tags: what must be filled and what can be skipped */
  const RQ = () => `<span class="ftag rq">${L('Required', 'Wajib')}</span>`;
  const OP = () => `<span class="ftag op">${L('Optional', 'Pilihan')}</span>`;
  const guide = (B, kj) => `<div class="notice info fguide">${icon('info')}<div class="small"><b>${L('About 2 minutes · how to fill this in', 'Lebih kurang 2 minit · cara mengisi')}</b>
      <ul>
        <li>${RQ()} ${L('must be filled before you can continue.', 'mesti diisi sebelum boleh teruskan.')}</li>
        <li>${OP()} ${L('can be left empty.', 'boleh dibiarkan kosong.')}</li>
        ${kj ? `<li>${icon('car', 'sm')}${L('Coming by car? Have your plate number ready: security at the guardhouse checks it.', 'Datang dengan kereta? Sediakan nombor plat: pengawal di pondok guard akan semak.')}</li>` : ''}
        <li>${icon('lock', 'sm')}${L('Your details are used for this booking only.', 'Maklumat anda digunakan untuk tempahan ini sahaja.')}</li>
      </ul></div></div>`;

  const draft = () => {
    const B = GV.B;
    if (!GV.draft || GV.draft.id !== B.id) GV.draft = { id: B.id, pref: B.guest.pref, eta: B.reg.eta || '', transport: B.reg.transport || '', carCount: Math.max(1, B.reg.vehicles.length || 1), vehicles: B.reg.vehicles.length ? JSON.parse(JSON.stringify(B.reg.vehicles)) : [{ driver: B.guest.pref, plate: '', model: '', color: '' }], note: B.reg.note || '' };
    return GV.draft;
  };
  const read = () => {
    const d = draft(); const v = (id) => ($('#' + id) || {}).value;
    if ($('#r_pref')) d.pref = v('r_pref').trim();
    if ($('#r_note')) d.note = v('r_note').trim();
    $$('[data-veh]').forEach((el) => { const i = +el.dataset.veh; d.vehicles[i] = d.vehicles[i] || {}; const ce = el.querySelector('[data-k=color]'); if (ce) d.vehicles[i].color = ce.value.trim(); d.vehicles[i].driver = el.querySelector('[data-k=driver]').value.trim(); d.vehicles[i].plate = el.querySelector('[data-k=plate]').value.toUpperCase().replace(/\s+/g, ' ').trim(); d.vehicles[i].model = el.querySelector('[data-k=model]').value.trim(); });
  };
  const steps = () => [L('Arrival', 'Ketibaan'), L('House rules', 'Peraturan'), GV.B.deposit.required ? L('Deposit', 'Deposit') : L('Done', 'Siap')];
  const stepNow = () => GV.regStep != null ? GV.regStep : !GV.B.reg.arrival ? 0 : !GV.B.reg.rules ? 1 : 2;

  function s0() {
    const B = GV.B, d = draft(), kj = B.prop === 'kj';
    const veh = (v, i) => `<div class="card flat tight sand" data-veh="${i}" style="margin-top:10px">
      <b class="small">${icon('car', 'sm')} ${L('Car', 'Kereta')} ${i + 1}</b>
      <div class="grid g2 collapse" style="margin-top:10px">
        <div class="field" data-f="driver${i}"><label for="vd${i}">${L('Driver name', 'Nama pemandu')} ${RQ()}</label><input class="input" id="vd${i}" data-k="driver" value="${esc(v.driver || '')}" autocomplete="name"><span class="err">${L('Required', 'Diperlukan')}</span></div>
        <div class="field" data-f="plate${i}"><label for="vp${i}">${L('Plate number', 'Nombor plat')} ${RQ()}</label><input class="input" id="vp${i}" data-k="plate" value="${esc(v.plate || '')}" placeholder="VDM 1234" autocapitalize="characters" style="text-transform:uppercase;font-weight:700;letter-spacing:.06em"><span class="err">${L('Format e.g. VDM 1234 or SAB 7788 A', 'Format cth. VDM 1234 atau SAB 7788 A')}</span></div>
      </div>
      <div class="field" style="margin-top:10px" data-f="model${i}"><label for="vm${i}">${L('Car model', 'Model kereta')} ${RQ()}</label><input class="input" id="vm${i}" data-k="model" list="carModels" value="${esc(v.model || '')}" placeholder="Perodua Myvi"><span class="err">${L('Required', 'Diperlukan')}</span></div>
      <div class="field" style="margin-top:10px" data-f="color${i}"><label for="vc${i}">${L('Colour', 'Warna')} ${RQ()}</label><input class="input" id="vc${i}" data-k="color" value="${esc(v.color ? SH.colorName(v.color) : '')}" placeholder="${L('e.g. White, Silver, Dark blue', 'cth. Putih, Perak, Biru gelap')}" autocomplete="off"><span class="err">${L('Please type the colour', 'Sila tulis warna kereta')}</span></div>
    </div>`;
    return `${guide(B, kj)}
      <div class="field" style="margin-top:14px"><label for="r_pref">${L('What should we call you?', 'Nama panggilan anda?')} ${OP()}</label><input class="input" id="r_pref" value="${esc(d.pref)}" autocomplete="given-name"></div>
      <div class="field" data-f="eta" style="margin-top:16px"><span class="label">${L('Estimated arrival time', 'Anggaran waktu tiba')} · ${SH.fmtDate(B.checkIn)} ${RQ()}</span><span class="hint">${L('Check-in is from 3:00 PM. Tap one.', 'Check-in dari 3:00 petang. Tekan satu.')}</span>
        ${SH.chips('eta', SH.slots('15:00', '23:00', 60).map((v) => ({ v, label: SH.fmtTime(v) })).concat([{ v: 'unsure', label: L('Not sure yet', 'Belum pasti') }]), d.eta)}<span class="err">${L('Please choose a time', 'Sila pilih waktu')}</span>
        <span class="hint">${L('Need earlier than 3 PM? Request it in Help.', 'Perlu lebih awal dari 3 ptg? Minta di Bantuan.')}</span></div>
      ${!kj ? `${GV.parkNotice({ style: 'margin-top:16px' })}` : `
      <div class="field" data-f="tr" style="margin-top:16px"><span class="label">${L('How are you coming?', 'Datang dengan apa?')} ${RQ()}</span>
        ${SH.chips('tr', [{ v: 'car', ic: 'car', label: L('Own car', 'Kereta sendiri') }, { v: 'ehailing', ic: 'taxi', label: L('Grab / taxi', 'Grab / teksi') }], d.transport)}<span class="err">${L('Please choose one', 'Sila pilih satu')}</span></div>
      ${d.transport === 'car' ? `
        <div class="field" style="margin-top:16px"><span class="label">${L('How many cars?', 'Berapa buah kereta?')} ${RQ()}</span>${SH.chips('cc', [1, 2, 3].map((n) => ({ v: n, label: String(n) })), d.carCount)}</div>
        ${kj ? `${d.carCount > 1 ? `<div class="notice warn" style="margin-top:10px">${icon('alert')}<div class="small"><b>${L('Only 1 resident bay included', 'Hanya 1 petak resident disediakan')}</b>${L('Tell your host at least 3 days before arrival. Your host registers overnight Visitor parking for the extra car.', 'Maklumkan host sekurang-kurangnya 3 hari sebelum tiba. Host akan daftarkan parking Visitor overnight untuk kereta tambahan.')}</div></div>` : ''}
          <p class="small muted" style="margin-top:10px">${icon('info', 'sm')} ${L('Needed for the management Visitor QR at the guardhouse.', 'Diperlukan untuk Visitor QR pengurusan di pondok guard.')}</p>
          ${d.vehicles.slice(0, d.carCount).map(veh).join('')}
          <datalist id="carModels">${SH.CAR_MODELS.map((m) => `<option value="${m}">`).join('')}</datalist>`
          : `${GV.parkNotice({ style: 'margin-top:10px' })}`}` : ''}
      ${d.transport === 'ehailing' ? `<div class="notice info" style="margin-top:10px">${icon('taxi')}<div class="small"><b>${L('Drop-off point', 'Lokasi turun')}</b>${t(GV.P().dropoff)}</div></div>` : ''}`}
      <div class="field" style="margin-top:16px"><label for="r_note">${L('Anything we should know?', 'Ada apa-apa perlu kami tahu?')} ${OP()}</label><textarea class="input" id="r_note" rows="2" placeholder="${L('e.g. travelling with a baby', 'cth. bawa bayi')}">${esc(d.note)}</textarea></div>
      <div class="row flow-act"><button class="btn primary lg block" id="r0next">${L('Save & continue', 'Simpan & teruskan')}${icon('right', 'sm')}</button></div>`;
  }

  function s1() {
    const B = GV.B, P = GV.P();
    const eta = GV.etaPending ? `<div class="notice ok" style="margin-bottom:14px">${SH.waIcon()}<div class="small" style="flex:1"><b>${L('Arrival details saved', 'Maklumat ketibaan disimpan')}</b>${L('Let your host know your arrival time on WhatsApp (message is ready).', 'Maklumkan waktu tiba kepada host di WhatsApp (mesej sudah siap).')}<div style="margin-top:8px"><button type="button" class="btn sm" id="etaWa" style="background:#25D366;color:#fff">${SH.waIcon('sm')}${L('Send to host', 'Hantar kepada host')}</button></div></div></div>` : '';
    return `${eta}<p class="small muted">${L('Quick read — these keep the home safe and our neighbours happy.', 'Bacaan ringkas — untuk keselamatan rumah dan jiran.')}</p>
      <div class="rulegrid" style="margin-top:12px">${P.rules.map((r) => `<div>${icon(r.ic, 'sm')}<span>${t(r)}</span></div>`).join('')}</div>
      ${B.prop === 'kk' ? `<div class="notice info" style="margin-top:12px">${icon('door')}<div class="small">${t(P.dualKey)}</div></div>` : ''}
      ${P.care ? `<div class="notice warn" style="margin-top:12px">${icon('wallet')}<div class="small"><b>${L('Please keep the home tidy', 'Sila jaga kekemasan rumah')}</b>${t(P.care.deposit)} ${L('Photo examples are in House → Caring for the home.', 'Contoh bergambar ada di Rumah → Jaga rumah.')}</div></div>` : ''}
      <p class="small" style="margin-top:14px">${RQ()} ${L('Tick the box below to finish registration.', 'Tanda kotak di bawah untuk lengkapkan pendaftaran.')}</p>
      <label class="check ${B.reg.rules ? 'on' : ''}" id="ackLbl" style="margin-top:8px"><input type="checkbox" id="ack" ${B.reg.rules ? 'checked' : ''}><span class="small"><b>${L('I have read and agree to the house rules', 'Saya telah baca dan setuju dengan peraturan rumah')}</b>${GV.consentNote()}<br><span class="muted" id="ackAt">${B.reg.rulesAt ? L('Acknowledged ', 'Diakui ') + SH.fmtStamp(B.reg.rulesAt) : ''}</span></span></label>
      <div id="regErr"></div>
      <div class="row flow-act"><button class="btn ghost" id="r1back">${icon('left', 'sm')}${L('Back', 'Kembali')}</button><button class="btn primary lg" style="flex:1" id="r1next">${L('Agree & continue', 'Setuju & teruskan')}${icon('right', 'sm')}</button></div>`;
  }

  function s2() {
    const B = GV.B;
    if (!B.deposit.required) return `<div style="text-align:center;padding:10px 0"><img src="assets/mascot/thanks.webp" alt="" width="120" height="120" style="margin:0 auto"><h2 style="margin-top:10px">${L('Registration complete!', 'Pendaftaran lengkap!')}</h2><p class="small muted" style="margin-top:6px">${L(`No deposit is collected for ${t(SH.CHANNELS[B.channel])} bookings.`, `Tiada deposit untuk tempahan ${t(SH.CHANNELS[B.channel])}.`)}</p></div>
      <button class="btn primary lg block" data-go="arrive" style="margin-top:14px">${L('See how to get there', 'Lihat cara ke sana')}${icon('right', 'sm')}</button>`;
    return GV.depositHTML() + `<div class="row flow-act"><button class="btn ghost" id="r2back">${icon('left', 'sm')}${L('Back', 'Kembali')}</button>${SH.depositOk(B) || B.deposit.state === 'proof' ? `<button class="btn primary lg" style="flex:1" data-go="home">${L('Done', 'Selesai')}${icon('check', 'sm')}</button>` : `<button class="btn ghost" style="flex:1;flex-direction:column;gap:0;line-height:1.2" data-go="home"><span>${L('Continue for now', 'Teruskan dahulu')}</span><span class="tiny muted" style="font-weight:600">${L('Pay before', 'Bayar sebelum')} ${SH.fmtDate(B.checkIn)}, ${SH.fmtTime(B.ciTime || '15:00')}</span></button>`}</div>`;
  }

  GV.pages.register = () => {
    const s = stepNow();
    return `<a class="flow-exit" href="#home">${icon('left', 'sm')}${L('Back to Home', 'Kembali ke Utama')}</a>${GV.pageHead(L('Guest registration', 'Pendaftaran tetamu'), [L('How are you arriving?', 'Bagaimana anda tiba?'), L('House rules', 'Peraturan rumah'), GV.B.deposit.required ? L('Security deposit', 'Deposit keselamatan') : L('All set', 'Semua siap')][s], ['drive', 'access', 'thanks'][s])}
      <div class="section">${GV.card('', SH.stepperHTML(steps(), s) + `<div id="regBody">${[s0, s1, s2][s]()}</div>`)}</div>`;
  };

  GV.binds.register = () => {
    const s = stepNow(), B = GV.B;
    if (s === 0) {
      $$('#regBody .input').forEach((i) => i.addEventListener('input', () => i.closest('.field') && i.closest('.field').classList.remove('invalid')));
      $('#r0next').onclick = () => {
        read(); const d = draft(); let ok = true, first = null;
        const mark = (f, bad) => { const el = $(`[data-f="${f}"]`); if (!el) return; el.classList.toggle('invalid', bad); if (bad) { ok = false; first = first || el; } };
        mark('eta', !d.eta); if (B.prop === 'kj') mark('tr', !d.transport);
        if (d.transport === 'car' && B.prop === 'kj') d.vehicles.slice(0, d.carCount).forEach((v, i) => { mark('driver' + i, !v.driver); mark('plate' + i, !PLATE.test(v.plate)); mark('model' + i, !v.model); mark('color' + i, !v.color); });
        if (!ok) { first.scrollIntoView({ behavior: 'smooth', block: 'center' }); SH.toast(L('Please complete the highlighted parts', 'Sila lengkapkan bahagian bertanda'), 'bad'); return; }
        B.guest.pref = d.pref || B.guest.pref; B.reg.eta = d.eta; B.reg.note = d.note; B.reg.transport = d.transport;
        B.reg.vehicles = d.transport === 'car' && B.prop === 'kj' ? d.vehicles.slice(0, d.carCount) : [];
        if (B.prop === 'kj' && B.reg.vehicles.length > 1 && !B.parkingApproval) B.parkingApproval = 'pending';
        if (!B.reg.arrival) SH.log(B, 'Guest added arrival details', 'Tetamu isi maklumat ketibaan'); else SH.log(B, 'Guest updated arrival details', 'Tetamu kemas kini maklumat ketibaan');
        B.reg.arrival = true; GV.transport = d.transport; GV.save(); GV.etaPending = !GV.live; /* live: ETA reaches the host automatically */ GV.regStep = 1; GV.render(); SH.toast(L('Saved', 'Disimpan'), 'ok');
      };
    }
    if (s === 1) {
      if ($('#etaWa')) $('#etaWa').onclick = () => {
        const r = B.reg, eta = r.eta === 'unsure' ? L('not sure yet', 'belum pasti') : SH.fmtTime(r.eta);
        const cars = r.vehicles.map((v) => `${v.plate} · ${v.model} · ${SH.colorName(v.color)} (${v.driver})`).join('; ');
        GV.notifyHost(L(`Arrival details: ETA ${eta}, ${SH.fmtDate(B.checkIn)}. Coming by ${r.transport === 'car' ? 'car' : 'Grab/taxi'}.`, `Maklumat ketibaan: ETA ${eta}, ${SH.fmtDate(B.checkIn)}. Datang dengan ${r.transport === 'car' ? 'kereta' : 'Grab/teksi'}.`) + (cars ? L(` Car(s): ${cars}.`, ` Kereta: ${cars}.`) : '') + (r.note ? ` ${r.note}` : ''));
        GV.etaPending = false; GV.render(false);
      };
      $('#ack').onchange = (e) => { $('#ackLbl').classList.toggle('on', e.target.checked); $('#ackLbl').style.borderColor = ''; $('#ackAt').textContent = e.target.checked ? L('Acknowledged ', 'Diakui ') + SH.fmtNow() : ''; };
      $('#r1back').onclick = () => { GV.regStep = 0; GV.render(); };
      $('#r1next').onclick = async () => {
        if (!$('#ack').checked) { $('#ackLbl').style.borderColor = 'var(--bad-fg)'; $('#ack').focus(); SH.toast(L('Please tick to agree', 'Sila tanda untuk setuju'), 'bad'); return; }
        const btn = $('#r1next');
        if (btn.disabled) return; // no double send
        if (GV.live) {
          /* live: move on ONLY when the server has saved it (an unsaved form must never look complete) */
          const keep = { reg: JSON.parse(JSON.stringify(B.reg)), pref: B.guest.pref };
          btn.disabled = true; btn.innerHTML = `<span class="spin"></span>${L('Saving…', 'Menyimpan…')}`;
          const ok = await GV.sync('register', { quiet: true });
          if (!ok) {
            Object.assign(GV.B.reg, keep.reg); GV.B.guest.pref = keep.pref; // keep what the guest typed
            GV.regStep = 1; GV.render(false);
            const e = GV.lastErr, box = $('#regErr');
            if (box) box.innerHTML = `<div class="notice bad" style="margin-top:12px">${icon('alert')}<div class="small"><b>${L('Not saved yet', 'Belum disimpan')}</b>${esc(GV.errText(e))}<div class="row wrapf" style="gap:8px;margin-top:8px"><button type="button" class="btn sm primary" id="regRetry">${L('Try again', 'Cuba lagi')}</button><a class="btn sm" style="background:#25D366;color:#fff" href="${GV.wa(L('My registration could not be saved.', 'Pendaftaran saya tidak dapat disimpan.'))}" target="_blank" rel="noopener">${SH.waIcon('sm')}WhatsApp host</a></div></div></div>`;
            const ack = $('#ack'); if (ack) { ack.checked = true; $('#ackLbl').classList.add('on'); }
            const rt = $('#regRetry'); if (rt) rt.onclick = () => $('#r1next').click();
            if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
          }
          GV.regStep = 2; GV.render(); if (!GV.B.deposit.required) SH.confetti();
          return;
        }
        if (!B.reg.rules) { B.reg.rulesAt = new Date(SH.nowMs()).toISOString(); SH.log(B, 'House rules acknowledged — registration complete', 'Peraturan diakui — pendaftaran lengkap'); }
        B.reg.rules = true; GV.save(); GV.sync('register'); GV.regStep = 2; GV.render(); if (!B.deposit.required) SH.confetti();
      };
    }
    if (s === 2) {
      const back = $('#r2back'); if (back) back.onclick = () => { GV.regStep = 1; GV.render(); };
      GV.bindDeposit(() => { GV.render(false); SH.confetti(); });
    }
  };
  document.addEventListener('chips', (e) => {
    if (GV.view !== 'register' || stepNow() !== 0) return;
    const d = draft(), n = e.detail.name;
    if (n === 'eta') { d.eta = e.detail.value; $('[data-f=eta]').classList.remove('invalid'); }
    if (n === 'tr') { read(); d.transport = e.detail.value; GV.render(false); }
    if (n === 'cc') { read(); d.carCount = +e.detail.value; while (d.vehicles.length < d.carCount) d.vehicles.push({ driver: '', plate: '', model: '', color: '' }); GV.render(false); }
  });
  // leaving the page resets the explicit step so the next visit opens the right one
  window.addEventListener('hashchange', () => { if (location.hash !== '#register') GV.regStep = null; });
})();
