/* SafeHauss Journey V7 — UI kit (icons, widgets). DEMO ONLY. */
(function () {
  const SH = window.SH;
  /* ---------------- icons (Lucide-style inline SVG) ---------------- */
  const P = {
    home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
    map: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    nav: '<path d="m3 11 18-8-8 18-2-8z"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z" fill="currentColor"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5"/><path d="M8 7h7M8 11h7"/>',
    chat: '<path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/><path d="M9 10h.01M12 10h.01M15 10h.01"/>',
    phone: '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    car: '<path d="M5 17h14M6 17v2M18 17v2"/><path d="M3 13l2-6a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 7l2 6v4H3z"/><circle cx="7.5" cy="13.5" r="1"/><circle cx="16.5" cy="13.5" r="1"/>',
    taxi: '<path d="M10 2h4l1 3"/><path d="M3 13l2-6a2 2 0 0 1 1.9-1.4h10.2A2 2 0 0 1 19 7l2 6v4H3z"/><path d="M5 17v2M19 17v2"/>',
    key: '<circle cx="7.5" cy="15.5" r="4.5"/><path d="m10.7 12.3 9.3-9.3M16 7l3 3M14 9l2 2"/>',
    lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
    unlock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 7.8-1.2"/>',
    wifi: '<path d="M2 8.8a15 15 0 0 1 20 0M5 12.5a10 10 0 0 1 14 0M8.5 16a5 5 0 0 1 7 0"/><circle cx="12" cy="19.5" r="1" fill="currentColor"/>',
    pool: '<path d="M2 18c2 1.3 4 1.3 6 0s4-1.3 6 0 4 1.3 6 0M2 14c2 1.3 4 1.3 6 0s4-1.3 6 0 4 1.3 6 0"/><path d="M8 12V5a2 2 0 0 1 4 0M16 12V5a2 2 0 0 0-4 0M8 8h8"/>',
    gym: '<path d="M6 7v10M18 7v10M3 10v4M21 10v4M6 12h12"/>',
    kid: '<circle cx="12" cy="5" r="2.5"/><path d="M8 21l2-7h4l2 7M7 11l5-2 5 2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',
    bed: '<path d="M3 18V7M21 18v-5a3 3 0 0 0-3-3h-8v6M3 15h18"/><circle cx="7" cy="11" r="2"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12.5 3 3 5-6"/>',
    alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    upload: '<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.5" r="3.5"/>',
    file: '<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h6"/>',
    receipt: '<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
    wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16" cy="14.5" r="1.2" fill="currentColor"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    broom: '<path d="m14 4 6 6M5 21l7-7M9.5 10.5l4 4-2.5 5.5-7-7z"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    right: '<path d="m9 6 6 6-6 6"/>',
    left: '<path d="m15 6-6 6 6 6"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>',
    shield: '<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="m9 12 2 2 4-4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
    parking: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 17V7h4a3 3 0 0 1 0 6H9"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.6v.6M12 17h.01"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/>',
    door: '<path d="M5 21V4a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v17M3 21h18"/><circle cx="15" cy="12" r="1" fill="currentColor"/>',
    star: '<path d="m12 3 2.8 5.7 6.2.9-4.5 4.4 1 6.2L12 17.3 6.5 20.2l1-6.2L3 9.6l6.2-.9z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
    print: '<path d="M6 9V3h12v6M6 18H4a1 1 0 0 1-1-1v-6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a1 1 0 0 1-1 1h-2"/><rect x="6" y="14" width="12" height="7"/>',
    bell: '<path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>',
    refresh: '<path d="M20 11a8 8 0 0 0-14.9-3M4 4v4h4M4 13a8 8 0 0 0 14.9 3M20 20v-4h-4"/>',
    moon: '<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/>',
    bath: '<path d="M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z"/><path d="M6 12V5a2 2 0 0 1 4 0M6 20l-1 1M18 20l1 1"/>',
    tv: '<rect x="3" y="5" width="18" height="12" rx="2"/><path d="M8 21h8M12 17v4"/>',
    cook: '<path d="M4 11h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2z"/><path d="M2 11h20M9 7c0-1 1-1 1-2M14 7c0-1 1-1 1-2"/>',
    view: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    nosmoke: '<path d="M3 3l18 18M12 16H3v-3h6M16 13h2v3h-1M21 13v3M17 8c0-2-2-2-2-4"/>',
    paw: '<circle cx="5.5" cy="10" r="1.8"/><circle cx="9" cy="5.5" r="1.8"/><circle cx="15" cy="5.5" r="1.8"/><circle cx="18.5" cy="10" r="1.8"/><path d="M12 11c-3 0-6 4.5-6 7a2.5 2.5 0 0 0 3 2.3c1-.2 2-.6 3-.6s2 .4 3 .6a2.5 2.5 0 0 0 3-2.3c0-2.5-3-7-6-7z"/>',
    party: '<path d="M4 20 9 7l8 8z"/><path d="M14 4l1 2M19 9l2-1M18 3l-1 3"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
    bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
    sofa: '<path d="M4 11V8a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v3"/><path d="M2 13a2 2 0 0 1 4 0v2h12v-2a2 2 0 0 1 4 0v5H2zM5 18v2M19 18v2"/>',
    clipboard: '<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 11l2 2 4-4M9 16h6"/>',
    logout: '<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l-5-5 5-5M5 12h11"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
    send: '<path d="M22 2 11 13M22 2l-7 20-4-9-9-4z"/>',
    edit: '<path d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16z"/>',
    tool: '<path d="M14.7 6.3a4 4 0 0 0 5 5L22 9l-3-3-1-3-2.3 2.3a4 4 0 0 0-5 5L3 18l3 3z"/>',
    flag: '<path d="M4 21V4M4 4h13l-2 4 2 4H4"/>',
    youtube: '<rect x="2" y="5" width="20" height="14" rx="4"/><path d="m10 9 5 3-5 3z" fill="currentColor"/>'
  };
  SH.icon = (n, cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true">${P[n] || P.info}</svg>`;
  SH.waIcon = (cls = '') => `<svg class="icon ${cls}" viewBox="0 0 24 24" aria-hidden="true" style="fill:currentColor;stroke:none"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3a.4.4 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 0 0 1.7-1.2 2.2 2.2 0 0 0 .2-1.2c-.1-.1-.3-.2-.5-.3z"/></svg>`;

  SH.esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  SH.$ = (s, r = document) => r.querySelector(s);
  SH.$$ = (s, r = document) => [...r.querySelectorAll(s)];
  SH.chip = (cls, txt, dot = true) => `<span class="chip ${cls}">${dot ? '<span class="dot"></span>' : ''}${txt}</span>`;
  SH.payChip = (st) => { const p = SH.PAY_STATES[st] || SH.PAY_STATES.na; return SH.chip(p.cls, SH.t(p)); };
  SH.accessChip = (st) => { const p = SH.ACCESS_STATES[st]; return `<span class="chip ${p.cls}">${SH.icon(p.ic, 'sm')}${SH.t(p)}</span>`; };

  SH.toast = (msg, kind = '') => {
    let h = SH.$('.toast-host'); if (!h) { h = document.createElement('div'); h.className = 'toast-host'; h.setAttribute('role', 'status'); h.setAttribute('aria-live', 'polite'); document.body.appendChild(h); }
    const el = document.createElement('div'); el.className = 'toast ' + kind; el.innerHTML = SH.icon(kind === 'bad' ? 'alert' : kind === 'warn' ? 'info' : 'checkc') + `<span>${msg}</span>`;
    h.appendChild(el); setTimeout(() => { el.style.opacity = '0'; el.style.transition = 'opacity .3s'; setTimeout(() => el.remove(), 300); }, 2600);
  };

  let lastFocus = null;
  SH.sheet = (title, html, opt = {}) => {
    let s = SH.$('#sh-sheet'), sc = SH.$('#sh-scrim');
    if (!s) {
      sc = document.createElement('div'); sc.id = 'sh-scrim'; sc.className = 'scrim'; document.body.appendChild(sc);
      s = document.createElement('div'); s.id = 'sh-sheet'; s.className = 'sheet'; s.setAttribute('role', 'dialog'); s.setAttribute('aria-modal', 'true'); document.body.appendChild(s);
      sc.addEventListener('click', SH.closeSheet);
      document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { SH.closeSheet(); SH.closeLightbox && SH.closeLightbox(); } });
    }
    lastFocus = document.activeElement;
    s.className = 'sheet on' + (opt.wide ? ' wide' : '');
    s.setAttribute('aria-label', title.replace(/<[^>]+>/g, ''));
    s.innerHTML = `<div class="sh-h"><h2 style="font-size:18px">${title}</h2><button class="icon-btn" data-close aria-label="${SH.L('Close', 'Tutup')}">${SH.icon('x')}</button></div><div class="sh-b">${html}</div>`;
    sc.classList.add('on'); s.querySelector('[data-close]').onclick = SH.closeSheet;
    setTimeout(() => (s.querySelector('[autofocus]') || s.querySelector('[data-close]')).focus(), 30);
    return s;
  };
  SH.closeSheet = () => { const s = SH.$('#sh-sheet'); if (s && s.classList.contains('on')) { s.classList.remove('on'); SH.$('#sh-scrim').classList.remove('on'); lastFocus && lastFocus.focus && lastFocus.focus(); } };

  /* lightbox — step-aware: items {src, cap, n?, bad?}. Big photo, step badge, big instruction, big prev/next, swipe, tap to zoom */
  SH.lightbox = (items, i) => {
    let lb = SH.$('#sh-lb');
    const L = SH.L;
    if (!lb) {
      lb = document.createElement('div'); lb.id = 'sh-lb'; lb.className = 'lightbox'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
      lb.innerHTML = `<div class="lb-top"><b class="lb-count" data-count aria-live="polite"></b><button class="icon-btn close" aria-label="${L('Close', 'Tutup')}">${SH.icon('x')}</button></div>
        <div class="lb-stage"><img alt=""></div>
        <div class="lb-info"><div class="lb-step"><span class="lb-n"></span><p class="cap"></p></div><p class="lb-hint">${L('Swipe left/right · tap photo to zoom', 'Leret kiri/kanan · tekan gambar untuk zum')}</p></div>
        <div class="lb-dots" aria-hidden="true"></div>
        <div class="lb-foot"><button class="lb-btn prev">${SH.icon('left', 'sm')}<span>${L('Back', 'Sebelum')}</span></button><button class="lb-btn nxt">${L('Next', 'Seterusnya')}${SH.icon('right', 'sm')}</button></div>`;
      document.body.appendChild(lb);
      lb.querySelector('.close').onclick = SH.closeLightbox;
      const stage = lb.querySelector('.lb-stage');
      stage.addEventListener('click', (e) => {
        const img = stage.querySelector('img');
        if (e.target !== img) { if (!stage.classList.contains('zoom')) SH.closeLightbox(); return; }
        const r = img.getBoundingClientRect(), fx = (e.clientX - r.left) / r.width, fy = (e.clientY - r.top) / r.height;
        stage.classList.toggle('zoom');
        if (stage.classList.contains('zoom')) requestAnimationFrame(() => { stage.scrollLeft = fx * stage.scrollWidth - stage.clientWidth / 2; stage.scrollTop = fy * stage.scrollHeight - stage.clientHeight / 2; });
      });
      document.addEventListener('keydown', (e) => { if (!lb.classList.contains('on')) return; if (e.key === 'Escape') SH.closeLightbox(); if (e.key === 'ArrowRight') lb._go(1); if (e.key === 'ArrowLeft') lb._go(-1); });
      let sx = 0, sy = 0, multi = false;
      stage.addEventListener('touchstart', (e) => { multi = e.touches.length > 1; sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
      stage.addEventListener('touchend', (e) => { if (multi || stage.classList.contains('zoom')) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) lb._go(dx < 0 ? 1 : -1); });
      lb.querySelector('.prev').onclick = () => lb._go(-1); lb.querySelector('.nxt').onclick = () => lb._go(1);
    }
    lb._items = items; lb._i = i;
    lb._go = (d) => { const j = lb._i + d; if (j < 0 || j >= lb._items.length) return; lb._i = j; show(); };
    const show = () => {
      const it = lb._items[lb._i], many = lb._items.length > 1, stepped = it.n != null && it.n !== '';
      const stage = lb.querySelector('.lb-stage'), img = stage.querySelector('img');
      stage.classList.remove('zoom'); img.src = it.src; img.alt = it.cap || '';
      const nEl = lb.querySelector('.lb-n');
      nEl.hidden = !stepped; nEl.textContent = stepped ? it.n : ''; nEl.className = 'lb-n' + (it.bad ? ' bad' : '');
      lb.querySelector('.cap').innerHTML = (it.bad ? `<em class="lb-bad">${L('✗ NOT this way', '✗ BUKAN ikut sini')}</em>` : '') + SH.esc(it.cap || '');
      lb.querySelector('.lb-info').hidden = !it.cap && !stepped;
      lb.querySelector('[data-count]').textContent = many ? (stepped ? `${L('Photo', 'Gambar')} ${lb._i + 1} ${L('of', 'daripada')} ${lb._items.length}` : `${lb._i + 1} / ${lb._items.length}`) : '';
      const dots = lb.querySelector('.lb-dots'); dots.hidden = !many || lb._items.length > 14;
      dots.innerHTML = many ? lb._items.map((x, k) => `<i class="${k === lb._i ? 'on' : ''}${x.bad ? ' bad' : ''}"></i>`).join('') : '';
      lb.querySelector('.lb-foot').hidden = !many;
      lb.querySelector('.prev').disabled = lb._i === 0; lb.querySelector('.nxt').disabled = lb._i === lb._items.length - 1;
      lb.querySelector('.lb-hint').hidden = false;
      lb.querySelector('.lb-hint').textContent = many ? L('Swipe left/right · tap photo to zoom', 'Leret kiri/kanan · tekan gambar untuk zum') : L('Tap photo to zoom', 'Tekan gambar untuk zum');
      const nx = lb._items[lb._i + 1]; if (nx) { const pre = new Image(); pre.src = nx.src; }
    };
    show(); lb.classList.add('on'); document.documentElement.classList.add('lb-open'); lb.querySelector('.close').focus();
  };
  SH.closeLightbox = () => { const lb = SH.$('#sh-lb'); if (lb) lb.classList.remove('on'); document.documentElement.classList.remove('lb-open'); };

  SH.copy = async (txt) => { try { await navigator.clipboard.writeText(txt); SH.toast(SH.L('Copied', 'Disalin'), 'ok'); } catch (e) { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); SH.toast(SH.L('Copied', 'Disalin'), 'ok'); } };

  /* file chooser with preview (never uploads) */
  SH.fileDrop = (el, opt, onFile) => {
    const input = el.querySelector('input[type=file]');
    const max = (opt.maxMB || 8) * 1024 * 1024;
    const handle = (f) => {
      if (!f) return;
      const okType = /^image\//.test(f.type) || (opt.pdf && f.type === 'application/pdf');
      if (!okType) { SH.toast(SH.L('Please choose an image' + (opt.pdf ? ' or PDF' : ''), 'Sila pilih gambar' + (opt.pdf ? ' atau PDF' : '')), 'bad'); return; }
      if (f.size > max) { SH.toast(SH.L(`File too large (max ${opt.maxMB || 8} MB)`, `Fail terlalu besar (maks ${opt.maxMB || 8} MB)`), 'bad'); return; }
      const done = (url) => onFile({ name: f.name, size: f.size, type: f.type, url, file: f });
      if (/^image\//.test(f.type)) { const r = new FileReader(); r.onload = () => done(r.result); r.readAsDataURL(f); } else done(null);
    };
    el.addEventListener('click', (e) => { if (e.target !== input) input.click(); });
    el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); input.click(); } });
    input.addEventListener('change', () => handle(input.files[0]));
    el.addEventListener('dragover', (e) => { e.preventDefault(); el.classList.add('over'); });
    el.addEventListener('dragleave', () => el.classList.remove('over'));
    el.addEventListener('drop', (e) => { e.preventDefault(); el.classList.remove('over'); handle(e.dataTransfer.files[0]); });
  };
  SH.previewHTML = (f) => `<div class="preview fade-in">${f.url ? `<img src="${f.url}" alt="">` : `<div class="pdf">PDF</div>`}<div style="flex:1;min-width:0"><div class="trunc" style="font-weight:700">${SH.esc(f.name)}</div><div class="tiny muted">${(f.size / 1024).toFixed(0)} KB · ${SH.L('Preview only — not uploaded (demo)', 'Pratonton sahaja — tidak dimuat naik (demo)')}</div></div><button class="btn ghost sm" data-remove>${SH.L('Remove', 'Buang')}</button></div>`;

  SH.confetti = () => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const c = document.createElement('canvas'); c.className = 'confetti'; document.body.appendChild(c);
    const x = c.getContext('2d'); c.width = innerWidth; c.height = innerHeight;
    const cols = ['#8C7166', '#D0BFAE', '#356A57', '#C5A988', '#F3E4E6'];
    const ps = Array.from({ length: 70 }, () => ({ x: innerWidth / 2, y: innerHeight / 3, vx: (Math.random() - .5) * 9, vy: Math.random() * -9 - 2, r: Math.random() * 5 + 3, c: cols[Math.floor(Math.random() * 5)], a: 1 }));
    let f = 0; (function tick() { x.clearRect(0, 0, c.width, c.height); ps.forEach((p) => { p.x += p.vx; p.y += p.vy; p.vy += .3; p.a -= .012; x.globalAlpha = Math.max(p.a, 0); x.fillStyle = p.c; x.fillRect(p.x, p.y, p.r, p.r * 1.6); }); if (++f < 90) requestAnimationFrame(tick); else c.remove(); })();
  };

  /* ---------------- images (WebP 640/1280 with srcset) ---------------- */
  const norm = (p) => { const out = []; p.split('/').forEach((s) => { if (s === '..') out.pop(); else if (s !== '.') out.push(s); }); return out.join('/'); };
  SH.picPath = (p, w = 640) => norm(p).replace(/\.(jpe?g|png)$/i, `-${w}.webp`);
  SH.photo = (name) => norm('assets/photos/' + name);
  SH.pic = (p, o = {}) => `<img ${o.cls ? `class="${o.cls}"` : ''} src="${SH.picPath(p)}" srcset="${SH.picPath(p)} 640w, ${SH.picPath(p, 1280)} 1280w" sizes="${o.sizes || '(max-width:600px) 100vw, 560px'}" alt="${SH.esc(o.alt || '')}" ${o.eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async"${o.style ? ` style="${o.style}"` : ''}>`;

  /* ---------------- YouTube thumbnails (local WebP, opens YouTube) ---------------- */
  SH.ytUrl = (v) => v.short ? `https://www.youtube.com/shorts/${v.id}` : `https://www.youtube.com/watch?v=${v.id}`;
  SH.vcard = (v, o = {}) => `<a class="vcard${o.wide ? ' wide' : ''}" href="${SH.ytUrl(v)}" target="_blank" rel="noopener"><span class="sr-only">YouTube: </span><div class="th" style="background-image:url(assets/video/${v.id}.webp)"><span class="no">GUIDE ${v.no}</span><span class="pl">${SH.icon('play', 'lg')}</span><span class="ty">${v.short ? 'Shorts' : 'YouTube'}</span></div><div class="b">${SH.esc(SH.t(v.t))}<span class="hint">${SH.icon('youtube', 'sm')}${SH.L('Watch the video — easier to follow', 'Tonton video — lebih mudah diikuti')}</span></div></a>`;
  SH.vrow = (v) => SH.vcard(v, { wide: true });
  SH.video = (prop, id) => (SH.PROPS[prop].videos || []).find((v) => v.id === id);

  /* ---------------- placeholder QR (NOT a real code — decorative pattern only) ---------------- */
  SH.fakeQR = (seed = 'demo', n = 25) => {
    let h = 2166136261; for (const c of seed) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); }
    const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return ((h >>> 0) % 1000) / 1000; };
    const finder = (x, y) => `<rect x="${x}" y="${y}" width="7" height="7" fill="#2F2620"/><rect x="${x + 1}" y="${y + 1}" width="5" height="5" fill="#fff"/><rect x="${x + 2}" y="${y + 2}" width="3" height="3" fill="#2F2620"/>`;
    let r = '';
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const inF = (x < 8 && y < 8) || (x > n - 9 && y < 8) || (x < 8 && y > n - 9); if (!inF && rnd() > .52) r += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
    return `<svg viewBox="-2 -2 ${n + 4} ${n + 4}" shape-rendering="crispEdges" role="img" aria-label="${SH.L('Placeholder pattern — not a real QR code', 'Corak contoh — bukan kod QR sebenar')}"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><g fill="#2F2620">${r}</g>${finder(0, 0)}${finder(n - 7, 0)}${finder(0, n - 7)}</svg>`;
  };

  /* ---------------- countdown (one global ticker) ---------------- */
  SH.countdown = (targetMs) => `<div class="cd" data-cd="${targetMs}" role="timer" aria-live="off">${['d', 'h', 'm', 's'].map((k) => `<div><b data-u="${k}">0</b><span>${{ d: SH.L('days', 'hari'), h: SH.L('hrs', 'jam'), m: SH.L('min', 'minit'), s: SH.L('sec', 'saat') }[k]}</span></div>`).join('')}</div>`;
  const tick = () => {
    SH.$$('[data-cd]').forEach((el) => {
      let s = Math.max(0, Math.floor((+el.dataset.cd - SH.nowMs()) / 1000));
      const v = { d: Math.floor(s / 86400), h: Math.floor(s % 86400 / 3600), m: Math.floor(s % 3600 / 60), s: s % 60 };
      Object.keys(v).forEach((k) => { const b = el.querySelector(`[data-u="${k}"]`); if (b) b.textContent = String(v[k]).padStart(k === 'd' ? 1 : 2, '0'); });
      if (s === 0 && !el.dataset.fired) { el.dataset.fired = 1; document.dispatchEvent(new CustomEvent('sh:clock')); }
    });
  };
  setInterval(tick, 1000); SH.tick = tick;

  /* ---------------- stepper with fill line ---------------- */
  SH.stepperHTML = (labels, cur) => `<div class="stepper" role="list"><i class="fill" style="width:calc((100% - 72px) * ${labels.length > 1 ? Math.min(cur, labels.length - 1) / (labels.length - 1) : 0})"></i>${labels.map((l, i) => `<div class="st ${i < cur ? 'done' : i === cur ? 'on' : ''}" role="listitem" ${i === cur ? 'aria-current="step"' : ''}><b>${i < cur ? SH.icon('check', 'sm') : i + 1}</b><span>${l}</span></div>`).join('')}</div>`;

  /* ---------------- tap chips (no typing) ---------------- */
  SH.chips = (name, items, value, o = {}) => `<div class="tchips ${o.cls || ''}" data-chips="${name}" ${o.multi ? 'data-multi="1"' : ''} role="group" ${o.label ? `aria-label="${SH.esc(o.label)}"` : ''}>${items.map((it) => {
    const v = String(it.v), on = o.multi ? (value || []).map(String).includes(v) : String(value) === v;
    return `<button type="button" data-v="${SH.esc(v)}" aria-pressed="${on}" ${it.disabled ? 'disabled' : ''}>${it.ic ? SH.icon(it.ic, 'sm') : ''}${it.sw ? `<i style="background:${it.sw}"></i>` : ''}${it.label}${it.sub ? ` <span class="sub">${it.sub}</span>` : ''}</button>`;
  }).join('')}</div>`;
  SH.chipVal = (root, name) => { const g = (root || document).querySelector(`[data-chips="${name}"]`); if (!g) return null; const on = [...g.querySelectorAll('[aria-pressed=true]')].map((b) => b.dataset.v); return g.dataset.multi ? on : (on[0] ?? null); };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.tchips button[data-v]'); if (!b || b.disabled) return;
    const g = b.closest('.tchips');
    if (g.dataset.multi) b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true');
    else g.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b));
    g.dispatchEvent(new CustomEvent('chips', { bubbles: true, detail: { name: g.dataset.chips, value: SH.chipVal(g.parentElement, g.dataset.chips) } }));
  });
  /* time-slot helper: '15:00'..'22:00' every 30 min */
  SH.slots = (from, to, step = 30) => { const r = []; let [h, m] = from.split(':').map(Number); const [th, tm] = to.split(':').map(Number); while (h * 60 + m <= th * 60 + tm) { r.push(`${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`); m += step; h += Math.floor(m / 60); m %= 60; } return r; };
  SH.timeChips = (name, from, to, value, o = {}) => SH.chips(name, SH.slots(from, to, o.step || 30).map((v) => ({ v, label: SH.fmtTime(v) })), value, o);

  /* ---------------- tap calendar (date range or single date) ---------------- */
  SH.datePicker = (el, o) => {
    const st = { s: o.start || null, e: o.end || null, view: null };
    const base = SH.parse(st.s || o.min || SH.myToday()); st.view = new Date(base.getFullYear(), base.getMonth(), 1);
    const busy = o.busy || new Set(), min = o.min || null, max = o.max || null, today = SH.myToday();
    const rangeFree = (a, b) => { for (let d = a; d < b; d = SH.addIso(d, 1)) if (busy.has(d)) return false; return true; };
    const draw = () => {
      const y = st.view.getFullYear(), m = st.view.getMonth(), first = new Date(y, m, 1), lead = (first.getDay() + 6) % 7, days = new Date(y, m + 1, 0).getDate();
      const wd = SH.lang === 'ms' ? ['Isn', 'Sel', 'Rab', 'Kha', 'Jum', 'Sab', 'Ahd'] : ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
      let cells = '';
      for (let i = 0; i < lead; i++) cells += '<button type="button" class="out" tabindex="-1" aria-hidden="true"></button>';
      for (let d = 1; d <= days; d++) {
        const iso = SH.iso(new Date(y, m, d)), isBusy = busy.has(iso);
        const dis = (min && iso < min) || (max && iso > max) || (o.single ? isBusy : (!st.s || st.e) && isBusy);
        const cls = [isBusy ? 'busy' : '', iso === today ? 'today' : '', iso === st.s ? 's' : '', iso === st.e ? 'e' : '', st.s && st.e && iso > st.s && iso < st.e ? 'inr' : '', [5, 6].includes(new Date(y, m, d).getDay()) ? 'we' : ''].join(' ');
        cells += `<button type="button" class="${cls}" data-d="${iso}" ${dis ? 'disabled' : ''} aria-label="${SH.fmtDate(iso, { long: true, y: true })}${isBusy ? ' — ' + SH.L('booked', 'sudah ditempah') : ''}" aria-pressed="${iso === st.s || iso === st.e}">${d}</button>`;
      }
      const hint = o.single ? '' : !st.s ? SH.L('Tap the check-in date', 'Tekan tarikh check-in') : !st.e ? SH.L('Now tap the checkout date', 'Sekarang tekan tarikh checkout') : `${SH.fmtDate(st.s)} → ${SH.fmtDate(st.e)} · ${SH.nights(st.s, st.e)} ${SH.L('night(s)', 'malam')}`;
      el.innerHTML = `<div class="dp"><div class="dp-h"><button type="button" class="icon-btn" data-dm="-1" aria-label="${SH.L('Previous month', 'Bulan sebelum')}">${SH.icon('left')}</button><b>${SH.fmtMonth(y, m + 1)}</b><button type="button" class="icon-btn" data-dm="1" aria-label="${SH.L('Next month', 'Bulan seterusnya')}">${SH.icon('right')}</button></div>
        <div class="dp-g">${wd.map((w) => `<span class="wd">${w}</span>`).join('')}${cells}</div>
        <div class="dp-legend"><span>● ${SH.L('Booked night', 'Malam ditempah')}</span><span>◯ ${SH.L('Today', 'Hari ini')}</span>${hint ? `<b style="color:var(--mocha-900)">${hint}</b>` : ''}</div></div>`;
      el.querySelectorAll('[data-dm]').forEach((b) => b.onclick = () => { st.view = new Date(y, m + +b.dataset.dm, 1); draw(); });
      el.querySelectorAll('[data-d]').forEach((b) => b.onclick = () => {
        const d = b.dataset.d;
        if (o.single) { st.s = d; draw(); o.onChange && o.onChange(d); return; }
        if (!st.s || st.e || d <= st.s) { if (busy.has(d)) return; st.s = d; st.e = null; }
        else if (rangeFree(st.s, d)) st.e = d;
        else { SH.toast(SH.L('Those dates include a booked night', 'Tarikh itu termasuk malam yang sudah ditempah'), 'bad'); if (!busy.has(d)) { st.s = d; st.e = null; } }
        draw(); o.onChange && o.onChange(st.s, st.e);
      });
    };
    draw();
    return { get: () => ({ start: st.s, end: st.e }), set: (s, e) => { st.s = s; st.e = e; if (s) { const b = SH.parse(s); st.view = new Date(b.getFullYear(), b.getMonth(), 1); } draw(); }, redraw: draw };
  };

  /* ---------------- tiny charts ---------------- */
  SH.spark = (vals, color = '#8C7166') => { const mx = Math.max(...vals, 1), mn = Math.min(...vals, 0), w = 64, h = 26; const pts = vals.map((v, i) => `${(i / Math.max(vals.length - 1, 1) * w).toFixed(1)},${(h - 2 - (v - mn) / (mx - mn || 1) * (h - 4)).toFixed(1)}`).join(' '); return `<svg class="spark" viewBox="0 0 ${w} ${h}" aria-hidden="true"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`; };
  SH.ago = (iso) => { const s = (SH.nowMs() - new Date(iso).getTime()) / 1000; if (s < 60) return SH.L('just now', 'baru tadi'); if (s < 3600) return SH.L(`${Math.floor(s / 60)} min ago`, `${Math.floor(s / 60)} minit lalu`); if (s < 86400) return SH.L(`${Math.floor(s / 3600)} h ago`, `${Math.floor(s / 3600)} jam lalu`); return SH.L(`${Math.floor(s / 86400)} d ago`, `${Math.floor(s / 86400)} hari lalu`); };

  SH.nameTables = (root) => { if (!root) return; const seen = {}; root.querySelectorAll('.table-wrap[role=region]').forEach((w) => { const c = w.closest('section,.card,.section'), h = c && c.querySelector('h1,h2,h3'); let n = (h ? h.textContent.trim() : '') || SH.L('Table', 'Jadual'); seen[n] = (seen[n] || 0) + 1; if (seen[n] > 1) n += ' ' + seen[n]; w.setAttribute('aria-label', n); }); };
  SH.demoBar = (extra = '') => `<div class="demo-bar" role="region" aria-label="${SH.L('Demo mode', 'Mod demo')}"><b>DEMO</b><span>${SH.L('Fictional data · no real payments, codes or bookings', 'Data rekaan · tiada bayaran, kod atau tempahan sebenar')}</span>${SH.clockOffset ? `<span>🕒 ${SH.fmtNow()} (MYT)</span>` : ''}${extra}<button type="button" data-reset>${SH.L('Reset demo', 'Set semula demo')}</button></div>`;
  document.addEventListener('click', (e) => { if (e.target.closest('[data-reset]')) { if (confirm(SH.L('Reset all demo data?', 'Set semula semua data demo?'))) SH.reset(); } });
  SH.langToggle = () => `<div class="lang" role="group" aria-label="Language / Bahasa"><button type="button" data-lang="ms" aria-pressed="${SH.lang === 'ms'}">BM</button><button type="button" data-lang="en" aria-pressed="${SH.lang === 'en'}">EN</button></div>`;
  /* api.whatsapp.com/send keeps emoji intact (the wa.me redirect turns them into � on some devices) */
  SH.wa = (num, msg) => `https://api.whatsapp.com/send?${num ? 'phone=' + String(num).replace(/\D/g, '') + '&' : ''}text=${encodeURIComponent(msg)}`;
  SH.waFix = (url) => { const m = /^https:\/\/wa\.me\/(\d*)\?text=(.*)$/.exec(url || ''); return m ? `https://api.whatsapp.com/send?${m[1] ? 'phone=' + m[1] + '&' : ''}text=${m[2]}` : url; };
  SH.liveLinks = SH.liveLinks || {}; // guest links made in this tab (memory only, never stored)

  /* Host-only door for index.html and host.html (DEMO).
     A demo door only — anyone can read this file, so it is NOT security. In LIVE mode the host signs in
     with Google and the server checks the host's e-mail before any data is sent. Guests only ever get guest.html?b=… links. */
  const GATE_KEY = 'sh7_hostgate', GATE_HASH = 'bhjdxw', GATE_HOURS = 12;
  const gateHash = (s) => { let x = 5381; for (const c of s) x = ((x * 33) ^ c.charCodeAt(0)) >>> 0; return x.toString(36); };
  SH.hostOk = () => +(localStorage.getItem(GATE_KEY) || 0) > Date.now();
  SH.hostLock = () => { localStorage.removeItem(GATE_KEY); location.reload(); };
  document.addEventListener('click', (e) => { if (e.target.closest('[data-hostlock]')) { e.preventDefault(); SH.hostLock(); } });
  SH.hostGate = () => {
    if (SH.hostOk()) return true;
    const L = SH.L;
    document.title = 'SafeHauss · Host';
    document.body.innerHTML = `<main class="wrap" id="main" style="min-height:100vh;display:grid;place-items:center;padding:24px 16px">
      <form class="card" id="gateF" style="width:100%;max-width:400px" autocomplete="off">
        <img class="logo" src="assets/brand/safehauss-logo.png" alt="SafeHauss" height="40" style="margin-bottom:14px">
        <div class="row" style="gap:8px;margin-bottom:6px">${SH.icon('lock')}<h1 style="font-size:20px">${L('Host only', 'Host sahaja')}</h1></div>
        <p class="small muted" style="margin-bottom:14px">${L('This page is for the SafeHauss host. Guests: please open the private link the host sent you on WhatsApp.', 'Halaman ini untuk host SafeHauss. Tetamu: sila buka pautan peribadi yang host hantar di WhatsApp.')}</p>
        <div class="field"><label for="gateC">${L('Host code', 'Kod host')}</label><input class="input" id="gateC" type="password" autocomplete="off" required></div>
        <p class="small" id="gateM" role="alert" style="color:var(--danger,#B42318);min-height:1.2em;margin:6px 0"></p>
        <button class="btn primary block lg" type="submit">${SH.icon('unlock')}${L('Enter', 'Masuk')}</button>
        <div class="notice neutral" style="margin-top:14px">${SH.icon('info')}<div class="tiny">${L('DEMO door only — not real security. In the live version the host signs in with Google and the server checks the host e-mail.', 'Pintu DEMO sahaja — bukan keselamatan sebenar. Dalam versi live, host log masuk dengan Google dan server menyemak e-mel host.')}</div></div>
        <div class="row" style="justify-content:flex-end;margin-top:12px">${SH.langToggle()}</div>
      </form></main>`;
    const f = document.getElementById('gateF'), c = document.getElementById('gateC');
    c.focus();
    f.onsubmit = (e) => {
      e.preventDefault();
      if (gateHash(c.value.trim().toUpperCase()) === GATE_HASH) { localStorage.setItem(GATE_KEY, String(Date.now() + GATE_HOURS * 3600e3)); location.reload(); }
      else { document.getElementById('gateM').textContent = L('Wrong code', 'Kod salah'); c.select(); }
    };
    document.addEventListener('sh:lang', () => { if (!SH.hostOk()) SH.hostGate(); }, { once: true });
    return false;
  };
})();
