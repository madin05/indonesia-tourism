const TOURISM_DATA = {
  cultures: [
    {
      id: "tari-kecak",
      category: "Tarian",
      region: "Uluwatu, Bali",
      title: "Tari Kecak",
      summary:
        'Pertunjukan sendratari kolosal tanpa alat musik yang diiringi paduan suara puluhan penari pria dengan seruan ritmis "cak-cak-cak".',
      detail:
        "Tari Kecak mengangkat kisah epos Ramayana, khususnya perjuangan Rama dan Hanoman menyelamatkan Dewi Sinta. Dipentaskan menjelang matahari terbenam di pelataran tebing Pura Uluwatu, tarian ini memadukan kekuatan suara manusia, formasi melingkar, dan obor api tradisional.",
      ethnicNote:
        "Keistimewaan etnik Bali: harmoni vokal kolektif menggantikan gamelan, melambangkan kebersamaan banjar.",
      image:
        "https://images.unsplash.com/photo-1536183922588-166604504d5e?auto=format&fit=crop&w=1200&q=80",
      alt: "Pertunjukan Tari Kecak Bali di atas tebing menjelang senja",
    },
    {
      id: "tari-legong",
      category: "Tarian",
      region: "Ubud & Gianyar, Bali",
      title: "Tari Legong & Barong",
      summary:
        "Tarian klasik keraton Bali yang dikenal lewat gerak mata seledet, kelenturan jari, dan busana prada keemasan yang terperinci.",
      detail:
        "Tari Legong dulunya dipentaskan secara khusus di lingkungan puri sebagai tarian penyambutan dan upacara adat. Setiap gerakan jari, leher, dan tatapan mata penari mengikuti ketukan gamelan Semar Pagulingan secara presisi.",
      ethnicNote:
        "Keistimewaan etnik Bali: tata rias mahkota gelungan bunga kamboja dan kain prada tenun tangan.",
      image:
        "https://images.unsplash.com/photo-1760500198522-0d82b6e2cee1?auto=format&fit=crop&w=1200&q=80",
      alt: "Penari tradisional Bali mengenakan busana adat keemasan di pelataran pura",
    },
    {
      id: "upacara-melasti",
      category: "Upacara",
      region: "Pesisir Pantai Bali",
      title: "Upacara Melasti & Nyepi",
      summary:
        "Prosesi penyucian diri dan benda sakral pura menuju sumber air suci atau laut beberapa hari sebelum Hari Raya Nyepi.",
      detail:
        "Umat Hindu Bali berjalan beriringan mengenakan pakaian adat putih-kuning sambil membawa pratima dan umbul-umbul ke tepi pantai. Upacara ini bertujuan menyucikan alam semesta (Bhuana Agung) dan diri manusia (Bhuana Alit) sebelum memasuki hari keheningan total.",
      ethnicNote:
        "Keistimewaan etnik Bali: filosofi Tri Hita Karana yang menjaga keseimbangan manusia, alam, dan Sang Pencipta.",
      image:
        "https://images.unsplash.com/photo-1773562612525-8176359172e7?auto=format&fit=crop&w=1200&q=80",
      alt: "Prosesi upacara adat Bali dengan busana tradisional dan persembahan",
    },
    {
      id: "upacara-kasada",
      category: "Upacara",
      region: "Gunung Bromo, Jawa Timur",
      title: "Yadnya Kasada Suku Tengger",
      summary:
        "Ritual tahunan masyarakat adat Tengger yang mempersembahkan hasil bumi ke kawah Gunung Bromo sebagai wujud syukur.",
      detail:
        "Dimulai sejak tengah malam di Pura Luhur Poten di lautan pasir Bromo, para dukun pandita memimpin doa sebelum warga mendaki ke bibir kawah. Hasil panen seperti sayuran, buah, dan ternak dilarung sebagai penghormatan kepada leluhur Roro Anteng dan Joko Seger.",
      ethnicNote:
        "Keistimewaan etnik Tengger: pelestarian tradisi Hindu-Jawa kuno di kawasan pegunungan vulkanik.",
      image:
        "https://images.unsplash.com/photo-1756450409271-6143eb8375a0?auto=format&fit=crop&w=1200&q=80",
      alt: "Ritual api tradisional masyarakat Nusantara pada malam hari",
    },
    {
      id: "tradisi-membatik",
      category: "Tradisi",
      region: "Yogyakarta, Solo & Pekalongan",
      title: "Tradisi Membatik Tulis",
      summary:
        "Seni melukis kain dengan malam (lilin panas) menggunakan canting, diwariskan lintas generasi dan diakui UNESCO.",
      detail:
        "Setiap motif batik menyimpan filosofi hidup, seperti Parang yang melambangkan keteguhan atau Kawung yang bermakna keadilan. Proses membatik tulis membutuhkan ketelatenan tinggi mulai dari nyorek (membuat pola), nyanting, pewarnaan alami, hingga nglorod.",
      ethnicNote:
        "Keistimewaan etnik Jawa: penggunaan pewarna alam dari daun indigo, kulit kayu soga, dan akar mengkudu.",
      image:
        "https://images.unsplash.com/photo-1638241906516-32462a8e35bb?auto=format&fit=crop&w=1200&q=80",
      alt: "Pengrajin sedang melukis pola batik tradisional di atas kain",
    },
    {
      id: "tradisi-wayang",
      category: "Tradisi",
      region: "Jawa Tengah & Jawa Barat",
      title: "Seni Pertunjukan Wayang",
      summary:
        "Teater boneka tradisional (Wayang Kulit dan Wayang Golek) yang memadukan sastra lisan, musik gamelan, dan nilai moral.",
      detail:
        "Seorang dalang memainkan puluhan tokoh wayang sambil mengatur irama gamelan dan melantunkan suluk. Selain sebagai hiburan rakyat, pertunjukan wayang berfungsi sebagai media pendidikan etika, sejarah, dan refleksi sosial masyarakat.",
      ethnicNote:
        "Keistimewaan etnik Jawa & Sunda: pahatan detail kulit kerbau atau kayu albasia yang dikerjakan manual.",
      image:
        "https://images.unsplash.com/photo-1552823462-82a944f16eb1?auto=format&fit=crop&w=1200&q=80",
      alt: "Wayang tradisional Indonesia dengan ukiran dan warna khas",
    },
  ],

  destinations: [
    {
      id: "komodo-padar",
      name: "Taman Nasional Komodo & Pulau Padar",
      region: "NTT & Timur",
      location: "Labuan Bajo, Nusa Tenggara Timur",
      bestTime: "April hingga November",
      price: 1850000,
      priceLabel: "Rp 1.850.000 / paket sehari",
      summary:
        "Gugusan pulau perbukitan savana dengan tiga teluk berpasir putih, merah muda, dan hitam, serta habitat asli komodo.",
      highlights: [
        "Trekking puncak Pulau Padar",
        "Pengamatan komodo di Loh Liang",
        "Snorkeling di Pink Beach",
      ],
      image:
        "https://images.unsplash.com/photo-1657788405193-c2039edaad6b?auto=format&fit=crop&w=1200&q=80",
      alt: "Pemandangan perbukitan Pulau Padar dan teluk biru di Taman Nasional Komodo",
    },
    {
      id: "candi-borobudur",
      name: "Candi Borobudur",
      region: "Jawa & Bali",
      location: "Magelang, Jawa Tengah",
      bestTime: "Mei hingga September (pagi hari)",
      price: 450000,
      priceLabel: "Rp 450.000 / tur budaya",
      summary:
        "Monumen Buddha terbesar di dunia dari abad ke-9 dengan 2.672 panel relief dan 504 arca di tengah lembah Menoreh.",
      highlights: [
        "Akses naik struktur candi terjadwal",
        "Penjelajahan relief Lalitavistara",
        "Tur desa wisata sekitar Magelang",
      ],
      image:
        "https://images.unsplash.com/photo-1780771633861-a41281bf53fc?auto=format&fit=crop&w=1200&q=80",
      alt: "Stupa batu Candi Borobudur dengan latar pegunungan berkabut",
    },
    {
      id: "gunung-bromo",
      name: "Kawasan Gunung Bromo",
      region: "Jawa & Bali",
      location: "Probolinggo, Jawa Timur",
      bestTime: "Juni hingga Oktober",
      price: 750000,
      priceLabel: "Rp 750.000 / tur jeep",
      summary:
        "Kaldera Tengger yang luas dengan lautan pasir vulkanik, Bukit Teletubbies, dan panorama matahari terbit dari Penanjakan.",
      highlights: [
        "Jeep 4x4 menuju Penanjakan",
        "Melintasi Lautan Pasir Berbisik",
        "Pendakian anak tangga kawah Bromo",
      ],
      image:
        "https://images.unsplash.com/photo-1666138873881-f43934e1ec71?auto=format&fit=crop&w=1200&q=80",
      alt: "Panorama Gunung Bromo diselimuti kabut pagi",
    },
    {
      id: "danau-toba",
      name: "Danau Toba & Pulau Samosir",
      region: "Sumatra",
      location: "Samosir, Sumatra Utara",
      bestTime: "Mei hingga September",
      price: 920000,
      priceLabel: "Rp 920.000 / paket wisata",
      summary:
        "Danau vulkanik terbesar di Asia Tenggara yang mengelilingi Pulau Samosir, pusat budaya Batak Toba dan rumah adat Bolon.",
      highlights: [
        "Menyeberang ke Pulau Samosir",
        "Kunjungan Desa Adat Tomok & Sigale-gale",
        "Pemandangan Bukit Holbung",
      ],
      image:
        "https://images.unsplash.com/photo-1788072663390-536faf66d4e6?auto=format&fit=crop&w=1200&q=80",
      alt: "Perahu dan tepian tenang Danau Toba di Sumatra Utara",
    },
    {
      id: "ulun-danu-uluwatu",
      name: "Pura Ulun Danu Bratan & Uluwatu",
      region: "Jawa & Bali",
      location: "Tabanan & Badung, Bali",
      bestTime: "April hingga Oktober",
      price: 680000,
      priceLabel: "Rp 680.000 / tur budaya Bali",
      summary:
        "Perpaduan pura suci di tepi danau pegunungan Bedugul dan tebing karang samudra Hindia di ujung selatan Bali.",
      highlights: [
        "Pura Ulun Danu di Danau Bratan",
        "Pemandangan tebing Uluwatu",
        "Menonton Tari Kecak saat senja",
      ],
      image:
        "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
      alt: "Pura Ulun Danu Bratan yang tenang di tepi danau Bali",
    },
    {
      id: "tegallalang-ubud",
      name: "Terasering Tegallalang & Ubud",
      region: "Jawa & Bali",
      location: "Gianyar, Bali",
      bestTime: "Sepanjang tahun (pagi hari)",
      price: 550000,
      priceLabel: "Rp 550.000 / tur alam Ubud",
      summary:
        "Lanskap sawah bertingkat dengan sistem irigasi tradisional Subak, galeri seni lokal, dan suasana pedesaan Ubud yang sejuk.",
      highlights: [
        "Jalan pagi di sistem Subak Tegallalang",
        "Kunjungan pasar seni dan puri Ubud",
        "Lokakarya kerajinan lokal",
      ],
      image:
        "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
      alt: "Hamparan hijau terasering sawah Tegallalang di Ubud Bali",
    },
  ],

  hotels: [
    {
      id: "padma-ubud",
      name: "Padma Resort Ubud",
      city: "Gianyar, Bali",
      address: "Banjar Carik, Desa Puhu, Payangan, Gianyar, Bali 80572",
      pricePerNight: 3450000,
      priceLabel: "Rp 3.450.000 / malam",
      checkInfo:
        "Check-in 15.00 WITA | Check-out 12.00 WITA. Tersedia antar-jemput terjadwal ke pusat Ubud.",
      facilities: [
        "Infinity Pool Air Hangat",
        "Spa Hutan Tropis",
        "Restoran Puhu",
        "Pusat Kebugaran",
        "Wi-Fi Gratis",
        "Jalur Jogging Bambu",
      ],
      importantInfo:
        "Sudah termasuk sarapan untuk 2 tamu. Anak di bawah 5 tahun menginap gratis dengan tempat tidur yang tersedia.",
      image:
        "https://images.unsplash.com/photo-1694967456313-80d6c3acab32?auto=format&fit=crop&w=1200&q=80",
      alt: "Kolam renang resor tropis dikelilingi pepohonan hijau di Ubud",
    },
    {
      id: "apurva-nusa-dua",
      name: "Samudra Coastal Resort Nusa Dua",
      city: "Nusa Dua, Bali",
      address:
        "Jl. Raya Nusa Dua Selatan, Sawangan, Kuta Selatan, Badung, Bali 80361",
      pricePerNight: 4200000,
      priceLabel: "Rp 4.200.000 / malam",
      checkInfo:
        "Check-in 15.00 WITA | Check-out 12.00 WITA. Akses langsung ke pantai pribadi.",
      facilities: [
        "Pantai Pribadi",
        "Kolam Renang Laguna",
        "5 Restoran Tematik",
        "Klub Anak",
        "Spa & Sauna",
        "Ruang Pertemuan",
      ],
      importantInfo:
        "Deposit kartu atau tunai diperlukan saat kedatangan. Layanan antar-jemput Bandara Ngurah Rai tersedia berdasarkan permintaan.",
      image:
        "https://images.unsplash.com/photo-1717850702166-4804294d4d4e?auto=format&fit=crop&w=1200&q=80",
      alt: "Pemandangan udara resor tepi laut dengan kolam renang luas di Bali",
    },
    {
      id: "plataran-komodo",
      name: "Plataran Komodo Resort & Spa",
      city: "Labuan Bajo, NTT",
      address:
        "Pantai Waecicu, Labuan Bajo, Kec. Komodo, Kab. Manggarai Barat, NTT 86754",
      pricePerNight: 3900000,
      priceLabel: "Rp 3.900.000 / malam",
      checkInfo:
        "Check-in 14.00 WITA | Check-out 12.00 WITA. Termasuk jemputan dari Bandara Komodo.",
      facilities: [
        "Dermaga Pribadi untuk Tur Pulau",
        "Vila Tepi Pantai",
        "Padma Spa",
        "Restoran Xanadu",
        "Peralatan Snorkeling",
        "Wi-Fi Gratis",
      ],
      importantInfo:
        "Disarankan memesan kapal tur Taman Nasional Komodo minimal 2 hari sebelum keberangkatan melalui meja resepsionis.",
      image:
        "https://images.unsplash.com/photo-1781920904698-c3b11733f9cf?auto=format&fit=crop&w=1200&q=80",
      alt: "Bungalo resor dan kolam tepi laut saat matahari terbenam",
    },
    {
      id: "tentrem-yogyakarta",
      name: "Hotel Tentrem Yogyakarta",
      city: "Yogyakarta",
      address:
        "Jl. P. Mangkubumi No. 72A, Cokrodiningratan, Jetis, Kota Yogyakarta 55233",
      pricePerNight: 2150000,
      priceLabel: "Rp 2.150.000 / malam",
      checkInfo:
        "Check-in 14.00 WIB | Check-out 12.00 WIB. Berjarak 10 menit dari kawasan Malioboro.",
      facilities: [
        "Kolam Renang Utama & Anak",
        "Gaharu Spa",
        "Restoran Kayumanis & Summer Palace",
        "Galeri Batik & Kerajinan",
        "Area Parkir Luas",
        "Pusat Kebugaran 24 Jam",
      ],
      importantInfo:
        "Menyediakan layanan tur pagi menuju Candi Borobudur dan Candi Prambanan. Seluruh area kamar bebas asap rokok.",
      image:
        "https://images.unsplash.com/photo-1647937627312-e4f6589db6fd?auto=format&fit=crop&w=1200&q=80",
      alt: "Area kolam renang hotel yang tenang dikelilingi taman tropis",
    },
    {
      id: "samosir-lagoon",
      name: "Tuktuk Lakeview Resort Samosir",
      city: "Danau Toba, Sumatra Utara",
      address:
        "Jl. Lingkar Tuktuk Siadong, Kec. Simanindo, Kab. Samosir, Sumatra Utara 22395",
      pricePerNight: 1250000,
      priceLabel: "Rp 1.250.000 / malam",
      checkInfo:
        "Check-in 14.00 WIB | Check-out 12.00 WIB. Tersedia dermaga feri kecil dari Parapat.",
      facilities: [
        "Balkon Menghadap Danau Toba",
        "Restoran Masakan Batak & Nusantara",
        "Sewa Sepeda & Kayak",
        "Taman Tepi Danau",
        "Wi-Fi Gratis",
        "Ruang Keluarga",
      ],
      importantInfo:
        "Suhu malam hari di kawasan danau berkisar 18-22 derajat Celsius. Penyeberangan kapal terakhir dari Parapat pukul 19.00 WIB.",
      image:
        "https://images.unsplash.com/photo-1555400038-a088c772c8cd?auto=format&fit=crop&w=1200&q=80",
      alt: "Suasana resor bernuansa alam hijau dan tenang di Indonesia",
    },
  ],
};
