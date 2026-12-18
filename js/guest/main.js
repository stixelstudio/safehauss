/* Guest app start-up */
(function () {
  const { $ } = SH;
  if ($('#demoBtn')) $('#demoBtn').onclick = () => GV.B && GV.demoControls();
  // Link not valid: no booking, no navigation, only a way to message the host
  GV.noLink = () => {
    const L = SH.L, icon = SH.icon, wa = SH.PROPS[Object.keys(SH.PROPS)[0]].whatsapp;
    $('#demoBar').innerHTML = '';
    $('#langSlot').innerHTML = SH.langToggle();
    ['#gNav', '#fabHelp', '#demoBtn'].forEach((q) => { const el = $(q); if (el) el.style.display = 'none'; });
    $('#main').innerHTML = (GV.live ? '' : SH.demoBar()) + `<section class="wrap" style="padding:40px 16px"><div class="card" style="max-width:440px;margin:0 auto;text-align:center">
      <div style="margin-bottom:10px">${icon('lock')}</div><h1 style="font-size:20px">${L('This link is not valid', 'Pautan ini tidak sah')}</h1>
      <p class="small muted" style="margin:8px 0 16px">${L('Please open the private link the host sent you, or message the host on WhatsApp.', 'Sila buka pautan peribadi yang host hantar kepada anda, atau mesej host di WhatsApp.')}</p>
      <a class="btn primary block lg" href="${SH.wa(wa, L('Hi, my SafeHauss link does not open.', 'Hai, pautan SafeHauss saya tidak boleh dibuka.'))}" target="_blank" rel="noopener">${SH.waIcon()}WhatsApp host</a></div></section>`;
    document.title = 'SafeHauss';
  };
  window.addEventListener('scroll', () => $('#gTop').classList.toggle('scrolled', scrollY > 8), { passive: true });
  document.addEventListener('sh:lang', () => (GV.B ? GV.render(false) : GV.noLink()));
  document.addEventListener('sh:clock', () => GV.B && GV.render(false));
  document.addEventListener('sh:state', () => { GV.B = GV.B && SH.byId(GV.B.token); GV.draft = null; GV.B ? GV.render(false) : GV.noLink(); });
  window.addEventListener('storage', (e) => { if (e.key && e.key.startsWith('sh7_')) { SH.state = SH.load(); SH.clockOffset = +(localStorage.getItem('sh7_clock') || 0); GV.B = GV.B && SH.byId(GV.B.token); GV.B ? GV.render(false) : GV.noLink(); } });
  if (GV.live) { GV.boot().then((ok) => { if (ok) GV.render(); }); } // live: booking comes from the server (no ?b= in the URL)
  else if (!GV.B) GV.noLink(); // unknown or missing link: show nothing from any booking
  else { history.replaceState(null, '', `?b=${GV.B.token}#${GV.view}`); GV.render(); }
  if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js').catch(() => { });
})();
