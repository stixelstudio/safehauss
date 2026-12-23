/* SafeHauss Journey V7 — Host workspace: shared helpers, task engine, shell, router (DEMO)
   Task-first. All data fictional & stored in this browser only (localStorage).
   No real payments, bookings, messages or access codes. */
(function () {
  const SH = window.SH, { $, $$, esc, icon } = SH;
  const H = window.HV = { views: {}, after: {}, s: { route: 'home', param: '', bf: { tab: 'all', prop: 'all', q: '' }, payTab: 'queue', docSel: { k: 'quote', id: 'SH-KK-003', prop: 'kk' }, tsel: { id: 'SH-KK-003', k: 'confirmed' }, tplLang: SH.lang, nb: null, opsTab: 'today', bkTab: 'sum', calView: '14', calSel: null } };
  const L = (en, ms) => SH.L(en, ms);
  const save = () => SH.save();

  /* ---------- settings defaults (configurable, demo) ---------- */
  function ensureSettings() {
    const s = SH.state.settings;
    s.hours = s.hours || { in: '15:00', out: '11:00', accessExpiry: '23:00' };
    s.deposits = s.deposits || { kj: s.depositKJ ?? 100, kk: s.depositKK ?? 100 };
    s.rates = s.rates || JSON.parse(JSON.stringify(SH.RATES));
    s.otaRates = s.otaRates || JSON.parse(JSON.stringify(SH.OTA_RATES));
    if (s.rates.kj && s.rates.kj.kj && s.rates.kj.kj.wd == null && s.rates.kj.kj.we == null) s.rates.kj.kj = { ...SH.RATES.kj.kj };
    SH.state.priceAudit = SH.state.priceAudit || [];
    s.channelDeposit = s.channelDeposit || { direct: true, airbnb: true, agoda: false, booking: true };
    if (!s.depDef2) { Object.assign(s.channelDeposit, { direct: true, airbnb: true, booking: true }); s.depDef2 = true; } // Dec 2026: Airbnb & Booking.com guests pay the RM100 deposit by QR
    s.lateFeeHint = s.lateFeeHint ?? 30;
    SH.state.blocks = SH.state.blocks || [];
  }
  ensureSettings();

  const STAY = {
    booked: { cls: 'neutral', en: 'Booked', ms: 'Ditempah' }, ready: { cls: 'info', en: 'Ready for arrival', ms: 'Sedia untuk ketibaan' },
    checked_in: { cls: 'ok', en: 'In-house', ms: 'Sedang menginap' }, checkout_submitted: { cls: 'warn', en: 'Checkout submitted', ms: 'Checkout dihantar' },
    checked_out: { cls: 'neutral', en: 'Checked out', ms: 'Sudah checkout' }
  };
  const HK = SH.HK;
  const NAV = [
    { k: 'home', ic: 'grid', en: 'Dashboard', ms: 'Papan utama' },
    { k: 'bookings', ic: 'calendar', en: 'Bookings & calendar', ms: 'Tempahan & kalendar' },
    { k: 'new', ic: 'plus', en: 'New booking', ms: 'Tempahan baru' },
    { k: 'ops', ic: 'broom', en: 'Operations', ms: 'Operasi' },
    { k: 'payments', ic: 'wallet', en: 'Payments & refunds', ms: 'Bayaran & refund' },
    { k: 'sales', ic: 'chart', en: 'Sales & expenses', ms: 'Jualan & belanja' },
    { k: 'docs', ic: 'file', en: 'Documents', ms: 'Dokumen' },
    { k: 'templates', ic: 'chat', en: 'Message templates', ms: 'Templat mesej' },
    { k: 'settings', ic: 'settings', en: 'Settings', ms: 'Tetapan' }
  ];
  const T = (o) => SH.t(o);
  const today = () => SH.iso(SH.today());
  const live = () => SH.state.bookings.filter((b) => b.status !== 'cancelled');
  const chan = (b) => T(SH.CHANNELS[b.channel]);
  const isOTA = (b) => b.channel !== 'direct';
  const guestLink = (b) => (H.isLive ? '' : new URL('guest.html?' + (SH.API_URL ? 'demo=1&' : '') + 'b=' + b.token, location.href).href);
  const thumb = (b) => SH.unit(b).hero || SH.prop(b).hero;
  const dates = (b) => `${SH.fmtDate(b.checkIn)} → ${SH.fmtDate(b.checkOut)} · ${SH.nights(b.checkIn, b.checkOut)} ${L('nt', 'mlm')}`;
  const payOk = (b) => !b.deposit.required || ['verified', 'refund_pending', 'refunded'].includes(b.deposit.state);
  const rentState = (b) => isOTA(b) ? 'platform' : b.payments.some((p) => p.type === 'rent' && p.verified) ? 'verified' : 'awaiting';
  const rentChip = (b) => ({ platform: SH.chip('neutral', L('Rent paid via platform', 'Sewa dibayar melalui platform')), verified: SH.chip('ok', L('Rent verified', 'Sewa disahkan')), awaiting: SH.chip('warn', L('Rent awaiting', 'Sewa menunggu')) })[rentState(b)];
  const statusChip = (b) => b.status === 'cancelled' ? SH.chip('neutral', L('Cancelled', 'Dibatalkan')) : SH.conflicts(b, b.id).length ? SH.chip('bad', L('Conflict', 'Bertindih')) : '';
  const stayChip = (b) => SH.chip(STAY[b.stay].cls, T(STAY[b.stay]));
  const income = (b) => (b.rent || 0) - (b.discount || 0) + (b.fees.late || 0) + (b.fees.cleaning || 0);
  const propShort = (p) => p === 'kj' ? 'Kajang 2' : 'Sutera Bay';
  const card = (h, inner, cls = '') => `<section class="card ${cls}">${h ? `<div class="card-h">${h}</div>` : ''}${inner}</section>`;
  const h3 = (ic, txt, extra = '') => `<h2 class="h3">${icon(ic)}${txt}</h2>${extra}`;
  const empty = (txt) => `<div class="notice neutral">${icon('checkc')}<div>${txt}</div></div>`;

  const isLiveAccess = (b) => ['approved'].includes(SH.accessNow(b));

  /* ---------- task engine: what needs the host now ---------- */
  function tasks() {
    const out = [], td = today(), soon = SH.iso(SH.addDays(SH.today(), 3));
    live().forEach((b) => {
      const nm = `${esc(b.guest.pref)} · ${b.id}`;
      const c = SH.conflicts(b, b.id).filter((x) => !x.block);
      if (c.length && !c.some((x) => x.id < b.id)) out.push({ sev: 0, cls: 'bad', ic: 'alert', b, t: L(`Inventory conflict with ${c.map((x) => x.id).join(', ')}`, `Konflik inventori dengan ${c.map((x) => x.id).join(', ')}`), s: nm, act: L('Resolve', 'Selesaikan') });
      if (b.deposit.state === 'proof') out.push({ sev: 1, cls: 'warn', ic: 'receipt', b, t: L('Verify deposit proof', 'Sahkan bukti deposit'), s: nm, act: L('Verify', 'Semak'), tab: 'pay' });
      if (b.deposit.state === 'refund_pending') {
        const dl = SH.refundDeadline(b), late = td > dl;
        out.push({ sev: late ? 0 : 2, cls: late ? 'bad' : 'info', ic: 'wallet', b, t: late ? L(`Refund overdue (was due ${SH.fmtDate(dl)})`, `Refund lewat (tarikh akhir ${SH.fmtDate(dl)})`) : L(`Refund deposit by ${SH.fmtDate(dl)}`, `Pulangkan deposit sebelum ${SH.fmtDate(dl)}`), s: nm + (b.refundInfo ? ' · ' + esc(b.refundInfo.label) : ' · ' + L('waiting for guest refund QR', 'menunggu QR refund tetamu')), act: L('Refund', 'Refund'), tab: 'pay' });
      }
      if (b.stay === 'checkout_submitted') out.push({ sev: 1, cls: 'warn', ic: 'broom', b, t: L('Confirm key return & inspect unit', 'Sahkan pemulangan kunci & periksa unit'), s: nm, act: L('Inspect', 'Periksa'), tab: 'stay' });
      if (b.parkingApproval === 'pending') out.push({ sev: 2, cls: 'warn', ic: 'parking', b, t: L('Extra car — visitor parking approval', 'Kereta tambahan — kelulusan parking visitor'), s: nm, act: L('Review', 'Semak'), tab: 'sum' });
      if (b.timeReq && b.timeReq.state === 'pending') out.push({ sev: 2, cls: 'warn', ic: 'clock', b, t: b.timeReq.kind === 'early' ? L(`Early check-in request ${SH.fmtTime(b.timeReq.time)}`, `Permintaan masuk awal ${SH.fmtTime(b.timeReq.time)}`) : L(`Late checkout request ${SH.fmtTime(b.timeReq.time)}`, `Permintaan keluar lewat ${SH.fmtTime(b.timeReq.time)}`), s: nm, act: L('Decide', 'Putuskan'), tab: 'stay' });
      if (b.review && b.review.stars <= 3 && !b.review.handled) out.push({ sev: 2, cls: 'warn', ic: 'star', b, t: L(`Private feedback ${b.review.stars}★ — follow up`, `Maklum balas peribadi ${b.review.stars}★ — hubungi tetamu`), s: nm, act: L('Open', 'Buka'), tab: 'log' });
      if (b.checkIn >= td && b.checkIn <= soon && b.access === 'locked' && b.stay !== 'checked_out') {
        const ready = SH.regComplete(b) && payOk(b);
        out.push({ sev: ready ? 1 : 2, cls: 'warn', ic: ready ? 'key' : 'clipboard', b, t: ready ? L('Ready — approve check-in access', 'Sedia — luluskan akses check-in') : L('Arriving soon — registration / deposit incomplete', 'Tiba tidak lama lagi — pendaftaran / deposit belum lengkap'), s: nm + ' · ' + SH.fmtDate(b.checkIn), act: ready ? L('Approve', 'Lulus') : L('Remind', 'Ingatkan'), tab: ready ? 'acc' : 'sum' });
      }
    });
    SH.state.issues.filter((i) => i.open).forEach((i) => out.push({ sev: 2, cls: i.sev === 'bad' ? 'bad' : 'warn', ic: 'tool', issue: i, t: T(i), s: `${propShort(i.prop)} · ${T(SH.PROPS[i.prop].units[i.unit].label)}`, act: L('Open', 'Buka') }));
    return out.sort((a, b) => a.sev - b.sev);
  }
  const taskRow = (x) => `<div class="task"><span class="ico-bubble ${x.cls === 'bad' ? 'blush' : x.cls === 'info' ? 'sky' : 'gold'}">${icon(x.ic)}</span><div class="grow"><div style="font-weight:700">${x.t}</div><div class="tiny muted trunc">${x.s}</div></div><button class="btn ${x.cls === 'bad' ? 'danger' : 'soft'} sm" ${x.b ? `data-open="${x.b.id}" ${x.tab ? `data-tab="${x.tab}"` : ''}` : 'data-go="ops/issues"'}>${x.act}</button></div>`;
  const badge = (k) => {
    if (k === 'payments') return live().filter((b) => ['proof', 'refund_pending'].includes(b.deposit.state)).length;
    if (k === 'ops') return tasks().filter((x) => x.issue || ['broom', 'parking', 'clock', 'key'].includes(x.ic)).length;
    if (k === 'bookings') return live().filter((b) => SH.conflicts(b, b.id).some((x) => !x.block)).length;
    return 0;
  };

  /* ---------- reusable booking row ---------- */
  const nextTask = (b) => tasks().find((x) => x.b && x.b.id === b.id);
  const bkRow = (b, extra = '', o = {}) => { const nx = o.act === false ? null : nextTask(b); return `<div class="bk-card${nx ? ' has-act' : ''}"><div class="bk-row" role="button" tabindex="0" data-open="${b.id}">
      ${SH.pic(thumb(b), { cls: 'thumb', sizes: '58px' })}
      <div class="grow"><div class="row spread" style="gap:8px"><b class="trunc">${esc(b.guest.full)}</b><span class="tiny muted" style="flex:none">${b.id}</span></div>
      <div class="small muted trunc">${propShort(b.prop)} · ${SH.unitLabel(b)} · ${chan(b)}</div>
      <div class="tiny" style="color:var(--ink-2)">${dates(b)} · ${SH.guests(b)} ${L('pax', 'org')}</div>
      <div class="row wrapf" style="gap:6px;margin-top:6px">${statusChip(b)}${b.deposit.required ? SH.payChip(b.deposit.state) : ''}${SH.accessChip(SH.accessNow(b))}${extra}</div></div></div>
      ${o.act === false ? '' : `<div class="bk-act">${nx ? `<button type="button" class="btn ${nx.cls === 'bad' ? 'danger' : 'primary'} sm" data-open="${b.id}" ${nx.tab ? `data-tab="${nx.tab}"` : ''}>${icon(nx.ic, 'sm')}<span class="trunc">${nx.t}</span></button>` : ''}<button type="button" class="btn ghost sm" data-tplnew="${b.id}">${SH.waIcon('sm')}${L('Message', 'Mesej')}</button></div>`}</div>`; };

  /* ---------- shell ---------- */
  // V8.1: sidebar grouped by workflow; route keys unchanged. Items not listed (e.g. sync from sync.js) fall into Management.
  const GROUPS = [
    { en: 'Workspace', ms: 'Ruang kerja', ks: ['home', 'bookings', 'new'] },
    { en: 'Operations', ms: 'Operasi', ks: ['ops'] },
    { en: 'Finance', ms: 'Kewangan', ks: ['payments', 'sales', 'docs'] },
    { en: 'Management', ms: 'Pengurusan', ks: [] }
  ];
  function navGroups() {
    const placed = new Set(GROUPS.flatMap((g) => g.ks));
    return GROUPS.map((g, i) => ({ ...g, items: i === GROUPS.length - 1 ? NAV.filter((n) => !placed.has(n.k)) : g.ks.map((k) => NAV.find((n) => n.k === k)).filter(Boolean) })).filter((g) => g.items.length);
  }
  function shell() {
    const r = H.s.route;
    $('#demoBar').innerHTML = H.isLive ? H.liveBar() : SH.demoBar(`<a href="index.html">${L('All demos', 'Semua demo')}</a><a href="#" data-hostlock>${L('Lock', 'Kunci')}</a>`);
    $('#hSide').innerHTML = `<a href="index.html" style="padding:0;background:none" aria-label="SafeHauss"><img class="logo" src="assets/brand/safehauss-logo.png" alt="SafeHauss"></a>
      ${navGroups().map((g) => `<div class="nav-g">${T(g)}</div>${g.items.map((n) => { const c = badge(n.k); return `<a href="#${n.k}" ${r === n.k ? 'aria-current="page"' : ''}>${icon(n.ic)}<span>${T(n)}</span>${c ? `<span class="badge"><span class="sr-only">${L('Pending', 'Menunggu')}: </span>${c}</span>` : ''}</a>`; }).join('')}`).join('')}
      ${H.isLive ? `<div style="margin-top:auto" class="card flat tight sand"><div class="row" style="gap:8px">${SH.chip('ok', 'LIVE', false)}</div><p class="tiny muted" style="margin-top:8px">${L('Data from your private Google Sheet.', 'Data dari Google Sheet peribadi anda.')}</p></div>` : `<div style="margin-top:auto" class="card flat tight sand"><div class="row" style="gap:8px">${SH.chip('demo', 'V8.3 · DEMO', false)}</div><p class="tiny muted" style="margin-top:8px">${L('Front-end demo. Data lives in this browser only — not secure, not a backend.', 'Demo front-end. Data disimpan dalam pelayar ini sahaja — tidak selamat, bukan backend.')}</p></div>`}`;
    const cur = NAV.find((n) => n.k === r) || NAV[0];
    $('#hTop').innerHTML = `<div style="flex:1;min-width:0"><div class="eyebrow">SafeHauss · Host</div><h1 class="trunc" style="font-size:18px">${T(cur)}</h1></div>
      <button class="btn primary sm" data-quick title="${L('Quick key-in', 'Isi pantas')}">${icon('plus', 'sm')}<span class="hide-xs">${L('Key in', 'Isi pantas')}</span></button>
      <button type="button" class="icon-btn" data-theme aria-pressed="${document.documentElement.classList.contains('dark')}" aria-label="${L('Dark mode', 'Mod gelap')}" title="${L('Dark mode', 'Mod gelap')}">${icon(document.documentElement.classList.contains('dark') ? 'sun' : 'moon')}</button>
      ${SH.langToggle()}<a class="btn ghost sm hide-xs" href="guest.html?demo=1&amp;b=demo-hana-4p8z" title="${L('Open a guest view', 'Buka paparan tetamu')}">${icon('users', 'sm')}${L('Guest view', 'Paparan tetamu')}</a>`;
    const bn = [NAV[0], NAV[1], NAV[3], NAV[4], { k: 'more', ic: 'list', en: 'More', ms: 'Lagi' }];
    $('#hBnav').innerHTML = bn.map((n) => `<a href="${n.k === 'more' ? '#' : '#' + n.k}" ${n.k === 'more' ? 'data-more' : ''} ${r === n.k || (n.k === 'more' && !['home', 'bookings', 'ops', 'payments'].includes(r)) ? 'aria-current="page"' : ''}>${icon(n.ic)}<span>${{ home: L('Home', 'Utama'), bookings: L('Bookings', 'Tempahan'), ops: L('Ops', 'Operasi'), payments: L('Money', 'Wang'), more: L('More', 'Lagi') }[n.k]}</span></a>`).join('');
  }
  function moreSheet() {
    SH.sheet(L('More', 'Lagi'), `<div class="grid g2">${NAV.filter((n) => !['home', 'bookings', 'ops', 'payments'].includes(n.k)).map((n) => `<a class="l-mini" href="#${n.k}" data-closego><span class="ico-bubble">${icon(n.ic)}</span><b class="small">${T(n)}</b></a>`).join('')}<a class="l-mini" href="guest.html?demo=1&amp;b=demo-hana-4p8z"><span class="ico-bubble">${icon('users')}</span><b class="small">${L('Guest view', 'Paparan tetamu')}</b></a><a class="l-mini" href="index.html"><span class="ico-bubble">${icon('home')}</span><b class="small">${L('All demos', 'Semua demo')}</b></a></div>`);
    $$('#sh-sheet [data-closego]').forEach((a) => a.addEventListener('click', () => SH.closeSheet()));
  }

  /* ---------- router ---------- */
  function parseHash() {
    const h = decodeURIComponent(location.hash.slice(1));
    const [r, p] = h.split('/');
    if (r === 'booking' && p) { H.s.route = 'bookings'; H.s.param = ''; setTimeout(() => H.openBk(p), 50); return; }
    H.s.route = H.views[r] ? r : 'home'; H.s.param = p || '';
  }
  function render() {
    ensureSettings();
    shell();
    $('#hBody').innerHTML = H.views[H.s.route]();
    (H.after[H.s.route] || (() => { }))();
    SH.nameTables && SH.nameTables($('#hBody'));
    SH.tick && SH.tick();
    document.title = `SafeHauss · ${T(NAV.find((n) => n.k === H.s.route) || NAV[0])} (Demo)`;
  }

  Object.assign(H, { L, T, save, today, live, chan, isOTA, guestLink, thumb, dates, payOk, rentState, rentChip, statusChip, stayChip, income, propShort, card, h3, empty, tasks, taskRow, badge, bkRow, nextTask, STAY, HK, NAV, ensureSettings, shell, moreSheet, parseHash, render, isLiveAccess });
})();
