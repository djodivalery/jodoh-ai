/* =========================================================
   JODOH AI — Deterministic Love Compatibility Engine
   100% Offline | Vanilla JS | Local Storage (max 100)
   Note: Math.random() is NEVER used for scoring or narrations.
   ========================================================= */

(function () {
  "use strict";

  const STORAGE_KEY = "jodoh_ai_history_v1";
  const MAX_HISTORY = 100;
  const MAX_NAME_LENGTH = 30;
  const GAUGE_CIRCUMFERENCE = 2 * Math.PI * 94; // matches r="94" in index.html

  /* ---------------------------------------------------------
     Narration Bank: 12 Ramalan & 12 Pesan per Category
     --------------------------------------------------------- */
  const CATEGORY_DATA = [
    {
      tier: 1,
      min: 1,
      max: 20,
      label: "Perlu Pendekatan",
      tagline: "Belum satu frekuensi, tapi bukan berarti tanpa harapan. Mulai pelan-pelan!",
      ramalan: [
        "Energi kalian saat ini masih berjalan di jalur yang berbeda. Butuh lebih banyak obrolan santai agar bisa saling memahami ritme masing-masing.",
        "Awal yang menantang sering kali menyimpan kejutan. Jangan terburu-buru menyimpulkan sebelum kalian benar-benar mengenal sisi aslinya.",
        "Saat ini masih ada tembok tipis di antara kalian. Cobalah mulai dari topik ringan yang sama-sama kalian sukai untuk mencairkan suasana.",
        "Bintang asmara menunjukkan kalian masih di fase kenalan jauh. Jika salah satu berani menyapa lebih dulu, arah cerita bisa berubah.",
        "Perbedaan karakter kalian cukup mencolok sekarang. Namun jika mau saling mendengar, perbedaan justru bisa membuka sudut pandang baru.",
        "Chemistry belum terasa kuat karena kalian belum punya cukup banyak momen bersama. Bangun kepercayaan dari hal kecil terlebih dahulu.",
        "Sinyal hati kalian masih agak malu-malu untuk bertemu. Bersikap apa adanya dan tidak memaksakan keadaan akan membuat suasana jauh lebih nyaman.",
        "Saat ini peluang lebih besar tumbuh lewat pertemanan. Dari teman yang saling menghargai, siapa tahu benih rasa bisa muncul belakangan.",
        "Komunikasi adalah kunci utama buat kalian. Kesalahpahaman kecil bisa cepat selesai jika sama-sama mau menurunkan ego.",
        "Perjalanan cinta kalian butuh kesabaran ekstra. Jangan kejar hasil instan—nikmati proses mengenal tanpa ekspektasi berlebihan.",
        "Aura kalian sekarang masih seperti dua magnet yang belum sejajar. Butuh waktu, humor, dan kejujuran untuk menemukan titik temu.",
        "Belum ada percikan besar hari ini, tapi ketulusan yang konsisten kadang mampu membalikkan prediksi paling skeptis sekalipun."
      ],
      pesan: [
        "Mulailah dari sapaan sederhana, karena semua cerita hebat pernah berawal dari kata halo.",
        "Jangan takut ditolak; mengenal seseorang dengan tulus selalu lebih baik daripada menyimpan penasaran.",
        "Beri waktu untuk saling mengenal tanpa terburu-buru memberi label.",
        "Senyum yang hangat sering kali lebih ampuh daripada seribu kalimat rayuan.",
        "Jadilah pendengar yang baik, karena dari sanalah hati seseorang pelan-pelan terbuka.",
        "Cinta bukan lomba lari; yang paling penting adalah ketulusan saat melangkah.",
        "Kalau memang jodoh, jarak dan waktu hanya akan mencari cara untuk mendekatkan.",
        "Tetap jadi versi terbaik dirimu sendiri—yang tepat akan menghargai itu.",
        "Obrolan kecil yang jujur kadang jauh lebih bermakna daripada janji yang besar.",
        "Jangan memaksa pintu yang belum terbuka; ketuk dengan sopan dan penuh rasa hormat.",
        "Hari ini mungkin belum klop, tapi esok selalu membawa ruang untuk cerita baru.",
        "Rawat energi positifmu, karena hati yang tenang menarik kebaikan yang sepadan."
      ]
    },
    {
      tier: 2,
      min: 21,
      max: 40,
      label: "Mulai Tertarik",
      tagline: "Sudah ada sinyal kecil yang bikin penasaran. Saatnya lebih aktif ngobrol!",
      ramalan: [
        "Ada rasa ingin tahu yang pelan-pelan tumbuh di antara kalian. Satu obrolan seru saja sudah cukup untuk membuka pintu kedekatan baru.",
        "Benih ketertarikan mulai terlihat meski masih samar. Sikap perhatian yang konsisten akan membuat sinyal ini makin jelas.",
        "Kalian punya potensi untuk jadi lebih akrab jika tidak terlalu lama memendam rasa. Beranilah melempar topik yang lebih personal.",
        "Suasana di antara kalian mulai menghangat. Humor kecil dan perhatian sederhana akan menjadi jembatan emas menuju tahap berikutnya.",
        "Ada kecocokan kecil pada cara kalian melihat dunia. Jika dirawat dengan komunikasi rutin, rasa ini bisa berkembang jauh lebih dalam.",
        "Salah satu dari kalian sudah mulai memperhatikan detail kecil. Jangan sia-siakan momen baik untuk lebih sering bertukar cerita.",
        "Energi kalian seperti percikan api pertama—kecil, tapi cukup untuk bikin suasana hati langsung berubah saat bertemu atau chatting.",
        "Awalnya mungkin terlihat biasa saja, namun semakin sering berinteraksi semakin terasa ada sesuatu yang berbeda dari yang lain.",
        "Aura penasaran sedang menguat di antara kalian. Hindari sikap terlalu jual mahal agar alur pendekatan tetap terasa menyenangkan.",
        "Kalian berada di fase manis saat setiap balasan pesan terasa bikin senyum sendiri. Pertahankan energi positif ini.",
        "Ada peluang besar untuk naik level dari sekadar kenalan menjadi teman dekat yang istimewa dalam waktu dekat.",
        "Ketulusan kecil seperti menanyakan kabar di waktu yang tepat akan meninggalkan kesan yang jauh lebih dalam dari dugaanmu."
      ],
      pesan: [
        "Kalau sudah mulai penasaran, jangan biarkan kesempatan lewat begitu saja.",
        "Satu pesan singkat hari ini bisa jadi awal dari ribuan tawa bersama.",
        "Jangan ragu menunjukkan perhatian kecil; orang selalu ingat siapa yang peduli.",
        "Nikmati setiap proses pendekatan tanpa perlu terburu-buru mengatur akhirnya.",
        "Kejujuran yang ringan jauh lebih memikat daripada berpura-pura sempurna.",
        "Tawa yang tulus adalah bahasa cinta paling mudah untuk dipahami.",
        "Beri ruang agar ketertarikan ini tumbuh alami, tanpa tekanan.",
        "Perhatikan hal-hal kecil yang dia ceritakan—itu bukti kamu benar-benar hadir.",
        "Sesekali jadi yang pertama menyapa bukan hal yang memalukan, itu justru berani.",
        "Kalau rasanya nyaman saat ngobrol, itu sudah pertanda awal yang indah.",
        "Biarkan hati bicara lewat tindakan nyata yang sederhana dan konsisten.",
        "Tetap percaya diri, karena daya tarik terkuat selalu datang dari sikap tulus."
      ]
    },
    {
      tier: 3,
      min: 41,
      max: 60,
      label: "Ada Kecocokan",
      tagline: "Frekuensi sudah mulai ketemu! Tinggal tambah kebersamaan biar makin klik.",
      ramalan: [
        "Ada harmoni yang cukup terasa di antara kalian. Semakin sering berbagi cerita, semakin terlihat bahwa kalian punya banyak kesamaan.",
        "Chemistry kalian berada di jalur yang menjanjikan. Jika sama-sama mau terbuka, hubungan ini bisa melangkah jauh lebih serius.",
        "Kalian mudah merasa nyaman saat mengobrol tanpa harus kehabisan bahan. Pondasi seperti ini sangat bagus untuk hubungan jangka panjang.",
        "Perbedaan yang ada justru saling melengkapi ketika kalian mau kompromi. Sisi hangat kalian muncul alami saat bersama.",
        "Energi asmara menunjukkan keseimbangan yang sehat. Tinggal sedikit keberanian untuk memastikan bahwa perasaan ini memang saling terbalas.",
        "Ada potensi kuat berubah dari nyaman menjadi sayang. Momen sederhana bersama bisa berubah menjadi kenangan paling berkesan.",
        "Kalian punya ritme komunikasi yang mulai serasi. Perhatian tulus dan saling percaya akan membawa hubungan ini naik ke level berikutnya.",
        "Aura kalian terlihat kompak saat membicarakan masa depan atau impian kecil. Ini pertanda visi kalian mulai sejajar.",
        "Di balik sikap santai kalian, tersimpan rasa saling peduli yang cukup kuat. Cobalah lebih jujur soal perasaan yang sebenarnya.",
        "Pasangan ini punya modal penting: rasa aman untuk jadi diri sendiri. Rawat kenyamanan itu dengan saling menghargai.",
        "Kalian sering tidak sadar sudah tersenyum saat melihat nama satu sama lain muncul. Itu sinyal nyata kalau chemistry mulai bekerja.",
        "Jika terus dijaga dengan komunikasi hangat, kecocokan kalian bisa meningkat drastis dalam waktu yang tidak terlalu lama."
      ],
      pesan: [
        "Nyaman adalah awal dari cinta yang dewasa; jaga itu baik-baik.",
        "Jangan tunggu momen sempurna untuk bilang bahwa kehadirannya berarti.",
        "Saling menghargai dalam hal kecil akan membuat hubungan makin kuat.",
        "Kamu dan dia sudah satu langkah lebih dekat—terus rawat komunikasinya.",
        "Cinta yang baik tumbuh dari dua orang yang mau belajar saling mengerti.",
        "Luangkan waktu berkualitas tanpa gangguan agar ikatan makin terasa.",
        "Keterbukaan hari ini akan menyelamatkan kalian dari salah paham di kemudian hari.",
        "Tunjukkan apresiasi untuk hal sederhana yang dia lakukan untukmu.",
        "Kalau sudah ada rasa nyaman, jangan takut melangkah lebih pasti.",
        "Dengarkan bukan hanya kata-katanya, tapi juga perasaan di baliknya.",
        "Tetap rendah hati dan jujur—itu magnet terkuat untuk menjaga kecocokan.",
        "Setiap tawa bersama adalah investasi kecil untuk kenangan panjang nanti."
      ]
    },
    {
      tier: 4,
      min: 61,
      max: 80,
      label: "Cocok Banget",
      tagline: "Chemistry kuat dan bikin baper! Kalian serasi banget kalau jalan bareng.",
      ramalan: [
        "Energi cinta kalian bersinar terang! Cara kalian saling memahami terlihat alami, bahkan untuk hal-hal kecil yang jarang disadari orang lain.",
        "Pasangan ini punya aura positif yang langsung terasa. Saat bersama, suasana jadi lebih ringan, hangat, dan penuh tawa.",
        "Kalian berada di frekuensi yang sangat dekat. Saling mendukung dalam suka dan duka adalah kekuatan terbesar hubungan ini.",
        "Kecocokan kalian bukan kebetulan—ada keselarasan kuat antara cara berpikir, selera humor, dan perhatian tulus yang saling diberikan.",
        "Bintang asmara memprediksi momen-momen manis yang makin sering hadir. Jangan kaget kalau kalian makin sulit dipisahkan.",
        "Kalian punya kemampuan hebat untuk menenangkan satu sama lain. Kehadiran pasanganmu terasa seperti tempat pulang yang aman.",
        "Hubungan ini punya daya tarik tinggi untuk bertahan lama. Selama kejujuran tetap dijaga, rasa sayang akan terus bertambah.",
        "Aura kompak kalian bikin banyak orang iri secara positif. Kalian bisa jadi sahabat terbaik sekaligus pasangan paling romantis.",
        "Ada koneksi emosional yang kuat di antara kalian. Sering kali satu tatapan atau satu kata saja sudah cukup untuk saling mengerti.",
        "Langkah kalian terlihat seirama menuju tujuan yang sama. Dukung terus impian satu sama lain agar hubungan makin bertumbuh.",
        "Chemistry sehangat ini layak diperjuangkan dan dirayakan. Jangan ragu membuat kenangan baru yang seru bersama!",
        "Energi saling melengkapi kalian benar-benar menonjol. Apa yang kurang pada satu sisi, hadir dengan lembut dari sisi lainnya."
      ],
      pesan: [
        "Pertahankan kehangatan ini—tidak semua orang mudah menemukan kecocokan sekuat kalian.",
        "Berterima kasihlah karena telah saling memilih di antara banyaknya pilihan.",
        "Jadilah alasan satu sama lain untuk tersenyum lebih banyak setiap hari.",
        "Terus rawat rasa kagum meski kalian sudah sangat saling mengenal.",
        "Peluk erat komunikasi jujur agar ikatan kalian makin tak tergoyahkan.",
        "Rayakan kemenangan kecil bersama, karena itu bikin cinta terasa hidup.",
        "Kalian bukan cuma cocok, kalian juga saling menguatkan.",
        "Jangan berhenti membuat kejutan kecil yang sederhana tapi bermakna.",
        "Rumah terbaik sering kali bukanlah sebuah tempat, melainkan seseorang.",
        "Jaga kepercayaan seperti menjaga harta paling berharga di dunia.",
        "Bila suatu hari ada perbedaan, ingat lagi betapa indahnya alasan kalian bersama.",
        "Bersinarlah bersama—energi kalian berdua membawa kebaikan bagi sekitar."
      ]
    },
    {
      tier: 5,
      min: 81,
      max: 100,
      label: "Sangat Cocok",
      tagline: "Vibes belahan jiwa! Neon pink menyala paling terang buat kalian berdua!",
      ramalan: [
        "Luar biasa! Frekuensi hati kalian menyatu hampir sempurna. Aura belahan jiwa terpancar kuat dari kombinasi nama kalian berdua.",
        "Ini adalah kecocokan kelas atas! Kalian seperti dua potongan puzzle yang memang dirancang untuk saling melengkapi dengan indah.",
        "Chemistry kalian membara manis sekaligus menenangkan. Bersama pasangan ini, hal paling sederhana sekalipun terasa spesial.",
        "Energi asmara berada di puncak tertingginya! Ada rasa saling memiliki yang sehat, penuh hormat, dan dipenuhi kehangatan tulus.",
        "Pasangan ini punya potensi kisah cinta yang awet dan penuh cerita indah. Keselarasan kalian terlihat dari hati, pikiran, hingga langkah.",
        "Seperti lagu favorit yang tak pernah bosan diputar ulang—kebersamaan kalian selalu menghadirkan rasa bahagia yang segar.",
        "Aura kalian berdua sangat harmonis hingga mudah menyebarkan energi baik ke orang-orang di sekitar. Benar-benar pasangan impian!",
        "Bintang jodoh berpihak terang pada kalian. Kepercayaan, canda tawa, dan perhatian tulus berjalan berdampingan dengan seimbang.",
        "Sulit menemukan kombinasi nama seklip ini! Ada ikatan batin yang kuat sehingga kalian bisa saling merasakan tanpa banyak kata.",
        "Mimpi besar terasa lebih mungkin dicapai saat kalian melangkah berdampingan. Terus jadilah tim terbaik satu sama lain.",
        "Ramalan menunjukkan masa depan yang penuh kehangatan dan kesetiaan jika kalian terus saling menjaga dengan penuh kesadaran.",
        "Kalian membuktikan bahwa cinta yang tepat itu terasa mudah, jujur, dan menenangkan. Selamat, vibes jodohnya maksimal!"
      ],
      pesan: [
        "Jaga erat seseorang yang membuat hatimu merasa tenang dan penuh semangat sekaligus.",
        "Cinta terbaik bukan hanya tentang jatuh cinta sekali, tapi memilih orang yang sama setiap hari.",
        "Kalian adalah bukti nyata bahwa dua jiwa bisa menari dalam satu irama indah.",
        "Jangan pernah meremehkan keajaiban dari kesetiaan yang dirawat dengan lembut.",
        "Semoga setiap langkah kalian selalu dikelilingi tawa, doa baik, dan kebahagiaan.",
        "Teruslah jadi tempat pulang paling nyaman untuk satu sama lain.",
        "Pegang tangannya dengan yakin—energi kalian terlalu indah untuk disia-siakan.",
        "Biarkan dunia tahu betapa serasinya kalian, tanpa pernah lupa menjaga privasi hati.",
        "Tumbuhlah tua bersama sambil tetap tertawa seperti saat pertama kali jatuh cinta.",
        "Kalian bukan hanya pasangan yang serasi, tapi juga doa indah yang bertemu jawabannya.",
        "Rayakan cinta kalian dengan syukur, kesabaran, dan perhatian yang tak pernah padam.",
        "Selamat! Chemistry kalian menyala 100% di hati para penonton LIVE hari ini."
      ]
    }
  ];

  /* ---------------------------------------------------------
     DOM References
     --------------------------------------------------------- */
  const els = {
    heartsLayer: document.getElementById("hearts-layer"),
    burstLayer: document.getElementById("burst-layer"),

    form: document.getElementById("match-form"),
    nameOne: document.getElementById("name-one"),
    nameTwo: document.getElementById("name-two"),
    countOne: document.getElementById("count-one"),
    countTwo: document.getElementById("count-two"),
    errorOne: document.getElementById("error-one"),
    errorTwo: document.getElementById("error-two"),
    formError: document.getElementById("form-error"),

    btnCheck: document.getElementById("btn-check"),
    btnNext: document.getElementById("btn-next"),
    btnNextInline: document.getElementById("btn-next-inline"),
    tabNama: document.getElementById("tab-nama"),
    tabWeton: document.getElementById("tab-weton"),
    inputHeading: document.getElementById("input-heading"),
    panelDesc: document.querySelector(".panel-desc"),
    liveTipText: document.getElementById("live-tip-text"),

    wetonForm: document.getElementById("weton-form"),
    dateOne: document.getElementById("date-one"),
    dateTwo: document.getElementById("date-two"),
    wetonNameOne: document.getElementById("weton-name-one"),
    wetonNameTwo: document.getElementById("weton-name-two"),
    wetonPreviewOne: document.getElementById("weton-preview-one"),
    wetonPreviewTwo: document.getElementById("weton-preview-two"),
    wetonErrorOne: document.getElementById("weton-error-one"),
    wetonErrorTwo: document.getElementById("weton-error-two"),
    btnCheckWeton: document.getElementById("btn-check-weton"),
    btnWetonNext: document.getElementById("btn-weton-next"),
    btnWetonReset: document.getElementById("btn-weton-reset"),

    btnReset: document.getElementById("btn-reset"),
    btnCopy: document.getElementById("btn-copy"),
    btnFullscreen: document.getElementById("btn-fullscreen"),
    iconFsEnter: document.getElementById("icon-fs-enter"),
    iconFsExit: document.getElementById("icon-fs-exit"),
    labelFullscreen: document.getElementById("label-fullscreen"),

    resultIdle: document.getElementById("result-idle"),
    idleTitle: document.getElementById("idle-title"),
    idleText: document.getElementById("idle-text"),
    legendNama: document.getElementById("legend-nama"),
    legendWeton: document.getElementById("legend-weton"),
    resultContent: document.getElementById("result-content"),
    resNameOne: document.getElementById("res-name-one"),
    resNameTwo: document.getElementById("res-name-two"),
    wetonBreakdown: document.getElementById("weton-breakdown"),
    wetonDetailOne: document.getElementById("weton-detail-one"),
    wetonDetailTwo: document.getElementById("weton-detail-two"),
    wetonDetailTotal: document.getElementById("weton-detail-total"),
    resScore: document.getElementById("res-score"),
    gaugeProgress: document.getElementById("gauge-progress"),
    resCategory: document.getElementById("res-category"),
    resTagline: document.getElementById("res-tagline"),
    resCardOneTitle: document.getElementById("res-card-one-title"),
    resCardTwoTitle: document.getElementById("res-card-two-title"),
    resRamalan: document.getElementById("res-ramalan"),
    resPesan: document.getElementById("res-pesan"),

    btnToggleHistory: document.getElementById("btn-toggle-history"),
    btnCloseHistory: document.getElementById("btn-close-history"),
    btnClearHistory: document.getElementById("btn-clear-history"),
    historyBadge: document.getElementById("history-badge"),
    historySubtitle: document.getElementById("history-subtitle"),
    historyPanel: document.getElementById("history-panel"),
    drawerBackdrop: document.getElementById("drawer-backdrop"),
    historyList: document.getElementById("history-list"),

    confirmModal: document.getElementById("confirm-modal"),
    btnConfirmCancel: document.getElementById("btn-confirm-cancel"),
    btnConfirmYes: document.getElementById("btn-confirm-yes"),

    toast: document.getElementById("toast")
  };

  /* ---------------------------------------------------------
     Primbon Jawa Weton Constants (Anchor: 17 Agu 1945 = Jumat Legi)
     --------------------------------------------------------- */
  const WETON_ANCHOR_UTC = Date.UTC(1945, 7, 17); // 1945-08-17 = Jumat Legi
  const HARI_NAMES = ["Minggu", "Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu"];
  const NEPTU_HARI = [5, 4, 3, 7, 8, 6, 9];
  const PASARAN_NAMES = ["Legi", "Pahing", "Pon", "Wage", "Kliwon"];
  const NEPTU_PASARAN = [5, 9, 7, 4, 8];

  const WETON_RESULTS = {
    1: {
      name: "PEGAT",
      tier: 1,
      score: 32,
      tagline: "Ada ujian komunikasi & ego. Perlu kesabaran ekstra agar tetap utuh.",
      ramalan: "Dalam Primbon Jawa, hitungan Pegat menandakan pasangan berpotensi menghadapi tantangan dari perbedaan prinsip, ekonomi, atau campur tangan sekitar. Ini bukan vonis akhir, melainkan pengingat agar kalian lebih matang dalam mengambil keputusan bersama.",
      pesan: "Kunci melewati Pegat adalah saling mendengar tanpa menghakimi, menjaga doa, dan selalu mendahulukan musyawarah daripada emosi."
    },
    2: {
      name: "RATU",
      tier: 5,
      score: 94,
      tagline: "Sangat serasi, disegani & penuh kebahagiaan! Auranya bak raja dan ratu.",
      ramalan: "Ratu adalah salah satu hitungan terbaik dalam Primbon Jawa! Pasangan ini dipercaya punya karisma kuat, rumah tangga harmonis, saling menghormati, dan mudah membawa energi positif bagi orang-orang di sekitar.",
      pesan: "Pertahankan kerendahan hati dan rasa saling menghargai agar kebahagiaan besar ini terus mengalir dari tahun ke tahun."
    },
    3: {
      name: "JODOH",
      tier: 5,
      score: 96,
      tagline: "Benar-benar berjodoh! Saling melengkapi & klik luar dalam.",
      ramalan: "Sesuai namanya, hitungan Jodoh menandakan kalian sangat cocok satu sama lain. Baik dalam suka maupun duka, pasangan ini cenderung mampu menerima kekurangan, saling mendukung impian, dan membangun hubungan yang awet.",
      pesan: "Rawat rasa syukur setiap hari—jodoh terbaik bukan hanya yang ditakdirkan bertemu, tetapi yang terus saling menjaga dengan tulus."
    },
    4: {
      name: "TOPO",
      tier: 3,
      score: 64,
      tagline: "Awal penuh perjuangan, tapi berbuah manis & mapan di akhir.",
      ramalan: "Dalam Primbon Jawa, Topo berarti kalian mungkin mengalami fase ujian atau penyesuaian di awal hubungan. Namun jika berhasil bertahan bersama, masa depan pasangan ini diprediksi jauh lebih tenang, sejahtera, dan penuh kebahagiaan.",
      pesan: "Jangan mudah menyerah saat badai datang di awal; proses menempa kalian menjadi pasangan paling tangguh di masa depan."
    },
    5: {
      name: "TINARI",
      tier: 4,
      score: 82,
      tagline: "Murah rezeki, penuh tawa & sering dinaungi keberuntungan!",
      ramalan: "Tinari adalah pertanda baik yang membawa kemudahan rezeki dan kebahagiaan. Pasangan ini cenderung tidak pernah kehabisan jalan saat menghadapi kesulitan, karena selalu ada saja peluang dan bantuan baik yang datang.",
      pesan: "Teruslah berbagi kebaikan dan menjaga kekompakan—energi positif kalian adalah magnet terbaik bagi keberuntungan bersama."
    },
    6: {
      name: "PADU",
      tier: 2,
      score: 48,
      tagline: "Sering beda pendapat kecil, tapi tetap bisa kuat jika saling mengalah.",
      ramalan: "Padu menandakan pasangan yang kerap mengalami perdebatan dari hal-hal sepele. Meski begitu, pertengkaran kecil ini biasanya tidak sampai memisahkan selama keduanya masih mau saling memaafkan dan menurunkan ego.",
      pesan: "Pilih menjadi tenang daripada sekadar menang berdebat. Pelukan hangat sering kali jauh lebih cepat menyelesaikan masalah."
    },
    7: {
      name: "SUJANAN",
      tier: 1,
      score: 38,
      tagline: "Waspada salah paham & cemburu berlebihan. Jaga kepercayaan!",
      ramalan: "Menurut Primbon Jawa, Sujanan mengingatkan pasangan agar berhati-hati terhadap rasa curiga, salah paham, atau godaan pihak luar. Keterbukaan penuh adalah benteng paling ampuh untuk menjaga ketenangan hati berdua.",
      pesan: "Bangun kepercayaan dengan kejujuran kecil setiap hari, dan biasakan klarifikasi langsung daripada menebak-nebak."
    },
    8: {
      name: "PESTHI",
      tier: 5,
      score: 92,
      tagline: "Rukun, tenteram, damai & langgeng hingga menua bersama!",
      ramalan: "Pesthi melambangkan keharmonisan yang stabil dan menenangkan. Pasangan ini dipercaya mampu menjaga kedamaian rumah tangga meski menghadapi berbagai persoalan hidup, karena fondasi rasa sayangnya kuat dan dewasa.",
      pesan: "Jadikan rumah dan hati satu sama lain sebagai tempat pulang paling damai di dunia. Selamat, hitungan kalian sangat teduh!"
    }
  };

  /* ---------------------------------------------------------
     State
     --------------------------------------------------------- */
  let activeMode = "nama"; // "nama" | "weton"
  let history = loadHistory();
  let currentResult = null;
  let scoreAnimFrame = null;
  let toastTimer = null;

  /* ---------------------------------------------------------
     Deterministic Hashing & Scoring Engine (NO Math.random)
     --------------------------------------------------------- */
  function normalizeName(raw) {
    return String(raw || "")
      .trim()
      .replace(/\s+/g, " ")
      .toLowerCase();
  }

  function formatDisplayName(raw) {
    return String(raw || "")
      .trim()
      .replace(/\s+/g, " ");
  }

  function buildPairKey(nameA, nameB) {
    const a = normalizeName(nameA);
    const b = normalizeName(nameB);
    // Order-independent deterministic key so "A + B" === "B + A"
    return a < b ? `${a}||${b}` : `${b}||${a}`;
  }

  function hashString32(str, seed) {
    let h = (2166136261 ^ (seed >>> 0)) >>> 0;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619) >>> 0;
    }
    // Murmur3 finalizer avalanche for even distribution
    h ^= h >>> 16;
    h = Math.imul(h, 2246822507) >>> 0;
    h ^= h >>> 13;
    h = Math.imul(h, 3266489909) >>> 0;
    h ^= h >>> 16;
    return h >>> 0;
  }

  function getCategoryForScore(score) {
    for (let i = 0; i < CATEGORY_DATA.length; i++) {
      const cat = CATEGORY_DATA[i];
      if (score >= cat.min && score <= cat.max) {
        return cat;
      }
    }
    return CATEGORY_DATA[CATEGORY_DATA.length - 1];
  }

  function calculateMatch(rawNameOne, rawNameTwo) {
    const nameOne = formatDisplayName(rawNameOne);
    const nameTwo = formatDisplayName(rawNameTwo);
    const pairKey = buildPairKey(nameOne, nameTwo);

    // Deterministic score in range 1..100
    const scoreHash = hashString32(`score:${pairKey}`, 0x9e3779b9);
    const score = (scoreHash % 100) + 1;

    const category = getCategoryForScore(score);

    // Deterministic narration selection (independent seeds)
    const ramalanHash = hashString32(`ramalan:${pairKey}`, 0x85ebca6b);
    const pesanHash = hashString32(`pesan:${pairKey}`, 0xc2b2ae35);

    const ramalan = category.ramalan[ramalanHash % category.ramalan.length];
    const pesan = category.pesan[pesanHash % category.pesan.length];

    return {
      mode: "nama",
      pairKey,
      nameOne,
      nameTwo,
      score,
      tier: category.tier,
      category: category.label,
      tagline: category.tagline,
      ramalan,
      pesan,
      timestamp: Date.now()
    };
  }

  /* ---------------------------------------------------------
     Primbon Jawa Weton Engine (UTC-safe, 100% Offline)
     --------------------------------------------------------- */
  function computeWetonFromDate(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) {
      return null;
    }
    const parts = dateStr.split("-").map(Number);
    const year = parts[0];
    const month = parts[1];
    const day = parts[2];
    const targetUTC = Date.UTC(year, month - 1, day);
    const checkDate = new Date(targetUTC);
    if (
      checkDate.getUTCFullYear() !== year ||
      checkDate.getUTCMonth() !== month - 1 ||
      checkDate.getUTCDate() !== day
    ) {
      return null;
    }

    const diffDays = Math.round((targetUTC - WETON_ANCHOR_UTC) / 86400000);
    const hariIdx = checkDate.getUTCDay();
    const pasaranIdx = ((diffDays % 5) + 5) % 5;

    const hari = HARI_NAMES[hariIdx];
    const pasaran = PASARAN_NAMES[pasaranIdx];
    const neptuHari = NEPTU_HARI[hariIdx];
    const neptuPasaran = NEPTU_PASARAN[pasaranIdx];
    const neptu = neptuHari + neptuPasaran;

    return {
      dateStr,
      hari,
      pasaran,
      label: `${hari} ${pasaran}`,
      neptuHari,
      neptuPasaran,
      neptu
    };
  }

  function updateWetonPreview(inputEl, chipEl) {
    const info = computeWetonFromDate(inputEl.value);
    if (!info) {
      chipEl.hidden = true;
      chipEl.textContent = "-";
      return;
    }
    chipEl.textContent = `${info.label} • Neptu ${info.neptu}`;
    chipEl.hidden = false;
  }

  function clearWetonErrors() {
    els.wetonErrorOne.textContent = "";
    els.wetonErrorTwo.textContent = "";
    els.dateOne.classList.remove("invalid");
    els.dateTwo.classList.remove("invalid");
  }

  function validateWetonInputs() {
    clearWetonErrors();
    let valid = true;

    const w1 = computeWetonFromDate(els.dateOne.value);
    const w2 = computeWetonFromDate(els.dateTwo.value);

    if (!w1) {
      els.wetonErrorOne.textContent = "Pilih tanggal lahir pertama yang valid.";
      els.dateOne.classList.add("invalid");
      valid = false;
    }
    if (!w2) {
      els.wetonErrorTwo.textContent = "Pilih tanggal lahir pasangan yang valid.";
      els.dateTwo.classList.add("invalid");
      valid = false;
    }

    if (!valid) {
      if (!w1) els.dateOne.focus();
      else if (!w2) els.dateTwo.focus();
    }
    return valid;
  }

  function calculateWetonMatch(dateOneStr, dateTwoStr, rawNameOne, rawNameTwo) {
    const wetonOne = computeWetonFromDate(dateOneStr);
    const wetonTwo = computeWetonFromDate(dateTwoStr);
    const totalNeptu = wetonOne.neptu + wetonTwo.neptu;
    const remainder = totalNeptu % 8 === 0 ? 8 : totalNeptu % 8;
    const info = WETON_RESULTS[remainder];

    const nameOne = formatDisplayName(rawNameOne) || wetonOne.label;
    const nameTwo = formatDisplayName(rawNameTwo) || wetonTwo.label;

    const sortedDates =
      dateOneStr < dateTwoStr ? `${dateOneStr}||${dateTwoStr}` : `${dateTwoStr}||${dateOneStr}`;
    const pairKey = `weton:${sortedDates}:${normalizeName(rawNameOne)}:${normalizeName(rawNameTwo)}`;

    return {
      mode: "weton",
      pairKey,
      nameOne,
      nameTwo,
      dateOne: dateOneStr,
      dateTwo: dateTwoStr,
      rawNameOne: formatDisplayName(rawNameOne),
      rawNameTwo: formatDisplayName(rawNameTwo),
      wetonOne,
      wetonTwo,
      totalNeptu,
      remainder,
      score: info.score,
      tier: info.tier,
      category: `${info.name} (Sisa ${remainder})`,
      tagline: info.tagline,
      ramalan: info.ramalan,
      pesan: info.pesan,
      timestamp: Date.now()
    };
  }

  function switchMode(mode) {
    if (mode !== "nama" && mode !== "weton") return;
    activeMode = mode;

    const isWeton = mode === "weton";
    els.tabNama.classList.toggle("active", !isWeton);
    els.tabNama.setAttribute("aria-selected", String(!isWeton));
    els.tabWeton.classList.toggle("active", isWeton);
    els.tabWeton.setAttribute("aria-selected", String(isWeton));

    els.form.hidden = isWeton;
    els.wetonForm.hidden = !isWeton;

    els.inputHeading.textContent = isWeton ? "Masukkan Tanggal Lahir" : "Masukkan Dua Nama";
    els.panelDesc.textContent = isWeton
      ? "Hitung weton Jawa & neptu pasangan berdasarkan Primbon tradisional."
      : "Ketik nama kamu dan pasangan untuk melihat persentase & ramalan asmara.";
    els.liveTipText.innerHTML = isWeton
      ? "Nama panggilan bersifat opsional—bisa langsung pilih <strong>tanggal lahir</strong>."
      : "Tekan <kbd>Enter</kbd> setelah mengetik nama kedua untuk hasil instan.";

    els.idleTitle.textContent = isWeton ? "Siap Cek Weton Primbon!" : "Siap Cek Jodoh LIVE!";
    els.idleText.innerHTML = isWeton
      ? "Pilih dua tanggal lahir di samping lalu tekan <strong>CEK WETON</strong> untuk menghitung neptu &amp; artinya."
      : "Masukkan dua nama di samping lalu tekan <strong>CEK KECOCOKAN</strong>. Pasangan yang sama selalu mendapatkan skor &amp; ramalan yang konsisten.";

    els.legendNama.hidden = isWeton;
    els.legendWeton.hidden = !isWeton;

    // Return result stage cleanly to idle for the newly selected mode
    if (scoreAnimFrame) {
      cancelAnimationFrame(scoreAnimFrame);
      scoreAnimFrame = null;
    }
    currentResult = null;
    document.body.removeAttribute("data-tier");
    els.wetonBreakdown.hidden = true;
    els.resultContent.hidden = true;
    els.resultIdle.hidden = false;
  }

  /* ---------------------------------------------------------
     Validation
     --------------------------------------------------------- */
  function updateCharCounter(inputEl, counterEl) {
    const len = inputEl.value.length;
    counterEl.textContent = `${len}/${MAX_NAME_LENGTH}`;
    counterEl.classList.toggle("near-limit", len >= 25);
  }

  function clearFieldErrors() {
    els.errorOne.textContent = "";
    els.errorTwo.textContent = "";
    els.formError.textContent = "";
    els.nameOne.classList.remove("invalid");
    els.nameTwo.classList.remove("invalid");
  }

  function validateInputs() {
    clearFieldErrors();
    let valid = true;

    const rawOne = els.nameOne.value;
    const rawTwo = els.nameTwo.value;
    const cleanOne = formatDisplayName(rawOne);
    const cleanTwo = formatDisplayName(rawTwo);

    if (!cleanOne) {
      els.errorOne.textContent = "Nama pertama wajib diisi dan tidak boleh hanya spasi.";
      els.nameOne.classList.add("invalid");
      valid = false;
    } else if (rawOne.length > MAX_NAME_LENGTH) {
      els.errorOne.textContent = `Maksimal ${MAX_NAME_LENGTH} karakter.`;
      els.nameOne.classList.add("invalid");
      valid = false;
    }

    if (!cleanTwo) {
      els.errorTwo.textContent = "Nama pasangan wajib diisi dan tidak boleh hanya spasi.";
      els.nameTwo.classList.add("invalid");
      valid = false;
    } else if (rawTwo.length > MAX_NAME_LENGTH) {
      els.errorTwo.textContent = `Maksimal ${MAX_NAME_LENGTH} karakter.`;
      els.nameTwo.classList.add("invalid");
      valid = false;
    }

    if (!valid) {
      if (!cleanOne) {
        els.nameOne.focus();
      } else if (!cleanTwo) {
        els.nameTwo.focus();
      }
    }

    return valid;
  }

  /* ---------------------------------------------------------
     Local Storage History (Max 100)
     --------------------------------------------------------- */
  function loadHistory() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.slice(0, MAX_HISTORY) : [];
    } catch (err) {
      return [];
    }
  }

  function saveHistory() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
    } catch (err) {
      // Gracefully ignore storage quota / privacy mode restrictions
    }
  }

  function addToHistory(entry) {
    // Move existing identical pair to top so list stays neat during LIVE
    history = history.filter((item) => item.pairKey !== entry.pairKey);
    history.unshift(entry);
    if (history.length > MAX_HISTORY) {
      history = history.slice(0, MAX_HISTORY);
    }
    saveHistory();
    renderHistory();
  }

  function formatTime(ts) {
    try {
      const d = new Date(ts);
      return d.toLocaleTimeString("id-ID", { hour: "2-digit", minute: "2-digit" });
    } catch (err) {
      return "";
    }
  }

  function renderHistory() {
    const count = history.length;
    els.historyBadge.textContent = String(count);
    els.historySubtitle.textContent = `${count} dari ${MAX_HISTORY} tersimpan lokal`;
    els.btnClearHistory.disabled = count === 0;

    els.historyList.innerHTML = "";
    if (count === 0) {
      const empty = document.createElement("p");
      empty.className = "history-empty";
      empty.textContent = "Belum ada pasangan yang dicek. Hasil akan tersimpan otomatis di sini.";
      els.historyList.appendChild(empty);
      return;
    }

    const fragment = document.createDocumentFragment();
    history.forEach((item) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "history-item";
      btn.addEventListener("click", () => {
        if (item.mode === "weton" && item.dateOne && item.dateTwo) {
          switchMode("weton");
          els.dateOne.value = item.dateOne;
          els.dateTwo.value = item.dateTwo;
          els.wetonNameOne.value = item.rawNameOne || "";
          els.wetonNameTwo.value = item.rawNameTwo || "";
          updateWetonPreview(els.dateOne, els.wetonPreviewOne);
          updateWetonPreview(els.dateTwo, els.wetonPreviewTwo);
          clearWetonErrors();
          const freshWeton = calculateWetonMatch(
            item.dateOne,
            item.dateTwo,
            item.rawNameOne || "",
            item.rawNameTwo || ""
          );
          displayResult(freshWeton, false);
        } else {
          switchMode("nama");
          els.nameOne.value = item.nameOne;
          els.nameTwo.value = item.nameTwo;
          updateCharCounter(els.nameOne, els.countOne);
          updateCharCounter(els.nameTwo, els.countTwo);
          clearFieldErrors();
          const freshResult = calculateMatch(item.nameOne, item.nameTwo);
          displayResult(freshResult, false);
        }
        closeHistoryDrawer();
      });

      const meta = document.createElement("div");
      meta.className = "history-meta";

      const names = document.createElement("div");
      names.className = "history-names";
      if (item.mode === "weton") {
        const tag = document.createElement("span");
        tag.className = "history-mode-tag";
        tag.textContent = "WETON";
        names.appendChild(tag);
      }
      names.appendChild(document.createTextNode(`${item.nameOne} ❤ ${item.nameTwo}`));

      const sub = document.createElement("div");
      sub.className = "history-sub";
      const timeStr = formatTime(item.timestamp);
      sub.textContent = timeStr ? `${item.category} • ${timeStr}` : item.category;

      meta.appendChild(names);
      meta.appendChild(sub);

      const badge = document.createElement("span");
      badge.className = "history-score";
      badge.textContent = `${item.score}%`;

      btn.appendChild(meta);
      btn.appendChild(badge);
      fragment.appendChild(btn);
    });

    els.historyList.appendChild(fragment);
  }

  /* ---------------------------------------------------------
     Result Display & Animations
     --------------------------------------------------------- */
  function animatePercentage(targetScore) {
    if (scoreAnimFrame) {
      cancelAnimationFrame(scoreAnimFrame);
      scoreAnimFrame = null;
    }

    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const targetOffset = GAUGE_CIRCUMFERENCE * (1 - targetScore / 100);

    if (prefersReduced) {
      els.resScore.textContent = String(targetScore);
      els.gaugeProgress.style.strokeDashoffset = String(targetOffset);
      return;
    }

    // Reset gauge cleanly before animating up
    els.gaugeProgress.style.transition = "none";
    els.gaugeProgress.style.strokeDashoffset = String(GAUGE_CIRCUMFERENCE);
    // Force reflow so transition kicks in cleanly
    void els.gaugeProgress.getBoundingClientRect();
    els.gaugeProgress.style.transition = "stroke-dashoffset 1.2s cubic-bezier(0.22, 1, 0.36, 1)";
    els.gaugeProgress.style.strokeDashoffset = String(targetOffset);

    const duration = 1150;
    const startTime = performance.now();

    function step(now) {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      const val = Math.round(eased * targetScore);
      els.resScore.textContent = String(val);

      if (progress < 1) {
        scoreAnimFrame = requestAnimationFrame(step);
      } else {
        els.resScore.textContent = String(targetScore);
        scoreAnimFrame = null;
      }
    }

    scoreAnimFrame = requestAnimationFrame(step);
  }

  function triggerHeartBurst(originEl, tier) {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const rect = originEl
      ? originEl.getBoundingClientRect()
      : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };

    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    const count = tier >= 5 ? 24 : tier >= 4 ? 18 : 12;

    for (let i = 0; i < count; i++) {
      const img = document.createElement("img");
      img.src = "assets/heart-spark.svg";
      img.alt = "";
      img.className = "burst-heart";

      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
      const distance = 90 + Math.random() * 170;
      const dx = Math.cos(angle) * distance;
      const dy = Math.sin(angle) * distance - 35;
      const size = 16 + Math.random() * 18;

      img.style.left = `${cx}px`;
      img.style.top = `${cy}px`;
      img.style.width = `${size}px`;
      img.style.height = `${size}px`;
      img.style.setProperty("--dx", `${dx.toFixed(1)}px`);
      img.style.setProperty("--dy", `${dy.toFixed(1)}px`);
      img.style.setProperty("--rot", `${((Math.random() - 0.5) * 140).toFixed(0)}deg`);
      img.style.setProperty("--dur", `${(700 + Math.random() * 480).toFixed(0)}ms`);

      els.burstLayer.appendChild(img);
      window.setTimeout(() => img.remove(), 1250);
    }
  }

  function displayResult(result, withBurst) {
    currentResult = result;
    document.body.setAttribute("data-tier", String(result.tier));

    const isWeton = result.mode === "weton";
    els.resNameOne.textContent = result.nameOne;
    els.resNameTwo.textContent = result.nameTwo;
    els.resCategory.textContent = result.category;
    els.resTagline.textContent = result.tagline;
    els.resCardOneTitle.textContent = isWeton ? "Arti Weton Primbon" : "Ramalan Asmara";
    els.resCardTwoTitle.textContent = isWeton ? "Pesan Bijak" : "Pesan Romantis";
    els.resRamalan.textContent = result.ramalan;
    els.resPesan.textContent = result.pesan;

    if (isWeton && result.wetonOne && result.wetonTwo) {
      els.wetonDetailOne.textContent = `${result.wetonOne.label} (${result.wetonOne.neptu})`;
      els.wetonDetailTwo.textContent = `${result.wetonTwo.label} (${result.wetonTwo.neptu})`;
      els.wetonDetailTotal.textContent = `Neptu ${result.totalNeptu}`;
      els.wetonBreakdown.hidden = false;
    } else {
      els.wetonBreakdown.hidden = true;
    }

    els.resultIdle.hidden = true;
    els.resultContent.hidden = false;

    // Retrigger reveal animation cleanly
    els.resultContent.classList.remove("reveal");
    void els.resultContent.offsetWidth;
    els.resultContent.classList.add("reveal");

    animatePercentage(result.score);

    if (withBurst) {
      triggerHeartBurst(els.resScore, result.tier);
    }
  }

  function resetToIdle() {
    if (scoreAnimFrame) {
      cancelAnimationFrame(scoreAnimFrame);
      scoreAnimFrame = null;
    }
    currentResult = null;
    document.body.removeAttribute("data-tier");
    els.wetonBreakdown.hidden = true;

    if (activeMode === "weton") {
      els.dateOne.value = "";
      els.dateTwo.value = "";
      els.wetonNameOne.value = "";
      els.wetonNameTwo.value = "";
      updateWetonPreview(els.dateOne, els.wetonPreviewOne);
      updateWetonPreview(els.dateTwo, els.wetonPreviewTwo);
      clearWetonErrors();
      els.dateOne.focus();
    } else {
      els.nameOne.value = "";
      els.nameTwo.value = "";
      updateCharCounter(els.nameOne, els.countOne);
      updateCharCounter(els.nameTwo, els.countTwo);
      clearFieldErrors();
      els.nameOne.focus();
    }

    els.resScore.textContent = "0";
    els.gaugeProgress.style.strokeDashoffset = String(GAUGE_CIRCUMFERENCE);
    els.resultContent.hidden = true;
    els.resultIdle.hidden = false;
  }

  function prepareNextPair() {
    if (activeMode === "weton") {
      els.dateOne.value = "";
      els.dateTwo.value = "";
      els.wetonNameOne.value = "";
      els.wetonNameTwo.value = "";
      updateWetonPreview(els.dateOne, els.wetonPreviewOne);
      updateWetonPreview(els.dateTwo, els.wetonPreviewTwo);
      clearWetonErrors();
      els.dateOne.focus();
    } else {
      els.nameOne.value = "";
      els.nameTwo.value = "";
      updateCharCounter(els.nameOne, els.countOne);
      updateCharCounter(els.nameTwo, els.countTwo);
      clearFieldErrors();
      els.nameOne.focus();
    }
    showToast("Siap cek pasangan berikutnya!");
  }

  /* ---------------------------------------------------------
     Toast Helper
     --------------------------------------------------------- */
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.hidden = false;
    if (toastTimer) {
      clearTimeout(toastTimer);
    }
    toastTimer = window.setTimeout(() => {
      els.toast.hidden = true;
    }, 2600);
  }

  /* ---------------------------------------------------------
     Copy Result (with offline file:// fallback)
     --------------------------------------------------------- */
  function copyResult() {
    if (!currentResult) {
      showToast("Belum ada hasil untuk disalin.");
      return;
    }

    const lines =
      currentResult.mode === "weton"
        ? [
            "💖 HASIL CEK WETON — JODOH AI 💖",
            `${currentResult.nameOne} ❤ ${currentResult.nameTwo}`,
            `${currentResult.wetonOne.label} (${currentResult.wetonOne.neptu}) + ${currentResult.wetonTwo.label} (${currentResult.wetonTwo.neptu}) = Neptu ${currentResult.totalNeptu}`,
            `Hasil Primbon: ${currentResult.category} (${currentResult.score}%)`,
            "",
            `✨ Arti Weton Primbon:\n${currentResult.ramalan}`,
            "",
            `💌 Pesan Bijak:\n${currentResult.pesan}`
          ]
        : [
            "💖 HASIL JODOH AI 💖",
            `${currentResult.nameOne} ❤ ${currentResult.nameTwo}`,
            `Kecocokan: ${currentResult.score}% (${currentResult.category})`,
            "",
            `✨ Ramalan Asmara:\n${currentResult.ramalan}`,
            "",
            `💌 Pesan Romantis:\n${currentResult.pesan}`
          ];
    const text = lines.join("\n");

    const fallbackCopy = () => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      try {
        document.execCommand("copy");
        showToast("Hasil ramalan berhasil disalin!");
      } catch (err) {
        showToast("Gagal menyalin otomatis.");
      } finally {
        textarea.remove();
      }
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard.writeText(text).then(
        () => showToast("Hasil ramalan berhasil disalin!"),
        () => fallbackCopy()
      );
    } else {
      fallbackCopy();
    }
  }

  /* ---------------------------------------------------------
     History Drawer & Confirm Modal
     --------------------------------------------------------- */
  function openHistoryDrawer() {
    els.historyPanel.classList.add("open");
    els.historyPanel.setAttribute("aria-hidden", "false");
    els.drawerBackdrop.hidden = false;
    els.btnToggleHistory.setAttribute("aria-expanded", "true");
  }

  function closeHistoryDrawer() {
    els.historyPanel.classList.remove("open");
    els.historyPanel.setAttribute("aria-hidden", "true");
    els.drawerBackdrop.hidden = true;
    els.btnToggleHistory.setAttribute("aria-expanded", "false");
  }

  function toggleHistoryDrawer() {
    if (els.historyPanel.classList.contains("open")) {
      closeHistoryDrawer();
    } else {
      openHistoryDrawer();
    }
  }

  function openConfirmModal() {
    if (history.length === 0) return;
    els.confirmModal.hidden = false;
    els.btnConfirmCancel.focus();
  }

  function closeConfirmModal() {
    els.confirmModal.hidden = true;
  }

  /* ---------------------------------------------------------
     Fullscreen Controls
     --------------------------------------------------------- */
  function updateFullscreenUI() {
    const isFs = Boolean(document.fullscreenElement || document.webkitFullscreenElement);
    els.iconFsEnter.hidden = isFs;
    els.iconFsExit.hidden = !isFs;
    els.labelFullscreen.textContent = isFs ? "Keluar" : "Fullscreen";
  }

  function toggleFullscreen() {
    const doc = document;
    const el = doc.documentElement;
    const isFs = Boolean(doc.fullscreenElement || doc.webkitFullscreenElement);

    try {
      if (!isFs) {
        if (el.requestFullscreen) {
          const p = el.requestFullscreen();
          if (p && typeof p.catch === "function") {
            p.catch(() => showToast("Mode fullscreen tidak tersedia di browser ini."));
          }
        } else if (el.webkitRequestFullscreen) {
          el.webkitRequestFullscreen();
        } else {
          showToast("Browser tidak mendukung mode fullscreen.");
        }
      } else {
        if (doc.exitFullscreen) {
          const p = doc.exitFullscreen();
          if (p && typeof p.catch === "function") {
            p.catch(() => {});
          }
        } else if (doc.webkitExitFullscreen) {
          doc.webkitExitFullscreen();
        }
      }
    } catch (err) {
      showToast("Tidak dapat mengubah mode fullscreen.");
    }
  }

  /* ---------------------------------------------------------
     Ambient Floating Hearts (Visual Only)
     --------------------------------------------------------- */
  function initFloatingHearts() {
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const total = 16;
    const fragment = document.createDocumentFragment();

    for (let i = 0; i < total; i++) {
      const heart = document.createElement("img");
      heart.src = "assets/heart-spark.svg";
      heart.alt = "";
      heart.className = "floating-heart";

      const left = Math.random() * 100;
      const size = 16 + Math.random() * 26;
      const duration = 11 + Math.random() * 14;
      const delay = -(Math.random() * duration);
      const drift = (Math.random() - 0.5) * 90;
      const opacity = 0.14 + Math.random() * 0.24;

      heart.style.left = `${left.toFixed(1)}%`;
      heart.style.width = `${size.toFixed(0)}px`;
      heart.style.height = `${size.toFixed(0)}px`;
      heart.style.animationDuration = `${duration.toFixed(1)}s`;
      heart.style.animationDelay = `${delay.toFixed(1)}s`;
      heart.style.setProperty("--drift", `${drift.toFixed(0)}px`);
      heart.style.setProperty("--max-op", opacity.toFixed(2));
      heart.style.setProperty("--rot-start", `${((Math.random() - 0.5) * 30).toFixed(0)}deg`);
      heart.style.setProperty("--rot-end", `${((Math.random() - 0.5) * 50).toFixed(0)}deg`);

      fragment.appendChild(heart);
    }

    els.heartsLayer.appendChild(fragment);
  }

  /* ---------------------------------------------------------
     Event Bindings
     --------------------------------------------------------- */
  function bindEvents() {
    els.tabNama.addEventListener("click", () => switchMode("nama"));
    els.tabWeton.addEventListener("click", () => switchMode("weton"));

    els.nameOne.addEventListener("input", () => {
      updateCharCounter(els.nameOne, els.countOne);
      if (els.errorOne.textContent) {
        els.errorOne.textContent = "";
        els.nameOne.classList.remove("invalid");
      }
    });

    els.nameTwo.addEventListener("input", () => {
      updateCharCounter(els.nameTwo, els.countTwo);
      if (els.errorTwo.textContent) {
        els.errorTwo.textContent = "";
        els.nameTwo.classList.remove("invalid");
      }
    });

    els.form.addEventListener("submit", (event) => {
      event.preventDefault();

      // Button press visual pulse
      els.btnCheck.classList.remove("pulse-click");
      void els.btnCheck.offsetWidth;
      els.btnCheck.classList.add("pulse-click");

      if (!validateInputs()) {
        return;
      }

      const result = calculateMatch(els.nameOne.value, els.nameTwo.value);
      addToHistory(result);
      displayResult(result, true);
    });

    els.dateOne.addEventListener("input", () => {
      updateWetonPreview(els.dateOne, els.wetonPreviewOne);
      if (els.wetonErrorOne.textContent) {
        els.wetonErrorOne.textContent = "";
        els.dateOne.classList.remove("invalid");
      }
    });

    els.dateTwo.addEventListener("input", () => {
      updateWetonPreview(els.dateTwo, els.wetonPreviewTwo);
      if (els.wetonErrorTwo.textContent) {
        els.wetonErrorTwo.textContent = "";
        els.dateTwo.classList.remove("invalid");
      }
    });

    els.wetonForm.addEventListener("submit", (event) => {
      event.preventDefault();

      els.btnCheckWeton.classList.remove("pulse-click");
      void els.btnCheckWeton.offsetWidth;
      els.btnCheckWeton.classList.add("pulse-click");

      if (!validateWetonInputs()) {
        return;
      }

      const result = calculateWetonMatch(
        els.dateOne.value,
        els.dateTwo.value,
        els.wetonNameOne.value,
        els.wetonNameTwo.value
      );
      addToHistory(result);
      displayResult(result, true);
    });

    els.btnNext.addEventListener("click", prepareNextPair);
    els.btnWetonNext.addEventListener("click", prepareNextPair);
    els.btnNextInline.addEventListener("click", prepareNextPair);

    els.btnReset.addEventListener("click", () => {
      resetToIdle();
      showToast("Tampilan telah direset.");
    });

    els.btnWetonReset.addEventListener("click", () => {
      resetToIdle();
      showToast("Tampilan telah direset.");
    });

    els.btnCopy.addEventListener("click", copyResult);

    els.btnFullscreen.addEventListener("click", toggleFullscreen);
    document.addEventListener("fullscreenchange", updateFullscreenUI);
    document.addEventListener("webkitfullscreenchange", updateFullscreenUI);

    els.btnToggleHistory.addEventListener("click", toggleHistoryDrawer);
    els.btnCloseHistory.addEventListener("click", closeHistoryDrawer);
    els.drawerBackdrop.addEventListener("click", closeHistoryDrawer);

    els.btnClearHistory.addEventListener("click", openConfirmModal);
    els.btnConfirmCancel.addEventListener("click", closeConfirmModal);
    els.confirmModal.addEventListener("click", (event) => {
      if (event.target === els.confirmModal) {
        closeConfirmModal();
      }
    });
    els.btnConfirmYes.addEventListener("click", () => {
      history = [];
      saveHistory();
      renderHistory();
      closeConfirmModal();
      showToast("Semua riwayat telah dihapus.");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        if (!els.confirmModal.hidden) {
          closeConfirmModal();
        } else if (els.historyPanel.classList.contains("open")) {
          closeHistoryDrawer();
        }
      }
    });
  }

  /* ---------------------------------------------------------
     LIVE Upgrades Module:
     1) Web Audio Sound FX  2) PNG 9:16 Story Card  3) Cek Zodiak
     4) Antrean Penonton    5) Top LIVE Today       6) Themes + Heart Shower
     --------------------------------------------------------- */
  const SOUND_KEY = "jodoh_ai_sound_v1";
  const THEME_KEY = "jodoh_ai_theme_v1";
  const QUEUE_KEY = "jodoh_ai_queue_v1";
  const THEMES = [
    { id: "pink", label: "Neon Pink", bg1: "#140524", bg2: "#2c0944", accent1: "#ff7cc2", accent2: "#a855f7" },
    { id: "gold", label: "Sunset Gold", bg1: "#180904", bg2: "#3b1312", accent1: "#ffb347", accent2: "#f43f5e" },
    { id: "violet", label: "Cyber Violet", bg1: "#09031d", bg2: "#160c47", accent1: "#38bdf8", accent2: "#c084fc" }
  ];

  const ZODIAK_LIST = [
    { name: "Capricorn", symbol: "♑", element: "Tanah", start: [12, 22], end: [1, 19] },
    { name: "Aquarius", symbol: "♒", element: "Udara", start: [1, 20], end: [2, 18] },
    { name: "Pisces", symbol: "♓", element: "Air", start: [2, 19], end: [3, 20] },
    { name: "Aries", symbol: "♈", element: "Api", start: [3, 21], end: [4, 19] },
    { name: "Taurus", symbol: "♉", element: "Tanah", start: [4, 20], end: [5, 20] },
    { name: "Gemini", symbol: "♊", element: "Udara", start: [5, 21], end: [6, 20] },
    { name: "Cancer", symbol: "♋", element: "Air", start: [6, 21], end: [7, 22] },
    { name: "Leo", symbol: "♌", element: "Api", start: [7, 23], end: [8, 22] },
    { name: "Virgo", symbol: "♍", element: "Tanah", start: [8, 23], end: [9, 22] },
    { name: "Libra", symbol: "♎", element: "Udara", start: [9, 23], end: [10, 22] },
    { name: "Scorpio", symbol: "♏", element: "Air", start: [10, 23], end: [11, 21] },
    { name: "Sagittarius", symbol: "♐", element: "Api", start: [11, 22], end: [12, 21] }
  ];

  let soundEnabled = true;
  let audioCtx = null;
  let currentTheme = "pink";
  let queue = [];

  try {
    soundEnabled = window.localStorage.getItem(SOUND_KEY) !== "off";
    const savedTheme = window.localStorage.getItem(THEME_KEY);
    if (savedTheme && THEMES.some((t) => t.id === savedTheme)) currentTheme = savedTheme;
    const savedQueue = JSON.parse(window.localStorage.getItem(QUEUE_KEY) || "[]");
    if (Array.isArray(savedQueue)) queue = savedQueue.slice(0, 100);
  } catch (err) {
    // Ignore storage issues
  }

  function ensureAudioCtx() {
    if (!soundEnabled) return null;
    try {
      if (!audioCtx) {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        if (!Ctx) return null;
        audioCtx = new Ctx();
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      return audioCtx;
    } catch (err) {
      return null;
    }
  }

  function playTone(freq, duration, type, volume, delay) {
    const ctx = ensureAudioCtx();
    if (!ctx) return;
    try {
      const t0 = ctx.currentTime + (delay || 0);
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, t0);
      gain.gain.setValueAtTime(0.0001, t0);
      gain.gain.exponentialRampToValueAtTime(volume || 0.08, t0 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, t0 + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + duration + 0.02);
    } catch (err) {
      // Ignore audio errors
    }
  }

  function playPopSound() {
    playTone(540, 0.09, "triangle", 0.06, 0);
  }

  function playResultFanfare(score) {
    if (!soundEnabled) return;
    // Soft rising scan
    [320, 410, 520].forEach((f, idx) => playTone(f, 0.08, "sine", 0.04, idx * 0.06));
    if (score >= 81) {
      // Celebratory sparkle chord
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) =>
        playTone(f, 0.38, "triangle", 0.075, 0.22 + idx * 0.07)
      );
    } else if (score >= 41) {
      [440, 554.37, 659.25].forEach((f, idx) =>
        playTone(f, 0.28, "sine", 0.065, 0.22 + idx * 0.07)
      );
    } else {
      playTone(392, 0.22, "sine", 0.06, 0.22);
      playTone(349.23, 0.3, "triangle", 0.055, 0.34);
    }
  }

  function getZodiacFromDate(dateStr) {
    if (!dateStr || !/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
    const parts = dateStr.split("-").map(Number);
    const m = parts[1];
    const d = parts[2];
    if (m < 1 || m > 12 || d < 1 || d > 31) return null;
    for (let i = 0; i < ZODIAK_LIST.length; i++) {
      const z = ZODIAK_LIST[i];
      const [sm, sd] = z.start;
      const [em, ed] = z.end;
      if (sm <= em) {
        if ((m === sm && d >= sd) || (m === em && d <= ed) || (m > sm && m < em)) return z;
      } else {
        // Wraps year boundary (Capricorn)
        if ((m === sm && d >= sd) || (m === em && d <= ed)) return z;
      }
    }
    return ZODIAK_LIST[0];
  }

  function getElementHarmony(e1, e2) {
    if (e1 === e2) return { tier: 5, base: 86, desc: "Satu elemen bikin kalian langsung klop tanpa banyak drama!" };
    const pair = [e1, e2].sort().join("+");
    if (pair === "Api+Udara" || pair === "Air+Tanah") {
      return { tier: 4, base: 78, desc: "Elemen yang saling menghidupkan dan menguatkan satu sama lain." };
    }
    if (pair === "Air+Api" || pair === "Tanah+Udara") {
      return { tier: 2, base: 42, desc: "Beda energi banget—butuh saling mendengar agar seimbang." };
    }
    return { tier: 3, base: 58, desc: "Dinamis dan penuh kejutan, seru selama saling menghargai." };
  }

  function calculateZodiacMatch(d1, d2, rawN1, rawN2) {
    const z1 = getZodiacFromDate(d1);
    const z2 = getZodiacFromDate(d2);
    const harm = getElementHarmony(z1.element, z2.element);
    const sorted = [z1.name, z2.name].sort().join("||");
    const h = hashString32(`zodiak:${sorted}`, 0x517cc1b7);
    const offset = (h % 19) - 6; // -6..+12
    const score = Math.max(12, Math.min(99, harm.base + offset));
    const tier = score >= 81 ? 5 : score >= 61 ? 4 : score >= 41 ? 3 : score >= 21 ? 2 : 1;

    const nameOne = formatDisplayName(rawN1) || z1.name;
    const nameTwo = formatDisplayName(rawN2) || z2.name;
    const pairKey = `zodiak:${d1 < d2 ? `${d1}||${d2}` : `${d2}||${d1}`}:${normalizeName(rawN1)}:${normalizeName(rawN2)}`;

    const ramalanPool = [
      `Perpaduan ${z1.symbol} ${z1.name} (${z1.element}) dan ${z2.symbol} ${z2.name} (${z2.element}) menciptakan chemistry unik. ${harm.desc}`,
      `Bintang menunjukkan ${z1.name} membawa warna tersendiri bagi ${z2.name}. Saat keduanya terbuka soal perasaan, hubungan terasa jauh lebih ringan.`,
      `Energi ${z1.element} bertemu ${z2.element} berpotensi membangun cerita cinta yang tak mudah dilupakan bila dijaga dengan komunikasi hangat.`,
      `Dari sisi zodiak, kalian punya daya tarik alami yang saling memancing rasa penasaran dan semangat baru setiap hari.`
    ];
    const pesanPool = [
      `Biarkan sisi terbaik dari ${z1.name} dan ${z2.name} saling melengkapi tanpa saling mengubah jati diri.`,
      `Nikmati ritme unik kalian berdua—kadang perbedaan kecil justru bikin hubungan makin berwarna.`,
      `Jaga kejujuran dan perhatian sederhana; energi bintang akan selalu berpihak pada hati yang tulus.`,
      `Dengarkan intuisi masing-masing dan terus jadi tim terbaik dalam suka maupun duka.`
    ];

    return {
      mode: "zodiak",
      pairKey,
      nameOne,
      nameTwo,
      dateOne: d1,
      dateTwo: d2,
      rawNameOne: formatDisplayName(rawN1),
      rawNameTwo: formatDisplayName(rawN2),
      z1,
      z2,
      score,
      tier,
      category: `${z1.symbol} ${z1.name} × ${z2.symbol} ${z2.name}`,
      tagline: harm.desc,
      ramalan: ramalanPool[h % ramalanPool.length],
      pesan: pesanPool[(h >>> 4) % pesanPool.length],
      timestamp: Date.now()
    };
  }

  function triggerHeartShower() {
    playPopSound();
    const prefersReduced =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const count = 32;
    for (let i = 0; i < count; i++) {
      const img = document.createElement("img");
      img.src = "assets/heart-spark.svg";
      img.alt = "";
      img.className = "shower-heart";
      const size = 18 + Math.random() * 24;
      img.style.left = `${(Math.random() * 96 + 2).toFixed(1)}%`;
      img.style.width = `${size.toFixed(0)}px`;
      img.style.height = `${size.toFixed(0)}px`;
      img.style.setProperty("--dur", `${(1.8 + Math.random() * 1.4).toFixed(2)}s`);
      img.style.setProperty("--sway", `${((Math.random() - 0.5) * 90).toFixed(0)}px`);
      img.style.setProperty("--rot", `${((Math.random() - 0.5) * 180).toFixed(0)}deg`);
      img.style.animationDelay = `${(Math.random() * 0.65).toFixed(2)}s`;
      els.burstLayer.appendChild(img);
      window.setTimeout(() => img.remove(), 4000);
    }
  }

  function wrapCanvasText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const words = String(text || "").split(" ");
    let line = "";
    let lineCount = 0;
    for (let i = 0; i < words.length; i++) {
      const testLine = line + words[i] + " ";
      if (ctx.measureText(testLine).width > maxWidth && line) {
        lineCount++;
        if (maxLines && lineCount >= maxLines) {
          ctx.fillText(line.trim() + "…", x, y);
          return y + lineHeight;
        }
        ctx.fillText(line.trim(), x, y);
        line = words[i] + " ";
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    if (line.trim()) {
      ctx.fillText(line.trim(), x, y);
      y += lineHeight;
    }
    return y;
  }

  function downloadResultPng() {
    if (!currentResult) {
      showToast("Cek pasangan dulu sebelum menyimpan PNG.");
      return;
    }
    const themeObj = THEMES.find((t) => t.id === currentTheme) || THEMES[0];
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 1920;
    const ctx = canvas.getContext("2d");

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 1080, 1920);
    bg.addColorStop(0, themeObj.bg1);
    bg.addColorStop(0.5, themeObj.bg2);
    bg.addColorStop(1, themeObj.bg1);
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 1920);

    // Soft glow orbs
    const orb1 = ctx.createRadialGradient(240, 380, 20, 240, 380, 420);
    orb1.addColorStop(0, themeObj.accent1 + "55");
    orb1.addColorStop(1, "transparent");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, 1080, 1920);

    const orb2 = ctx.createRadialGradient(840, 1420, 20, 840, 1420, 460);
    orb2.addColorStop(0, themeObj.accent2 + "55");
    orb2.addColorStop(1, "transparent");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, 1080, 1920);

    // Brand Title
    ctx.textAlign = "center";
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 58px sans-serif";
    ctx.fillText("JODOH AI", 540, 175);
    ctx.fillStyle = themeObj.accent1;
    ctx.font = "700 30px sans-serif";
    const modeLabel =
      currentResult.mode === "weton"
        ? "CEK WETON PRIMBON"
        : currentResult.mode === "zodiak"
        ? "CEK ZODIAK"
        : "CEK KECOCOKAN NAMA";
    ctx.fillText(modeLabel, 540, 228);

    // Circular Neon Gauge
    const cx = 540;
    const cy = 530;
    const r = 210;
    ctx.lineWidth = 30;
    ctx.strokeStyle = "rgba(255,255,255,0.12)";
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.stroke();

    const gaugeGrad = ctx.createLinearGradient(cx - r, cy - r, cx + r, cy + r);
    gaugeGrad.addColorStop(0, themeObj.accent1);
    gaugeGrad.addColorStop(1, themeObj.accent2);
    ctx.strokeStyle = gaugeGrad;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.arc(cx, cy, r, -Math.PI / 2, -Math.PI / 2 + (Math.PI * 2 * currentResult.score) / 100);
    ctx.stroke();

    // Score text
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 164px sans-serif";
    ctx.fillText(`${currentResult.score}%`, cx, cy + 44);
    ctx.fillStyle = "#e8d2f4";
    ctx.font = "700 26px sans-serif";
    ctx.fillText("KECOCOKAN", cx, cy + 104);

    // Category Pill
    ctx.fillStyle = gaugeGrad;
    const pillW = Math.min(820, Math.max(420, ctx.measureText(currentResult.category).width + 240));
    ctx.beginPath();
    ctx.roundRect(540 - pillW / 2, 815, pillW, 86, 43);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 42px sans-serif";
    ctx.fillText(currentResult.category, 540, 873);

    // Couple Names
    ctx.fillStyle = "#ffffff";
    ctx.font = "800 62px sans-serif";
    ctx.fillText(`${currentResult.nameOne} ❤ ${currentResult.nameTwo}`, 540, 1020);

    // Optional breakdown
    if (currentResult.mode === "weton" && currentResult.wetonOne) {
      ctx.fillStyle = themeObj.accent1;
      ctx.font = "700 32px sans-serif";
      ctx.fillText(
        `${currentResult.wetonOne.label} (${currentResult.wetonOne.neptu}) + ${currentResult.wetonTwo.label} (${currentResult.wetonTwo.neptu}) = Neptu ${currentResult.totalNeptu}`,
        540,
        1088
      );
    } else if (currentResult.mode === "zodiak" && currentResult.z1) {
      ctx.fillStyle = themeObj.accent1;
      ctx.font = "700 32px sans-serif";
      ctx.fillText(
        `${currentResult.z1.element}  ×  ${currentResult.z2.element}`,
        540,
        1088
      );
    }

    // Card 1: Ramalan
    ctx.fillStyle = "rgba(255,255,255,0.07)";
    ctx.beginPath();
    ctx.roundRect(90, 1145, 900, 270, 32);
    ctx.fill();
    ctx.textAlign = "left";
    ctx.fillStyle = themeObj.accent1;
    ctx.font = "800 28px sans-serif";
    ctx.fillText(currentResult.mode === "weton" ? "ARTI WETON PRIMBON" : "RAMALAN ASMARA", 140, 1205);
    ctx.fillStyle = "#fdf2fa";
    ctx.font = "500 34px sans-serif";
    wrapCanvasText(ctx, currentResult.ramalan, 140, 1265, 800, 48, 4);

    // Card 2: Pesan
    ctx.fillStyle = "rgba(255,255,255,0.09)";
    ctx.beginPath();
    ctx.roundRect(90, 1455, 900, 250, 32);
    ctx.fill();
    ctx.fillStyle = themeObj.accent1;
    ctx.font = "800 28px sans-serif";
    ctx.fillText(currentResult.mode === "weton" ? "PESAN BIJAK" : "PESAN ROMANTIS", 140, 1515);
    ctx.fillStyle = "#fdf2fa";
    ctx.font = "500 34px sans-serif";
    wrapCanvasText(ctx, currentResult.pesan, 140, 1575, 800, 48, 3);

    // Footer
    ctx.textAlign = "center";
    ctx.fillStyle = "rgba(255,255,255,0.6)";
    ctx.font = "700 28px sans-serif";
    ctx.fillText("JODOH AI • LIVE Edition", 540, 1825);

    const safeA = currentResult.nameOne.replace(/[^a-z0-9]/gi, "-").toLowerCase();
    const safeB = currentResult.nameTwo.replace(/[^a-z0-9]/gi, "-").toLowerCase();
    const link = document.createElement("a");
    link.download = `jodoh-ai-${safeA}-${safeB}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    showToast("Kartu hasil PNG berhasil diunduh!");
  }

  function applyTheme(themeId) {
    currentTheme = themeId;
    if (themeId === "pink") {
      document.documentElement.removeAttribute("data-theme");
    } else {
      document.documentElement.setAttribute("data-theme", themeId);
    }
    try {
      window.localStorage.setItem(THEME_KEY, themeId);
    } catch (err) {}
  }

  function saveQueue() {
    try {
      window.localStorage.setItem(QUEUE_KEY, JSON.stringify(queue));
    } catch (err) {}
  }

  function initLiveUpgrades() {
    const tabZodiak = document.getElementById("tab-zodiak");
    const zodiakForm = document.getElementById("zodiak-form");
    const zDateOne = document.getElementById("zdate-one");
    const zDateTwo = document.getElementById("zdate-two");
    const zNameOne = document.getElementById("zodiak-name-one");
    const zNameTwo = document.getElementById("zodiak-name-two");
    const zPrevOne = document.getElementById("zodiak-preview-one");
    const zPrevTwo = document.getElementById("zodiak-preview-two");
    const zErrOne = document.getElementById("zodiak-error-one");
    const zErrTwo = document.getElementById("zodiak-error-two");
    const legendZodiak = document.getElementById("legend-zodiak");
    const btnCheckZodiak = document.getElementById("btn-check-zodiak");
    const btnZodiakNext = document.getElementById("btn-zodiak-next");
    const btnZodiakReset = document.getElementById("btn-zodiak-reset");

    const btnSound = document.getElementById("btn-sound");
    const iconSoundOn = document.getElementById("icon-sound-on");
    const iconSoundOff = document.getElementById("icon-sound-off");
    const btnTheme = document.getElementById("btn-theme");
    const btnHeartShower = document.getElementById("btn-heart-shower");
    const btnSavePng = document.getElementById("btn-save-png");

    const dtabHistory = document.getElementById("dtab-history");
    const dtabQueue = document.getElementById("dtab-queue");
    const dtabTop = document.getElementById("dtab-top");
    const dviewHistory = document.getElementById("dview-history");
    const dviewQueue = document.getElementById("dview-queue");
    const dviewTop = document.getElementById("dview-top");

    const queueForm = document.getElementById("queue-form");
    const queueOne = document.getElementById("queue-one");
    const queueTwo = document.getElementById("queue-two");
    const queueBadge = document.getElementById("queue-badge");
    const queueList = document.getElementById("queue-list");
    const btnQueueCallNext = document.getElementById("btn-queue-call-next");
    const btnQueueClear = document.getElementById("btn-queue-clear");
    const topList = document.getElementById("top-list");

    // Apply saved theme & sound state
    applyTheme(currentTheme);
    const syncSoundUI = () => {
      btnSound.setAttribute("aria-pressed", String(soundEnabled));
      iconSoundOn.hidden = !soundEnabled;
      iconSoundOff.hidden = soundEnabled;
    };
    syncSoundUI();

    btnSound.addEventListener("click", () => {
      soundEnabled = !soundEnabled;
      syncSoundUI();
      try {
        window.localStorage.setItem(SOUND_KEY, soundEnabled ? "on" : "off");
      } catch (err) {}
      if (soundEnabled) playPopSound();
      showToast(soundEnabled ? "Efek suara: ON" : "Efek suara: OFF");
    });

    btnTheme.addEventListener("click", () => {
      const idx = THEMES.findIndex((t) => t.id === currentTheme);
      const next = THEMES[(idx + 1) % THEMES.length];
      applyTheme(next.id);
      playPopSound();
      showToast(`Tema: ${next.label}`);
    });

    btnHeartShower.addEventListener("click", triggerHeartShower);
    btnSavePng.addEventListener("click", downloadResultPng);

    // Override mode switch cleanly to include Zodiak
    const origSwitchMode = switchMode;
    const activateZodiak = () => {
      activeMode = "zodiak";
      els.tabNama.classList.remove("active");
      els.tabNama.setAttribute("aria-selected", "false");
      els.tabWeton.classList.remove("active");
      els.tabWeton.setAttribute("aria-selected", "false");
      tabZodiak.classList.add("active");
      tabZodiak.setAttribute("aria-selected", "true");

      els.form.hidden = true;
      els.wetonForm.hidden = true;
      zodiakForm.hidden = false;

      els.legendNama.hidden = true;
      els.legendWeton.hidden = true;
      legendZodiak.hidden = false;

      els.inputHeading.textContent = "Masukkan Tanggal Lahir";
      els.idleTitle.textContent = "Siap Cek Zodiak LIVE!";
      els.idleText.innerHTML = "Pilih dua tanggal lahir untuk melihat kecocokan elemen &amp; bintang pasangan.";
      els.wetonBreakdown.hidden = true;
      els.resultContent.hidden = true;
      els.resultIdle.hidden = false;
      currentResult = null;
    };

    const deactivateZodiak = () => {
      tabZodiak.classList.remove("active");
      tabZodiak.setAttribute("aria-selected", "false");
      zodiakForm.hidden = true;
      legendZodiak.hidden = true;
    };

    els.tabNama.addEventListener("click", () => {
      deactivateZodiak();
      playPopSound();
    }, true);
    els.tabWeton.addEventListener("click", () => {
      deactivateZodiak();
      playPopSound();
    }, true);
    tabZodiak.addEventListener("click", () => {
      activateZodiak();
      playPopSound();
    });

    const updateZPrev = (inputEl, chipEl) => {
      const z = getZodiacFromDate(inputEl.value);
      if (!z) {
        chipEl.hidden = true;
        return;
      }
      chipEl.textContent = `${z.symbol} ${z.name} • ${z.element}`;
      chipEl.hidden = false;
    };
    zDateOne.addEventListener("input", () => {
      updateZPrev(zDateOne, zPrevOne);
      zErrOne.textContent = "";
    });
    zDateTwo.addEventListener("input", () => {
      updateZPrev(zDateTwo, zPrevTwo);
      zErrTwo.textContent = "";
    });

    zodiakForm.addEventListener("submit", (event) => {
      event.preventDefault();
      btnCheckZodiak.classList.remove("pulse-click");
      void btnCheckZodiak.offsetWidth;
      btnCheckZodiak.classList.add("pulse-click");

      const z1 = getZodiacFromDate(zDateOne.value);
      const z2 = getZodiacFromDate(zDateTwo.value);
      zErrOne.textContent = z1 ? "" : "Pilih tanggal lahir pertama.";
      zErrTwo.textContent = z2 ? "" : "Pilih tanggal lahir pasangan.";
      if (!z1 || !z2) return;

      const res = calculateZodiacMatch(zDateOne.value, zDateTwo.value, zNameOne.value, zNameTwo.value);
      addToHistory(res);
      displayResult(res, true);
      els.wetonDetailOne.textContent = `${res.z1.symbol} ${res.z1.name}`;
      els.wetonDetailTwo.textContent = `${res.z2.symbol} ${res.z2.name}`;
      els.wetonDetailTotal.textContent = `${res.z1.element} × ${res.z2.element}`;
      els.wetonBreakdown.hidden = false;
      playResultFanfare(res.score);
      renderTopLive();
    });

    const resetZodiakFields = (toIdle) => {
      zDateOne.value = "";
      zDateTwo.value = "";
      zNameOne.value = "";
      zNameTwo.value = "";
      zPrevOne.hidden = true;
      zPrevTwo.hidden = true;
      zErrOne.textContent = "";
      zErrTwo.textContent = "";
      if (toIdle) {
        currentResult = null;
        els.wetonBreakdown.hidden = true;
        els.resultContent.hidden = true;
        els.resultIdle.hidden = false;
      }
      zDateOne.focus();
    };
    btnZodiakNext.addEventListener("click", () => resetZodiakFields(false));
    btnZodiakReset.addEventListener("click", () => {
      resetZodiakFields(true);
      showToast("Tampilan telah direset.");
    });

    // Sound on Nama & Weton checks
    els.form.addEventListener("submit", () => {
      setTimeout(() => {
        if (currentResult && currentResult.mode === "nama") {
          playResultFanfare(currentResult.score);
          renderTopLive();
        }
      }, 20);
    });
    els.wetonForm.addEventListener("submit", () => {
      setTimeout(() => {
        if (currentResult && currentResult.mode === "weton") {
          playResultFanfare(currentResult.score);
          renderTopLive();
        }
      }, 20);
    });

    // Drawer Tabs (Riwayat / Antrean / Top LIVE)
    const switchDrawerTab = (tab) => {
      const isH = tab === "history";
      const isQ = tab === "queue";
      const isT = tab === "top";
      dtabHistory.classList.toggle("active", isH);
      dtabQueue.classList.toggle("active", isQ);
      dtabTop.classList.toggle("active", isT);
      dtabHistory.setAttribute("aria-selected", String(isH));
      dtabQueue.setAttribute("aria-selected", String(isQ));
      dtabTop.setAttribute("aria-selected", String(isT));
      dviewHistory.hidden = !isH;
      dviewQueue.hidden = !isQ;
      dviewTop.hidden = !isT;
      if (isT) renderTopLive();
    };
    dtabHistory.addEventListener("click", () => switchDrawerTab("history"));
    dtabQueue.addEventListener("click", () => switchDrawerTab("queue"));
    dtabTop.addEventListener("click", () => switchDrawerTab("top"));

    // Queue Logic
    const callQueuePair = (index) => {
      const item = queue[index];
      if (!item) return;
      queue.splice(index, 1);
      saveQueue();
      renderQueue();
      deactivateZodiak();
      origSwitchMode("nama");
      els.nameOne.value = item.nameOne;
      els.nameTwo.value = item.nameTwo;
      updateCharCounter(els.nameOne, els.countOne);
      updateCharCounter(els.nameTwo, els.countTwo);
      clearFieldErrors();
      const res = calculateMatch(item.nameOne, item.nameTwo);
      addToHistory(res);
      displayResult(res, true);
      playResultFanfare(res.score);
      renderTopLive();
      closeHistoryDrawer();
    };

    const renderQueue = () => {
      queueBadge.textContent = String(queue.length);
      btnQueueCallNext.disabled = queue.length === 0;
      btnQueueClear.disabled = queue.length === 0;
      queueList.innerHTML = "";
      if (queue.length === 0) {
        const p = document.createElement("p");
        p.className = "history-empty";
        p.textContent = "Antrean penonton masih kosong. Catat komentar yang minta dicek di sini!";
        queueList.appendChild(p);
        return;
      }
      queue.forEach((item, idx) => {
        const row = document.createElement("div");
        row.className = "queue-item";
        const label = document.createElement("div");
        label.className = "queue-item-names";
        label.textContent = `${idx + 1}. ${item.nameOne} ❤ ${item.nameTwo}`;
        const actions = document.createElement("div");
        actions.className = "queue-item-actions";
        const btnCall = document.createElement("button");
        btnCall.type = "button";
        btnCall.className = "btn-mini";
        btnCall.textContent = "Cek";
        btnCall.addEventListener("click", () => callQueuePair(idx));
        const btnDel = document.createElement("button");
        btnDel.type = "button";
        btnDel.className = "btn-mini btn-mini-del";
        btnDel.textContent = "×";
        btnDel.addEventListener("click", () => {
          queue.splice(idx, 1);
          saveQueue();
          renderQueue();
        });
        actions.appendChild(btnCall);
        actions.appendChild(btnDel);
        row.appendChild(label);
        row.appendChild(actions);
        queueList.appendChild(row);
      });
    };

    queueForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const n1 = formatDisplayName(queueOne.value);
      const n2 = formatDisplayName(queueTwo.value);
      if (!n1 || !n2) {
        showToast("Isi kedua nama untuk antrean.");
        return;
      }
      queue.push({ nameOne: n1, nameTwo: n2 });
      saveQueue();
      renderQueue();
      queueOne.value = "";
      queueTwo.value = "";
      queueOne.focus();
      playPopSound();
      showToast(`${n1} & ${n2} masuk antrean!`);
    });

    btnQueueCallNext.addEventListener("click", () => callQueuePair(0));
    btnQueueClear.addEventListener("click", () => {
      queue = [];
      saveQueue();
      renderQueue();
      showToast("Antrean dikosongkan.");
    });

    // Leaderboard Top LIVE Hari Ini
    const renderTopLive = () => {
      const todayStr = new Date().toDateString();
      const todays = history
        .filter((item) => new Date(item.timestamp || 0).toDateString() === todayStr)
        .sort((a, b) => b.score - a.score)
        .slice(0, 5);

      topList.innerHTML = "";
      if (todays.length === 0) {
        const p = document.createElement("p");
        p.className = "history-empty";
        p.textContent = "Belum ada pasangan yang dicek hari ini.";
        topList.appendChild(p);
        return;
      }

      todays.forEach((item, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "history-item";
        btn.addEventListener("click", () => {
          if (item.mode === "zodiak" && item.dateOne && item.dateTwo) {
            activateZodiak();
            const res = calculateZodiacMatch(item.dateOne, item.dateTwo, item.rawNameOne || "", item.rawNameTwo || "");
            displayResult(res, false);
            els.wetonDetailOne.textContent = `${res.z1.symbol} ${res.z1.name}`;
            els.wetonDetailTwo.textContent = `${res.z2.symbol} ${res.z2.name}`;
            els.wetonDetailTotal.textContent = `${res.z1.element} × ${res.z2.element}`;
            els.wetonBreakdown.hidden = false;
          } else if (item.mode === "weton" && item.dateOne && item.dateTwo) {
            deactivateZodiak();
            origSwitchMode("weton");
            const res = calculateWetonMatch(item.dateOne, item.dateTwo, item.rawNameOne || "", item.rawNameTwo || "");
            displayResult(res, false);
          } else {
            deactivateZodiak();
            origSwitchMode("nama");
            const res = calculateMatch(item.nameOne, item.nameTwo);
            displayResult(res, false);
          }
          closeHistoryDrawer();
        });

        const rank = document.createElement("span");
        rank.className = `rank-badge rank-${idx + 1}`;
        rank.textContent = `#${idx + 1}`;

        const meta = document.createElement("div");
        meta.className = "history-meta";
        meta.style.flex = "1";
        const names = document.createElement("div");
        names.className = "history-names";
        names.textContent = `${item.nameOne} ❤ ${item.nameTwo}`;
        const sub = document.createElement("div");
        sub.className = "history-sub";
        const tag = item.mode === "weton" ? "WETON" : item.mode === "zodiak" ? "ZODIAK" : "NAMA";
        sub.textContent = `${tag} • ${item.category}`;
        meta.appendChild(names);
        meta.appendChild(sub);

        const badge = document.createElement("span");
        badge.className = "history-score";
        badge.textContent = `${item.score}%`;

        btn.appendChild(rank);
        btn.appendChild(meta);
        btn.appendChild(badge);
        topList.appendChild(btn);
      });
    };

    renderQueue();
    renderTopLive();
  }

  /* ---------------------------------------------------------
     Initialize
     --------------------------------------------------------- */
  function init() {
    els.gaugeProgress.style.strokeDasharray = String(GAUGE_CIRCUMFERENCE);
    els.gaugeProgress.style.strokeDashoffset = String(GAUGE_CIRCUMFERENCE);
    updateCharCounter(els.nameOne, els.countOne);
    updateCharCounter(els.nameTwo, els.countTwo);
    updateFullscreenUI();
    renderHistory();
    initFloatingHearts();
    bindEvents();
    initLiveUpgrades();
  }

  init();
})();
