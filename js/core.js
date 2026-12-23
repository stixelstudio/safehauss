/* =========================================================
   SafeHauss Journey V7 — core (state, dates, rules). DEMO ONLY.
   localStorage holds demo state only. It is NOT secure storage
   and NOT a backend. Reset any time from the demo bar.
   ========================================================= */
(function () {
  const SH = window.SH;
  const LS_STATE = 'sh7_state_v4', LS_LANG = 'sh7_lang', LS_CLOCK = 'sh7_clock';

  /* ---------------- language ---------------- */
  SH.lang = localStorage.getItem(LS_LANG) || 'ms';
  SH.t = (o) => o == null ? '' : (typeof o === 'string' || typeof o === 'number') ? String(o) : (o[SH.lang] ?? o.en ?? '');
  SH.L = (en, ms) => SH.lang === 'ms' ? ms : en;
  SH.setLang = (l) => { SH.lang = l; localStorage.setItem(LS_LANG, l); document.documentElement.lang = l === 'ms' ? 'ms' : 'en'; document.dispatchEvent(new CustomEvent('sh:lang')); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-lang]'); if (b) SH.setLang(b.dataset.lang); });
  document.documentElement.lang = SH.lang === 'ms' ? 'ms' : 'en';

  /* ---------------- Malaysia time + demo clock ----------------
     Both homes are UTC+8 (Asia/Kuala_Lumpur, Asia/Kuching), no DST.
     The demo clock is an offset so testers can "time-travel". */
  const MY = 8 * 3600e3;
  const pad = (n) => String(n).padStart(2, '0');
  SH.clockOffset = +(localStorage.getItem(LS_CLOCK) || 0);
  SH.nowMs = () => Date.now() + SH.clockOffset;
  SH.setClock = (targetMs) => { SH.clockOffset = targetMs == null ? 0 : targetMs - Date.now(); localStorage.setItem(LS_CLOCK, String(SH.clockOffset)); document.dispatchEvent(new CustomEvent('sh:clock')); };
  SH.myParts = (ms = SH.nowMs()) => { const d = new Date(ms + MY); return { y: d.getUTCFullYear(), m: d.getUTCMonth() + 1, d: d.getUTCDate(), h: d.getUTCHours(), min: d.getUTCMinutes(), dow: d.getUTCDay() }; };
  SH.myToday = () => { const p = SH.myParts(); return `${p.y}-${pad(p.m)}-${pad(p.d)}`; };
  SH.myTime = (iso, hhmm = '00:00') => { const [y, m, d] = iso.split('-').map(Number); const [h, mi] = hhmm.split(':').map(Number); return Date.UTC(y, m - 1, d, h, mi) - MY; };
  SH.fmtTime = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); const ap = h < 12 ? SH.L('AM', 'pagi') : h < 19 ? SH.L('PM', 'ptg') : SH.L('PM', 'mlm'); const hh = h % 12 || 12; return `${hh}:${pad(m)} ${ap}`; };
  SH.fmtStamp = (iso) => { const ms = new Date(iso).getTime(), p = SH.myParts(ms); return `${SH.fmtDate(`${p.y}-${pad(p.m)}-${pad(p.d)}`)}, ${SH.fmtTime(`${pad(p.h)}:${pad(p.min)}`)}`; };
  SH.fmtNow = () => { const p = SH.myParts(); return `${SH.fmtDate(SH.myToday())}, ${SH.fmtTime(`${pad(p.h)}:${pad(p.min)}`)}`; };

  /* ---------------- dates & money (calendar dates as local Date objects) ---------------- */
  SH.iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  SH.parse = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
  SH.today = () => SH.parse(SH.myToday());
  SH.addDays = (d, n) => { const x = new Date(d); x.setDate(x.getDate() + n); return x; };
  SH.addIso = (s, n) => SH.iso(SH.addDays(SH.parse(s), n));
  SH.nights = (a, b) => Math.round((SH.parse(b) - SH.parse(a)) / 864e5);
  SH.fmtDate = (s, opt = {}) => SH.parse(s).toLocaleDateString(SH.lang === 'ms' ? 'ms-MY' : 'en-GB', { weekday: opt.wd === false ? undefined : 'short', day: 'numeric', month: opt.long ? 'long' : 'short', ...(opt.y ? { year: 'numeric' } : {}) });
  SH.fmtMonth = (y, m) => new Date(y, m - 1, 1).toLocaleDateString(SH.lang === 'ms' ? 'ms-MY' : 'en-GB', { month: 'long', year: 'numeric' });
  SH.rm = (n) => 'RM' + Number(n || 0).toLocaleString('en-MY', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  SH.isWeekend = (d) => d.getDay() === 5 || d.getDay() === 6; // Fri/Sat nights
  SH.relDay = (iso) => { const n = SH.nights(SH.myToday(), iso); return n === 0 ? SH.L('Today', 'Hari ini') : n === 1 ? SH.L('Tomorrow', 'Esok') : n === -1 ? SH.L('Yesterday', 'Semalam') : n > 0 ? SH.L(`in ${n} days`, `${n} hari lagi`) : SH.L(`${-n} days ago`, `${-n} hari lepas`); };

  /* ---------------- seed demo data (FICTIONAL) ---------------- */
  function seed() {
    const T = SH.today(), D = (n) => SH.iso(SH.addDays(T, n));
    const at = (n, hh = '10:00') => new Date(SH.myTime(D(n), hh)).toISOString();
    const tl = (n, en, ms) => ({ at: at(n), en, ms });
    const base = (o) => Object.assign({
      status: 'confirmed', children: 0, fees: { cleaning: 0, ota: 0, late: 0 }, discount: 0, note: '', staff: 'Host',
      reg: { arrival: false, rules: false, rulesAt: null, transport: null, vehicles: [], eta: '' },
      access: 'locked', stay: 'booked', hk: 'ready', keysReturned: false, keyPhoto: null, refundInfo: null, review: null, timeReq: null,
      payments: [], timeline: []
    }, o);
    const bookings = [
      base({ id: 'SH-KJ2-001', token: 'demo-aina-7f3k', prop: 'kj', unit: 'kj', guest: { full: 'Nur Aina binti Rahman', pref: 'Aina', phone: '+60 12-000 0001 (demo)' }, adults: 2, children: 2, checkIn: D(5), checkOut: D(7), channel: 'direct', ref: 'WA-DIRECT', rent: 460,
        deposit: { required: true, amount: 100, state: 'awaiting' }, reg: { arrival: true, rules: false, transport: 'car', eta: '16:30', vehicles: [{ driver: 'Nur Aina', plate: 'VDM 1234', model: 'Perodua Alza', color: 'white' }] },
        payments: [{ type: 'rent', amt: 460, ref: 'DEMO-TRX-1001', verified: true, date: D(-4), method: 'DuitNow' }],
        timeline: [tl(-4, 'Booking confirmed (direct)', 'Tempahan disahkan (terus)'), tl(-1, 'Guest added arrival & vehicle details', 'Tetamu isi maklumat ketibaan & kenderaan')] }),
      base({ id: 'SH-KJ2-002', token: 'demo-daniel-2m9q', prop: 'kj', unit: 'kj', guest: { full: 'Daniel Tan Wei Ming', pref: 'Daniel', phone: '+60 12-000 0002 (demo)' }, adults: 4, children: 0, checkIn: D(12), checkOut: D(14), channel: 'direct', ref: 'WA-DIRECT', rent: 460,
        deposit: { required: true, amount: 100, state: 'proof', proofName: 'deposit-receipt-demo.jpg' }, reg: { arrival: true, rules: true, rulesAt: at(-1), transport: 'car', eta: '18:00', vehicles: [{ driver: 'Daniel Tan', plate: 'WXY 8821', model: 'Honda City', color: 'grey' }, { driver: 'Jason Lim', plate: 'BMK 552', model: 'Proton X50', color: 'red' }] },
        parkingApproval: 'pending', timeline: [tl(-6, 'Booking confirmed', 'Tempahan disahkan'), tl(-1, 'Deposit proof uploaded — awaiting verification', 'Bukti deposit dimuat naik — menunggu pengesahan'), tl(-1, '2nd car declared — overnight visitor parking approval needed', 'Kereta ke-2 diisytihar — perlu kelulusan parking visitor')] }),
      base({ id: 'SH-KK-003', token: 'demo-hana-4p8z', prop: 'kk', unit: 'entire', guest: { full: 'Siti Hana binti Yusof', pref: 'Hana', phone: '+60 12-000 0003 (demo)' }, adults: 5, children: 1, checkIn: D(0), checkOut: D(2), channel: 'direct', ref: 'WA-DIRECT', rent: 660,
        deposit: { required: true, amount: 100, state: 'verified' }, reg: { arrival: true, rules: true, rulesAt: at(-2), transport: 'car', eta: '15:30', vehicles: [{ driver: 'Siti Hana', plate: 'SAB 7788 A', model: 'Toyota Vios', color: 'silver' }] },
        access: 'approved', stay: 'ready', payments: [{ type: 'rent', amt: 660, ref: 'DEMO-TRX-1003', verified: true, date: D(-9), method: 'DuitNow' }, { type: 'deposit', amt: 100, ref: 'DEMO-TRX-1004', verified: true, date: D(-2), method: 'DuitNow' }],
        timeline: [tl(-9, 'Booking confirmed', 'Tempahan disahkan'), tl(-2, 'Registration complete', 'Pendaftaran lengkap'), tl(-2, 'Deposit verified by host', 'Deposit disahkan host'), tl(-1, 'Access approved (releases 3 PM)', 'Akses diluluskan (dibuka 3 PTG)')] }),
      base({ id: 'SH-KK-004', token: 'demo-alex-9d1r', prop: 'kk', unit: 'room1', guest: { full: 'Alex Lee', pref: 'Alex', phone: '+60 12-000 0004 (demo)' }, adults: 2, children: 0, checkIn: D(4), checkOut: D(6), channel: 'airbnb', ref: 'HM-DEMO-AB12', rent: 260, fees: { cleaning: 0, ota: 39, late: 0 },
        deposit: { required: true, amount: 100, state: 'awaiting' }, reg: { arrival: true, rules: true, rulesAt: at(-1), transport: 'ehailing', eta: '20:00', vehicles: [] },
        timeline: [tl(-3, 'Airbnb reservation imported (simulated)', 'Tempahan Airbnb diimport (simulasi)')] }),
      base({ id: 'SH-KK-005', token: 'demo-farah-5x2c', prop: 'kk', unit: 'room2', guest: { full: 'Farah Izzati', pref: 'Farah', phone: '+60 12-000 0005 (demo)' }, adults: 3, children: 1, checkIn: D(-2), checkOut: D(0), channel: 'direct', ref: 'WA-DIRECT', rent: 470,
        deposit: { required: true, amount: 100, state: 'refund_pending' }, reg: { arrival: true, rules: true, rulesAt: at(-5), transport: 'car', eta: '15:00', vehicles: [{ driver: 'Farah', plate: 'SA 1122 B', model: 'Perodua Myvi', color: 'blue' }] },
        access: 'revoked', stay: 'checkout_submitted', hk: 'cleaning', keysReturned: true, checkoutAt: at(0, '10:20'), payments: [{ type: 'rent', amt: 470, ref: 'DEMO-TRX-1005', verified: true, date: D(-10), method: 'DuitNow' }, { type: 'deposit', amt: 100, ref: 'DEMO-TRX-1006', verified: true, date: D(-4), method: 'DuitNow' }],
        timeline: [tl(-10, 'Booking confirmed', 'Tempahan disahkan'), tl(-2, 'Checked in', 'Daftar masuk'), tl(0, 'Checkout submitted with key-return photo', 'Checkout dihantar bersama gambar kunci')] }),
      base({ id: 'SH-KK-006', token: 'demo-marcus-8h6t', prop: 'kk', unit: 'entire', guest: { full: 'Marcus Wong', pref: 'Marcus', phone: '+60 12-000 0006 (demo)' }, adults: 6, children: 0, checkIn: D(5), checkOut: D(6), channel: 'agoda', ref: 'AG-DEMO-5521', rent: 340, fees: { cleaning: 0, ota: 51, late: 0 },
        deposit: { required: false, amount: 0, state: 'na' }, status: 'conflict',
        timeline: [tl(0, 'Agoda reservation imported (simulated) — overlaps Room 1 (SH-KK-004)', 'Tempahan Agoda diimport (simulasi) — bertindih Room 1 (SH-KK-004)')] }),
      base({ id: 'SH-KJ2-000', token: 'demo-past-1a1a', prop: 'kj', unit: 'kj', guest: { full: 'Hakim Zulkifli', pref: 'Hakim', phone: '+60 12-000 0007 (demo)' }, adults: 4, children: 1, checkIn: D(-6), checkOut: D(-4), channel: 'direct', ref: 'WA-DIRECT', rent: 440,
        deposit: { required: true, amount: 100, state: 'refunded', refundRef: 'DEMO-RF-0991' }, reg: { arrival: true, rules: true, transport: 'car', vehicles: [{ driver: 'Hakim', plate: 'BKL 909', model: 'Proton Saga', color: 'white' }] },
        access: 'expired', stay: 'checked_out', hk: 'inspected', keysReturned: true, refundInfo: { method: 'qr', label: 'DuitNow QR', at: at(-4, '12:00') },
        payments: [{ type: 'rent', amt: 440, ref: 'DEMO-TRX-0990', verified: true, date: D(-12), method: 'DuitNow' }, { type: 'deposit', amt: 100, ref: 'DEMO-TRX-0991', verified: true, date: D(-8), method: 'DuitNow' }, { type: 'refund', amt: -100, ref: 'DEMO-RF-0991', verified: true, date: D(-3), method: 'DuitNow' }],
        timeline: [tl(-4, 'Checked out', 'Checkout'), tl(-3, 'Deposit refunded RM100', 'Deposit dipulangkan RM100')] }),
      base({ id: 'SH-KJ2-008', token: 'demo-irfan-3k7w', prop: 'kj', unit: 'kj', guest: { full: 'Irfan Hakimi', pref: 'Irfan', phone: '+60 12-000 0008 (demo)' }, adults: 3, children: 1, checkIn: D(19), checkOut: D(21), channel: 'direct', ref: 'WA-DIRECT', rent: 460,
        deposit: { required: true, amount: 100, state: 'awaiting' },
        timeline: [tl(-1, 'Booking confirmed (direct)', 'Tempahan disahkan (terus)')] }),
      base({ id: 'SH-KK-009', token: 'demo-mei-6t2p', prop: 'kk', unit: 'room2', guest: { full: 'Lim Mei Ling', pref: 'Mei', phone: '+60 12-000 0009 (demo)' }, adults: 2, children: 1, checkIn: D(8), checkOut: D(10), channel: 'booking', ref: 'BK-DEMO-7781', rent: 470, fees: { cleaning: 0, ota: 70, late: 0 },
        deposit: { required: false, amount: 0, state: 'na' },
        timeline: [tl(-2, 'Booking.com reservation imported (simulated)', 'Tempahan Booking.com diimport (simulasi)')] })
    ];
    // fictional monthly history for the trend chart (6 previous months)
    const history = [];
    const demoRev = [[2100, 3900], [2600, 4300], [1900, 3600], [2800, 4800], [3100, 5200], [2500, 4600]];
    const demoNights = [[9, 24], [11, 27], [8, 22], [12, 29], [13, 31], [10, 28]];
    for (let i = 6; i >= 1; i--) {
      const d = new Date(T.getFullYear(), T.getMonth() - i, 1), k = 6 - i;
      history.push({ m: `${d.getFullYear()}-${pad(d.getMonth() + 1)}`, rev: { kj: demoRev[k][0], kk: demoRev[k][1] }, nights: { kj: demoNights[k][0], kk: demoNights[k][1] }, exp: { kj: Math.round(demoRev[k][0] * .22), kk: Math.round(demoRev[k][1] * .24) } });
    }
    return {
      v: 3, bookings, history,
      expenses: [
        { id: 'EX-1', date: D(-9), prop: 'kj', cat: 'cleaning', amt: 240, note: '' }, { id: 'EX-2', date: D(-8), prop: 'kj', cat: 'laundry', amt: 120, note: '' },
        { id: 'EX-3', date: D(-5), prop: 'kk', cat: 'cleaning', amt: 360, note: '' }, { id: 'EX-4', date: D(-3), prop: 'kk', cat: 'laundry', amt: 180, note: '' },
        { id: 'EX-5', date: D(-2), prop: 'kk', cat: 'utility', amt: 95, note: 'Electricity (demo)' }
      ],
      issues: [{ id: 'ISS-01', prop: 'kk', unit: 'room2', en: 'Kitchenette tap dripping (reported at inspection)', ms: 'Paip kitchenette menitis (dilapor semasa pemeriksaan)', sev: 'warn', open: true, cat: 'repair', at: at(0, '12:00') }],
      blocks: [],
      settings: { depositKJ: 100, depositKK: 100, rateKJ: null }
    };
  }

  /* ---------------- state store ---------------- */
  SH.load = () => { try { const s = JSON.parse(localStorage.getItem(LS_STATE)); if (s && s.v === 3) return s; } catch (e) { } const s = seed(); localStorage.setItem(LS_STATE, JSON.stringify(s)); return s; };
  SH.state = SH.load();
  SH.save = () => { try { localStorage.setItem(LS_STATE, JSON.stringify(SH.state)); } catch (e) { SH.toast && SH.toast(SH.L('Demo storage full — images not kept', 'Storan demo penuh — gambar tidak disimpan'), 'warn'); } };
  SH.reset = () => { localStorage.removeItem(LS_STATE); localStorage.removeItem(LS_CLOCK); SH.clockOffset = 0; SH.state = SH.load(); SH.toast(SH.L('Demo data reset', 'Data demo diset semula'), 'ok'); document.dispatchEvent(new CustomEvent('sh:state')); };
  SH.byId = (id) => SH.state.bookings.find((b) => b.id === id || b.token === id);
  SH.log = (b, en, ms) => { b.timeline.push({ at: new Date(SH.nowMs()).toISOString(), en, ms }); };
  SH.prop = (b) => SH.PROPS[b.prop];
  SH.unit = (b) => SH.PROPS[b.prop].units[b.unit];
  SH.unitLabel = (b) => SH.t(SH.unit(b).label);
  SH.guests = (b) => (b.adults || 0) + (b.children || 0);
  SH.total = (b) => (+b.rent || 0) + (+b.fees.cleaning || 0) + (+b.fees.late || 0) - (+b.discount || 0);
  SH.net = (b) => SH.total(b) - (+b.fees.ota || 0);
  SH.active = (b) => b.status !== 'cancelled';

  /* inventory rule for dual-key KK: Room 1 blocks R1+Entire, Room 2 blocks R2+Entire, Entire blocks all */
  SH.blocks = (unit) => unit === 'entire' ? ['room1', 'room2', 'entire'] : unit === 'room1' ? ['room1', 'entire'] : unit === 'room2' ? ['room2', 'entire'] : ['kj'];
  SH.overlap = (a1, a2, b1, b2) => a1 < b2 && b1 < a2;
  SH.conflicts = (cand, ignoreId) => SH.state.bookings.filter((b) => b.id !== ignoreId && SH.active(b) && b.prop === cand.prop &&
    SH.blocks(cand.unit).includes(b.unit) && SH.overlap(cand.checkIn, cand.checkOut, b.checkIn, b.checkOut))
    .concat((SH.state.blocks || []).filter((x) => x.prop === cand.prop && SH.blocks(cand.unit).includes(x.unit) && SH.overlap(cand.checkIn, cand.checkOut, x.from, x.to)).map((x) => ({ id: x.id, block: true, prop: x.prop, guest: { pref: SH.L('Blocked', 'Disekat') }, checkIn: x.from, checkOut: x.to, unit: x.unit })));
  /* busy nights (Set of ISO dates) for a property/unit — used by the tap date picker */
  SH.busyNights = (prop, unit, ignoreId) => {
    const s = new Set();
    SH.state.bookings.filter((b) => b.id !== ignoreId && SH.active(b) && b.prop === prop && SH.blocks(unit).includes(b.unit)).forEach((b) => { for (let d = b.checkIn; d < b.checkOut; d = SH.addIso(d, 1)) s.add(d); });
    (SH.state.blocks || []).filter((x) => x.prop === prop && SH.blocks(unit).includes(x.unit)).forEach((x) => { for (let d = x.from; d < x.to; d = SH.addIso(d, 1)) s.add(d); });
    return s;
  };

  /* ---------------- time-aware stay rules ---------------- */
  SH.times = (b) => ({ ci: SH.myTime(b.checkIn, '15:00'), co: SH.myTime(b.checkOut, '11:00'), coOpen: SH.myTime(b.checkOut, '06:00'), exp: SH.myTime(b.checkOut, '23:00') });
  /* effective access: live as soon as the host verifies/approves (no 3 PM wait);
     hidden again at 11 PM on checkout day, or straight away on checkout / host revoke */
  SH.accessNow = (b) => {
    const now = SH.nowMs(), T = SH.times(b);
    if (['approved', 'scheduled'].includes(b.access) && now >= T.exp) return 'expired';
    if (b.access === 'scheduled') return 'approved'; // legacy state from older demo data
    return b.access;
  };
  SH.checkoutOpen = (b) => SH.nowMs() >= SH.times(b).coOpen || ['checkout_submitted', 'checked_out'].includes(b.stay);
  SH.refundDeadline = (b) => SH.addIso(b.checkOut, SH.prop(b).refundDays || 3);
  SH.depositOk = (b) => !b.deposit.required || ['verified', 'refund_pending', 'refunded'].includes(b.deposit.state);
  SH.regComplete = (b) => b.reg.arrival && b.reg.rules && (!b.deposit.required || !['awaiting', 'rejected'].includes(b.deposit.state));

  /* journey (host-facing milestones) */
  SH.journey = (b) => {
    const reg = b.reg.arrival && b.reg.rules;
    const done = {
      booked: true,
      ready: reg && SH.depositOk(b),
      access: ['approved', 'revoked', 'expired'].includes(SH.accessNow(b)) || ['checked_in', 'checkout_submitted', 'checked_out'].includes(b.stay),
      out: ['checkout_submitted', 'checked_out'].includes(b.stay),
      settled: b.deposit.required ? b.deposit.state === 'refunded' : null
    };
    const ms = SH.JOURNEY.filter((m) => !(m.k === 'settled' && done.settled === null));
    const cur = ms.findIndex((m) => !done[m.k]);
    return { ms, done, cur: cur === -1 ? ms.length : cur, regPct: (b.reg.arrival ? 50 : 0) + (b.reg.arrival && b.reg.rules ? 50 : 0) };
  };

  /* shared label sets */
  SH.EXP_CATS = { cleaning: { en: 'Cleaning', ms: 'Pembersihan', ic: 'broom' }, laundry: { en: 'Laundry', ms: 'Dobi', ic: 'sparkle' }, utility: { en: 'Utilities', ms: 'Utiliti', ic: 'bulb' }, repair: { en: 'Repair', ms: 'Baiki', ic: 'tool' }, supplies: { en: 'Supplies', ms: 'Bekalan', ic: 'cook' }, other: { en: 'Other', ms: 'Lain-lain', ic: 'list' } };
  SH.ISSUE_CATS = { repair: { en: 'Something broken', ms: 'Barang rosak', ic: 'tool' }, clean: { en: 'Cleanliness', ms: 'Kebersihan', ic: 'broom' }, access: { en: 'Access / card', ms: 'Akses / kad', ic: 'key' }, noise: { en: 'Noise', ms: 'Bising', ic: 'moon' }, other: { en: 'Other', ms: 'Lain-lain', ic: 'help' } };
  SH.STAY_STAGES = { booked: { en: 'Booked', ms: 'Ditempah' }, ready: { en: 'Ready for arrival', ms: 'Sedia untuk tiba' }, checked_in: { en: 'Checked in', ms: 'Sudah masuk' }, checkout_submitted: { en: 'Checkout submitted', ms: 'Checkout dihantar' }, checked_out: { en: 'Checked out (verified)', ms: 'Checkout (disahkan)' } };
  SH.HK = { ready: { cls: 'ok', en: 'Ready', ms: 'Sedia' }, pending: { cls: 'warn', en: 'Needs cleaning', ms: 'Perlu dibersihkan' }, cleaning: { cls: 'info', en: 'Cleaning', ms: 'Sedang dibersihkan' }, inspected: { cls: 'ok', en: 'Inspected', ms: 'Diperiksa' } };
  SH.BANKS = ['Maybank', 'CIMB', 'Public Bank', 'RHB', 'Hong Leong', 'Bank Islam', 'AmBank', 'BSN', 'Bank Rakyat', 'Affin'];
  SH.COLORS = [['white', '#FFFFFF', 'White', 'Putih'], ['black', '#1F1F1F', 'Black', 'Hitam'], ['silver', '#C8CCD0', 'Silver', 'Perak'], ['grey', '#7D8288', 'Grey', 'Kelabu'], ['red', '#C0392B', 'Red', 'Merah'], ['blue', '#2C5DA8', 'Blue', 'Biru'], ['brown', '#7B5B43', 'Brown', 'Coklat'], ['other', 'linear-gradient(135deg,#f6d365,#a1c4fd)', 'Other', 'Lain']];
  SH.colorName = (k) => { const c = SH.COLORS.find((x) => x[0] === k); return c ? SH.L(c[2], c[3]) : (k || '—'); };
  SH.CAR_MODELS = ['Perodua Myvi', 'Perodua Axia', 'Perodua Bezza', 'Perodua Alza', 'Perodua Aruz', 'Perodua Ativa', 'Proton Saga', 'Proton Persona', 'Proton X50', 'Proton X70', 'Proton S70', 'Honda City', 'Honda Civic', 'Honda HR-V', 'Toyota Vios', 'Toyota Yaris', 'Toyota Veloz', 'Mazda CX-5', 'Nissan Almera'];
})();
