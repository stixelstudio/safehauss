/* Guest · Checkout: opens 6:00 AM on checkout day → checklist, route, key photo → refund QR → review */
(function () {
  const { icon, t, L, esc, $, $$ } = SH;
  let keyPhoto = null, refundFile = null, refundMethod = 'qr', stars = 0;

  /* rubbish reminder + refuse-room video: shown before the checklist (and the night before) */
  function binNote() {
    const B = GV.B, P = GV.P();
    const bv = P.videos.filter((v) => v.g === 'co-before');
    if (B.prop !== 'kj') return bv.length ? `<div style="margin-bottom:12px">${bv.map((v) => SH.vrow(v)).join('')}</div>` : '';
    return `<div class="notice warn" style="margin-bottom:12px">${icon('trash')}<div class="small"><b>${L('Wet & food waste must go out', 'Sampah basah & sisa makanan WAJIB dibuang')}</b>${L('Tie it up and take it to the Refuse Room next to the unit (middle door of three). Left inside, it brings cockroaches and ants for the next guest.', 'Ikat dan bawa ke Refuse Room sebelah rumah (pintu tengah dari tiga). Kalau ditinggal, lipas dan semut akan datang untuk tetamu seterusnya.')}</div></div>
      ${GV.igHTML('assets/guide/kj-ig-refuse.jpg', L('Refuse Room guide', 'Panduan Refuse Room'))}
      ${bv.length ? `<div style="margin-bottom:12px">${bv.map((v) => SH.vrow(v)).join('')}</div>` : ''}`;
  }

  function lockedView() {
    const B = GV.B, T = SH.times(B);
    const tr = B.timeReq && B.timeReq.kind === 'late' ? B.timeReq : null;
    return `<div class="section"><section class="card deco tint sand fade-in" style="text-align:center">
        <span class="ico-bubble dark" style="margin:0 auto">${icon('lock')}</span>
        <h2 style="margin-top:10px">${L('Checkout guide opens on checkout morning', 'Panduan checkout dibuka pagi hari checkout')}</h2>
        <p class="small muted" style="margin-top:6px">${SH.fmtDate(B.checkOut, { long: true })} · 6:00 ${L('AM', 'pagi')}</p>
        <div style="margin-top:14px">${SH.countdown(T.coOpen)}</div>
        <p class="small" style="margin-top:12px;color:var(--ink-2)">${L('It will show: a short tidy-up checklist, how to return the card (with video), a key-return photo, then your refund form.', 'Ia akan tunjuk: senarai semak ringkas, cara pulangkan kad (dengan video), gambar pemulangan kunci, kemudian borang bayaran balik.')}</p>
      </section></div>
      <div class="section">${GV.card(GV.h('broom', L('Get ready the night before', 'Bersedia dari malam sebelum')), `${binNote()}<ul class="list tight">${GV.P().checkoutBefore.slice(0, 6).map((x) => `<li class="small">${icon('check', 'sm')}<span>${t(x)}</span></li>`).join('')}</ul>`)}</div>
      <div class="section">${GV.card(GV.h('clock', L('Need a late checkout?', 'Perlu checkout lewat?')),
        tr ? `<div class="notice ${tr.state === 'approved' ? 'ok' : tr.state === 'declined' ? 'bad' : 'warn'}">${icon('clock')}<div class="small"><b>${L('Requested', 'Diminta')}: ${SH.fmtTime(tr.time)}</b>${tr.state === 'approved' ? L('Approved by host', 'Diluluskan host') : tr.state === 'declined' ? L('Not available this time', 'Tidak dapat kali ini') : L('Waiting for host — depends on the next guest & cleaning', 'Menunggu host — bergantung tetamu seterusnya & pembersihan')}</div></div>`
        : `<p class="small muted">${L('Tap a time. Subject to availability; any charge is confirmed first.', 'Tekan satu waktu. Tertakluk kekosongan; sebarang caj dimaklumkan dahulu.')}</p><div style="margin-top:10px">${SH.chips('late', ['12:00', '13:00', '14:00'].map((v) => ({ v, label: SH.fmtTime(v) })), null)}</div><button class="btn primary block" id="lateSend" style="margin-top:12px" disabled>${L('Send request', 'Hantar permintaan')}</button>`)}</div>`;
  }

  function openView() {
    const B = GV.B, P = GV.P(), m = GV.mode(), T = SH.times(B);
    const vids = P.videos.filter((v) => v.g === 'checkout' && (v.mode === 'all' || v.mode === m));
    const route = B.prop === 'kj' && m === 'ehailing'
      ? [
        { en: 'Same steps and the same walking route as in the Grab checkout video below. The only rule: return the access card to the mailbox FIRST, then leave.', ms: 'Langkah dan laluan sama seperti dalam video checkout Grab di bawah. Cuma satu peraturan: pulangkan kad akses ke mailbox DAHULU, baru keluar.' },
        { en: 'Take a normal lift down to Level 1 (no tap needed). Leave the lobby with the white DOOR EXIT button, then PULL the door.', ms: 'Naik lif biasa turun ke Tingkat 1 (tak perlu tap). Keluar lobi dengan butang putih DOOR EXIT, kemudian TARIK pintu.',
          route: [{ n: 'G1', img: 'assets/guide/kj-l1-3-lobby.jpg', t: { en: 'L1 lift lobby', ms: 'Lobi lif T1' } }, { n: 'K', img: 'assets/guide/kj-exit-button.jpg', t: { en: 'White DOOR EXIT → PULL (not the blue button)', ms: 'Butang putih DOOR EXIT → TARIK (bukan biru)' } }] },
        { en: 'Walk to Mail Room Block B (beside the Visitor parking). Open your mailbox with the PIN (shown in Access), put the card and ALL keys inside.', ms: 'Jalan ke Mail Room Blok B (sebelah parking Visitor). Buka mailbox dengan PIN (dalam Akses), masukkan kad dan SEMUA kunci.', ig: 'assets/guide/kj-ig-mailbox.jpg', route: (GV.P().checkoutRoute[5] || {}).route },
        { en: 'Turn RIGHT to relock, then take a photo (or short video) as proof — upload it in step 3.', ms: 'Pusing KANAN untuk kunci semula, kemudian ambil gambar (atau video pendek) sebagai bukti — muat naik di langkah 3.' },
        { ig: 'assets/guide/kj-ig-grab.jpg', en: 'Book your Grab only now. Walk out to the guardhouse — the same way you came in at check-in — and wait at the roadside in front of it, where the red-blue Rapid van stops.', ms: 'Baru tempah Grab sekarang. Jalan keluar ke pondok guard — laluan sama macam masa check-in — dan tunggu di tepi jalan depannya, tempat van Rapid merah-biru berhenti.',
          route: [{ n: 'D2', img: 'assets/guide/kj-gh-5-guardhouse.jpg', t: { en: 'Grab zone in front of the guardhouse', ms: 'Zon Grab depan pondok guard' } }, { n: 'D1', img: 'assets/guide/kj-gh-4-grab.jpg', t: { en: 'Pickup spot: where the Rapid van stops', ms: 'Tempat pickup: hentian van Rapid' } }] }
      ]
      : P.checkoutRoute;
    return `<div class="section"><section class="card tint blush deco fade-in">
        <div class="eyebrow">${L('Checkout day', 'Hari checkout')} · ${SH.fmtDate(B.checkOut)}</div>
        <h2 style="margin-top:4px">${L('Check out by 11:00 AM', 'Checkout sebelum 11:00 pagi')}</h2>
        <div style="margin-top:12px">${SH.countdown(T.co)}</div>
      </section></div>
      <div class="section">${GV.card(GV.h('broom', L('1 · Before you leave', '1 · Sebelum keluar'), `<span class="chip neutral" id="clCount">0/${P.checkoutBefore.length}</span>`),
        `${binNote()}<div class="stack">${P.checkoutBefore.map((x, i) => `<label class="check"><input type="checkbox" data-cl="${i}"><span class="small">${t(x)}</span></label>`).join('')}</div>`)}</div>
      <div class="section">${GV.card(GV.h('key', L('2 · Return the card & keys', '2 · Pulangkan kad & kunci')),
        `<div class="seg" role="group" style="margin-bottom:12px"><button type="button" data-mode="car" aria-pressed="${m === 'car'}">${icon('car', 'sm')}${L('By car', 'Kereta')}</button><button type="button" data-mode="ehailing" aria-pressed="${m === 'ehailing'}">${icon('taxi', 'sm')}Grab</button></div>
        <ol class="steps-v">${route.map((r) => `<li><span class="n"></span><div style="min-width:0;flex:1"><span class="small">${t(r)}</span>${r.ig ? GV.igHTML(r.ig, t(r)) : ''}${r.route ? GV.routeStrip(r.route) : ''}</div></li>`).join('')}</ol>
        ${vids.length ? `<div style="margin-top:10px">${vids.map((v) => SH.vrow(v)).join('')}</div>` : ''}`)}</div>
      <div class="section">${GV.card(GV.h('camera', L('3 · Key-return photo', '3 · Gambar pemulangan kunci')),
        `<div class="drop big" id="keyDrop" tabindex="0" role="button"><input type="file" accept="image/*" capture="environment"><div class="ico">${icon('camera', 'xl')}</div><strong>${L('Take / choose a photo', 'Ambil / pilih gambar')}</strong><span class="small muted">${GV.live ? L('Card & keys inside the mailbox', 'Kad & kunci dalam mailbox') : L('Card & keys inside the mailbox · preview only', 'Kad & kunci dalam mailbox · pratonton sahaja')}</span></div>
        <div id="keyPrev" style="margin-top:10px"></div>
        <label class="check" style="margin-top:12px"><input type="checkbox" id="coAck"><span class="small"><b>${L('I’ve returned the card and ALL keys, and locked up', 'Saya sudah pulangkan kad dan SEMUA kunci, dan kunci rumah')}</b></span></label>
        <button class="btn primary lg block" id="coSubmit" style="margin-top:14px" disabled>${icon('send', 'sm')}${L('Submit checkout', 'Hantar checkout')}</button>`)}</div>`;
  }

  function refundView() {
    const B = GV.B, dl = SH.refundDeadline(B);
    if (B.deposit.state === 'refunded') return GV.card(GV.h('wallet', L('Deposit refunded', 'Deposit telah dipulangkan'), SH.chip('ok', SH.rm(B.deposit.amount))), `<p class="small">${L('Reference', 'Rujukan')}: <b>${esc(B.deposit.refundRef || '—')}</b></p>`, 'tint sage');
    const tracker = (stage) => `<div class="track">${[L('Details received', 'Maklumat diterima'), L('Inspection', 'Pemeriksaan'), L('Refunded', 'Dipulangkan')].map((x, i) => `<div class="${i < stage ? 'on' : i === stage ? 'cur' : ''}"><i></i>${x}</div>`).join('')}</div>`;
    const deadline = GV.P().refundOk ? `<div class="notice info">${icon('calendar')}<div class="small"><b>${L(`Refund by ${SH.fmtDate(dl, { long: true })} at the latest`, `Dipulangkan selewat-lewatnya ${SH.fmtDate(dl, { long: true })}`)}</b>${L(`Within ${GV.P().refundDays} calendar days after checkout, after inspection. Deductions (if any) are explained first.`, `Dalam ${GV.P().refundDays} hari kalendar selepas checkout, selepas pemeriksaan. Sebarang potongan akan dimaklumkan dahulu.`)}</div></div>`
      : `<div class="notice info">${icon('calendar')}<div class="small"><b>${L('Refunded after inspection', 'Dipulangkan selepas pemeriksaan')}</b>${L('Your host will confirm the refund timing. Deductions (if any) are explained first.', 'Host akan maklumkan tempoh pemulangan. Sebarang potongan akan dimaklumkan dahulu.')}</div></div>`;
    if (B.refundInfo) return GV.card(GV.h('wallet', L('Deposit refund', 'Bayaran balik deposit'), SH.payChip(B.deposit.state)), `${tracker(B.hk === 'inspected' ? 2 : 1)}<p class="small" style="margin:12px 0">${L('Sent', 'Dihantar')}: <b>${esc(B.refundInfo.label)}</b></p>${deadline}`);
    return `<section class="card deco tint sage fade-in"><div class="row" style="gap:14px;align-items:flex-start"><span class="ico-bubble dark">${icon('wallet')}</span><div><div class="eyebrow">${L('Get your deposit back', 'Dapatkan semula deposit')}</div><h2 style="margin-top:3px">${L(`Send your refund QR · ${SH.rm(B.deposit.amount)}`, `Hantar QR bayaran balik · ${SH.rm(B.deposit.amount)}`)}</h2></div></div>
      <div style="margin-top:14px">${deadline}</div>
      <div class="seg" role="group" style="margin-top:14px"><button type="button" data-rm="qr" aria-pressed="${refundMethod === 'qr'}">${icon('grid', 'sm')}DuitNow QR</button><button type="button" data-rm="bank" aria-pressed="${refundMethod === 'bank'}">${icon('wallet', 'sm')}${L('Bank account', 'Akaun bank')}</button></div>
      ${refundMethod === 'qr' ? `
        <div class="drop big" id="rqDrop" tabindex="0" role="button" style="margin-top:12px"><input type="file" accept="image/*"><div class="ico">${icon('upload', 'xl')}</div><strong>${L('Upload your DuitNow QR', 'Muat naik QR DuitNow anda')}</strong><span class="small muted">${GV.live ? L('Screenshot from your banking app · sent privately', 'Tangkap layar dari app bank · dihantar secara peribadi') : L('Screenshot from your banking app · preview only (demo)', 'Tangkap layar dari app bank · pratonton sahaja (demo)')}</span></div>
        <div id="rqPrev" style="margin-top:10px"></div>` : `
        <div class="field" style="margin-top:12px"><span class="label">${L('Bank', 'Bank')}</span>${SH.chips('bank', SH.BANKS.map((b) => ({ v: b, label: b })), null)}</div>
        <div class="field" style="margin-top:12px" data-f="bk_name"><label for="bk_name">${L('Account holder name', 'Nama pemegang akaun')}</label><input class="input" id="bk_name" autocomplete="name"><span class="err">${L('Required', 'Diperlukan')}</span></div>
        <div class="field" style="margin-top:12px" data-f="bk_no"><label for="bk_no">${L('Account number', 'Nombor akaun')}</label><input class="input" id="bk_no" inputmode="numeric" autocomplete="off"><span class="err">${L('8–17 digits', '8–17 digit')}</span><span class="hint">${GV.live ? L('Sent encrypted · deleted 30 days after refund.', 'Dihantar secara disulitkan · dipadam 30 hari selepas refund.') : L('Demo keeps only the last 4 digits.', 'Demo simpan 4 digit terakhir sahaja.')}</span></div>`}
      <button class="btn primary lg block" id="rfSubmit" style="margin-top:14px">${icon('send', 'sm')}${L('Send refund details', 'Hantar maklumat')}</button>
    </section>`;
  }

  function reviewView() {
    const B = GV.B, P = GV.P(), airbnb = GV.U().airbnb || P.airbnb;
    if (B.review) {
      const pub = (P.review && B.channel === 'direct') || B.channel === 'airbnb'; // KK Google review not available yet → hidden
      const good = B.review.stars >= 4 && pub;
      return `<section class="card tint gold deco fade-in" style="text-align:center"><img src="assets/mascot/thanks.webp" alt="" width="110" height="110" style="margin:0 auto"><h2 style="margin-top:8px">${L('Thank you, ', 'Terima kasih, ')}${esc(B.guest.pref)}!</h2>
        <p style="font-size:22px;color:#E7A93B;margin-top:4px" aria-label="${B.review.stars}/5">${'★'.repeat(B.review.stars)}${'☆'.repeat(5 - B.review.stars)}</p>
        ${good ? `<p class="small" style="margin-top:8px">${L('Would you share it publicly? It really helps a small family business.', 'Sudi kongsi secara umum? Ia sangat membantu perniagaan keluarga kecil.')}</p>
        <div class="stack" style="margin-top:12px">
          ${P.review && B.channel === 'direct' ? `<a class="btn primary lg block" href="${P.review}" target="_blank" rel="noopener">${icon('star', 'sm')}${L('Review us on Google', 'Ulas kami di Google')}</a>` : ''}
          ${B.channel === 'airbnb' ? `<a class="btn primary lg block" href="${airbnb}" target="_blank" rel="noopener">${icon('star', 'sm')}${L('Leave your review in Airbnb', 'Beri ulasan di Airbnb')}</a><p class="tiny muted">${L('Airbnb sends the review request after checkout — open the Airbnb app › Trips.', 'Airbnb hantar permintaan ulasan selepas checkout — buka app Airbnb › Trips.')}</p>` : ''}
        </div>` : B.review.stars >= 4 ? `<p class="small" style="margin-top:8px">${L('We’re so glad you enjoyed it. See you again!', 'Gembira anda seronok menginap. Jumpa lagi!')}</p>` : `<p class="small" style="margin-top:8px">${L('Thanks for telling us privately — the host will follow up.', 'Terima kasih kerana maklumkan secara peribadi — host akan hubungi anda.')}</p>`}
        <a class="btn ghost block" style="margin-top:10px" href="${GV.wa(L('I would like to book again.', 'Saya nak tempah lagi.'))}" target="_blank" rel="noopener">${SH.waIcon('sm')}${L('Book again (direct)', 'Tempah lagi (terus)')}</a>
      </section>`;
    }
    return `<section class="card fade-in" style="text-align:center"><div class="eyebrow">${L('One last thing', 'Satu perkara terakhir')}</div><h2 style="margin-top:4px">${L('How was your stay?', 'Bagaimana penginapan anda?')}</h2>
      <div class="stars" style="margin-top:12px" role="radiogroup" aria-label="${L('Rating', 'Penilaian')}">${[1, 2, 3, 4, 5].map((n) => `<button type="button" data-star="${n}" class="${n <= stars ? 'on' : ''}" role="radio" aria-checked="${n === stars}" aria-label="${n}">${icon('star')}</button>`).join('')}</div>
      <div id="revMore" style="margin-top:12px;text-align:left">${stars ? (stars <= 3 ? `<p class="small muted">${L('Sorry it wasn’t perfect. What could be better? (private, to the host only)', 'Maaf tidak sempurna. Apa yang boleh diperbaiki? (peribadi, kepada host sahaja)')}</p>
        ${SH.chips('fbTopics', [['clean', 'Cleanliness', 'Kebersihan'], ['checkin', 'Check-in', 'Check-in'], ['comfort', 'Comfort', 'Keselesaan'], ['noise', 'Noise', 'Bising'], ['value', 'Value', 'Nilai']].map((x) => ({ v: x[0], label: L(x[1], x[2]) })), [], { multi: true })}
        <textarea class="input" id="revText" rows="3" style="margin-top:10px" placeholder="${L('Tell us more (optional)', 'Ceritakan lagi (pilihan)')}"></textarea>`
        : `<textarea class="input" id="revText" rows="2" placeholder="${L('What did you enjoy? (optional)', 'Apa yang anda suka? (pilihan)')}"></textarea>`)
        + `<button class="btn primary lg block" id="revSend" style="margin-top:12px">${L('Send', 'Hantar')}</button>` : ''}</div></section>`;
  }

  GV.pages.checkout = () => {
    const B = GV.B, ph = GV.phase();
    const head = GV.pageHead(L('Checkout', 'Checkout'), ph === 'after' ? L('Thanks for staying!', 'Terima kasih kerana menginap!') : L('How to check out', 'Cara checkout'), ph === 'after' ? 'thanks' : 'clean');
    if (ph === 'review' || ph === 'pre' || ph === 'arrival' || ph === 'staying') return head + lockedView();
    if (ph === 'checkout') return head + openView();
    const showReview = !GV.needsRefund() || B.refundInfo || B.deposit.state === 'refunded';
    return head + `<div class="section"><div class="notice ok">${icon('checkc')}<div class="small"><b>${L('Checkout received', 'Checkout diterima')}</b>${B.checkoutAt ? SH.fmtStamp(B.checkoutAt) : ''} · ${L('access has ended', 'akses telah tamat')}</div></div></div>
      ${B.deposit.required ? `<div class="section">${refundView()}</div>` : ''}
      ${showReview ? `<div class="section">${reviewView()}</div>` : `<div class="section"><div class="notice neutral">${icon('star')}<div class="small">${L('After sending your refund details you can rate your stay.', 'Selepas hantar maklumat bayaran balik, anda boleh nilai penginapan.')}</div></div></div>`}`;
  };

  GV.binds.checkout = () => {
    const B = GV.B;
    if ($('#lateSend')) {
      document.querySelector('[data-chips=late]').addEventListener('chips', () => { $('#lateSend').disabled = !SH.chipVal(document, 'late'); });
      $('#lateSend').onclick = () => { const v = SH.chipVal(document, 'late'); B.timeReq = { kind: 'late', time: v, state: 'pending', at: new Date(SH.nowMs()).toISOString() }; GV.notifyHost(L(`I’d like to request LATE CHECKOUT at ${SH.fmtTime(v)} on ${SH.fmtDate(B.checkOut)}. Is it possible?`, `Saya ingin minta CHECKOUT LEWAT pada ${SH.fmtTime(v)}, ${SH.fmtDate(B.checkOut)}. Boleh ke?`)); SH.log(B, `Guest requested late checkout ${v}`, `Tetamu minta checkout lewat ${v}`); GV.save(); GV.sync('request', { type: 'late_co', time: v }); SH.toast(L('Request saved — send it in WhatsApp', 'Permintaan disimpan — hantar di WhatsApp'), 'ok'); GV.render(false); };
    }
    $$('[data-mode]').forEach((b) => b.onclick = () => { GV.transport = b.dataset.mode; GV.render(false); });
    if ($('#coSubmit')) {
      keyPhoto = null;
      const upd = () => { const n = $$('[data-cl]:checked').length; $('#clCount').textContent = `${n}/${$$('[data-cl]').length}`; $('#coSubmit').disabled = !(keyPhoto && $('#coAck').checked); };
      $$('[data-cl]').forEach((c) => c.onchange = () => { c.closest('.check').classList.toggle('on', c.checked); upd(); });
      $('#coAck').onchange = (e) => { e.target.closest('.check').classList.toggle('on', e.target.checked); upd(); };
      SH.fileDrop($('#keyDrop'), {}, (f) => { keyPhoto = f; $('#keyDrop').classList.add('has'); $('#keyPrev').innerHTML = SH.previewHTML(f); $('#keyPrev [data-remove]').onclick = () => { keyPhoto = null; $('#keyDrop').classList.remove('has'); $('#keyPrev').innerHTML = ''; upd(); }; upd(); });
      $('#coSubmit').onclick = () => {
        B.stay = 'checkout_submitted'; B.keysReturned = true; B.keyPhoto = keyPhoto.name; B.access = 'revoked'; B.hk = 'pending'; B.checkoutAt = new Date(SH.nowMs()).toISOString();
        if (B.deposit.state === 'verified') B.deposit.state = 'refund_pending';
        SH.log(B, 'Checkout submitted with key-return photo — access revoked', 'Checkout dihantar bersama gambar kunci — akses ditarik balik'); GV.save(); GV.sync('checkout', { file: keyPhoto }); SH.confetti(); GV.render();
      };
    }
    $$('[data-rm]').forEach((b) => b.onclick = () => { refundMethod = b.dataset.rm; refundFile = null; GV.render(false); });
    if ($('#rqDrop')) SH.fileDrop($('#rqDrop'), {}, (f) => { refundFile = f; $('#rqDrop').classList.add('has'); $('#rqPrev').innerHTML = SH.previewHTML(f); $('#rqPrev [data-remove]').onclick = () => { refundFile = null; $('#rqDrop').classList.remove('has'); $('#rqPrev').innerHTML = ''; }; });
    if ($('#rfSubmit')) $('#rfSubmit').onclick = () => {
      let sent = null;
      if (refundMethod === 'qr') {
        if (!refundFile) { SH.toast(L('Please add your DuitNow QR', 'Sila tambah QR DuitNow anda'), 'bad'); $('#rqDrop').focus(); return; }
        B.refundInfo = { method: 'qr', label: 'DuitNow QR · ' + refundFile.name, at: new Date(SH.nowMs()).toISOString() };
        sent = { method: 'qr', file: refundFile };
      } else {
        const bank = SH.chipVal(document, 'bank'), nm = $('#bk_name').value.trim(), no = $('#bk_no').value.replace(/\D/g, '');
        $('[data-f=bk_name]').classList.toggle('invalid', !nm); $('[data-f=bk_no]').classList.toggle('invalid', no.length < 8 || no.length > 17);
        if (!bank || !nm || no.length < 8 || no.length > 17) { SH.toast(L('Please check the bank details', 'Sila semak maklumat bank'), 'bad'); return; }
        B.refundInfo = { method: 'bank', label: `${bank} ••••${no.slice(-4)}`, at: new Date(SH.nowMs()).toISOString() }; // full number NOT kept in the page
        sent = { method: 'bank', bank, name: nm, no }; // live: sent once to the server, which encrypts it
      }
      SH.log(B, `Guest sent refund details (${B.refundInfo.label})`, `Tetamu hantar maklumat bayaran balik (${B.refundInfo.label})`); GV.save(); GV.sync('refund', sent); sent = null; SH.toast(L('Refund details received', 'Maklumat bayaran balik diterima'), 'ok'); GV.render(false);
    };
    $$('[data-star]').forEach((b) => b.onclick = () => { stars = +b.dataset.star; GV.render(false); const r = $('#revMore'); r && r.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
    if ($('#revSend')) $('#revSend').onclick = () => {
      const txt = ($('#revText') || {}).value || '', topics = SH.chipVal(document, 'fbTopics') || [];
      B.review = { stars, text: txt.trim(), topics, at: new Date(SH.nowMs()).toISOString() }; stars = 0;
      SH.log(B, `Guest rated the stay ${B.review.stars}/5`, `Tetamu beri penilaian ${B.review.stars}/5`); GV.save(); GV.sync('review', { stars: B.review.stars, text: B.review.text }); if (B.review.stars >= 4) SH.confetti(); GV.render(false);
    };
  };
})();
