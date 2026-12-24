/* =========================================================
   SafeHauss Journey V7 — PUBLIC master data (Phase 1 demo)
   ---------------------------------------------------------
   SECURITY: This file is public. It deliberately contains NO
   mailbox PINs, door codes, Wi-Fi passwords, exact unit numbers,
   private parking bay numbers, visitor passes or bank details.
   Those are modelled as PROTECTED fields (see PROTECTED_FIELDS)
   and will live server-side in Phase 2 only.
   ========================================================= */
const SH = window.SH = window.SH || {};

SH.LOCKED = { en: 'Access instructions locked until approved', ms: 'Arahan akses dikunci sehingga diluluskan' };

SH.PROTECTED_FIELDS = [
  { key: 'unit_number', en: 'Exact unit number', ms: 'Nombor unit sebenar' },
  { key: 'mailbox_id', en: 'Mailbox label / ID', ms: 'Label / ID peti surat' },
  { key: 'mailbox_pin', en: 'Mailbox PIN (latest official check-in PDF prevails)', ms: 'PIN peti surat (PDF check-in rasmi terkini diutamakan)' },
  { key: 'door_pin', en: 'Smart door PIN', ms: 'PIN pintu pintar' },
  { key: 'parking_bay', en: 'Resident parking bay number', ms: 'Nombor petak parking resident' },
  { key: 'wifi_password', en: 'Wi-Fi password', ms: 'Kata laluan Wi-Fi' },
  { key: 'visitor_qr', en: 'Management visitor QR pass', ms: 'QR visitor pass pengurusan' }
];

/* ---------------- Properties ---------------- */
/* ================================================================
   SH.FACTS — the ONE place for operational facts (owner-confirmed 22 Dec 2026).
   Sales pages, FAQ, booking calculator, guest app and host app all read from here.
   ok: true  = confirmed by the owner → may be shown as fact.
   ok: false = NOT confirmed → never shown as fact; pages say "confirmed by host".
   ================================================================ */
SH.FACTS = {
  checkIn: { t: '15:00', label: '3:00 PM' },
  checkOut: { t: '11:00', label: '11:00 AM' },
  /* early check-in / late checkout: on request, subject to availability; no standard fee yet */
  earlyLate: { ok: true, fee: null, feeOk: false },
  /* public holiday / festive prices: confirmed by host per date (see SH.DATE_RATES) */
  holidayRates: { ok: false },
  /* opening hours of shops and nearby places are NOT verified → shown as "subject to premises' hours" */
  shopHoursOk: false,
  /* verified guest reviews only — none published yet */
  reviews: [],
  kj: {
    maxGuests: 5,
    beds: { en: 'Master: 1 queen · Bedroom 2: 1 single + 1 pull-out single · extra mattress for the 5th guest', ms: 'Bilik utama: 1 queen · Bilik 2: 1 single + 1 pull-out single · tilam tambahan untuk tetamu ke-5' },
    deposit: 100,
    refundDays: 3, refundOk: true, // calendar days after checkout & inspection
    /* direct booking: the RM100 booking advance (NOT the security deposit) */
    cancel: { ok: true, days: 7, advance: 100 },
    pool: { ok: true, where: 'Level 6', hours: '7:00 AM – 10:00 PM' },
    playground: { ok: true, where: 'Level 6', hours: '7:00 AM – 10:00 PM' },
    gym: { where: 'Level 6', hoursOk: false },
    surau: { where: 'Level 6', hoursOk: false },
    skyGarden: { where: 'Level 27', hoursOk: false, note: { en: 'Subject to building access', ms: 'Tertakluk akses bangunan' } },
    parking: { resident: 'Level 5', visitor: 'Level 1', freeBays: 1 }
  },
  kk: {
    max: { room1: 3, room2: 4, entire: 7 },
    deposit: 100,
    refundDays: 3, refundOk: false, // internal window only — exact refund period not yet confirmed by the owner
    cancel: { ok: false },
    pool: { ok: true, src: 'guest guide', where: 'Level 5', hours: { en: '9:00 AM – 9:00 PM · closed Monday', ms: '9:00 pagi – 9:00 malam · tutup Isnin' }, note: { en: 'Subject to building management', ms: 'Tertakluk kepada pengurusan bangunan' } },
    wifi: { where: 'Level 10', inUnit: false },
    parking: { paid: true, freeBays: 0 }
  }
};
SH.SHOP_HOURS_NOTE = { en: 'Subject to the premises’ opening hours', ms: 'Tertakluk kepada waktu operasi premis' };

/* Custom date prices (public holidays, festive season, school holidays).
   Empty = normal weekday/weekend rates. Add only prices the owner has confirmed, e.g.
   kj: { '2027-02-06': { kj: 220 } }   kk: { '2027-03-20': { room1: 160, entire: 380 } }
   The live API may also send dateRates (Settings → dateRates). */
SH.DATE_RATES = { kj: {}, kk: {} };
/* nightly rate for one date: a custom date price wins, else Fri/Sat = weekend, else weekday */
SH.rateOn = (prop, unit, iso, base, over) => {
  const o = ((over || SH.DATE_RATES[prop] || {})[iso] || {})[unit];
  if (o > 0) return { v: Number(o), kind: 'custom' };
  const we = SH.isWeekend ? SH.isWeekend(SH.parse(iso)) : [5, 6].includes(new Date(iso + 'T00:00:00').getDay());
  return { v: we ? base.we : base.wd, kind: we ? 'we' : 'wd' };
};

