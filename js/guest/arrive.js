/* Guest · Arrive: location, transport-aware steps, arrival mode, protected details (demo values) */
(function () {
  const { icon, t, L, esc, $, $$ } = SH;

  GV.arriveSteps = () => {
    const P = GV.P();
    if (GV.mode() === 'ehailing' && P.ehailingSteps) return P.ehailingSteps;
    if (!P.quickSteps) return P.checkinSteps;
    /* simple mode: each big step = one photo + one line; the full photo steps fold underneath */
    return P.quickSteps.map((q) => {
      const parts = q.of.map((k) => P.checkinSteps[k]);
      const secret = [].concat(...parts.map((p) => p.secret || []));
      const vs = parts.find((p) => p.video);
      return { t: q.t, d: q.d, img: q.img, secret: secret.length ? secret : null, video: vs ? vs.video : null, detail: parts };
    });
  };
  /* the full photo steps behind one simple step (folded) */
  GV.detailHTML = (s) => !s.detail ? '' : `<details class="acc stp-more" style="margin-top:10px"><summary>${icon('map', 'sm')}<span>${L('See detailed photos', 'Lihat gambar terperinci')} (${s.detail.reduce((n, p) => n + (p.route ? p.route.length : 0) + (p.img || p.ig ? 1 : 0), 0)})</span><span class="chev">${icon('chevron', 'sm')}</span></summary>
    ${s.detail.map((p) => `<div class="stp-sub"><b class="small">${t(p.t)}</b><p class="small muted" style="margin-top:4px">${t(p.d)}</p>
      ${p.ig ? GV.igHTML(p.ig, t(p.t)) : ''}${p.route ? GV.routeStrip(p.route) : ''}
      ${p.img && p.img !== s.img ? `<button type="button" data-img="${p.img}" data-cap="${esc(t(p.t))}" style="border:0;padding:0;margin-top:8px;border-radius:14px;overflow:hidden;width:100%;max-width:280px;cursor:zoom-in;display:block">${SH.pic(p.img, { alt: t(p.t), sizes: '280px' })}</button>` : ''}</div>`).join('')}</details>`;

  function accessCard() {
    const B = GV.B, acc = SH.accessNow(B), T = SH.times(B);
    const txt = {
      locked: L('Private codes unlock after the host approves your check-in (registration and deposit done).', 'Kod peribadi dibuka selepas host luluskan check-in (pendaftaran & deposit lengkap).'),
      approved: L('Approved! Your private check-in details are now shown in the steps below. They stay available until 11:00 PM on checkout day.', 'Diluluskan! Maklumat check-in peribadi kini dipaparkan dalam langkah di bawah. Ia kekal sehingga 11:00 malam hari checkout.'),
      denied: L('Please contact the host.', 'Sila hubungi host.'),
      revoked: L('Access ended after checkout. Thank you!', 'Akses tamat selepas checkout. Terima kasih!'),
      expired: L('Access ended at 11:00 PM on checkout day.', 'Akses tamat 11:00 malam hari checkout.')
    }[acc];
    return GV.card(GV.h('key', L('Check-in access', 'Akses check-in'), SH.accessChip(acc)),
      `<p class="small">${txt}</p>`, acc === 'approved' ? 'tint ok' : '');
  }

  /* steps the guest ticked as done: this tab only (sessionStorage), never sent anywhere */
  const doneKey = () => 'sh_steps2_' + GV.B.id + '_' + GV.mode();
  GV.stepsDone = () => { try { return JSON.parse(sessionStorage.getItem(doneKey()) || '[]'); } catch (e) { return []; } };
  const setDone = (a) => { try { sessionStorage.setItem(doneKey(), JSON.stringify(a)); } catch (e) { } };
  /* Sutera Bay: show the three card labels, the booked one highlighted, the others dimmed */
  const CARDS = [['room1', 'ROOM 1', ['3 pax studio', 'Studio 3 pax']], ['room2', 'ROOM 2', ['4 pax family apartment', 'Apartment keluarga 4 pax']], ['entire', 'MASTER ROOM', ['Entire house, 7 pax', 'Seluruh rumah 7 pax']]];
  GV.cardPick = () => {
    const mine = GV.B.unit;
    return `<div class="cardpick" role="group" aria-label="${L('Which card to take', 'Kad yang perlu diambil')}">
      <p class="cp-h">${icon('key', 'sm')}${L('Take ONLY this card:', 'Ambil kad INI SAHAJA:')}</p>
      ${CARDS.map(([u, lab, sub]) => u === mine
        ? `<div class="cp cp-${u} on"><span class="cp-ic">${icon('check', 'sm')}</span><span><b>${lab}</b><small>${L(...sub)} · ${L('YOUR booking', 'tempahan ANDA')}</small></span></div>`
        : `<div class="cp cp-${u} off" aria-hidden="true"><span class="cp-ic">${icon('x', 'sm')}</span><span><b>${lab}</b><small>${L('not yours — leave it', 'bukan anda — tinggalkan')}</small></span></div>`).join('')}
    </div>`;
  };

  GV.routeStrip = (route) => `<div class="route-h tiny muted">${icon('map', 'sm')}${L('Photo route — swipe in order, tap a photo to see it big', 'Laluan bergambar — leret ikut nombor, tekan gambar untuk lihat besar')}</div>
    <div class="route">${route.map((p, k) => { const n = p.n || k + 1; return `<button type="button" class="${p.bad ? 'bad' : ''}" data-img="${p.img}" data-n="${esc(n)}" data-cap="${esc(t(p.t))}" aria-label="${esc(L('Step', 'Langkah') + ' ' + n + ': ' + t(p.t))}"><span class="r-pic">${SH.pic(p.img, { alt: n + ' ' + t(p.t), sizes: '260px', style: 'aspect-ratio:4/3;object-fit:cover;width:100%;display:block' })}<i class="r-zoom">${icon('search', 'sm')}</i></span><span class="r-txt"><b>${esc(n)}</b>${esc(t(p.t))}</span></button>`; }).join('')}</div>`;

  function stepsList(arr) {
    const done = GV.stepsDone(), next = arr.findIndex((_, i) => !done.includes(i)), appr = SH.accessNow(GV.B) === 'approved';
    return `<div class="stp-prog"><div class="progress" aria-hidden="true"><i style="width:${done.length / arr.length * 100}%"></i></div><span class="tiny muted" aria-live="polite">${done.length}/${arr.length} ${L('done', 'selesai')}</span>${done.length ? `<button type="button" class="linkish tiny" data-stpreset>${L('Reset', 'Set semula')}</button>` : ''}</div>
    <ol class="steps-v stepd">${arr.map((s, i) => {
      const v = s.video ? SH.video(GV.B.prop, s.video) : null, ok = done.includes(i);
      return `<li class="${ok ? 'ok' : ''}"><details ${i === next || (appr && s.secret && !ok) ? 'open' : ''}><summary><span class="n">${ok ? icon('check', 'sm') : i + 1}</span><b>${t(s.t)}</b>${icon('chevron', 'sm')}</summary><div class="stp-b"><p class="small" style="color:var(--ink-2)">${t(s.d)}</p>
        ${s.card ? GV.cardPick() : ''}
        ${s.ig ? GV.igHTML(s.ig, t(s.t)) : ''}${s.route ? GV.routeStrip(s.route) : ''}
        ${s.img ? `<button type="button" data-img="${s.img}" data-cap="${esc(t(s.t))}" style="border:0;padding:0;margin-top:8px;border-radius:14px;overflow:hidden;width:100%;max-width:280px;cursor:zoom-in;display:block">${SH.pic(s.img, { alt: t(s.t), sizes: '280px', style: 'aspect-ratio:4/3;object-fit:cover;width:100%' })}</button>` : ''}
        ${v ? `<a class="btn soft sm" style="margin-top:8px" href="${SH.ytUrl(v)}" target="_blank" rel="noopener">${icon('youtube', 'sm')}${L('Video', 'Video')}: ${esc(t(v.t))}</a>` : ''}
        ${s.secret ? `<div style="margin-top:8px">${GV.secretBox(s.secret)}</div>` : ''}
        ${GV.detailHTML(s)}
        <button type="button" class="btn ${ok ? 'ghost' : 'primary'} sm" style="margin-top:10px" data-stpdone="${i}">${ok ? L('Mark not done', 'Tanda belum') : icon('check', 'sm') + L('Done — next step', 'Selesai — langkah seterusnya')}</button></div></details></li>`;
    }).join('')}</ol>`;
  }

  function parkingCard() {
    const P = GV.P(), pk = P.parking;
    const body = `<p class="small">${t(pk.summary)}</p>
      ${pk.rates ? `<div class="table-wrap" tabindex="0" role="region" aria-label="Jadual / Table" style="margin-top:10px"><table class="table"><tbody>${pk.rates.map((r) => `<tr><td>${t(r)}</td><td style="text-align:right;font-weight:700">${t(r.v)}</td></tr>`).join('')}</tbody></table></div>` : ''}
      <ul class="list" style="margin-top:6px">${pk.points.map((p) => `<li class="small">${icon('check', 'sm')}<span>${t(p)}</span></li>`).join('')}</ul>
      ${pk.route ? GV.routeStrip(pk.route) : ''}
      ${GV.B.prop === 'kj' ? `<div style="margin-top:6px">${GV.secretBox(['parking_bay'])}</div>` : ''}`;
    return GV.card(GV.h('parking', L('Parking', 'Parking')), body);
  }

  GV.pages.arrive = () => {
    const B = GV.B, P = GV.P(), m = GV.mode(), ph = GV.phase(), acc = SH.accessNow(B);
    const vids = P.videos.filter((v) => v.g === 'arrive' && (v.mode === 'all' || v.mode === m));
    const kkPark = B.prop === 'kk' && m === 'car';
    const jump = [kkPark ? ['ar-park', 'parking', 'Parking'] : null, ['ar-steps', 'list', L('Steps', 'Langkah')], m === 'car' && !kkPark ? ['ar-park', 'parking', 'Parking'] : null, vids.length ? ['ar-vid', 'play', L('Videos', 'Video')] : null, ['ar-access', 'key', L('Access', 'Akses')]].filter(Boolean);
    return `${GV.pageHead(L('Getting there', 'Cara ke sana'), L('Location & self check-in', 'Lokasi & self check-in'), 'drive')}
    <nav class="jump" aria-label="${L('Jump to', 'Lompat ke')}">${jump.map(([id, ic, l]) => `<a href="#${id}" data-jump="${id}">${icon(ic, 'sm')}${l}</a>`).join('')}</nav>
    <div class="section"><section class="card deco tint sky fade-in">
      <div class="eyebrow">${L('Address', 'Alamat')}</div>
      <h2 style="margin-top:4px;font-size:18px;padding-right:40px">${esc(P.address)}</h2>
      <p class="small muted" style="margin-top:4px">${t(P.locationPublic)} · ${L('exact unit shared after approval', 'unit sebenar dikongsi selepas kelulusan')}</p>
      <div class="grid" style="margin-top:14px;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px">
        <a class="btn white" href="${P.maps}" target="_blank" rel="noopener">${icon('map', 'sm')}Maps</a>
        <a class="btn white" href="${P.waze}" target="_blank" rel="noopener">${icon('nav', 'sm')}Waze</a>
        <button class="btn white" type="button" data-copy="${esc(P.address)}">${icon('copy', 'sm')}${L('Copy', 'Salin')}</button>
      </div>
      <div class="row wrapf small" style="margin-top:12px;gap:16px"><span>${icon('clock', 'sm')} Check-in <b>3:00 ${L('PM', 'ptg')}</b></span><span>${icon('logout', 'sm')} Checkout <b>11:00 ${L('AM', 'pg')}</b></span></div>
    </section></div>

    <div class="section">
      <div class="seg" role="group" aria-label="${L('Transport', 'Pengangkutan')}">
        <button type="button" data-mode="car" aria-pressed="${m === 'car'}">${icon('car', 'sm')}${L('By car', 'Kereta')}</button>
        <button type="button" data-mode="ehailing" aria-pressed="${m === 'ehailing'}">${icon('taxi', 'sm')}${L('Grab / taxi', 'Grab / teksi')}</button>
      </div>
      ${m === 'ehailing' ? `<div class="notice info" style="margin-top:10px">${icon('taxi')}<div class="small" style="flex:1"><b>${L('Tell your driver', 'Beritahu pemandu')}</b>${t(P.dropoff)}<div style="margin-top:8px"><button class="btn soft sm" type="button" data-copy="${esc(P.address)}">${icon('copy', 'sm')}${L('Copy drop-off', 'Salin lokasi')}</button></div></div></div>` : ''}
    </div>

    <div class="section"><section class="card tint gold deco fade-in">
      <div class="row" style="gap:14px;align-items:flex-start"><span class="ico-bubble dark">${icon('sparkle')}</span><div style="min-width:0"><h3>${ph === 'arrival' && acc === 'approved' ? L('Arrived? We’ll guide you step by step', 'Dah sampai? Kami bantu langkah demi langkah') : L('Big-screen guide, one step at a time', 'Panduan skrin besar, satu langkah sekali')}</h3>
      <p class="small" style="margin-top:4px;color:var(--ink-2)">${L('Large photos and buttons — easy to follow in the car park or lift lobby.', 'Gambar dan butang besar — mudah diikut di parking atau lobi lif.')}</p></div></div>
      <button class="btn primary lg block" data-arrive style="margin-top:14px">${icon('key', 'sm')}${ph === 'arrival' && acc === 'approved' ? L('I’ve arrived — start', 'Saya dah sampai — mula') : L('Preview the steps', 'Pratonton langkah')}</button>
      ${B.prop === 'kj' && m === 'car' ? `<p class="small" style="margin-top:10px;display:flex;gap:8px;align-items:flex-start;color:var(--ink-2)">${SH.waIcon('sm')}<span>${L('Your host sends the Visitor QR to you on WhatsApp. Show it at the guardhouse (Visitor lane).', 'Host akan hantar Visitor QR kepada anda melalui WhatsApp. Tunjuk di pondok guard (lorong Visitor).')}</span></p>` : ''}
    </section></div>

    ${kkPark ? `<div class="section" id="ar-park">${parkingCard()}</div>` : ''}

    <div class="section" id="ar-access">${accessCard()}</div>

    ${vids.length ? `<div class="section" id="ar-vid"><div class="section-h"><h2>${L('Watch before you go', 'Tonton sebelum bertolak')}</h2></div><div class="vstack">${vids.map((v) => SH.vcard(v, { wide: true })).join('')}</div></div>` : ''}

    ${B.prop === 'kk' ? `<div class="section" id="ar-plan">${GV.planCard({ title: L('Where your space is', 'Di mana ruang anda') })}</div>` : ''}
    <div class="section" id="ar-steps">${GV.card(GV.h('list', L('Self check-in steps', 'Langkah self check-in'), `<span class="chip neutral">${GV.arriveSteps().length} ${L('steps', 'langkah')}</span>`), stepsList(GV.arriveSteps()))}</div>
    ${B.prop === 'kj' ? `<div class="section"><div class="notice neutral">${icon('key')}<div class="small"><b>${L('Locking the door', 'Kunci pintu')}</b>${t(P.lockTip)}</div></div></div>` : ''}
    ${m === 'car' && !kkPark ? `<div class="section" id="ar-park">${parkingCard()}</div>` : ''}`;
  };
  GV.binds.arrive = () => {
    $$('[data-mode]').forEach((b) => b.onclick = () => { GV.transport = b.dataset.mode; GV.render(false); });
    GV.bindJump();
    $$('[data-stpdone]').forEach((b) => b.onclick = () => {
      const i = +b.dataset.stpdone, d = GV.stepsDone(), k = d.indexOf(i);
      if (k >= 0) d.splice(k, 1); else d.push(i);
      setDone(d); GV.render(false);
      const nx = document.querySelector('.stepd details[open]'); if (nx && k < 0) nx.scrollIntoView({ block: 'center', behavior: 'smooth' });
      if (k < 0 && d.length === GV.arriveSteps().length) SH.toast(L('All steps done — welcome!', 'Semua langkah selesai — selamat datang!'), 'ok');
    });
    const rs = $('[data-stpreset]'); if (rs) rs.onclick = () => { setDone([]); GV.render(false); };
  };

  /* ---------- arrival mode: fullscreen, one step per screen ---------- */
  GV.arrivalMode = () => {
    const B = GV.B, steps = GV.arriveSteps();
    let i = 0, el = $('#arrive');
    if (!el) { el = document.createElement('div'); el.id = 'arrive'; el.className = 'arrive'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
    const close = () => { el.classList.remove('on'); document.body.style.overflow = ''; };
    const draw = () => {
      const s = steps[i], last = i === steps.length - 1, v = s.video ? SH.video(B.prop, s.video) : null, approved = SH.accessNow(B) === 'approved';
      el.setAttribute('aria-label', L('Arrival guide', 'Panduan ketibaan'));
      el.innerHTML = `<div class="a-top"><button class="icon-btn" data-x aria-label="${L('Close', 'Tutup')}">${icon('x')}</button><div class="progress" aria-hidden="true"><i style="width:${(i + 1) / steps.length * 100}%"></i></div><b class="small">${i + 1}/${steps.length}</b></div>
        <div class="a-body fade-in">
          ${s.img || s.route ? `<button type="button" class="a-img" data-img="${s.img || s.route[0].img}" data-cap="${esc(t(s.t))}" data-n="${i + 1}" aria-label="${L('Enlarge photo', 'Besarkan gambar')}">${SH.pic(s.img || s.route[0].img, { alt: t(s.t), style: 'width:100%;height:100%;object-fit:cover' })}<i class="r-zoom">${icon('search', 'sm')}</i></button>` : `<div class="a-img ph">${icon(i === steps.length - 1 ? 'door' : 'map', 'xl')}</div>`}
          <div class="eyebrow">${L('Step', 'Langkah')} ${i + 1}</div><h2>${t(s.t)}</h2><p class="d">${t(s.d)}</p>
          ${s.card ? GV.cardPick() : ''}
          ${s.ig ? GV.igHTML(s.ig, t(s.t)) : ''}${s.route ? GV.routeStrip(s.route) : ''}
          ${v ? `<div style="margin-top:14px">${SH.vrow(v)}</div>` : ''}
          ${s.secret ? `<div style="margin-top:14px">${GV.secretBox(s.secret)}</div>` : ''}
          ${GV.detailHTML(s)}
          ${!approved ? `<div class="notice warn" style="margin-top:14px">${icon('info')}<div class="small">${L('Preview mode — private codes appear only after access is approved.', 'Mod pratonton — kod peribadi hanya selepas akses diluluskan.')}</div></div>` : ''}
          ${last && B.prop === 'kj' ? `<div class="notice neutral" style="margin-top:14px">${icon('key')}<div class="small">${t(GV.P().lockTip)}</div></div>` : ''}
          <a class="btn ghost block" style="margin-top:16px" href="${GV.wa(L(`I'm stuck at step ${i + 1}: ${t(s.t)}`, `Saya tersangkut di langkah ${i + 1}: ${t(s.t)}`))}" target="_blank" rel="noopener">${SH.waIcon('sm')}${L('Stuck? WhatsApp host', 'Tersangkut? WhatsApp host')}</a>
        </div>
        <div class="a-foot"><button class="btn ghost lg" data-prev ${i === 0 ? 'disabled' : ''}>${icon('left', 'sm')}${L('Back', 'Kembali')}</button>
        ${last ? (approved && !['checked_in', 'checkout_submitted', 'checked_out'].includes(B.stay) ? `<button class="btn sage lg" data-in>${icon('check', 'sm')}${L('I’m in!', 'Saya dah masuk!')}</button>` : `<button class="btn primary lg" data-x>${L('Finish', 'Selesai')}</button>`) : `<button class="btn primary lg" data-next>${L('Next', 'Seterusnya')}${icon('right', 'sm')}</button>`}</div>`;
      GV.bindImgs(el);
      el.querySelectorAll('[data-x]').forEach((b) => b.onclick = close);
      const p = el.querySelector('[data-prev]'); if (p) p.onclick = () => { i--; draw(); };
      const n = el.querySelector('[data-next]'); if (n) n.onclick = () => { i++; draw(); el.querySelector('.a-body').scrollTop = 0; };
      const inn = el.querySelector('[data-in]'); if (inn) inn.onclick = () => {
        B.stay = 'checked_in'; SH.log(B, 'Guest confirmed check-in (self check-in)', 'Tetamu sahkan check-in (self check-in)'); GV.save(); GV.sync('checkin'); close(); SH.confetti();
        SH.sheet(L('Welcome home! 🏡', 'Selamat datang! 🏡'), `<div style="text-align:center"><img src="assets/mascot/welcome.webp" alt="" width="130" height="130" style="margin:0 auto"></div>
          <div class="tipgrid" style="margin-top:12px">${GV.P().homeTips.slice(0, 4).map((x) => `<div class="tip"><b>${icon(x.ic, 'sm')}${t(x.t)}</b><p>${t(x.d)}</p></div>`).join('')}</div>
          <button class="btn primary block lg" style="margin-top:14px" data-close-go="house">${L('See all house info', 'Lihat semua info rumah')}</button>`);
        $('[data-close-go]').onclick = () => { SH.closeSheet(); GV.go('house'); };
        GV.render(false);
      };
      el.querySelector('[data-x]').focus();
    };
    el.classList.add('on'); document.body.style.overflow = 'hidden'; draw();
    el.onkeydown = (e) => { if (e.key === 'Escape' && !document.documentElement.classList.contains('lb-open')) close(); };
  };

  /* ---------- Visitor QR big screen (DEMO placeholder; real pass comes from management via host) ---------- */
  GV.visitorQR = () => {
    const B = GV.B, v = B.reg.vehicles[0];
    let el = $('#vqr');
    if (!el) { el = document.createElement('div'); el.id = 'vqr'; el.className = 'vqr'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true'); document.body.appendChild(el); }
    el.innerHTML = `<div class="eyebrow">${L('Show this to the guard · Visitor lane', 'Tunjuk kepada guard · lorong Visitor')}</div>
      <div class="qr">${SH.fakeQR('visitor-' + B.id, 29)}<div class="ov">DEMO<br>${L('Not a real pass', 'Bukan pas sebenar')}</div></div>
      <div><b style="font-size:18px">${esc(B.guest.full)}</b><div class="small muted">${v ? `${esc(v.plate)} · ${esc(v.model)} · ${SH.colorName(v.color)}` : L('Vehicle not added yet', 'Kenderaan belum diisi')}</div></div>
      <p class="small muted" style="max-width:340px">${t(GV.P().visitorPassInfo)} ${L('Turn your screen brightness up.', 'Naikkan kecerahan skrin.')}</p>
      <button class="btn primary lg" data-x>${L('Close', 'Tutup')}</button>`;
    el.classList.add('on'); el.querySelector('[data-x]').onclick = () => el.classList.remove('on'); el.querySelector('[data-x]').focus();
    el.onkeydown = (e) => { if (e.key === 'Escape') el.classList.remove('on'); };
  };
})();
