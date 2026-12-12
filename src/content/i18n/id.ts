export interface I18nDictionary {
  app: {
    name: string;
    tagline: string;
    cardModesLabel: string;
    partyModesLabel: string;
    comingSoon: string;
    comingSoonHint: string;
    installPwa: string;
    landscapeHint: string;
    dismiss: string;
    insanityBadge: string;
    back: string;
    startGame: string;
    nextTurn: string;
    playAgain: string;
    backToMenu: string;
    playNow: string;
    swipeHint: string;
  };
  exitGuard: {
    title: string;
    body: string;
    stayBtn: string;
    leaveBtn: string;
  };
  games: {
    spillOrThrill: { title: 'Spill or Thrill'; sub: string; players: string };
    gunToYourHead: { title: 'Gun to Your Head'; sub: string; players: string };
    talkative: { title: 'Talkative'; sub: string; players: string };
    questMe: { title: 'Quest Me'; sub: string; players: string };
    undercover: { title: 'Undercover'; sub: string; players: string };
    werewolf: { title: 'Werewolf'; sub: string; players: string };
    charades: { title: 'Charades'; sub: string; players: string };
  };
  roster: {
    title: string;
    playerCount: string;
    shuffle: string;
    page: string;
    placeholderPrefix: string;
    romanceStatusLabel: string;
    familyRoleLabel: string;
    romanceTaken: string;
    romanceSingleWithEx: string;
    romanceSingleNoEx: string;
    roleChild: string;
    roleFather: string;
    roleMother: string;
    roleOther: string;
  };
  confirm: {
    holdHint: string;
    holding: string;
    tapFirst: string;
    tapConfirm: string;
    doneNext: string;
  };
  settings: {
    title: string;
    language: string;
    theme: string;
    themeLight: string;
    themeDark: string;
    colorBlind: string;
    readability: string;
    readabilityStandard: string;
    readabilityLarge: string;
    readabilityXLarge: string;
    lowMotion: string;
    lowMotionHint: string;
    graphicsTier: string;
    graphicsFull: string;
    graphicsLite: string;
    graphics2d: string;
    confirmMode: string;
    confirmHold: string;
    confirmDoubleTap: string;
    sfx: string;
    insanityMode: string;
    insanityDesc: string;
    insanityGateTitle: string;
    insanityGateBody: string;
    insanityGateConfirm: string;
    insanityGateCancel: string;
    on: string;
    off: string;
    close: string;
  };
  credits: {
    title: string;
    intro: string;
    openRepo: string;
    suggestTitle: string;
    suggestDesc: string;
    instagramLabel: string;
    githubLabel: string;
    close: string;
  };
  common: {
    roundOf: string;
    turnOf: string;
    readyBtn: string;
    summaryTitle: string;
    roundsPlayed: string;
    playersCount: string;
  };
  spill: {
    choiceModeTitle: string;
    selfChoose: string;
    selfChooseDesc: string;
    systemRoll: string;
    systemRollDesc: string;
    rollStyleTitle: string;
    rollDie: string;
    rollSpin: string;
    tierTitle: string;
    tierDefault: string;
    tierDefaultDesc: string;
    tierSparks: string;
    tierSparksDesc: string;
    tierExtreme: string;
    tierExtremeDesc: string;
    roundsTitle: string;
    houseRulesBtn: string;
    houseRulesTitle: string;
    houseRulesList: string[];
    choosePrompt: string;
    setupLegend: string;
    truthLabel: string;
    dareLabel: string;
    rollingLabel: string;
    rollAction: string;
    tapDieHint: string;
  };
  gun: {
    categoriesTitle: string;
    catRandom: string;
    randomDefaultLabel: string;
    randomDefaultHint: string;
    catFriends: string;
    catCouples: string;
    catPolitics: string;
    catExtreme: string;
    catGooey: string;
    catFreaky: string;
    lockedNotice: string;
    gunToggleTitle: string;
    gunToggleDesc: string;
    gunOnLabel: string;
    gunOffLabel: string;
    deckTapHint: string;
    deckTapFirst: string;
    deckTapSecond: string;
    tapRevolverHint: string;
    optionA: string;
    optionB: string;
    pullTrigger: string;
    triggerConfirmTitle: string;
    triggerConfirmBody: string;
    triggerConfirmYes: string;
    triggerConfirmNo: string;
    eliminatedBanner: string;
    survivorTitle: string;
    survivorDesc: string;
    survivorsLeft: string;
    votePrompt: string;
    voteCount: string;
    voteMinReached: string;
    voteNeedMore: string;
  };
  talkative: {
    pickModeTitle: string;
    pickStyleTitle: string;
    groupMode: string;
    groupModeDesc: string;
    turnMode: string;
    turnModeDesc: string;
    modes: {
      default: { label: string; desc: string };
      romance: { label: string; desc: string };
      friendship: { label: string; desc: string };
      deepSelf: { label: string; desc: string };
      family: { label: string; desc: string };
      random: { label: string; desc: string };
    };
    groupTableLabel: string;
    tapDeckHint: string;
    promptTypes: {
      choice: string;
      ranking: string;
      preference: string;
      reflection: string;
      pointing: string;
      fill_blank: string;
      open: string;
    };
  };
}

