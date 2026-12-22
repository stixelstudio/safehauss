/* =========================================================
   SafeHauss — PUBLIC sales pages (kajang2.html, kk.html) · V2 (Master Brief V2.0)
   For people who have NOT booked yet. Public info only:
   area, real photos, facilities, nearby places, rates and which nights are free.
   NEVER: unit number, mailbox, PINs, Wi-Fi password, parking bay, guest data.
   Availability comes from the server action public.avail (dates only) and
   FAILS CLOSED: unknown or failed = "host confirms availability", never "free".
   No payment happens here — booking goes to WhatsApp (direct) or Airbnb.
   ========================================================= */
(function () {
  const { icon, t, L, esc, $, $$ } = SH;
  const PROP = document.body.dataset.prop;
  const P = SH.PROPS[PROP];
  if (!P) return;
  const KK = PROP === 'kk';
  const ph = (n) => 'assets/photos/' + n + '.jpg';
  const B = (en, ms) => ({ en, ms });

  /* ---------------- analytics hook (no tracker is loaded; owner can attach GA4 later) ---------------- */
  const track = (event, d = {}) => {
    try {
      (window.dataLayer = window.dataLayer || []).push(Object.assign({ event, property: PROP }, d));
      window.dispatchEvent(new CustomEvent('sh:track', { detail: Object.assign({ event, property: PROP }, d) }));
    } catch (e) { /* ignore */ }
  };

  /* ---------------- copy (Master Brief V2.0, Part II) ---------------- */
  /* every operational fact comes from SH.FACTS (js/data.js) */
  const F = SH.FACTS, FP = F[PROP];
  const COPY = {
    kj: {
      title: B('More Room for Family. More Moments Together.', 'Lebih Ruang untuk Keluarga, Lebih Momen Bersama.'),
      hl: B('Family|Together', 'Keluarga|Momen Bersama'), finalHl: B('at Home', 'Ruang yang Selesa'),
      lead: B('A thoughtfully prepared two-bedroom apartment with a pool, a children’s playground and everyday conveniences close by.', 'Apartment dua bilik yang selesa untuk keluarga, dengan kolam renang, taman permainan dan kemudahan harian yang mudah diakses.'),
      priceLbl: B('Entire apartment from', 'Seluruh apartment dari'),
      cta2: B('Explore Your Stay', 'Terokai Penginapan'),
      area: B('Residensi Rimbun @ Canopy Hills, Kajang 2, Selangor', 'Residensi Rimbun @ Canopy Hills, Kajang 2, Selangor'),
      facts: [['bed', B('2 bedrooms', '2 bilik tidur')], ['users', B(`Up to ${F.kj.maxGuests} guests`, `Sehingga ${F.kj.maxGuests} orang`)], ['pool', B('Pool & playground', 'Kolam & taman permainan')], ['car', B('1 free parking', '1 parking percuma')]],
      hero: ['kj-living-dining-tv', 'kj-master-wide', 'kj-kitchen-wide', 'kj-pool-wide', 'kj-playground-wide'],
      whyEy: B('Why SafeHauss Kajang 2', 'Kenapa SafeHauss Kajang 2'),
      whyH: B('Thoughtfully Prepared for Family Stays.', 'Disediakan Khas untuk Penginapan Keluarga.'),
      whyP: B('A great stay is more than somewhere to drop your bags and spend the night. It’s where families reconnect, children enjoy their time, and you finally get a moment to relax.', 'Penginapan yang baik bukan hanya tempat untuk meletakkan beg dan tidur. Ia tempat untuk keluarga berkumpul, anak-anak menikmati masa mereka, dan anda berehat tanpa perlu memikirkan terlalu banyak perkara.'),
      why: [
        ['kj-living-dining-tv', B('Room for the Whole Family', 'Ruang untuk Seluruh Keluarga'), B('Separate bedrooms, a living area and a dining table for meaningful moments together.', 'Bilik tidur berasingan, ruang tamu dan ruang makan untuk masa bersama yang lebih bermakna.')],
        ['kj-pool-wide', B('A Staycation Without Going Far', 'Staycation Tanpa Perlu Pergi Jauh'), B('Quality family time at the Level 6 pool and recreation deck.', 'Luangkan masa bersama keluarga di kolam renang dan dek rekreasi Tingkat 6.')],
        ['kj-playground-wide', B('Happy Kids, Relaxed Parents', 'Anak-anak Gembira, Ibu Bapa Tenang'), B('The playground and treehouse give little ones space to play, under your supervision.', 'Taman permainan dan rumah pokok memberi ruang untuk anak-anak bermain, dengan pengawasan anda.')],
        ['kj-kitchen-wide', B('The Comforts of Home', 'Sentuhan Keselesaan Seperti di Rumah'), B('A full kitchen with a gas hob, fridge, microwave and Coway hot & cold water.', 'Dapur penuh dengan dapur gas, peti sejuk, microwave dan Coway air panas & sejuk.')],
        ['kj-entrance-shops', B('Everyday Essentials Within Reach', 'Keperluan Harian Lebih Mudah'), B('A CAFé by 7-Eleven, mini marts and a self-service laundry at the building.', 'CAFé by 7-Eleven, mini market dan dobi layan diri di bangunan.')],
        ['kj-resident-l5', B('One Less Thing to Worry About', 'Parking Tanpa Caj Tambahan'), B('One complimentary covered resident parking space during your stay.', 'Satu petak parking resident berbumbung disediakan untuk penginapan anda.')]
      ],
      stayEy: B('Your apartment', 'Apartment anda'),
      stayH: B('Your Entire Apartment. Your Own Private Space.', 'Seluruh Apartment. Ruang Peribadi Anda.'),
      stayP: B('A comfortable two-bedroom apartment with dedicated spaces to relax, dine and spend time together. No shared living spaces with other guests: just you and your loved ones.', 'Apartment dua bilik yang menyediakan ruang untuk berehat, makan bersama keluarga dan menikmati masa anda sendiri. Tiada ruang dalaman yang dikongsi dengan tetamu lain: hanya anda dan insan tersayang.'),
      sleep: [
        ['kj-master-bed-1', B('Master bedroom', 'Bilik utama'), B('1 queen bed', '1 katil queen'), B('Aircond', 'Aircond')],
        ['kj-bedroom2-single', B('Bedroom 2', 'Bilik 2'), B('1 single + 1 pull-out single', '1 single + 1 pull-out single'), B('Ceiling fan', 'Kipas siling')],
        ['kj-extra-bed', B('Extra mattress', 'Tilam tambahan'), B('For the 5th guest', 'Untuk tetamu ke-5'), B('Prepared on request', 'Disediakan atas permintaan')]
      ],
      amenH: B('Fun for the Little Ones. Comfort for Everyone.', 'Keseronokan untuk Anak-anak. Keselesaan untuk Semua.'),
      amenP: B('Enjoy an afternoon by the pool and the Sky Garden (subject to building access). With everyday conveniences within reach, you can focus on enjoying your stay.', 'Luangkan petang bersama keluarga di kolam renang dan nikmati Sky Garden (tertakluk kepada akses bangunan). Dengan kedai dan keperluan harian yang mudah didapati, anda boleh fokus menikmati penginapan anda.'),
      big: [
        ['kj-pool', B('Swimming pool & kids’ pool', 'Kolam renang & kolam kanak-kanak'), B('Level 6 · 7 AM – 10 PM · shared with residents', 'Tingkat 6 · 7 pagi – 10 malam · dikongsi penghuni')],
        ['kj-playground', B('Playground & treehouse', 'Taman permainan & rumah pokok'), B('Level 6 · 7 AM – 10 PM · children supervised', 'Tingkat 6 · 7 pagi – 10 malam · kanak-kanak diawasi')],
        ['kj-skygarden', B('Sky Garden', 'Sky Garden'), B('Level 27 · subject to building access', 'Tingkat 27 · tertakluk akses bangunan')],
        ['kj-kitchen', B('Full kitchen', 'Dapur penuh'), B('Gas hob, fridge, microwave, Coway', 'Dapur gas, peti sejuk, microwave, Coway')]
      ],
      amen: [['tv', B('Smart TV & Wi-Fi', 'Smart TV & Wi-Fi')], ['sun', B('Aircond (master & living room)', 'Aircond (bilik utama & ruang tamu)')], ['cook', B('Kitchen & gas hob', 'Dapur & dapur gas')], ['cook', B('Fridge & microwave', 'Peti sejuk & microwave')], ['cook', B('Coway hot & cold water', 'Coway air panas & sejuk')], ['bulb', B('Water heater', 'Water heater')], ['home', B('Iron & hair dryer', 'Seterika & pengering rambut')], ['bed', B('Fresh linen & towels', 'Cadar & tuala bersih')], ['moon', B('Surau · Level 6', 'Surau · Tingkat 6')], ['car', B('1 covered resident bay', '1 petak resident berbumbung')]],
      whereH: B('Stay Close to What Matters Most.', 'Berdekatan dengan Perkara yang Penting untuk Anda.'),
      whereP: B('From universities to local food, transport and everyday shops, SafeHauss Kajang 2 is a practical base for many kinds of trips.', 'Daripada universiti hinggalah makanan tempatan, pengangkutan dan kedai harian, SafeHauss Kajang 2 ialah pilihan praktikal untuk pelbagai tujuan perjalanan.'),
      inBld: { h: B('At your building', 'Di bangunan anda'), list: [['kj-near-7eleven', 'CAFé by 7-Eleven', B('Convenience store', 'Kedai serbaneka')], ['kj-near-familymart', 'FamilyMart', B('Snacks & drinks', 'Snek & minuman')], ['kj-near-zus', 'ZUS Coffee', B('Coffee', 'Kopi')], ['kj-near-laundry', 'WashUpp', B('Self-service laundry', 'Dobi layan diri')]] },
      near: [['book', 'uni', B('6 universities & colleges', '6 universiti & kolej'), 'UKM · UNITEN · New Era'], ['star', 'shop', B('Malls & groceries', 'Mall & barang dapur'), 'Econsave · MYDIN · EVO Mall'], ['globe', 'needs', B('KTM & MRT Kajang', 'KTM & MRT Kajang'), B('Train into Kuala Lumpur', 'Tren ke Kuala Lumpur')], ['cook', 'dinner', B('Sate Kajang & local food', 'Sate Kajang & makanan tempatan'), B('Plus late-night mamak', 'Serta mamak lewat malam')]],
      origin: SH.NEARBY_ORIGIN.kj, mapQ: 'Residensi Rimbun Canopy Hills Kajang 2',
      tripH: B('A Comfortable Stay for Every Occasion.', 'Penginapan Selesa untuk Setiap Tujuan.'),
      trips: [
        ['kj-pool-loungers', B('Family Staycation', 'Staycation Keluarga'), B('Quality family time without travelling too far.', 'Luangkan masa berkualiti bersama keluarga, tanpa perjalanan yang terlalu jauh.')],
        ['kj-living', B('Convocation & University Visits', 'Konvokesyen & Lawatan Universiti'), B('UKM, UNITEN, New Era and GMI nearby: celebrate milestones with a comfortable place to stay.', 'UKM, UNITEN, New Era dan GMI berdekatan: raikan kejayaan insan tersayang dengan penginapan yang selesa.')],
        ['kj-dining', B('Business & Work Trips', 'Urusan Kerja'), B('A comfortable base to work, recharge and prepare for tomorrow.', 'Selesa untuk bekerja, berehat dan bersedia menghadapi hari seterusnya.')],
        ['kj-skygarden-view', B('Weekend Escape', 'Hujung Minggu Santai'), B('Take a break from your daily routine and enjoy a little time for yourself.', 'Berehat seketika daripada rutin harian dan nikmati masa untuk diri sendiri.')]
      ],
      finalH: B('Make Yourself at Home.', 'Momen Terbaik Bermula dengan Ruang yang Selesa.'),
      finalP: B('Whether you’re celebrating a special occasion, spending time with family or simply taking a well-deserved break, your next comfortable stay awaits.', 'Sama ada untuk meraikan hari istimewa, meluangkan masa bersama keluarga atau berehat daripada kesibukan harian, kami menantikan kehadiran anda di SafeHauss.'),
      finalCta: B('Plan Your Next Stay', 'Rancang Penginapan Anda'),
      gallery: ['kj-living', 'kj-master-wide', 'kj-dining', 'kj-kitchen-wide', 'kj-bedroom', 'kj-bathroom', 'kj-pool-wide', 'kj-playground-wide']
    },
    kk: {
      title: B('Discover Sabah. Stay Somewhere That Feels Like Home.', 'Terokai Sabah. Menginap Seperti di Rumah Sendiri.'),
      hl: B('Sabah|Home', 'Sabah|Rumah Sendiri'), finalHl: B('Sabah', 'Sabah'),
      lead: B(`Enjoy Kota Kinabalu with comfortable accommodation, city views and flexible spaces for couples, families and groups of up to ${F.kk.max.entire} guests.`, `Nikmati percutian di Kota Kinabalu dengan penginapan yang selesa, pemandangan bandar dan pilihan ruang untuk pasangan, keluarga serta kumpulan sehingga ${F.kk.max.entire} tetamu.`),
      priceLbl: B('From', 'Dari'),
      cta2: B('Explore Our Stays', 'Terokai Penginapan Kami'),
      area: B('Sutera Bay, Sadong Jaya, Kota Kinabalu, Sabah', 'Sutera Bay, Sadong Jaya, Kota Kinabalu, Sabah'),
      facts: [['door', B('3 accommodation options', '3 pilihan penginapan')], ['pool', B('Swimming pool', 'Kolam renang')], ['view', B('City & river view', 'Pemandangan bandar & sungai')], ['key', B('Self check-in', 'Self check-in')]],
      hero: ['kk-r2-living-day', 'kk-room1', 'kk-view-river', 'kk-pool-garden', 'kk-r2-overview-warm'],
      whyEy: B('Why SafeHauss Sutera Bay', 'Kenapa SafeHauss Sutera Bay'),
      whyH: B('Every Great Adventure Deserves a Comfortable Place to Return To.', 'Setiap Perjalanan Bermula dengan Penginapan yang Tepat.'),
      whyP: B('After a day of exploring Sabah, discovering local flavours and making memories, return to a space where you can truly unwind. At SafeHauss, comfort is part of the journey.', 'Selepas seharian meneroka keindahan Sabah, menikmati makanan tempatan dan mencipta kenangan bersama keluarga, pulanglah ke ruang yang membuatkan anda rasa seperti di rumah sendiri.'),
      why: [
        ['kk-view-river', B('Wake Up to a View', 'Bangun dengan Pemandangan'), B('Peaceful mornings overlooking the city and river before your next adventure.', 'Mulakan pagi dengan pemandangan bandar dan sungai sebelum meneruskan pengembaraan anda.')],
        ['kk-pool-deck', B('A Little Escape Within Your Escape', 'Percutian dalam Percutian'), B('Unwind by the Level 5 pool after an exciting day exploring the city.', 'Bersantai di kolam renang Tingkat 5 selepas seharian meneroka Kota Kinabalu.')],
        ['kk-room2-bedroom', B('Rest After a Long Day', 'Berehat Selepas Hari yang Panjang'), B('Fresh linen and a comfortable bed to recharge before tomorrow.', 'Cadar bersih dan katil yang selesa untuk recharge tenaga sebelum esok.')],
        ['kk-r2-kitchen-wide', B('Feel at Home', 'Rasa Seperti di Rumah Sendiri'), B('Drinks, light meals and time together with your own kitchenette.', 'Nikmati minuman, makanan ringan dan masa bersama dengan kitchenette anda sendiri.')],
        ['kk-near-citisuper', B('Everyday Needs Nearby', 'Keperluan Harian Berdekatan'), B('A convenience store, café and coin laundry close by.', 'Kedai serbaneka, kafe dan dobi syiling berdekatan.')],
        ['kk-lobby', B('An Easy Arrival', 'Ketibaan yang Mudah'), B('Self check-in with a photo guide. Building parking is paid (first 15 minutes free).', 'Self check-in dengan panduan bergambar. Parking bangunan berbayar (15 minit pertama percuma).')]
      ],
      stayEy: B('Accommodation options', 'Pilihan penginapan'),
      stayH: B('Find Your Perfect Stay.', 'Cari Ruang yang Sempurna untuk Penginapan Anda.'),
      stayP: B('Choose a space that suits your journey, because every getaway has a story of its own.', 'Pilih ruang yang sesuai dengan perjalanan anda, kerana setiap percutian mempunyai ceritanya tersendiri.'),
      units: {
        room1: { name: B('The Cozy Studio', 'The Cozy Studio'), d: B('A cosy, practical retreat for couples, solo travellers and small families. Thoughtfully prepared for relaxing after a full day of adventures.', 'Ruang yang praktikal dan selesa untuk pasangan, solo traveller atau keluarga kecil. Segala yang anda perlukan untuk berehat selepas hari yang penuh pengembaraan.'), img: 'kk-room1' },
        room2: { name: B('The Family Suite', 'The Family Suite'), d: B('More room to relax and more privacy to enjoy. A separate bedroom and a flexible living space, ideal for families seeking extra comfort.', 'Lebih ruang untuk berehat, lebih privasi untuk dinikmati. Bilik tidur berasingan dan ruang tamu yang fleksibel, sesuai untuk keluarga yang mahukan keselesaan tambahan.'), img: 'kk-r2-overview-warm' },
        entire: { name: B('The Entire Residence', 'The Entire Residence'), d: B('Two spaces. One memorable getaway. Book both dual-key units to stay close together while everyone keeps their own private space.', 'Dua ruang. Satu pengalaman bersama. Tempah kedua-dua unit dual-key untuk meluangkan masa bersama sambil mengekalkan privasi masing-masing.'), img: 'kk-r2-beds-dining' }
      },
      amenH: B('More Than Just a Place to Sleep.', 'Bukan Sekadar Tempat untuk Bermalam.'),
      amenP: B('From refreshing moments by the pool to preparing drinks and light meals in your kitchenette, enjoy conveniences that make your stay even better.', 'Daripada berehat di kolam renang hingga menyediakan minuman dan makanan ringan di kitchenette, nikmati kemudahan yang menjadikan penginapan anda lebih menyenangkan.'),
      big: [
        ['kk-pool', B('Shared swimming pool', 'Kolam renang berkongsi'), B('Level 5 · 9 AM – 9 PM · closed Monday', 'Tingkat 5 · 9 pagi – 9 malam · tutup Isnin')],
        ['kk-view-city', B('City & river view', 'Pemandangan bandar & sungai'), B('From your window, day and night', 'Dari tingkap anda, siang dan malam')],
        ['kk-r2-kitchenette', B('Your own kitchenette', 'Kitchenette sendiri'), B('Fridge, microwave, kettle, water filter', 'Peti sejuk, microwave, cerek, penapis air')],
        ['kk-near-laundry-2', B('Coin laundry', 'Dobi syiling'), B('Nearby, for longer stays', 'Berdekatan, untuk penginapan lebih lama')]
      ],
      amen: [['view', B('City & river view', 'Pemandangan bandar & sungai')], ['sun', B('Aircond', 'Aircond')], ['tv', B('TV', 'TV')], ['cook', B('Kitchenette', 'Kitchenette')], ['cook', B('Fridge, microwave, kettle', 'Peti sejuk, microwave, cerek')], ['cook', B('Water filter', 'Penapis air')], ['bulb', B('Water heater', 'Water heater')], ['bed', B('Fresh linen & towels', 'Cadar & tuala bersih')], ['wifi', B('Open Wi-Fi on Level 10 (not a private in-unit network)', 'Wi-Fi terbuka Tingkat 10 (bukan rangkaian peribadi dalam unit)')], ['car', B('Paid building parking', 'Parking bangunan berbayar')]],
      whereH: B('Your Sabah Adventure Starts Here.', 'Pengembaraan Sabah Anda Bermula di Sini.'),
      whereP: B('Chase sunsets at Tanjung Aru, discover tropical islands, enjoy local seafood and the vibrant charm of Kota Kinabalu. Whatever your plans, SafeHauss is a comfortable place to come back to.', 'Saksikan matahari terbenam di Tanjung Aru, terokai pulau-pulau tropika, nikmati makanan laut tempatan dan rasai keunikan Kota Kinabalu. Apa pun rancangan anda, SafeHauss menyediakan ruang selesa untuk kembali berehat.'),
      inBld: { h: B('Everyday needs nearby', 'Keperluan harian berdekatan'), list: [['kk-near-citisuper', 'CitiSuper', B('Convenience store', 'Kedai serbaneka')], ['kk-near-secretrecipe', 'Secret Recipe', B('Café', 'Kafe')], ['kk-near-laundry-2', 'MyDobi', B('Coin laundry', 'Dobi syiling')], ['kk-atm', 'ATM', B('In the building', 'Dalam bangunan')]] },
      near: [['star', 0, B('Imago & Suria Sabah', 'Imago & Suria Sabah'), B('Big malls', 'Pusat beli-belah besar')], ['sun', 0, B('Tanjung Aru Beach', 'Pantai Tanjung Aru'), B('Sunset by the sea', 'Matahari terbenam tepi laut')], ['book', 1, B('Universiti Malaysia Sabah', 'Universiti Malaysia Sabah'), 'UMS'], ['cook', 2, B('Seafood & night market', 'Makanan laut & pasar malam'), B('Waterfront', 'Tepi laut')]],
      origin: 'Sutera Bay Kota Kinabalu Sabah', mapQ: 'Sutera Bay Tower A Kota Kinabalu',
      tripH: B('Made for Every Kind of Journey.', 'Penginapan untuk Setiap Jenis Perjalanan.'),
      trips: [
        ['kk-r1-night', B('Couple Escape', 'Percutian Berdua'), B('Escape the everyday and make memories together.', 'Cipta kenangan berdua, jauh daripada kesibukan harian.'), 'room1'],
        ['kk-r2-beds-dining', B('Family Holiday', 'Percutian Keluarga'), B('More time together, more memories to take home.', 'Lebih masa bersama, lebih banyak kenangan.'), 'room2'],
        ['kk-pool-garden', B('Friends Getaway', 'Trip Bersama Kawan'), B('Great adventures are even better with great company.', 'Pengembaraan lebih menyeronokkan bersama kawan-kawan.'), 'entire'],
        ['kk-view-city', B('Special Occasions & UMS', 'Majlis Istimewa & UMS'), B('Celebrate life’s milestones, from convocation to family events.', 'Raikan perjalanan dan pencapaian yang bermakna, daripada konvokesyen hingga majlis keluarga.'), 'room2']
      ],
      finalH: B('Sabah Is Calling.', 'Sabah Menanti Anda.'),
      finalP: B('Unforgettable journeys begin with the right place to stay. Bring your favourite people, create new memories and let SafeHauss be part of your next adventure.', 'Perjalanan yang tidak dapat dilupakan bermula dengan pilihan penginapan yang tepat. Bawa insan tersayang, cipta kenangan baharu dan biarkan SafeHauss menjadi sebahagian daripada perjalanan anda.'),
      finalCta: B('Plan Your Sabah Getaway', 'Rancang Percutian Sabah Anda'),
      gallery: ['kk-room1', 'kk-r2-overview-warm', 'kk-room2-bedroom', 'kk-view', 'kk-pool-deck', 'kk-r2-kitchen-wide', 'kk-r1-night', 'kk-r2-living-day']
    }
  }[PROP];

  /* KK: what each space includes (for cards + comparison) */
  const SPEC = {
    room1: { beds: B('1 queen + 1 single', '1 queen + 1 single'), rooms: B('Open-plan studio', 'Studio terbuka'), bath: 1, kit: 1, priv: B('Own locked door · shares the entrance foyer only', 'Pintu berkunci sendiri · kongsi foyer pintu masuk sahaja') },
    room2: { beds: B('Queen (bedroom) + 2 singles (living)', 'Queen (bilik) + 2 single (ruang tamu)'), rooms: B('1 bedroom + living room', '1 bilik tidur + ruang tamu'), bath: 1, kit: 1, priv: B('Own locked door · shares the entrance foyer only', 'Pintu berkunci sendiri · kongsi foyer pintu masuk sahaja') },
    entire: { beds: B('2 queens + 3 singles (5 beds)', '2 queen + 3 single (5 katil)'), rooms: B('Studio + 1 bedroom + living room', 'Studio + 1 bilik tidur + ruang tamu'), bath: 2, kit: 2, priv: B('Both lockable units · no other guests', 'Kedua-dua unit berkunci · tiada tetamu lain') }
  };
  /* KK floor plan: tap an area → real photos of it */
  const ZONES = {
    r1studio: ['kk-room1', 'kk-r1-beds-window', 'kk-r1-beds-tv', 'kk-r1-night', 'kk-r1-beds-ironing', 'kk-view'],
    r1bath: ['kk-r1-bathroom', 'kk-r1-bathroom-2', 'kk-r1-shower'], r1kit: ['kk-room1-kitchen'],
    r2living: ['kk-room2-living', 'kk-r2-beds-dining', 'kk-r2-living-day', 'kk-r2-dining-tv', 'kk-r2-overview-warm', 'kk-r2-beds-window', 'kk-r2-living-tv', 'kk-room2-dining'],
    r2bed: ['kk-room2-bedroom', 'kk-r2-bedroom-window', 'kk-r2-bed-detail', 'kk-r2-bedroom-night'],
    r2kit: ['kk-room2-kitchen', 'kk-r2-kitchenette', 'kk-r2-kitchen-wide', 'kk-r2-sink'], r2bath: ['kk-r2-bathroom', 'kk-r2-bathroom-2']
  };
  const PLAN_TXT = {
    room1: B('Your own studio, bathroom and kitchenette, behind your own locked door. Only the small entrance foyer is shared.', 'Studio, bilik air dan kitchenette anda sendiri, di sebalik pintu berkunci sendiri. Hanya foyer kecil di pintu masuk yang dikongsi.'),
    room2: B('Living room, a separate queen bedroom, your own bathroom and L-shaped kitchenette, behind your own locked door. Only the small entrance foyer is shared.', 'Ruang tamu, bilik tidur queen berasingan, bilik air sendiri dan kitchenette L, di sebalik pintu berkunci sendiri. Hanya foyer kecil di pintu masuk yang dikongsi.'),
    entire: B('Both dual-key units are yours: the studio and the suite, each with its own lockable door, bathroom and kitchenette, joined by the entrance foyer. No other guests.', 'Kedua-dua unit dual-key milik anda: studio dan suite, masing-masing dengan pintu berkunci, bilik air dan kitchenette sendiri, dihubungkan oleh foyer pintu masuk. Tiada tetamu lain.')
  };

  /* policy text, built once from SH.FACTS so every section says the same thing */
  const ciT = () => SH.fmtTime(F.checkIn.t), coT = () => SH.fmtTime(F.checkOut.t);
  const refundTxt = () => FP.refundOk
    ? B(`It is refunded within ${FP.refundDays} calendar days after checkout and inspection, subject to the house terms.`, `Ia dipulangkan dalam ${FP.refundDays} hari kalendar selepas checkout dan pemeriksaan unit, tertakluk kepada terma.`)
    : B('It is refunded after checkout and inspection; your host confirms the timing.', 'Ia dipulangkan selepas checkout dan pemeriksaan unit; host akan maklumkan tempohnya.');
  const cancelTxt = () => FP.cancel.ok
    ? B(`Direct bookings: cancel ${FP.cancel.days} days or more before check-in and your RM${FP.cancel.advance} booking advance is refunded. Cancel less than ${FP.cancel.days} days before and the RM${FP.cancel.advance} is not refunded. The booking advance is separate from the security deposit. Airbnb bookings follow Airbnb’s cancellation policy.`, `Tempahan terus: batal ${FP.cancel.days} hari atau lebih sebelum check-in, advance tempahan RM${FP.cancel.advance} dipulangkan. Batal kurang daripada ${FP.cancel.days} hari, RM${FP.cancel.advance} tidak dipulangkan. Advance tempahan ini berbeza daripada deposit keselamatan. Tempahan Airbnb ikut polisi pembatalan Airbnb.`)
    : B('Cancellation terms for direct bookings are confirmed by your host before you pay. Airbnb bookings follow Airbnb’s cancellation policy.', 'Terma pembatalan tempahan terus disahkan oleh host sebelum anda membuat bayaran. Tempahan Airbnb ikut polisi pembatalan Airbnb.');
  const FAQ = () => [
    ['guests', B('How many guests, and what are the beds?', 'Berapa ramai boleh menginap, dan apa susunan katil?'), KK
      ? B(`Room 1: up to ${F.kk.max.room1} (1 queen + 1 single). Room 2: up to ${F.kk.max.room2} (queen bedroom + 2 singles in the living area). Entire Residence: up to ${F.kk.max.entire} (2 queens + 3 singles). Please stay within the maximum for your space.`, `Room 1: sehingga ${F.kk.max.room1} orang (1 queen + 1 single). Room 2: sehingga ${F.kk.max.room2} orang (bilik queen + 2 single di ruang tamu). Seluruh Rumah: sehingga ${F.kk.max.entire} orang (2 queen + 3 single). Sila ikut had maksimum ruang anda.`)
      : B(`Up to ${F.kj.maxGuests} guests: a queen in the master bedroom, a single + pull-out single in Bedroom 2, and an extra mattress for the 5th guest.`, `Sehingga ${F.kj.maxGuests} orang: katil queen di bilik utama, single + pull-out single di Bilik 2, dan tilam tambahan untuk tetamu ke-5.`)],
    KK ? ['share', B('Do Room 1 and Room 2 share any space?', 'Adakah Room 1 dan Room 2 berkongsi ruang?'), B('Only the entrance foyer is shared. Each space has its own lockable door, bathroom and kitchenette, with no internal connecting door. Please use only the space you reserved.', 'Hanya foyer pintu masuk yang dikongsi. Setiap ruang mempunyai pintu berkunci, bilik air dan kitchenette sendiri, tanpa pintu dalaman yang menghubungkan kedua-dua unit. Gunakan ruang yang ditempah sahaja.')] : null,
    ['parking', B('Is parking included?', 'Adakah parking disediakan?'), KK
      ? B('Building parking is paid: first 15 minutes free, RM2 for the first 2 hours, then RM1 per hour. There is no free dedicated bay. Park in any empty bay not marked RESERVED. Parking is not free.', 'Parking bangunan berbayar: 15 minit pertama percuma, RM2 untuk 2 jam pertama, kemudian RM1 sejam. Tiada petak khas percuma. Parking di mana-mana petak kosong tanpa label RESERVED. Parking tidak percuma.')
      : B(`Yes, one covered resident parking bay on ${F.kj.parking.resident} is included. Bringing a second car? Tell us at least 3 days before so we can help with visitor parking on ${F.kj.parking.visitor}.`, `Ya, satu petak parking resident berbumbung di ${F.kj.parking.resident.replace('Level', 'Tingkat')} disediakan. Bawa kereta kedua? Beritahu sekurang-kurangnya 3 hari awal supaya kami bantu urusan parking pelawat di ${F.kj.parking.visitor.replace('Level', 'Tingkat')}.`)],
    ['pool', B('When can we use the pool?', 'Bila boleh guna kolam renang?'), KK
      ? B(`The shared pool is on ${F.kk.pool.where}, open 9 AM – 9 PM and closed on Mondays, subject to building management.`, `Kolam berkongsi di ${F.kk.pool.where.replace('Level', 'Tingkat')}, buka 9 pagi – 9 malam dan tutup pada hari Isnin, tertakluk kepada pengurusan bangunan.`)
      : B(`The pool and playground are on ${F.kj.pool.where}, 7 AM – 10 PM. Children must be supervised. Sky Garden (Level 27) is subject to building access. Hours of other facilities are confirmed by the host.`, `Kolam dan taman permainan di ${F.kj.pool.where.replace('Level', 'Tingkat')}, 7 pagi – 10 malam. Kanak-kanak mesti diawasi. Sky Garden (Tingkat 27) tertakluk akses bangunan. Waktu kemudahan lain disahkan oleh host.`)],
    ['wifi', B('Is there Wi-Fi?', 'Ada Wi-Fi?'), KK
      ? B('There is open Wi-Fi on Level 10, but it is not a private in-unit network. If you need reliable internet for work, please bring mobile data.', 'Ada Wi-Fi terbuka di Tingkat 10, tetapi ia bukan rangkaian peribadi dalam unit. Jika perlu internet yang stabil untuk kerja, sila bawa data mudah alih.')
      : B('Yes, the apartment has Wi-Fi and a Smart TV.', 'Ya, apartment ada Wi-Fi dan Smart TV.')],
    ['cook', B('Can we cook?', 'Boleh memasak?'), KK
      ? B('Each space has a kitchenette with a fridge, microwave, kettle and water filter: ideal for drinks and light meals.', 'Setiap ruang ada kitchenette dengan peti sejuk, microwave, cerek dan penapis air: sesuai untuk minuman dan makanan ringan.')
      : B('Yes, there is a full kitchen with a gas hob, fridge, microwave and Coway hot & cold water.', 'Ya, ada dapur penuh dengan dapur gas, peti sejuk, microwave dan Coway air panas & sejuk.')],
    ['checkin', B('How does self check-in work? Can we arrive late?', 'Bagaimana self check-in? Boleh tiba lewat?'), B(`After your booking is confirmed you receive your own stay link with a step-by-step photo guide. Check in any time from ${ciT()}, including late at night.`, `Selepas tempahan disahkan, anda terima link penginapan sendiri dengan panduan bergambar langkah demi langkah. Check-in bila-bila masa dari ${ciT()}, termasuk lewat malam.`)],
    ['early', B('Early check-in or late checkout?', 'Check-in awal atau checkout lewat?'), B(`Check-in is from ${ciT()} and checkout by ${coT()}. Early check-in or late checkout depends on availability, and any charge is agreed with your host first. Ask on WhatsApp.`, `Check-in dari ${ciT()} dan checkout sebelum ${coT()}. Check-in awal atau checkout lewat tertakluk kepada kekosongan, dan sebarang caj dipersetujui dengan host terlebih dahulu. Tanya host di WhatsApp.`)],
    ['pay', B('How do payment and the deposit work?', 'Bagaimana bayaran dan deposit?'), B(`No payment is taken on this page. Your host confirms availability and the final price first, and you pay only after that. Direct bookings have a refundable RM${FP.deposit} security deposit, shown separately. ${refundTxt().en}`, `Tiada bayaran di laman ini. Host akan sahkan kekosongan dan harga akhir dahulu, dan anda membayar selepas itu sahaja. Tempahan terus ada deposit keselamatan RM${FP.deposit} yang boleh dipulangkan, dinyatakan berasingan. ${refundTxt().ms}`)],
    ['cancel', B('What if I need to cancel?', 'Bagaimana jika perlu batal?'), cancelTxt()],
    ['extra', B('Can we bring extra guests?', 'Boleh bawa tetamu tambahan?'), B('Please keep within the maximum for your space. This keeps everyone comfortable and follows building rules.', 'Sila ikut had maksimum ruang anda. Ini supaya semua selesa dan mematuhi peraturan bangunan.')],
    ['rates', B('Weekday, weekend and public holiday rates?', 'Harga hari biasa, hujung minggu dan cuti umum?'), B('Sunday–Thursday nights use the weekday rate; Friday and Saturday nights use the weekend rate. Public holiday and festive season prices are confirmed by the host; once set, they appear on the calendar.', 'Malam Ahad–Khamis ikut harga hari biasa; malam Jumaat dan Sabtu ikut harga hujung minggu. Harga cuti umum dan musim perayaan disahkan oleh host; apabila ditetapkan, ia dipaparkan dalam kalendar.')],
    ['airbnb', B('Why is Airbnb a different price?', 'Kenapa harga Airbnb berbeza?'), B('Airbnb sets its own fees and terms, so the price there may differ from our direct rate. Airbnb bookings follow Airbnb’s terms.', 'Airbnb ada caj dan terma sendiri, jadi harga di sana mungkin berbeza daripada harga terus kami. Tempahan Airbnb ikut terma Airbnb.')],
    ['rules', B('Smoking, pets or parties?', 'Merokok, haiwan atau parti?'), B('Sorry, no smoking or vaping, no pets and no unauthorised parties. Quiet hours are 10 PM – 8 AM.', 'Maaf, tiada merokok atau vape, tiada haiwan peliharaan dan tiada parti tanpa kebenaran. Waktu senyap 10 malam – 8 pagi.')]
  ].filter(Boolean);

  const FQ = { guests: ['users', 'stay'], share: ['door', 'stay'], parking: ['car', 'facil'], pool: ['pool', 'facil'], wifi: ['wifi', 'facil'], cook: ['cook', 'facil'], checkin: ['key', 'book'], early: ['clock', 'book'], pay: ['wallet', 'book'], cancel: ['refresh', 'book'], rates: ['calendar', 'book'], airbnb: ['globe', 'book'], extra: ['users', 'rules'], rules: ['nosmoke', 'rules'] };
  const FCAT = () => [['all', L('All', 'Semua'), 'list'], ['stay', L('Your stay', 'Penginapan'), 'home'], ['facil', L('Facilities', 'Kemudahan'), 'pool'], ['book', L('Booking & payment', 'Tempahan & bayaran'), 'wallet'], ['rules', L('House rules', 'Peraturan'), 'lock']];
  const FNOTE = () => ({
    parking: KK ? B('Parking is paid and not included in the rate.', 'Parking berbayar dan tidak termasuk dalam harga.') : B('Second car? Tell the host at least 3 days before.', 'Kereta kedua? Maklumkan host sekurang-kurangnya 3 hari awal.'),
    wifi: KK ? B('Bring mobile data if you need reliable internet.', 'Bawa data mudah alih jika perlukan internet yang stabil.') : null,
    early: B('There is no standard fee yet: any charge is agreed with your host first.', 'Tiada kadar standard lagi: sebarang caj dipersetujui dengan host dahulu.'),
    pay: B('No payment is taken on this page.', 'Tiada bayaran diambil di halaman ini.'),
    cancel: FP.cancel.ok ? B('The security deposit and the booking advance are separate.', 'Deposit keselamatan dan advance tempahan adalah berasingan.') : B('Ask your host for the cancellation terms before you pay.', 'Tanya host terma pembatalan sebelum membuat bayaran.'),
    extra: B('Maximum occupancy is strictly enforced.', 'Had maksimum tetamu dikuatkuasakan.'),
    airbnb: B('Airbnb bookings follow Airbnb’s terms.', 'Tempahan Airbnb tertakluk kepada terma Airbnb.'),
    rules: B('Quiet hours 10 PM – 8 AM.', 'Waktu senyap 10 malam – 8 pagi.')
  });
  const KW = /(RM\s?\d+(?:\.\d+)?|\b\d{1,2}(?::\d{2})?\s?(?:AM|PM|pagi|malam|ptg|petang)\b|\b(?:Level|Tingkat)\s?\d+|\b(?:up to|sehingga)\s\d+(?:\s(?:guests|orang|tetamu))?|\b\d+\s(?:calendar\s)?(?:minutes|minit|days|hari)\b|\bnot free\b|\btidak percuma\b|\bfree\b|\bpercuma\b|\bnot a private in-unit network\b|\bbukan rangkaian peribadi dalam unit\b|\bNo payment is taken on this page\b|\bTiada bayaran diambil di halaman ini\b)/gi;
  const emph = (txt) => esc(txt).replace(KW, '<strong>$1</strong>');

  /* ---------------- state ---------------- */
  const UNITS = Object.keys(P.units);
  const qs = new URLSearchParams(location.search);
  const S = { unit: UNITS.includes(qs.get('unit')) ? qs.get('unit') : UNITS[0] === 'kj' ? 'kj' : 'room1', ci: null, co: null, g: 2, mo: null, fc: 'all', tab: 'all', near: 0, uf: 'all', galAll: false, q: '' };
  const AV = { busy: {}, rates: null, deposit: null, dateRates: null, live: false, loading: true, err: false };
  const today = SH.myToday();
  { const d = SH.parse(today); S.mo = [d.getFullYear(), d.getMonth()]; }

  const rate = (u = S.unit) => { const r = AV.rates && AV.rates[u]; return r && r.wd ? r : SH.RATES[PROP][u]; };
  function dep() { return AV.deposit || P.units[S.unit].deposit || FP.deposit; }
  const over = () => AV.dateRates || SH.DATE_RATES[PROP] || {};
  const rateOn = (iso, u = S.unit) => SH.rateOn(PROP, u, iso, rate(u), over());
  const nightRate = (iso, u) => rateOn(iso, u).v;
  const hasCustom = (u = S.unit) => Object.values(over()).some((x) => x && x[u] > 0);
  const fromPrice = () => Math.min(...UNITS.map((u) => rate(u).wd));
  const busySet = (u = S.unit) => { const s = new Set(); (AV.busy[u] || []).forEach(([a, b]) => { for (let d = a; d < b; d = SH.addIso(d, 1)) s.add(d); }); return s; };
  const airbnb = () => P.units[S.unit].airbnb || P.airbnb;
  const unitName = (u = S.unit) => KK ? t(P.units[u].label).split(' · ')[0] : L('Entire apartment', 'Seluruh apartment');
  const fullName = (u = S.unit) => KK ? `${unitName(u)} · ${t(COPY.units[u].name)}` : P.name;

  /* ---------------- photos ---------------- */
  const kindOf = (g) => {
    if (g[4] === 'near') return 'near'; if (g[4] === 'fac') return 'fac'; if (g[4] === 'bld') return 'bld';
    const f = g[0];
    if (/bath|shower|toilet/.test(f)) return 'bath';
    if (/kitchen|fridge|microwave|sink|kitchenette/.test(f)) return 'kitchen';
    if (/living|dining|tv|overview|sofa/.test(f) && !/beds-|bed-|bedroom/.test(f)) return 'living';
    if (/bed|room1$|room1\.|night|window|ironing|iron/.test(f)) return 'bed';
    if (/view/.test(f)) return 'bld';
    return 'living';
  };
  const TABS = [['all', B('All', 'Semua')], ['bed', B('Bedrooms', 'Bilik tidur')], ['living', B('Living & dining', 'Ruang tamu & makan')], ['kitchen', B('Kitchen', 'Dapur')], ['bath', B('Bathroom', 'Bilik air')], ['fac', B('Facilities', 'Kemudahan')], ['bld', B('Building & view', 'Bangunan & pemandangan')], ['near', B('Nearby', 'Sekitar')]];
  /* public gallery leaves out step-by-step access photos (guest-only guide) */
  const GUEST_ONLY = /step\d|cards|refuse|visitor/;
  const photos = P.gallery.filter((g) => !GUEST_ONLY.test(g[0])).map((g) => ({ p: 'assets/photos/' + g[0], cap: t(B(g[1], g[2])), kind: kindOf(g), unit: g[3] }));
  const byName = (n) => photos.find((x) => x.p.endsWith('/' + n + '.jpg')) || { p: ph(n), cap: '' };
  const shown = () => photos.filter((x) => (S.tab === 'all' || x.kind === S.tab) && (S.uf === 'all' || x.unit === 'all' || x.unit === S.uf));
  const lbItems = (list) => list.map((x) => ({ src: SH.picPath(x.p, 1280), cap: x.cap }));

  /* accessible lightbox: focus moves in, Tab is trapped, focus returns on close */
  function openLb(list, i, from) {
    const back = from || document.activeElement;
    SH.lightbox(lbItems(list), Math.max(0, i));
    track('view_gallery', { index: i });
    const box = $('#sh-lb'); if (!box) return;
    setTimeout(() => { const c = box.querySelector('.close'); c && c.focus(); }, 40);
    const trap = (e) => {
      if (e.key !== 'Tab' || !box.classList.contains('on')) return;
      const f = [...box.querySelectorAll('button:not([disabled]):not([hidden])')].filter((b) => b.offsetParent); if (!f.length) return;
      const a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); } else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    document.addEventListener('keydown', trap);
    const mo = new MutationObserver(() => { if (!box.classList.contains('on')) { mo.disconnect(); document.removeEventListener('keydown', trap); back && back.focus && back.focus(); } });
    mo.observe(box, { attributes: true, attributeFilter: ['class'] });
  }

  /* ---------------- dates: validation (fails closed) ---------------- */
  function check() {
    const U = P.units[S.unit];
    if (S.g > U.max) return { code: 'cap', msg: L('Guest count exceeds this space’s capacity.', 'Bilangan tetamu melebihi kapasiti ruang ini.') };
    if (!S.ci) return null;
    if (S.ci < today) return { code: 'past', msg: L('Please choose a check-in date from today onwards.', 'Sila pilih tarikh daftar masuk mulai hari ini.') };
    if (!S.co) return null;
    if (S.co <= S.ci) return { code: 'order', msg: L('Please choose a check-out date after check-in.', 'Sila pilih tarikh daftar keluar selepas tarikh daftar masuk.') };
    if (SH.nights(S.ci, S.co) > 30) return { code: 'long', msg: L('For stays over 30 nights, please chat with the host.', 'Untuk penginapan lebih 30 malam, sila chat dengan host.') };
    const b = busySet(); for (let d = S.ci; d < S.co; d = SH.addIso(d, 1)) if (b.has(d)) return { code: 'busy', msg: L('Some of these nights are already booked. Please choose other dates.', 'Sebahagian malam ini sudah ditempah. Sila pilih tarikh lain.') };
    return null;
  }
  function quote() {
    if (!S.ci || !S.co) return null;
    const e = check(); if (e && e.code !== 'cap') return null;
    let wdN = 0, weN = 0, cuN = 0, cuSum = 0, sum = 0;
    for (let d = S.ci; d < S.co; d = SH.addIso(d, 1)) { const x = rateOn(d); if (x.kind === 'custom') { cuN++; cuSum += x.v; } else if (x.kind === 'we') weN++; else wdN++; sum += x.v; }
    return { n: wdN + weN + cuN, wdN, weN, cuN, cuSum, sum, dep: dep() };
  }
  const waMsg = (q) => [
    L(`Hi SafeHauss! I'd like to book ${P.name}.`, `Hai SafeHauss! Saya nak tempah ${P.name}.`),
    KK ? `${L('Space', 'Ruang')}: ${fullName()}` : '',
    q ? `Check-in: ${SH.fmtDate(S.ci)}` : '', q ? `Checkout: ${SH.fmtDate(S.co)}` : '',
    q ? `${q.n} ${L('night(s)', 'malam')} · ${S.g} ${L('guest(s)', 'tetamu')}` : `${S.g} ${L('guest(s)', 'tetamu')}`,
    q ? `${L('Estimate', 'Anggaran')}: ${SH.rm(q.sum)} (${L('stay', 'penginapan')}) + ${SH.rm(q.dep)} ${L('refundable security deposit', 'deposit keselamatan dikembalikan')}` : '',
    L('Could you please confirm availability?', 'Boleh sahkan kekosongan?')
  ].filter(Boolean).join('\n');
  const waLink = (q) => SH.wa(P.whatsapp, waMsg(q));

  /* ---------------- building blocks ---------------- */
  const sec = (id, eyebrow, title, lead, body, cls = '') => `<section class="s-sec ${cls}" id="${id}" aria-labelledby="${id}-h"><div class="s-wrap"><div class="s-head reveal">${eyebrow ? `<div class="eyebrow">${eyebrow}</div>` : ''}<h2 id="${id}-h">${title}</h2>${lead ? `<p class="s-lead2">${lead}</p>` : ''}</div>${body}</div></section>`;
  const img = (n, alt, sizes, eager) => SH.pic(byName(n).p, { alt, sizes: sizes || '(max-width:760px) 90vw, 420px', eager });
  const mark = (str, words) => { let h = esc(str); String(words || '').split('|').filter(Boolean).forEach((w) => { h = h.replace(new RegExp('(' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')'), '<em class="s-hl">$1</em>'); }); return h; };
  const FACT_TONE = { users: 'occ', bed: 'occ', door: 'occ', car: 'free', pool: 'aqua', view: 'aqua', key: 'key' };
  const maxGuests = () => Math.max(...UNITS.map((u) => P.units[u].max));
  const ctaMain = (cls = 'primary lg') => `<a class="btn ${cls}" href="#book" data-cta="book">${icon('calendar')}${L('Check Dates & Rates', 'Semak Tarikh & Harga')}</a>`;
  const rateBasis = () => L('Direct booking rate · weekday', 'Harga tempahan terus · hari biasa');

  /* 1. navigation */
  const nav = () => `<header class="s-top" id="sTop"><div class="s-wrap s-top-in">
    <a href="./${KK ? 'kk.html' : 'kajang2.html'}" class="s-brand" aria-label="SafeHauss ${esc(P.name)}"><img class="logo" src="assets/brand/safehauss-logo.png" alt="SafeHauss" width="96" height="30"></a>
    <nav class="s-links" aria-label="${L('Sections', 'Bahagian')}"><a href="#spaces">${KK ? L('Stays', 'Penginapan') : L('Apartment', 'Apartment')}</a>${KK ? `<a href="#plan">${L('Floor plan', 'Susun atur')}</a>` : ''}<a href="#amen">${L('Facilities', 'Kemudahan')}</a><a href="#gallery">${L('Photos', 'Gambar')}</a><a href="#where">${L('Location', 'Lokasi')}</a><a href="#faq">FAQ</a></nav>
    <div class="s-top-r"><span id="langSlot">${SH.langToggle()}</span><a class="btn primary sm s-top-cta" href="#book" data-cta="book">${icon('calendar', 'sm')}<span class="s-hide-m">${L('Check Dates & Rates', 'Semak Tarikh & Harga')}</span><span class="s-show-m">${L('Rates', 'Harga')}</span></a></div>
  </div></header>`;

  /* 2. hero */
  /* tiny blurred preview of the first hero photo, so the frame is never an empty box while it loads */
  const LQIP = {'kk-r2-living-day': 'data:image/webp;base64,UklGRpwAAABXRUJQVlA4IJAAAACQBACdASoYABIAPu1qrVCppaQiqAqpMB2JYwDE2Ah6oh2ahiNYAQmhCbPQkPAA/o2N+GK5HHo37XcuGmje7SF7PRXVfbNvgSdrdi2N/pLg3/deRdFk+dHUTg7knlCDXT42O9rQcdp11WJNzTkTs6zFe2daKL4PzIWMBVsSUDT9ZKgHVb9b6qEFaTnUkL8AAAA=', 'kj-living-dining-tv': 'data:image/webp;base64,UklGRqoAAABXRUJQVlA4IJ4AAAAQBQCdASoSABgAPu1qrlCppaQiqAqpMB2JYwCxH4DnAAfHZlGXdk5bQq/WSFqOYWOAAMsnkYVybQ5oDXXrlsPqf9catHNjxDVD0JFqg0VITPp05wtUffdcnnMbHZ1TCpZFBpRCo+LDUXgxMr50yuP1ecxSxF8qjgQTsb0kFH6RfD0Ypf+7y+THvGhzrse+K7GZhNg+b50Mnf9DDUAAAA=='};
  const hero = () => {
    const pics = COPY.hero.map(byName);
    return `<section class="s-hero" aria-label="${esc(P.name)}"><div class="s-wrap s-hero-grid">
      <div class="s-hero-media">
        <div class="s-hs" id="sHs" tabindex="0" aria-label="${L('Photos', 'Gambar')}">${pics.map((x, i) => `<button type="button" class="s-hs-i m${i}"${i === 0 && LQIP[COPY.hero[0]] ? ` style="background:url(${LQIP[COPY.hero[0]]}) center/cover"` : ''} data-pic="${esc(x.p)}" aria-label="${L('Open photo', 'Buka gambar')} ${i + 1}: ${esc(x.cap)}">${SH.pic(x.p, { alt: x.cap, eager: i === 0, sizes: i === 0 ? '(max-width:900px) 100vw, 720px' : '(max-width:900px) 100vw, 360px' })}</button>`).join('')}</div>
        <div class="s-hs-ui"><button type="button" class="s-hs-b" data-hs="-1" aria-label="${L('Previous photo', 'Gambar sebelum')}">${icon('left', 'sm')}</button><span class="s-hs-n" id="sHsN" aria-live="polite">1 / ${pics.length}</span><button type="button" class="s-hs-b" data-hs="1" aria-label="${L('Next photo', 'Gambar seterusnya')}">${icon('right', 'sm')}</button></div>
        <button type="button" class="s-allpics" data-allpics>${icon('image', 'sm')}${L('View All Photos', 'Lihat Semua Gambar')} · ${photos.length}</button>
      </div>
      <div class="s-hero-txt">
        <p class="s-loc">${icon('map', 'sm')}<span>${t(COPY.area)}</span></p>
        <h1>${mark(t(COPY.title), t(COPY.hl))}</h1>
        <p class="s-lead">${t(COPY.lead)}</p>
        <ul class="s-facts">${COPY.facts.map(([ic, x]) => `<li class="t-${FACT_TONE[ic] || 'key'}">${icon(ic, 'sm')}${t(x)}${FACT_TONE[ic] === 'free' ? `<span class="s-free">${L('Free', 'Percuma')}</span>` : ''}</li>`).join('')}</ul>
        <div class="s-price"><div class="s-price-m"><span class="s-price-l">${t(COPY.priceLbl)}</span> <b class="amount" data-from>${SH.rm(fromPrice())}</b><span class="s-price-u">/${L('night', 'malam')}</span></div><div class="s-price-b"><span class="s-tagp gold">${icon('wallet', 'sm')}${rateBasis()}</span><span class="s-tagp occ">${icon('users', 'sm')}${L('Up to', 'Sehingga')} ${maxGuests()} ${L('guests', 'tetamu')}</span></div></div>
        <div class="s-hero-cta">${ctaMain()}<a class="btn ghost lg" href="#spaces">${t(COPY.cta2)}</a></div>
      </div></div></section>`;
  };

  /* 3. quick booking (shares state with the full calendar) */
  const quick = () => `<section class="s-quick" id="quick" aria-labelledby="quick-h"><div class="s-wrap"><form class="s-qk" id="sQk" novalidate onsubmit="return false">
      <h2 id="quick-h" class="sr-only">${L('Quick booking', 'Tempahan pantas')}</h2>
      ${KK ? `<label class="s-qf"><span>${L('Space', 'Ruang')}</span><select id="qUnit">${UNITS.map((u) => `<option value="${u}" ${S.unit === u ? 'selected' : ''}>${esc(unitName(u))} · ${L('up to', 'sehingga')} ${P.units[u].max}</option>`).join('')}</select></label>` : ''}
      <label class="s-qf"><span>${L('Check-in', 'Daftar masuk')}</span><input type="date" id="qCi" min="${today}" value="${S.ci || ''}"></label>
      <label class="s-qf"><span>${L('Check-out', 'Daftar keluar')}</span><input type="date" id="qCo" min="${S.ci ? SH.addIso(S.ci, 1) : SH.addIso(today, 1)}" value="${S.co || ''}"></label>
      <div class="s-qf"><span id="qGl">${L('Guests', 'Tetamu')}</span><div class="s-step" role="group" aria-labelledby="qGl"><button type="button" data-g="-1" aria-label="${L('Fewer guests', 'Kurang tetamu')}">−</button><output id="qG" aria-live="polite">${S.g}</output><button type="button" data-g="1" aria-label="${L('More guests', 'Tambah tetamu')}">+</button></div></div>
      <button type="button" class="btn primary lg s-qbtn" data-cta="book">${icon('calendar')}${L('Check Dates & Rates', 'Semak Tarikh & Harga')}</button>
      <div class="s-qout" id="qOut" aria-live="polite">${quickOut()}</div>
    </form></div></section>`;
  function quickOut() {
    const e = check(), q = quote();
    if (e) return `<span class="s-err">${icon('alert', 'sm')}${e.msg}</span>`;
    if (q) return `<span><b>${q.n} ${L('night(s)', 'malam')} · ${SH.rm(q.sum)}</b> ${L('estimated stay', 'anggaran penginapan')} · ${L('deposit', 'deposit')} ${SH.rm(q.dep)} ${L('separate', 'berasingan')}</span><span class="muted">${avLine()}</span>`;
    return `<span class="muted">${L('No payment is required to check rates.', 'Tiada bayaran diperlukan untuk membuat semakan.')} ${L('Availability is subject to host confirmation.', 'Kekosongan tertakluk kepada pengesahan host.')}</span>`;
  }
  const avLine = () => AV.loading ? L('Checking your dates…', 'Sedang menyemak tarikh…') : AV.live ? L('Nights shown as free on our live calendar; the host confirms your booking.', 'Malam ini kosong di kalendar terkini; host akan sahkan tempahan anda.') : L('Check availability with your host.', 'Semak kekosongan dengan host.');

  /* 3b. trust signals close to the hero (all true for both homes) */
  const trust = () => `<section class="s-trust" aria-label="${L('Why book with SafeHauss', 'Kenapa tempah dengan SafeHauss')}"><div class="s-wrap"><ul class="s-trust-l">${[
    ['send', L('Direct host support', 'Sokongan terus host'), L('WhatsApp your host before and during your stay', 'WhatsApp host sebelum dan semasa penginapan')],
    ['wallet', L('Transparent pricing', 'Harga yang telus'), L('See the full breakdown before you pay', 'Semak pecahan harga sebelum membuat bayaran')],
    ['list', L('Digital guest guide', 'Panduan tetamu digital'), L('Check-in steps and house guide in one link', 'Langkah check-in dan panduan rumah dalam satu pautan')],
    ['image', L('Real property photos', 'Gambar sebenar'), L('Every photo is of the actual home', 'Semua gambar ialah penginapan sebenar')]
  ].map(([ic, h, d]) => `<li><span class="s-ic">${icon(ic, 'sm')}</span><div><b>${h}</b><span>${d}</span></div></li>`).join('')}</ul></div></section>`;

  /* 4. why: image-led experience cards */
  const why = () => sec('why', t(COPY.whyEy), t(COPY.whyH), t(COPY.whyP),
    `<div class="s-xp s-rail" role="list">${COPY.why.map(([n, h, d]) => `<div class="s-xp-c reveal" role="listitem"><button type="button" class="s-xp-img" data-pic="${esc(byName(n).p)}" aria-label="${L('Open photo', 'Buka gambar')}: ${esc(t(h))}">${img(n, byName(n).cap || t(h), '(max-width:760px) 80vw, 400px')}</button><div class="s-xp-b"><h3>${t(h)}</h3><p>${t(d)}</p></div></div>`).join('')}</div>`);

  /* 5. accommodation: KK rooms + comparison / KJ apartment + sleeping */
  const roomCard = (u) => {
    const U = P.units[u], C = COPY.units[u], v = P.videos.find((x) => x.unit === u), r = rate(u), fit = U.max >= S.g, on = S.unit === u;
    const best = UNITS.filter((x) => P.units[x].max >= S.g).sort((a, b) => P.units[a].max - P.units[b].max)[0] === u;
    return `<article class="s-room u-${u} reveal${on ? ' on' : ''}${best ? ' best' : ''}${fit ? '' : ' dim'}" aria-label="${esc(fullName(u))}">
      <button type="button" class="s-room-img" data-uf-open="${u}">${img(C.img, t(C.name), '(max-width:760px) 92vw, 400px')}<span class="s-tag">${esc(unitName(u))}</span>${best ? `<span class="s-best">${icon('star', 'sm')}${L(`Best fit for ${S.g}`, `Paling sesuai untuk ${S.g} orang`)}</span>` : ''}${on ? `<span class="s-sel">${icon('check', 'sm')}${L('Selected', 'Dipilih')}</span>` : ''}</button>
      <div class="s-room-b"><h3>${t(C.name)}</h3><p class="s-room-d">${t(C.d)}</p>
        <ul class="s-specs"><li class="s-occ">${icon('users', 'sm')}${L('Up to', 'Sehingga')} ${U.max} ${L('guests', 'tetamu')}</li><li>${icon('bed', 'sm')}${t(SPEC[u].beds)}</li><li>${icon('bath', 'sm')}${SPEC[u].bath} ${L(SPEC[u].bath > 1 ? 'private bathrooms' : 'private bathroom', 'bilik air sendiri')}</li><li>${icon('cook', 'sm')}${SPEC[u].kit} kitchenette</li></ul>
        ${fit ? '' : `<p class="s-warn-l">${icon('alert', 'sm')}${L(`Too small for ${S.g} guests`, `Terlalu kecil untuk ${S.g} orang`)}</p>`}
        <div class="s-room-p"><div><b class="amount">${SH.rm(r.wd)}</b><span>/${L('night', 'malam')}</span></div><div class="s-room-we">${L('Weekend', 'Hujung minggu')} ${SH.rm(r.we)}</div></div>
        <div class="s-room-a"><button type="button" class="btn ${on ? 'primary' : 'dark-ghost'}" data-pick="${u}" data-go="book">${on ? icon('check', 'sm') + L('Selected · Check Dates', 'Dipilih · Semak Tarikh') : L('Select This Stay', 'Pilih Penginapan Ini')}</button>
          <div class="s-room-l"><button type="button" class="s-lnk" data-plan="${u}">${icon('grid', 'sm')}${L('View Floor Plan', 'Lihat Susun Atur')}</button>${v ? `<button type="button" class="s-lnk" data-tour="${v.id}">${icon('play', 'sm')}${L('Watch the Room Tour', 'Tonton Room Tour')}</button>` : ''}<button type="button" class="s-lnk" data-uf-open="${u}">${icon('image', 'sm')}${L('Photos', 'Gambar')}</button></div></div>
      </div></article>`;
  };
  const compare = () => {
    const rows = [
      [L('Capacity', 'Kapasiti'), (u) => `${L('Up to', 'Sehingga')} ${P.units[u].max}`],
      [L('Beds', 'Katil'), (u) => t(SPEC[u].beds)],
      [L('Layout', 'Susun atur'), (u) => t(SPEC[u].rooms)],
      [L('Bathrooms', 'Bilik air'), (u) => `${SPEC[u].bath}`],
      [L('Kitchenette', 'Kitchenette'), (u) => `${SPEC[u].kit}`],
      [L('Privacy', 'Privasi'), (u) => t(SPEC[u].priv)],
      [L('Sun–Thu night', 'Malam Ahad–Khamis'), (u) => `<b>${SH.rm(rate(u).wd)}</b>`],
      [L('Fri & Sat night', 'Malam Jumaat & Sabtu'), (u) => `<b>${SH.rm(rate(u).we)}</b>`]
    ];
    return `<div class="s-cmp reveal"><h3 class="s-h3">${L('Compare the stays', 'Bandingkan penginapan')}</h3><div class="s-cmp-w" tabindex="0" role="region" aria-label="${L('Comparison table', 'Jadual perbandingan')}"><table><thead><tr><th scope="col"><span class="sr-only">${L('Feature', 'Ciri')}</span></th>${UNITS.map((u) => `<th scope="col" class="${S.unit === u ? 'on' : ''}">${esc(unitName(u))}<small>${t(COPY.units[u].name)}</small></th>`).join('')}</tr></thead>
      <tbody>${rows.map(([h, f], i) => `<tr class="${i >= rows.length - 2 ? 's-cmp-p' : ''}"><th scope="row">${h}</th>${UNITS.map((u) => `<td class="${S.unit === u ? 'on' : ''}">${f(u)}</td>`).join('')}</tr>`).join('')}
      <tr><th scope="row"><span class="sr-only">${L('Action', 'Tindakan')}</span></th>${UNITS.map((u) => `<td class="${S.unit === u ? 'on' : ''}"><button type="button" class="btn sm ${S.unit === u ? 'primary' : 'dark-ghost'}" data-pick="${u}" data-go="book">${S.unit === u ? L('Selected', 'Dipilih') : L('Select', 'Pilih')}</button></td>`).join('')}</tr></tbody></table></div></div>`;
  };
  const privacy = () => `<div class="s-priv reveal">${icon('door')}<div><b>${L('Your privacy in a dual-key home', 'Privasi anda di rumah dual-key')}</b><p>${L('Only the entrance foyer is shared. Each accommodation has its own lockable door, bathroom and kitchenette, with no internal connecting door. Use only the space you have reserved.', 'Hanya foyer pintu masuk yang dikongsi. Setiap ruang mempunyai pintu berkunci, bilik air dan kitchenette sendiri, tanpa pintu dalaman yang menghubungkan kedua-dua unit. Gunakan ruang yang ditempah sahaja.')}</p><button type="button" class="s-lnk" data-go="plan">${icon('grid', 'sm')}${L('View Floor Plan', 'Lihat Susun Atur')}</button></div></div>`;
  const spaces = () => KK
    ? sec('spaces', t(COPY.stayEy), t(COPY.stayH), t(COPY.stayP),
      `<div class="s-gsize reveal"><span id="gsL">${L('How many guests?', 'Berapa orang?')}</span><div class="s-step" role="group" aria-labelledby="gsL"><button type="button" data-g="-1" aria-label="${L('Fewer guests', 'Kurang tetamu')}">−</button><output aria-live="polite">${S.g}</output><button type="button" data-g="1" aria-label="${L('More guests', 'Tambah tetamu')}">+</button></div><span class="muted small">${L('We highlight the stays that fit.', 'Kami serlahkan penginapan yang sesuai.')}</span></div>
      <div class="s-rooms">${UNITS.map(roomCard).join('')}</div>${privacy()}${compare()}`)
    : sec('spaces', t(COPY.stayEy), t(COPY.stayH), t(COPY.stayP),
      `<div class="s-apt reveal">${['kj-living', 'kj-master-wide', 'kj-dining'].map((n, i) => `<button type="button" class="a${i}" data-pic="${esc(byName(n).p)}" aria-label="${L('Open photo', 'Buka gambar')}: ${esc(byName(n).cap)}">${img(n, byName(n).cap, i ? '(max-width:760px) 45vw, 300px' : '(max-width:760px) 92vw, 600px')}</button>`).join('')}</div>
      <ul class="s-specs s-specs-row reveal"><li>${icon('users', 'sm')}${L(`Up to ${F.kj.maxGuests} guests`, `Sehingga ${F.kj.maxGuests} orang`)}</li><li>${icon('bed', 'sm')}${L('2 bedrooms', '2 bilik tidur')}</li><li>${icon('bath', 'sm')}${L('1 bathroom', '1 bilik air')}</li><li>${icon('cook', 'sm')}${L('Full kitchen', 'Dapur penuh')}</li><li>${icon('car', 'sm')}${L('1 covered parking', '1 parking berbumbung')}</li></ul>
      <h3 class="s-h3 reveal">${L('Sleeping arrangement', 'Susunan tidur')}</h3>
      <div class="s-sleep">${COPY.sleep.map(([n, h, b, x]) => `<article class="s-sleep-c reveal"><button type="button" data-pic="${esc(byName(n).p)}" aria-label="${L('Open photo', 'Buka gambar')}: ${esc(t(h))}">${img(n, t(h), '(max-width:760px) 45vw, 300px')}</button><div><b>${t(h)}</b><span>${icon('bed', 'sm')}${t(b)}</span><small>${t(x)}</small></div></article>`).join('')}</div>
      <div class="s-room-a reveal" style="margin-top:18px">${ctaMain()}</div>`);

  /* 6. KK floor plan */
  const plan = () => !KK || !SH.plan ? '' : sec('plan', L('Floor plan', 'Susun atur'), L('Know Your Space. Enjoy Your Privacy.', 'Kenali Ruang, Nikmati Privasi'), L('Only the entrance foyer is shared. Tap a coloured area to see real photos.', 'Hanya foyer pintu masuk yang dikongsi. Tekan kawasan berwarna untuk lihat gambar sebenar.'),
    `<div class="s-plan reveal">
      <div class="s-seg" role="tablist" aria-label="${L('Space', 'Ruang')}">${UNITS.map((u) => `<button type="button" role="tab" aria-selected="${S.unit === u}" data-pick="${u}">${esc(unitName(u))}</button>`).join('')}</div>
      <div class="s-plan-grid"><div class="s-plan-svg" role="tabpanel">${SH.plan(S.unit, { zones: true })}<button type="button" class="s-zoom" data-planbig aria-label="${L('Full-screen floor plan', 'Pelan skrin penuh')}">${icon('search', 'sm')}${L('Enlarge', 'Besarkan')}</button></div>
        <div class="s-plan-txt"><div class="eyebrow">${esc(fullName())}</div><h3>${L('Up to', 'Sehingga')} ${P.units[S.unit].max} ${L('guests', 'tetamu')} · ${t(SPEC[S.unit].beds)}</h3><p>${t(PLAN_TXT[S.unit])}</p>
          ${SH.planNote(S.unit)}
          <div class="s-zchips">${Object.keys(ZONES).filter((z) => (S.unit === 'entire') || z.startsWith(S.unit === 'room1' ? 'r1' : 'r2')).map((z) => `<button type="button" class="chip" data-zone="${z}">${icon('image', 'sm')}${esc(zoneName(z))}</button>`).join('')}</div>
          <p class="tiny muted">${L('Layout drawing for illustration, not to scale.', 'Lukisan susun atur untuk gambaran, bukan ikut skala.')}</p>
          <div class="s-room-a">${ctaMain('primary')}</div></div></div></div>`);
  const zoneName = (z) => ({ r1studio: L('Room 1 · Studio', 'Room 1 · Studio'), r1bath: L('Room 1 · Bathroom', 'Room 1 · Bilik air'), r1kit: L('Room 1 · Kitchenette', 'Room 1 · Kitchenette'), r2living: L('Room 2 · Living', 'Room 2 · Ruang tamu'), r2bed: L('Room 2 · Bedroom', 'Room 2 · Bilik tidur'), r2kit: L('Room 2 · Kitchenette', 'Room 2 · Kitchenette'), r2bath: L('Room 2 · Bathroom', 'Room 2 · Bilik air') })[z];

  /* trips */
  const trip = () => sec('trip', L('Trip types', 'Jenis perjalanan'), t(COPY.tripH), '',
    `<div class="s-trips s-rail" role="list">${COPY.trips.map(([n, h, d, u], i) => `<div class="s-trip-c reveal" role="listitem">${img(n, t(h), '(max-width:760px) 72vw, 300px')}<div class="s-trip-b"><h3>${t(h)}</h3><p>${t(d)}</p>
      ${u ? `<button type="button" class="btn white sm" data-pick="${u}" data-go="book">${esc(unitName(u))} · ${L('from', 'dari')} ${SH.rm(rate(u).wd)}</button>` : `<a class="btn white sm" href="#book" data-cta="book">${L('Check Dates & Rates', 'Semak Tarikh & Harga')}</a>`}</div></div>`).join('')}</div>`);

  /* 7. gallery + video */
  const gallery = () => {
    const cur = COPY.gallery.map(byName);
    const counts = Object.fromEntries(TABS.map(([k]) => [k, photos.filter((x) => (k === 'all' || x.kind === k) && (S.uf === 'all' || x.unit === 'all' || x.unit === S.uf)).length]));
    const list = shown();
    return sec('gallery', L('Photo gallery', 'Galeri gambar'), L('Picture Yourself Here.', 'Lihat Sendiri Sebelum Anda Tiba.'), L('Take a closer look at our bedrooms, living spaces and facilities: every photo is of the actual property.', 'Terokai setiap sudut penginapan kami, daripada bilik tidur dan ruang tamu hingga kemudahan: semua gambar ialah gambar sebenar.'),
      `${S.galAll ? '' : `<div class="s-cur reveal">${cur.map((x, i) => `<button type="button" class="g${i}" data-pic="${esc(x.p)}" aria-label="${L('Open photo', 'Buka gambar')}: ${esc(x.cap)}">${SH.pic(x.p, { alt: x.cap, sizes: i === 0 ? '(max-width:760px) 92vw, 640px' : '(max-width:760px) 45vw, 300px' })}</button>`).join('')}</div>
      <div class="s-center reveal"><button type="button" class="btn dark-ghost lg" data-galall aria-expanded="false" aria-controls="sGalAll">${icon('image')}${L('View All Photos', 'Lihat Semua Gambar')} (${photos.length})</button></div>`}
      ${S.galAll ? `<div id="sGalAll">
        ${KK ? `<div class="s-seg s-uf" role="group" aria-label="${L('Space', 'Ruang')}">${[['all', L('All spaces', 'Semua ruang')], ['room1', 'Room 1'], ['room2', 'Room 2']].map(([k, l]) => `<button type="button" data-uf="${k}" aria-pressed="${S.uf === k}">${l}</button>`).join('')}</div>` : ''}
        <div class="s-tabs" role="group" aria-label="${L('Photo type', 'Jenis gambar')}">${TABS.filter(([k]) => counts[k]).map(([k, l]) => `<button type="button" data-tab="${k}" aria-pressed="${S.tab === k}">${t(l)} <span>${counts[k]}</span></button>`).join('')}</div>
        <div class="s-gal">${list.map((x, i) => `<button type="button" data-gi="${i}">${SH.pic(x.p, { alt: x.cap, sizes: '(max-width:760px) 46vw, 280px' })}<span>${esc(x.cap)}</span></button>`).join('')}</div>
        <div class="s-center"><button type="button" class="btn ghost" data-galall aria-expanded="true" aria-controls="sGalAll">${L('Show fewer photos', 'Tunjuk kurang gambar')}</button></div></div>` : ''}
      ${tour()}`);
  };
  const tour = () => {
    const vs = P.videos.filter((v) => v.unit || v.g === 'house');
    if (!vs.length) return '';
    const isTour = vs.some((v) => v.unit);
    return `<div class="s-tour" id="tour"><div class="s-head reveal"><div class="eyebrow">${isTour ? L('Room tour', 'Room tour') : L('Facility videos', 'Video kemudahan')}</div><h3 class="s-h2b">${isTour ? L('Step Inside Before You Arrive.', 'Masuk, Lihat dan Rasai Suasananya.') : L('Take a Look Around the Facilities.', 'Lihat Kemudahan Sebelum Anda Tiba.')}</h3><p class="s-lead2">${isTour ? L('Explore each space through a video walkthrough before booking.', 'Kenali ruang penginapan anda melalui video walkthrough sebelum membuat tempahan.') : L('Short videos of the Level 6 pool and the rooftop Sky Garden.', 'Video ringkas kolam Tingkat 6 dan Sky Garden di rooftop.')}</p></div>
      <div class="s-vids">${vs.map((v) => `<figure class="s-vid reveal" data-vid="${v.id}"><button type="button" class="s-vid-th" data-play="${v.id}" aria-label="${L('Play video', 'Main video')}: ${esc(t(v.t))}"><img src="assets/video/${v.id}.webp" alt="" loading="lazy" width="480" height="854"><span class="pl">${icon('play', 'lg')}</span></button><figcaption>${esc(t(v.t))}</figcaption></figure>`).join('')}</div>
      <p class="tiny muted reveal" style="margin-top:10px">${L('Videos play from YouTube when you tap them.', 'Video dimainkan dari YouTube apabila ditekan.')} <a href="${P.youtube}" target="_blank" rel="noopener">YouTube ›</a></p></div>`;
  };

  /* 8. facilities */
  const amen = () => sec('amen', L('Facilities', 'Kemudahan'), t(COPY.amenH), t(COPY.amenP),
    `<div class="s-big">${COPY.big.map(([n, h, d]) => `<article class="s-big-c reveal"><button type="button" data-pic="${esc(byName(n).p)}" aria-label="${L('Open photo', 'Buka gambar')}: ${esc(t(h))}">${img(n, t(h), '(max-width:760px) 92vw, 320px')}</button><div><h3>${t(h)}</h3><p>${t(d)}</p></div></article>`).join('')}</div>
    <h3 class="s-h3 reveal">${L('Thoughtfully Prepared for Your Comfort', 'Disediakan untuk Keselesaan Anda')}</h3>
    <ul class="s-amen reveal">${COPY.amen.map(([ic, x]) => `<li>${icon(ic, 'sm')}${t(x)}</li>`).join('')}</ul>
    ${KK ? `<div class="s-note reveal">${icon('parking')}<div><b>${L('Paid building parking', 'Parking bangunan berbayar')}</b><p>${P.parking.rates.map((r) => `${t(r)} <b>${t(r.v)}</b>`).join(' · ')}. ${L('Park in any empty bay not marked RESERVED.', 'Parking di mana-mana petak kosong tanpa label RESERVED.')}</p></div></div>` : ''}
    <p class="tiny muted reveal" style="margin-top:12px">${L('Building facilities are shared with residents and follow management rules and hours.', 'Kemudahan bangunan dikongsi dengan penghuni dan tertakluk kepada peraturan serta waktu pengurusan.')}</p>`);

  /* 10. destination */
  const where = () => {
    const cats = SH.NEARBY[PROP], c = cats[S.near] || cats[0];
    const route = (it) => SH.mapsRoute(COPY.origin, it.q || `${it.n} ${it.area || ''}`);
    return sec('where', L('Location', 'Lokasi'), t(COPY.whereH), t(COPY.whereP),
      `<p class="s-loc reveal">${icon('map', 'sm')}<span>${t(COPY.area)}</span></p>
      <div class="s-inb reveal"><h3 class="s-h3">${t(COPY.inBld.h)}</h3><p class="tiny muted" style="margin:-6px 0 10px">${icon('clock', 'sm')} ${t(SH.SHOP_HOURS_NOTE)}</p><div class="s-inb-l s-rail">${COPY.inBld.list.map(([n, name, d]) => `<button type="button" class="s-inb-c" data-pic="${esc(byName(n).p)}" aria-label="${esc(name)}">${img(n, name, '(max-width:760px) 44vw, 220px')}<span><b>${esc(name)}</b><small>${t(d)}</small></span></button>`).join('')}</div></div>
      <div class="s-near-top">${COPY.near.map(([ic, key, h, d]) => { const idx = typeof key === 'number' ? key : cats.findIndex((x) => x.key === key); return `<button type="button" class="s-near-card reveal" data-near="${idx}" aria-pressed="${S.near === idx}"><span class="s-ic">${icon(ic)}</span><b>${t(h)}</b><span class="small muted">${t(d)}</span></button>`; }).join('')}</div>
      <div class="s-explore reveal" id="sExplore"><div class="s-tabs" role="group" aria-label="${L('Category', 'Kategori')}">${cats.map((x, i) => `<button type="button" data-near="${i}" aria-pressed="${S.near === i}">${icon(x.ic, 'sm')}${t(x.t)}</button>`).join('')}</div>
        ${c.note ? `<p class="small muted" style="margin:4px 0 10px">${t(c.note)}</p>` : ''}
        <div class="s-places">${c.items.map((it) => `<div class="s-place"><div style="min-width:0"><b>${esc(it.n)}</b>${it.area ? `<div class="tiny muted">${esc(it.area)}</div>` : ''}<p class="small">${t(it.d)}</p>${it.op && F.shopHoursOk ? `<p class="tiny muted">${icon('clock', 'sm')} ${t(it.op)}</p>` : ''}</div><a class="btn soft sm" href="${route(it)}" target="_blank" rel="noopener" aria-label="${L('Route to', 'Laluan ke')} ${esc(it.n)}">${icon('nav', 'sm')}${L('Route', 'Laluan')}</a></div>`).join('')}</div>
        <p class="tiny muted" style="margin-top:8px">${L('“Route” opens Google Maps from the building with live travel time.', '“Laluan” buka Google Maps dari bangunan dengan masa perjalanan semasa.')} ${t(SH.SHOP_HOURS_NOTE)}.</p></div>
      <div class="s-map reveal" id="sMap"><div class="s-map-ph"><span class="s-ic big">${icon('map')}</span><p><b>${esc(t(COPY.area))}</b></p><p class="small muted">${L('The map shows the building only. Unit access details are shared with confirmed guests only.', 'Peta menunjukkan bangunan sahaja. Butiran akses unit diberikan kepada tetamu yang disahkan sahaja.')}</p>
        <div class="s-btns"><button type="button" class="btn primary sm" data-map>${icon('map', 'sm')}${L('Show map', 'Tunjuk peta')}</button><a class="btn ghost sm" href="${P.maps}" target="_blank" rel="noopener">Google Maps</a><a class="btn ghost sm" href="${P.waze}" target="_blank" rel="noopener">Waze</a></div></div></div>`);
  };

  /* 11. pricing & availability */
  function calMonth(y, m, busy, maxCo) {
    const first = new Date(y, m, 1), days = new Date(y, m + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
    const wd = [L('Mo', 'Is'), L('Tu', 'Se'), L('We', 'Ra'), L('Th', 'Kh'), L('Fr', 'Ju'), L('Sa', 'Sa'), L('Su', 'Ah')];
    let cells = '';
    for (let i = 0; i < lead; i++) cells += '<span></span>';
    for (let d = 1; d <= days; d++) {
      const iso = SH.iso(new Date(y, m, d)), past = iso < today, taken = busy.has(iso), picking = S.ci && !S.co;
      const ok = picking ? iso > S.ci && iso <= maxCo : !past && !taken, cls = [];
      if (taken) cls.push('busy'); if (past) cls.push('past');
      if (S.ci && iso === S.ci) cls.push('ci'); if (S.co && iso === S.co) cls.push('co');
      if (S.ci && S.co && iso > S.ci && iso < S.co) cls.push('in');
      if (SH.isWeekend(new Date(y, m, d))) cls.push('we');
      const price = !past && !taken ? nightRate(iso) : null;
      if (price && rateOn(iso).kind === 'custom') cls.push('cu');
      cells += `<button type="button" class="${cls.join(' ')}" data-day="${iso}" ${ok ? '' : 'disabled'} aria-pressed="${iso === S.ci || iso === S.co}"><span class="sr-only">${SH.fmtDate(iso)}${taken ? ' · ' + L('booked', 'sudah ditempah') : price ? ' · ' + SH.rm(price) : ''}</span><b aria-hidden="true">${d}</b><i aria-hidden="true">${taken && !(picking && ok) ? L('full', 'penuh') : price || ''}</i></button>`;
    }
    return `<div class="s-cal-m"><div class="s-cal-t">${SH.fmtMonth(y, m + 1)}</div><div class="s-cal-g">${wd.map((w) => `<em aria-hidden="true">${w}</em>`).join('')}${cells}</div></div>`;
  }
  const status = () => AV.loading ? `<span class="chip neutral">${L('Checking your dates…', 'Sedang menyemak tarikh…')}</span>`
    : AV.live ? `<span class="chip ok">${icon('check', 'sm')}${L('Live calendar', 'Kalendar terkini')}</span>`
      : `<span class="chip warn">${L('Check availability with your host', 'Semak kekosongan dengan host')}</span>`;
  function bookBox() {
    const U = P.units[S.unit], busy = busySet(), q = quote(), e = check();
    let maxCo = null;
    if (S.ci && !S.co) { maxCo = SH.addIso(S.ci, 30); for (let d = S.ci; d < maxCo; d = SH.addIso(d, 1)) if (busy.has(d) && d > S.ci) { maxCo = d; break; } }
    const [y, m] = S.mo, two = window.innerWidth >= 900, m2 = new Date(y, m + 1, 1);
    const minMo = SH.parse(today), canPrev = y > minMo.getFullYear() || (y === minMo.getFullYear() && m > minMo.getMonth());
    const tooMany = S.g > U.max, bigger = UNITS.find((u) => P.units[u].max >= S.g);
    return `<div class="s-book-grid">
      <div class="s-card s-cal${AV.live ? ' live' : ' unknown'}">
        ${KK ? `<div class="s-seg s-unit-pick" role="group" aria-label="${L('Space', 'Ruang')}">${UNITS.map((u) => `<button type="button" class="u-${u}" data-pick="${u}" aria-pressed="${S.unit === u}">${esc(unitName(u))}<span>${SH.rm(rate(u).wd)}+</span></button>`).join('')}</div>` : ''}
        <div class="s-cal-h"><b>${S.ci && !S.co ? L('Now pick your check-out date', 'Sekarang pilih tarikh daftar keluar') : L('Pick your check-in date', 'Pilih tarikh daftar masuk')}</b>${status()}</div>
        ${!AV.loading && !AV.live ? `<div class="s-unk">${icon('info', 'sm')}<span>${AV.err ? L('We couldn’t load the live calendar. Prices below are estimates; the host confirms availability.', 'Kalendar terkini tidak dapat dimuatkan. Harga di bawah ialah anggaran; host akan sahkan kekosongan.') : L('Live availability isn’t shown yet. Prices are estimates; availability is subject to host confirmation.', 'Kekosongan terkini belum dipaparkan. Harga ialah anggaran; kekosongan tertakluk kepada pengesahan host.')}</span>${AV.err ? `<button type="button" class="btn ghost sm" data-retry>${icon('refresh', 'sm')}${L('Retry', 'Cuba lagi')}</button>` : ''}</div>` : ''}
        <div class="s-cal-nav"><button type="button" class="btn ghost sm" data-mo="-1" ${canPrev ? '' : 'disabled'} aria-label="${L('Previous month', 'Bulan sebelum')}">${icon('left', 'sm')}</button><button type="button" class="btn ghost sm" data-mo="1" aria-label="${L('Next month', 'Bulan seterusnya')}">${icon('right', 'sm')}</button></div>
        <div class="s-cal-ms${two ? ' two' : ''}">${calMonth(y, m, busy, maxCo)}${two ? calMonth(m2.getFullYear(), m2.getMonth(), busy, maxCo) : ''}</div>
        <div class="s-legend tiny muted"><span><i class="lg-we"></i>${L('Fri & Sat nights', 'Malam Jumaat & Sabtu')} ${SH.rm(rate().we)}</span><span><i class="lg-wd"></i>${L('Other nights', 'Malam lain')} ${SH.rm(rate().wd)}</span>${hasCustom() ? `<span><i class="lg-cu"></i>${L('Special date price', 'Harga tarikh khas')}</span>` : ''}<span><i class="lg-sel"></i>${L('Selected', 'Dipilih')}</span>${AV.live ? `<span><i class="lg-free"></i>${L('Available', 'Kosong')}</span><span><i class="lg-busy"></i>${L('Booked', 'Sudah ditempah')}</span>` : `<span><i class="lg-unk"></i>${L('Availability to be confirmed by host', 'Kekosongan akan disahkan host')}</span>`}<span><i class="lg-past"></i>${L('Past date', 'Tarikh lepas')}</span></div>
        ${S.ci ? `<button type="button" class="btn ghost sm" data-clear style="margin-top:8px">${icon('x', 'sm')}${L('Clear dates', 'Padam tarikh')}</button>` : ''}
      </div>
      <aside class="s-card s-sum" id="sSum" aria-live="polite">
        <div class="eyebrow">${esc(fullName())}</div>
        <div class="s-sum-dates"><div><span class="tiny muted">${L('Check-in', 'Daftar masuk')}</span><b>${S.ci ? SH.fmtDate(S.ci) : '—'}</b><span class="tiny muted">${L('from', 'dari')} ${SH.fmtTime('15:00')}</span></div><span aria-hidden="true">${icon('right', 'sm')}</span><div><span class="tiny muted">${L('Check-out', 'Daftar keluar')}</span><b>${S.co ? SH.fmtDate(S.co) : '—'}</b><span class="tiny muted">${L('by', 'sebelum')} ${SH.fmtTime('11:00')}</span></div></div>
        <div class="s-guests"><span id="bgL">${icon('users', 'sm')}${L('Guests', 'Tetamu')}</span><div class="s-step" role="group" aria-labelledby="bgL"><button type="button" data-g="-1" aria-label="${L('Fewer guests', 'Kurang tetamu')}" ${S.g <= 1 ? 'disabled' : ''}>−</button><output>${S.g}</output><button type="button" data-g="1" aria-label="${L('More guests', 'Tambah tetamu')}" ${S.g >= Math.max(...UNITS.map((u) => P.units[u].max)) ? 'disabled' : ''}>+</button></div></div>
        <p class="tiny muted">${L('Max', 'Maks')} ${U.max} ${L('guests for this space', 'tetamu untuk ruang ini')}</p>
        ${tooMany ? `<div class="notice warn" style="margin-top:8px">${icon('alert')}<div class="small"><b>${L('Guest count exceeds this space’s capacity.', 'Bilangan tetamu melebihi kapasiti ruang ini.')}</b>${bigger && bigger !== S.unit ? `<button type="button" class="btn sm primary" data-pick="${bigger}" style="margin-top:6px">${L('Switch to', 'Tukar ke')} ${esc(unitName(bigger))} (${L('up to', 'sehingga')} ${P.units[bigger].max})</button>` : ''}</div></div>` : ''}
        ${e && e.code !== 'cap' ? `<div class="notice ${e.code === 'busy' ? 'bad' : 'warn'}" style="margin-top:8px">${icon('alert')}<div class="small">${e.msg}</div></div>` : ''}
        ${q ? `<div class="s-lines">
            ${q.wdN ? `<div><span>${q.wdN} × ${L('weeknight', 'malam biasa')} ${SH.rm(rate().wd)}</span><b>${SH.rm(q.wdN * rate().wd)}</b></div>` : ''}
            ${q.weN ? `<div><span>${q.weN} × ${L('Fri/Sat night', 'malam Jumaat/Sabtu')} ${SH.rm(rate().we)}</span><b>${SH.rm(q.weN * rate().we)}</b></div>` : ''}
            ${q.cuN ? `<div><span>${q.cuN} × ${L('special date night', 'malam tarikh khas')}</span><b>${SH.rm(q.cuSum)}</b></div>` : ''}
            <div class="tot"><span>${L('Estimated stay', 'Anggaran penginapan')} · ${q.n} ${L('night(s)', 'malam')}</span><b data-total>${SH.rm(q.sum)}</b></div>
            <div class="dep"><span>${L('Refundable security deposit (separate)', 'Deposit keselamatan dikembalikan (berasingan)')}</span><b>${SH.rm(q.dep)}</b></div>
          </div><p class="tiny muted">${L('Final rates will be confirmed before payment.', 'Harga akhir akan disahkan sebelum bayaran.')} ${avLine()}</p>`
        : `<div class="s-empty"><b class="amount">${SH.rm(rate().wd)}</b><span class="muted small"> / ${L('night', 'malam')}</span><p class="small muted">${L(`Weekday rate. Fri & Sat nights ${SH.rm(rate().we)}. Pick your dates to see an itemised estimate.`, `Harga hari biasa. Malam Jumaat & Sabtu ${SH.rm(rate().we)}. Pilih tarikh untuk lihat pecahan anggaran.`)}</p></div>`}
        <a class="btn lg block s-wa" href="${waLink(q)}" target="_blank" rel="noopener" data-wa ${tooMany ? 'aria-disabled="true"' : ''}>${SH.waIcon()}${q ? L('Confirm Your Booking with Host', 'Dapatkan Pengesahan Tempahan') : L('Chat with Your Host', 'Chat dengan Host')}</a>
        <p class="tiny muted s-c">${L('Connect directly with your SafeHauss host. No payment is required to check rates.', 'Berhubung terus dengan host SafeHauss. Tiada bayaran diperlukan untuk membuat semakan.')}</p>
        ${airbnb() ? `<div class="s-or"><span>${L('or', 'atau')}</span></div>
        <a class="btn ghost block s-airbnb" href="${airbnb()}" target="_blank" rel="noopener" data-airbnb>${icon('globe', 'sm')}${L('Book on Airbnb', 'Tempah di Airbnb')}</a>
        <p class="tiny muted s-c">${L('Airbnb rates and terms may differ.', 'Harga dan terma Airbnb mungkin berbeza.')}</p>` : ''}
      </aside></div>`;
  }
  const book = () => sec('book', L('Rates & availability', 'Harga & kekosongan'), L('Find Your Dates. Plan Your Stay.', 'Pilih Tarikh, Rancang Penginapan.'), L('Choose your dates and see your estimated rate before confirming your reservation with your host.', 'Pilih tarikh penginapan dan semak anggaran harga sebelum mendapatkan pengesahan tempahan daripada host.'),
    `<div class="s-rates reveal">${UNITS.map((u) => `<div class="s-rate${KK ? ' u-' + u : ''}${S.unit === u ? ' on' : ''}"><div class="small"><b>${esc(unitName(u))}</b><span class="muted"> · ${L('up to', 'sehingga')} ${P.units[u].max} ${L('guests', 'tetamu')}</span></div><div class="s-rate-v"><span><em>${L('Sun–Thu night', 'Malam Ahad–Khamis')}</em><b class="amount">${SH.rm(rate(u).wd)}</b></span><span><em>${L('Fri & Sat night', 'Malam Jumaat & Sabtu')}</em><b class="amount">${SH.rm(rate(u).we)}</b></span></div></div>`).join('')}</div>
    <p class="tiny muted reveal" style="margin:-6px 0 14px">${L('Direct booking rates. Public holiday and festive prices are confirmed by the host.', 'Harga tempahan terus. Harga cuti umum dan musim perayaan disahkan oleh host.')}</p>
    <div id="sBook">${bookBox()}</div>`, 's-book-sec');

  /* 12. book direct: clear terms, all read from SH.FACTS */
  const direct = () => sec('direct', L('Book direct', 'Tempah terus'), L('Book Direct. Know Exactly What to Expect.', 'Tempah Terus. Tahu Apa yang Dijangka.'), L('Clear terms before you pay: no hidden surprises.', 'Terma yang jelas sebelum anda membuat bayaran: tiada kejutan tersembunyi.'),
    `<ul class="s-dir s-terms reveal">${[
      ['check', L('Pay only after confirmation', 'Bayar selepas pengesahan'), L('No payment on this page. Your host confirms your dates and the final price first.', 'Tiada bayaran di laman ini. Host sahkan tarikh dan harga akhir dahulu.')],
      ['clock', L('Check-in & checkout', 'Check-in & checkout'), L(`Check-in from ${ciT()} · checkout by ${coT()}. Early or late on request, subject to availability.`, `Check-in dari ${ciT()} · checkout sebelum ${coT()}. Awal atau lewat atas permintaan, tertakluk kekosongan.`)],
      ['wallet', L(`RM${FP.deposit} refundable deposit`, `Deposit RM${FP.deposit} dipulangkan`), `${L('Shown separately from your stay.', 'Dinyatakan berasingan daripada harga penginapan.')} ${t(refundTxt())}`],
      ['refresh', L('Cancellation', 'Pembatalan'), FP.cancel.ok ? L(`${FP.cancel.days}+ days before check-in: RM${FP.cancel.advance} booking advance refunded. Under ${FP.cancel.days} days: not refunded.`, `${FP.cancel.days} hari atau lebih sebelum check-in: advance RM${FP.cancel.advance} dipulangkan. Kurang ${FP.cancel.days} hari: tidak dipulangkan.`) : L('Terms are confirmed by your host before you pay.', 'Terma disahkan oleh host sebelum anda membuat bayaran.')]
    ].map(([ic, h, d]) => `<li><span class="s-ic">${icon(ic)}</span><div><b>${h}</b><p>${d}</p></div></li>`).join('')}</ul>
    <div class="s-dir-cta reveal"><a class="btn white lg" href="#book" data-cta="book">${icon('calendar')}${L('Check Dates & Rates', 'Semak Tarikh & Harga')}</a><p class="small">${L('Prefer Airbnb? You can book there too; Airbnb rates and terms may differ.', 'Lebih suka Airbnb? Anda juga boleh tempah di sana; harga dan terma Airbnb mungkin berbeza.')}</p></div>`, 's-sec-forest');

  /* 13. how to book + digital guide */
  const how = () => sec('how', L('How to book', 'Cara tempah'), L('Easy Booking. Effortless Stays.', 'Tempahan Mudah. Penginapan Lebih Menyenangkan.'), '',
    `<ol class="s-tl reveal">${[['calendar', L('Find your stay and select your dates', 'Pilih penginapan dan tarikh anda'), L('See the estimate instantly. No payment needed.', 'Lihat anggaran serta-merta. Tiada bayaran diperlukan.')], ['send', L('Get confirmation from your host', 'Terima pengesahan daripada host'), L('Your host confirms availability and the final price on WhatsApp.', 'Host sahkan kekosongan dan harga akhir di WhatsApp.')], ['wallet', L('Complete your reservation', 'Lengkapkan tempahan anda'), L('Pay only after the host confirms your booking.', 'Bayar hanya selepas host mengesahkan tempahan.')], ['list', L('Receive your digital guest guide', 'Terima panduan penginapan digital'), L('Your own link with arrival steps, house guide and nearby places.', 'Pautan sendiri dengan langkah ketibaan, panduan rumah dan tempat berdekatan.')], ['key', L('Check in and enjoy your stay', 'Check-in dan nikmati penginapan'), L(`Self check-in from ${SH.fmtTime('15:00')}, even late at night.`, `Self check-in dari ${SH.fmtTime('15:00')}, walaupun lewat malam.`)]].map(([ic, x, d], i, a) => `<li class="${i === a.length - 1 ? 'last' : ''}"><span class="s-tl-n" aria-hidden="true">${icon(ic)}<em>${i + 1}</em></span><div><span class="s-tl-k">${L('Step', 'Langkah')} ${i + 1}</span><b>${x}</b><p>${d}</p></div></li>`).join('')}</ol>
    <div class="s-guide reveal"><div><div class="eyebrow">${L('Digital guest guide', 'Panduan tetamu digital')}</div><h3>${L('Everything You Need, in Your Pocket.', 'Semua yang Anda Perlukan, dalam Genggaman.')}</h3><p>${L('Once your booking is confirmed, receive a personalised digital guide with stay information, check-in steps and helpful details for your visit.', 'Selepas tempahan disahkan, anda akan menerima pautan panduan digital yang mengandungi maklumat penginapan, langkah check-in dan panduan sepanjang penginapan anda.')}</p><ul class="s-guide-l">${[L('Step-by-step arrival photos', 'Gambar ketibaan langkah demi langkah'), L('House guide, Wi-Fi notes and appliances', 'Panduan rumah dan cara guna peralatan'), L('Nearby food, shops and routes', 'Makanan, kedai dan laluan berdekatan'), L('Checkout checklist', 'Senarai semak checkout')].map((x) => `<li>${icon('check', 'sm')}${x}</li>`).join('')}</ul><p class="tiny muted">${L('Unit access details are shared with confirmed guests only.', 'Butiran akses unit diberikan kepada tetamu yang disahkan sahaja.')}</p></div>
      <div class="s-phone" role="img" aria-label="${L('Sample digital guest guide with demo data', 'Contoh panduan tetamu digital dengan data demo')}"><div class="s-phone-s" aria-hidden="true">
        <div class="s-ph-bar"><span>9:41</span><i></i><span>5G</span></div>
        <div class="s-ph-top"><img src="assets/brand/safehauss-logo.png" alt="" width="70" height="22"><span>${L('Demo', 'Demo')}</span></div>
        <div class="s-ph-hi">${L('Welcome, Demo Guest', 'Selamat datang, Tetamu Demo')}</div>
        <div class="s-ph-stay"><div class="s-ph-row"><b>${esc(KK ? 'SafeHauss Sutera Bay' : 'SafeHauss Kajang 2')}</b><span class="s-ph-ok">${icon('check', 'sm')}${L('Confirmed', 'Disahkan')}</span></div><div class="s-ph-dates"><span><small>${L('Check-in', 'Masuk')}</small>${L('Fri 12 Jun', 'Jum 12 Jun')}</span>${icon('right', 'sm')}<span><small>${L('Check-out', 'Keluar')}</small>${L('Sun 14 Jun', 'Ahd 14 Jun')}</span></div><div class="s-ph-meta">2 ${L('nights', 'malam')} · 2 ${L('guests', 'tetamu')} · ${L('from', 'dari')} ${SH.fmtTime('15:00')}</div></div>
        <div class="s-ph-grid">${[['list', L('Check-in steps', 'Langkah check-in'), 'f'], ['home', L('House guide', 'Panduan rumah'), 'o'], ['map', L('Nearby', 'Berdekatan'), 'g'], ['clock', L('Checkout', 'Checkout'), 'e']].map(([ic, x, c]) => `<span class="s-ph-t ${c}">${icon(ic, 'sm')}${x}</span>`).join('')}</div>
        <div class="s-ph-lock">${icon('lock', 'sm')}<span>${L('Access instructions locked until approved', 'Arahan akses dikunci sehingga diluluskan')}</span></div>
        <div class="s-ph-nav">${['home', 'calendar', 'map', 'send'].map((ic, i) => `<span class="${i ? '' : 'on'}">${icon(ic, 'sm')}</span>`).join('')}</div>
      </div></div></div>`);

  /* 14. FAQ + house rules */
  const faq = () => {
    const all = FAQ(), hit = faqHits();
    return sec('faq', 'FAQ', L('A Few Things You Might Want to Know.', 'Ada Soalan Sebelum Menginap?'), L('Helpful answers so you can plan and book with confidence.', 'Jawapan kepada soalan lazim supaya anda boleh membuat tempahan dengan lebih yakin.'),
      `<div class="s-faq-g"><div class="s-faq-main"><label class="s-search reveal">${icon('search', 'sm')}<span class="sr-only">${L('Search questions', 'Cari soalan')}</span><input type="search" id="faqQ" placeholder="${L('Search, e.g. parking, pool, deposit', 'Cari, cth. parking, kolam, deposit')}" value="${esc(S.q)}" autocomplete="off"></label>
      <div class="s-fcats reveal" role="group" aria-label="${L('Question categories', 'Kategori soalan')}">${FCAT().map(([k, l, ic]) => `<button type="button" data-fc="${k}" aria-pressed="${S.fc === k}">${icon(ic, 'sm')}${l}<span>${k === 'all' ? all.length : all.filter((x) => FQ[x[0]][1] === k).length}</span></button>`).join('')}</div>
      <div class="s-faq" id="faqList">${faqList(hit)}</div></div>${faqSide()}</div>
      <div class="s-rules reveal" id="rules"><h3 class="s-h3">${L('A Comfortable Stay for Everyone', 'Penginapan Selesa untuk Semua')}</h3><p class="small muted">${L('Thank you for respecting our spaces, facilities and residential community.', 'Terima kasih kerana menghormati ruang, kemudahan dan komuniti kediaman kami.')}</p><ul>${P.rules.slice(0, 8).map((r) => `<li class="r-${/nosmoke|ban|paw|party/.test(r.ic) ? 'no' : /alert|users|clock/.test(r.ic) ? 'warn' : 'ok'}"><span class="s-r-ic">${icon(r.ic, 'sm')}</span>${t(r)}</li>`).join('')}</ul></div>`);
  };
  const faqSide = () => {
    const maxTxt = KK ? `R1 ${F.kk.max.room1} · R2 ${F.kk.max.room2} · ${L('Entire', 'Seluruh')} ${F.kk.max.entire}` : `${F.kj.maxGuests} ${L('guests', 'tetamu')}`;
    const rows = [['key', L('Check-in', 'Check-in'), L('from', 'dari') + ' ' + ciT()], ['clock', L('Checkout', 'Checkout'), L('by', 'sebelum') + ' ' + coT()], ['users', L('Max guests', 'Maks tetamu'), maxTxt], ['wallet', L('Deposit', 'Deposit'), `RM${FP.deposit} · ${L('refundable', 'dipulangkan')}`], ['car', L('Parking', 'Parking'), KK ? L('Paid building parking', 'Parking bangunan berbayar') : L('1 free covered bay', '1 petak berbumbung percuma')]];
    return `<aside class="s-faq-side reveal" aria-label="${L('Quick information', 'Maklumat ringkas')}"><div class="s-faq-pic">${img(COPY.hero[0], '', '(max-width:900px) 92vw, 340px')}</div>
      <dl class="s-faq-kv">${rows.map(([ic, k, v]) => `<div><dt>${icon(ic, 'sm')}${k}</dt><dd>${v}</dd></div>`).join('')}</dl>
      <div class="s-faq-help"><b>${L('Still have a question?', 'Masih ada soalan?')}</b><p>${L('Contact your SafeHauss host directly.', 'Hubungi host SafeHauss secara terus.')}</p><a class="btn s-wa block" href="${waLink(null)}" target="_blank" rel="noopener" data-wa>${SH.waIcon('sm')}${L('Chat with Host', 'Chat dengan Host')}</a></div></aside>`;
  };
  const faqHits = () => { const qq = S.q.trim().toLowerCase(), N = FNOTE(); return FAQ().map(([k, q, a]) => ({ k, q: t(q), a: t(a), n: N[k] ? t(N[k]) : '' })).filter((x) => (S.fc === 'all' || FQ[x.k][1] === S.fc) && (!qq || (x.q + ' ' + x.a).toLowerCase().includes(qq))); };
  const faqList = (hit) => hit.length ? hit.map((x) => `<details class="s-fq c-${FQ[x.k][1]}"><summary><span class="s-fq-ic" aria-hidden="true">${icon(FQ[x.k][0], 'sm')}</span><span class="s-fq-q">${esc(x.q)}</span>${icon('chevron', 'sm')}</summary><div class="s-fq-a"><p>${emph(x.a)}</p>${x.n ? `<p class="s-fq-note">${icon('alert', 'sm')}<span><b>${L('Important', 'Penting')}:</b> ${esc(x.n)}</span></p>` : ''}</div></details>`).join('') : `<p class="muted small">${L('No matching question.', 'Tiada soalan yang sepadan.')} <a href="${waLink(null)}" target="_blank" rel="noopener" data-wa>${L('Ask the host on WhatsApp', 'Tanya host di WhatsApp')} ›</a></p>`;

  /* 15–16. final CTA + footer */
  const final = () => `<section class="s-final" aria-labelledby="final-h"><div class="s-final-bg">${img(COPY.hero[0], '', '100vw')}</div><div class="s-wrap"><div class="s-final-card reveal">
    <div class="eyebrow">${L('Book direct with SafeHauss', 'Tempah terus dengan SafeHauss')}</div>
    <h2 id="final-h">${mark(t(COPY.finalH), t(COPY.finalHl))}</h2><p>${t(COPY.finalP)}</p>
    <p class="s-final-p"><span class="s-final-price">${t(COPY.priceLbl)} <b>${SH.rm(fromPrice())}</b>/${L('night', 'malam')}</span><span>${rateBasis()}</span></p>
    <ul class="s-final-t">${[['wallet', L('Clear direct rates', 'Harga terus yang jelas')], ['key', L('Self check-in', 'Self check-in')], ['send', L('Host on WhatsApp', 'Host di WhatsApp')]].map(([ic, x]) => `<li>${icon(ic, 'sm')}${x}</li>`).join('')}</ul>
    <div class="s-btns"><a class="btn white lg" href="#book" data-cta="book">${icon('calendar')}${t(COPY.finalCta)}</a><a class="btn lg s-wa" href="${waLink(null)}" target="_blank" rel="noopener" data-wa>${SH.waIcon()}${L('Chat with Your Host', 'Chat dengan Host')}</a></div><p class="s-final-n">${L('No payment is required to check availability.', 'Tiada bayaran diperlukan untuk menyemak kekosongan.')}</p></div></div></section>`;
  const foot = () => `<footer class="s-foot"><div class="s-wrap s-foot-g">
    <div><span class="s-foot-logo"><img src="assets/brand/safehauss-logo.png" alt="SafeHauss" width="96" height="30"></span><p class="small">${L('Stay Well. Travel Better.', 'Menginap Selesa. Perjalanan Lebih Bermakna.')}</p></div>
    <div><b>${L('Our homes', 'Penginapan kami')}</b><a href="kk.html">SafeHauss Sutera Bay, Kota Kinabalu</a><a href="kajang2.html">SafeHauss Kajang 2 @ Canopy Hills</a></div>
    <div><b>${L('Contact', 'Hubungi')}</b><a href="${waLink(null)}" target="_blank" rel="noopener" data-wa>WhatsApp +60 17-769 9017</a><a href="${P.maps}" target="_blank" rel="noopener">${L('Location on Google Maps', 'Lokasi di Google Maps')}</a><a href="${P.youtube}" target="_blank" rel="noopener">YouTube @safehauss.101</a><button type="button" class="s-lnk" data-share>${L('Share this page', 'Kongsi laman ini')}</button></div>
    <div><b>${L('Good to know', 'Perlu tahu')}</b><a href="#faq">${L('FAQ & payment terms', 'FAQ & terma bayaran')}</a><a href="#rules">${L('House rules', 'Peraturan rumah')}</a><a href="#direct">${L('Book direct', 'Tempah terus')}</a></div>
  </div><p class="tiny muted s-wrap s-foot-n">© SafeHauss · ${L('Prices shown are direct booking rates and may change; the host confirms your final price before payment. Availability is subject to host confirmation.', 'Harga yang ditunjuk ialah harga tempahan terus dan boleh berubah; host sahkan harga akhir sebelum bayaran. Kekosongan tertakluk kepada pengesahan host.')}</p></footer>`;

  const bar = () => { const q = quote(); return `<div class="s-bar" id="sBar" role="region" aria-label="${L('Booking', 'Tempahan')}"><div class="s-bar-t"><b class="amount">${q ? SH.rm(q.sum) : SH.rm(rate().wd)}</b><span class="tiny muted">${q ? ` · ${q.n} ${L('night(s)', 'malam')}` : ` /${L('night', 'malam')}`}</span><div class="tiny muted">${q ? `${SH.fmtDate(S.ci, { wd: false })} – ${SH.fmtDate(S.co, { wd: false })}` : esc(KK ? fullName() : L('Entire apartment · direct rate', 'Seluruh apartment · harga terus'))}</div></div>${q ? `<a class="btn s-wa" href="${waLink(q)}" target="_blank" rel="noopener" data-wa>${SH.waIcon('sm')}${L('Confirm with Host', 'Sahkan dengan Host')}</a>` : `<span class="s-bar-a"><a class="btn s-wa s-bar-wa" href="${waLink(null)}" target="_blank" rel="noopener" data-wa aria-label="${L('Chat with Host on WhatsApp', 'Chat dengan Host di WhatsApp')}">${SH.waIcon('sm')}</a><a class="btn primary" href="#book" data-cta="book">${L('Check Dates', 'Semak Tarikh')}</a></span>`}</div>`; };

  /* ---------------- render ---------------- */
  const app = $('#app');
  const META = {
    kk: [B('SafeHauss Sutera Bay KK | Your Cozy Stay in Kota Kinabalu', 'SafeHauss Sutera Bay KK | Penginapan Selesa di Kota Kinabalu'), B('Studio, family suite or entire residence in Kota Kinabalu. Direct rates from RM120/night; check dates and rates.', 'Studio, family suite atau seluruh rumah di Kota Kinabalu. Harga terus dari RM120/malam; semak tarikh dan harga.')],
    kj: [B('SafeHauss Kajang 2 | Family Apartment at Canopy Hills', 'SafeHauss Kajang 2 | Apartment Keluarga di Canopy Hills'), B('Comfortable family apartment with pool access, playground and one parking space. Direct rates from RM170/night.', 'Apartment keluarga yang selesa dengan kolam renang, taman permainan dan satu parking. Harga terus dari RM170/malam.')]
  }[PROP];
  function render() {
    const y = window.scrollY;
    app.innerHTML = nav() + `<main id="main">${hero()}${quick()}${trust()}${spaces()}${plan()}${why()}${amen()}${gallery()}${trip()}${where()}${direct()}${book()}${how()}${faq()}${final()}</main>` + foot() + bar();
    document.documentElement.lang = SH.lang === 'ms' ? 'ms' : 'en';
    document.title = t(META[0]);
    const md = document.querySelector('meta[name="description"]'); if (md) md.content = t(META[1]);
    window.scrollTo(0, y); reveal(); heroSlider();
  }
  /* partial refreshes keep focus where it is */
  const refreshQuick = () => { const o = $('#qOut'); if (o) o.innerHTML = quickOut(); const g = $('#qG'); if (g) g.textContent = S.g; const ci = $('#qCi'), co = $('#qCo'), qu = $('#qUnit'); if (ci && ci.value !== (S.ci || '')) ci.value = S.ci || ''; if (co) { co.min = S.ci ? SH.addIso(S.ci, 1) : SH.addIso(today, 1); if (co.value !== (S.co || '')) co.value = S.co || ''; } if (qu) qu.value = S.unit; };
  const reBook = () => { const b = $('#sBook'); if (b) b.innerHTML = bookBox(); const bb = $('#sBar'); if (bb) { const on = bb.classList.contains('on'); bb.outerHTML = bar(); $('#sBar').classList.toggle('on', on); } refreshQuick(); $$('.s-gsize output').forEach((o) => o.textContent = S.g); };
  const reSec = (id, fn) => { const s = $('#' + id); if (!s) return; s.outerHTML = fn(); $('#' + id).querySelectorAll('.reveal').forEach((e) => e.classList.add('in')); };
  const go = (id) => { const el = $('#' + id); if (el) { el.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); } };
  const syncUrl = () => { if (!KK) return; try { const u = new URL(location.href); u.searchParams.set('unit', S.unit); history.replaceState(null, '', u.pathname + u.search + u.hash); } catch (e) { /* ignore */ } };
  const keepMonth = () => { if (S.ci) { const d = SH.parse(S.ci); S.mo = [d.getFullYear(), d.getMonth()]; } };

  function pick(u) {
    if (!UNITS.includes(u)) return;
    const changed = S.unit !== u; S.unit = u;
    if (S.ci && S.co && check() && check().code === 'busy') { S.co = null; }
    if (KK) { reSec('spaces', spaces); reSec('plan', plan); }
    reBook(); $$('.s-rate').forEach((e, i) => e.classList.toggle('on', UNITS[i] === u));
    if (changed) { syncUrl(); track('select_room', { unit: u }); }
  }
  function setGuests(d) {
    const max = Math.max(...UNITS.map((u) => P.units[u].max));
    S.g = Math.min(max, Math.max(1, S.g + d));
    if (KK) reSec('spaces', spaces);
    reBook();
  }
  function afterDates() { keepMonth(); reBook(); const q = quote(); if (q) { track('select_date', { nights: q.n }); track('view_price', { unit: S.unit, total: q.sum }); } }

  /* one delegated listener: survives partial re-renders */
  document.addEventListener('click', (e) => {
    const el = e.target.closest('button, a, [data-zone]'); if (!el || !app.contains(el) && !el.closest('.s-bar')) return;
    const d = el.dataset;
    if (d.lang) { SH.setLang(d.lang); render(); return; }
    if (d.pic) { const i = photos.findIndex((x) => x.p === d.pic); if (i >= 0) openLb(photos, i, el); else openLb([{ p: d.pic, cap: '' }], 0, el); return; }
    if (d.allpics !== undefined) { S.galAll = true; reSec('gallery', gallery); go('gallery'); return; }
    if (d.galall !== undefined) { S.galAll = !S.galAll; reSec('gallery', gallery); if (S.galAll) { const f = $('#sGalAll button'); f && f.focus(); track('view_gallery', { all: true }); } else go('gallery'); return; }
    if (d.gi) { openLb(shown(), +d.gi, el); return; }
    if (d.tab) { S.tab = d.tab; reSec('gallery', gallery); return; }
    if (d.uf) { S.uf = d.uf; S.tab = 'all'; reSec('gallery', gallery); return; }
    if (d.ufOpen) { S.uf = d.ufOpen === 'entire' ? 'all' : d.ufOpen; S.tab = 'all'; S.galAll = true; reSec('gallery', gallery); go('gallery'); return; }
    if (d.plan) { pick(d.plan); go('plan'); return; }
    if (d.zone) { const l = (ZONES[d.zone] || []).map(byName); if (l.length) openLb(l, 0, el); return; }
    if (d.planbig !== undefined) { SH.sheet(fullName(), `<div class="plan-big">${SH.plan(S.unit)}</div>${SH.planNote(S.unit)}<p class="tiny muted" style="margin-top:8px">${L('Pinch to zoom on your phone. Not to scale.', 'Cubit untuk zum di telefon. Bukan ikut skala.')}</p>`, { wide: true }); return; }
    if (d.pick) { pick(d.pick); if (d.go) go(d.go); return; }
    if (d.go) { go(d.go); return; }
    if (d.cta === 'book') { if (el.tagName === 'A') e.preventDefault(); go('book'); return; }
    if (d.g) { setGuests(+d.g); return; }
    if (d.fc) { S.fc = d.fc; $$('[data-fc]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.fc === S.fc))); $('#faqList').innerHTML = faqList(faqHits()); return; }
    if (d.near) { S.near = Math.max(0, +d.near); const card = el.classList.contains('s-near-card'); reSec('where', where); if (card) setTimeout(() => go('sExplore'), 30); return; }
    if (d.map !== undefined) { $('#sMap').innerHTML = `<iframe title="${L('Map of the building', 'Peta bangunan')}" src="https://maps.google.com/maps?q=${encodeURIComponent(COPY.mapQ)}&z=15&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe>`; return; }
    if (d.play) { playVid(d.play); return; }
    if (d.tour) { e.preventDefault(); go('tour'); setTimeout(() => playVid(d.tour), 500); return; }
    if (d.hs) { slide(+d.hs); return; }
    if (d.mo) { const m = new Date(S.mo[0], S.mo[1] + +d.mo, 1); S.mo = [m.getFullYear(), m.getMonth()]; reBook(); return; }
    if (d.day) { const iso = d.day; if (!S.ci || S.co) { S.ci = iso; S.co = null; } else if (iso > S.ci) S.co = iso; else S.ci = iso; reBook(); if (S.co) { afterDates(); if (window.innerWidth < 900) setTimeout(() => { const s = $('#sSum'); s && s.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 60); } const b = $(`[data-day="${iso}"]`); b && b.focus(); return; }
    if (d.clear !== undefined) { S.ci = S.co = null; reBook(); return; }
    if (d.retry !== undefined) { AV.loading = true; reBook(); loadAvail(); return; }
    if (d.share !== undefined) { const url = location.href.split('#')[0]; (async () => { try { if (navigator.share) await navigator.share({ title: P.name, url }); else SH.copy(url); } catch (x) { /* closed */ } })(); return; }
    if (d.wa !== undefined) { if (el.getAttribute('aria-disabled') === 'true') { e.preventDefault(); SH.toast(L('Choose a bigger space or fewer guests first', 'Pilih ruang lebih besar atau kurangkan tetamu dulu')); return; } track('click_whatsapp', { unit: S.unit, has_dates: !!quote() }); return; }
    if (d.airbnb !== undefined) { track('click_airbnb', { unit: S.unit }); return; }
    if (el.tagName === 'A' && (el.getAttribute('href') || '').startsWith('#') && el.getAttribute('href').length > 1) { e.preventDefault(); go(el.getAttribute('href').slice(1)); }
  });
  document.addEventListener('keydown', (e) => { const z = e.target.closest && e.target.closest('rect[data-zone]'); if (z && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); const l = (ZONES[z.dataset.zone] || []).map(byName); if (l.length) openLb(l, 0, z); } });
  document.addEventListener('change', (e) => {
    const id = e.target.id;
    if (id === 'qUnit') { pick(e.target.value); return; }
    if (id === 'qCi') { S.ci = e.target.value || null; if (S.co && S.ci && S.co <= S.ci) S.co = null; afterDates(); return; }
    if (id === 'qCo') { S.co = e.target.value || null; afterDates(); }
  });
  document.addEventListener('input', (e) => { if (e.target.id === 'faqQ') { S.q = e.target.value; $('#faqList').innerHTML = faqList(faqHits()); } });

  function playVid(id) {
    const f = $(`[data-vid="${id}"]`); if (!f) return;
    const v = P.videos.find((x) => x.id === id);
    f.querySelector('.s-vid-th') && (f.querySelector('.s-vid-th').outerHTML = `<div class="s-vid-frame${v && v.short ? ' short' : ''}"><iframe src="https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0" title="${esc(t(v ? v.t : ''))}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe></div>`);
    track('play_room_tour', { video: id });
  }
  /* hero slider (no autoplay) */
  function heroSlider() { const s = $('#sHs'); if (!s) return; s.addEventListener('scroll', () => { const i = Math.round(s.scrollLeft / Math.max(1, s.clientWidth)); const n = $('#sHsN'); if (n) n.textContent = `${i + 1} / ${s.children.length}`; }, { passive: true }); s.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight') { e.preventDefault(); slide(1); } if (e.key === 'ArrowLeft') { e.preventDefault(); slide(-1); } }); }
  function slide(d) { const s = $('#sHs'); if (!s) return; s.scrollBy({ left: d * s.clientWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }

  let io;
  function reveal() {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) { $$('.reveal').forEach((e) => e.classList.add('in')); return; }
    io && io.disconnect();
    io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -6% 0px' });
    $$('.reveal:not(.in)').forEach((e) => io.observe(e));
  }
  const inView = (sel) => { const e = $(sel); if (!e) return false; const r = e.getBoundingClientRect(); return r.top < innerHeight && r.bottom > 0; };
  window.addEventListener('scroll', () => {
    const top = $('#sTop'); if (top) top.classList.toggle('scrolled', window.scrollY > 10);
    const bar = $('#sBar'), cta = $('.s-hero-cta'); if (!bar) return;
    const past = cta ? cta.getBoundingClientRect().bottom < 0 : window.scrollY > 500;
    bar.classList.toggle('on', past && !inView('#book') && !inView('.s-final') && !inView('.s-foot') && !inView('#quick'));
  }, { passive: true });
  let rz, lastW = window.innerWidth; window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if ((lastW >= 900) !== (window.innerWidth >= 900)) reBook(); lastW = window.innerWidth; }, 200); });

  async function loadAvail() {
    AV.err = false;
    try {
      if (!SH.api || !SH.api.live()) { AV.live = false; }
      else {
        const r = await SH.api.call('public.avail', { prop: PROP });
        if (!r || typeof r.busy !== 'object') throw new Error('bad response');
        Object.assign(AV, { busy: r.busy || {}, rates: r.rates, deposit: r.deposit, dateRates: r.dateRates && typeof r.dateRates === 'object' ? r.dateRates : null, live: true });
      }
    } catch (e) { AV.live = false; AV.err = true; AV.busy = {}; }
    AV.loading = false;
    const h = $('[data-from]'); if (h) h.textContent = SH.rm(fromPrice());
    reBook(); if (KK) reSec('spaces', spaces);
  }

  render();
  if (location.hash.length > 1) requestAnimationFrame(() => { const el = document.getElementById(location.hash.slice(1)); el && el.scrollIntoView(); });
  track('view_property', { unit: KK ? S.unit : 'kj' });
  loadAvail();
})();
