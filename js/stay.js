/* =========================================================
   SafeHauss — PUBLIC sales pages (kajang2.html, kk.html)
   For people who have NOT booked yet. Public info only:
   area, photos, facilities, nearby places, rates and which nights are free.
   NEVER: unit number, mailbox, PINs, Wi-Fi password, parking bay, guest data.
   Availability comes from the server action public.avail (dates only).
   No payment happens here — booking goes to WhatsApp or Airbnb.
   ========================================================= */
(function () {
  const { icon, t, L, esc, $, $$ } = SH;
  const PROP = document.body.dataset.prop;
  const P = SH.PROPS[PROP];
  if (!P) return;

  /* ---------------- sales copy (public) ---------------- */
  const COPY = {
    kj: {
      title: { en: 'Family apartment in Kajang 2', ms: 'Apartment keluarga di Kajang 2' },
      tag: { en: '2 bedrooms for up to 5 guests, with a pool, playground and a 24-hour CAFé by 7-Eleven downstairs. Close to UKM, UNITEN and the MRT.', ms: '2 bilik untuk sehingga 5 orang, dengan kolam, taman permainan dan CAFé by 7-Eleven 24 jam di bawah. Dekat UKM, UNITEN dan MRT.' },
      area: { en: 'Residensi Rimbun @ Canopy Hills, Kajang 2, Selangor', ms: 'Residensi Rimbun @ Canopy Hills, Kajang 2, Selangor' },
      facts: [['users', { en: 'Up to 5 guests', ms: 'Sehingga 5 orang' }], ['bed', { en: '2 bedrooms · 4 beds', ms: '2 bilik · 4 katil' }], ['bath', { en: '1 bathroom', ms: '1 bilik air' }], ['car', { en: '1 free parking bay', ms: '1 parking percuma' }], ['key', { en: 'Self check-in', ms: 'Self check-in' }]],
      why: [
        ['users', { en: 'Room for the whole family', ms: 'Muat satu keluarga' }, { en: 'Queen bed in the master, single + pull-out in Room 2, and an extra mattress for the 5th guest.', ms: 'Katil queen di bilik utama, single + pull-out di Bilik 2, dan tilam tambahan untuk orang ke-5.' }],
        ['pool', { en: 'Pool & playground', ms: 'Kolam & taman permainan' }, { en: 'Level 6 pool, kids’ playground and a Sky Garden on the rooftop.', ms: 'Kolam Tingkat 6, taman permainan kanak-kanak dan Sky Garden di rooftop.' }],
        ['star', { en: 'Shops right downstairs', ms: 'Kedai betul-betul di bawah' }, { en: '24-hour CAFé by 7-Eleven, mini marts, a restaurant and self-service laundry in the building.', ms: 'CAFé by 7-Eleven 24 jam, mini market, restoran dan dobi layan diri dalam bangunan.' }],
        ['car', { en: 'Free resident parking', ms: 'Parking resident percuma' }, { en: 'One covered resident bay included with your stay.', ms: 'Satu petak parking resident berbumbung disediakan.' }],
        ['book', { en: 'Near universities', ms: 'Dekat universiti' }, { en: 'UKM, UNITEN, New Era, GMI and UniKL MFI nearby: great for convocation and registration days.', ms: 'UKM, UNITEN, New Era, GMI dan UniKL MFI berdekatan: sesuai untuk hari konvo dan pendaftaran.' }],
        ['key', { en: 'Easy self check-in', ms: 'Self check-in mudah' }, { en: 'Step-by-step photo guide in your own stay link. Arrive any time after 3 PM.', ms: 'Panduan bergambar langkah demi langkah dalam link penginapan anda. Sampai bila-bila selepas 3 petang.' }]
      ],
      amen: [['tv', { en: 'Smart TV & Wi-Fi', ms: 'Smart TV & Wi-Fi' }], ['sun', { en: 'Aircond (master & living room)', ms: 'Aircond (bilik utama & ruang tamu)' }], ['cook', { en: 'Kitchen & gas hob', ms: 'Dapur & dapur gas' }], ['cook', { en: 'Fridge & microwave', ms: 'Peti sejuk & microwave' }], ['cook', { en: 'Coway hot & cold water', ms: 'Coway air panas & sejuk' }], ['bulb', { en: 'Water heater', ms: 'Water heater' }], ['home', { en: 'Iron & hair dryer', ms: 'Seterika & pengering rambut' }], ['bed', { en: 'Fresh linen & towels', ms: 'Cadar & tuala bersih' }], ['pool', { en: 'Pool, playground, surau', ms: 'Kolam, taman permainan, surau' }], ['car', { en: '1 free resident bay', ms: '1 petak resident percuma' }]],
      near: [['book', 'uni', { en: '6 universities & colleges', ms: '6 universiti & kolej' }, 'UKM · UNITEN · New Era'], ['star', 'shop', { en: 'Malls & groceries', ms: 'Mall & barang dapur' }, 'Econsave · MYDIN · EVO Mall'], ['globe', 'needs', { en: 'KTM & MRT Kajang', ms: 'KTM & MRT Kajang' }, { en: 'Train into Kuala Lumpur', ms: 'Tren ke Kuala Lumpur' }], ['cook', 'dinner', { en: 'Sate Kajang & local food', ms: 'Sate Kajang & makanan tempatan' }, { en: 'Plus 24-hour mamak', ms: 'Serta mamak 24 jam' }]],
      origin: SH.NEARBY_ORIGIN.kj,
      mapQ: 'Residensi Rimbun Canopy Hills Kajang 2',
      trips: [
        ['users', { en: 'Family holiday', ms: 'Cuti keluarga' }, { en: 'Kids love the pool and playground; you get a full kitchen, a fridge and a 7-Eleven downstairs for late-night snacks.', ms: 'Anak-anak suka kolam dan taman permainan; anda dapat dapur penuh, peti sejuk dan 7-Eleven di bawah untuk snek lewat malam.' }],
        ['book', { en: 'Convocation / university', ms: 'Konvo / universiti' }, { en: 'UKM, UNITEN, New Era and GMI are a short drive away. Room for parents and siblings, and free parking.', ms: 'UKM, UNITEN, New Era dan GMI hanya sebentar memandu. Muat untuk ibu bapa dan adik-beradik, dengan parking percuma.' }],
        ['tool', { en: 'Work trip', ms: 'Urusan kerja' }, { en: 'Wi-Fi, a quiet home base and quick access to the highway, KTM and MRT Kajang.', ms: 'Wi-Fi, tempat tenang dan akses cepat ke lebuh raya, KTM dan MRT Kajang.' }],
        ['sparkle', { en: 'Weekend getaway', ms: 'Hujung minggu santai' }, { en: 'Sate Kajang for dinner, Bukit Broga at sunrise, Putrajaya and KL within easy reach.', ms: 'Sate Kajang untuk makan malam, Bukit Broga waktu subuh, Putrajaya dan KL mudah dicapai.' }]
      ]
    },
    kk: {
      title: { en: 'City & river views in Kota Kinabalu', ms: 'Pemandangan bandar & sungai di Kota Kinabalu' },
      tag: { en: 'Choose a studio, a family apartment or the entire home for up to 7 guests at Sutera Bay, with a pool and self check-in.', ms: 'Pilih studio, apartment keluarga atau seluruh rumah untuk sehingga 7 orang di Sutera Bay, dengan kolam dan self check-in.' },
      area: { en: 'Sutera Bay, Sadong Jaya, Kota Kinabalu, Sabah', ms: 'Sutera Bay, Sadong Jaya, Kota Kinabalu, Sabah' },
      facts: [['users', { en: 'Up to 7 guests', ms: 'Sehingga 7 orang' }], ['door', { en: '3 ways to book', ms: '3 pilihan ruang' }], ['view', { en: 'City & river view', ms: 'Pemandangan bandar & sungai' }], ['pool', { en: 'Pool · Level 5', ms: 'Kolam · Tingkat 5' }], ['key', { en: 'Self check-in', ms: 'Self check-in' }]],
      why: [
        ['door', { en: 'Pick the space you need', ms: 'Pilih ruang ikut keperluan' }, { en: 'Studio for 3, family apartment for 4, or both together for 7. Each space has its own door.', ms: 'Studio untuk 3, apartment keluarga untuk 4, atau kedua-duanya untuk 7. Setiap ruang ada pintu sendiri.' }],
        ['view', { en: 'Wake up to the view', ms: 'Bangun dengan pemandangan' }, { en: 'Big windows over the city and river: lovely at sunset and at night.', ms: 'Tingkap besar menghadap bandar dan sungai: cantik waktu senja dan malam.' }],
        ['pool', { en: 'Pool & garden deck', ms: 'Kolam & dek taman' }, { en: 'Level 5 pool with shaded benches and a garden. Open 9 AM – 9 PM, closed Mondays.', ms: 'Kolam Tingkat 5 dengan bangku berteduh dan taman. Buka 9 pagi – 9 malam, tutup Isnin.' }],
        ['cook', { en: 'Cook your own meals', ms: 'Masak sendiri' }, { en: 'Kitchenette with fridge, microwave, kettle and a water filter.', ms: 'Kitchenette dengan peti sejuk, microwave, cerek dan penapis air.' }],
        ['map', { en: 'Easy to get around KK', ms: 'Mudah ke mana-mana di KK' }, { en: 'Imago, Suria Sabah, Tanjung Aru Beach and Jesselton Point ferries are all a short drive away.', ms: 'Imago, Suria Sabah, Pantai Tanjung Aru dan feri Jesselton Point semuanya dekat dengan kereta.' }],
        ['key', { en: 'Simple self check-in', ms: 'Self check-in mudah' }, { en: 'Collect your card in the lobby and go straight up. Photo guide included.', ms: 'Ambil kad di lobi dan terus naik. Panduan bergambar disediakan.' }]
      ],
      amen: [['view', { en: 'City & river view', ms: 'Pemandangan bandar & sungai' }], ['sun', { en: 'Aircond', ms: 'Aircond' }], ['tv', { en: 'TV', ms: 'TV' }], ['cook', { en: 'Kitchenette', ms: 'Kitchenette' }], ['cook', { en: 'Fridge, microwave, kettle', ms: 'Peti sejuk, microwave, cerek' }], ['cook', { en: 'Water filter', ms: 'Penapis air' }], ['bulb', { en: 'Water heater', ms: 'Water heater' }], ['bed', { en: 'Fresh linen & towels', ms: 'Cadar & tuala bersih' }], ['pool', { en: 'Pool · Level 5', ms: 'Kolam · Tingkat 5' }], ['wifi', { en: 'Open Wi-Fi on Level 10', ms: 'Wi-Fi terbuka Tingkat 10' }], ['car', { en: 'Paid building parking', ms: 'Parking bangunan berbayar' }]],
      near: [['star', 0, { en: 'Imago & Suria Sabah', ms: 'Imago & Suria Sabah' }, { en: 'Big malls', ms: 'Pusat beli-belah besar' }], ['sun', 0, { en: 'Tanjung Aru Beach', ms: 'Pantai Tanjung Aru' }, { en: 'Sunset by the sea', ms: 'Matahari terbenam tepi laut' }], ['book', 1, { en: 'Universiti Malaysia Sabah', ms: 'Universiti Malaysia Sabah' }, 'UMS'], ['cook', 2, { en: 'Seafood & night market', ms: 'Makanan laut & pasar malam' }, { en: 'Waterfront', ms: 'Tepi laut' }]],
      origin: 'Sutera Bay Kota Kinabalu Sabah',
      mapQ: 'Sutera Bay Tower A Kota Kinabalu',
      trips: [
        ['users', { en: 'Family / big group', ms: 'Keluarga / kumpulan besar' }, { en: 'Book the Entire Home: 5 beds for up to 7 guests, two kitchenettes and the pool downstairs.', ms: 'Tempah Seluruh Rumah: 5 katil untuk sehingga 7 orang, dua kitchenette dan kolam di bawah.' }, 'entire'],
        ['sparkle', { en: 'Couple / small trip', ms: 'Pasangan / trip kecil' }, { en: 'Room 1 studio: queen + single bed, a kitchenette and the night view, at the best price.', ms: 'Studio Room 1: katil queen + single, kitchenette dan pemandangan malam, dengan harga paling jimat.' }, 'room1'],
        ['book', { en: 'Convocation / UMS', ms: 'Konvo / UMS' }, { en: 'Room 2 fits 4: a queen bedroom plus 2 singles in the living area, with a dining table for the family.', ms: 'Room 2 muat 4: bilik queen serta 2 single di ruang tamu, dengan meja makan untuk keluarga.' }, 'room2'],
        ['map', { en: 'Island hopping & city', ms: 'Pulau & bandar' }, { en: 'Jesselton Point ferries and the city centre are a short drive away. Come back to the pool after the beach.', ms: 'Feri Jesselton Point dan pusat bandar dekat dengan kereta. Balik dari pantai terus ke kolam.' }, 'room2']
      ]
    }
  }[PROP];

  const FAQ = [
    [{ en: 'How do I book direct?', ms: 'Bagaimana cara tempah terus?' }, { en: 'Pick your dates below and tap “Book on WhatsApp”. Your dates, guests and estimate are filled in for you. The host confirms availability and sends payment details. No payment happens on this page.', ms: 'Pilih tarikh di bawah dan tekan “Tempah di WhatsApp”. Tarikh, bilangan tetamu dan anggaran harga diisi automatik. Host sahkan kekosongan dan beri cara bayaran. Tiada bayaran dibuat di laman ini.' }],
    [{ en: 'Is there a deposit?', ms: 'Ada deposit?' }, () => ({ en: `Direct bookings pay a refundable RM${dep()} deposit. It is returned within ${P.refundDays || 3} days after checkout if there is no damage or missing item.`, ms: `Tempahan terus ada deposit RM${dep()} yang dikembalikan. Ia dipulangkan dalam ${P.refundDays || 3} hari selepas checkout jika tiada kerosakan atau barang hilang.` })],
    [{ en: 'Why is Airbnb a different price?', ms: 'Kenapa harga Airbnb lain?' }, { en: 'Airbnb adds its own platform fees, so the total there is usually higher. Booking direct gets you our direct rate. Airbnb bookings follow Airbnb’s own terms.', ms: 'Airbnb ada caj platform sendiri, jadi jumlah di sana biasanya lebih tinggi. Tempah terus dapat harga direct kami. Tempahan Airbnb ikut terma Airbnb.' }],
    [{ en: 'Check-in and checkout times?', ms: 'Waktu check-in dan checkout?' }, { en: `Check-in from ${P.checkIn}, checkout by ${P.checkOut}. Early check-in or late checkout depends on the calendar: just ask.`, ms: `Check-in dari ${SH.fmtTime('15:00')}, checkout sebelum ${SH.fmtTime('11:00')}. Check-in awal atau checkout lewat bergantung kalendar: tanya sahaja.` }],
    [{ en: 'How does self check-in work?', ms: 'Bagaimana self check-in?' }, { en: 'After you book, you get your own stay link with a step-by-step photo guide. Access details open on your arrival day.', ms: 'Selepas tempah, anda dapat link penginapan sendiri dengan panduan bergambar langkah demi langkah. Maklumat akses dibuka pada hari ketibaan.' }],
    PROP === 'kj'
      ? [{ en: 'Is parking included?', ms: 'Parking disediakan?' }, { en: 'Yes, one resident bay is included. Bringing a second car? Tell us at least 3 days before so we can arrange visitor parking.', ms: 'Ya, satu petak resident disediakan. Bawa kereta kedua? Beritahu sekurang-kurangnya 3 hari awal supaya kami uruskan parking pelawat.' }]
      : [{ en: 'Is parking included?', ms: 'Parking disediakan?' }, { en: 'Parking is paid, inside the building: first 15 min free, RM2 for the first 2 hours, then RM1 per hour. Park in any empty bay not marked RESERVED.', ms: 'Parking berbayar dalam bangunan: 15 minit pertama percuma, RM2 untuk 2 jam pertama, kemudian RM1 sejam. Parking di mana-mana petak kosong tanpa label RESERVED.' }],
    PROP === 'kk'
      ? [{ en: 'Do Room 1 and Room 2 share space?', ms: 'Room 1 dan Room 2 berkongsi ruang?' }, P.dualKey]
      : [{ en: 'How many guests can stay?', ms: 'Berapa ramai boleh menginap?' }, { en: 'Up to 5 guests, strictly. This keeps the home comfortable and within building rules.', ms: 'Maksimum 5 orang, tetap. Ini supaya rumah selesa dan ikut peraturan bangunan.' }],
    [{ en: 'Smoking, pets or parties?', ms: 'Merokok, haiwan atau parti?' }, { en: 'Sorry, no smoking, no pets and no parties. Quiet hours are 10 PM – 8 AM.', ms: 'Maaf, tiada merokok, haiwan peliharaan atau parti. Waktu senyap 10 malam – 8 pagi.' }]
  ];

  /* ---------------- state ---------------- */
  const UNITS = Object.keys(P.units);
  const qs = new URLSearchParams(location.search);
  const S = {
    unit: UNITS.includes(qs.get('unit')) ? qs.get('unit') : UNITS[0] === 'kj' ? 'kj' : 'room2',
    ci: null, co: null, g: 2, mo: null, tab: 'all', near: 0, trip: null, uf: 'all'
  };
  const AV = { busy: {}, rates: null, deposit: null, live: false, loading: true, updated: null };
  const today = SH.myToday();
  { const d = SH.parse(today); S.mo = [d.getFullYear(), d.getMonth()]; }

  const rate = (u = S.unit) => { const r = AV.rates && AV.rates[u]; return r && r.wd ? r : SH.RATES[PROP][u]; };
  const ota = (u = S.unit) => (SH.OTA_RATES[PROP] || {})[u] || {};
  const dep = () => AV.deposit || P.units[S.unit].deposit || 100;
  const nightRate = (iso, u) => { const r = rate(u); return SH.isWeekend(SH.parse(iso)) ? r.we : r.wd; };
  const fromPrice = () => Math.min(...UNITS.map((u) => rate(u).wd));
  const busySet = (u = S.unit) => { const s = new Set(); (AV.busy[u] || []).forEach(([a, b]) => { for (let d = a; d < b; d = SH.addIso(d, 1)) s.add(d); }); return s; };
  const airbnb = () => P.units[S.unit].airbnb || P.airbnb;
  const unitName = (u = S.unit) => PROP === 'kj' ? L('Entire apartment', 'Seluruh apartment') : t(P.units[u].label).split(' · ')[0];
  const unitSub = (u) => t(P.units[u].label).split(' · ')[1] || '';

  /* ---------------- gallery ---------------- */
  const kindOf = (g) => {
    if (g[4] === 'near') return 'near'; if (g[4] === 'fac') return 'fac'; if (g[4] === 'bld') return 'bld';
    const f = g[0];
    if (/bath|shower|toilet/.test(f)) return 'bath';
    if (/kitchen|fridge|microwave|sink|kitchenette/.test(f)) return 'kitchen';
    if (/living|dining|tv|overview|sofa/.test(f) && !/beds-|bed-|bedroom/.test(f)) return 'living';
    if (/bed|room1$|room1\.|night|window|ironing|iron/.test(f)) return 'bed';
    return 'living';
  };
  const TABS = [['all', { en: 'All', ms: 'Semua' }], ['bed', { en: 'Bedrooms', ms: 'Bilik tidur' }], ['living', { en: 'Living & dining', ms: 'Ruang tamu' }], ['kitchen', { en: 'Kitchen', ms: 'Dapur' }], ['bath', { en: 'Bathroom', ms: 'Bilik air' }], ['fac', { en: 'Facilities', ms: 'Kemudahan' }], ['bld', { en: 'Building & view', ms: 'Bangunan & view' }], ['near', { en: 'Nearby', ms: 'Sekitar' }]];
  const photos = P.gallery.map((g) => ({ p: g[0].startsWith('../') ? 'assets/photos/' + g[0] : 'assets/photos/' + g[0], cap: t({ en: g[1], ms: g[2] }), kind: kindOf(g), unit: g[3] }));
  const shown = () => photos.filter((x) => (S.tab === 'all' || x.kind === S.tab) && (S.uf === 'all' || x.unit === 'all' || x.unit === S.uf));
  const heroPics = (P.galleryHome || []).map((f) => photos.find((x) => x.p.endsWith('/' + f))).filter(Boolean);

  /* ---------------- sections ---------------- */
  const sec = (id, eyebrow, title, body, cls = '') => `<section class="s-sec ${cls}" id="${id}"><div class="s-wrap"><div class="s-head reveal">${eyebrow ? `<div class="eyebrow">${eyebrow}</div>` : ''}<h2>${title}</h2></div>${body}</div></section>`;

  const nav = () => `<header class="s-top" id="sTop"><div class="s-wrap row spread">
    <a href="#" class="row" style="gap:10px;text-decoration:none" aria-label="SafeHauss"><img class="logo" src="assets/brand/safehauss-logo.png" alt="SafeHauss" height="30"></a>
    <nav class="s-links" aria-label="${L('Sections', 'Bahagian')}"><a href="#gallery">${L('Photos', 'Gambar')}</a>${PROP === 'kk' ? `<a href="#spaces">${L('Spaces', 'Ruang')}</a><a href="#plan">${L('Floor plan', 'Pelan')}</a>` : ''}<a href="#amen">${L('Facilities', 'Kemudahan')}</a><a href="#where">${L('Location', 'Lokasi')}</a><a href="#book">${L('Rates', 'Harga')}</a></nav>
    <div class="row" style="gap:8px"><span id="langSlot">${SH.langToggle()}</span><a class="btn primary sm s-hide-m" href="#book">${icon('calendar', 'sm')}${L('Check dates', 'Semak tarikh')}</a></div>
  </div></header>`;

  const hero = () => {
    const pics = heroPics.length >= 5 ? heroPics : photos.slice(0, 5);
    return `<section class="s-hero"><div class="s-wrap">
      <div class="s-mosaic">${pics.slice(0, 5).map((x, i) => `<button type="button" class="m${i}" data-pic="${esc(x.p)}" aria-label="${esc(x.cap)}">${SH.pic(x.p, { alt: x.cap, eager: i === 0, sizes: i === 0 ? '(max-width:760px) 100vw, 640px' : '320px' })}</button>`).join('')}
        <button type="button" class="s-allpics" data-allpics>${icon('image', 'sm')}${L(`All ${photos.length} photos`, `Semua ${photos.length} gambar`)}</button></div>
      <div class="s-hero-txt reveal">
        <div class="row wrapf" style="gap:8px"><span class="chip neutral">${icon('map', 'sm')}${t(COPY.area)}</span>${P.videos.some((v) => v.unit) ? `<a class="chip info" href="#tour">${icon('play', 'sm')}${L('Room tour videos', 'Video room tour')}</a>` : ''}</div>
        <h1>${t(COPY.title)}</h1>
        <p class="s-lead">${t(COPY.tag)}</p>
        <div class="s-facts">${COPY.facts.map(([ic, x]) => `<span>${icon(ic, 'sm')}${t(x)}</span>`).join('')}</div>
        <div class="s-price-row"><div><span class="muted small">${L('From', 'Dari')}</span> <b class="amount s-from" data-from>${SH.rm(fromPrice())}</b><span class="muted small"> / ${L('night', 'malam')}</span><div class="tiny muted">${L('Direct rate · weekday', 'Harga terus · hari biasa')}</div></div>
          <div class="row wrapf" style="gap:8px"><a class="btn primary lg" href="#book">${icon('calendar')}${L('Check dates & price', 'Semak tarikh & harga')}</a>${P.videos.some((v) => v.unit) ? `<a class="btn ghost lg" href="#tour">${icon('play')}${L('Watch tour', 'Tonton tour')}</a>` : ''}</div></div>
      </div></div></section>`;
  };

  const why = () => sec('why', L('Why guests choose us', 'Kenapa tetamu pilih kami'), L('Everything you need for an easy stay', 'Semua yang anda perlu untuk menginap dengan selesa'),
    `<div class="s-why">${COPY.why.map(([ic, h, d]) => `<div class="s-card reveal"><span class="s-ic">${icon(ic)}</span><h3>${t(h)}</h3><p>${t(d)}</p></div>`).join('')}</div>`);

  const trip = () => sec('trip', L('Quick match', 'Padanan pantas'), L('What kind of trip are you planning?', 'Trip anda macam mana?'),
    `<div class="s-trip reveal"><div class="s-trip-chips" role="group">${COPY.trips.map(([ic, h], i) => `<button type="button" data-trip="${i}" aria-pressed="${S.trip === i}">${icon(ic)}<span>${t(h)}</span></button>`).join('')}</div>
    <div class="s-trip-out" aria-live="polite">${S.trip == null ? `<p class="muted">${L('Tap one: we’ll show why this home fits.', 'Tekan satu: kami tunjuk kenapa rumah ini sesuai.')}</p>` : (() => { const x = COPY.trips[S.trip]; return `<div class="row" style="gap:14px;align-items:flex-start"><span class="s-ic big">${icon(x[0])}</span><div><h3>${t(x[1])}</h3><p style="margin-top:4px">${t(x[2])}</p>
      <div class="row wrapf" style="gap:8px;margin-top:12px">${x[3] ? `<button type="button" class="btn primary" data-pick="${x[3]}">${L('Choose', 'Pilih')} ${esc(unitName(x[3]))} · ${L('from', 'dari')} ${SH.rm(rate(x[3]).wd)}</button>` : `<a class="btn primary" href="#book">${L('See dates & price', 'Lihat tarikh & harga')}</a>`}</div></div></div>`; })()}</div></div>`);

  const spaces = () => PROP !== 'kk' ? '' : sec('spaces', L('Choose your space', 'Pilih ruang anda'), L('Three ways to stay', 'Tiga cara menginap'),
    `<p class="s-sub reveal">${t(P.dualKey)}</p>
    <div class="s-units">${UNITS.map((u) => { const U = P.units[u], v = P.videos.find((x) => x.unit === u); return `<article class="s-unit reveal${S.unit === u ? ' on' : ''}">
      <button type="button" class="s-unit-img" data-pic="${esc(U.hero)}">${SH.pic(U.hero, { alt: t(U.label), sizes: '(max-width:760px) 100vw, 380px' })}<span class="chip neutral">${icon('users', 'sm')}${L('Up to', 'Sehingga')} ${U.max}</span></button>
      <div class="s-unit-b"><h3>${esc(unitName(u))}</h3><p class="muted small">${esc(unitSub(u))}</p>
        <ul class="s-beds">${U.beds.map((b) => `<li>${icon('bed', 'sm')}${t(b)}</li>`).join('')}</ul>
        <div class="s-unit-p"><b class="amount">${SH.rm(rate(u).wd)}</b><span class="muted small"> / ${L('night', 'malam')} · ${L('weekend', 'hujung minggu')} ${SH.rm(rate(u).we)}</span></div>
        <div class="row wrapf" style="gap:8px;margin-top:12px"><button type="button" class="btn ${S.unit === u ? 'primary' : 'ghost'} sm" data-pick="${u}">${S.unit === u ? icon('check', 'sm') + L('Selected', 'Dipilih') : L('Choose', 'Pilih')}</button>${v ? `<a class="btn soft sm" href="#tour" data-tour="${v.id}">${icon('play', 'sm')}${L('Tour', 'Tour')}</a>` : ''}<button type="button" class="btn soft sm" data-plan="${u}">${icon('grid', 'sm')}${L('Plan', 'Pelan')}</button><button type="button" class="btn soft sm" data-uf="${u === 'entire' ? 'all' : u}">${icon('image', 'sm')}${L('Photos', 'Gambar')}</button></div>
      </div></article>`; }).join('')}</div>`);

  /* floor plan (KK dual-key): one plan per space, synced with the chosen space */
  const PLAN_TXT = {
    room1: [{ en: 'Private studio · up to 3 guests', ms: 'Studio private · sehingga 3 orang' }, { en: 'Your own studio, bathroom and kitchenette behind your own locked door.', ms: 'Studio, bilik air dan kitchenette anda sendiri, di sebalik pintu berkunci sendiri.' }],
    room2: [{ en: 'One-bedroom suite · up to 4 guests', ms: 'Suite 1 bilik · sehingga 4 orang' }, { en: 'Living room, a separate bedroom, your own bathroom and an L-shaped kitchenette, all behind your own locked door.', ms: 'Ruang tamu, bilik tidur berasingan, bilik air sendiri dan kitchenette L, semuanya di sebalik pintu berkunci sendiri.' }],
    entire: [{ en: 'Entire home · both spaces · up to 7 guests', ms: 'Seluruh rumah · kedua-dua ruang · sehingga 7 orang' }, { en: 'The whole apartment is yours: studio, living room, bedroom, 2 bathrooms and 2 kitchenettes. No other guests.', ms: 'Seluruh apartment milik anda: studio, ruang tamu, bilik tidur, 2 bilik air dan 2 kitchenette. Tiada tetamu lain.' }]
  };
  const plan = () => PROP !== 'kk' || !SH.plan ? '' : sec('plan', L('Floor plan', 'Pelan lantai'), L('Only the entrance foyer is shared', 'Hanya foyer pintu masuk yang dikongsi'),
    `<div class="s-plan reveal">
      <div class="s-tabs" role="group" aria-label="${L('Space', 'Ruang')}">${UNITS.map((u) => `<button type="button" data-pick="${u}" data-stay="1" aria-pressed="${S.unit === u}">${esc(unitName(u))}</button>`).join('')}</div>
      <div class="s-plan-grid"><div class="s-plan-svg">${SH.plan(S.unit)}</div>
        <div class="s-plan-txt"><div class="eyebrow">${esc(unitName())}</div><h3>${t(PLAN_TXT[S.unit][0])}</h3><p>${t(PLAN_TXT[S.unit][1])}</p>
          ${SH.planNote(S.unit)}
          ${S.unit !== 'entire' ? `<div class="s-plan-points">${[
            ['door', L('Shared: the entrance foyer only (a few steps)', 'Dikongsi: foyer pintu masuk sahaja (beberapa langkah)')],
            ['lock', L('Private: your room, bathroom and kitchenette', 'Private: bilik, bilik air dan kitchenette anda')],
            ['shield', L('No connecting door between Room 1 and Room 2', 'Tiada pintu penghubung antara Room 1 dan Room 2')]].map(([ic, x]) => `<span>${icon(ic, 'sm')}${x}</span>`).join('')}</div>` : ''}
          <p class="tiny muted" style="margin-top:10px">${L('Layout drawing for illustration, not to scale.', 'Lukisan susun atur untuk gambaran, bukan ikut skala.')}</p></div></div></div>`);

  const tour = () => {
    const vs = P.videos.filter((v) => v.unit || v.g === 'house');
    if (!vs.length) return '';
    const isTour = vs.some((v) => v.unit);
    return sec('tour', isTour ? L('Room tour', 'Room tour') : L('Facility videos', 'Video kemudahan'), isTour ? L('Walk through before you book', 'Lihat dulu sebelum tempah') : L('Take a look around', 'Jom tengok kemudahan'),
      `<div class="s-vids">${vs.map((v) => `<figure class="s-vid reveal" data-vid="${v.id}"><button type="button" class="s-vid-th" data-play="${v.id}" aria-label="${L('Play video', 'Main video')}: ${esc(t(v.t))}"><img src="assets/video/${v.id}.webp" alt="" loading="lazy"><span class="pl">${icon('play', 'lg')}</span></button><figcaption>${esc(t(v.t))}</figcaption></figure>`).join('')}</div>
      <p class="tiny muted reveal" style="margin-top:10px">${L('Videos play from YouTube.', 'Video dimainkan dari YouTube.')} <a href="${P.youtube}" target="_blank" rel="noopener">YouTube ›</a></p>`);
  };

  const gallery = () => {
    const list = shown(), counts = Object.fromEntries(TABS.map(([k]) => [k, photos.filter((x) => (k === 'all' || x.kind === k) && (S.uf === 'all' || x.unit === 'all' || x.unit === S.uf)).length]));
    return sec('gallery', L('Photo gallery', 'Galeri gambar'), L('See every corner', 'Lihat setiap sudut'),
      `${PROP === 'kk' ? `<div class="s-tabs s-uf" role="group" aria-label="${L('Space', 'Ruang')}">${[['all', L('All spaces', 'Semua ruang')], ['room1', 'Room 1'], ['room2', 'Room 2']].map(([k, l]) => `<button type="button" data-uf="${k}" aria-pressed="${S.uf === k}">${l}</button>`).join('')}</div>` : ''}
      <div class="s-tabs" role="group" aria-label="${L('Photo type', 'Jenis gambar')}">${TABS.filter(([k]) => counts[k]).map(([k, l]) => `<button type="button" data-tab="${k}" aria-pressed="${S.tab === k}">${t(l)} <span>${counts[k]}</span></button>`).join('')}</div>
      <div class="s-gal">${list.map((x, i) => `<button type="button" data-gi="${i}" class="${i % 7 === 0 ? 'wide' : ''}">${SH.pic(x.p, { alt: x.cap, sizes: '(max-width:760px) 50vw, 300px' })}<span>${esc(x.cap)}</span></button>`).join('')}</div>`);
  };

  const amen = () => {
    const fac = (P.facilities || []).map((f) => `<div class="s-fac reveal"><span class="s-ic">${icon(f.ic)}</span><div><b>${t(f.t)}</b><div class="small muted">${esc(f.where)}${t(f.hours) && t(f.hours) !== '—' ? ' · ' + t(f.hours) : ''}</div></div></div>`).join('');
    return sec('amen', L('Amenities & facilities', 'Kemudahan'), L('What’s included', 'Apa yang disediakan'),
      `<div class="s-amen reveal">${COPY.amen.map(([ic, x]) => `<span>${icon(ic, 'sm')}${t(x)}</span>`).join('')}</div>
      ${fac ? `<h3 class="s-h3 reveal">${L('Building facilities', 'Kemudahan bangunan')}</h3><div class="s-facs">${fac}</div>` : ''}
      ${PROP === 'kk' ? `<div class="notice info reveal" style="margin-top:16px">${icon('parking')}<div class="small"><b>${L('Paid building parking', 'Parking bangunan berbayar')}</b>${P.parking.rates.map((r) => `${t(r)} <b style="display:inline">${t(r.v)}</b>`).join(' · ')}<br>${L('Park in any empty bay not marked RESERVED.', 'Parking di mana-mana petak kosong tanpa label RESERVED.')}</div></div>` : ''}`);
  };

  const where = () => {
    const cats = SH.NEARBY[PROP], c = cats[S.near] || cats[0];
    const route = (it) => SH.mapsRoute(COPY.origin, it.q || `${it.n} ${it.area || ''}`);
    return sec('where', L('Location', 'Lokasi'), t(COPY.area),
      `<div class="s-near-top">${COPY.near.map(([ic, key, h, d]) => { const idx = typeof key === 'number' ? key : cats.findIndex((x) => x.key === key); return `<button type="button" class="s-card s-near-card reveal" data-near="${idx}"><span class="s-ic">${icon(ic)}</span><b>${t(h)}</b><span class="small muted">${t(d)}</span></button>`; }).join('')}</div>
      <div class="s-map reveal" id="sMap"><div class="s-map-ph"><span class="s-ic big">${icon('map')}</span><p><b>${esc(t(COPY.area))}</b></p><p class="small muted">${L('Exact unit details are shared only after booking.', 'Butiran unit dikongsi selepas tempahan sahaja.')}</p>
        <div class="row wrapf" style="gap:8px;justify-content:center;margin-top:10px"><button type="button" class="btn primary sm" data-map>${icon('map', 'sm')}${L('Show map', 'Tunjuk peta')}</button><a class="btn ghost sm" href="${P.maps}" target="_blank" rel="noopener">Google Maps</a><a class="btn ghost sm" href="${P.waze}" target="_blank" rel="noopener">Waze</a></div></div></div>
      <div class="s-explore reveal"><h3 class="s-h3">${L('Explore nearby', 'Terokai sekitar')}</h3>
        <div class="s-tabs" role="group">${cats.map((x, i) => `<button type="button" data-near="${i}" aria-pressed="${S.near === i}">${icon(x.ic, 'sm')}${t(x.t)}</button>`).join('')}</div>
        ${c.note ? `<p class="small muted" style="margin:4px 0 10px">${t(c.note)}</p>` : ''}
        <div class="s-places">${c.items.map((it) => `<div class="s-place"><div style="min-width:0"><b>${esc(it.n)}</b>${it.area ? `<div class="tiny muted">${esc(it.area)}</div>` : ''}<p class="small">${t(it.d)}</p>${it.op ? `<p class="tiny muted">${icon('clock', 'sm')} ${t(it.op)}</p>` : ''}</div><a class="btn soft sm" href="${route(it)}" target="_blank" rel="noopener" aria-label="${L('Route to', 'Laluan ke')} ${esc(it.n)}">${icon('nav', 'sm')}${L('Route', 'Laluan')}</a></div>`).join('')}</div>
        <p class="tiny muted" style="margin-top:8px">${L('“Route” opens Google Maps from the homestay, with live travel time.', '“Laluan” buka Google Maps dari homestay, dengan masa perjalanan semasa.')}</p></div>`);
  };

  /* ---------------- booking: calendar + price ---------------- */
  function calMonth(y, m, busy, maxCo) {
    const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
    const wd = [L('Mo', 'Is'), L('Tu', 'Se'), L('We', 'Ra'), L('Th', 'Kh'), L('Fr', 'Ju'), L('Sa', 'Sa'), L('Su', 'Ah')];
    let cells = '';
    for (let i = 0; i < lead; i++) cells += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const iso = SH.iso(new Date(y, m, d)), past = iso < today, taken = busy.has(iso);
      const picking = S.ci && !S.co;
      let ok, cls = [];
      if (picking) ok = iso > S.ci && iso <= maxCo; else ok = !past && !taken;
      if (taken) cls.push('busy'); if (past) cls.push('past');
      if (S.ci && iso === S.ci) cls.push('ci'); if (S.co && iso === S.co) cls.push('co');
      if (S.ci && S.co && iso > S.ci && iso < S.co) cls.push('in');
      if (SH.isWeekend(new Date(y, m, d))) cls.push('we');
      const price = !past && !taken ? nightRate(iso) : null;
      cells += `<button type="button" class="${cls.join(' ')}" data-day="${iso}" ${ok ? '' : 'disabled'} aria-label="${SH.fmtDate(iso)}${taken ? ' · ' + L('booked', 'penuh') : ''}"><b>${d}</b><i>${taken && !(picking && ok) ? L('full', 'penuh') : price ? price : ''}</i></button>`;
    }
    return `<div class="s-cal-m"><div class="s-cal-t">${SH.fmtMonth(y, m + 1)}</div><div class="s-cal-g">${wd.map((w) => `<em>${w}</em>`).join('')}${cells}</div></div>`;
  }

  function quote() {
    if (!S.ci || !S.co) return null;
    const n = SH.nights(S.ci, S.co); let wdN = 0, weN = 0, sum = 0, otaSum = 0; const r = rate(), o = ota();
    for (let d = S.ci; d < S.co; d = SH.addIso(d, 1)) { const we = SH.isWeekend(SH.parse(d)); we ? weN++ : wdN++; sum += we ? r.we : r.wd; if (o.wd) otaSum += we ? o.we : o.wd; }
    return { n, wdN, weN, sum, dep: dep(), save: otaSum ? Math.max(0, otaSum - sum) : 0 };
  }

  const waMsg = (q) => [
    L(`Hi SafeHauss! I'd like to book ${P.name}`, `Hai SafeHauss! Saya nak tempah ${P.name}`),
    PROP === 'kk' ? `${L('Space', 'Ruang')}: ${unitName()}` : '',
    q ? `Check-in: ${SH.fmtDate(S.ci)}` : '', q ? `Checkout: ${SH.fmtDate(S.co)}` : '',
    q ? `${q.n} ${L('night(s)', 'malam')} · ${S.g} ${L('guest(s)', 'tetamu')}` : `${S.g} ${L('guest(s)', 'tetamu')}`,
    q ? `${L('Estimate', 'Anggaran')}: ${SH.rm(q.sum)} + ${L('refundable deposit', 'deposit dikembalikan')} ${SH.rm(q.dep)}` : '',
    L('Is it available?', 'Masih kosong?')
  ].filter(Boolean).join('\n');

  function bookBox() {
    const U = P.units[S.unit], busy = busySet(), q = quote();
    let maxCo = null;
    if (S.ci && !S.co) { maxCo = SH.addIso(S.ci, 30); for (let d = S.ci; d < maxCo; d = SH.addIso(d, 1)) if (busy.has(d) && d > S.ci) { maxCo = d; break; } }
    const [y, m] = S.mo, two = window.innerWidth >= 900;
    const m2 = new Date(y, m + 1, 1);
    const minMo = SH.parse(today), canPrev = y > minMo.getFullYear() || (y === minMo.getFullYear() && m > minMo.getMonth());
    const tooMany = S.g > U.max, bigger = UNITS.find((u) => P.units[u].max >= S.g);
    const status = AV.loading ? `<span class="chip neutral">${L('Loading calendar…', 'Memuat kalendar…')}</span>` : AV.live ? `<span class="chip ok">${icon('check', 'sm')}${L('Live calendar', 'Kalendar terkini')}</span>` : `<span class="chip warn">${L('Host confirms availability', 'Host sahkan kekosongan')}</span>`;
    return `<div class="s-book-grid">
      <div class="s-card s-cal reveal">
        ${PROP === 'kk' ? `<div class="s-tabs s-unit-pick" role="group" aria-label="${L('Space', 'Ruang')}">${UNITS.map((u) => `<button type="button" data-pick="${u}" aria-pressed="${S.unit === u}">${esc(unitName(u))}<span>${SH.rm(rate(u).wd)}+</span></button>`).join('')}</div>` : ''}
        <div class="row spread" style="margin-bottom:6px"><div class="small"><b>${S.ci && !S.co ? L('Now pick your checkout date', 'Sekarang pilih tarikh checkout') : L('Pick your check-in date', 'Pilih tarikh check-in')}</b></div>${status}</div>
        <div class="s-cal-nav"><button type="button" class="btn ghost sm" data-mo="-1" ${canPrev ? '' : 'disabled'} aria-label="${L('Previous month', 'Bulan sebelum')}">${icon('left', 'sm')}</button><button type="button" class="btn ghost sm" data-mo="1" aria-label="${L('Next month', 'Bulan seterusnya')}">${icon('right', 'sm')}</button></div>
        <div class="s-cal-ms${two ? ' two' : ''}">${calMonth(y, m, busy, maxCo)}${two ? calMonth(m2.getFullYear(), m2.getMonth(), busy, maxCo) : ''}</div>
        <div class="s-legend tiny muted"><span><i class="lg-we"></i>${L('Fri & Sat nights', 'Malam Jumaat & Sabtu')} ${SH.rm(rate().we)}</span><span><i class="lg-wd"></i>${L('Other nights', 'Malam lain')} ${SH.rm(rate().wd)}</span><span><i class="lg-busy"></i>${L('Booked', 'Penuh')}</span></div>
        ${S.ci ? `<button type="button" class="btn ghost sm" data-clear style="margin-top:8px">${icon('x', 'sm')}${L('Clear dates', 'Padam tarikh')}</button>` : ''}
      </div>
      <aside class="s-card s-sum reveal" id="sSum">
        <div class="eyebrow">${PROP === 'kk' ? esc(unitName()) : L('Your stay', 'Penginapan anda')}</div>
        <div class="s-sum-dates"><div><span class="tiny muted">Check-in</span><b>${S.ci ? SH.fmtDate(S.ci) : '—'}</b><span class="tiny muted">${SH.fmtTime('15:00')}</span></div><span>${icon('right', 'sm')}</span><div><span class="tiny muted">Checkout</span><b>${S.co ? SH.fmtDate(S.co) : '—'}</b><span class="tiny muted">${SH.fmtTime('11:00')}</span></div></div>
        <div class="s-guests"><span>${icon('users', 'sm')}${L('Guests', 'Tetamu')}</span><div class="row" style="gap:6px"><button type="button" class="btn ghost sm" data-g="-1" aria-label="${L('Fewer guests', 'Kurang tetamu')}" ${S.g <= 1 ? 'disabled' : ''}>−</button><b class="amount" style="min-width:26px;text-align:center">${S.g}</b><button type="button" class="btn ghost sm" data-g="1" aria-label="${L('More guests', 'Tambah tetamu')}" ${S.g >= 7 || (PROP === 'kj' && S.g >= U.max) ? 'disabled' : ''}>+</button></div></div>
        <p class="tiny muted">${L('Max', 'Maks')} ${U.max} ${L('guests for this space', 'tetamu untuk ruang ini')}</p>
        ${tooMany ? `<div class="notice warn" style="margin-top:8px">${icon('alert')}<div class="small"><b>${L('Too many guests for this space', 'Terlalu ramai untuk ruang ini')}</b>${bigger ? `<button type="button" class="btn sm primary" data-pick="${bigger}" style="margin-top:6px">${L('Switch to', 'Tukar ke')} ${esc(unitName(bigger))} (${L('up to', 'sehingga')} ${P.units[bigger].max})</button>` : ''}</div></div>` : ''}
        ${q ? `<div class="s-lines">
            ${q.wdN ? `<div><span>${q.wdN} × ${L('weeknight', 'malam biasa')} ${SH.rm(rate().wd)}</span><b>${SH.rm(q.wdN * rate().wd)}</b></div>` : ''}
            ${q.weN ? `<div><span>${q.weN} × ${L('Fri/Sat night', 'malam Jumaat/Sabtu')} ${SH.rm(rate().we)}</span><b>${SH.rm(q.weN * rate().we)}</b></div>` : ''}
            <div class="tot"><span>${L('Rent', 'Sewa')} · ${q.n} ${L('night(s)', 'malam')}</span><b>${SH.rm(q.sum)}</b></div>
            <div><span>${L('Refundable deposit', 'Deposit (dikembalikan)')}</span><b>${SH.rm(q.dep)}</b></div>
            <div class="grand"><span>${L('Pay when booking direct', 'Bayar bila tempah terus')}</span><b>${SH.rm(q.sum + q.dep)}</b></div>
          </div>
          ${q.save ? `<div class="s-save">${icon('sparkle', 'sm')}${L(`Save about ${SH.rm(q.save)} vs the usual Airbnb rate`, `Jimat kira-kira ${SH.rm(q.save)} berbanding harga Airbnb biasa`)}</div>` : ''}`
        : `<div class="s-empty"><b class="amount">${SH.rm(rate().wd)}</b><span class="muted small"> / ${L('night', 'malam')}</span><p class="small muted">${L(`Fri & Sat nights ${SH.rm(rate().we)}. Pick dates to see your total.`, `Malam Jumaat & Sabtu ${SH.rm(rate().we)}. Pilih tarikh untuk lihat jumlah.`)}</p></div>`}
        <a class="btn lg block s-wa" href="${SH.wa(P.whatsapp, waMsg(q))}" target="_blank" rel="noopener" ${tooMany ? 'aria-disabled="true"' : ''}>${SH.waIcon()}${q ? L('Book direct on WhatsApp', 'Tempah terus di WhatsApp') : L('Ask on WhatsApp', 'Tanya di WhatsApp')}</a>
        <p class="tiny muted" style="text-align:center;margin-top:6px">${L(`Direct: best rate · RM${dep()} refundable deposit · no payment on this page`, `Terus: harga terbaik · deposit RM${dep()} dikembalikan · tiada bayaran di laman ini`)}</p>
        ${airbnb() ? `<div class="s-or"><span>${L('or', 'atau')}</span></div>
        <a class="btn ghost block s-airbnb" href="${airbnb()}" target="_blank" rel="noopener">${icon('globe', 'sm')}${L('Book on Airbnb', 'Tempah di Airbnb')}</a>
        <p class="tiny muted" style="text-align:center;margin-top:6px">${L('Airbnb prices differ from our direct rate (platform fees apply). Airbnb terms and pricing apply.', 'Harga Airbnb berbeza dari harga direct (ada caj platform). Ikut harga dan terma Airbnb.')}</p>` : ''}
      </aside></div>`;
  }

  const book = () => sec('book', L('Rates & availability', 'Harga & kekosongan'), L('Pick your dates, see your price', 'Pilih tarikh, terus dapat harga'),
    `<div class="s-rates reveal">${UNITS.map((u) => `<div class="s-rate${S.unit === u ? ' on' : ''}"><div class="small"><b>${esc(unitName(u))}</b>${PROP === 'kk' ? `<span class="muted"> · ${L('up to', 'sehingga')} ${P.units[u].max}</span>` : `<span class="muted"> · ${L('up to', 'sehingga')} ${P.units[u].max} ${L('guests', 'orang')}</span>`}</div><div class="s-rate-v"><span><em>${L('Sun–Thu night', 'Malam Ahad–Khamis')}</em><b class="amount">${SH.rm(rate(u).wd)}</b></span><span><em>${L('Fri & Sat night', 'Malam Jumaat & Sabtu')}</em><b class="amount">${SH.rm(rate(u).we)}</b></span></div></div>`).join('')}</div>
    <div id="sBook">${bookBox()}</div>`, 's-book-sec');

  const rules = () => sec('rules', L('Good to know', 'Perlu tahu'), L('House rules', 'Peraturan rumah'),
    `<div class="s-rules reveal">${P.rules.slice(0, 8).map((r) => `<span>${icon(r.ic, 'sm')}${t(r)}</span>`).join('')}</div>`);

  const faq = () => sec('faq', 'FAQ', L('Questions before booking', 'Soalan sebelum tempah'),
    `<div class="s-faq">${FAQ.map(([q, a]) => `<details class="reveal"><summary>${t(q)}${icon('chevron', 'sm')}</summary><p>${t(typeof a === 'function' ? a() : a)}</p></details>`).join('')}</div>`);

  const final = () => `<section class="s-final"><div class="s-wrap"><div class="s-final-card reveal">
    <h2>${L('Ready when you are', 'Sedia bila anda sedia')}</h2>
    <p>${L(`From ${SH.rm(fromPrice())} a night direct. Check-in ${P.checkIn}, checkout ${P.checkOut}.`, `Dari ${SH.rm(fromPrice())} semalam (harga terus). Check-in ${SH.fmtTime('15:00')}, checkout ${SH.fmtTime('11:00')}.`)}</p>
    <div class="row wrapf" style="gap:10px;justify-content:center;margin-top:16px"><a class="btn white lg" href="#book">${icon('calendar')}${L('Check dates', 'Semak tarikh')}</a><a class="btn lg s-wa" href="${SH.wa(P.whatsapp, waMsg(null))}" target="_blank" rel="noopener">${SH.waIcon()}WhatsApp</a></div>
  </div>
  <footer class="s-foot"><img src="assets/brand/safehauss-logo.png" alt="SafeHauss" height="26"><div class="row wrapf" style="gap:14px;justify-content:center"><a href="${PROP === 'kj' ? 'kk.html' : 'kajang2.html'}">${PROP === 'kj' ? L('Also: SafeHauss Kota Kinabalu ›', 'Juga: SafeHauss Kota Kinabalu ›') : L('Also: SafeHauss Kajang 2 ›', 'Juga: SafeHauss Kajang 2 ›')}</a><a href="${P.youtube}" target="_blank" rel="noopener">YouTube</a><button type="button" class="s-linkbtn" data-share>${L('Share this page', 'Kongsi laman ini')}</button></div><p class="tiny muted">© SafeHauss · ${L('Prices shown are direct rates and may change; the host confirms your final price on WhatsApp.', 'Harga yang ditunjuk ialah harga terus dan boleh berubah; host sahkan harga akhir di WhatsApp.')}</p></footer></div></section>`;

  const bar = () => { const q = quote(); return `<div class="s-bar" id="sBar"><div><b class="amount">${q ? SH.rm(q.sum) : SH.rm(rate().wd)}</b><span class="tiny muted">${q ? ` · ${q.n} ${L('night(s)', 'malam')}` : ` / ${L('night', 'malam')}`}</span><div class="tiny muted">${q ? `${SH.fmtDate(S.ci, { wd: false })} – ${SH.fmtDate(S.co, { wd: false })}` : PROP === 'kk' ? esc(unitName()) : L('Direct rate', 'Harga terus')}</div></div>${q ? `<a class="btn s-wa" href="${SH.wa(P.whatsapp, waMsg(q))}" target="_blank" rel="noopener">${SH.waIcon('sm')}${L('Book', 'Tempah')}</a>` : `<a class="btn primary" href="#book">${L('Check dates', 'Semak tarikh')}</a>`}</div>`; };

  /* ---------------- render & bind ---------------- */
  const app = $('#app');
  function render() {
    const y = window.scrollY;
    app.innerHTML = nav() + `<main id="main">${hero()}${why()}${trip()}${spaces()}${plan()}${tour()}${gallery()}${amen()}${where()}${book()}${rules()}${faq()}${final()}</main>` + bar();
    document.title = `${P.name} · ${L('Book direct', 'Tempah terus')}`;
    window.scrollTo(0, y); bind(); reveal();
  }
  const reBook = () => { const b = $('#sBook'); if (b) { b.innerHTML = bookBox(); b.querySelectorAll('.reveal').forEach((e) => e.classList.add('in')); } const bb = $('#sBar'); if (bb) bb.outerHTML = bar(); bind(); };
  const reSec = (id, fn) => { const s = $('#' + id); if (!s) return; s.outerHTML = fn(); $('#' + id).querySelectorAll('.reveal').forEach((e) => e.classList.add('in')); bind(); };
  const go = (id) => { const el = $('#' + id); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); };

  function pick(u) { S.unit = u; if (S.g > P.units[u].max) S.g = P.units[u].max; if (S.ci && S.co) { const b = busySet(); for (let d = S.ci; d < S.co; d = SH.addIso(d, 1)) if (b.has(d)) { S.ci = S.co = null; break; } } reSec('spaces', spaces); reSec('plan', plan); reBook(); $$('.s-rate').forEach((e, i) => e.classList.toggle('on', UNITS[i] === u)); }

  function bind() {
    $$('[data-lang]').forEach((b) => b.onclick = () => { SH.setLang(b.dataset.lang); render(); });
    $$('[data-pic]').forEach((b) => b.onclick = () => { const i = photos.findIndex((x) => x.p === b.dataset.pic); SH.lightbox(photos.map((x) => ({ src: SH.picPath(x.p, 1280), cap: x.cap })), Math.max(0, i)); });
    $$('[data-allpics]').forEach((b) => b.onclick = () => go('gallery'));
    $$('[data-gi]').forEach((b) => b.onclick = () => { const l = shown(); SH.lightbox(l.map((x) => ({ src: SH.picPath(x.p, 1280), cap: x.cap })), +b.dataset.gi); });
    $$('[data-tab]').forEach((b) => b.onclick = () => { S.tab = b.dataset.tab; reSec('gallery', gallery); });
    $$('[data-uf]').forEach((b) => b.onclick = () => { S.uf = b.dataset.uf; S.tab = 'all'; reSec('gallery', gallery); if (b.closest('#spaces')) go('gallery'); });
    $$('[data-plan]').forEach((b) => b.onclick = () => { pick(b.dataset.plan); go('plan'); });
    $$('[data-trip]').forEach((b) => b.onclick = () => { S.trip = +b.dataset.trip; reSec('trip', trip); });
    $$('[data-pick]').forEach((b) => b.onclick = () => { pick(b.dataset.pick); if (!b.closest('#book') && !b.dataset.stay) go('book'); });
    $$('[data-near]').forEach((b) => b.onclick = () => { S.near = Math.max(0, +b.dataset.near); const card = b.classList.contains('s-near-card'); reSec('where', where); if (card) setTimeout(() => { const e = $('.s-explore'); e && e.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 30); });
    $$('[data-map]').forEach((b) => b.onclick = () => { $('#sMap').innerHTML = `<iframe title="${L('Map', 'Peta')}" src="https://maps.google.com/maps?q=${encodeURIComponent(COPY.mapQ)}&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`; });
    $$('[data-play]').forEach((b) => b.onclick = () => playVid(b.dataset.play));
    $$('[data-tour]').forEach((b) => b.onclick = (e) => { e.preventDefault(); go('tour'); setTimeout(() => playVid(b.dataset.tour), 500); });
    $$('[data-mo]').forEach((b) => b.onclick = () => { const d = new Date(S.mo[0], S.mo[1] + +b.dataset.mo, 1); S.mo = [d.getFullYear(), d.getMonth()]; reBook(); });
    $$('[data-day]').forEach((b) => b.onclick = () => { const iso = b.dataset.day; if (!S.ci || S.co) { S.ci = iso; S.co = null; } else if (iso > S.ci) S.co = iso; else S.ci = iso; reBook(); if (S.co && window.innerWidth < 900) setTimeout(() => { const s = $('#sSum'); s && s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); });
    $$('[data-clear]').forEach((b) => b.onclick = () => { S.ci = S.co = null; reBook(); });
    $$('[data-g]').forEach((b) => b.onclick = () => { S.g = Math.min(7, Math.max(1, S.g + +b.dataset.g)); reBook(); });
    $$('[data-share]').forEach((b) => b.onclick = async () => { const url = location.href.split('#')[0]; try { if (navigator.share) await navigator.share({ title: P.name, url }); else SH.copy(url); } catch (e) { /* closed */ } });
    $$('.s-wa[aria-disabled=true]').forEach((a) => a.onclick = (e) => { e.preventDefault(); SH.toast(L('Choose a bigger space or fewer guests first', 'Pilih ruang lebih besar atau kurangkan tetamu dulu')); });
  }
  function playVid(id) {
    const f = $(`[data-vid="${id}"]`); if (!f) return;
    const v = P.videos.find((x) => x.id === id);
    f.querySelector('.s-vid-th').outerHTML = `<div class="s-vid-frame${v && v.short ? ' short' : ''}"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0" title="${esc(t(v ? v.t : ''))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`;
  }
  let io;
  function reveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { $$('.reveal').forEach((e) => e.classList.add('in')); return; }
    io && io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    $$('.reveal:not(.in)').forEach((e) => io.observe(e));
  }
  window.addEventListener('scroll', () => { const top = $('#sTop'); if (top) top.classList.toggle('scrolled', window.scrollY > 10); const bar = $('#sBar'); if (bar) bar.classList.toggle('on', window.scrollY > 500 && !inView('#book')); }, { passive: true });
  const inView = (sel) => { const e = $(sel); if (!e) return false; const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  let rz; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(reBook, 200); });

  async function loadAvail() {
    try {
      if (!SH.api || !SH.api.live()) throw new Error('offline');
      const r = await SH.api.call('public.avail', { prop: PROP });
      Object.assign(AV, { busy: r.busy || {}, rates: r.rates, deposit: r.deposit, updated: r.updated, live: true });
    } catch (e) { AV.live = false; }
    AV.loading = false;
    const h = $('[data-from]'); if (h) h.textContent = SH.rm(fromPrice());
    reBook(); if (PROP === 'kk') reSec('spaces', spaces);
  }

  document.documentElement.lang = SH.lang === 'ms' ? 'ms' : 'en';
  render();
  loadAvail();
})();