SH.PROPS = {
  kj: {
    id: 'kj', short: 'Kajang 2',
    name: 'SafeHauss Kajang 2 @ Canopy Hills',
    area: { en: 'Residensi Rimbun @ Canopy Hills, Kajang 2, Selangor', ms: 'Residensi Rimbun @ Canopy Hills, Kajang 2, Selangor' },
    tz: 'Asia/Kuala_Lumpur',
    locationPublic: { en: 'Block B · Level 8', ms: 'Blok B · Tingkat 8' },
    maps: 'https://maps.app.goo.gl/BaPhj651rHYHW4ZF8?g_st=ic',
    waze: 'https://waze.com/ul?q=' + encodeURIComponent('Residensi Rimbun Canopy Hills Kajang') + '&navigate=yes',
    hero: 'assets/photos/kj-living.jpg',
    galleryHome: ['kj-living.jpg', 'kj-bedroom.jpg', 'kj-kitchen-counter.jpg', 'kj-pool-wide.jpg', 'kj-playground-wide.jpg', 'kj-skygarden.jpg'],
    address: 'Residensi Rimbun @ Canopy Hills, Kajang 2, Selangor',
    foodOrder: {
      riderNote: { en: 'Please deliver to the LOADING BAY (RESIDENCE), Level 1 (Visitor parking level). Riders cannot go up — I will come down to collect. Please call/message me when you arrive.', ms: 'Sila hantar ke LOADING BAY (RESIDENCE), Tingkat 1 (aras parking Visitor). Rider tidak boleh naik — saya akan turun ambil. Sila call/mesej bila sampai.' }
    },
    dropoff: { en: 'Drop-off: roadside in front of the Residensi Rimbun guardhouse (Canopy Hills), where the red-blue Rapid van stops. Tell security you are a SafeHauss guest, Block B.', ms: 'Turun di: tepi jalan depan pondok guard Residensi Rimbun (Canopy Hills), tempat van Rapid merah-biru berhenti. Maklumkan guard anda tetamu SafeHauss, Blok B.' },
    homeTips: [
      { ic: 'sun', t: { en: 'Aircond', ms: 'Aircond' }, d: { en: 'COOL mode (snowflake). Living 24°C · master 19–21°C. Switch off when you go out.', ms: 'Mod COOL (ikon salji). Ruang tamu 24°C · bilik utama 19–21°C. Matikan bila keluar.' } },
      { ic: 'info', t: { en: 'Room 2 airflow', ms: 'Udara Bilik 2' }, d: { en: 'Room 2 has no aircond — keep its door open for cool air from the living room.', ms: 'Bilik 2 tiada aircond — buka pintu supaya udara sejuk dari ruang tamu masuk.' } },
      { ic: 'cook', t: { en: 'Coway water dispenser', ms: 'Penapis air Coway' }, d: { en: 'Right dial: COLD / AMBIENT → right lever. Left dial: HOT / WARM → press PUSH once → left lever. Keep children away from the hot spout.', ms: 'Pelaras kanan: SEJUK / SUHU BILIK → lever kanan. Pelaras kiri: PANAS / SUAM → tekan PUSH sekali → lever kiri. Jauhkan kanak-kanak dari muncung panas.' } },
      { ic: 'key', t: { en: 'Locking the door', ms: 'Kunci pintu' }, d: { en: 'Close it firmly: auto-lock in 5–10 s. Lift the handle UP for double lock.', ms: 'Tutup rapat: auto lock 5–10 saat. Angkat pemegang ke ATAS untuk double lock.' } },
      { ic: 'bulb', t: { en: 'Water heater', ms: 'Water heater' }, d: { en: 'RIGHT switch outside the bathroom (red light). On 5 minutes before showering; off after use.', ms: 'Suis KANAN di luar bilik air (lampu merah). Hidupkan 5 minit sebelum mandi; matikan selepas guna.' } },
      { ic: 'trash', t: { en: 'Rubbish', ms: 'Sampah' }, d: { en: 'Refuse Room: middle door of three on the residence level (video 04).', ms: 'Refuse Room: pintu tengah antara tiga pintu di aras kediaman (video 04).' } }
    ],
    checkIn: SH.FACTS.checkIn.label, checkOut: SH.FACTS.checkOut.label,
    support: { en: 'WhatsApp host anytime for check-in issues', ms: 'WhatsApp host jika ada masalah check-in' },
    whatsapp: '60177699017',
    youtube: 'https://www.youtube.com/@safehauss.101',
    review: 'https://g.page/r/CVzALs-36EydEAE/review',
    airbnb: 'https://airbnb.com/h/safehauss-canopyhills',
    units: {
      kj: { label: { en: 'Entire apartment (2BR)', ms: 'Apartment penuh (2 bilik)' }, max: SH.FACTS.kj.maxGuests,
        beds: [{ en: 'Master: 1 queen', ms: 'Bilik utama: 1 queen' }, { en: 'Room 2: 1 single + 1 pull-out single', ms: 'Bilik 2: 1 single + 1 pull-out single' }, { en: 'Extra mattress for 5th guest', ms: 'Tilam tambahan untuk tetamu ke-5' }],
        deposit: SH.FACTS.kj.deposit }
    },
    highlights: [
      { ic: 'users', en: 'Max 5 guests (fixed)', ms: 'Maksimum 5 tetamu (tetap)' },
      { ic: 'bath', en: '1 bathroom', ms: '1 bilik air' },
      { ic: 'car', en: '1 free resident bay', ms: '1 parking resident percuma' },
      { ic: 'pool', en: 'Pool · playground', ms: 'Kolam · taman permainan' },
      { ic: 'tv', en: 'Smart TV & Wi-Fi', ms: 'Smart TV & Wi-Fi' },
      { ic: 'cook', en: 'Kitchen, fridge, microwave, water filter', ms: 'Dapur, peti sejuk, microwave, penapis air' }
    ],
    aircond: { en: 'Aircond in master bedroom and living room. Room 2 has no aircond of its own — keep the door open for airflow from the living room.', ms: 'Aircond di bilik utama dan ruang tamu. Bilik 2 tiada aircond sendiri — buka pintu untuk aliran udara dari ruang tamu.' },
    gallery: [
      ['kj-living.jpg', 'Living room & Smart TV', 'Ruang tamu & Smart TV', 'all', 'unit'],
      ['kj-living-sofa.jpg', 'Living room · sofa', 'Ruang tamu · sofa', 'all', 'unit'],
      ['kj-living-sofa-day.jpg', 'Living room in daylight', 'Ruang tamu waktu siang', 'all', 'unit'],
      ['kj-living-tv.jpg', 'Smart TV corner', 'Sudut Smart TV', 'all', 'unit'],
      ['kj-dining.jpg', 'Dining & living', 'Ruang makan & tamu', 'all', 'unit'],
      ['kj-living-dining-tv.jpg', 'From the dining table to the TV', 'Dari meja makan ke TV', 'all', 'unit'],
      ['kj-bedroom.jpg', 'Master bedroom · queen', 'Bilik utama · queen', 'all', 'unit'],
      ['kj-master-bed-1.jpg', 'Master bedroom · bed', 'Bilik utama · katil', 'all', 'unit'],
      ['kj-master-wide.jpg', 'Master bedroom · wide', 'Bilik utama · luas', 'all', 'unit'],
      ['kj-master-vanity.jpg', 'Master bedroom · dressing table', 'Bilik utama · meja solek', 'all', 'unit'],
      ['kj-master-wardrobe.jpg', 'Master bedroom · wardrobe', 'Bilik utama · almari', 'all', 'unit'],
      ['kj-bedroom2-single.jpg', 'Room 2 · single bed', 'Bilik 2 · katil single', 'all', 'unit'],
      ['kj-extra-bed.jpg', 'Extra bed', 'Katil tambahan', 'all', 'unit'],
      ['kj-kitchen.jpg', 'Kitchen', 'Dapur', 'all', 'unit'],
      ['kj-kitchen-dining.jpg', 'Kitchen & dining', 'Dapur & ruang makan', 'all', 'unit'],
      ['kj-kitchen-sink.jpg', 'Kitchen sink & water filter', 'Sinki & penapis air', 'all', 'unit'],
      ['kj-kitchen-view.jpg', 'From the kitchen to the living room', 'Dari dapur ke ruang tamu', 'all', 'unit'],
      ['kj-kitchen-counter.jpg', 'Kitchen counter, dish rack & water filter', 'Kaunter dapur, rak pinggan & penapis air', 'all', 'unit'],
      ['kj-kitchen-wide.jpg', 'Kitchen & dining · evening', 'Dapur & ruang makan · waktu malam', 'all', 'unit'],
      ['kj-kitchen-fridge-view.jpg', 'Fridge, kitchen & living in one view', 'Peti sejuk, dapur & ruang tamu', 'all', 'unit'],
      ['../guide/kj-home-fridge.jpg', 'Fridge', 'Peti sejuk', 'all', 'unit'],
      ['../guide/kj-home-microwave.jpg', 'Microwave', 'Microwave', 'all', 'unit'],
      ['kj-bathroom.jpg', 'Bathroom', 'Bilik air', 'all', 'unit'],
      ['kj-bathroom-2.jpg', 'Bathroom · another view', 'Bilik air · sudut lain', 'all', 'unit'],
      ['kj-bathroom-3.jpg', 'Bathroom · towel rack & door', 'Bilik air · penyidai tuala & pintu', 'all', 'unit'],
      ['../guide/kj-home-iron-dryer.jpg', 'Iron & hair dryer', 'Seterika & pengering rambut', 'all', 'unit'],
      ['kj-pool.jpg', 'Pool · Level 6', 'Kolam · Tingkat 6', 'all', 'fac'],
      ['kj-pool-wide.jpg', 'The full length of the pool', 'Kolam dari hujung ke hujung', 'all', 'fac'],
      ['kj-pool-sky.jpg', 'Pool between the towers', 'Kolam di tengah menara', 'all', 'fac'],
      ['kj-pool-loungers.jpg', 'Pool loungers', 'Kerusi rehat kolam', 'all', 'fac'],
      ['kj-kids-pool.jpg', 'Kids’ pool', 'Kolam kanak-kanak', 'all', 'fac'],
      ['kj-pool-treehouse-view.jpg', 'Pool & treehouse', 'Kolam & rumah pokok', 'all', 'fac'],
      ['kj-playground.jpg', 'Playground · Level 6', 'Taman permainan · Tingkat 6', 'all', 'fac'],
      ['kj-playground-swings.jpg', 'Playground swings', 'Buaian taman permainan', 'all', 'fac'],
      ['kj-playground-wide.jpg', 'Playground, hammock & treehouse', 'Taman permainan, buaian jaring & rumah pokok', 'all', 'fac'],
      ['kj-kids-climber.jpg', 'Rope climber & tunnel', 'Jaring panjat & terowong', 'all', 'fac'],
      ['../guide/kj-fac-pool-shower.jpg', 'Pool-side shower', 'Pancuran tepi kolam', 'all', 'fac'],
      ['kj-kids-play.jpg', 'Kids’ play area', 'Kawasan main kanak-kanak', 'all', 'fac'],
      ['kj-treehouse.jpg', 'Treehouse', 'Rumah pokok', 'all', 'fac'],
      ['kj-skygarden.jpg', 'Sky Garden view', 'Pemandangan Sky Garden', 'all', 'fac'],
      ['kj-skygarden-view.jpg', 'Sky Garden', 'Sky Garden', 'all', 'fac'],
      ['kj-outdoor-seating.jpg', 'Outdoor seating', 'Tempat duduk luar', 'all', 'fac'],
      ['kj-building-entrance.jpg', 'Residensi Rimbun entrance', 'Pintu masuk Residensi Rimbun', 'all', 'bld'],
      ['kj-building-sign.jpg', 'Building sign', 'Papan tanda bangunan', 'all', 'bld'],
      ['kj-entrance-shops.jpg', 'Shops at the ground floor', 'Kedai di tingkat bawah', 'all', 'bld'],
      ['../guide/kj-visitor-l1-in.jpg', 'Visitor parking · L1', 'Parking Visitor · L1', 'all', 'bld'],
      ['../guide/kj-resident-l5.jpg', 'Resident parking · L5', 'Parking Resident · L5', 'all', 'bld'],
      ['../guide/kj-refuse-room.jpg', 'Refuse room guide', 'Panduan bilik sampah', 'all', 'bld'],
      ['kj-near-7eleven.jpg', '7-Eleven', '7-Eleven', 'all', 'near'],
      ['kj-near-familymart.jpg', 'FamilyMart', 'FamilyMart', 'all', 'near'],
      ['kj-near-zus.jpg', 'ZUS Coffee', 'ZUS Coffee', 'all', 'near'],
      ['kj-near-homesfresh.jpg', 'Homes Fresh grocer', 'Pasar raya Homes Fresh', 'all', 'near'],
      ['kj-near-mumin.jpg', 'Mumin', 'Mumin', 'all', 'near'],
      ['kj-near-laundry.jpg', 'WashUpp self-service laundry', 'Dobi layan diri WashUpp', 'all', 'near']
    ],
    facilities: [
      { ic: 'pool', t: { en: 'Swimming pool', ms: 'Kolam renang' }, where: SH.FACTS.kj.pool.where, hours: SH.FACTS.kj.pool.hours, notes: { en: 'Proper swimwear · shower first · children supervised at all times · no running or unsafe diving.', ms: 'Pakaian renang sesuai · mandi dahulu · kanak-kanak diawasi setiap masa · jangan berlari atau terjun.' } },
      { ic: 'kid', t: { en: 'Playground', ms: 'Taman permainan' }, where: SH.FACTS.kj.playground.where, hours: SH.FACTS.kj.playground.hours, notes: { en: 'Children must be supervised by a parent/guardian. No pets.', ms: 'Kanak-kanak mesti diawasi ibu bapa/penjaga. Tiada haiwan.' } },
      { ic: 'moon', t: { en: 'Surau / prayer room', ms: 'Surau' }, where: SH.FACTS.kj.surau.where, hours: { en: 'Hours to be confirmed', ms: 'Waktu belum disahkan' }, notes: { en: 'Please keep it clean. Bring your access card.', ms: 'Sila jaga kebersihan. Bawa kad akses.' } },
      { ic: 'sun', t: { en: 'Sky Garden', ms: 'Sky Garden' }, where: 'Level 27', hours: { en: 'Subject to building access', ms: 'Tertakluk akses bangunan' }, notes: { en: 'Access subject to management policy.', ms: 'Akses tertakluk polisi pengurusan.' } }
    ],
    facRoute: [
      { n: 'F1', img: 'assets/guide/kj-fac-1-lobby.jpg', t: { en: 'Out of the lift at Level 6 (L6 sign)', ms: 'Keluar lif di Tingkat 6 (papan L6)' } },
      { n: 'F2', img: 'assets/guide/kj-fac-2-left.jpg', t: { en: 'From the lift lobby: turn LEFT', ms: 'Dari lobi lif: belok KIRI' } },
      { n: 'F3', img: 'assets/guide/kj-fac-3-left.jpg', t: { en: 'At the corridor: turn LEFT', ms: 'Di koridor: belok KIRI' } },
      { n: 'F4', img: 'assets/guide/kj-fac-4-straight.jpg', t: { en: 'Walk STRAIGHT down the corridor', ms: 'Jalan TERUS sepanjang koridor' } },
      { n: 'F5', img: 'assets/guide/kj-fac-5-straight.jpg', t: { en: 'Keep going straight to the end', ms: 'Terus lurus sampai hujung' } },
      { n: 'F6', img: 'assets/guide/kj-fac-6-pool-door.jpg', t: { en: 'Glass doors out to the pool & playground', ms: 'Pintu kaca keluar ke kolam & taman permainan' } }
    ],
    facExtra: [
      { n: 'A', img: 'assets/guide/kj-fac-pool-shower.jpg', t: { en: 'Pool-side shower: rinse before swimming', ms: 'Pancuran tepi kolam: bilas badan sebelum mandi kolam' } },
      { n: 'B', img: 'assets/guide/kj-fac-play-shower.jpg', t: { en: 'Shower next to the playground', ms: 'Pancuran sebelah taman permainan' } },
      { n: 'C', img: 'assets/guide/kj-fac-toilet.jpg', t: { en: 'Level 6 toilets & changing area', ms: 'Tandas & bilik salin Tingkat 6' } },
      { n: 'D', img: 'assets/guide/kj-fac-surau-stairs.jpg', t: { en: 'Stairs up to the Surau & Ping Pong area', ms: 'Tangga naik ke Surau & ruang Ping Pong' } }
    ],
    facilityNote: { en: 'Always bring your access card. Hours and access follow building-management notices.', ms: 'Bawa kad akses setiap kali. Waktu dan akses tertakluk notis pengurusan bangunan.' },
    wifi: { network: 'AdrielAyra', en: 'Password is shared privately once your check-in is approved (or scan the Wi-Fi QR at the unit entrance).', ms: 'Kata laluan dikongsi secara peribadi selepas check-in diluluskan (atau imbas QR Wi-Fi di pintu masuk unit).' },
    parking: {
      type: 'resident',
      summary: { en: '1 complimentary resident parking bay on Level 5 (bay number shared after approval).', ms: '1 petak parking resident percuma di Tingkat 5 (nombor petak dikongsi selepas kelulusan).' },
      points: [
        { en: 'First arrival by car: show the Visitor QR (your host sends it on WhatsApp) at the guardhouse, Visitor lane.', ms: 'Ketibaan pertama dengan kereta: tunjuk Visitor QR (host hantar melalui WhatsApp) di pondok guard, lorong Visitor.' },
        { en: 'Visitor parking (check-in and overnight extra car): Only use bays marked VISITOR, in the Block B area (the wall and pillar signs show B or A). Skip any VISITOR bay that has a RESERVED sign above it.', ms: 'Parking Visitor (masa check-in dan kereta tambahan overnight): Guna petak bertanda VISITOR sahaja, di kawasan Blok B (papan di dinding dan tiang tunjuk B atau A). Elak petak VISITOR yang ada papan RESERVED di atasnya.' },
        { en: 'Visitor Level 1 is for temporary parking only while collecting the access card — not overnight.', ms: 'Visitor Tingkat 1 untuk parking sementara semasa ambil kad akses sahaja — bukan overnight.' },
        { en: 'Extra car? Tell your host at least 3 days before arrival. Your host registers the overnight Visitor parking for you — you do not need to go to management.', ms: 'Kereta tambahan? Maklumkan host sekurang-kurangnya 3 hari sebelum tiba. Host akan daftarkan parking Visitor overnight untuk anda — anda tidak perlu ke pengurusan.' },
        { en: 'Driving out from any parking level: follow the direction of the EXIT signs.', ms: 'Keluar dari mana-mana tingkat parking: ikut arah papan EXIT.' },
        { en: 'Save the Visitor QR from WhatsApp and this guide — signal can be weak in the car park and lift.', ms: 'Simpan Visitor QR dari WhatsApp dan panduan ini — line telefon mungkin lemah di parking dan lif.' }
      ],
      route: [
        { n: 'V1', img: 'assets/guide/kj-vp-1-ok.jpg', t: { en: 'Park only in bays marked VISITOR', ms: 'Parking hanya di petak bertanda VISITOR' } },
        { n: 'V2', bad: true, img: 'assets/guide/kj-vp-2-reserved.jpg', t: { en: 'VISITOR bay with a RESERVED sign above: do NOT park', ms: 'Petak VISITOR dengan papan RESERVED di atas: JANGAN parking' } },
        { n: 'V3', img: 'assets/guide/kj-vp-3-ok.jpg', t: { en: 'VISITOR bay with no RESERVED sign: OK', ms: 'Petak VISITOR tanpa papan RESERVED: boleh' } }
      ]
    },
    visitorPassInfo: { en: 'The Visitor QR is issued by building management through your host — not by this app. Your host needs: full name, plate number, car model and colour.', ms: 'Visitor QR dikeluarkan oleh pengurusan bangunan melalui host — bukan oleh aplikasi ini. Host perlukan: nama penuh, nombor plat, jenis dan warna kereta.' },
    checkinSummary: [
      { en: 'Show Visitor QR to the guard', ms: 'Tunjuk Visitor QR kepada guard' },
      { en: 'Park in a VISITOR bay in Block B, never one marked RESERVED', ms: 'Parking di petak VISITOR Blok B, bukan yang ada papan RESERVED' },
      { en: 'Collect access card at Block B Mail Room (L1)', ms: 'Ambil kad akses di Mail Room Blok B (T1)' },
      { en: 'Go up to Level 8 first, or exit and re-enter via the Resident lane', ms: 'Naik ke Tingkat 8 dulu, atau keluar dan masuk semula ikut lorong Resident' },
      { en: 'Level 5: follow the photo route to your bay in Block B', ms: 'Tingkat 5: ikut laluan bergambar ke lot anda di Blok B' },
      { en: 'Skip the fire door in front of your bay; tap card at the door across, lift to Level 8', ms: 'Elak pintu bomba depan lot; tap kad di pintu seberang, naik lif ke Tingkat 8' }
    ],
    /* Simple check-in (by car): 5 big steps, one photo + one line each. The full photo steps stay folded under each one. */
    quickSteps: [
      { of: [0, 1, 2], img: 'assets/guide/kj-gh-2-visitor.jpg', t: { en: 'Guardhouse → Visitor parking', ms: 'Pondok guard → parking Visitor' }, d: { en: 'Use the VISITOR lane (RIGHT) and show the Visitor QR from the host. Park in a VISITOR bay at Block B, Level 1.', ms: 'Guna lorong VISITOR (KANAN) dan tunjuk Visitor QR dari host. Parking di petak VISITOR Blok B, Tingkat 1.' } },
      { of: [3], img: 'assets/guide/kj-ig-mailbox.jpg', t: { en: 'Collect your access card', ms: 'Ambil kad akses' }, d: { en: 'Mail Room Block B → go LEFT → the only mailbox with a black digital keypad. Enter the PIN, press OK, turn the knob, take the card.', ms: 'Mail Room Blok B → ke KIRI → satu-satunya mailbox berkunci digital hitam. Masukkan PIN, tekan OK, pusing tombol, ambil kad.' } },
      { of: [4, 5, 6], img: 'assets/guide/kj-ig-parking.jpg', t: { en: 'Move your car to Level 5', ms: 'Pindah kereta ke Tingkat 5' }, d: { en: 'Drive out (follow EXIT), come back in by the Resident lane (LEFT) and tap the card. Go up the ramp to L5 and park in YOUR BAY. You may also go up first and move the car later.', ms: 'Pandu keluar (ikut EXIT), masuk semula ikut lorong Resident (KIRI) dan tap kad. Naik ramp ke L5 dan parking di LOT ANDA. Boleh juga naik check-in dulu, pindah kereta kemudian.' } },
      { of: [7, 8], img: 'assets/guide/kj-l5-16-door-ok.jpg', t: { en: 'Lift lobby → Level 8', ms: 'Lobi lif → Tingkat 8' }, d: { en: 'From your bay walk straight along the left wall to the grey door at the END (not the red-label BOMBA door). Tap the card, take the normal lift, tap the card and press 8.', ms: 'Dari lot, jalan lurus ikut dinding kiri ke pintu kelabu di HUJUNG (bukan pintu berlabel merah BOMBA). Tap kad, naik lif biasa, tap kad dan tekan 8.' } },
      { of: [9], img: 'assets/guide/kj-ig-smartlock.jpg', t: { en: 'Open your door', ms: 'Buka pintu rumah' }, d: { en: 'Leave the lift → straight → turn RIGHT to your unit. On the smart lock press the CARD icon → enter the door PIN → #.', ms: 'Keluar lif → lurus → belok KANAN hingga unit anda. Pada kunci pintar tekan ikon KAD → masukkan PIN pintu → #.' } }
    ],
    checkinSteps: [
      { t: { en: 'Before you leave', ms: 'Sebelum bertolak' }, d: { en: 'Confirm dates with host. Arrive after 3:00 PM unless early check-in is approved. Your host sends the Visitor QR on WhatsApp — keep it ready.', ms: 'Sahkan tarikh dengan host. Tiba selepas 3:00 petang kecuali check-in awal diluluskan. Host akan hantar Visitor QR melalui WhatsApp — sediakan.' } , img: 'assets/guide/kj-gh-1-sign.jpg' },
      { t: { en: 'Guardhouse · Visitor lane', ms: 'Pondok guard · lorong Visitor' }, d: { en: 'Arrive at Canopy Hills @ Residensi Rimbun. At the guardhouse there are two lanes: RIGHT (beside the guard) = VISITOR, LEFT = Resident (card only). Use the RIGHT VISITOR lane and show your Visitor QR.', ms: 'Tiba di Canopy Hills @ Residensi Rimbun. Di pondok guard ada dua lorong: KANAN (sebelah guard) = VISITOR, KIRI = Resident (perlu kad). Guna lorong VISITOR di KANAN dan tunjuk Visitor QR.' }, video: 'wiRI6faw5-A', img: 'assets/guide/kj-gh-2-visitor.jpg' },
      { t: { en: 'Temporary park · Visitor L1', ms: 'Parking sementara · Visitor T1' }, d: { en: 'Past the guard barrier go straight, turn RIGHT at Restoran Mumin, then turn RIGHT before the Canopy Hills shuttle bus into Level 1 (Visitor and Resident share this barrier; the guard opens it). The guard will show you the Visitor parking (also at Block B) and the Mail Room. Park there to collect the card. Only use bays marked VISITOR, in the Block B area (the wall and pillar signs show B or A). Skip any VISITOR bay that has a RESERVED sign above it.', ms: 'Lepas palang guard jalan terus, belok KANAN di Restoran Mumin, kemudian belok KANAN sebelum bas shuttle Canopy Hills untuk masuk Tingkat 1 (palang sama untuk Visitor dan Resident; guard akan buka). Guard akan tunjukkan parking Visitor (juga di Blok B) dan Mail Room. Parking di situ untuk ambil kad. Guna petak bertanda VISITOR sahaja, di kawasan Blok B (papan di dinding dan tiang tunjuk B atau A). Elak petak VISITOR yang ada papan RESERVED di atasnya.' }, img: 'assets/guide/kj-visitor-l1-in.jpg',
        route: [
          { n: 'C1', img: 'assets/guide/kj-rt-1-straight.jpg', t: { en: 'Past the guard barrier: go STRAIGHT', ms: 'Lepas palang guard: jalan TERUS' } },
          { n: 'C2', img: 'assets/guide/kj-rt-2-mumin.jpg', t: { en: 'At the end: turn RIGHT at Restoran Mumin', ms: 'Hujung: belok KANAN di Restoran Mumin' } },
          { n: 'C3', img: 'assets/guide/kj-rt-3-visitor.jpg', t: { en: 'Before the shuttle bus: RIGHT = Visitor L1 (guard opens the barrier)', ms: 'Sebelum bas shuttle: KANAN = Visitor T1 (guard buka palang)' } },
          { n: 'V1', img: 'assets/guide/kj-vp-1-ok.jpg', t: { en: 'Park only in bays marked VISITOR', ms: 'Parking hanya di petak bertanda VISITOR' } },
          { n: 'V2', bad: true, img: 'assets/guide/kj-vp-2-reserved.jpg', t: { en: 'VISITOR bay with a RESERVED sign above: do NOT park', ms: 'Petak VISITOR dengan papan RESERVED di atas: JANGAN parking' } },
          { n: 'V3', img: 'assets/guide/kj-vp-3-ok.jpg', t: { en: 'VISITOR bay with no RESERVED sign: OK', ms: 'Petak VISITOR tanpa papan RESERVED: boleh' } }
        ] },
      { ig: 'assets/guide/kj-ig-mailbox.jpg', t: { en: 'Mail Room Block B (Level 1)', ms: 'Mail Room Blok B (Tingkat 1)' }, d: { en: 'Walk into “Mail Room Block B” and go LEFT. Your mailbox is the only one with a black digital keypad (the others have normal key locks). Enter the PIN slowly → press OK → turn the knob → take the access card → close until it locks.', ms: 'Masuk ke “Mail Room Block B” dan pergi ke KIRI. Mailbox anda satu-satunya yang berkunci digital hitam (yang lain kunci biasa). Masukkan PIN perlahan-lahan → tekan OK → pusing tombol → ambil kad akses → tutup sehingga berkunci.' },
        route: [
          { n: 'M1', img: 'assets/guide/kj-mr-1-entrance.jpg', t: { en: 'Mail Room Block B entrance (by the Visitor bays)', ms: 'Pintu masuk Mail Room Blok B (sebelah parking Visitor)' } },
          { n: 'M2', img: 'assets/guide/kj-mr-2-sign.jpg', t: { en: 'Sign: “Mail Room Block B”', ms: 'Papan “Mail Room Block B”' } },
          { n: 'M3', img: 'assets/guide/kj-mr-3-inside.jpg', t: { en: 'Walk in → go LEFT', ms: 'Masuk → pergi ke KIRI' } },
          { n: 'M4', img: 'assets/guide/kj-mr-4-row.jpg', t: { en: 'Find the only mailbox with a black digital keypad', ms: 'Cari satu-satunya mailbox berkunci digital hitam' } },
          { n: 'M5', img: 'assets/guide/kj-mr-5-box.jpg', t: { en: 'Your mailbox: label shown in Access once approved', ms: 'Mailbox anda: label dipaparkan dalam Akses selepas lulus' } }
        ], secret: ['mailbox_id', 'mailbox_pin'] },
      { t: { en: 'Choose: go up first, or move the car', ms: 'Pilih: naik dulu, atau pindah kereta' }, d: { en: 'With the card you have two options. A) Leave the car in the Visitor bay for now, carry your bags up to Level 8 and check in first — use the Level 1 lift lobby (same as the Grab guide). Later, when you go out, drive out normally and come back in via the Resident lane. B) Drive out now (always follow the EXIT signs), then re-enter via the Resident lane with your card and go up to Level 5. Visitors cannot drive straight to the Resident card barrier without exiting first.', ms: 'Dengan kad, ada dua pilihan. A) Biarkan kereta di petak Visitor dulu, bawa barang naik ke Tingkat 8 dan check-in dahulu — guna lobi lif Tingkat 1 (sama seperti panduan Grab). Nanti bila keluar, pandu keluar seperti biasa dan masuk semula ikut lorong Resident. B) Pandu keluar sekarang (sentiasa ikut papan EXIT), kemudian masuk semula ikut lorong Resident dengan kad dan naik ke Tingkat 5. Visitor tidak boleh terus ke palang kad Resident tanpa keluar dahulu.' }, video: '8t1aZxwLDYQ',
        route: [
          { n: 'E', img: 'assets/guide/kj-v-exit.jpg', t: { en: 'Leaving Visitor L1: follow the EXIT signs', ms: 'Keluar Visitor T1: ikut papan EXIT' } }
        ] },
      { t: { en: 'Resident lane → up to Level 5', ms: 'Lorong Resident → naik ke Tingkat 5' }, d: { en: 'Re-enter via the Resident lane (LEFT lane at the guardhouse). Hold the card to the white card reader (panel on a pole) on the left of the barrier and go straight, turn RIGHT at Restoran Mumin, then go STRAIGHT past the shuttle bus up to the card barrier by the Refuse Collection Center. Tap the card; when the barrier opens, go straight past the bin area into RESIDENT PARKING (L3 sign) and follow the ramp up until you reach L5.', ms: 'Masuk semula ikut lorong Resident (lorong KIRI di pondok guard). Dekatkan kad pada reader kad (panel putih di tiang) di kiri palang, jalan terus, belok KANAN di Restoran Mumin, kemudian jalan TERUS melepasi bas shuttle hingga ke palang kad dekat Refuse Collection Center. Tap kad; bila palang buka, terus melepasi kawasan sampah, masuk RESIDENT PARKING (papan L3) dan ikut ramp naik sampai jumpa L5.' }, video: '8t1aZxwLDYQ', img: 'assets/guide/kj-resident-l5.jpg',
        route: [
          { n: 'A3', img: 'assets/guide/kj-gh-3-resident.jpg', t: { en: 'LEFT: Resident lane — white card reader', ms: 'KIRI: lorong Resident — reader kad putih' } },
          { n: 'C1', img: 'assets/guide/kj-rt-1-straight.jpg', t: { en: 'Past the guard barrier: go STRAIGHT', ms: 'Lepas palang guard: jalan TERUS' } },
          { n: 'C2', img: 'assets/guide/kj-rt-2-mumin.jpg', t: { en: 'At the end: turn RIGHT at Restoran Mumin', ms: 'Hujung: belok KANAN di Restoran Mumin' } },
          { n: 'C4', img: 'assets/guide/kj-rt-4-ramp.jpg', t: { en: 'To L5: go STRAIGHT past the shuttle bus', ms: 'Ke T5: TERUS lepasi bas shuttle' } },
          { n: 'C5', img: 'assets/guide/kj-rt-5-barrier.jpg', t: { en: 'Card barrier by the Refuse Collection Center', ms: 'Palang kad dekat Refuse Collection Center' } },
          { n: 'C6', img: 'assets/guide/kj-rt-6-tap.jpg', t: { en: 'Tap card → barrier opens → go STRAIGHT past the bin area', ms: 'Tap kad → palang buka → TERUS lepasi kawasan sampah' } },
          { n: 'C7', img: 'assets/guide/kj-rt-7-l3.jpg', t: { en: 'RESIDENT PARKING (L3 sign): drive up the ramp', ms: 'RESIDENT PARKING (papan L3): naik ramp' } },
          { n: 'C8', img: 'assets/guide/kj-rt-8-up.jpg', t: { en: 'Keep going up until you see L5', ms: 'Ikut ramp naik sampai jumpa L5' } }
        ] },
      { ig: 'assets/guide/kj-ig-parking.jpg', t: { en: 'Find your bay · Level 5 Block B', ms: 'Cari lot anda · Tingkat 5 Blok B' }, d: { en: 'You arrive at Block A. See the L5 sign → turn LEFT → follow the EXIT arrow LEFT → go straight past pillar 5A to the end → turn LEFT, then LEFT again. Your bay is on the LEFT at the first green pillar, just before pillar 5B (if you reach 5B, you have gone a little too far). Swipe the photos in order. The bay should be free; if a vehicle is in it, do not use another bay. WhatsApp your host.', ms: 'Anda tiba di Blok A. Nampak papan L5 → belok KIRI → ikut anak panah EXIT ke KIRI → terus lurus melepasi tiang 5A sampai hujung → belok KIRI, kemudian KIRI sekali lagi. Lot anda di sebelah KIRI pada tiang hijau pertama, sebelum tiang 5B (kalau dah sampai 5B, anda terlajak sedikit). Leret gambar ikut nombor. Lot sepatutnya kosong; jika ada kenderaan lain, jangan guna lot lain. WhatsApp host.' },
        route: [
          { img: 'assets/guide/kj-l5-1-sign.jpg', t: { en: 'L5 sign → turn LEFT', ms: 'Papan L5 → belok KIRI' } },
          { img: 'assets/guide/kj-l5-2-exit.jpg', t: { en: 'Follow the EXIT arrow → turn LEFT', ms: 'Ikut anak panah EXIT → belok KIRI' } },
          { img: 'assets/guide/kj-l5-3-blockA.jpg', t: { en: 'Pillar 5A (Block A) → go STRAIGHT', ms: 'Tiang 5A (Blok A) → terus LURUS' } },
          { img: 'assets/guide/kj-l5-4-straight.jpg', t: { en: 'Straight to the end', ms: 'Terus lurus sampai hujung' } },
          { img: 'assets/guide/kj-l5-5-end.jpg', t: { en: 'At the end → turn LEFT', ms: 'Di hujung → belok KIRI' } },
          { img: 'assets/guide/kj-l5-6-left.jpg', t: { en: 'Turn LEFT again', ms: 'Belok KIRI sekali lagi' } },
          { img: 'assets/guide/kj-l5-7-blockB.jpg', t: { en: '5B ahead → your bay is on the LEFT, first green pillar', ms: 'Nampak 5B di depan → lot di KIRI, tiang hijau pertama' } },
          { img: 'assets/guide/kj-l5-8-bay.jpg', t: { en: 'Your bay: first green pillar (before 5B)', ms: 'Lot anda: tiang hijau pertama (sebelum 5B)' } },
          { img: 'assets/guide/kj-l5-9-bay-close.jpg', t: { en: 'Park in YOUR bay', ms: 'Parking di LOT ANDA' } }
        ], secret: ['parking_bay'] },
      { t: { en: 'Your bay → lift lobby door', ms: 'Dari lot → pintu lobi lif' }, d: { en: 'From your bay, walk out to the FRONT of the car and go STRAIGHT across the aisle. On your left you will see a KELUAR door with a red BOMBA label: that is the FIRE door. Do not enter, its lift does not work. Keep walking along the wall on your left, past the fire hose and the parked cars, to the end of the wall. The CORRECT door is the grey KELUAR door there: no red label, card reader on its LEFT, yellow crossing lines in front. Tap the access card: it beeps (no green light), then push the door inwards into the Level 5 lift lobby.', ms: 'Dari lot anda, jalan ke DEPAN kereta dan terus LURUS menyeberang lorong. Di kiri anda nampak pintu KELUAR dengan label merah BOMBA: itu pintu BOMBA. Jangan masuk, lifnya tidak berfungsi. Teruskan jalan di tepi dinding sebelah kiri, melepasi pili bomba dan kereta yang diparkir, sampai hujung dinding. Pintu BETUL ialah pintu kelabu KELUAR di situ: tiada label merah, reader kad di KIRI pintu, garisan kuning di depan. Tap kad akses: ia berbunyi beep (tiada lampu hijau), kemudian tolak pintu ke dalam ke lobi lif Tingkat 5.' },
        route: [
          { n: 10, img: 'assets/guide/kj-l5-10-walk-bay.jpg', t: { en: 'From your bay, walk to the FRONT of the car', ms: 'Dari lot anda, jalan ke DEPAN kereta' } },
          { n: 11, img: 'assets/guide/kj-l5-11-walk-straight.jpg', t: { en: 'Go STRAIGHT across the aisle', ms: 'Terus LURUS menyeberang lorong' } },
          { n: 12, img: 'assets/guide/kj-l5-12-walk-firedoor.jpg', t: { en: 'Door with the red BOMBA label = WRONG, do not enter', ms: 'Pintu label merah BOMBA = SALAH, jangan masuk' } },
          { n: 13, img: 'assets/guide/kj-l5-13-walk-wall.jpg', t: { en: 'Walk along the wall, past the cars', ms: 'Jalan di tepi dinding, melepasi kereta' } },
          { n: 14, img: 'assets/guide/kj-l5-14-walk-end.jpg', t: { en: 'The door is at the end of the wall (left)', ms: 'Pintu di hujung dinding (kiri)' } },
          { n: 15, img: 'assets/guide/kj-l5-15-door.jpg', t: { en: 'CORRECT door at the end: yellow lines in front', ms: 'Pintu BETUL di hujung: garisan kuning di depan' } },
          { n: 16, img: 'assets/guide/kj-l5-16-door-ok.jpg', t: { en: 'No red label, reader on the LEFT = correct door', ms: 'Tiada label merah, reader di KIRI = pintu BETUL' } },
          { n: 17, img: 'assets/guide/kj-l5-17-reader.jpg', t: { en: 'Tap card on the reader → beep → push the door', ms: 'Tap kad pada reader → bunyi beep → tolak pintu' } },
          { n: 18, img: 'assets/guide/kj-l5-18-lobby.jpg', t: { en: 'L5 lift lobby: use a normal lift, not the Fire Lift', ms: 'Lobi lif T5: naik lif biasa, elak Lif Bomba' } }
        ] },
      { ig: 'assets/guide/kj-ig-lift.jpg', t: { en: 'Lift to Level 8', ms: 'Lif ke Tingkat 8' }, d: { en: 'Use a normal lift, not the Fire Lift (LIF BOMBA, used for rubbish and moving). Inside the lift, tap the card at the slot below the buttons, then press 8. Going back to your car: tap the card in the lift and press 5. Extra car in Visitor parking? Going down to Level 1 needs no tap. To leave any lift lobby for the car park (L1 or L5), press the white DOOR EXIT button to unlock the door, then pull. The card is only needed to get in.', ms: 'Naik lif biasa, elak LIF BOMBA (untuk sampah dan pindah rumah). Dalam lif, tap kad di slot bawah butang dahulu, kemudian tekan 8. Balik ke kereta: tap kad dalam lif dan tekan 5. Kereta tambahan di parking Visitor? Turun ke Tingkat 1 tidak perlu tap. Untuk keluar dari lobi lif ke parking (T1 atau T5), tekan butang putih DOOR EXIT untuk buka kunci pintu, kemudian tarik. Kad hanya perlu untuk masuk.' },
        route: [
          { n: 19, img: 'assets/guide/kj-l5-19-lift-tap.jpg', t: { en: 'In the lift: tap the card at the slot below the buttons', ms: 'Dalam lif: tap kad di slot bawah butang' } },
          { n: 20, img: 'assets/guide/kj-l5-20-lift-8.jpg', t: { en: 'Then press 8 — it lights up orange', ms: 'Kemudian tekan 8 → lampu oren menyala' } },
          { n: 'K', img: 'assets/guide/kj-exit-button.jpg', t: { en: 'Out to the car park (L1/L5): white DOOR EXIT → PULL. Not the blue button.', ms: 'Keluar ke parking (T1/T5): butang putih DOOR EXIT → TARIK. Bukan butang biru.' } }
        ] },
      { ig: 'assets/guide/kj-ig-smartlock.jpg', t: { en: 'Level 8 → smart door', ms: 'Tingkat 8 → pintu pintar' }, d: { en: 'On Level 8, step out of the lift and go straight. At the end turn RIGHT and keep going straight, past the Refuse Room door on your right, until you find your unit number. At the smart lock, tap the CARD icon (just above the bell) → the digits light up → enter your door PIN, then #.', ms: 'Di Tingkat 8, keluar lif dan terus lurus. Di hujung belok KANAN dan terus lurus melepasi pintu Refuse Room di kanan, sehingga jumpa nombor unit anda. Pada kunci pintar, tekan ikon KAD (di atas loceng) → nombor menyala → masukkan PIN pintu, kemudian #.' },
        route: [
          { n: 'R1', img: 'assets/guide/kj-l8-1-lift.jpg', t: { en: 'Step out of the lift on L8 → go STRAIGHT', ms: 'Keluar lif T8 → terus LURUS' } },
          { n: 'R2', img: 'assets/guide/kj-l8-2-right.jpg', t: { en: 'At the end → turn RIGHT', ms: 'Di hujung → belok KANAN' } },
          { n: 'R3', img: 'assets/guide/kj-l8-3-straight.jpg', t: { en: 'Keep going STRAIGHT', ms: 'Terus LURUS' } },
          { n: 'R4', img: 'assets/guide/kj-l8-4-refuse.jpg', t: { en: 'Refuse Room door on your RIGHT → keep going', ms: 'Pintu Refuse Room di KANAN → terus lurus' } },
          { n: 'R5', img: 'assets/guide/kj-l8-5-corridor.jpg', t: { en: 'Straight on, look for your unit number', ms: 'Terus lurus, cari nombor unit anda' } },
          { n: 'R6', img: 'assets/guide/kj-l8-6-unit.jpg', t: { en: 'Your unit door (number shown in Access)', ms: 'Pintu unit anda (nombor dalam Akses)' } },
          { n: 'R7', img: 'assets/guide/kj-l8-7-lock.jpg', t: { en: 'Tap the CARD icon (just above the bell)', ms: 'Tekan ikon KAD (di atas loceng)' } },
          { n: 'R8', img: 'assets/guide/kj-l8-8-keypad.jpg', t: { en: 'Digits light up → enter your PIN', ms: 'Nombor menyala → masukkan PIN' } },
          { n: 'R9', img: 'assets/guide/kj-l8-9-open.jpg', t: { en: 'Green light → open the door', ms: 'Lampu HIJAU → buka pintu' } }
        ], secret: ['unit_number', 'door_pin'] }
    ],
    homeGuide: [
      { ic: 'bulb', t: { en: 'Water heater', ms: 'Water heater' },
        d: { en: 'Two switches on the wall outside the bathroom: LEFT = lamp, RIGHT = water heater (red light when on). Switch it on about 5 minutes before showering and off after use.', ms: 'Dua suis di dinding luar bilik air: KIRI = lampu, KANAN = water heater (lampu merah menyala bila hidup). Hidupkan kira-kira 5 minit sebelum mandi dan matikan selepas guna.' },
        ig: 'assets/guide/kj-ig-heater.jpg', img: ['assets/guide/kj-home-heater-switch.jpg', 'assets/guide/kj-home-heater-wall.jpg'] },
      { ic: 'cook', t: { en: 'Coway water dispenser', ms: 'Penapis air Coway' },
        d: { en: 'Right dial = COLD or AMBIENT, then press your cup against the RIGHT lever. Left dial = HOT or WARM: press the PUSH safety button once, then the LEFT lever. Danger — keep children away from the hot spout.', ms: 'Pelaras kanan = SEJUK atau SUHU BILIK, kemudian tekan cawan pada lever KANAN. Pelaras kiri = PANAS atau SUAM: tekan butang keselamatan PUSH sekali, kemudian lever KIRI. Awas — jauhkan kanak-kanak dari muncung air panas.' },
        ig: 'assets/guide/kj-ig-coway.jpg', img: ['assets/guide/kj-home-coway.jpg', 'assets/guide/kj-home-coway-lock.jpg'] },
      { ic: 'sun', t: { en: 'Aircond & fan remotes', ms: 'Remote aircond & kipas' },
        d: { en: 'Both remotes hang on the wall holder: black = ceiling fan, white = aircond. Press MODE until COOL (snowflake). Living room 24°C, fan Auto/Medium–High; master bedroom 19–21°C, fan Auto/Medium. Close doors and windows, and put the remotes back.', ms: 'Kedua-dua remote di pemegang dinding: hitam = kipas siling, putih = aircond. Tekan MODE sampai COOL (ikon salji). Ruang tamu 24°C, kipas Auto/Medium–High; bilik utama 19–21°C, kipas Auto/Medium. Tutup pintu dan tingkap, dan simpan semula remote.' },
        ig: 'assets/guide/kj-ig-aircond.jpg', img: ['assets/guide/kj-home-remotes.jpg', 'assets/guide/kj-home-ac-remote.jpg'],
        route: [
          { n: '1', img: 'assets/guide/kj-ac-1-cool.jpg', t: { en: 'Snowflake icon = COOL. Use this one', ms: 'Ikon salji = COOL (sejuk). Guna yang ini' } },
          { n: '2', bad: true, img: 'assets/guide/kj-ac-2-auto.jpg', t: { en: 'Circle-arrows icon = AUTO. Press MODE again', ms: 'Ikon anak panah bulat = AUTO. Tekan MODE lagi' } },
          { n: '3', bad: true, img: 'assets/guide/kj-ac-3-fan.jpg', t: { en: 'Fan icon = FAN only, not cold', ms: 'Ikon kipas = FAN sahaja, tidak sejuk' } },
          { n: '4', bad: true, img: 'assets/guide/kj-ac-4-dry.jpg', t: { en: 'Water-drop icon = DRY. Press MODE until the snowflake', ms: 'Ikon titisan air = DRY. Tekan MODE sampai ikon salji' } }
        ] },
      { ic: 'cook', t: { en: 'Fridge & microwave', ms: 'Peti sejuk & microwave' },
        d: { en: 'Fridge for your food and drinks: please empty it at checkout. Microwave: top dial = power (W), bottom dial = time (minutes). Use microwave-safe containers only, never metal or foil.', ms: 'Peti sejuk untuk makanan dan minuman anda: sila kosongkan semasa checkout. Microwave: pelaras atas = kuasa (W), pelaras bawah = masa (minit). Guna bekas selamat microwave sahaja, jangan logam atau aluminium foil.' },
        img: ['assets/guide/kj-home-fridge.jpg', 'assets/guide/kj-home-microwave.jpg'] },
      { ic: 'home', t: { en: 'Iron & hair dryer', ms: 'Seterika & pengering rambut' },
        d: { en: 'Iron on the wardrobe shelf (next to the towels); hair dryer in the dressing-table drawer. Unplug after use and let the iron cool before putting it back.', ms: 'Seterika di rak almari (sebelah tuala); pengering rambut dalam laci meja solek. Cabut plag selepas guna dan biar seterika sejuk sebelum simpan semula.' },
        img: ['assets/guide/kj-home-iron-dryer.jpg'] },
      { ic: 'key', ig: 'assets/guide/kj-ig-lock.jpg', t: { en: 'Smart door: auto lock & double lock', ms: 'Pintu pintar: auto lock & double lock' },
        d: { en: 'Close the door firmly — it auto-locks in 5–10 seconds, no button needed. For extra security (going out or before bed), lift the handle UP for double lock.', ms: 'Tutup pintu rapat — ia auto lock dalam 5–10 saat, tak perlu tekan apa-apa. Untuk lebih selamat (keluar atau sebelum tidur), angkat pemegang ke ATAS untuk double lock.' },
        img: ['assets/guide/kj-ig-smartlock.jpg'] },
      { ic: 'cook', t: { en: 'Cups, cutlery & knives', ms: 'Cawan, sudu & pisau' },
        d: { en: 'In the drawer right under the water dispenser. Wash, dry and return them after use.', ms: 'Dalam laci betul-betul di bawah penapis air. Basuh, keringkan dan simpan semula selepas guna.' },
        img: ['assets/guide/kj-home-cutlery.jpg'] },
      { ic: 'trash', t: { en: 'Rubbish bags', ms: 'Plastik sampah' },
        d: { en: 'Small and large bags are in the cabinet under the gas hob. Pick the size you need, tie the bag and take it to the Refuse Room.', ms: 'Plastik kecil dan besar ada dalam kabinet di bawah dapur gas. Pilih saiz yang sesuai, ikat dan bawa ke Refuse Room.' },
        img: ['assets/guide/kj-home-bags.jpg', 'assets/guide/kj-home-bags-close.jpg'] },
      { ic: 'cook', t: { en: 'Kitchen basics (when available)', ms: 'Bahan asas dapur (jika ada)' },
        d: { en: 'Sometimes we leave a few extras — cooking oil, salt, soy sauce or sauces — in the kitchen cabinet. They vary from stay to stay and are a small bonus from the host, not guaranteed.', ms: 'Kadang-kadang kami sediakan sedikit bahan tambahan — minyak masak, garam, kicap atau sos — dalam kabinet dapur. Ia berbeza setiap kali dan merupakan bonus kecil daripada host, bukan dijamin.' },
        img: ['assets/guide/kj-home-pantry.jpg'] },
      { ic: 'lock', t: { en: 'Housekeeping-only areas', ms: 'Kawasan housekeeping sahaja' },
        d: { en: 'The mop and cleaning area, the cabinet under the TV and the drawers in the master-bedroom wardrobe are for housekeeping only. Please don’t store your things there. Hangers and the iron are for you to use.', ms: 'Kawasan mop dan barang pencuci, kabinet bawah TV dan laci almari bilik utama adalah untuk housekeeping sahaja. Sila jangan simpan barang anda di situ. Penyangkut baju dan seterika boleh digunakan.' },
        img: ['assets/guide/kj-hk-tools.jpg', 'assets/guide/kj-hk-tv.jpg', 'assets/guide/kj-hk-wardrobe.jpg'] },
      { ic: 'cook', t: { en: 'Food delivery & parcel pickup', ms: 'Ambil food delivery & parcel' },
        d: { en: 'Riders are NOT allowed to come up to the unit — you must come down to collect. Orders are left at the LOADING BAY (RESIDENCE) on Level 1, the same level as the Visitor parking: walk towards the front, in the direction of the apartment exit. There is a section for parcels and a section for food delivery, watched by the guard.', ms: 'Rider TIDAK dibenarkan naik ke unit — tetamu perlu turun sendiri untuk ambil. Pesanan diletak di LOADING BAY (RESIDENCE) Tingkat 1, aras sama dengan parking Visitor: jalan ke depan menghala ke exit apartment. Ada ruang untuk parcel dan ruang untuk food delivery, dijaga oleh guard.' },
        img: ['assets/guide/kj-food-1-bay.jpg', 'assets/guide/kj-food-2-pickup.jpg'] }
    ],
    outIn: {
      car: [
        { dir: 'out', ig: 'assets/guide/kj-ig-lift.jpg', t: { en: 'Down to your car (Level 5)', ms: 'Turun ke kereta (Tingkat 5)' }, d: { en: 'Normal lift (not the Fire Lift): tap the card at the slot below the buttons and press 5. To leave the lift lobby, press the white DOOR EXIT button, then PULL the door.', ms: 'Lif biasa (bukan Lif Bomba): tap kad di slot bawah butang dan tekan 5. Untuk keluar dari lobi lif, tekan butang putih DOOR EXIT, kemudian TARIK pintu.' },
          route: [
            { n: 'L1', img: 'assets/guide/kj-l5-19-lift-tap.jpg', t: { en: 'In the lift: tap card, press 5', ms: 'Dalam lif: tap kad, tekan 5' } },
            { n: 'L2', img: 'assets/guide/kj-exit-button.jpg', t: { en: 'White DOOR EXIT → PULL (not the blue button)', ms: 'Butang putih DOOR EXIT → TARIK (bukan biru)' } }
          ] },
        { dir: 'out', t: { en: 'Drive down to the ground', ms: 'Pandu turun ke bawah' }, d: { en: 'Leave YOUR BAY, turn LEFT and follow the EXIT signs: RIGHT, RIGHT again, then LEFT at ← EXIT. Take the narrow L4 ramp down slowly. At the bottom follow the arrow out to the open-air car park.', ms: 'Keluar LOT ANDA, belok KIRI dan ikut papan EXIT: KANAN, KANAN lagi, kemudian KIRI di ← EXIT. Turun ramp T4 yang sempit perlahan-lahan. Di bawah, ikut anak panah keluar ke parking terbuka.' },
          route: [
            { n: 'K1', img: 'assets/guide/kj-co-1-exit.jpg', t: { en: 'Leave YOUR BAY: LEFT, follow EXIT', ms: 'Keluar LOT ANDA: KIRI, ikut EXIT' } },
            { n: 'K2', img: 'assets/guide/kj-co-2-right.jpg', t: { en: 'RIGHT, then RIGHT again', ms: 'KANAN, kemudian KANAN lagi' } },
            { n: 'K3', img: 'assets/guide/kj-co-3-left.jpg', t: { en: 'LEFT at ← EXIT', ms: 'KIRI di ← EXIT' } },
            { n: 'K4', img: 'assets/guide/kj-co-4-ramp.jpg', t: { en: 'L4 ramp: narrow, go slowly', ms: 'Ramp T4: sempit, perlahan' } },
            { n: 'K6', img: 'assets/guide/kj-co-6-l2.jpg', t: { en: 'At the bottom: follow the arrow', ms: 'Di bawah: ikut anak panah' } },
            { n: 'K7', img: 'assets/guide/kj-co-7-open.jpg', t: { en: 'Out to the open-air car park', ms: 'Keluar ke parking terbuka' } }
          ] },
        { dir: 'out', t: { en: 'One-way road → guardhouse (Resident lane)', ms: 'Jalan sehala → pondok guard (lorong Resident)' }, d: { en: 'From the open-air car park turn LEFT and follow JALAN SEHALA and the arrows to the guardhouse. Use the LEFT lane (Resident): hold your card to the white reader — it lights green and the barrier opens.', ms: 'Dari parking terbuka belok KIRI, ikut JALAN SEHALA dan anak panah ke pondok guard. Guna lorong KIRI (Resident): halakan kad ke reader putih — lampu hijau menyala dan palang terbuka.' },
          route: [
            { n: 'E1', img: 'assets/guide/kj-co-e1-oneway.jpg', t: { en: 'Turn LEFT: JALAN SEHALA', ms: 'Belok KIRI: JALAN SEHALA' } },
            { n: 'E2', img: 'assets/guide/kj-co-e2-road.jpg', t: { en: 'Follow the arrows to the guard', ms: 'Ikut anak panah ke guard' } },
            { n: 'E3', img: 'assets/guide/kj-co-e3-lanes.jpg', t: { en: 'LEFT lane = Resident (card)', ms: 'Lorong KIRI = Resident (kad)' } },
            { n: 'E4', img: 'assets/guide/kj-co-e4-reader.jpg', t: { en: 'Hold the card to the white reader → green → barrier opens', ms: 'Halakan kad ke reader putih → hijau → palang buka' } }
          ] },
        { dir: 'in', t: { en: 'Coming back: Resident lane → Level 5', ms: 'Balik: lorong Resident → Tingkat 5' }, d: { en: 'Enter through the LEFT lane (Resident) and tap the card. Go STRAIGHT, turn RIGHT at Restoran Mumin, straight past the shuttle bus, tap the card at the barrier by the Refuse Collection Center, then drive up the RESIDENT PARKING ramp to L5.', ms: 'Masuk ikut lorong KIRI (Resident) dan tap kad. Jalan TERUS, belok KANAN di Restoran Mumin, terus lepasi bas shuttle, tap kad di palang dekat Refuse Collection Center, kemudian naik ramp RESIDENT PARKING ke T5.' },
          route: [
            { n: 'A3', img: 'assets/guide/kj-gh-3-resident.jpg', t: { en: 'LEFT: Resident lane — tap card', ms: 'KIRI: lorong Resident — tap kad' } },
            { n: 'C1', img: 'assets/guide/kj-rt-1-straight.jpg', t: { en: 'Go STRAIGHT', ms: 'Jalan TERUS' } },
            { n: 'C2', img: 'assets/guide/kj-rt-2-mumin.jpg', t: { en: 'RIGHT at Restoran Mumin', ms: 'KANAN di Restoran Mumin' } },
            { n: 'C4', img: 'assets/guide/kj-rt-4-ramp.jpg', t: { en: 'STRAIGHT past the shuttle bus', ms: 'TERUS lepasi bas shuttle' } },
            { n: 'C5', img: 'assets/guide/kj-rt-5-barrier.jpg', t: { en: 'Card barrier by the Refuse Collection Center', ms: 'Palang kad dekat Refuse Collection Center' } },
            { n: 'C6', img: 'assets/guide/kj-rt-6-tap.jpg', t: { en: 'Tap card → STRAIGHT', ms: 'Tap kad → TERUS' } },
            { n: 'C7', img: 'assets/guide/kj-rt-7-l3.jpg', t: { en: 'RESIDENT PARKING: up the ramp', ms: 'RESIDENT PARKING: naik ramp' } },
            { n: 'C8', img: 'assets/guide/kj-rt-8-up.jpg', t: { en: 'Up until L5', ms: 'Naik sampai T5' } }
          ] },
        { dir: 'in', t: { en: 'Park → lift lobby → Level 8', ms: 'Parking → lobi lif → Tingkat 8' }, d: { en: 'Park in YOUR BAY. Walk STRAIGHT across the aisle, pass the door with the red BOMBA label, and follow the wall to its end: the grey door with the card reader on its LEFT. Tap and push. In the lift tap the card, then press 8.', ms: 'Parking di LOT ANDA. Jalan LURUS menyeberang lorong, lepasi pintu berlabel merah BOMBA, dan ikut dinding sampai hujung: pintu kelabu dengan reader di KIRI. Tap dan tolak. Dalam lif tap kad, kemudian tekan 8.' },
          route: [
            { n: 'P1', img: 'assets/guide/kj-l5-9-bay-close.jpg', t: { en: 'Park in YOUR BAY', ms: 'Parking di LOT ANDA' } },
            { n: 'P2', img: 'assets/guide/kj-l5-11-walk-straight.jpg', t: { en: 'Straight across the aisle', ms: 'Terus lurus menyeberang lorong' } },
            { n: 'P3', img: 'assets/guide/kj-l5-12-walk-firedoor.jpg', t: { en: 'Red BOMBA label = wrong door, keep going', ms: 'Label merah BOMBA = salah, teruskan' } },
            { n: 'P4', img: 'assets/guide/kj-l5-16-door-ok.jpg', t: { en: 'End of the wall: grey door, reader on its left', ms: 'Hujung dinding: pintu kelabu, reader di kiri' } },
            { n: 'P5', img: 'assets/guide/kj-l5-17-reader.jpg', t: { en: 'Tap → beep → push', ms: 'Tap → beep → tolak' } },
            { n: 'P6', img: 'assets/guide/kj-l5-19-lift-tap.jpg', t: { en: 'In the lift: tap card', ms: 'Dalam lif: tap kad' } },
            { n: 'P7', img: 'assets/guide/kj-l5-20-lift-8.jpg', t: { en: 'Press 8', ms: 'Tekan 8' } }
          ] }
      ],
      walk: [
        { dir: 'out', t: { en: 'Lift down to Level 1', ms: 'Lif turun ke Tingkat 1' }, d: { en: 'Normal lift → press 1 (no tap needed going down). Leave the lobby with the white DOOR EXIT button, then PULL.', ms: 'Lif biasa → tekan 1 (turun tidak perlu tap). Keluar lobi dengan butang putih DOOR EXIT, kemudian TARIK.' },
          route: [
            { n: 'W1', img: 'assets/guide/kj-l1-3-lobby.jpg', t: { en: 'L1 lift lobby', ms: 'Lobi lif T1' } },
            { n: 'W2', img: 'assets/guide/kj-exit-button.jpg', t: { en: 'White DOOR EXIT → PULL', ms: 'Butang putih DOOR EXIT → TARIK' } }
          ] },
        { dir: 'out', ig: 'assets/guide/kj-ig-grab.jpg', t: { en: 'Walk to the guardhouse · Grab pickup', ms: 'Jalan ke pondok guard · ambil Grab' }, d: { en: 'Walk out to the guardhouse at the Residensi Rimbun entrance (ask the guard if unsure). Set your Grab pickup to the roadside in front of the guardhouse — where the red-blue Rapid van stops. Shops are right across the road.', ms: 'Jalan keluar ke pondok guard di pintu masuk Residensi Rimbun (tanya guard jika tak pasti). Set pickup Grab di tepi jalan depan pondok guard — tempat van Rapid merah-biru berhenti. Kedai ada betul-betul di seberang jalan.' },
          route: [
            { n: 'W3', img: 'assets/guide/kj-gh-5-guardhouse.jpg', t: { en: 'Grab zone in front of the guardhouse', ms: 'Zon Grab depan pondok guard' } },
            { n: 'W4', img: 'assets/guide/kj-gh-4-grab.jpg', t: { en: 'Pickup spot: where the Rapid van stops', ms: 'Tempat pickup: hentian van Rapid' } }
          ] },
        { dir: 'in', t: { en: 'Coming back on foot', ms: 'Balik berjalan kaki' }, d: { en: 'Get dropped at the guardhouse and walk to Block B, Level 1 (beside the Visitor parking). At the lift-lobby door (green bin beside it) tap the card on the reader to the LEFT, push the door, take a normal lift, tap the card and press 8.', ms: 'Turun di pondok guard dan jalan ke Blok B, Tingkat 1 (sebelah parking Visitor). Di pintu lobi lif (tong hijau di sebelah) tap kad pada reader di KIRI, tolak pintu, naik lif biasa, tap kad dan tekan 8.' },
          route: [
            { n: 'W5', img: 'assets/guide/kj-gh-1-sign.jpg', t: { en: 'Residensi Rimbun entrance', ms: 'Pintu masuk Residensi Rimbun' } },
            { n: 'W6', img: 'assets/guide/kj-l1-1-door.jpg', t: { en: 'L1 lift-lobby door (green bin beside it)', ms: 'Pintu lobi lif T1 (tong hijau di sebelah)' } },
            { n: 'W7', img: 'assets/guide/kj-l1-2-reader.jpg', t: { en: 'Tap the card LEFT of the door → push', ms: 'Tap kad di KIRI pintu → tolak' } },
            { n: 'W8', img: 'assets/guide/kj-l5-20-lift-8.jpg', t: { en: 'Lift: tap card, press 8', ms: 'Lif: tap kad, tekan 8' } }
          ] }
      ],
      note: { en: 'Always carry the access card when you go out — without it you cannot get back into the lift lobby, the lift or the Resident lane. Lost card? WhatsApp the host right away.', ms: 'Sentiasa bawa kad akses bila keluar — tanpa kad anda tidak boleh masuk lobi lif, lif atau lorong Resident. Kad hilang? WhatsApp host segera.' },
      visitor: { en: 'Visitor lane (RIGHT, guard opens manually) is only for your first card pickup and after checkout.', ms: 'Lorong Visitor (KANAN, guard buka manual) hanya untuk ambil kad kali pertama dan selepas checkout.' }
    },
    care: {
      intro: { en: 'Please treat the home like your own. These are the things that matter most to us — and to the next guest.', ms: 'Sila jaga rumah seperti rumah sendiri. Inilah perkara paling penting untuk kami — dan untuk tetamu seterusnya.' },
      items: [
        { ic: 'trash', t: { en: 'Food waste & takeaway packaging', ms: 'Sisa & bungkusan makanan' },
          d: { en: 'All food — wet or dry — plus Grab / fast-food bags, boxes and bottles: tie them up and take them to the Refuse Room next to the unit (middle door of three). Do not keep them inside overnight — the home gets ants, cockroaches and sticky floors very quickly.', ms: 'Semua makanan — basah atau kering — serta beg, kotak dan botol Grab / fast food: ikat dan bawa ke Refuse Room di sebelah rumah (pintu tengah antara tiga pintu). Jangan simpan dalam rumah semalaman — rumah cepat bersemut, berlipas dan lantai melekit.' },
          ig: 'assets/guide/kj-ig-refuse.jpg', img: ['assets/guide/kj-care-food.jpg', 'assets/guide/kj-refuse-room.jpg'], video: 'h_lMM3YoZvs' },
        { ic: 'bed', t: { en: 'Mattresses, pillows & furniture', ms: 'Tilam, bantal & perabot' },
          d: { en: 'Before checkout, put the extra mattress, pillows, blankets and any moved furniture back where they were. Please don’t rehang or cover curtains and doors with your own cloths.', ms: 'Sebelum checkout, kembalikan tilam tambahan, bantal, selimut dan perabot yang dialih ke tempat asal. Jangan ubah atau tutup langsir dan pintu dengan kain sendiri.' },
          img: ['assets/guide/kj-care-bedroom.jpg', 'assets/guide/kj-care-living.jpg', 'assets/guide/kj-care-room2.jpg'] },
        { ic: 'bath', t: { en: 'Used sheets & towels', ms: 'Cadar & tuala kotor' },
          d: { en: 'Towels: gather them and leave them neatly on the table. Sheets: leave them on the bed. NEVER leave either in the bathroom or on a wet floor — they turn yellow, smell musty and cannot be used again.', ms: 'Tuala: kumpul dan letak kemas di atas meja. Cadar: biar di atas katil. JANGAN letak dalam bilik air atau atas lantai basah — ia akan kuning, berbau hapak dan tidak boleh digunakan lagi.' },
          img: ['assets/guide/kj-care-linen-bath.jpg', 'assets/guide/kj-care-sheet.jpg'] },
        { ic: 'broom', t: { en: 'Housekeeping tools', ms: 'Alat housekeeping' },
          d: { en: 'The mop, vacuum, cloths and trolley are for housekeeping. If you use them, clean them and put them back neatly where you found them.', ms: 'Mop, vakum, kain lap dan troli disediakan untuk housekeeping. Jika anda gunakan, bersihkan dan simpan semula dengan kemas di tempat asal.' },
          img: ['assets/guide/kj-hk-tools.jpg', 'assets/guide/kj-care-tools.jpg'] },
        { ic: 'alert', t: { en: 'Damage or stains? Tell us right away', ms: 'Kerosakan atau kotoran? Maklum segera' },
          d: { en: 'A stained sheet, something broken or not working — WhatsApp the host as soon as possible, with a photo. Accidents happen and we understand. What is NOT reported and found at inspection has a high chance of being deducted from the deposit.', ms: 'Cadar terkena noda, barang pecah atau tidak berfungsi — WhatsApp host secepat mungkin bersama gambar. Kemalangan biasa berlaku dan kami faham. Yang TIDAK dimaklumkan dan dijumpai semasa pemeriksaan berisiko tinggi dipotong daripada deposit.' },
          report: true }
      ],
      deposit: { en: 'A home left very messy, food waste not thrown away, dirty linen left in the bathroom or unreported damage may lead to cleaning or repair charges, deducted from your deposit.', ms: 'Rumah yang ditinggalkan sangat bersepah, sisa makanan tidak dibuang, cadar kotor dalam bilik air atau kerosakan yang tidak dimaklumkan boleh dikenakan caj cucian atau pembaikan, dipotong daripada deposit anda.' }
    },
    lockTip: { en: 'Close the door firmly — it auto-locks in 5–10 seconds, no button needed. For extra security (going out or before bed), lift the handle UP for double lock.', ms: 'Tutup pintu rapat — ia auto lock dalam 5–10 saat, tak perlu tekan apa-apa. Untuk lebih selamat (keluar atau sebelum tidur), angkat pemegang ke ATAS untuk double lock.' },
    ehailingSteps: [
      { ig: 'assets/guide/kj-ig-grab.jpg', t: { en: 'Drop-off at the guardhouse', ms: 'Turun di pondok guard' }, d: { en: 'Ask the driver for Residensi Rimbun, Canopy Hills. Grab stops at the roadside in front of the guardhouse — the spot where the red-blue Rapid van stops. Walk to the guardhouse and tell security you are a SafeHauss guest (Block B).', ms: 'Minta pemandu ke Residensi Rimbun, Canopy Hills. Grab berhenti di tepi jalan depan pondok guard — tempat van Rapid merah-biru berhenti. Jalan ke pondok guard dan maklumkan anda tetamu SafeHauss (Blok B).' }, video: 'Sj_1OgEiPt8',
        route: [
          { n: 'D1', img: 'assets/guide/kj-gh-4-grab.jpg', t: { en: 'Grab zone (red): where the Rapid van stops', ms: 'Zon Grab (merah): tempat van Rapid berhenti' } },
          { n: 'D2', img: 'assets/guide/kj-gh-5-guardhouse.jpg', t: { en: 'Grab zone in front of the guardhouse', ms: 'Zon Grab depan pondok guard' } },
          { n: 'A1', img: 'assets/guide/kj-gh-1-sign.jpg', t: { en: 'Residensi Rimbun entrance', ms: 'Pintu masuk Residensi Rimbun' } }
        ] },
      { t: { en: 'Walk to Block B, Level 1', ms: 'Jalan ke Blok B, Tingkat 1' }, d: { en: 'The guard will show you the way to the Block B Mail Room on Level 1, beside the Visitor parking.', ms: 'Guard akan tunjukkan jalan ke Mail Room Blok B di Tingkat 1, sebelah parking Visitor.' } },
      { ig: 'assets/guide/kj-ig-mailbox.jpg', t: { en: 'Mail Room Block B', ms: 'Mail Room Blok B' }, d: { en: 'Walk in and go LEFT. Your mailbox is the only one with a black digital keypad. PIN slowly → OK → turn LEFT to open → take the access card → turn RIGHT to relock.', ms: 'Masuk dan pergi ke KIRI. Mailbox anda satu-satunya yang berkunci digital hitam. PIN perlahan → OK → pusing KIRI untuk buka → ambil kad akses → pusing KANAN untuk kunci semula.' },
        route: [
          { n: 'M1', img: 'assets/guide/kj-mr-1-entrance.jpg', t: { en: 'Mail Room Block B entrance (by the Visitor bays)', ms: 'Pintu masuk Mail Room Blok B (sebelah parking Visitor)' } },
          { n: 'M2', img: 'assets/guide/kj-mr-2-sign.jpg', t: { en: 'Sign: “Mail Room Block B”', ms: 'Papan “Mail Room Block B”' } },
          { n: 'M3', img: 'assets/guide/kj-mr-3-inside.jpg', t: { en: 'Walk in → go LEFT', ms: 'Masuk → pergi ke KIRI' } },
          { n: 'M4', img: 'assets/guide/kj-mr-4-row.jpg', t: { en: 'Find the only mailbox with a black digital keypad', ms: 'Cari satu-satunya mailbox berkunci digital hitam' } },
          { n: 'M5', img: 'assets/guide/kj-mr-5-box.jpg', t: { en: 'Your mailbox: label shown in Access once approved', ms: 'Mailbox anda: label dipaparkan dalam Akses selepas lulus' } }
        ], secret: ['mailbox_id', 'mailbox_pin'] },
      { ig: 'assets/guide/kj-ig-lift.jpg', t: { en: 'Lift to Level 8', ms: 'Lif ke Tingkat 8' }, d: { en: 'Go to the Level 1 lift-lobby door (green bin beside it). Tap the card on the reader to the LEFT of the door → it beeps → push the door in. Take a normal lift, not the Fire Lift (LIF BOMBA). Inside, tap the card at the slot below the buttons, then press 8. To come back out, press the white DOOR EXIT button, then pull.', ms: 'Pergi ke pintu lobi lif Tingkat 1 (ada tong hijau di sebelah). Tap kad pada reader di KIRI pintu → bunyi beep → tolak pintu ke dalam. Naik lif biasa, elak LIF BOMBA. Dalam lif, tap kad di slot bawah butang, kemudian tekan 8. Untuk keluar semula, tekan butang putih DOOR EXIT, kemudian tarik.' },
        route: [
          { n: 'G1', img: 'assets/guide/kj-l1-1-door.jpg', t: { en: 'L1 lift-lobby door (green bin beside it)', ms: 'Pintu lobi lif T1 (tong hijau di sebelah)' } },
          { n: 'G2', img: 'assets/guide/kj-l1-2-reader.jpg', t: { en: 'Tap card on the reader LEFT of the door → push', ms: 'Tap kad pada reader di KIRI pintu → tolak' } },
          { n: 'G3', img: 'assets/guide/kj-l1-3-lobby.jpg', t: { en: 'L1 lift lobby: normal lift, not the Fire Lift', ms: 'Lobi lif T1: lif biasa, elak Lif Bomba' } },
          { n: 'K', img: 'assets/guide/kj-exit-button.jpg', t: { en: 'Out to the car park (L1/L5): white DOOR EXIT → PULL. Not the blue button.', ms: 'Keluar ke parking (T1/T5): butang putih DOOR EXIT → TARIK. Bukan butang biru.' } }
        ] },
      { ig: 'assets/guide/kj-ig-smartlock.jpg', t: { en: 'Level 8 → smart door', ms: 'Tingkat 8 → pintu pintar' }, d: { en: 'On Level 8, step out of the lift and go straight. At the end turn RIGHT and keep going straight, past the Refuse Room door on your right, until you find your unit number. At the smart lock, tap the CARD icon (just above the bell) → the digits light up → enter your door PIN, then #.', ms: 'Di Tingkat 8, keluar lif dan terus lurus. Di hujung belok KANAN dan terus lurus melepasi pintu Refuse Room di kanan, sehingga jumpa nombor unit anda. Pada kunci pintar, tekan ikon KAD (di atas loceng) → nombor menyala → masukkan PIN pintu, kemudian #.' },
        route: [
          { n: 'R1', img: 'assets/guide/kj-l8-1-lift.jpg', t: { en: 'Step out of the lift on L8 → go STRAIGHT', ms: 'Keluar lif T8 → terus LURUS' } },
          { n: 'R2', img: 'assets/guide/kj-l8-2-right.jpg', t: { en: 'At the end → turn RIGHT', ms: 'Di hujung → belok KANAN' } },
          { n: 'R3', img: 'assets/guide/kj-l8-3-straight.jpg', t: { en: 'Keep going STRAIGHT', ms: 'Terus LURUS' } },
          { n: 'R4', img: 'assets/guide/kj-l8-4-refuse.jpg', t: { en: 'Refuse Room door on your RIGHT → keep going', ms: 'Pintu Refuse Room di KANAN → terus lurus' } },
          { n: 'R5', img: 'assets/guide/kj-l8-5-corridor.jpg', t: { en: 'Straight on, look for your unit number', ms: 'Terus lurus, cari nombor unit anda' } },
          { n: 'R6', img: 'assets/guide/kj-l8-6-unit.jpg', t: { en: 'Your unit door (number shown in Access)', ms: 'Pintu unit anda (nombor dalam Akses)' } },
          { n: 'R7', img: 'assets/guide/kj-l8-7-lock.jpg', t: { en: 'Tap the CARD icon (just above the bell)', ms: 'Tekan ikon KAD (di atas loceng)' } },
          { n: 'R8', img: 'assets/guide/kj-l8-8-keypad.jpg', t: { en: 'Digits light up → enter your PIN', ms: 'Nombor menyala → masukkan PIN' } },
          { n: 'R9', img: 'assets/guide/kj-l8-9-open.jpg', t: { en: 'Green light → open the door', ms: 'Lampu HIJAU → buka pintu' } }
        ], secret: ['unit_number', 'door_pin'] }
    ],
    ehailing: { en: 'Get dropped off outside the residence entrance and follow the walking route to Block B. No vehicle QR needed — the host will guide you to the Mail Room.', ms: 'Turun di luar pintu masuk residence dan ikut laluan pejalan kaki ke Blok B. Visitor QR kereta tidak diperlukan — host akan bantu panduan ke Mail Room.' },
    checkoutBefore: [
      { en: 'WET & FOOD WASTE first (a must): leftovers, drinks, fruit peel, Grab and fast-food boxes — tie them up and take them to the Refuse Room next to the unit (middle door of three). Left behind, they breed cockroaches and ants within a day.', ms: 'SAMPAH BASAH & SISA MAKANAN dahulu (wajib): lebihan makanan, air, kulit buah, kotak Grab dan makanan segera — ikat dan bawa ke Refuse Room sebelah rumah (pintu tengah dari tiga). Kalau ditinggal, dalam sehari jadi tempat lipas dan semut membiak.' },
      { en: 'Then ALL other rubbish in the bins (bedrooms, bathroom, kitchen) — tie and throw it too. Spare bags are under the gas hob.', ms: 'Kemudian SEMUA sampah lain dalam tong (bilik, bilik air, dapur) — ikat dan buang juga. Plastik ganti ada di bawah dapur gas.' },
      { en: 'Empty the fridge and freezer of your food and drinks.', ms: 'Kosongkan peti sejuk & freezer daripada makanan dan minuman anda.' },
      { en: 'Wash, dry and put away used dishes, cups and cutlery; leave the sink empty.', ms: 'Basuh, keringkan dan simpan pinggan, cawan dan sudu; biar sinki kosong.' },
      { en: 'Towels: gather all used towels and leave them neatly on the table.', ms: 'Tuala: kumpul semua tuala yang digunakan dan letak elok, kemas di atas meja.' },
      { en: 'Used sheets & pillowcases stay on the bed — never in the bathroom or on a wet floor.', ms: 'Cadar & sarung bantal yang digunakan biar di atas katil — jangan dalam bilik air atau atas lantai basah.' },
      { en: 'Put mattresses, pillows, blankets, furniture and remotes back where they were.', ms: 'Kemas semula tilam, bantal, selimut, perabot dan remote ke tempat asal.' },
      { en: 'Used the mop, vacuum or cloths? Put them back neatly.', ms: 'Guna mop, vakum atau kain lap? Simpan semula dengan kemas.' },
      { en: 'Anything broken or stained? WhatsApp the host before you leave.', ms: 'Ada yang rosak atau kotor? WhatsApp host sebelum keluar.' },
      { en: 'Switch EVERYTHING off: aircond, fans, lights, water heater, TV; unplug chargers. Close all taps and windows.', ms: 'Tutup SEMUA: aircond, kipas, lampu, water heater, TV; cabut pengecas. Tutup semua paip dan tingkap.' },
      { en: 'Last look: under the beds, wardrobe, bathroom hooks, sockets (chargers!).', ms: 'Semak kali terakhir: bawah katil, almari, penyangkut bilik air, soket (pengecas!).' },
      { en: 'Close the door firmly (auto-lock), lift the handle UP for double lock, and keep the access card with you.', ms: 'Tutup pintu rapat (auto lock), angkat pemegang ke ATAS untuk double lock, dan simpan kad akses bersama.' }
    ],
    checkoutRoute: [
      { en: 'Car at Resident Parking Level 5? Drive down FIRST, before returning the card — without the card you cannot get back up. (Have a second car at Visitor Level 1? That driver can return the card directly; the L5 steps are not needed.)', ms: 'Kereta di Resident Parking Tingkat 5? Turun dengan kereta DULU, sebelum pulangkan kad — tanpa kad anda tidak boleh naik semula. (Ada kereta kedua di Visitor Tingkat 1? Pemandu itu boleh terus pulangkan kad; langkah T5 tidak perlu.)' },
      { en: 'Leave YOUR BAY, turn LEFT and go straight following the EXIT signs. Turn RIGHT, then RIGHT again, then LEFT at the ← EXIT sign.', ms: 'Keluar dari LOT ANDA, belok KIRI dan lurus ikut papan EXIT. Belok KANAN, kemudian KANAN lagi, kemudian KIRI di papan ← EXIT.',
        route: [
          { n: 'K1', img: 'assets/guide/kj-co-1-exit.jpg', t: { en: 'Leave YOUR BAY: LEFT, follow the EXIT signs', ms: 'Keluar LOT ANDA: KIRI, ikut papan EXIT' } },
          { n: 'K2', img: 'assets/guide/kj-co-2-right.jpg', t: { en: 'Turn RIGHT, then RIGHT again', ms: 'Belok KANAN, kemudian KANAN lagi' } },
          { n: 'K3', img: 'assets/guide/kj-co-3-left.jpg', t: { en: '← EXIT sign: turn LEFT', ms: 'Papan ← EXIT: belok KIRI' } }
        ] },
      { en: 'You will see the down ramp marked L4. The ramp is NARROW — drive slowly and keep clear of the walls. Go all the way down.', ms: 'Anda akan nampak ramp turun bertanda L4. Ramp ini SEMPIT — pandu perlahan dan jaga kereta jangan bergesel dinding. Turun terus sampai ke bawah.',
        route: [
          { n: 'K4', img: 'assets/guide/kj-co-4-ramp.jpg', t: { en: 'L4 down ramp: NARROW, drive slowly', ms: 'Ramp turun L4: SEMPIT, pandu perlahan' } },
          { n: 'K5', img: 'assets/guide/kj-co-5-down.jpg', t: { en: 'Keep going down to the bottom', ms: 'Turun terus sampai ke bawah' } }
        ] },
      { en: 'At the bottom (L2) follow the road arrow into the open-air car park and park in any empty VISITOR bay. This car park is only for a short stop at checkout.', ms: 'Di hujung ramp (L2) ikut anak panah di jalan ke parking terbuka dan parking di mana-mana petak VISITOR yang kosong. Parking ini khas untuk berhenti sekejap semasa checkout.',
        route: [
          { n: 'K6', img: 'assets/guide/kj-co-6-l2.jpg', t: { en: 'Bottom of the ramp (L2): follow the arrow', ms: 'Hujung ramp (L2): ikut anak panah' } },
          { n: 'K7', img: 'assets/guide/kj-co-7-open.jpg', t: { en: 'Straight on to the open-air car park', ms: 'Terus ke parking terbuka' } },
          { n: 'K8', img: 'assets/guide/kj-co-8-park.jpg', t: { en: 'Park in an empty VISITOR bay', ms: 'Parking di petak VISITOR yang kosong' } },
          { n: 'K9', img: 'assets/guide/kj-co-9-overview.jpg', t: { en: 'Open-air car park · checkout stop only', ms: 'Parking terbuka · khas berhenti checkout' } }
        ] },
      { en: 'Walk to the stairs right in front of the visitor bays and go down. At the bottom turn RIGHT and walk straight — you will pass the automatic mailbox. Keep going and turn LEFT into Mail Room Block B.', ms: 'Jalan ke tangga betul-betul di depan petak visitor dan turun. Di bawah belok KANAN dan jalan lurus — anda akan lalu mailbox automatik. Terus, kemudian belok KIRI ke Mail Room Blok B.',
        route: [
          { n: 'J1', img: 'assets/guide/kj-co-w1-stairs.jpg', t: { en: 'Stairs down, in front of the visitor bays', ms: 'Tangga turun, depan petak visitor' } },
          { n: 'J2', img: 'assets/guide/kj-co-w2-down.jpg', t: { en: 'Go down the stairs', ms: 'Turun tangga' } },
          { n: 'J3', img: 'assets/guide/kj-co-w3-bottom.jpg', t: { en: 'All the way down', ms: 'Turun sampai bawah' } },
          { n: 'J4', img: 'assets/guide/kj-co-w4-right.jpg', t: { en: 'At the bottom: turn RIGHT', ms: 'Di bawah: belok KANAN' } },
          { n: 'J5', img: 'assets/guide/kj-co-w5-straight.jpg', t: { en: 'Walk straight', ms: 'Jalan TERUS' } },
          { n: 'J6', img: 'assets/guide/kj-co-w6-mail.jpg', t: { en: 'Straight on, then LEFT to Mail Room Block B', ms: 'Terus, kemudian KIRI ke Mail Room Blok B' } }
        ] },
      { ig: 'assets/guide/kj-ig-mailbox.jpg', en: 'Open your mailbox with the PIN (shown in Access once approved). Put the card and ALL keys inside neatly, record a short video or take a photo as proof, then close it.', ms: 'Buka mailbox anda dengan PIN (dipaparkan dalam Akses selepas lulus). Letak kad dan SEMUA kunci dengan elok, rakam video pendek atau ambil gambar sebagai bukti, kemudian tutup.',
        route: [
          { n: 'M1', img: 'assets/guide/kj-mr-1-entrance.jpg', t: { en: 'Mail Room Block B entrance (by the Visitor bays)', ms: 'Pintu masuk Mail Room Blok B (sebelah parking Visitor)' } },
          { n: 'M2', img: 'assets/guide/kj-mr-2-sign.jpg', t: { en: 'Sign: “Mail Room Block B”', ms: 'Papan “Mail Room Block B”' } },
          { n: 'M3', img: 'assets/guide/kj-mr-3-inside.jpg', t: { en: 'Walk in → go LEFT', ms: 'Masuk → pergi ke KIRI' } },
          { n: 'M4', img: 'assets/guide/kj-mr-4-row.jpg', t: { en: 'Find the only mailbox with a black digital keypad', ms: 'Cari satu-satunya mailbox berkunci digital hitam' } },
          { n: 'M5', img: 'assets/guide/kj-mr-5-box.jpg', t: { en: 'Your mailbox: label shown in Access once approved', ms: 'Mailbox anda: label dipaparkan dalam Akses selepas lulus' } }
        ] },
      { en: 'Walk back to your car. From the open-air car park turn LEFT and follow the one-way road (JALAN SEHALA) and the arrows to the guard exit. Use the RIGHT lane beside the guard (Visitor) — you no longer have a card, so the guard opens the barrier manually. The LEFT lane is for residents with a card.', ms: 'Kembali ke kereta. Dari parking terbuka belok KIRI dan ikut jalan sehala (JALAN SEHALA) serta anak panah ke pondok guard. Guna lorong KANAN sebelah guard (Visitor) — anda tiada kad lagi, jadi guard akan buka palang secara manual. Lorong KIRI untuk resident yang ada kad.',
        route: [
          { n: 'E1', img: 'assets/guide/kj-co-e1-oneway.jpg', t: { en: 'From the open-air car park: LEFT, follow JALAN SEHALA', ms: 'Dari parking terbuka: KIRI, ikut JALAN SEHALA' } },
          { n: 'E2', img: 'assets/guide/kj-co-e2-road.jpg', t: { en: 'Follow the arrows straight to the guardhouse', ms: 'Ikut anak panah terus ke pondok guard' } },
          { n: 'E3', img: 'assets/guide/kj-co-e3-lanes.jpg', t: { en: 'Exit barrier: use the RIGHT lane (Visitor)', ms: 'Palang keluar: guna lorong KANAN (Visitor)' } },
          { n: 'E4', img: 'assets/guide/kj-co-e4-reader.jpg', t: { en: 'LEFT lane = Resident card reader (not for checkout)', ms: 'Lorong KIRI = reader kad Resident (bukan untuk checkout)' } }
        ] }
    ],
    videos: [
      { id: 'wiRI6faw5-A', no: '01', g: 'arrive', mode: 'car', t: { en: 'Self check-in by car', ms: 'Check-in kereta sendiri' } },
      { id: '8t1aZxwLDYQ', no: '02', g: 'arrive', mode: 'car', t: { en: 'Visitor parking → Resident parking', ms: 'Parking Visitor → Parking Resident' } },
      { id: 'Sj_1OgEiPt8', no: '03', g: 'arrive', mode: 'ehailing', short: true, t: { en: 'Self check-in by taxi / e-hailing', ms: 'Check-in teksi / e-hailing' } },
      { id: 'h_lMM3YoZvs', no: '04', g: 'co-before', mode: 'all', short: true, t: { en: 'Refuse room location', ms: 'Lokasi bilik sampah' } },
      { id: 'rqveOit2N8c', no: '05', g: 'checkout', mode: 'car', t: { en: 'Self checkout by car', ms: 'Checkout kereta sendiri' } },
      { id: 'dr77CX0Wyrk', no: '06', g: 'checkout', mode: 'ehailing', short: true, t: { en: 'Self checkout by Grab / e-hailing', ms: 'Checkout Grab / e-hailing' } },
      { id: 'TNQ9j2p5Tz0', no: '07', g: 'house', mode: 'all', short: true, t: { en: 'Level 6: pool & facilities', ms: 'Tingkat 6: kolam & kemudahan' } },
      { id: 'TNZNH8U51Zw', no: '08', g: 'house', mode: 'all', short: true, t: { en: 'Rooftop L27 · Sky Garden', ms: 'Rooftop T27 · Sky Garden' } }
    ],
    rules: [
      { ic: 'nosmoke', en: 'No smoking or vaping', ms: 'Dilarang merokok & vape' },
      { ic: 'paw', en: 'No pets', ms: 'Tiada haiwan peliharaan' },
      { ic: 'party', en: 'No parties or noisy gatherings', ms: 'Tiada parti / perhimpunan bising' },
      { ic: 'ban', en: 'No alcohol, durian or strong-odour food', ms: 'Tiada alkohol, durian atau makanan berbau kuat' },
      { ic: 'moon', en: 'Quiet hours 10 PM – 8 AM', ms: 'Waktu senyap 10 malam – 8 pagi' },
      { ic: 'bulb', en: 'Switch off lights, TV & AC when not in use', ms: 'Tutup lampu, TV & aircond bila tidak digunakan' },
      { ic: 'trash', en: 'ALL food waste (wet or dry) and takeaway packaging goes to the Refuse Room next to the unit, the same day — see video 04', ms: 'SEMUA sisa makanan (basah atau kering) dan bungkusan Grab dibuang ke Refuse Room sebelah rumah pada hari yang sama — lihat video 04' },
      { ic: 'bed', en: 'Put mattresses, pillows, blankets and furniture back where they were', ms: 'Kemas semula tilam, bantal, selimut dan perabot ke kedudukan asal' },
      { ic: 'bath', en: 'Never leave used sheets or towels in the bathroom — leave them on the bed', ms: 'Jangan tinggal cadar atau tuala kotor dalam bilik air — letak atas katil' },
      { ic: 'broom', en: 'Used the mop, vacuum or cloths? Clean them and put them back neatly', ms: 'Guna mop, vakum atau kain lap? Bersihkan dan simpan semula dengan kemas' },
      { ic: 'alert', en: 'Damage or stained sheets? WhatsApp the host right away — unreported damage may be deducted from the deposit', ms: 'Ada kerosakan atau cadar kotor? WhatsApp host segera — kerosakan yang tidak dimaklumkan berisiko dipotong daripada deposit' },
      { ic: 'sofa', en: 'Handle items with care; don’t move furniture without permission', ms: 'Jaga barang; jangan alih perabot tanpa izin' },
      { ic: 'users', en: 'Maximum ' + SH.FACTS.kj.maxGuests + ' guests — strictly enforced', ms: 'Maksimum ' + SH.FACTS.kj.maxGuests + ' tetamu — dikuatkuasakan' },
      { ic: 'kid', en: 'Supervise children at the pool & playground', ms: 'Awasi kanak-kanak di kolam & taman permainan' },
      { ic: 'clock', en: 'Check out by 11:00 AM', ms: 'Checkout sebelum 11:00 pagi' }
    ],
    refundDays: SH.FACTS.kj.refundDays, refundOk: SH.FACTS.kj.refundOk
  },

  kk: {
    id: 'kk', short: 'Sutera Bay',
    name: 'SafeHauss @ Sutera Bay',
    area: { en: 'Sadong Jaya, Kota Kinabalu, Sabah', ms: 'Sadong Jaya, Kota Kinabalu, Sabah' },
    tz: 'Asia/Kuching',
    locationPublic: { en: 'Tower A · Level 10', ms: 'Tower A · Tingkat 10' },
    maps: 'https://maps.app.goo.gl/dY5bj2EKNeamYUkg6?g_st=ic',
    waze: 'https://waze.com/ul?q=' + encodeURIComponent('Sutera Bay Tower A Kota Kinabalu') + '&navigate=yes',
    hero: 'assets/photos/kk-lobby.jpg',
    galleryHome: ['kk-room1.jpg', 'kk-r2-beds-dining.jpg', 'kk-room2-bedroom.jpg', 'kk-view.jpg', 'kk-pool-deck.jpg', 'kk-lobby.jpg', 'kk-r1-beds-window.jpg', 'kk-r2-kitchen-wide.jpg', 'kk-r1-night.jpg', 'kk-r2-living-day.jpg'],
    address: 'Sutera Bay, Tower A, Kota Kinabalu, Sabah',
    dropoff: { en: 'Drop-off: “Sutera Bay, Tower A main lobby”.', ms: 'Turun di: “Sutera Bay, lobi utama Tower A”.' },
    homeTips: [
      { ic: 'door', t: { en: 'Your space only', ms: 'Ruang anda sahaja' }, d: { en: 'Room 1 & Room 2 share the main entrance but each has its own door.', ms: 'Room 1 & Room 2 kongsi pintu utama, setiap satu ada pintu sendiri.' } },
      { ic: 'sun', t: { en: 'Aircond', ms: 'Aircond' }, d: { en: 'Use COOL mode and switch off when you go out.', ms: 'Guna mod COOL dan matikan bila keluar.' } },
      { ic: 'key', t: { en: 'Cards & keys', ms: 'Kad & kunci' }, d: { en: 'Keep all cards & keys with you — the lift needs the card.', ms: 'Simpan semua kad & kunci — lif perlukan kad.' } },
      { ic: 'cook', t: { en: 'Kitchenette', ms: 'Kitchenette' }, d: { en: 'Never leave cooking unattended. Wash used items before checkout.', ms: 'Jangan tinggal masakan tanpa pengawasan. Basuh barang sebelum checkout.' } },
      { ic: 'trash', t: { en: 'Rubbish', ms: 'Sampah' }, d: { en: 'Tie bags; nothing left in the corridor.', ms: 'Ikat beg sampah; jangan tinggal di koridor.' } }
    ],
    checkIn: SH.FACTS.checkIn.label, checkOut: SH.FACTS.checkOut.label,
    support: { en: 'Host support 9:00 AM – 9:00 PM', ms: 'Bantuan host 9:00 pagi – 9:00 malam' },
    whatsapp: '60177699017',
    youtube: 'https://www.youtube.com/@safehauss.101',
    review: null,
    units: {
      room1: { label: { en: 'Room 1 · Studio', ms: 'Room 1 · Studio' }, max: SH.FACTS.kk.max.room1, card: 'ROOM 1',
        beds: [{ en: '1 queen + 1 single', ms: '1 queen + 1 single' }], deposit: SH.FACTS.kk.deposit,
        airbnb: 'https://airbnb.com/h/safehauss-suterabay-room1', hero: 'assets/photos/kk-room1.jpg' },
      room2: { label: { en: 'Room 2 · Family apartment', ms: 'Room 2 · Apartment keluarga' }, max: SH.FACTS.kk.max.room2, card: 'ROOM 2',
        beds: [{ en: 'Bedroom: 1 queen', ms: 'Bilik: 1 queen' }, { en: 'Living area: 2 singles', ms: 'Ruang tamu: 2 single' }], deposit: SH.FACTS.kk.deposit,
        airbnb: 'https://airbnb.com/h/safehauss-suterabay-room2', hero: 'assets/photos/kk-room2-living.jpg' },
      entire: { label: { en: 'Entire Home · both spaces', ms: 'Seluruh Rumah · kedua-dua ruang' }, max: SH.FACTS.kk.max.entire, card: 'MASTER ROOM',
        beds: [{ en: '2 queens + 3 singles (5 beds)', ms: '2 queen + 3 single (5 katil)' }], deposit: SH.FACTS.kk.deposit,
        airbnb: 'https://airbnb.com/h/safehauss-suterabay-entirehome', hero: 'assets/photos/kk-exterior-1.jpg' }
    },
    dualKey: { en: 'Dual-key home: Room 1 and Room 2 share one main entrance, but each has its own door. There is no internal connecting door. Stay only within your booked space.', ms: 'Rumah dual-key: Room 1 dan Room 2 berkongsi pintu masuk utama, tetapi setiap satu ada pintu sendiri. Tiada pintu dalaman yang menyambung. Gunakan ruang yang ditempah sahaja.' },
    highlights: [
      { ic: 'pool', en: 'Shared pool · Level 5', ms: 'Kolam berkongsi · Tingkat 5' },
      { ic: 'wifi', en: 'Open Wi-Fi on Level 10', ms: 'Wi-Fi terbuka di Tingkat 10' },
      { ic: 'cook', en: 'Kitchenette, fridge, microwave', ms: 'Kitchenette, peti sejuk, microwave' },
      { ic: 'car', en: 'Paid parking · first 15 min free · RM2 first 2 h · RM1/h after', ms: 'Parking berbayar · 15 min pertama percuma · RM2 2 jam pertama · RM1/jam seterusnya' },
      { ic: 'key', en: 'Self check-in', ms: 'Self check-in' },
      { ic: 'view', en: 'City & river view', ms: 'Pemandangan bandar & sungai' }
    ],
    gallery: [
      ['kk-room1.jpg', 'Room 1 · Studio beds', 'Room 1 · Katil studio', 'room1', 'unit'],
      ['kk-r1-beds-window.jpg', 'Room 1 · beds by the window', 'Room 1 · katil tepi tingkap', 'room1', 'unit'],
      ['kk-r1-beds-tv.jpg', 'Room 1 · beds & TV', 'Room 1 · katil & TV', 'room1', 'unit'],
      ['kk-r1-night.jpg', 'Room 1 · at night', 'Room 1 · waktu malam', 'room1', 'unit'],
      ['kk-r1-beds-ironing.jpg', 'Room 1 · beds, clothes rack & ironing board', 'Room 1 · katil, rak baju & papan seterika', 'room1', 'unit'],
      ['kk-room1-kitchen.jpg', 'Room 1 · Kitchenette', 'Room 1 · Kitchenette', 'room1', 'unit'],
      ['kk-r1-bathroom.jpg', 'Room 1 · bathroom', 'Room 1 · bilik air', 'room1', 'unit'],
      ['kk-r1-bathroom-2.jpg', 'Room 1 · bathroom & sink', 'Room 1 · bilik air & sinki', 'room1', 'unit'],
      ['kk-r1-shower.jpg', 'Room 1 · shower with water heater', 'Room 1 · pancuran & pemanas air', 'room1', 'unit'],
      ['kk-room2-living.jpg', 'Room 2 · Living area (2 singles)', 'Room 2 · Ruang tamu (2 single)', 'room2', 'unit'],
      ['kk-r2-beds-dining.jpg', 'Room 2 · single beds & dining table', 'Room 2 · katil single & meja makan', 'room2', 'unit'],
      ['kk-r2-living-day.jpg', 'Room 2 · living area by day', 'Room 2 · ruang tamu waktu siang', 'room2', 'unit'],
      ['kk-r2-dining-tv.jpg', 'Room 2 · dining table, TV & window', 'Room 2 · meja makan, TV & tingkap', 'room2', 'unit'],
      ['kk-r2-beds-kitchen.jpg', 'Room 2 · from the beds to the kitchen', 'Room 2 · dari katil ke dapur', 'room2', 'unit'],
      ['kk-r2-overview-warm.jpg', 'Room 2 · evening mood lighting', 'Room 2 · lampu suasana waktu malam', 'room2', 'unit'],
      ['kk-r2-beds-warm.jpg', 'Room 2 · single beds, warm light', 'Room 2 · katil single, lampu hangat', 'room2', 'unit'],
      ['kk-r2-beds-window.jpg', 'Room 2 · single beds by the window', 'Room 2 · katil single tepi tingkap', 'room2', 'unit'],
      ['kk-r2-single-beds.jpg', 'Room 2 · single beds', 'Room 2 · katil single', 'room2', 'unit'],
      ['kk-r2-living-tv.jpg', 'Room 2 · Smart TV', 'Room 2 · Smart TV', 'room2', 'unit'],
      ['kk-r2-overview-kitchen.jpg', 'Room 2 · view to the entrance', 'Room 2 · pandangan ke pintu', 'room2', 'unit'],
      ['kk-room2-bedroom.jpg', 'Room 2 · Queen bedroom', 'Room 2 · Bilik queen', 'room2', 'unit'],
      ['kk-r2-bedroom-window.jpg', 'Room 2 · bedroom window', 'Room 2 · tingkap bilik', 'room2', 'unit'],
      ['kk-r2-bed-detail.jpg', 'Room 2 · fresh linen', 'Room 2 · cadar bersih', 'room2', 'unit'],
      ['kk-r2-bedroom-night.jpg', 'Room 2 · queen bedroom at night', 'Room 2 · bilik queen waktu malam', 'room2', 'unit'],
      ['kk-room2-dining.jpg', 'Room 2 · Dining', 'Room 2 · Ruang makan', 'room2', 'unit'],
      ['kk-room2-kitchen.jpg', 'Room 2 · Kitchenette', 'Room 2 · Kitchenette', 'room2', 'unit'],
      ['kk-r2-kitchenette.jpg', 'Room 2 · kitchenette appliances', 'Room 2 · peralatan kitchenette', 'room2', 'unit'],
      ['kk-r2-kitchen-wide.jpg', 'Room 2 · L-shaped kitchen, fridge & microwave', 'Room 2 · dapur L, peti sejuk & microwave', 'room2', 'unit'],
      ['kk-r2-sink.jpg', 'Room 2 · sink, water filter & kettle', 'Room 2 · sinki, penapis air & cerek', 'room2', 'unit'],
      ['kk-r2-bathroom.jpg', 'Room 2 · bathroom', 'Room 2 · bilik air', 'room2', 'unit'],
      ['kk-r2-bathroom-2.jpg', 'Room 2 · bathroom & sink', 'Room 2 · bilik air & sinki', 'room2', 'unit'],
      ['kk-view.jpg', 'City & river view', 'Pemandangan bandar & sungai', 'all', 'unit'],
      ['kk-view-city.jpg', 'View · city & sea', 'Pemandangan · bandar & laut', 'all', 'unit'],
      ['kk-view-river.jpg', 'View · river & bridge', 'Pemandangan · sungai & jambatan', 'all', 'unit'],
      ['kk-pool.jpg', 'Shared pool · Level 5', 'Kolam berkongsi · Tingkat 5', 'all', 'fac'],
      ['kk-pool-garden.jpg', 'Pool garden', 'Taman kolam', 'all', 'fac'],
      ['kk-pool-deck.jpg', 'Pool deck & shaded benches', 'Dek kolam & bangku berteduh', 'all', 'fac'],
      ['kk-lobby.jpg', 'Tower A lobby', 'Lobi Tower A', 'all', 'bld'],
      ['kk-exterior-1.jpg', 'Sutera Bay building', 'Bangunan Sutera Bay', 'all', 'bld'],
      ['kk-exterior-2.jpg', 'Sutera Bay · another view', 'Sutera Bay · sudut lain', 'all', 'bld'],
      ['kk-atm.jpg', 'ATM in the building', 'ATM dalam bangunan', 'all', 'bld'],
      ['../guide/kk-step1-lobby-left.jpg', 'Step 1 · Lobby → turn LEFT', 'Langkah 1 · Lobi → belok KIRI', 'all', 'bld'],
      ['../guide/kk-step3-cards.jpg', 'Step 3 · Card labels', 'Langkah 3 · Label kad', 'all', 'bld'],
      ['../guide/kk-step4-lift.jpg', 'Step 4 · Lobby → RIGHT to lift', 'Langkah 4 · Lobi → KANAN ke lif', 'all', 'bld'],
      ['kk-near-citisuper.jpg', 'CitiSuper convenience store', 'Kedai serbaneka CitiSuper', 'all', 'near'],
      ['kk-near-secretrecipe.jpg', 'Secret Recipe café', 'Kafe Secret Recipe', 'all', 'near'],
      ['kk-near-laundry.jpg', 'Self-service laundry', 'Dobi layan diri', 'all', 'near'],
      ['kk-near-laundry-2.jpg', 'MyDobi coin laundry', 'Dobi syiling MyDobi', 'all', 'near']
    ],
    facilities: [
      { ic: 'pool', t: { en: 'Shared swimming pool', ms: 'Kolam renang berkongsi' }, where: SH.FACTS.kk.pool.where, hours: SH.FACTS.kk.pool.hours, notes: { en: 'Shared with residents. Proper swimwear, supervise children, follow management notices. Hours may change during maintenance.', ms: 'Dikongsi dengan penghuni. Pakaian renang sesuai, awasi kanak-kanak, patuhi notis pengurusan. Waktu boleh berubah semasa penyelenggaraan.' } },
      { ic: 'wifi', t: { en: 'Open Wi-Fi', ms: 'Wi-Fi terbuka' }, where: SH.FACTS.kk.wifi.where, hours: { en: 'Subject to building management', ms: 'Tertakluk pengurusan bangunan' }, notes: { en: 'Open Wi-Fi for Level 10. Open your phone’s Wi-Fi settings and choose the open network available on Level 10.', ms: 'Wi-Fi terbuka untuk Tingkat 10. Buka tetapan Wi-Fi telefon dan pilih rangkaian terbuka di Tingkat 10.' } }
    ],
    facilityNote: { en: 'Hours, rates and access follow current building-management rules. On-site signs always prevail.', ms: 'Waktu, kadar dan akses tertakluk peraturan semasa pengurusan. Papan tanda di lokasi sentiasa diutamakan.' },
    wifi: { network: { en: 'Open Wi-Fi · Level 10', ms: 'Wi-Fi terbuka · Tingkat 10' }, en: 'No password needed for the open Level 10 network. If unsure which network, WhatsApp the host.', ms: 'Tiada kata laluan untuk rangkaian terbuka Tingkat 10. Jika tidak pasti, WhatsApp host.' },
    parking: {
      type: 'paid',
      summary: { en: 'No dedicated or free parking bay. Paid parking is available inside the Sutera Bay building, subject to availability.', ms: 'Tiada petak parking khas atau percuma. Parking berbayar tersedia dalam bangunan Sutera Bay, tertakluk kekosongan.' },
      rates: [
        { en: 'First 15 minutes', ms: '15 minit pertama', v: { en: 'FREE', ms: 'PERCUMA' } },
        { en: 'First 2 hours', ms: '2 jam pertama', v: 'RM2.00' },
        { en: 'Each additional hour', ms: 'Setiap jam berikutnya', v: 'RM1.00' }
      ],
      points: [
        { en: 'Park in any empty bay that is NOT marked RESERVED. No bay number needed.', ms: 'Parking di mana-mana petak kosong yang TIADA label RESERVED. Tiada nombor petak diperlukan.' },
        { en: 'Parking fees are separate from your accommodation charges.', ms: 'Bayaran parking berasingan daripada caj penginapan.' },
        { en: 'Alternative: ground-floor shop-lot parking, subject to space and council signs.', ms: 'Alternatif: parking kedai di aras bawah, tertakluk ruang dan papan tanda Majlis.' },
        { en: 'Parking at shop lots overnight? Move your car before business hours to avoid possible DBKK fines.', ms: 'Parking di kedai semalaman? Alihkan kereta sebelum waktu perniagaan untuk elak saman DBKK.' },
        { en: 'Never park in restricted areas. Follow parking signs and local regulations.', ms: 'Jangan parking di kawasan larangan. Patuhi papan tanda dan peraturan tempatan.' }
      ]
    },
    checkinSummary: [
      { en: 'Enter Tower A main lobby', ms: 'Masuk lobi utama Tower A' },
      { en: 'Turn LEFT to the mailbox area', ms: 'Belok KIRI ke kawasan mailbox' },
      { en: 'Open mailbox, take ONE card for your booking', ms: 'Buka mailbox, ambil SATU kad ikut tempahan' },
      { en: 'Back to lobby, go RIGHT to the lifts', ms: 'Kembali ke lobi, ikut KANAN ke lif' },
      { en: 'Tap card first, then press 10', ms: 'Tap kad dahulu, kemudian tekan 10' }
    ],
    checkinSteps: [
      { t: { en: 'Enter Tower A lobby', ms: 'Masuk lobi Tower A' }, d: { en: 'When you arrive at Sutera Bay, enter through the main lobby of Tower A.', ms: 'Apabila tiba di Sutera Bay, masuk melalui lobi utama Tower A.' }, img: 'assets/guide/kk-step1-lobby-left.jpg' },
      { t: { en: 'Turn LEFT to the mailboxes', ms: 'Belok KIRI ke mailbox' }, d: { en: 'Inside the lobby, the mailbox area is on your left. Follow the arrow in the photo.', ms: 'Dalam lobi, kawasan mailbox di sebelah kiri. Ikut arah anak panah dalam gambar.' } },
      { t: { en: 'Open your mailbox', ms: 'Buka mailbox anda' }, d: { en: 'Find your mailbox label. Enter the PIN slowly, one digit at a time → press OK → turn the knob.', ms: 'Cari label mailbox anda. Masukkan PIN perlahan-lahan, satu demi satu → tekan OK → pusing tombol.' }, img: 'assets/guide/kk-step2-mailbox.jpg', secret: ['mailbox_id', 'mailbox_pin'] },
      { t: { en: 'Take the RIGHT card', ms: 'Ambil kad yang BETUL' }, d: { en: 'Take ONLY the card labelled for your booking, plus its keys. Leave the other cards. Close the mailbox neatly.', ms: 'Ambil kad berlabel ikut tempahan SAHAJA, berserta kunci. Tinggalkan kad lain. Tutup semula mailbox dengan kemas.' }, img: 'assets/guide/kk-step3-cards.jpg', card: true },
      { t: { en: 'Back to lobby · go RIGHT', ms: 'Kembali ke lobi · ikut KANAN' }, d: { en: 'Walk back to the lobby; the lifts are on the right side.', ms: 'Patah balik ke lobi; kawasan lif di sebelah kanan.' }, img: 'assets/guide/kk-step4-lift.jpg' },
      { t: { en: 'Tap card, then press 10', ms: 'Tap kad, kemudian tekan 10' }, d: { en: 'In the lift, tap the access card on the reader FIRST. After it beeps, press Level 10.', ms: 'Dalam lif, tap kad akses pada reader DAHULU. Selepas dikesan, tekan Tingkat 10.' } },
      { t: { en: 'Enter your booked space only', ms: 'Masuk ruang yang ditempah sahaja' }, d: { en: 'Find your unit door on Level 10 and use the keys provided. Room 1 → Room 1 only. Room 2 → Room 2 only. Entire Home → both spaces.', ms: 'Cari pintu unit di Tingkat 10 dan guna kunci yang dibekalkan. Room 1 → Room 1 sahaja. Room 2 → Room 2 sahaja. Seluruh Rumah → kedua-dua ruang.' }, secret: ['unit_number'] }
    ],
    ehailing: { en: 'Ask your driver for “Sutera Bay, Tower A main lobby”. From the drop-off, walk straight into the Tower A lobby and follow the steps.', ms: 'Minta pemandu hantar ke “Sutera Bay, lobi utama Tower A”. Dari tempat turun, terus masuk lobi Tower A dan ikut langkah.' },
    checkoutBefore: [
      { en: 'Check beds, wardrobe, bathroom, chargers and kitchen — nothing left behind.', ms: 'Periksa katil, almari, bilik air, pengecas dan dapur — tiada barang tertinggal.' },
      { en: 'Wash dishes/cookware, tie rubbish and dispose of it in the permitted area (not the corridor).', ms: 'Basuh pinggan/peralatan, ikat sampah dan buang di tempat dibenarkan (bukan koridor).' },
      { en: 'Switch off lights, aircond, taps and appliances. Close windows and lock doors.', ms: 'Tutup lampu, aircond, paip dan peralatan elektrik. Tutup tingkap dan kunci pintu.' },
      { en: 'Keep ALL cards & keys until you finish using the lift.', ms: 'Bawa SEMUA kad & kunci sehingga selesai menggunakan lif.' }
    ],
    checkoutRoute: [
      { en: 'Take the lift down to the lobby with your cards and keys.', ms: 'Turun lif ke lobi bersama kad dan kunci.' },
      { en: 'Go to your mailbox, enter the PIN slowly → OK → turn the knob.', ms: 'Pergi ke mailbox, masukkan PIN perlahan → OK → pusing tombol.' },
      { en: 'Return your card and ALL keys for your booking.', ms: 'Pulangkan kad dan SEMUA kunci tempahan anda.' },
      { en: 'Take a photo of the card & keys inside the mailbox.', ms: 'Ambil gambar kad & kunci di dalam mailbox.' },
      { en: 'Upload it here (or WhatsApp the host) with “Checked out”.', ms: 'Muat naik di sini (atau WhatsApp host) bersama “Dah checkout”.' }
    ],
    videos: [
      { id: 'Memg7IbnD4U', no: '01', g: 'house', mode: 'all', unit: 'room1', short: true, t: { en: 'Room 1 · room tour', ms: 'Room 1 · lawatan bilik' } },
      { id: 'h_rmujLgfPs', no: '02', g: 'house', mode: 'all', unit: 'room2', short: true, t: { en: 'Room 2 · room tour', ms: 'Room 2 · lawatan bilik' } }
    ],
    rules: [
      { ic: 'nosmoke', en: 'No smoking or vaping', ms: 'Dilarang merokok & vape' },
      { ic: 'ban', en: 'No alcohol and no parties', ms: 'Tiada alkohol dan tiada parti' },
      { ic: 'paw', en: 'No pets', ms: 'Tiada haiwan peliharaan' },
      { ic: 'moon', en: 'Quiet hours 10 PM – 8 AM', ms: 'Waktu senyap 10 malam – 8 pagi' },
      { ic: 'cook', en: 'Cook safely; never leave cooking unattended', ms: 'Masak dengan selamat; jangan tinggalkan tanpa pengawasan' },
      { ic: 'trash', en: 'Tie rubbish; nothing left in the corridor', ms: 'Ikat sampah; jangan tinggal di koridor' },
      { ic: 'key', en: 'Protect cards, keys and privacy', ms: 'Jaga kad, kunci dan privasi' },
      { ic: 'door', en: 'Stay within your booked space only', ms: 'Gunakan ruang yang ditempah sahaja' },
      { ic: 'users', en: 'Max: Room 1 = 3 · Room 2 = 4 · Entire = 7', ms: 'Maks: Room 1 = 3 · Room 2 = 4 · Seluruh = 7' },
      { ic: 'clock', en: 'Check out by 11:00 AM', ms: 'Checkout sebelum 11:00 pagi' }
    ],
    refundDays: SH.FACTS.kk.refundDays, refundOk: SH.FACTS.kk.refundOk
  }
};


