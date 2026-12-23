/* Host · Dashboard: greeting, next action, quick key-in, KPIs + trend, today, arrivals & bulk reminders */
(function () {
  const SH = window.SH, { $, $$, esc, icon } = SH, H = window.HV, S = H.s;
  const { L, T, save, today, live, chan, isOTA, guestLink, thumb, dates, payOk, rentState, rentChip, statusChip, stayChip, income, propShort, card, h3, empty, tasks, taskRow, badge, bkRow, STAY, HK, NAV } = H;
  const render = (...a) => H.render(...a), openBk = (...a) => H.openBk(...a), tplSheet = (...a) => H.tplSheet(...a), renderList = (...a) => H.renderList(...a), salesNums = (...a) => H.salesNums(...a), nbRead = (...a) => H.nbRead(...a), nbReset = (...a) => H.nbReset(...a), nbErrors = (...a) => H.nbErrors(...a), nbCreate = (...a) => H.nbCreate(...a), priceOf = (...a) => H.priceOf(...a), docHTML = (...a) => H.docHTML(...a), act = (...a) => H.act(...a);
  const pad = (n) => String(n).padStart(2, '0');
  const ym = (iso) => iso.slice(0, 7);
  const daysIn = (y, m) => new Date(y, m, 0).getDate();

  /* month figures from live bookings (current/future months) — deposits never counted */
  H.monthStats = (key) => {
    const [y, m] = key.split('-').map(Number), first = `${key}-01`, last = SH.iso(new Date(y, m, 1));
    let rev = { kj: 0, kk: 0 }, nights = { kj: 0, kk: 0 }, ota = { kj: 0, kk: 0 };
    live().forEach((b) => {
      const n = SH.nights(b.checkIn, b.checkOut); if (!(n > 0)) return;
      let inM = 0; for (let d = b.checkIn; d < b.checkOut; d = SH.addIso(d, 1)) if (d >= first && d < last) inM++;
      if (!inM) return;
      rev[b.prop] += Math.round(SH.total(b) * inM / n); ota[b.prop] += Math.round((b.fees.ota || 0) * inM / n);
      nights[b.prop] += inM * (b.prop === 'kk' ? (b.unit === 'entire' ? 2 : 1) : 1);
    });
    const exp = { kj: 0, kk: 0 }; SH.state.expenses.filter((e) => e.date && ym(e.date) === key).forEach((e) => exp[e.prop] += e.amt);
    return { m: key, rev, nights, exp, ota };
  };
  H.series = () => {
    const t = SH.today(), cur = `${t.getFullYear()}-${pad(t.getMonth() + 1)}`;
    return (SH.state.history || []).concat([H.monthStats(cur)]).map((x) => { const [y, m] = x.m.split('-').map(Number), cap = daysIn(y, m) * 3; return { ...x, total: x.rev.kj + x.rev.kk, occ: Math.round((x.nights.kj + x.nights.kk) / cap * 100), otaT: x.ota ? x.ota.kj + x.ota.kk : 0, net: x.rev.kj + x.rev.kk - x.exp.kj - x.exp.kk - (x.ota ? x.ota.kj + x.ota.kk : 0), label: new Date(y, m - 1, 1).toLocaleDateString(SH.lang === 'ms' ? 'ms-MY' : 'en-GB', { month: 'short' }) }; });
  };
  H.trendSVG = (sr) => {
    const W = 640, Hh = 220, l = 44, r = 40, t = 14, bt = 30, iw = W - l - r, ih = Hh - t - bt, mx = Math.max(...sr.map((s) => s.total), 1) * 1.15, bw = iw / sr.length * .52;
    const x = (i) => l + iw / sr.length * (i + .5), y = (v) => t + ih - v / mx * ih, yo = (p) => t + ih - p / 100 * ih;
    let g = ''; for (let k = 0; k <= 4; k++) { const v = mx / 4 * k; g += `<line x1="${l}" x2="${W - r}" y1="${y(v)}" y2="${y(v)}" stroke="#F1E9DF"/><text x="${l - 6}" y="${y(v) + 4}" font-size="10" text-anchor="end" fill="#8C7F78">${v >= 1000 ? (v / 1000).toFixed(1) + 'k' : Math.round(v)}</text><text x="${W - r + 6}" y="${yo(25 * k) + 4}" font-size="10" fill="#356A57">${25 * k}%</text>`; }
    const bars = sr.map((s, i) => { const hk = s.rev.kk / mx * ih, hj = s.rev.kj / mx * ih, cur = i === sr.length - 1; return `<g><title>${s.label}: ${SH.rm(s.total)} · ${s.occ}%</title><rect x="${x(i) - bw / 2}" y="${t + ih - hk}" width="${bw}" height="${hk}" rx="4" fill="${cur ? '#604B3E' : '#8C7166'}"/><rect x="${x(i) - bw / 2}" y="${t + ih - hk - hj}" width="${bw}" height="${hj}" rx="4" fill="${cur ? '#B8956E' : '#DCCBB8'}"/><text x="${x(i)}" y="${Hh - 10}" font-size="11" text-anchor="middle" fill="${cur ? '#2F2620' : '#8C7F78'}" font-weight="${cur ? 800 : 600}">${s.label}</text></g>`; }).join('');
    const line = sr.map((s, i) => `${x(i)},${yo(s.occ)}`).join(' ');
    return `<svg viewBox="0 0 ${W} ${Hh}" role="img" aria-label="${L('Monthly income and occupancy', 'Pendapatan & kadar penghunian bulanan')}">${g}${bars}<polyline points="${line}" fill="none" stroke="#356A57" stroke-width="2.5" stroke-linejoin="round"/>${sr.map((s, i) => `<circle cx="${x(i)}" cy="${yo(s.occ)}" r="3.5" fill="#fff" stroke="#356A57" stroke-width="2"/>`).join('')}</svg>
      <div class="lg"><span><i style="background:#DCCBB8"></i>Kajang 2</span><span><i style="background:#8C7166"></i>Sutera Bay</span><span><i style="background:#356A57"></i>${L('Occupancy %', 'Penghunian %')}</span></div>`;
  };

  const readiness = (b) => [[L('Details', 'Maklumat'), b.reg.arrival && b.reg.rules], [L('Deposit', 'Deposit'), payOk(b)], [L('Access', 'Akses'), ['scheduled', 'approved'].includes(b.access)], [b.prop === 'kj' ? L('Car / QR', 'Kereta / QR') : L('Card', 'Kad'), b.prop === 'kk' || b.reg.transport === 'ehailing' || b.reg.vehicles.length > 0]];
  H.readiness = readiness;
  const reminderText = (b, lang) => {
    const ms = lang === 'ms', miss = [];
    if (!b.reg.arrival || !b.reg.rules) miss.push(ms ? 'isi maklumat ketibaan & peraturan rumah' : 'fill in arrival details & house rules');
    if (b.deposit.required && ['awaiting', 'rejected'].includes(b.deposit.state)) miss.push(ms ? `muat naik resit deposit ${SH.rm(b.deposit.amount)}` : `upload the ${SH.rm(b.deposit.amount)} deposit receipt`);
    return ms ? `Hai ${b.guest.pref}! 😊 Penginapan anda di ${SH.PROPS[b.prop].short} pada ${SH.fmtDate(b.checkIn)}. Mohon ${miss.join(' dan ')} di pautan ini:\n${guestLink(b)}\nTerima kasih! — SafeHauss`
      : `Hi ${b.guest.pref}! 😊 Your stay at ${SH.PROPS[b.prop].short} is on ${SH.fmtDate(b.checkIn)}. Please ${miss.join(' and ')} here:\n${guestLink(b)}\nThank you! — SafeHauss`;
  };
  H.bulkReminders = () => {
    const td = today(), wk = SH.addIso(td, 7);
    const need = live().filter((b) => b.checkIn >= td && b.checkIn <= wk && (b.channel === 'direct' || b.deposit.required) && !(SH.regComplete(b) && payOk(b)));
    let lang = SH.lang;
    const draw = () => {
      const s = SH.sheet(L('Bulk reminders · arrivals this week', 'Peringatan pukal · ketibaan minggu ini'), need.length ? `<div class="row spread wrapf" style="margin-bottom:12px"><span class="small muted">${need.length} ${L('guest(s) with missing details', 'tetamu belum lengkap')}</span><div class="seg"><button type="button" data-bl="ms" aria-pressed="${lang === 'ms'}">BM</button><button type="button" data-bl="en" aria-pressed="${lang === 'en'}">EN</button></div></div>
        <div class="stack">${need.map((b) => `<div class="card flat tight"><div class="row spread wrapf"><b>${esc(b.guest.pref)} · <span class="muted">${b.id}</span></b><span class="tiny muted">${SH.fmtDate(b.checkIn)} · ${SH.relDay(b.checkIn)}</span></div><div class="tpl" tabindex="0" style="margin-top:8px;max-height:130px">${esc(reminderText(b, lang))}</div><div class="row wrapf" style="gap:8px;margin-top:8px"><button class="btn soft sm" data-cpr="${b.id}">${icon('copy', 'sm')}${L('Copy', 'Salin')}</button><a class="btn sage sm" href="${SH.wa('', reminderText(b, lang))}" target="_blank" rel="noopener" data-sent="${b.id}">${SH.waIcon('sm')}WhatsApp</a></div></div>`).join('')}</div>
        <p class="tiny muted" style="margin-top:10px">${L('Demo: WhatsApp opens with the text only — you choose the contact and press send. Nothing is sent automatically.', 'Demo: WhatsApp dibuka dengan teks sahaja — anda pilih kenalan dan tekan hantar. Tiada mesej automatik.')}</p>`
        : `<div class="notice ok">${icon('checkc')}<div>${L('Everyone arriving this week is ready.', 'Semua tetamu minggu ini sudah lengkap.')}</div></div>`, { wide: true });
      s.onclick = (e) => {
        const bl = e.target.closest('[data-bl]'); if (bl) { lang = bl.dataset.bl; draw(); return; }
        const cp = e.target.closest('[data-cpr]'); if (cp) SH.copy(reminderText(SH.byId(cp.dataset.cpr), lang));
        const st = e.target.closest('[data-sent]'); if (st) { const b = SH.byId(st.dataset.sent); SH.log(b, 'Registration reminder sent (manual WhatsApp)', 'Peringatan pendaftaran dihantar (WhatsApp manual)'); save(); }
      };
    };
    draw();
  };

  H.views.home = () => {
    const td = today(), tk = tasks(), B = live();
    const arr = B.filter((b) => b.checkIn === td), dep = B.filter((b) => b.checkOut === td), inh = B.filter((b) => b.checkIn <= td && b.checkOut > td);
    const hr = SH.myParts().h, greet = hr < 12 ? L('Good morning', 'Selamat pagi') : hr < 19 ? L('Good afternoon', 'Selamat petang') : L('Good evening', 'Selamat malam');
    const nx = tk[0], sr = H.series(), cur = sr[sr.length - 1], prev = sr[sr.length - 2] || cur;
    const held = B.filter((b) => ['verified', 'refund_pending'].includes(b.deposit.state)).reduce((s, b) => s + b.deposit.amount, 0);
    const delta = (a, b) => b ? Math.round((a - b) / b * 100) : 0;
    const pace = prev.total ? Math.round(cur.total / prev.total * 100) : 0, dom = +td.slice(8, 10), dim = daysIn(+td.slice(0, 4), +td.slice(5, 7));
    const week = B.filter((b) => b.checkIn > td && b.checkIn <= SH.addIso(td, 7)).sort((a, b) => a.checkIn.localeCompare(b.checkIn));
    const remind = week.filter((b) => (b.channel === 'direct' || b.deposit.required) && !(SH.regComplete(b) && payOk(b))).length;
    const refunds = B.filter((b) => b.deposit.state === 'refund_pending').sort((a, b) => SH.refundDeadline(a).localeCompare(SH.refundDeadline(b)));
    const tile = (go, tone, ic, t1, t2) => `<button ${go} class="tint ${tone}"><span class="corner-ic" style="position:static;flex:none">${icon(ic)}</span><span style="min-width:0"><b>${t1}</b><span class="tiny muted">${t2}</span></span></button>`;
    return `<div class="stack-lg fade-in">
      <div class="welcome deco dark"><img class="mascot" src="assets/mascot/hello.webp" alt=""><div style="min-width:0"><div class="eyebrow" style="color:#E9DACB">${SH.fmtDate(td, { y: 1, long: true })}</div><h2 style="font-size:clamp(22px,4vw,28px);margin:4px 0 6px;color:inherit">${greet}, Host 👋</h2>
        <p style="opacity:.92">${L(`${arr.length} arrival(s), ${dep.length} departure(s), ${inh.length} in-house · ${tk.length} task(s) need you.`, `${arr.length} ketibaan, ${dep.length} pelepasan, ${inh.length} sedang menginap · ${tk.length} tugasan menunggu.`)}</p></div></div>
      ${nx ? `<div class="notice ${nx.cls}" role="status">${icon('sparkle')}<div style="flex:1;min-width:0"><b>${L('Next best action', 'Tindakan seterusnya')}: ${nx.t}</b><span class="small">${nx.s}</span></div><button class="btn sm ${nx.cls === 'bad' ? 'danger' : 'primary'}" ${nx.b ? `data-open="${nx.b.id}" ${nx.tab ? `data-tab="${nx.tab}"` : ''}` : 'data-go="ops/issues"'}>${nx.act}</button></div>` : `<div class="notice ok">${icon('checkc')}<div><b>${L('All caught up', 'Semua selesai')}</b>${L('Nothing needs you right now.', 'Tiada tindakan diperlukan sekarang.')}</div></div>`}
      <div>
        <div class="section-h"><h2>${L('Quick key-in', 'Isi pantas')}</h2><span class="tiny muted">${L('tap · no typing dates', 'tekan · tak perlu taip tarikh')}</span></div>
        <div class="qa-host" style="grid-template-columns:repeat(auto-fit,minmax(min(150px,100%),1fr))">
          ${tile('data-go="new"', 'sand', 'plus', L('New booking', 'Tempahan baru'), L('Calendar · conflict-checked', 'Kalendar · semak konflik'))}
          ${tile('data-q="pay"', 'sage', 'wallet', L('Record payment', 'Rekod bayaran'), L('Rent · deposit · refund', 'Sewa · deposit · refund'))}
          ${tile('data-q="exp"', 'gold', 'receipt', L('Record expense', 'Rekod belanja'), L('Cleaning · laundry · bills', 'Cuci · dobi · bil'))}
          ${tile('data-q="issue"', 'blush', 'tool', L('Report issue', 'Lapor isu'), L('Repair · cleanliness', 'Baiki · kebersihan'))}
          ${tile('data-q="block"', 'sky', 'ban', L('Block dates', 'Sekat tarikh'), L('Maintenance · owner use', 'Selenggara · guna sendiri'))}
        </div>
      </div>
      <div class="grid g4">
        <div class="kpi"><div class="l">${L('Booked this month', 'Ditempah bulan ini')}</div><div class="v">${SH.rm(cur.total)}</div><div class="tiny muted">${L(`day ${dom}/${dim} · ${pace}% of ${prev.label}'s total`, `hari ${dom}/${dim} · ${pace}% daripada jumlah ${prev.label}`)}</div>${SH.spark(sr.map((s) => s.total))}</div>
        <div class="kpi"><div class="l">${L('Occupancy', 'Kadar penghunian')}</div><div class="v">${cur.occ}%</div><div class="tiny muted">${cur.nights.kj + cur.nights.kk} ${L('room-nights', 'malam-bilik')}</div>${SH.spark(sr.map((s) => s.occ), '#356A57')}</div>
        <div class="kpi"><div class="l">${L('Net after fees & expenses', 'Bersih selepas fi & belanja')}</div><div class="v">${SH.rm(cur.net)}</div><div class="tiny muted">${L('fees', 'fi')} ${SH.rm(cur.otaT)} · ${L('expenses', 'belanja')} ${SH.rm(cur.exp.kj + cur.exp.kk)}</div>${SH.spark(sr.map((s) => s.net), '#C9A36B')}</div>
        <div class="kpi"><div class="l">${L('Deposits held', 'Deposit dipegang')}</div><div class="v">${SH.rm(held)}</div><div class="tiny muted">${L('liability · not income', 'liabiliti · bukan pendapatan')}</div></div>
      </div>
      <div class="grid g2 collapse" style="align-items:start;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)">
        ${card(h3('alert', L('Needs attention', 'Perlu perhatian'), SH.chip(tk.length ? 'warn' : 'ok', String(tk.length))), tk.length ? tk.slice(0, 6).map(taskRow).join('') + (tk.length > 6 ? `<button class="btn ghost sm block" style="margin-top:10px" data-go="ops">${L('See all', 'Lihat semua')} (${tk.length})</button>` : '') : empty(L('No open tasks', 'Tiada tugasan')))}
        ${card(h3('calendar', L('Today', 'Hari ini')), `<div class="grid g3" style="gap:8px;margin-bottom:12px;grid-template-columns:repeat(3,minmax(0,1fr))">${[[L('Arrivals', 'Ketibaan'), arr.length, 'sage'], [L('Departures', 'Pelepasan'), dep.length, 'blush'], [L('In-house', 'Menginap'), inh.length, 'sky']].map(([l, v, c]) => `<div class="kpi tint ${c}" style="padding:12px;border:0"><div class="v">${v}</div><div class="l">${l}</div></div>`).join('')}</div>
          ${[...arr.map((b) => bkRow(b, SH.chip('ok', L('Arriving', 'Tiba')))), ...dep.map((b) => bkRow(b, SH.chip('warn', L('Departing', 'Keluar'))))].join('') || empty(L('No movements today', 'Tiada pergerakan hari ini'))}`)}
      </div>
      <div class="grid g2 collapse" style="align-items:start;grid-template-columns:minmax(0,1.2fr) minmax(0,1fr)">
        ${card(h3('chart', L('6-month trend', 'Trend 6 bulan'), `<button class="btn ghost sm" data-go="sales">${L('Details', 'Butiran')}</button>`), `<div class="trend">${H.trendSVG(sr)}</div><p class="tiny muted" style="margin-top:6px">${H.isLive ? L('From your bookings (platform price).', 'Dari tempahan anda (harga platform).') : L('Past months are fictional demo history.', 'Bulan lepas ialah sejarah demo rekaan.')}</p>`)}
        ${card(h3('car', L('Arrivals · next 7 days', 'Ketibaan · 7 hari'), remind ? `<button class="btn primary sm" data-bulk>${icon('send', 'sm')}${L('Remind', 'Ingatkan')} (${remind})</button>` : ''),
          week.map((b) => `<div class="task" style="flex-wrap:wrap"><div class="grow"><b>${esc(b.guest.pref)}</b> <span class="tiny muted">${b.id} · ${SH.fmtDate(b.checkIn)} · ${SH.relDay(b.checkIn)}</span><div class="tiny muted">${propShort(b.prop)} · ${SH.unitLabel(b)}${b.reg.eta ? ' · ETA ' + (b.reg.eta === 'unsure' ? '?' : SH.fmtTime(b.reg.eta)) : ''}</div><div class="row wrapf" style="gap:4px;margin-top:6px">${readiness(b).map(([l, ok]) => SH.chip(ok ? 'ok' : 'warn', l)).join('')}</div></div><button class="btn soft sm" data-open="${b.id}">${L('Open', 'Buka')}</button></div>`).join('') || empty(L('No arrivals in the next 7 days', 'Tiada ketibaan 7 hari akan datang')))}
      </div>
      ${refunds.length ? card(h3('wallet', L('Refund deadlines', 'Tarikh akhir refund'), SH.chip('info', String(refunds.length))), refunds.map((b) => { const dl = SH.refundDeadline(b), late = td > dl; return `<div class="task"><span class="ico-bubble ${late ? 'blush' : 'sky'}">${icon('wallet')}</span><div class="grow"><b>${esc(b.guest.pref)} · ${SH.rm(b.deposit.amount - (b.deposit.deduct || 0))}</b><div class="tiny muted">${L('Due', 'Akhir')} ${SH.fmtDate(dl)} · ${SH.relDay(dl)} · ${b.refundInfo ? esc(b.refundInfo.label) : L('waiting for guest QR', 'menunggu QR tetamu')}</div></div><button class="btn ${late ? 'danger' : 'soft'} sm" data-open="${b.id}" data-tab="pay">${L('Refund', 'Refund')}</button></div>`; }).join('')) : ''}
    </div>`;
  };
})();
