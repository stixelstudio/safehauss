/* Host · event wiring + boot */
(function () {
  const SH = window.SH, { $, $$, esc, icon } = SH, H = window.HV, S = H.s;
  const { L, T, save, today, live, chan, isOTA, guestLink, thumb, dates, payOk, rentState, rentChip, statusChip, stayChip, income, propShort, card, h3, empty, tasks, taskRow, badge, bkRow, STAY, HK, NAV } = H;
  const render = (...a) => H.render(...a), openBk = (...a) => H.openBk(...a), tplSheet = (...a) => H.tplSheet(...a), renderList = (...a) => H.renderList(...a), salesNums = (...a) => H.salesNums(...a), nbRead = (...a) => H.nbRead(...a), nbReset = (...a) => H.nbReset(...a), nbErrors = (...a) => H.nbErrors(...a), nbCreate = (...a) => H.nbCreate(...a), priceOf = (...a) => H.priceOf(...a), docHTML = (...a) => H.docHTML(...a), act = (...a) => H.act(...a);
  if (!H.isLive && !SH.hostGate()) return; // host only (demo door); live mode uses Google sign-in
  const body = $('#hBody');
  document.addEventListener('click', (e) => {
    if (e.target.closest('#sh-sheet')) return; // sheets handle their own clicks
    const t = (sel) => e.target.closest(sel);
    let el;
    if ((el = t('[data-more]'))) { e.preventDefault(); return H.moreSheet(); }
    if ((el = t('[data-quick]'))) return H.quick();
    if ((el = t('[data-q]'))) return H.quick(el.dataset.q);
    if ((el = t('[data-bulk]'))) return H.bulkReminders();
    if ((el = t('[data-blk]'))) {
      const x = (SH.state.blocks || []).find((k) => k.id === el.dataset.blk); if (!x) return;
      const s = SH.sheet(L('Blocked dates', 'Tarikh disekat'), `<p><b>${SH.fmtDate(x.from)} → ${SH.fmtDate(x.to)}</b></p><p class="small muted">${esc(x.label || x.reason || '')}</p><button class="btn ghost block" style="margin-top:14px" id="unblk">${icon('x', 'sm')}${L('Remove block', 'Buang sekatan')}</button>`);
      s.querySelector('#unblk').onclick = () => { if (H.isLive) return H.liveUnblock(x.id); SH.state.blocks = SH.state.blocks.filter((k) => k !== x); save(); SH.closeSheet(); SH.toast(L('Dates reopened', 'Tarikh dibuka semula'), 'ok'); render(); };
      return;
    }
    if ((el = t('[data-open]'))) return openBk(el.dataset.open, false, el.dataset.tab);
    if ((el = t('[data-cell]'))) { const [p, d] = el.dataset.cell.split('|'); return H.cellTap(p, d); }
    if ((el = t('[data-calclear]'))) { S.calSel = null; return render(); }
    if ((el = t('[data-cv]'))) { S.calView = el.dataset.cv; S.calSel = null; return render(); }
    if ((el = t('[data-cm]'))) { const [y, m] = (S.calMonth || today().slice(0, 7)).split('-').map(Number), d = new Date(y, m - 1 + Number(el.dataset.cm), 1); S.calMonth = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`; return render(); }
    if ((el = t('[data-day]'))) return H.daySheet(el.dataset.day);
    if ((el = t('[data-go]'))) { location.hash = el.dataset.go; return; }
    if ((el = t('[data-otab]'))) { S.opsTab = el.dataset.otab; return render(); }
    if ((el = t('[data-btab]'))) { S.bf.tab = el.dataset.btab; $$('[data-btab]').forEach((b) => b.setAttribute('aria-selected', b === el)); return renderList(); }
    if ((el = t('[data-bprop]'))) { S.bf.prop = el.dataset.bprop; $$('[data-bprop]').forEach((b) => b.setAttribute('aria-pressed', b === el)); return renderList(); }
    if ((el = t('[data-theme]'))) { const d = document.documentElement.classList.toggle('dark'); try { localStorage.setItem('sh7_theme', d ? 'dark' : 'light'); } catch (x) { } document.querySelector('meta[name=theme-color]').setAttribute('content', d ? '#1B1613' : '#FFFFFF'); return render(); }
    if ((el = t('[data-sper]'))) { S.salesPer = el.dataset.sper; return render(); }
    if ((el = t('[data-ptab]'))) { S.payTab = el.dataset.ptab; return render(); }
    if ((el = t('[data-pick]'))) {
      const [p, u] = el.dataset.pick.split(':'), n = S.nb; n.prop = p; n.unit = u;
      const mx = SH.PROPS[p].units[u].max; if (n.adults > mx) n.adults = mx; if (n.adults + n.children > mx) n.children = Math.max(0, mx - n.adults);
      if (n.checkIn && n.checkOut && SH.conflicts({ prop: p, unit: u, checkIn: n.checkIn, checkOut: n.checkOut }).length) { n.checkIn = n.checkOut = null; SH.toast(L('Those dates are taken for this space — pick again', 'Tarikh itu sudah diambil untuk ruang ini — pilih semula'), 'warn'); }
      return render();
    }
    if ((el = t('[data-nbstep]'))) { nbRead(); const k = el.dataset.nbstep, n = S.nb, mx = SH.PROPS[n.prop].units[n.unit].max, d = Number(el.dataset.d); n[k] = Math.max(k === 'adults' ? 1 : 0, n[k] + d); if (n.adults + n.children > mx) n[k] -= d; return render(); }
    if ((el = t('[data-nb]'))) {
      nbRead(); const a = el.dataset.nb, n = S.nb;
      if (a === 'back') { n.step = Math.max(1, n.step - 1); return render(); }
      const err = nbErrors(n, n.step);
      if (Object.keys(err).length) { render(); SH.toast(L('Please fix the highlighted fields', 'Sila betulkan medan bertanda'), 'bad'); const f = $('.field.invalid .input'); f && f.focus(); return; }
      if (a === 'next') { n.step++; render(); body.scrollIntoView({ block: 'start' }); return; }
      if (a === 'create') { nbCreate(); return render(); }
    }
    if ((el = t('[data-nbreset]'))) { nbReset(); return render(); }
    if ((el = t('[data-newfrom]'))) { nbReset(); Object.assign(S.nb, { checkIn: el.dataset.newfrom, step: 1 }); SH.closeSheet(); location.hash = 'new'; return; }
    if ((el = t('[data-cplink]'))) return SH.copy(guestLink(SH.byId(el.dataset.cplink)));
    if ((el = t('[data-mklink]'))) { const b = SH.byId(el.dataset.mklink); if (b && H.liveAct) H.liveAct(b, 'copylink', () => ''); return; }
    if ((el = t('[data-tplnew]'))) return tplSheet(SH.byId(el.dataset.tplnew), 'confirmed');
    if ((el = t('[data-tk]'))) { S.tsel.k = el.dataset.tk; return render(); }
    if ((el = t('[data-tl]'))) { S.tplLang = el.dataset.tl; return render(); }
    if ((el = t('[data-cptpl]'))) { const b = SH.byId(S.tsel.id); return SH.copy(SH.renderTpl(SH.TEMPLATES.find((x) => x.k === S.tsel.k), b, S.tplLang)); }
    if ((el = t('[data-resolve]')) && H.isLive) return H.liveResolve(el.dataset.resolve);
    if ((el = t('[data-resolve]'))) { const i = SH.state.issues.find((x) => x.id === el.dataset.resolve); i.open = false; save(); SH.toast(L('Issue resolved', 'Isu diselesaikan'), 'ok'); return render(); }
    if ((el = t('[data-delexp]'))) { if (!confirm(L('Delete this expense?', 'Padam belanja ini?'))) return; SH.state.expenses = SH.state.expenses.filter((x) => x.id !== el.dataset.delexp); save(); return render(); }
    if ((el = t('[data-docact]'))) return H.docAct(el.dataset.docact, el.dataset.no);
    if ((el = t('[data-print]'))) { $('#printArea').innerHTML = $('.doc').outerHTML; window.print(); return; }
    if ((el = t('[data-settle]'))) { S.docSel = { k: 'settlement', prop: el.dataset.settle, id: S.docSel.id }; location.hash = 'docs'; return; }
    if ((el = t('[data-qr]'))) { const img = $('#qrBox img'); img.style.filter = 'none'; el.remove(); return; }
  });
  document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.bk-row[data-open]')) { e.preventDefault(); openBk(e.target.dataset.open); } });
  document.addEventListener('input', (e) => { if (e.target.id === 'bkQ') { S.bf.q = e.target.value; renderList(); } });
  document.addEventListener('change', (e) => {
    const el = e.target;
    if (el.id === 'tplBk') { S.tsel.id = el.value; return render(); }
    if (el.id === 'docK') { S.docSel.k = el.value; S.docSel.no = ''; return render(); }
    if (el.id === 'docB') { S.docSel.id = el.value; S.docSel.no = ''; return render(); }
    if (el.id === 'docP') { S.docSel.prop = el.value; return render(); }
    if (el.dataset.set) { const path = el.dataset.set.split('.'); let o = SH.state.settings; path.slice(0, -1).forEach((k) => o = o[k]); const v = el.type === 'number' ? (el.value === '' ? null : Math.max(0, Number(el.value))) : el.value; if (H.isLive) return H.liveSetting(el.dataset.set, v, el); o[path[path.length - 1]] = v; if (/^(rates|otaRates|deposits)\./.test(el.dataset.set)) { SH.state.priceAudit = SH.state.priceAudit || []; SH.state.priceAudit.push({ at: new Date(SH.nowMs()).toISOString(), path: el.dataset.set, from: el.defaultValue === '' ? null : Number(el.defaultValue), to: v }); el.defaultValue = el.value; } save(); SH.toast(L('Saved (this browser only)', 'Disimpan (pelayar ini sahaja)'), 'ok'); return; }
    if (el.dataset.setb) { const [a, k] = el.dataset.setb.split('.'); SH.state.settings[a][k] = el.checked; if (H.isLive && a === 'channelDeposit') { H.liveSetting('depositChannels.' + k, el.checked); return render(); } save(); return render(); }
  });
  window.addEventListener('hashchange', () => { SH.closeSheet(); H.parseHash(); render(); scrollTo(0, 0); });
  document.addEventListener('sh:lang', () => { S.tplLang = SH.lang; render(); });
  document.addEventListener('sh:state', () => { nbReset(); S.calSel = null; SH.closeSheet(); render(); });
  document.addEventListener('sh:clock', () => { if (!document.querySelector('#sh-sheet.on')) render(); });
  window.addEventListener('afterprint', () => { $('#printArea').innerHTML = ''; });
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { });
  if (!S.nb) nbReset();
  if (H.isLive) H.boot(); // live: sign in, then load from the server
  else { H.parseHash(); render(); }
})();