/* ---------------- Nearby places (opens Google Maps search; no distances claimed — owner to verify list) ---------------- */
SH.NEARBY = {
  kj: [
    { key: "onsite", ic: "home", t: {"ms": "Dalam bangunan", "en": "In the building"}, note: {"ms": "Kedai di aras komersial Residensi Rimbun — jalan kaki sahaja.", "en": "Shops on the Residensi Rimbun commercial level — walking distance."}, rich: true, items: [
      {"n": "CAFé by 7-Eleven", "area": "Aras komersial", "d": {"ms": "Kopi, sandwich, minuman, snek dan barang segera.", "en": "Coffee, sandwiches, drinks, snacks and essentials."}, "op": {"ms": "Isnin-Ahad | 24 jam", "en": "Mon-Sun | 24 hours"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "CAFé by 7-Eleven, Residensi Rimbun Kajang 2", "img": "assets/guide/kj-nb-7eleven.jpg", "near": true},
      {"n": "BilaBila Mart", "area": "Aras komersial", "d": {"ms": "Runcit, air minuman, makanan berbungkus dan keperluan harian.", "en": "Groceries, drinks, packed food and daily needs."}, "op": {"ms": "Isnin-Ahad | 7:00 PG-3:00 PG", "en": "Mon-Sun | 7:00 AM-3:00 AM"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "BilaBila Mart, Residensi Rimbun Kajang 2", "img": "assets/guide/kj-nb-bilabila.jpg", "near": true},
      {"n": "Mumin Mini Market", "area": "Aras komersial", "d": {"ms": "Makanan berbungkus, minuman, bahan runcit kecil.", "en": "Packed food, drinks and small groceries."}, "op": {"ms": "Anggaran 7:00 PG-2:00 PG", "en": "Approx. 7:00 AM-2:00 AM"}, "cl": {"ms": "Jumaat mungkin rehat sementara", "en": "May close briefly on Fridays"}, "q": "Mumin Mini Market, Residensi Rimbun Kajang 2", "img": "assets/guide/kj-nb-mumin-mart.jpg", "near": true},
      {"n": "Mumin Restaurant", "area": "Aras komersial", "d": {"ms": "Restoran dalam bangunan; semak menu dan status halal di premis.", "en": "Restaurant in the building; check the menu and halal status on site."}, "op": {"ms": "Semak waktu di premis", "en": "Check hours on site"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "Mumin Restaurant, Residensi Rimbun Kajang 2", "img": "assets/guide/kj-nb-mumin-resto.jpg", "near": true},
      {"n": "Washupp Lifestyle Laundry", "area": "Aras komersial", "d": {"ms": "Dobi layan diri dan pengeringan pakaian.", "en": "Self-service laundry and dryers."}, "op": {"ms": "Semak waktu di premis", "en": "Check hours on site"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "Washupp Lifestyle Laundry, Canopy Hills Kajang 2", "img": "assets/guide/kj-nb-washupp.jpg", "near": true},
      {"n": "Pustaka Ariff", "area": "Aras komersial", "d": {"ms": "Buku, alat tulis, fotostat dan barangan sekolah.", "en": "Books, stationery, photocopy and school items."}, "op": {"ms": "Semak waktu di premis", "en": "Check hours on site"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "Pustaka Ariff, Canopy Hills Kajang 2", "img": "assets/guide/kj-nb-pustaka.jpg", "near": true},
      {"n": "My Haircut Studio", "area": "Aras komersial", "d": {"ms": "Gunting rambut dan grooming.", "en": "Haircuts and grooming."}, "op": {"ms": "Semak waktu di premis", "en": "Check hours on site"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "Barber Shop, Residensi Rimbun Canopy Hills", "img": "assets/guide/kj-nb-barber.jpg", "near": true}
    ] },
    { key: "guard", ic: "map", t: {"ms": "Seberang jalan pondok guard", "en": "Across from the guardhouse"}, note: {"ms": "Kedai betul-betul di seberang jalan pintu masuk — jalan kaki.", "en": "Shops right across the road from the entrance — walking distance."}, rich: true, items: [
      {"n": "99 Speedmart", "area": "Kajang 2", "d": {"ms": "Barang runcit, minuman & snek.", "en": "Groceries, drinks & snacks."}, "op": {"ms": "Semak waktu di premis", "en": "Check hours on site"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "99 Speedmart Kajang 2 Canopy Hills", "near": true},
      {"n": "MIXUE", "area": "Kajang 2", "d": {"ms": "Aiskrim & minuman.", "en": "Ice cream & drinks."}, "op": {"ms": "Semak waktu di premis", "en": "Check hours on site"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "Mixue Kajang 2", "near": true},
      {"n": "Restoran Ayam Gepuk Tomyam Ayra", "area": "Kajang 2", "d": {"ms": "Ayam gepuk & tomyam.", "en": "Ayam gepuk & tom yam."}, "op": {"ms": "Semak waktu di premis", "en": "Check hours on site"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "Ayam Gepuk Tomyam Ayra Kajang 2", "near": true},
      {"n": "Restoran Mi Tarik Yi Ti Pa", "area": "Kajang 2", "d": {"ms": "Mi tarik.", "en": "Hand-pulled noodles."}, "op": {"ms": "Semak waktu di premis", "en": "Check hours on site"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "Mi Tarik Yi Ti Pa Kajang 2", "near": true}
    ] },
    { key: "late", ic: "moon", t: {"ms": "Makan lewat malam", "en": "Late-night food"}, note: {"ms": "Pilihan mamak / makanan segera untuk ketibaan lewat.", "en": "Mamak and fast food for late arrivals."}, rich: true, items: [
      {"n": "Restoran Al Sarifa", "area": "Taman Kajang Sentral", "d": {"ms": "Garlic naan, tandoori, roti canai, thosai.", "en": "Garlic naan, tandoori, roti canai, thosai."}, "op": {"ms": "Isnin-Ahad | 24 jam", "en": "Mon-Sun | 24 hours"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "Restoran Al Sarifa, Taman Kajang Sentral, Selangor, Malaysia", "est": ["±2-4 km", "6-10", "12-20"]},
      {"n": "Ayzas Bistro (Kajang Villa)", "area": "Jalan Kajang Villa, Persiaran Kajang 2", "d": {"ms": "Nasi kandar, naan, ayam tandoori dan makanan panas.", "en": "Nasi kandar, naan, tandoori chicken and hot meals."}, "op": {"ms": "Isnin-Ahad | 24 jam", "en": "Mon-Sun | 24 hours"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "Ayzas Bistro (Kajang Villa), Jalan Kajang Villa, Persiaran Kajang 2, Selangor, Malaysia", "est": ["±3-6 km", "7-13", "13-25"]},
      {"n": "Restoran Shafah Maju", "area": "Taman Villa Tropika, Kajang", "d": {"ms": "Roti canai, teh tarik, nasi kandar, mi goreng.", "en": "Roti canai, teh tarik, nasi kandar, fried noodles."}, "op": {"ms": "Isnin-Ahad | 24 jam", "en": "Mon-Sun | 24 hours"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "Restoran Shafah Maju, Taman Villa Tropika, Kajang, Selangor, Malaysia", "est": ["±3-6 km", "7-13", "13-25"]},
      {"n": "McDonald's Petronas Jalan Reko DT", "area": "Jalan Reko / Reko Sentral", "d": {"ms": "Burger, ayam goreng, kentang goreng, minuman.", "en": "Burgers, fried chicken, fries, drinks."}, "op": {"ms": "Isnin-Ahad | 24 jam (rujukan)", "en": "Mon-Sun | 24 hours (reference)"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "McDonald's Petronas Jalan Reko DT, Kajang", "est": ["±4-7 km", "9-15", "16-27"]},
      {"n": "Jamek Bistro", "area": "Jalan Sentosa Villa, Kajang", "d": {"ms": "Roti canai, nasi kandar, mee goreng, kari.", "en": "Roti canai, nasi kandar, fried noodles, curry."}, "op": {"ms": "Isnin-Ahad | 24 jam (listing)", "en": "Mon-Sun | 24 hours (listing)"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "Jamek Bistro, Jalan Sentosa Villa 1/1, Kajang", "extra": true}
    ] },
    { key: "breakfast", ic: "sun", t: {"ms": "Sarapan & brunch", "en": "Breakfast & brunch"}, note: {"ms": "Warung tradisional lebih sibuk selepas 8 pagi dan hujung minggu.", "en": "Traditional stalls get busier after 8 AM and at weekends."}, rich: true, items: [
      {"n": "Warung Sri Nangka Mad Zin", "area": "Kampung Teras Jernang, Bangi", "d": {"ms": "Roti canai Melayu, roti tampal, nasi lemak.", "en": "Malay roti canai, roti tampal, nasi lemak."}, "op": {"ms": "Selasa-Ahad | 6:30-11:00 PG", "en": "Tue-Sun | 6:30-11:00 AM"}, "cl": {"ms": "Isnin", "en": "Mon"}, "q": "Warung Sri Nangka Mad Zin, Kampung Teras Jernang, Bangi, Selangor, Malaysia", "est": ["±6-9 km", "12-18", "20-32"]},
      {"n": "Roti Canai D'Bukit", "area": "Sungai Ramal Dalam, Kajang", "d": {"ms": "Roti canai, roti telur, kari kambing.", "en": "Roti canai, egg roti, mutton curry."}, "op": {"ms": "Selasa-Ahad | 6:30 PG-12:00 TGH", "en": "Tue-Sun | 6:30 AM-12:00 noon"}, "cl": {"ms": "Isnin", "en": "Mon"}, "q": "Roti Canai D'Bukit, Sungai Ramal Dalam, Kajang, Selangor, Malaysia", "est": ["±7-10 km", "13-20", "22-35"]},
      {"n": "Warung Bunian", "area": "Kampung Sungai Merab, Kajang", "d": {"ms": "Nasi lemak telur bungkus, roti jiwa kacau.", "en": "Wrapped nasi lemak with egg, roti jiwa kacau."}, "op": {"ms": "Isn-Kha 7:30 PG-2 PTG | Jum-Ahd 7:30-11 PG", "en": "Mon-Thu 7:30 AM-2 PM | Fri-Sun 7:30-11 AM"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "Warung Bunian, Kampung Sungai Merab, Kajang, Selangor, Malaysia", "est": ["±11-16 km", "20-28", "30-48"], "extra": true}
    ] },
    { key: "lunch", ic: "cook", t: {"ms": "Lunch & masakan tempatan", "en": "Lunch & local food"}, note: {"ms": "Restoran Melayu, hidangan berkongsi dan lauk kampung.", "en": "Malay restaurants, sharing dishes and home-style food."}, rich: true, items: [
      {"n": "Warisan Pak Lang & Mak Lang", "area": "Taman Kajang Raya / Sungai Chua", "d": {"ms": "Nasi campur, ayam goreng panas, asam pedas, lauk kampung.", "en": "Mixed rice, hot fried chicken, asam pedas, kampung dishes."}, "op": {"ms": "Isnin-Sabtu | kira-kira 11 PG-3:30 PTG", "en": "Mon-Sat | about 11 AM-3:30 PM"}, "cl": {"ms": "Ahad (rujukan); Isnin pagi berubah", "en": "Sun (reference); Monday mornings vary"}, "q": "Restoran Warisan Pak Lang Mak Lang, Jalan Kajang Raya 1, Kajang", "est": ["±4-7 km", "9-15", "16-27"]},
      {"n": "Warung Kita @ Bangi", "area": "Kampung Sungai Tangkas", "d": {"ms": "Nasi manggey, ayam goreng, coconut shake.", "en": "Nasi manggey, fried chicken, coconut shake."}, "op": {"ms": "Isnin-Ahad | 8 PG-8 MLM (rujukan)", "en": "Mon-Sun | 8 AM-8 PM (reference)"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "Warung Kita @ Bangi, Kampung Sungai Tangkas, Selangor, Malaysia", "est": ["±4-7 km", "9-16", "17-28"]},
      {"n": "Nasi Padang Ampera Raya", "area": "Kajang", "d": {"ms": "Nasi padang, dendeng batokok, ayam pop.", "en": "Nasi padang, dendeng batokok, ayam pop."}, "op": {"ms": "Waktu perlu disahkan", "en": "Hours to be confirmed"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "Nasi Padang Ampera Raya, Kajang, Selangor, Malaysia"},
      {"n": "HOMST Kajang", "area": "Taman Prima Saujana, Kajang", "d": {"ms": "Chinese Muslim: butter prawn, salted egg, ikan stim.", "en": "Chinese Muslim: butter prawn, salted egg, steamed fish."}, "op": {"ms": "Isn-Kha 11 PG-10:30 MLM | Jum 3-11 MLM | Sab-Ahd 11:30 PG-11 MLM", "en": "Mon-Thu 11 AM-10:30 PM | Fri 3-11 PM | Sat-Sun 11:30 AM-11 PM"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "HOMST Kajang, Jalan Prima Saujana 1/1A, Kajang", "est": ["±4-7 km", "9-16", "17-29"]},
      {"n": "Restoran Mak Kimbong", "area": "Seksyen 4, Bandar Baru Bangi", "d": {"ms": "Sotong bakar sambal, ikan bakar, nasi campur dan ulam.", "en": "Grilled squid with sambal, grilled fish, mixed rice and ulam."}, "op": {"ms": "Selasa-Ahad | 7 PG-5 PTG", "en": "Tue-Sun | 7 AM-5 PM"}, "cl": {"ms": "Isnin", "en": "Mon"}, "q": "Restoran Mak Kimbong, Seksyen 4, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±7-10 km", "13-20", "22-35"]},
      {"n": "Moknab Nasi Kukus Daun Pisang", "area": "Seksyen 9, Bandar Baru Bangi", "d": {"ms": "Nasi kukus ayam berempah dan nasi kerabu.", "en": "Steamed rice with spiced chicken, nasi kerabu."}, "op": {"ms": "Jadual tidak seragam; semak terkini", "en": "Irregular hours; check before going"}, "cl": {"ms": "Hari tutup belum disahkan", "en": "Closing day not confirmed"}, "q": "Moknab Nasi Kukus Daun Pisang, Seksyen 9, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±7-10 km", "13-20", "22-35"]},
      {"n": "Itik Salai Masthar Sg Merab", "area": "Sungai Merab Luar, Kajang", "d": {"ms": "Itik salai masak lemak cili api dan lauk salai.", "en": "Smoked duck in spicy coconut gravy, smoked dishes."}, "op": {"ms": "Isnin-Ahad | sekitar 10 PG-10 MLM (rujukan)", "en": "Mon-Sun | about 10 AM-10 PM (reference)"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "Itik Salai Masthar Sg Merab, Sungai Merab Luar, Kajang, Selangor, Malaysia", "est": ["±10-15 km", "18-25", "28-45"], "extra": true}
    ] },
    { key: "dinner", ic: "users", t: {"ms": "Makan malam & keluarga", "en": "Dinner & family"}, note: {"ms": "Satay, masakan ikan, steamboat dan makan keluarga.", "en": "Satay, fish dishes, steamboat and family meals."}, rich: true, items: [
      {"n": "Sate Kajang Haji Samuri", "area": "Jalan Kelab, Bandar Kajang", "d": {"ms": "Sate ayam/kambing, kuah kacang, nasi impit.", "en": "Chicken/mutton satay, peanut sauce, rice cakes."}, "op": {"ms": "Isn-Kha 11:30 PG-10:30 MLM | Jum hingga 11 MLM | Sab-Ahd 12-10:30 MLM", "en": "Mon-Thu 11:30 AM-10:30 PM | Fri until 11 PM | Sat-Sun 12-10:30 PM"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "Sate Kajang Haji Samuri, Jalan Kelab, Bandar Kajang, Selangor, Malaysia", "est": ["±5-8 km", "10-16", "18-30"]},
      {"n": "Sate RONO (Prima Saujana)", "area": "Taman Prima Saujana, Kajang", "d": {"ms": "Satay ayam, kambing, kuah kacang, mi/soto.", "en": "Chicken and mutton satay, peanut sauce, noodles/soto."}, "op": {"ms": "Khamis-Selasa | 3-11 MLM", "en": "Thu-Tue | 3-11 PM"}, "cl": {"ms": "Rabu", "en": "Wed"}, "q": "Sate RONO (Prima Saujana), Taman Prima Saujana, Kajang, Selangor, Malaysia", "est": ["±4-7 km", "9-16", "17-29"]},
      {"n": "Ninja Boy Steamboat & Grill", "area": "Sunway Gandaria, Seksyen 9 Bangi", "d": {"ms": "Steamboat, grill, ayam perap dan seafood.", "en": "Steamboat, grill, marinated chicken and seafood."}, "op": {"ms": "Isnin-Ahad | 12 TGH-10 MLM (rujukan)", "en": "Mon-Sun | 12 noon-10 PM (reference)"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "Ninja Boy Steamboat & Grill, Sunway Gandaria, Seksyen 9 Bangi, Selangor, Malaysia", "est": ["±7-10 km", "13-20", "22-35"]},
      {"n": "JIBRIL Bangi", "area": "Seksyen 3, Bandar Baru Bangi", "d": {"ms": "Salted egg butter chicken, fusion dan mocktails.", "en": "Salted egg butter chicken, fusion dishes and mocktails."}, "op": {"ms": "Isnin-Ahad | 12 TGH-12 MLM (rujukan)", "en": "Mon-Sun | 12 noon-12 midnight (reference)"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "JIBRIL Bangi, Seksyen 3, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±8-12 km", "15-22", "23-38"]},
      {"n": "Mohd Chan Chinese Muslim", "area": "Seksyen 9, Bandar Baru Bangi", "d": {"ms": "Seafood, dim sum dan lauk Chinese Muslim.", "en": "Seafood, dim sum and Chinese Muslim dishes."}, "op": {"ms": "Sekitar 11:30 PG-11 MLM (rujukan)", "en": "About 11:30 AM-11 PM (reference)"}, "cl": {"ms": "Hari tutup perlu disahkan", "en": "Closing day to be confirmed"}, "q": "Mohd Chan Chinese Muslim, Seksyen 9, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±7-11 km", "13-21", "21-37"]},
      {"n": "Ana Ikan Bakar Petai", "area": "Seksyen 16, Bandar Baru Bangi", "d": {"ms": "Ikan bakar petai, siakap, sotong dan seafood.", "en": "Grilled fish with petai, sea bass, squid and seafood."}, "op": {"ms": "Sekitar 4:30 PTG-12 MLM (rujukan)", "en": "About 4:30 PM-12 midnight (reference)"}, "cl": {"ms": "Selasa mungkin tutup; sahkan dulu", "en": "Tue may be closed; check first"}, "q": "Ana Ikan Bakar Petai, Seksyen 16, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±8-12 km", "15-23", "23-40"]}
    ] },
    { key: "foodcourt", ic: "grid", t: {"ms": "Food court & uptown", "en": "Food courts & night market"}, note: {"ms": "Status halal perlu disemak pada gerai individu.", "en": "Check halal status at each stall."}, rich: true, items: [
      {"n": "Bangi Square Food Station", "area": "Jalan Reko / Taman Perindustrian Kajang", "d": {"ms": "Food court: ayam penyet, nasi kukus, BBQ dan dessert.", "en": "Food court: ayam penyet, nasi kukus, BBQ and desserts."}, "op": {"ms": "Isnin-Ahad | 11 PG-11 MLM", "en": "Mon-Sun | 11 AM-11 PM"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "Bangi Square, Jalan TB 1/1, Taman Perindustrian Kajang", "est": ["±4-7 km", "9-16", "17-28"]},
      {"n": "Uptown Jalan Reko", "area": "Reko Sentral, Kajang", "d": {"ms": "Street food, burger, kuih, snek dan gerai malam.", "en": "Street food, burgers, kuih, snacks and night stalls."}, "op": {"ms": "Selasa-Ahad | sekitar 4 PTG-1 PG", "en": "Tue-Sun | about 4 PM-1 AM"}, "cl": {"ms": "Isnin", "en": "Mon"}, "q": "Uptown Jalan Reko, Reko Sentral, Kajang, Selangor, Malaysia", "est": ["±4-7 km", "9-16", "17-28"]},
      {"n": "Bangi Square 2", "area": "Country Heights, Kajang", "d": {"ms": "Food court besar: masakan tempatan, western, dessert.", "en": "Large food court: local, western, desserts."}, "op": {"ms": "Isnin-Ahad | 11 PG-12 MLM", "en": "Mon-Sun | 11 AM-12 midnight"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "Bangi Square 2, Country Heights, Kajang, Selangor, Malaysia", "est": ["±8-13 km", "15-24", "25-42"], "extra": true}
    ] },
    { key: "shop", ic: "star", t: {"ms": "Groceries, mall & butik", "en": "Groceries, malls & boutiques"}, note: {"ms": "Kedai barangan harian di Jalan Reko dahulu, kemudian mall Bangi.", "en": "Daily shopping on Jalan Reko first, then the Bangi malls."}, rich: true, items: [
      {"n": "Econsave Bangi", "area": "Reko Sentral, Jalan Reko", "d": {"ms": "Groceries, bahan mentah, minuman dan barang rumah.", "en": "Groceries, fresh produce, drinks and household items."}, "op": {"ms": "Isnin-Ahad | 8 PG-10 MLM", "en": "Mon-Sun | 8 AM-10 PM"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "Econsave Bangi, Jalan Reko Sentral 1, Kajang", "est": ["±3-6 km", "7-13", "13-25"]},
      {"n": "MYDIN Sutera Kajang", "area": "Taman Sutera Kajang", "d": {"ms": "Barangan harian, groceries, peralatan rumah.", "en": "Daily goods, groceries, household items."}, "op": {"ms": "Isnin-Ahad | 8:30 PG-10 MLM (rujukan)", "en": "Mon-Sun | 8:30 AM-10 PM (reference)"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "MYDIN Sutera Kajang, Jalan Sutera 1/3, Kajang", "est": ["±5-9 km", "10-17", "17-30"]},
      {"n": "Plaza Metro Kajang", "area": "Bandar Kajang", "d": {"ms": "Pakaian, department store, barangan rumah, F&B.", "en": "Clothing, department stores, household, F&B."}, "op": {"ms": "Isnin-Ahad | 10 PG-10 MLM", "en": "Mon-Sun | 10 AM-10 PM"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "Plaza Metro Kajang, Bandar Kajang, Selangor, Malaysia", "est": ["±5-8 km", "10-17", "17-30"]},
      {"n": "Metro Point Complex", "area": "Bandar Kajang, Jalan Jelok 8", "d": {"ms": "Shopping, F&B dan hiburan keluarga.", "en": "Shopping, F&B and family entertainment."}, "op": {"ms": "Isnin-Ahad | 10 PG-10 MLM (rujukan)", "en": "Mon-Sun | 10 AM-10 PM (reference)"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "Metro Point Complex, Bandar Kajang, Jalan Jelok 8, Selangor, Malaysia", "est": ["±5-8 km", "10-17", "17-30"]},
      {"n": "Lotus's Kajang", "area": "Saujana Impian, Kajang", "d": {"ms": "Groceries, bahan mentah, barang rumah dan retail.", "en": "Groceries, fresh produce, household and retail."}, "op": {"ms": "Pasaraya setiap hari 8 PG-10 MLM | Mall 10 PG-10 MLM", "en": "Supermarket daily 8 AM-10 PM | Mall 10 AM-10 PM"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "Lotus's Kajang, Saujana Impian, Kajang"},
      {"n": "KIPMall Bangi", "area": "Seksyen 6, Bandar Baru Bangi", "d": {"ms": "Pasar basah, pasar raya, keperluan rumah, F&B.", "en": "Fresh market, supermarket, household, F&B."}, "op": {"ms": "Isnin-Ahad | 10 PG-10 MLM", "en": "Mon-Sun | 10 AM-10 PM"}, "cl": {"ms": "Tiada hari tutup tetap", "en": "No fixed closing day"}, "q": "KIPMall Bangi, Seksyen 6, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±7-11 km", "13-21", "21-37"]},
      {"n": "EVO Mall Bangi", "area": "Seksyen 9, Bandar Baru Bangi", "d": {"ms": "Pakaian, Parkson, MR.DIY, Switch dan restoran.", "en": "Clothing, Parkson, MR.DIY, Switch and restaurants."}, "op": {"ms": "Ahad-Khamis 10 PG-10 MLM | Jum-Sab hingga 10:30 MLM (rujukan)", "en": "Sun-Thu 10 AM-10 PM | Fri-Sat until 10:30 PM (reference)"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "EVO Mall Bangi, Seksyen 9, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±7-11 km", "13-21", "21-37"]},
      {"n": "Bangi Sentral Shopping Hub", "area": "Seksyen 9, Bandar Baru Bangi", "d": {"ms": "Butik tudung, fesyen Muslimah, baju kurung dan baju raya.", "en": "Tudung boutiques, Muslimah fashion, baju kurung and raya wear."}, "op": {"ms": "Mengikut jadual butik", "en": "Per boutique"}, "cl": {"ms": "Mengikut butik", "en": "Per boutique"}, "q": "Bangi Sentral Shopping Hub, Seksyen 9, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±7-11 km", "13-21", "21-37"]},
      {"n": "Kompleks PKNS Bangi", "area": "Seksyen 9, Bandar Baru Bangi", "d": {"ms": "Butik, pakaian dan perniagaan tempatan.", "en": "Boutiques, clothing and local businesses."}, "op": {"ms": "Rujukan sekitar 10 PG-10 MLM", "en": "Around 10 AM-10 PM"}, "cl": {"ms": "Mengikut penyewa", "en": "Per tenant"}, "q": "Kompleks PKNS Bangi, Seksyen 9, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±7-11 km", "13-21", "21-37"]},
      {"n": "Bangi Gateway Shopping Complex", "area": "Seksyen 15, Bandar Baru Bangi", "d": {"ms": "Shopping, groceries, pakaian dan family dining.", "en": "Shopping, groceries, clothing and family dining."}, "op": {"ms": "Isnin-Ahad | sekitar 10 PG-10 MLM", "en": "Mon-Sun | about 10 AM-10 PM"}, "cl": {"ms": "Tiada hari tutup tetap dilaporkan", "en": "No fixed closing day reported"}, "q": "Bangi Gateway Shopping Complex, Seksyen 15, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±8-13 km", "15-24", "25-42"], "extra": true}
    ] },
    { key: "uni", ic: "book", t: {"ms": "Universiti & kolej", "en": "Universities & colleges"}, note: {"ms": "Semak pintu masuk fakulti / dewan konvokesyen, bukan hanya pin kampus.", "en": "Check the faculty or convocation hall entrance, not just the campus pin."}, rich: true, items: [
      {"n": "New Era University College", "area": "Seksyen 10, Bandar Kajang", "d": {"ms": "Business, IT, creative arts dan pendidikan.", "en": "Business, IT, creative arts and education."}, "op": {"ms": "Pejabat lazimnya Isnin-Jumaat", "en": "Office usually Mon-Fri"}, "cl": {"ms": "Hujung minggu bergantung jabatan", "en": "Weekends depend on department"}, "q": "New Era University College, Seksyen 10, Bandar Kajang, Selangor, Malaysia", "est": ["±4-7 km", "9-15", "16-28"]},
      {"n": "German-Malaysian Institute (GMI)", "area": "Jalan Ilmiah, Bangi", "d": {"ms": "TVET, automasi, kejuruteraan dan latihan industri.", "en": "TVET, automation, engineering and industrial training."}, "op": {"ms": "Pejabat lazimnya Isnin-Jumaat", "en": "Office usually Mon-Fri"}, "cl": {"ms": "Sab-Ahad pejabat lazim tutup; semak", "en": "Sat-Sun office usually closed; check"}, "q": "German-Malaysian Institute (GMI), Jalan Ilmiah, Bangi, Selangor, Malaysia", "est": ["±5-8 km", "10-17", "18-30"]},
      {"n": "Universiti Kebangsaan Malaysia (UKM)", "area": "Bangi", "d": {"ms": "Universiti awam, fakulti dan dewan konvokesyen.", "en": "Public university, faculties and convocation hall."}, "op": {"ms": "Ikut pejabat / fakulti", "en": "Depends on office / faculty"}, "cl": {"ms": "Ikut jadual universiti", "en": "University calendar"}, "q": "Universiti Kebangsaan Malaysia (UKM), Bangi, Selangor, Malaysia", "est": ["±6-10 km", "11-20", "20-35"]},
      {"n": "UniKL Malaysia France Institute", "area": "Seksyen 14, Bangi", "d": {"ms": "Automasi, robotik, kejuruteraan dan teknologi.", "en": "Automation, robotics, engineering and technology."}, "op": {"ms": "Pejabat Isnin-Jumaat | sekitar 8 PG-5 PTG", "en": "Office Mon-Fri | about 8 AM-5 PM"}, "cl": {"ms": "Sab-Ahad pejabat lazim tutup", "en": "Sat-Sun office usually closed"}, "q": "UniKL Malaysia France Institute, Seksyen 14, Bangi, Selangor, Malaysia", "est": ["±7-11 km", "13-21", "21-37"]},
      {"n": "Kolej Poly-Tech MARA (KPTM Bangi)", "area": "Seksyen 14, Bangi", "d": {"ms": "Diploma, perakaunan, perniagaan dan pendidikan.", "en": "Diplomas, accounting, business and education."}, "op": {"ms": "Pejabat hari bekerja; semak tepat", "en": "Office on working days; check"}, "cl": {"ms": "Hujung minggu ikut pejabat", "en": "Weekends depend on office"}, "q": "Kolej Poly-Tech MARA (KPTM Bangi), Seksyen 14, Bangi, Selangor, Malaysia", "est": ["±7-11 km", "13-21", "21-37"]},
      {"n": "Universiti Tenaga Nasional (UNITEN)", "area": "Jalan IKRAM-UNITEN, Kajang", "d": {"ms": "Kejuruteraan, IT, perniagaan dan tenaga.", "en": "Engineering, IT, business and energy studies."}, "op": {"ms": "Ikut pejabat / fakulti", "en": "Depends on office / faculty"}, "cl": {"ms": "Hujung minggu ikut jabatan", "en": "Weekends depend on department"}, "q": "Universiti Tenaga Nasional (UNITEN), Jalan IKRAM-UNITEN, Kajang, Selangor, Malaysia", "est": ["±10-15 km", "17-26", "26-45"], "extra": true}
    ] },
    { key: "rec", ic: "kid", t: {"ms": "Rekreasi dekat", "en": "Nearby recreation"}, note: {"ms": "Tempat santai dalam lingkungan Kajang-Bangi.", "en": "Easy outings around Kajang and Bangi."}, rich: true, items: [
      {"n": "Taman Tasik Cempaka", "area": "Seksyen 9, Bandar Baru Bangi", "d": {"ms": "Tasik, jogging, berjalan santai dan taman permainan.", "en": "Lake, jogging, walks and playground."}, "op": {"ms": "Akses/waktu taman: semak notis tempatan", "en": "Park access: check local notices"}, "cl": {"ms": "Sekatan akses mungkin berlaku", "en": "Access may be restricted"}, "q": "Taman Tasik Cempaka, Seksyen 9, Bandar Baru Bangi, Selangor, Malaysia", "est": ["±7-11 km", "13-21", "21-37"]}
    ] },
    { key: "needs", ic: "shield", t: {"ms": "Keperluan & transport", "en": "Essentials & transport"}, note: {"ms": "Kecemasan: telefon 999. Tren ikut jadual operator.", "en": "Emergency: call 999. Trains follow the operator timetable."}, rich: true, items: [
      {"n": "KTM Kajang 2", "area": "Kajang 2", "d": {"ms": "Stesen KTM Komuter terdekat ke homestay.", "en": "Nearest KTM Komuter station to the homestay."}, "op": {"ms": "Mengikut jadual tren KTMB", "en": "KTMB train timetable"}, "cl": {"ms": "Bukan 24 jam", "en": "Not 24 hours"}, "q": "KTM Kajang 2 Station, Jalan Zamrud Utama, Kajang", "est": ["±1-3 km", "4-8", "8-15"]},
      {"n": "Hospital Kajang", "area": "Bandar Kajang", "d": {"ms": "Hospital kerajaan; jabatan kecemasan.", "en": "Government hospital; emergency department."}, "op": {"ms": "Kecemasan 24 jam", "en": "Emergency 24 hours"}, "cl": {"ms": "Klinik/pakar mengikut jadual", "en": "Clinics by schedule"}, "q": "Hospital Kajang, Bandar Kajang", "est": ["±4-8 km", "8-16", "16-30"]},
      {"n": "MRT Kajang", "area": "Bandar Kajang", "d": {"ms": "MRT Laluan Kajang; sambungan ke Kuala Lumpur.", "en": "MRT Kajang Line into Kuala Lumpur."}, "op": {"ms": "Mengikut jadual MRT", "en": "MRT timetable"}, "cl": {"ms": "Bukan 24 jam", "en": "Not 24 hours"}, "q": "MRT Kajang Station", "est": ["±5-9 km", "10-17", "17-31"]},
      {"n": "PETRONAS Jalan Reko", "area": "Reko Sentral", "d": {"ms": "Stesen minyak, kedai serbaneka dan tandas.", "en": "Petrol station, convenience store and toilets."}, "op": {"ms": "Waktu operasi perlu disahkan", "en": "Hours to be confirmed"}, "cl": {"ms": "Hari tutup perlu disahkan", "en": "Closing day to be confirmed"}, "q": "PETRONAS Jalan Reko Kajang", "est": ["±4-7 km", "9-15", "16-27"]}
    ] },
    { key: "kl", ic: "globe", t: {"ms": "Ke KL & lebih jauh", "en": "To KL & further away"}, note: {"ms": "Di luar kawasan dekat — semak trafik di Google Maps.", "en": "Outside the nearby area — check traffic on Google Maps."}, rich: true, items: [
      {"n": "KLCC · Menara Petronas", "area": "Kuala Lumpur", "d": {"ms": "Kereta ikut lebuh raya, atau MRT Kajang → Bukit Bintang (jalan kaki ke KLCC) / tukar di Pasar Seni ke LRT stesen KLCC.", "en": "Drive via the highway, or MRT from Kajang → Bukit Bintang (walk to KLCC) / change at Pasar Seni to the LRT for KLCC station."}, "op": {"ms": "Ikut tempat", "en": "Depends on place"}, "cl": {"ms": "—", "en": "—"}, "q": "Petronas Twin Towers KLCC", "extra": true},
      {"n": "Putrajaya", "area": "Putrajaya", "d": {"ms": "Tasik, jambatan, Masjid Putra & bot tasik.", "en": "Lakes, bridges, Putra Mosque & lake cruise."}, "op": {"ms": "Ikut tempat", "en": "Depends on place"}, "cl": {"ms": "—", "en": "—"}, "q": "Masjid Putra Putrajaya", "extra": true},
      {"n": "Bukit Broga", "area": "Semenyih", "d": {"ms": "Mendaki waktu matahari terbit — mula awal, bawa air.", "en": "Sunrise hike — start early, bring water."}, "op": {"ms": "Ikut tempat", "en": "Depends on place"}, "cl": {"ms": "—", "en": "—"}, "q": "Bukit Broga Semenyih", "extra": true}
    ] }
  ],
  kk: [
    { ic: 'cook', t: { en: 'Good food', ms: 'Makanan best' }, items: [
      { n: 'Welcome Seafood Restaurant', q: 'Welcome Seafood Restaurant Kota Kinabalu', d: { en: 'Popular live-seafood restaurant', ms: 'Restoran makanan laut popular' } },
      { n: 'Pasar Malam Kota Kinabalu', q: 'Kota Kinabalu night market waterfront', d: { en: 'Waterfront night market · grilled seafood', ms: 'Pasar malam tepi laut · makanan laut bakar' } },
      { n: 'Restoran sekitar Sutera Bay', q: 'restaurant near Sutera Bay Kota Kinabalu', d: { en: 'Highly rated restaurants nearby', ms: 'Restoran rating tinggi berhampiran' } }
    ] },
    { ic: 'book', t: { en: 'Universities', ms: 'Universiti' }, items: [
      { n: 'Universiti Malaysia Sabah (UMS)', q: 'Universiti Malaysia Sabah', d: { en: 'Main campus, Kota Kinabalu', ms: 'Kampus utama, Kota Kinabalu' } }
    ] },
    { ic: 'star', t: { en: 'Shopping & places', ms: 'Beli-belah & tempat menarik' }, items: [
      { n: 'Imago Shopping Mall', q: 'Imago Shopping Mall Kota Kinabalu', d: { en: 'Large mall', ms: 'Pusat beli-belah besar' } },
      { n: 'Suria Sabah', q: 'Suria Sabah Shopping Mall', d: { en: 'City-centre mall', ms: 'Pusat beli-belah pusat bandar' } },
      { n: 'Gaya Street Sunday Market', q: 'Gaya Street Sunday Market Kota Kinabalu', d: { en: 'Sunday mornings', ms: 'Pagi Ahad' } },
      { n: 'Tanjung Aru Beach', q: 'Tanjung Aru Beach Kota Kinabalu', d: { en: 'Sunset beach', ms: 'Pantai matahari terbenam' } },
      { n: 'Jesselton Point', q: 'Jesselton Point Ferry Terminal', d: { en: 'Boats to the island park', ms: 'Bot ke taman pulau' } },
      { n: 'Signal Hill Observatory', q: 'Signal Hill Observatory Kota Kinabalu', d: { en: 'City view', ms: 'Pemandangan bandar' } }
    ] },
    { ic: 'shield', t: { en: 'Health', ms: 'Kesihatan' }, items: [
      { n: 'Queen Elizabeth Hospital', q: 'Queen Elizabeth Hospital Kota Kinabalu', d: { en: 'Government hospital · emergency 999', ms: 'Hospital kerajaan · kecemasan 999' } },
      { n: 'Klinik & farmasi', q: 'pharmacy near Sutera Bay Kota Kinabalu', d: { en: 'Clinics & pharmacies nearby', ms: 'Klinik & farmasi berhampiran' } }
    ] }
  ]
};
/* quick "near me" searches around each home */
SH.NEARBY_ORIGIN = { kj: 'Residensi Rimbun Canopy Hills Kajang 2, Jalan Zamrud Utama, Kajang, Selangor' };
SH.NEARBY_SEARCH = [
  { ic: 'cook', q: 'restaurants', t: { en: 'Restaurants', ms: 'Restoran' } },
  { ic: 'sun', q: 'cafe', t: { en: 'Cafés', ms: 'Kafe' } },
  { ic: 'moon', q: 'masjid', t: { en: 'Mosques', ms: 'Masjid' } },
  { ic: 'shield', q: 'pharmacy', t: { en: 'Pharmacy', ms: 'Farmasi' } },
  { ic: 'grid', q: 'convenience store', t: { en: 'Convenience store', ms: 'Kedai serbaneka' } },
  { ic: 'car', q: 'petrol station', t: { en: 'Petrol', ms: 'Stesen minyak' } }
];
SH.mapsSearch = (q) => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(q);
SH.mapsRoute = (from, to) => 'https://www.google.com/maps/dir/?api=1&origin=' + encodeURIComponent(from) + '&destination=' + encodeURIComponent(to) + '&travelmode=driving';
SH.mapsDir = (q) => 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(q);

/* Direct nightly rates — editable in Host → Settings. Weekend = Fri & Sat nights.
   Kajang 2 and Sutera Bay rates confirmed by owner. */
SH.RATES = {
  kk: { room1: { wd: 120, we: 140 }, room2: { wd: 220, we: 250 }, entire: { wd: 320, we: 340 } },
  kj: { kj: { wd: 170, we: 180 } } // Kajang 2 direct rate (owner-confirmed)
};

/* OTA reference rates (estimate only — the real platform amount varies with fees & promos, host keys it in) */
SH.OTA_RATES = {
  kj: { kj: { wd: 179, we: 206 } },
  kk: { room1: { wd: null, we: null }, room2: { wd: null, we: null }, entire: { wd: null, we: null } }
};

SH.CHANNELS = {
  direct: { en: 'Direct', ms: 'Terus', deposit: true, externalReg: true },
  airbnb: { en: 'Airbnb', ms: 'Airbnb', deposit: true, externalReg: true },
  agoda: { en: 'Agoda', ms: 'Agoda', deposit: true, externalReg: true },
  booking: { en: 'Booking.com', ms: 'Booking.com', deposit: true, externalReg: true }
};

/* ---------------- FAQ ---------------- */
SH.FAQ = {
  common: [
    { q: { en: 'My card doesn’t work in the lift', ms: 'Kad tak berfungsi dalam lif' }, a: { en: 'Tap the card on the reader FIRST, wait for the beep, then press the floor. Still failing? WhatsApp the host — don’t use another card.', ms: 'Tap kad pada reader DAHULU, tunggu bunyi, kemudian tekan tingkat. Masih gagal? WhatsApp host — jangan guna kad lain.' } },
    { q: { en: 'The mailbox won’t open', ms: 'Mailbox tak boleh dibuka' }, a: { en: 'Check the label is yours. Enter the PIN slowly, one digit at a time, press OK, then turn the knob. If it still fails, stop and WhatsApp the host.', ms: 'Pastikan label betul. Masukkan PIN perlahan-lahan, satu demi satu, tekan OK, kemudian pusing tombol. Jika masih gagal, berhenti dan WhatsApp host.' } },
    { q: { en: 'Can I check in early or check out late?', ms: 'Boleh check-in awal atau checkout lewat?' }, a: { en: 'Standard: check-in from 3:00 PM, checkout by 11:00 AM. Send your requested time — we check availability and the cleaning schedule. Any charge is confirmed before approval.', ms: 'Biasa: check-in mulai 3:00 petang, checkout sebelum 11:00 pagi. Kongsi waktu yang diminta — kami semak kekosongan dan jadual pembersihan. Sebarang caj dimaklumkan sebelum disahkan.' } },
    { q: { en: 'I left something behind', ms: 'Ada barang tertinggal' }, a: { en: 'WhatsApp the host with a description. We’ll check during inspection and arrange collection or courier (at guest cost).', ms: 'WhatsApp host dengan butiran barang. Kami semak semasa pemeriksaan dan atur pengambilan atau pos (kos tetamu).' } },
    { q: { en: 'Emergency', ms: 'Kecemasan' }, a: { en: 'For life-safety emergencies call 999 immediately and follow the building’s emergency signs. Then inform the host.', ms: 'Untuk kecemasan melibatkan nyawa, hubungi 999 segera dan ikut papan tanda kecemasan bangunan. Kemudian maklumkan host.' } }
  ],
  kj: [
    { q: { en: 'The guard won’t let me in', ms: 'Guard tak benarkan masuk' }, a: { en: 'Use the VISITOR lane and show the Visitor QR the host sent. No QR yet? Make sure your vehicle details were submitted, then WhatsApp the host.', ms: 'Guna lorong VISITOR dan tunjuk Visitor QR dari host. Belum dapat QR? Pastikan maklumat kenderaan dihantar, kemudian WhatsApp host.' } },
    { q: { en: 'We have a second car', ms: 'Kami ada kereta kedua' }, a: { en: 'Declare it in registration and tell your host at least 3 days before arrival. Your host registers the overnight Visitor parking for you. Park the extra car only in a VISITOR bay in Block B without a RESERVED sign.', ms: 'Maklumkan dalam pendaftaran dan beritahu host sekurang-kurangnya 3 hari sebelum tiba. Host akan daftarkan parking Visitor overnight untuk anda. Parking kereta tambahan hanya di petak VISITOR Blok B yang tiada papan RESERVED.' } },
    { q: { en: 'Where is the refuse room?', ms: 'Di mana bilik sampah?' }, a: { en: 'On the residence level, it’s the middle door of three. Watch video 04.', ms: 'Di aras kediaman, pintu tengah antara tiga pintu. Tonton video 04.' } }
  ],
  kk: [
    { q: { en: 'Which card do I take?', ms: 'Kad mana perlu diambil?' }, a: { en: 'Only the card for your booking: ROOM 1, ROOM 2 or MASTER ROOM (Entire Home). Leave the others.', ms: 'Kad tempahan anda sahaja: ROOM 1, ROOM 2 atau MASTER ROOM (Seluruh Rumah). Tinggalkan yang lain.' } },
    { q: { en: 'The key won’t open the door', ms: 'Kunci tak boleh buka pintu' }, a: { en: 'Confirm you’re at Tower A, Level 10, at your unit, using the correct key. Never force the lock — WhatsApp the host.', ms: 'Pastikan anda di Tower A, Tingkat 10, di unit betul, guna kunci yang betul. Jangan paksa kunci — WhatsApp host.' } },
    { q: { en: 'Is the pool open?', ms: 'Kolam dibuka?' }, a: { en: 'Level 5, 9 AM – 9 PM, closed Mondays. Management notices prevail.', ms: 'Tingkat 5, 9 pagi – 9 malam, tutup Isnin. Notis pengurusan diutamakan.' } }
  ]
};

/* ---------------- Gamified journey labels ---------------- */
SH.JOURNEY = [
  { k: 'booked', ic: 'calendar', en: 'Booked', ms: 'Ditempah' },
  { k: 'ready', ic: 'clipboard', en: 'Guest details ready', ms: 'Maklumat lengkap' },
  { k: 'access', ic: 'key', en: 'Check-in access', ms: 'Akses check-in' },
  { k: 'out', ic: 'door', en: 'Checked out', ms: 'Checkout' },
  { k: 'settled', ic: 'wallet', en: 'Deposit settled', ms: 'Deposit selesai' }
];

SH.PAY_STATES = {
  na: { cls: 'neutral', en: 'Not applicable', ms: 'Tidak berkenaan' },
  not_required: { cls: 'neutral', en: 'Not required', ms: 'Tidak diperlukan' },
  awaiting: { cls: 'warn', en: 'Awaiting payment', ms: 'Menunggu bayaran' },
  proof: { cls: 'warn', en: 'Proof submitted — pending verification', ms: 'Bukti dihantar — menunggu pengesahan' },
  verified: { cls: 'ok', en: 'Verified', ms: 'Disahkan' },
  refund_pending: { cls: 'info', en: 'Refund pending', ms: 'Bayaran balik dalam proses' },
  refunded: { cls: 'ok', en: 'Refunded', ms: 'Telah dipulangkan' },
  rejected: { cls: 'bad', en: 'Proof rejected — please resend', ms: 'Bukti ditolak — sila hantar semula' }
};
SH.ACCESS_STATES = {
  locked: { cls: 'warn', ic: 'lock', en: 'Locked — awaiting host approval', ms: 'Dikunci — menunggu kelulusan host' },
  scheduled: { cls: 'info', ic: 'clock', en: 'Approved — releases at 3:00 PM on arrival day', ms: 'Diluluskan — dibuka 3:00 petang hari ketibaan' },
  approved: { cls: 'ok', ic: 'unlock', en: 'Approved — access available', ms: 'Diluluskan — akses tersedia' },
  denied: { cls: 'bad', ic: 'x', en: 'Not approved — contact host', ms: 'Tidak diluluskan — hubungi host' },
  revoked: { cls: 'bad', ic: 'lock', en: 'Revoked after checkout', ms: 'Ditarik balik selepas checkout' },
  expired: { cls: 'bad', ic: 'lock', en: 'Expired (11:00 PM on checkout day)', ms: 'Tamat (11:00 malam hari checkout)' }
};

/* ---------------- Needs host confirmation ---------------- */
SH.CONFIRM = [
  { s: 'done', en: 'Owner facts confirmed 22 Dec 2026 and kept in SH.FACTS (js/data.js): Kajang max 5, KK max R1 3 / R2 4 / Entire 7, deposit RM100 everywhere, check-in 3 PM / checkout 11 AM.', ms: 'Fakta pemilik disahkan 22 Dis 2026 dan disimpan dalam SH.FACTS (js/data.js): Kajang maks 5, KK maks R1 3 / R2 4 / Seluruh 7, deposit RM100 semua, check-in 3 ptg / checkout 11 pg.' },
  { s: 'done', en: 'Kajang 2 direct cancellation: 7+ days before check-in → RM100 booking advance refunded; under 7 days → not refunded. Security deposit refunded within 3 calendar days after checkout & inspection.', ms: 'Pembatalan terus Kajang 2: 7 hari atau lebih sebelum check-in → advance RM100 dipulangkan; kurang 7 hari → tidak dipulangkan. Deposit keselamatan dipulangkan dalam 3 hari kalendar selepas checkout & pemeriksaan.' },
  { s: 'open', en: 'Sutera Bay KK cancellation policy — not confirmed yet (pages say “confirmed by host”).', ms: 'Polisi pembatalan Sutera Bay KK — belum disahkan (laman tulis “disahkan oleh host”).' },
  { s: 'open', en: 'Sutera Bay KK deposit refund period — not confirmed (guest app says “host will tell you”).', ms: 'Tempoh pemulangan deposit Sutera Bay KK — belum disahkan (app tetamu tulis “host akan maklumkan”).' },
  { s: 'open', en: 'Public holiday / festive prices — add confirmed dates to SH.DATE_RATES (js/data.js) or Settings dateRates.', ms: 'Harga cuti umum / perayaan — masukkan tarikh yang disahkan dalam SH.DATE_RATES (js/data.js) atau Settings dateRates.' },
  { s: 'open', en: 'Early check-in / late checkout charge — no standard fee yet (agreed with host case by case).', ms: 'Caj check-in awal / checkout lewat — tiada kadar standard lagi (dipersetujui dengan host setiap kes).' },
  { s: 'open', en: 'Kajang 2 gym and surau hours, and Sky Garden access — to be confirmed. Gym is still hidden in the apps.', ms: 'Waktu gym dan surau Kajang 2, serta akses Sky Garden — perlu disahkan. Gym masih disembunyikan dalam app.' },
  { s: 'open', en: 'Shop and nearby-place opening hours are not verified — pages show “subject to the premises’ opening hours”.', ms: 'Waktu operasi kedai dan tempat berdekatan belum disahkan — laman tunjuk “tertakluk kepada waktu operasi premis”.' },
  { s: 'open', en: 'Live availability calendar: redeploy Apps Script with Public.gs (the live API still answers “Unknown action” for public.avail).', ms: 'Kalendar kekosongan live: redeploy Apps Script dengan Public.gs (API live masih jawab “Unknown action” untuk public.avail).' },
  { s: 'open', en: 'Verified guest reviews — none published yet. Add only real reviews with their source.', ms: 'Ulasan tetamu yang disahkan — belum ada yang diterbitkan. Tambah ulasan sebenar sahaja berserta sumber.' },
  { s: 'open', en: 'Sutera Bay PDF v1.1 page 9 still says “Room 1 RM50” — update the guest PDF to RM100.', ms: 'PDF Sutera Bay v1.1 halaman 9 masih tulis “Room 1 RM50” — kemas kini PDF tetamu kepada RM100.' },
  { s: 'open', en: 'Nearby places list (food, universities, malls, hospitals) is a starting suggestion — please check and add your own favourites.', ms: 'Senarai tempat berdekatan (makanan, universiti, pusat beli-belah, hospital) ialah cadangan awal — sila semak dan tambah kegemaran anda.' },
  { s: 'open', en: 'Kajang mailbox PIN: the check-in & checkout PDFs show a different digit count from the latest WhatsApp script. Per rule, the latest official check-in PDF prevails — please re-confirm before Phase 2. (Value never stored in this demo.)', ms: 'PIN mailbox Kajang: PDF check-in & checkout menunjukkan bilangan digit berbeza daripada skrip WhatsApp terkini. Mengikut peraturan, PDF check-in rasmi terkini diutamakan — sila sahkan semula sebelum Fasa 2. (Nilai tidak disimpan dalam demo ini.)' },
  { s: 'open', en: 'Current guest PDFs contain live PINs / Wi-Fi password / bay number. Create sanitized guest versions before linking any PDF publicly.', ms: 'PDF tetamu semasa mengandungi PIN / kata laluan Wi-Fi / nombor petak. Sediakan versi tetamu yang disanitasi sebelum pautan PDF dikongsi awam.' },
  { s: 'done', en: 'Sutera Bay video & Google review link are not available yet — both are hidden for now (KK Airbnb guests are still asked to review in Airbnb).', ms: 'Video Sutera Bay & pautan Google review belum ada — kedua-duanya disembunyikan buat masa ini (tetamu Airbnb KK masih diminta ulasan di Airbnb).' },
  { s: 'open', en: 'Waze buttons use a name search (no invented coordinates). Test drop-off accuracy for both homes.', ms: 'Butang Waze guna carian nama (tiada koordinat rekaan). Uji ketepatan lokasi untuk kedua-dua rumah.' },
  { s: 'done', en: 'Kajang 2 rates set: direct RM170 weekday / RM180 weekend (auto-calculated). Airbnb / Booking.com: host keys in the amount. Editable in Settings.', ms: 'Kadar Kajang 2 ditetapkan: terus RM170 hari biasa / RM180 hujung minggu (dikira automatik). Airbnb / Booking.com: host isi jumlah sendiri. Boleh diubah di Tetapan.' },
  { s: 'open', en: 'DuitNow QR: cropped from the owner-supplied image (not regenerated). It stays a blurred preview for guests until Phase 2 approval.', ms: 'QR DuitNow: dipotong daripada imej pemilik (tidak dijana semula). Kekal kabur untuk tetamu sehingga kelulusan Fasa 2.' },
  { s: 'open', en: 'Old Kajang YouTube links (VIDEO 01–05 in the earlier scripts) are private or removed. The demo uses the 8 public videos from @safehauss.101. Update any WhatsApp scripts still using the old links.', ms: 'Pautan YouTube lama Kajang (VIDEO 01–05 dalam skrip awal) adalah private atau telah dibuang. Demo guna 8 video public dari @safehauss.101. Kemas kini skrip WhatsApp yang masih guna pautan lama.' },
  { s: 'done', en: 'Guests use one WhatsApp number for both homes: the main host number.', ms: 'Tetamu guna satu nombor WhatsApp untuk kedua-dua rumah: nombor host utama.' },
  { s: 'open', en: 'Deposit / off-platform registration for Airbnb & Agoda guests — verify platform policy before enabling.', ms: 'Deposit / pendaftaran luar platform untuk tetamu Airbnb & Agoda — sahkan polisi platform sebelum diaktifkan.' }
];
