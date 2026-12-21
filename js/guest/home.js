/* Guest · Home: hero, next step, stay pass, journey flow, quick actions, videos */
(function () {
  const { icon, t, L, esc } = SH;

  /* one clear "next thing to do" */
  function next() {
    const B = GV.B, ph = GV.phase(), acc = SH.accessNow(B), T = SH.times(B);
    if (ph === 'review') return { ic: 'alert', tone: 'blush', t: L('Your host is reviewing this booking', 'Host sedang menyemak tempahan ini'), d: L('We’ll WhatsApp you shortly. Nothing for you to do yet.', 'Kami akan WhatsApp anda sebentar lagi. Tiada tindakan diperlukan.'), btn: [L('WhatsApp host', 'WhatsApp host'), 'wa'] };
    if (!B.reg.arrival) return { ic: 'clipboard', tone: 'gold', t: L('Step 1: tell us how you’re arriving', 'Langkah 1: maklumkan cara anda tiba'), d: L('About 1 minute. Tap-to-choose, minimal typing.', 'Lebih kurang 1 minit. Tekan-pilih, kurang menaip.'), btn: [L('Start registration', 'Mula pendaftaran'), 'register', 0] };
    if (!B.reg.rules) return { ic: 'book', tone: 'gold', t: L('Step 2: acknowledge the house rules', 'Langkah 2: akui peraturan rumah'), d: L('One tap and you’re nearly done.', 'Satu tekan dan hampir siap.'), btn: [L('Continue', 'Teruskan'), 'register', 1] };
    if (B.deposit.required && ['awaiting', 'rejected'].includes(B.deposit.state)) return { ic: 'wallet', tone: 'gold', t: L(`Step 3: deposit ${SH.rm(B.deposit.amount)}`, `Langkah 3: deposit ${SH.rm(B.deposit.amount)}`), d: L('Refundable. Scan the QR, then upload your receipt.', 'Dipulangkan. Imbas QR, kemudian muat naik resit.'), btn: [L('Pay & upload receipt', 'Bayar & muat naik resit'), 'register', 2] };
    if (ph === 'after') {
      if (GV.needsRefund() && !B.refundInfo) return { ic: 'wallet', tone: 'sage', t: L('Send your refund QR', 'Hantar QR untuk bayaran balik'), d: L(`Deposit back by ${SH.fmtDate(SH.refundDeadline(B))} at the latest.`, `Deposit dipulangkan selewat-lewatnya ${SH.fmtDate(SH.refundDeadline(B))}.`), btn: [L('Send refund QR', 'Hantar QR'), 'checkout'] };
      if (!B.review) return { ic: 'star', tone: 'sage', t: L('How was your stay?', 'Bagaimana penginapan anda?'), d: L('A quick rating helps other families find us.', 'Penilaian ringkas bantu keluarga lain jumpa kami.'), btn: [L('Rate your stay', 'Beri penilaian'), 'checkout'] };
      return { ic: 'sparkle', tone: 'sage', t: L('All done — thank you!', 'Semua selesai — terima kasih!'), d: L('We hope to host you again.', 'Jumpa lagi di SafeHauss.'), btn: [L('View summary', 'Lihat ringkasan'), 'checkout'] };
    }
    if (ph === 'checkout') return { ic: 'logout', tone: 'blush', t: L('Checkout day — guide is open', 'Hari checkout — panduan dibuka'), d: L('Checkout by 11:00 AM. Follow 3 short steps.', 'Checkout sebelum 11:00 pagi. Ikut 3 langkah ringkas.'), btn: [L('Start checkout', 'Mula checkout'), 'checkout'], cd: T.co, cdl: L('Time left to 11:00 AM', 'Masa sebelum 11:00 pagi') };
    if (ph === 'staying') return { ic: 'home', tone: 'sky', t: L('Welcome home! Enjoy your stay', 'Selamat datang! Selamat menginap'), d: L('Wi-Fi, aircond tips and facilities are in “House”.', 'Wi-Fi, tip aircond dan kemudahan dalam “Rumah”.'), btn: [L('House info', 'Info rumah'), 'house'], cd: T.coOpen, cdl: L('Checkout guide opens in', 'Panduan checkout dibuka dalam') };
    if (ph === 'arrival') {
      if (acc === 'approved') return { ic: 'key', tone: 'sage', t: L('You can check in now', 'Anda boleh check-in sekarang'), d: L('Open the step-by-step guide when you arrive.', 'Buka panduan langkah demi langkah bila tiba.'), btn: [L('I’ve arrived — guide me', 'Saya dah sampai — bantu saya'), 'arrive-mode'] };
      if (acc === 'scheduled') return { ic: 'clock', tone: 'sky', t: L('Access opens at 3:00 PM today', 'Akses dibuka 3:00 petang ini'), d: L('Watch the videos now so arrival is easy.', 'Tonton video sekarang supaya mudah bila tiba.'), btn: [L('How to get there', 'Cara ke sana'), 'arrive'], cd: T.ci, cdl: L('Access opens in', 'Akses dibuka dalam') };
      return { ic: 'lock', tone: 'gold', t: L('Waiting for host approval', 'Menunggu kelulusan host'), d: L('Your details are in. The host will approve access shortly.', 'Maklumat anda lengkap. Host akan luluskan akses sebentar lagi.'), btn: [L('WhatsApp host', 'WhatsApp host'), 'wa'] };
    }
    if (B.deposit.state === 'proof') return { ic: 'clock', tone: 'gold', t: L('Deposit proof sent — waiting for host', 'Bukti deposit dihantar — menunggu host'), d: L('Meanwhile, watch the check-in videos.', 'Sementara itu, tonton video check-in.'), btn: [L('How to check in', 'Cara check-in'), 'arrive'], cd: T.ci, cdl: L('Check-in in', 'Check-in dalam') };
    return { ic: 'sparkle', tone: 'sky', t: L('You’re all set!', 'Semua sudah siap!'), d: L('Watch the self check-in videos before you travel.', 'Tonton video self check-in sebelum bertolak.'), btn: [L('How to get there', 'Cara ke sana'), 'arrive'], cd: T.ci, cdl: L('Check-in in', 'Check-in dalam') };
  }

  /* vertical journey: confirmation → register → deposit → prepare → check-in → checkout → refund → review */
  function flow() {
    const B = GV.B, ph = GV.phase(), acc = SH.accessNow(B), after = ph === 'after', inside = ['staying', 'checkout', 'after'].includes(ph);
    const regDone = B.reg.arrival && B.reg.rules;
    const items = [
      { ic: 'checkc', st: 'done', t: L('Booking confirmed', 'Tempahan disahkan'), s: `${SH.unitLabel(B)} · ${SH.nights(B.checkIn, B.checkOut)} ${L('night(s)', 'malam')}`, a: `<button class="btn ghost sm" data-pass>${L('View confirmation', 'Lihat pengesahan')}</button>` },
      { ic: 'clipboard', st: regDone ? 'done' : 'now', t: L('Arrival details & house rules', 'Maklumat ketibaan & peraturan'), s: regDone ? L('Completed', 'Lengkap') : L('About 1 minute', 'Lebih kurang 1 minit'), a: regDone ? '' : `<button class="btn ghost sm" data-go="register" data-step="${B.reg.arrival ? 1 : 0}">${L('Fill in now', 'Isi sekarang')}</button>` }
    ];
    if (B.deposit.required) {
      const s = B.deposit.state, ok = SH.depositOk(B);
      items.push({ ic: 'wallet', st: ok ? 'done' : s === 'proof' ? 'warn' : s === 'rejected' ? 'bad' : regDone ? 'now' : '', t: L(`Deposit ${SH.rm(B.deposit.amount)} (refundable)`, `Deposit ${SH.rm(B.deposit.amount)} (dipulangkan)`), s: t(SH.PAY_STATES[s]), a: !ok && s !== 'proof' && regDone ? `<button class="btn ghost sm" data-go="register" data-step="2">${L('Pay & upload', 'Bayar & muat naik')}</button>` : '' });
    }
    const ready = SH.regComplete(B);
    items.push({ ic: 'play', st: inside ? 'done' : ready ? 'now' : '', t: L('Watch videos & plan your route', 'Tonton video & rancang perjalanan'), s: GV.vids().length ? L(`${GV.vids().length} short videos`, `${GV.vids().length} video ringkas`) : L('Photo guide', 'Panduan bergambar'), a: !inside ? `<button class="btn ghost sm" data-go="arrive">${L('Open', 'Buka')}</button>` : '' });
    items.push({ ic: 'key', st: inside ? 'done' : ph === 'arrival' ? (acc === 'approved' ? 'now' : 'warn') : '', t: L('Self check-in · from 3:00 PM', 'Self check-in · dari 3:00 petang'), s: inside ? L('Checked in', 'Sudah masuk') : t(SH.ACCESS_STATES[acc]), a: ph === 'arrival' ? `<button class="btn ${acc === 'approved' ? 'primary' : 'ghost'} sm" data-arrive>${acc === 'approved' ? L('I’ve arrived', 'Saya dah sampai') : L('Preview steps', 'Pratonton langkah')}</button>` : '' });
    items.push({ ic: 'logout', st: after ? 'done' : ph === 'checkout' ? 'now' : '', t: L('Checkout by 11:00 AM', 'Checkout sebelum 11:00 pagi'), s: after ? L('Submitted', 'Dihantar') : ph === 'checkout' ? L('Guide is open now', 'Panduan dibuka sekarang') : L(`Guide opens 6:00 AM, ${SH.fmtDate(B.checkOut)}`, `Panduan dibuka 6:00 pagi, ${SH.fmtDate(B.checkOut)}`), a: ph === 'checkout' ? `<button class="btn primary sm" data-go="checkout">${L('Start checkout', 'Mula checkout')}</button>` : '' });
    if (B.deposit.required) items.push({ ic: 'wallet', st: B.deposit.state === 'refunded' ? 'done' : after ? (B.refundInfo ? 'warn' : 'now') : '', t: L('Deposit refund', 'Bayaran balik deposit'), s: B.deposit.state === 'refunded' ? L('Refunded', 'Telah dipulangkan') : L(`Latest ${SH.fmtDate(SH.refundDeadline(B))} (3 days after checkout)`, `Selewat-lewatnya ${SH.fmtDate(SH.refundDeadline(B))} (3 hari selepas checkout)`), a: after && !B.refundInfo ? `<button class="btn primary sm" data-go="checkout">${L('Send refund QR', 'Hantar QR')}</button>` : '' });
    items.push({ ic: 'star', st: B.review ? 'done' : after && (B.refundInfo || !GV.needsRefund()) ? 'now' : '', t: L('Rate your stay', 'Nilai penginapan'), s: B.review ? '★'.repeat(B.review.stars) : L('Tap a star — 10 seconds', 'Tekan bintang — 10 saat'), a: '' });
    return `<ol class="flow">${items.map((i) => `<li class="${i.st}"><span class="fi">${i.st === 'done' ? icon('check') : icon(i.ic)}</span><div class="fb"><b>${i.t}</b><div class="s">${i.s}</div>${i.a || ''}</div></li>`).join('')}</ol>`;
  }

  GV.pages.home = () => {
    const B = GV.B, P = GV.P(), n = next(), nights = SH.nights(B.checkIn, B.checkOut), acc = SH.accessNow(B);
    const btn = n.btn[1] === 'wa' ? `<a class="btn primary lg block" href="${GV.wa()}" target="_blank" rel="noopener">${SH.waIcon('sm')}${n.btn[0]}</a>`
      : n.btn[1] === 'arrive-mode' ? `<button class="btn primary lg block" data-arrive>${icon('key', 'sm')}${n.btn[0]}</button>`
        : `<button class="btn primary lg block" data-go="${n.btn[1]}" ${n.btn[2] != null ? `data-step="${n.btn[2]}"` : ''}>${n.btn[0]}${icon('right', 'sm')}</button>`;
    const vids = GV.vids().filter((v) => v.g === 'arrive' && (v.mode === 'all' || v.mode === GV.mode())).concat(GV.vids().filter((v) => v.g !== 'arrive'));
    return `
    <section class="photo-hero fade-in">
      ${SH.pic(GV.hero(), { cls: 'bg', alt: P.name, eager: true })}
      <div class="top"><span></span>${SH.accessChip(acc)}</div>
      <div class="glass">
        <div class="eyebrow" style="color:#F3E6D7">${L('Hi', 'Hai')} ${esc(B.guest.pref)} 👋</div>
        <h1 style="margin-top:4px">${P.name}</h1>
        <div class="meta"><span>${icon('calendar', 'sm')}${SH.fmtDate(B.checkIn, { wd: false })} – ${SH.fmtDate(B.checkOut, { wd: false })}</span><span>${icon('users', 'sm')}${SH.guests(B)}</span><span>${icon('bed', 'sm')}${SH.unitLabel(B)}</span></div>
      </div>
    </section>

    <div class="section"><section class="card tint ${n.tone} deco fade-in">
      <div class="row" style="align-items:flex-start;gap:14px"><span class="ico-bubble dark">${icon(n.ic)}</span><div style="min-width:0"><div class="eyebrow">${L('Your next step', 'Langkah seterusnya')}</div><h2 style="margin-top:3px">${n.t}</h2><p class="small" style="margin-top:4px;color:var(--ink-2)">${n.d}</p></div></div>
      ${n.cd ? `<div style="margin-top:14px"><div class="tiny muted" style="font-weight:700;margin-bottom:6px">${n.cdl}</div>${SH.countdown(n.cd)}</div>` : ''}
      <div style="margin-top:14px">${btn}</div>
    </section></div>

    <div class="section"><div class="card pass tint sand deco fade-in" data-pass role="button" tabindex="0" style="cursor:pointer">
      <div class="row spread wrapf"><span class="eyebrow">${L('Stay pass', 'Pas penginapan')} · ${B.id}</span>${SH.chip('ok', L('Confirmed', 'Disahkan'))}</div>
      <div class="pass-g">
        <div><div class="l">Check-in</div><div class="v">${SH.fmtDate(B.checkIn, { wd: false })}</div><div class="s">${L('from 3:00 PM', 'dari 3:00 ptg')}</div></div>
        <div class="nights"><span><b style="font-size:17px;display:block">${nights}</b>${L('night', 'malam')}</span></div>
        <div><div class="l">Checkout</div><div class="v">${SH.fmtDate(B.checkOut, { wd: false })}</div><div class="s">${L('by 11:00 AM', 'sebelum 11:00 pg')}</div></div>
      </div>
      <div class="tear"></div>
      <div class="row spread small"><span>${icon('map', 'sm')} ${t(P.locationPublic)}</span><span style="font-weight:700;color:var(--mocha-700)">${L('Details', 'Butiran')} ›</span></div>
    </div></div>

    <div class="section"><div class="qa">
      <a href="${P.maps}" target="_blank" rel="noopener"><span class="ico-bubble sky">${icon('map')}</span>Maps</a>
      <a href="${P.waze}" target="_blank" rel="noopener"><span class="ico-bubble sage">${icon('nav')}</span>Waze</a>
      <button type="button" data-copy="${esc(P.address)}"><span class="ico-bubble gold">${icon('copy')}</span>${L('Address', 'Alamat')}</button>
      <a href="${GV.wa()}" target="_blank" rel="noopener"><span class="ico-bubble" style="background:#E3F6EA;color:#1B8B4B">${SH.waIcon()}</span>WhatsApp</a>
    </div></div>

    ${B.prop === 'kk' ? `<div class="section">${GV.parkNotice({ more: true })}</div>` : ''}

    <div class="section">${GV.card(GV.h('flag', L('Your stay journey', 'Perjalanan penginapan')), flow())}</div>

    ${GV.myDocs()}

    ${vids.length ? `<div class="section"><div class="section-h"><div><h2>${L('Video tutorials', 'Video tutorial')}</h2><p class="small muted" style="margin-top:2px">${L('Watch the videos — check-in is easier to follow', 'Tonton video — lebih mudah ikut cara check-in')}</p></div><a class="small" href="${P.youtube}" target="_blank" rel="noopener" style="font-weight:700">YouTube ›</a></div><div class="hscroll">${vids.map((v) => SH.vcard(v)).join('')}</div></div>`
      : ''}

    <div class="section"><div class="section-h"><h2>${L('Photos', 'Gambar')}</h2><a class="small" href="#house" style="font-weight:700">${L('See all', 'Lihat semua')} ›</a></div>${GV.galleryHTML(6, true)}</div>
    ${GV.live ? '' : `<p class="tiny muted" style="text-align:center;margin:24px 16px 0">${L('Demo only · fictional booking · nothing is sent or charged', 'Demo sahaja · tempahan rekaan · tiada apa dihantar atau dicaj')}</p>`}`;
  };
  GV.binds.home = () => {
    const p = document.querySelector('.pass[data-pass]');
    if (p) p.onkeydown = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); GV.confirmSheet(); } };
  };
})();
