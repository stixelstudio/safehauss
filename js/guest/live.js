/* SafeHauss Journey — Guest app LIVE mode (Phase 2).
   Active only when js/api.js has an API_URL and the page is not opened with ?demo=1.
   The booking comes from the server through the guest's private link; actions are sent to the server.
   Nothing live is written to localStorage, and private access details are fetched only while
   the guest presses & holds (see vaultGuard in base.js). */
(function () {
  const { L, icon, esc, $ } = SH;
  GV.live = !!(SH.api && SH.api.live());
  GV.sync = () => Promise.resolve(); // demo: nothing to send
  GV.consentNote = () => '';
  /* demo key → server key for the private details vault */
  GV.SECRET_MAP = { unit_number: 'unit', mailbox_id: 'mailbox_id', mailbox_pin: 'mailbox_pin', door_pin: 'door_pin', parking_bay: 'bay', wifi_password: 'wifi_pass' };
  if (!GV.live) return;

  SH.save = () => { }; // never keep live booking data in browser storage
  SH.reset = () => { };
  GV.notifyHost = () => SH.toast(L('Host is notified automatically', 'Host dimaklumkan secara automatik'), 'ok');
  GV.consentNote = () => `<br><span class="muted tiny">${L('By continuing you agree that SafeHauss uses these details for this booking only. They are deleted 90 days after checkout.', 'Dengan meneruskan, anda setuju SafeHauss guna maklumat ini untuk tempahan ini sahaja. Ia dipadam 90 hari selepas checkout.')}</span>`;

  const errText = (e) => ({
    AUTH: L('This link is no longer valid. Please ask the host for a new link.', 'Pautan ini tidak sah lagi. Sila minta pautan baharu dari host.'),
    EXPIRED: L('This link has expired.', 'Pautan ini sudah tamat.'),
    RATE: L('Too many tries — please wait a minute.', 'Terlalu banyak cubaan — sila tunggu seminit.'),
    NETWORK: L('No connection — please try again.', 'Tiada sambungan — sila cuba lagi.'),
    LOCKED: SH.t(SH.LOCKED)
  }[e && e.code] || (e && e.message) || L('Something went wrong', 'Ada masalah'));
  GV.errText = errText;

  /* ---------- server → the booking shape the guest pages already use ---------- */
  const REQ_STATE = { open: 'pending', ok: 'approved', no: 'declined', done: 'approved' };
  function depositOf(g) {
    const b = g.booking, p = g.price;
    if (b.channel !== 'direct' || !p || !(p.dep > 0)) return { required: false, amount: 0, state: 'na' };
    let state = { uploaded: 'proof', verified: 'verified' }[b.pay_status] || 'awaiting';
    if (b.refund_status === 'requested') state = 'refund_pending';
    else if (b.refund_status === 'paid' || b.refund_status === 'deducted') state = 'refunded';
    else if (state === 'verified' && ['checked_out', 'closed'].includes(b.status)) state = 'refund_pending';
    return { required: true, amount: p.dep, state };
  }
  GV.fromServer = (g) => {
    const b = g.booking, gu = g.guest, dep = depositOf(g);
    const tr = (g.requests || []).filter((r) => r.type === 'early_ci' || r.type === 'late_co').pop();
    const stay = { checked_in: 'checked_in', checked_out: 'checkout_submitted', closed: 'checked_out' }[b.status] || (gu.registered ? 'ready' : 'booked');
    return {
      live: true, id: b.id, token: 'live', prop: b.prop, unit: b.unit, channel: b.channel, ref: '', status: b.status === 'cancelled' ? 'cancelled' : 'confirmed',
      guest: { full: gu.name, pref: gu.pref_name || gu.name, phone: '' }, adults: b.pax, children: 0,
      checkIn: b.ci_date, checkOut: b.co_date, rent: g.price ? g.price.accom || 0 : 0, fees: { cleaning: 0, ota: 0, late: 0 }, discount: 0, note: '', staff: 'Host',
      deposit: dep,
      reg: { arrival: gu.registered, rules: gu.registered, rulesAt: null, transport: gu.transport || null, eta: gu.eta || '', vehicles: (gu.cars || []).map((c) => ({ driver: '', plate: c.plate, model: c.model, color: c.color })) },
      access: g.access, stay, hk: 'pending', keysReturned: stay === 'checkout_submitted', keyPhoto: null, checkoutAt: g.checked_out_at || null,
      refundInfo: g.refund && g.refund.status !== 'none' ? { method: 'sent', label: L('Sent to host', 'Dihantar kepada host'), at: '' } : null,
      review: b.review_stars ? { stars: b.review_stars, text: '', topics: [], at: '' } : null,
      timeReq: tr ? { kind: tr.type === 'early_ci' ? 'early' : 'late', time: tr.wanted_time, state: REQ_STATE[tr.status] || 'pending', at: tr.created_at } : null,
      payments: [], timeline: []
    };
  };

  GV.refresh = async () => {
    const g = await SH.api.guest('guest.get');
    GV.srv = g;
    GV.B = GV.fromServer(g);
    SH.state = { v: 3, bookings: [GV.B], blocks: [], issues: [], expenses: [], history: [], settings: {}, docs: g.docs || [] };
    return GV.B;
  };

  const upload = (f) => (f && f.file ? SH.api.fileToUpload(f.file) : Promise.resolve(undefined));

  /* send one guest action; on success or failure the booking is re-read from the server */
  GV.sync = async (kind, d = {}) => {
    const B = GV.B;
    let action, body = {};
    try {
      switch (kind) {
        case 'register': {
          const eta = /^\d\d:\d\d$/.test(B.reg.eta || '') ? B.reg.eta : '';
          action = 'guest.register';
          body = { name: B.guest.full, pref_name: B.guest.pref, pax: (B.adults || 0) + (B.children || 0), eta, transport: B.reg.transport || '', consent: true,
            cars: (B.reg.vehicles || []).map((v) => ({ plate: v.plate, model: v.model, color: v.color })) };
          break;
        }
        case 'checkin': action = 'guest.checkin'; break;
        case 'receipt': action = 'guest.receipt'; body = { file: await upload(d.file) }; break;
        case 'request': action = 'guest.request'; body = { type: d.type, wanted_time: d.time || '', detail: d.detail || '', photo: await upload(d.photo) }; break;
        case 'checkout': action = 'guest.checkout'; body = { photo: await upload(d.file) }; break;
        case 'refund':
          action = 'guest.refund';
          body = d.method === 'qr' ? { acc_name: B.guest.full, qr: await upload(d.file) } : { bank_name: d.bank, acc_name: d.name, acc_no: d.no };
          break;
        case 'review': action = 'guest.review'; body = { stars: d.stars, text: d.text || '' }; break;
        default: return;
      }
      await SH.api.guest(action, body);
    } catch (e) {
      SH.toast(errText(e), 'bad');
    }
    try { await GV.refresh(); } catch (e) { /* keep what is on screen */ }
    GV.render(false);
  };

  /* ---------- start-up screens ---------- */
  const screen = (html) => { $('#main').innerHTML = `<div class="section" style="padding-top:40px">${html}</div>`; $('#gNav').innerHTML = ''; };
  GV.boot = async () => {
    $('#demoBar').innerHTML = '';
    const db = $('#demoBtn'); if (db) db.remove();
    $('#langSlot').innerHTML = SH.langToggle();
    $('#fabHelp').innerHTML = SH.waIcon();
    $('#fabHelp').href = SH.wa(SH.PROPS.kj.whatsapp, L('Hi SafeHauss, ', 'Hai SafeHauss, '));
    if (!SH.api.guestToken()) {
      screen(GV.card('', `<div style="text-align:center">${icon('lock', 'xl')}<h2 style="margin-top:8px">${L('Open your personal link', 'Buka pautan peribadi anda')}</h2><p class="small muted" style="margin-top:6px">${L('Please open the SafeHauss link the host sent you on WhatsApp.', 'Sila buka pautan SafeHauss yang host hantar di WhatsApp.')}</p></div>`));
      return false;
    }
    screen(`<p class="small muted" style="text-align:center">${L('Loading your stay…', 'Memuatkan tempahan anda…')}</p>`);
    try { await GV.refresh(); return true; } catch (e) {
      screen(GV.card('', `<div style="text-align:center">${icon('alert', 'xl')}<h2 style="margin-top:8px">${esc(errText(e))}</h2>
        <a class="btn primary" style="margin-top:14px" href="${SH.wa(SH.PROPS.kj.whatsapp, L('Hi SafeHauss, my booking link is not working.', 'Hai SafeHauss, pautan tempahan saya tidak berfungsi.'))}" target="_blank" rel="noopener">${SH.waIcon('sm')}WhatsApp host</a></div>`));
      return false;
    }
  };
})();