export const idDict: I18nDictionary = {
  app: {
    name: 'Temenin',
    tagline: 'Meja kartu senja untuk obrolan & tawa tatap muka.',
    cardModesLabel: 'Mode Kartu',
    partyModesLabel: 'Bonus Party Games',
    comingSoon: 'Segera Hadir',
    comingSoonHint: 'Mode ini sedang disiapkan. Punya ide seru? Kirim saran ke @itspallyourfren!',
    installPwa: 'Pasang Offline',
    landscapeHint: 'Disarankan putar ke Landscape agar dua kartu sejajar lega.',
    dismiss: 'Tutup',
    insanityBadge: 'INSANITY 18+',
    back: 'Kembali',
    startGame: 'Mulai Main',
    nextTurn: 'Lanjut',
    playAgain: 'Main Lagi',
    backToMenu: 'Menu Utama',
    playNow: 'Duduk & Main',
    swipeHint: 'Geser kiri / kanan untuk pilih meja',
  },
  exitGuard: {
    title: 'Keluar dari Permainan?',
    body: 'Progres putaran saat ini akan hilang dan kamu akan kembali ke meja bartender.',
    stayBtn: 'Lanjut Main',
    leaveBtn: 'Ya, Keluar',
  },
  games: {
    spillOrThrill: {
      title: 'Spill or Thrill',
      sub: 'Jujur atau berani dengan dadu & spin 3D',
      players: '2–20 Pemain',
    },
    gunToYourHead: {
      title: 'Gun to Your Head',
      sub: 'Pilih salah satu atau tarik pelatuk keluar',
      players: '2–20 Pemain',
    },
    talkative: {
      title: 'Talkative',
      sub: 'Kartu obrolan tematik untuk grup atau giliran',
      players: '1+ Grup / 2–20 Giliran',
    },
    questMe: {
      title: 'Quest Me',
      sub: 'Mode kartu petualangan sosial',
      players: 'Segera Hadir',
    },
    undercover: {
      title: 'Undercover',
      sub: 'Tebak siapa yang punya kata berbeda',
      players: '3–12 Pemain · Segera',
    },
    werewolf: {
      title: 'Werewolf',
      sub: 'Permainan deduksi malam & peran rahasia',
      players: '5–15 Pemain · Segera',
    },
    charades: {
      title: 'Charades',
      sub: 'Tebak kata lewat gaya tanpa suara',
      players: '2+ Pemain · Segera',
    },
  },
  roster: {
    title: 'Daftar Pemain',
    playerCount: 'Jumlah Pemain',
    shuffle: 'Acak Urutan',
    page: 'Hal',
    placeholderPrefix: 'Player',
    romanceStatusLabel: 'Status',
    familyRoleLabel: 'Peran',
    romanceTaken: 'Taken',
    romanceSingleWithEx: 'Single (Ada Mantan)',
    romanceSingleNoEx: 'Single (Belum Pernah)',
    roleChild: 'Anak',
    roleFather: 'Ayah',
    roleMother: 'Ibu',
    roleOther: 'Lainnya',
  },
  confirm: {
    holdHint: 'Tahan untuk Selesai',
    holding: 'Menahan...',
    tapFirst: 'Selesai? Klik lagi',
    tapConfirm: 'Konfirmasi Lanjut',
    doneNext: 'Selesai & Lanjut',
  },
  settings: {
    title: 'Pengaturan',
    language: 'Bahasa',
    theme: 'Suasana Meja',
    themeLight: 'Senja Hangat',
    themeDark: 'Senja Malam',
    colorBlind: 'Mode Ramah Buta Warna',
    readability: 'Ukuran Teks (Readability)',
    readabilityStandard: 'Standar',
    readabilityLarge: 'Besar',
    readabilityXLarge: 'Ekstra',
    lowMotion: 'Low Motion (Kurangi Gerak)',
    lowMotionHint: 'Matikan ayunan kamera 3D, pantulan dadu, dan getaran.',
    graphicsTier: 'Kualitas Grafis',
    graphicsFull: '3D Penuh',
    graphicsLite: '3D Ringan',
    graphics2d: '2D Taktil',
    confirmMode: 'Anti-Salah-Klik',
    confirmHold: 'Tahan 0.6d',
    confirmDoubleTap: '2x Klik',
    sfx: 'Suara Taktil (Web Audio)',
    insanityMode: 'Mode Insanity (18+)',
    insanityDesc: 'Membuka kartu ekstrem tanpa batas di semua permainan.',
    insanityGateTitle: 'Konfirmasi Mode Insanity (18+)',
    insanityGateBody:
      'Mode Insanity memunculkan pertanyaan dan tantangan dewasa/ekstrem tanpa sensor batas. Pastikan semua pemain di meja sudah cukup umur dan sepakat.',
    insanityGateConfirm: 'Saya Paham & Aktifkan',
    insanityGateCancel: 'Batal',
    on: 'Aktif',
    off: 'Mati',
    close: 'Tutup',
  },
  credits: {
    title: 'Tentang & Kredit',
    intro:
      'Temenin adalah proyek web game open-source yang dibuat untuk menemani tongkrongan tatap muka — memicu obrolan nyata tanpa mengalihkan perhatian ke layar.',
    openRepo: 'Kode sumber & dek kartu terbuka untuk kontribusi komunitas.',
    suggestTitle: 'Punya Ide Pertanyaan atau Fitur?',
    suggestDesc: 'Kirim saran kartu, topik, atau mode baru langsung ke:',
    instagramLabel: 'Instagram @itspallyourfren',
    githubLabel: 'GitHub itspallyourfren/Temenin',
    close: 'Tutup',
  },
  common: {
    roundOf: 'Putaran',
    turnOf: 'Giliran',
    readyBtn: 'Saya Siap',
    summaryTitle: 'Sesi Selesai!',
    roundsPlayed: 'Putaran Selesai',
    playersCount: 'Jumlah Pemain',
  },
  spill: {
    choiceModeTitle: 'Cara Menentukan Kartu',
    selfChoose: 'Pilih Sendiri',
    selfChooseDesc: 'Pemain bebas memilih Truth atau Dare (+ saran House Rules)',
    systemRoll: 'Diacak Sistem (3D)',
    systemRollDesc: 'Sistem mengundi Truth atau Dare lewat Dadu D20 / Spin',
    rollStyleTitle: 'Gaya Undian 3D',
    rollDie: 'Dadu D20',
    rollSpin: 'Spin Kartu',
    tierTitle: 'Tingkat Topik',
    tierDefault: 'Default',
    tierDefaultDesc: 'Bebas terbatas, aman untuk semua tongkrongan',
    tierSparks: 'Baper / Sparks',
    tierSparksDesc: 'Hubungan, mantan, pacar & perasaan (+40% carryover)',
    tierExtreme: 'Extreme',
    tierExtremeDesc: 'Tantangan & kejujuran berani (+40% carryover)',
    roundsTitle: 'Jumlah Putaran',
    houseRulesBtn: 'Saran House Rules',
    houseRulesTitle: 'Saran House Rules (Opsional)',
    houseRulesList: [
      'Maksimal ambil Truth 2x berturut-turut, giliran ke-3 wajib Dare.',
      'Jika menolak Truth atau Dare, wajib minum air / terima konsekuensi ringan kesepakatan grup.',
      'Tidak boleh memaksa tindakan berbahaya, melanggar privasi ponsel, atau merugikan orang lain.',
      'Semua cerita di meja berhenti di meja (aturan tongkrongan aman).',
    ],
    choosePrompt: 'Pilih kartu untuk giliran ini:',
    setupLegend: 'Spill = Truth · Thrill = Dare',
    truthLabel: 'SPILL',
    dareLabel: 'THRILL',
    rollingLabel: 'Mengundi takdir...',
    rollAction: 'Lempar Dadu S/T',
    tapDieHint: 'Ketuk dadu S/T di meja 3D atau tekan tombol di bawah',
  },
  gun: {
    categoriesTitle: 'Kategori Pertanyaan',
    catRandom: 'Random',
    randomDefaultLabel: 'Random (Default)',
    randomDefaultHint: 'Aktif otomatis — centang kategori di bawah jika ingin menambah topik',
    catFriends: 'Friends',
    catCouples: 'Couples',
    catPolitics: 'Politics',
    catExtreme: 'Extreme',
    catGooey: 'Gooey',
    catFreaky: 'Freaky',
    lockedNotice:
      'Aktifkan kategori Extreme terlebih dahulu untuk membuka Gooey dan Freaky, agar semua pemain sadar akan adanya konten ekstrem.',
    gunToggleTitle: 'Penggunaan Senjata',
    gunToggleDesc: 'Pemain boleh tarik pelatuk untuk keluar permainan tanpa menjawab.',
    gunOnLabel: 'Aktif',
    gunOffLabel: 'Nonaktif',
    deckTapHint: 'Ketuk dek 3D di tengah meja untuk membuka pilihan',
    deckTapFirst: 'Buka Kartu A (1/2)',
    deckTapSecond: 'Buka Kartu B (2/2)',
    tapRevolverHint: 'Ketuk pistol 3D di meja atau tombol untuk tarik pelatuk',
    optionA: 'PILIHAN A',
    optionB: 'PILIHAN B',
    pullTrigger: 'Tarik Pelatuk (Keluar)',
    triggerConfirmTitle: 'Yakin Tarik Pelatuk?',
    triggerConfirmBody:
      'Kamu tidak perlu menjawab pertanyaan ini, tapi kamu langsung keluar dari sisa permainan.',
    triggerConfirmYes: 'Ya, Tarik Pelatuk',
    triggerConfirmNo: 'Batal, Saya Pilih Kartu',
    eliminatedBanner: 'tereliminasi dari meja!',
    survivorTitle: 'Pemain Terakhir Bertahan!',
    survivorDesc: 'Semua pemain lain telah menarik pelatuk.',
    survivorsLeft: 'Pemain Tersisa',
    votePrompt: 'Klik pilihan untuk',
    voteCount: 'Suara masuk',
    voteMinReached: 'Minimal suara tercapai — boleh lanjut atau selesaikan semua suara.',
    voteNeedMore: 'Butuh minimal setengah pemain memilih sebelum lanjut.',
  },
  talkative: {
    pickModeTitle: '1. Pilih Topik Obrolan',
    pickStyleTitle: '2. Pilih Gaya Bermain',
    groupMode: 'Mode Grup',
    groupModeDesc: 'Langsung tampilkan kartu untuk dibahas bareng tanpa giliran.',
    turnMode: 'Mode Giliran',
    turnModeDesc: 'Masukkan nama pemain (2–20) dengan giliran & status/peran.',
    modes: {
      default: { label: 'Default', desc: 'Pertanyaan santai ramah semua umur' },
      romance: { label: 'Romance', desc: 'Pasangan, mantan & kisah cinta (dengan spot status)' },
      friendship: { label: 'Friendship', desc: 'Menggali kedekatan & kejujuran pertemanan' },
      deepSelf: { label: 'Deep-Self', desc: 'Refleksi diri, eksistensial & filosofi hidup' },
      family: { label: 'Keluarga', desc: 'Hangat bersama orang tua & keluarga (dengan spot peran)' },
      random: { label: 'Random', desc: 'Pertanyaan absurd & kocak untuk canda tawa remaja+' },
    },
    groupTableLabel: 'Diskusi Meja Bersama',
    tapDeckHint: 'Ketuk dek 3D di meja untuk tarik kartu baru',
    promptTypes: {
      choice: 'Pilihan',
      ranking: 'Urutkan',
      preference: 'Preferensi',
      reflection: 'Refleksi',
      pointing: 'Tunjuk Grup',
      fill_blank: 'Lengkapi',
      open: 'Terbuka',
    },
  },
};
