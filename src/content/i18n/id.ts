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
    colorBlind: string;
    readability: string;
    readabilityStandard: string;
    readabilityLarge: string;
    readabilityXLarge: string;
    lowMotion: string;
    lowMotionHint: string;
    lowGraphics: string;
    lowGraphicsHint: string;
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
    tagline: 'Meja kartu hangat buat nemenin ngobrol dan ketawa bareng.',
    cardModesLabel: 'Pilihan Kartu',
    partyModesLabel: 'Main Ramean',
    comingSoon: 'Segera Hadir',
    comingSoonHint: 'Yang ini lagi kami siapin. Punya ide seru? DM aja ke @itspallyourfren!',
    installPwa: 'Simpan Offline',
    landscapeHint: 'Enaknya putar ke Landscape biar dua kartunya lega.',
    dismiss: 'Oke',
    insanityBadge: 'INSANITY',
    back: 'Kembali',
    startGame: 'Mulai Main',
    nextTurn: 'Lanjut',
    playAgain: 'Main Lagi',
    backToMenu: 'Ke Menu Utama',
    playNow: 'Gas Main',
    swipeHint: 'Geser kartu atau ketuk meja langsung',
  },
  exitGuard: {
    title: 'Udahan dulu?',
    body: 'Giliran yang lagi jalan bakal ke-reset kalau kamu balik ke depan.',
    stayBtn: 'Lanjut Aja',
    leaveBtn: 'Balik ke Menu',
  },
  games: {
    spillOrThrill: {
      title: 'Spill or Thrill',
      sub: 'Jujur atau berani, pilih sendiri atau lempar dadu',
      players: '2–20 Orang',
    },
    gunToYourHead: {
      title: 'Gun to Your Head',
      sub: 'Pilih salah satu, atau tarik pelatuk',
      players: '2–20 Orang',
    },
    talkative: {
      title: 'Talkative',
      sub: 'Kartu obrolan santai buat barengan atau gantian',
      players: 'Barengan / 2–20 Orang',
    },
    questMe: {
      title: 'Quest Me',
      sub: 'Misi kartu seru bareng tongkrongan',
      players: 'Segera Hadir',
    },
    undercover: {
      title: 'Undercover',
      sub: 'Cari siapa yang dapat kata beda sendiri',
      players: '3–12 Orang · Segera',
    },
    werewolf: {
      title: 'Werewolf',
      sub: 'Tebak siapa serigalanya di balik malam',
      players: '5–15 Orang · Segera',
    },
    charades: {
      title: 'Charades',
      sub: 'Tebak kata pakai gaya tanpa suara',
      players: '2+ Orang · Segera',
    },
  },
  roster: {
    title: 'Siapa Aja yang Main?',
    playerCount: 'Jumlah Orang',
    shuffle: 'Acak Urutan',
    page: 'Hal',
    placeholderPrefix: 'Player',
    romanceStatusLabel: 'Status',
    familyRoleLabel: 'Peran',
    romanceTaken: 'Punya Pasangan',
    romanceSingleWithEx: 'Single, Ada Mantan',
    romanceSingleNoEx: 'Single, Belum Pernah',
    roleChild: 'Anak',
    roleFather: 'Ayah',
    roleMother: 'Ibu',
    roleOther: 'Lainnya',
  },
  confirm: {
    holdHint: 'Tahan untuk Lanjut',
    holding: 'Tahan terus...',
    tapFirst: 'Udah? Klik lagi',
    tapConfirm: 'Klik Sekali Lagi',
    doneNext: 'Selesai & Lanjut',
  },
  settings: {
    title: 'Pengaturan',
    language: 'Bahasa',
    colorBlind: 'Ramah Buta Warna',
    readability: 'Ukuran Teks',
    readabilityStandard: 'Standar',
    readabilityLarge: 'Besar',
    readabilityXLarge: 'Ekstra',
    lowMotion: 'Kurangi Gerak',
    lowMotionHint: 'Matikan ayunan kamera, pantulan dadu, dan getaran.',
    lowGraphics: 'Grafis Ringan',
    lowGraphicsHint: 'Pakai tampilan 2D simpel biar makin enteng di HP.',
    confirmMode: 'Anti-Salah-Klik',
    confirmHold: 'Tahan',
    confirmDoubleTap: 'Klik 2x',
    sfx: 'Suara Taktil',
    insanityMode: 'Kartu Insanity',
    insanityDesc: 'Buka kartu ekstrem tanpa batas di semua permainan.',
    insanityGateTitle: 'Buka Kartu Insanity?',
    insanityGateBody:
      'Kartu Insanity isinya pertanyaan dan tantangan dewasa tanpa sensor. Pastikan semua yang main sudah cukup umur dan sama-sama oke.',
    insanityGateConfirm: 'Paham, Buka Aja',
    insanityGateCancel: 'Nanti Dulu',
    on: 'Nyala',
    off: 'Mati',
    close: 'Tutup',
  },
  credits: {
    title: 'Tentang Temenin',
    intro:
      'Temenin dibuat buat nemenin nongkrong bareng biar obrolan makin jalan dan ketawa makin pecah, tanpa bikin semua orang sibuk sendiri sama layar.',
    openRepo: 'Kode dan kumpulan kartunya terbuka di GitHub buat siapa aja yang mau ikut nambahin.',
    suggestTitle: 'Punya Ide Kartu atau Fitur Baru?',
    suggestDesc: 'Kirim saran pertanyaan, topik, atau ide game langsung ke:',
    instagramLabel: 'Instagram @itspallyourfren',
    githubLabel: 'GitHub itspallyourfren/Temenin',
    close: 'Tutup',
  },
  common: {
    roundOf: 'Putaran',
    turnOf: 'Giliran',
    readyBtn: 'Lanjut, Gas!',
    summaryTitle: 'Seru Banget, Selesai!',
    roundsPlayed: 'Putaran',
    playersCount: 'Yang Ikut Main',
  },
  spill: {
    choiceModeTitle: 'Pilih atau Acak?',
    selfChoose: 'Pilih Sendiri',
    selfChooseDesc: '',
    systemRoll: 'Acak',
    systemRollDesc: '',
    rollStyleTitle: 'Undian',
    rollDie: 'Dadu S/T',
    rollSpin: 'Spin Kartu',
    tierTitle: 'Level Obrolan',
    tierDefault: 'Default',
    tierDefaultDesc: '',
    tierSparks: 'Baper / Sparks',
    tierSparksDesc: '',
    tierExtreme: 'Extreme',
    tierExtremeDesc: '',
    roundsTitle: 'Berapa Putaran?',
    houseRulesBtn: 'Ide Aturan Main',
    houseRulesTitle: 'Ide Aturan Main Bareng',
    houseRulesList: [
      'Maksimal ambil Spill 2 kali beruntun, giliran ke-3 wajib Thrill.',
      'Kalau nolak kartu, bebas kasih hukuman ringan sesuai kesepakatan meja.',
      'Jangan maksa hal berbahaya, buka privasi HP, atau bikin orang nggak nyaman.',
      'Apa yang diceritain di meja, cukup berhenti di meja.',
    ],
    choosePrompt: 'Mau ambil yang mana nih?',
    setupLegend: 'Spill = Truth · Thrill = Dare',
    truthLabel: 'SPILL',
    dareLabel: 'THRILL',
    rollingLabel: 'Melempar dadu...',
    rollAction: 'Lempar Dadu S/T',
    tapDieHint: 'Ketuk dadunya langsung di meja atau tekan tombol di bawah',
  },
  gun: {
    categoriesTitle: 'Topik Pertanyaan',
    catRandom: 'Random',
    randomDefaultLabel: 'Random (Bawaan)',
    randomDefaultHint: 'Udah otomatis ikut main, centang topik lain kalau mau makin rame',
    catFriends: 'Friends',
    catCouples: 'Couples',
    catPolitics: 'Politics',
    catExtreme: 'Extreme',
    catGooey: 'Gooey',
    catFreaky: 'Freaky',
    lockedNotice:
      'Nyalain Extreme dulu ya buat buka Gooey dan Freaky, biar satu meja sama-sama siap.',
    gunToggleTitle: 'Penggunaan Senjata',
    gunToggleDesc: 'Kalau aktif, pemain boleh tarik pelatuk buat cabut tanpa harus milih.',
    gunOnLabel: 'Aktif',
    gunOffLabel: 'Mati',
    deckTapHint: 'Ketuk tumpukan kartu di meja buat buka pilihannya',
    deckTapFirst: 'Buka Kartu A (1/2)',
    deckTapSecond: 'Buka Kartu B (2/2)',
    tapRevolverHint: 'Ketuk pistol di meja buat tarik pelatuk',
    optionA: 'PILIHAN A',
    optionB: 'PILIHAN B',
    pullTrigger: 'Tarik Pelatuk',
    triggerConfirmTitle: 'Yakin Tarik Pelatuk?',
    triggerConfirmBody:
      'Kamu bebas nggak jawab kartu ini, tapi langsung keluar dari sisa permainan.',
    triggerConfirmYes: 'Ya, Tarik Pelatuk',
    triggerConfirmNo: 'Nggak Jadi, Milih Aja',
    eliminatedBanner: 'cabut dari meja!',
    survivorTitle: 'Bertahan Sampai Akhir!',
    survivorDesc: 'Yang lain udah keburu tarik pelatuk semua.',
    survivorsLeft: 'Tersisa',
    votePrompt: 'Pilihan dari',
    voteCount: 'Suara masuk',
    voteMinReached: 'Suara minimal udah cukup, boleh lanjut atau tungguin yang lain.',
    voteNeedMore: 'Minimal setengah meja milih dulu baru bisa lanjut.',
  },
  talkative: {
    pickModeTitle: 'Mau Ngobrolin Apa?',
    pickStyleTitle: 'Enaknya Main Gimana?',
    groupMode: 'Barengan',
    groupModeDesc: 'Kartu langsung nongol buat dibahas rame-rame (50 kartu).',
    turnMode: 'Giliran',
    turnModeDesc: 'Gantian satu per satu dengan nama pemain dan jumlah putaran bebas.',
    modes: {
      default: { label: 'Default', desc: 'Obrolan santai dan ringan buat siapa aja' },
      romance: { label: 'Romance', desc: 'Soal pasangan, mantan, dan kisah cinta' },
      friendship: { label: 'Friendship', desc: 'Biar makin kenal dan jujur sama teman sendiri' },
      deepSelf: { label: 'Deep-Self', desc: 'Ngobrol agak dalem soal diri sendiri dan hidup' },
      family: { label: 'Keluarga', desc: 'Obrolan hangat bareng orang tua dan keluarga' },
      random: { label: 'Random', desc: 'Pertanyaan kocak dan absurd buat mancing ketawa' },
    },
    groupTableLabel: 'Obrolan Bareng',
    tapDeckHint: 'Ketuk kartu di meja atau tahan kartunya buat lanjut',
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
