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
    back: string;
    startGame: string;
    nextTurn: string;
    playAgain: string;
    backToMenu: string;
    playNow: string;
    swipeHint: string;
    enterFullscreen: string;
    exitFullscreen: string;
  };
  exitGuard: {
    title: string;
    body: string;
    stayBtn: string;
    leaveBtn: string;
  };
  games: {
    spillOrThrill: { title: 'Spill or Thrill'; sub: string; players: string };
    gunToYourHead: { title: 'Would You Rather'; sub: string; players: string };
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
    randomOrderLabel: string;
    randomOrderHint: string;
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
    roundBreakTitle: string;
    roundBreakSub: string;
    tapToSkip: string;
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
    catScary: string;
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
      scary: { label: string; desc: string };
      surprise: { label: string; desc: string };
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
  curtain: {
    passTo: string;
    holdToPeek: string;
    releaseToHide: string;
    peekFirstHint: string;
    confirmPass: string;
    confirmStart: string;
  };
  undercover: {
    undercoverCount: string;
    mrWhiteLabel: string;
    mrWhiteDesc: string;
    topicLabel: string;
    topics: {
      all: string;
      food: string;
      daily: string;
      entertainment: string;
      places: string;
      nature: string;
    };
    yourSecretWord: string;
    mrWhiteCardTitle: string;
    mrWhiteCardDesc: string;
    speakingOrderLabel: string;
    confirmStartClues: string;
    clueTurnBadge: string;
    clueTurnPrompt: string;
    cluePeekLabel: string;
    cluePeekRelease: string;
    clueMrWhitePeek: string;
    clueNextBtn: string;
    clueToVoteBtn: string;
    voteTitle: string;
    voteSubtitle: string;
    voteConfirmBtn: string;
    perPlayerVoteBtn: string;
    perPlayerConfirmTitle: string;
    perPlayerConfirmBody: string;
    perPlayerConfirmCancel: string;
    perPlayerConfirmStart: string;
    secretVoteTurnLabel: string;
    secretVoteOpenBtn: string;
    secretVotePrompt: string;
    secretVoteAbstain: string;
    secretVoteAbstainDesc: string;
    secretVoteLockNext: string;
    secretVoteLockFinish: string;
    tallyDrawTitle: string;
    tallyDrawDesc: string;
    tallyOutTitle: string;
    tallyRevealRoleBtn: string;
    tallyVoteUnit: string;
    tallyAbstainLabel: string;
    elimTitle: string;
    roleCitizen: string;
    roleUndercover: string;
    roleMrWhite: string;
    mrWhiteGuessTitle: string;
    mrWhiteGuessDesc: string;
    mrWhiteGuessPlaceholder: string;
    mrWhiteGuessSubmit: string;
    winCitizens: string;
    winInfiltrators: string;
    winMrWhite: string;
    citizenWordLabel: string;
    undercoverWordLabel: string;
    nextRoundBtn: string;
  };
  werewolf: {
    playStyleTitle: string;
    moderatorStyle: string;
    moderatorStyleDesc: string;
    passStyle: string;
    passStyleDesc: string;
    rolesTitle: string;
    coreRolesTitle: string;
    specialRolesTitle: string;
    villagerAutoHint: string;
    wolfMinHint: string;
    resetPreset: string;
    roleShort: Record<'guard' | 'seer' | 'vigilante' | 'hunter' | 'terrorist' | 'sorcerer', string>;
    nightLabel: string;
    dayLabel: string;
    yourRole: string;
    fellowWolves: string;
    roles: Record<
      'villager' | 'hunter' | 'werewolf' | 'vigilante' | 'guard' | 'seer' | 'terrorist' | 'sorcerer',
      { name: string; desc: string }
    >;
    modNightIntro: string;
    modWakePrompt: string;
    modTargetNone: string;
    modSeerResultWolf: string;
    modSeerResultSafe: string;
    modNextStep: string;
    modFinishNight: string;
    passQuietNight: string;
    passQuietNightDesc: string;
    passSelectTarget: string;
    passSkipAction: string;
    passSeeResult: string;
    dawnTitle: string;
    dawnPeaceful: string;
    dawnKilled: string;
    dawnRevived: string;
    causeWolf: string;
    causeVigilante: string;
    causeBlast: string;
    causeSorcererLink: string;
    causeHunter: string;
    causeVote: string;
    hunterTitle: string;
    hunterDesc: string;
    hunterShootBtn: string;
    dayVoteTitle: string;
    daySkipVote: string;
    dayConfirmVote: string;
    terroristBoomTitle: string;
    terroristBoomDesc: string;
    winVillage: string;
    winWerewolves: string;
    winTerrorist: string;
    winDraw: string;
    toDayBtn: string;
    toNightBtn: string;
    aliveTag: string;
    deadTag: string;
    bulletsLeft: string;
    reviveLeft: string;
    noDeadYet: string;
  };
  charades: {
    setupTitle: string;
    modeLabel: string;
    modeTeam: string;
    modeTeamDesc: string;
    modeFfa: string;
    modeFfaDesc: string;
    durationLabel: string;
    roundsLabel: string;
    categoryLabel: string;
    categories: {
      all: string;
      daily: string;
      roles: string;
      objects: string;
      pop: string;
    };
    skipLimitLabel: string;
    skipUnlimited: string;
    twistLabel: string;
    twistDesc: string;
    testAlarmBtn: string;
    teamA: string;
    teamB: string;
    turnProgress: string;
    handoffActorLabel: string;
    handoffHint: string;
    startTurnBtn: string;
    noSpeechHint: string;
    pauseBtn: string;
    resumeBtn: string;
    pausedOverlay: string;
    hideWordBtn: string;
    showWordBtn: string;
    hiddenOverlay: string;
    twistBadge: string;
    skipBtn: string;
    correctBtn: string;
    skipsLeft: string;
    timeUpTitle: string;
    pointsEarned: string;
    outcomeCorrect: string;
    outcomeSkipped: string;
    outcomeTimeout: string;
    nextTurnBtn: string;
    viewSummaryBtn: string;
    winTie: string;
    winsSuffix: string;
    totalCorrectLabel: string;
    totalSkippedLabel: string;
    bestTurnLabel: string;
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
    back: 'Kembali',
    startGame: 'Mulai Main',
    nextTurn: 'Lanjut',
    playAgain: 'Main Lagi',
    backToMenu: 'Ke Menu Utama',
    playNow: 'Gas Main',
    swipeHint: 'Geser kartu atau ketuk meja langsung',
    enterFullscreen: 'Layar Penuh',
    exitFullscreen: 'Keluar Layar Penuh',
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
      title: 'Would You Rather',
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
      players: '3–12 Orang',
    },
    werewolf: {
      title: 'Werewolf',
      sub: 'Tebak siapa serigalanya di balik malam',
      players: '5–15 Orang',
    },
    charades: {
      title: 'Charades',
      sub: 'Tebak kata pakai gaya tanpa suara',
      players: '2–20 Orang',
    },
  },
  roster: {
    title: 'Siapa Aja yang Main?',
    playerCount: 'Jumlah Orang',
    shuffle: 'Acak Urutan',
    randomOrderLabel: 'Urutan Acak',
    randomOrderHint: 'Urutan pemain diacak ulang tiap putaran',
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
    insanityDesc: 'Isinya lebih dewasa, vulgar, blak-blakan, dan tanpa sensor.',
    insanityGateTitle: 'Nyalakan Mode Insanity?',
    insanityGateBody:
      'Peringatan: kartu di mode ini lebih dewasa, vulgar, ekstrem, dan tanpa filter. Pastikan semua pemain di meja sudah cukup umur dan sama-sama nyaman.',
    insanityGateConfirm: 'Paham, Nyalakan',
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
    roundBreakTitle: 'Putaran',
    roundBreakSub: 'Siap-siap, masuk ke putaran berikutnya...',
    tapToSkip: 'Ketuk untuk lanjut',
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
    catScary: 'Scary',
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
      scary: { label: 'Scary', desc: 'Cerita horor, hantu, dan ketegangan thriller' },
      surprise: { label: 'Surprise', desc: 'Campuran seru, sedih, kocak, dan tak terduga' },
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
  curtain: {
    passTo: 'Oper HP ke',
    holdToPeek: 'Tahan untuk Baca',
    releaseToHide: 'Lepas jari kalau udah selesai biar aman',
    peekFirstHint: 'Intip dulu sebentar sebelum lanjut',
    confirmPass: 'Tahan, Oper ke Berikutnya',
    confirmStart: 'Tahan, Mulai Diskusi',
  },
  undercover: {
    undercoverCount: 'Jumlah Undercover',
    mrWhiteLabel: 'Pakai Mr. White',
    mrWhiteDesc: '1 orang tanpa kata sama sekali, harus nyamar dan nebak',
    topicLabel: 'Topik Kata',
    topics: {
      all: 'Campuran',
      food: 'Makanan',
      daily: 'Sehari-hari',
      entertainment: 'Hiburan',
      places: 'Tempat',
      nature: 'Alam',
    },
    yourSecretWord: 'Kata Rahasiamu',
    mrWhiteCardTitle: 'Kamu Mr. White!',
    mrWhiteCardDesc: 'Kamu nggak dapat kata. Dengerin clue yang lain biar nggak ketahuan!',
    speakingOrderLabel: 'Urutan Ngasih Clue',
    confirmStartClues: 'Tahan, Mulai Giliran Clue',
    clueTurnBadge: 'Giliran Ngasih Clue',
    clueTurnPrompt: 'Jelasin 1 kalimat atau kata kunci tentang katamu tanpa nyebut katanya langsung.',
    cluePeekLabel: 'Tahan untuk Intip Katamu',
    cluePeekRelease: 'Lepas jari untuk menutup',
    clueMrWhitePeek: 'Kamu Mr. White — tanpa kata!',
    clueNextBtn: 'Tahan, Giliran Berikutnya',
    clueToVoteBtn: 'Tahan, Masuk Waktunya Voting',
    voteTitle: 'Waktunya Voting',
    voteSubtitle: 'Diskusi bareng, lalu pilih 1 orang yang paling mencurigakan.',
    voteConfirmBtn: 'Tahan untuk Eliminasi',
    perPlayerVoteBtn: 'Voting Per Pemain',
    perPlayerConfirmTitle: 'Pindah ke Voting Per Pemain?',
    perPlayerConfirmBody:
      'Pakai cara ini kalau diskusi belum bulat ke satu orang. Tiap pemain bakal gantian kasih suara secara rahasia—bisa pilih pemain lain atau tidak memilih. Suara terbanyak keluar, atau seri kalau imbang.',
    perPlayerConfirmCancel: 'Batal',
    perPlayerConfirmStart: 'Mulai Voting Gantian',
    secretVoteTurnLabel: 'Giliran Voting',
    secretVoteOpenBtn: 'Tahan untuk Buka Voting',
    secretVotePrompt: 'Pilih 1 orang yang paling mencurigakan',
    secretVoteAbstain: 'Tidak Memilih',
    secretVoteAbstainDesc: 'Lewati suara di putaran ini',
    secretVoteLockNext: 'Tahan, Kunci Suara & Oper',
    secretVoteLockFinish: 'Tahan, Kunci & Lihat Hasil',
    tallyDrawTitle: 'Hasil Seri — Tidak Ada yang Keluar!',
    tallyDrawDesc: 'Suara imbang atau banyak yang tidak memilih. Lanjut putaran berikutnya!',
    tallyOutTitle: 'Suara Terbanyak Terpilih',
    tallyRevealRoleBtn: 'Buka Peran',
    tallyVoteUnit: 'suara',
    tallyAbstainLabel: 'Tidak Memilih',
    elimTitle: 'Hasil Voting',
    roleCitizen: 'Warga',
    roleUndercover: 'Undercover',
    roleMrWhite: 'Mr. White',
    mrWhiteGuessTitle: 'Kesempatan Terakhir Mr. White!',
    mrWhiteGuessDesc: 'Tebak Kata Warga dengan tepat biar langsung menang sendiri.',
    mrWhiteGuessPlaceholder: 'Ketik tebakan kata warga...',
    mrWhiteGuessSubmit: 'Kunci Tebakan',
    winCitizens: 'Warga Menang!',
    winInfiltrators: 'Penyusup Menang!',
    winMrWhite: 'Mr. White Menang Solo!',
    citizenWordLabel: 'Kata Warga',
    undercoverWordLabel: 'Kata Undercover',
    nextRoundBtn: 'Lanjut Putaran Berikutnya',
  },
  werewolf: {
    playStyleTitle: 'Cara Main Malam Hari',
    moderatorStyle: 'Pakai Moderator',
    moderatorStyleDesc: '1 orang pegang HP buat mandu malam. Lebih cepat buat ramean!',
    passStyle: 'Oper HP (Tanpa Moderator)',
    passStyleDesc: 'Semua ikut main, HP dioper lewat tirai gelap tiap malam.',
    rolesTitle: 'Susunan Peran',
    coreRolesTitle: 'Peran Utama',
    specialRolesTitle: 'Peran Tambahan (mengurangi Villager)',
    villagerAutoHint: 'Otomatis',
    wolfMinHint: 'Min. 1',
    resetPreset: 'Pakai Saran',
    roleShort: {
      guard: 'Lindungi 1 orang',
      seer: 'Terawang serigala',
      vigilante: '1x tembak malam',
      hunter: 'Bawa 1 saat mati',
      terrorist: 'Kena vote menang',
      sorcerer: '1x hidupkan lagi',
    },
    nightLabel: 'Malam',
    dayLabel: 'Siang',
    yourRole: 'Peran Rahasiamu',
    fellowWolves: 'Rekan Werewolf',
    roles: {
      villager: { name: 'Villager', desc: 'Warga biasa. Cari serigala lewat debat siang.' },
      hunter: { name: 'Hunter', desc: 'Kalau mati, langsung bisa bawa 1 orang ikut gugur.' },
      werewolf: { name: 'Werewolf', desc: 'Bangun tiap malam buat ngincer 1 mangsa.' },
      vigilante: { name: 'Vigilante', desc: 'Warga bersenjata. Punya 1 peluru malam untuk nembak.' },
      guard: { name: 'Guard', desc: 'Melindungi 1 orang tiap malam (nggak boleh sama 2x beruntun).' },
      seer: { name: 'Seer', desc: 'Tiap malam bisa nerawang 1 orang: Werewolf atau bukan.' },
      terrorist: { name: 'Terrorist', desc: 'Kena voting siang langsung menang! Kalau dibunuh, pembunuhnya ikut meledak.' },
      sorcerer: { name: 'Sorcerer', desc: 'Bisa hidupin 1 pemain gugur. Kalau Sorcerer mati, yang dihidupin ikut mati.' },
    },
    modNightIntro: 'Suruh semua tutup mata, lalu jalankan urutan malam ini.',
    modWakePrompt: 'Bangunkan',
    modTargetNone: 'Lewati / Nggak Ada Aksi',
    modSeerResultWolf: 'Hasil Terawangan: WEREWOLF',
    modSeerResultSafe: 'Hasil Terawangan: BUKAN Werewolf',
    modNextStep: 'Lanjut Peran Berikutnya',
    modFinishNight: 'Selesaikan Malam, Masuk Fajar',
    passQuietNight: 'Malam Tenang',
    passQuietNightDesc: 'Nggak ada aksi malam buat kamu. Pura-pura mikir sebentar biar nggak ketebak!',
    passSelectTarget: 'Pilih Target',
    passSkipAction: 'Simpan / Lewati Malam Ini',
    passSeeResult: 'Lihat Hasil Terawangan',
    dawnTitle: 'Kabar Fajar',
    dawnPeaceful: 'Malam tadi aman, nggak ada yang gugur!',
    dawnKilled: 'gugur',
    dawnRevived: 'hidup kembali lewat sihir Sorcerer!',
    causeWolf: 'diserang Werewolf',
    causeVigilante: 'ditembak Vigilante',
    causeBlast: 'ikut meledak kena Terrorist',
    causeSorcererLink: 'ikut gugur karena ikatan Sorcerer',
    causeHunter: 'ditembak balasan Hunter',
    causeVote: 'tereliminasi lewat voting',
    hunterTitle: 'Tembakan Terakhir Hunter!',
    hunterDesc: 'Sebelum gugur, pilih 1 orang yang masih hidup buat ikut dibawa.',
    hunterShootBtn: 'Tahan untuk Tembak',
    dayVoteTitle: 'Debat Siang & Voting',
    daySkipVote: 'Lewati Voting (Seri)',
    dayConfirmVote: 'Tahan untuk Eliminasi',
    terroristBoomTitle: 'BOOM! Terrorist Kena Voting!',
    terroristBoomDesc: 'Satu desa terkecoh. Terrorist meledak dan langsung menang!',
    winVillage: 'Desa Menang!',
    winWerewolves: 'Werewolf Menang!',
    winTerrorist: 'Terrorist Menang Solo!',
    winDraw: 'Saling Habis (Seri)!',
    toDayBtn: 'Masuk Debat Siang',
    toNightBtn: 'Masuk Malam Berikutnya',
    aliveTag: 'Hidup',
    deadTag: 'Gugur',
    bulletsLeft: 'Sisa Peluru',
    reviveLeft: 'Sihir Bangkit Tersedia',
    noDeadYet: 'Belum ada pemain yang gugur malam ini.',
  },
  charades: {
    setupTitle: 'Aturan Charades',
    modeLabel: 'Format Main',
    modeTeam: 'Tim A vs Tim B',
    modeTeamDesc: 'Pemain dibagi 2 tim otomatis, gantian tebak.',
    modeFfa: 'Individu',
    modeFfaDesc: 'Semua pemain gantian jadi peraga, kumpulkan poin pribadi.',
    durationLabel: 'Durasi Giliran',
    roundsLabel: 'Putaran',
    categoryLabel: 'Kategori Kartu',
    categories: {
      all: 'Semua',
      daily: 'Keseharian',
      roles: 'Profesi',
      objects: 'Benda & Hewan',
      pop: 'Pop & Tongkrongan',
    },
    skipLimitLabel: 'Batas Lewati',
    skipUnlimited: 'Bebas',
    twistLabel: 'Tantangan Gaya (Twist)',
    twistDesc: 'Sesekali muncul syarat fisik lucu saat memperagakan.',
    testAlarmBtn: 'Tes Alarm',
    teamA: 'Tim A',
    teamB: 'Tim B',
    turnProgress: 'Giliran',
    handoffActorLabel: 'Peraga Giliran Ini',
    handoffHint: 'Oper ke peraga, hadapkan layar ke dirinya, jangan bersuara saat timer jalan!',
    startTurnBtn: 'Tahan untuk Mulai Timer',
    noSpeechHint: 'Tanpa suara! Cuma gerakan & ekspresi.',
    pauseBtn: 'Jeda',
    resumeBtn: 'Lanjut',
    pausedOverlay: 'Timer Dijeda · Kata Disembunyikan',
    hideWordBtn: 'Sembunyikan',
    showWordBtn: 'Tampilkan',
    hiddenOverlay: 'Kata Disembunyikan',
    twistBadge: 'Syarat Gaya',
    skipBtn: 'Lewati',
    correctBtn: 'Benar (+1)',
    skipsLeft: 'Sisa lewati',
    timeUpTitle: 'Waktu Habis!',
    pointsEarned: 'poin diraih',
    outcomeCorrect: 'Benar',
    outcomeSkipped: 'Dilewati',
    outcomeTimeout: 'Habis Waktu',
    nextTurnBtn: 'Giliran Berikutnya',
    viewSummaryBtn: 'Lihat Hasil Akhir',
    winTie: 'Seri!',
    winsSuffix: 'Menang!',
    totalCorrectLabel: 'Total Tertebak',
    totalSkippedLabel: 'Total Dilewati',
    bestTurnLabel: 'Giliran Terbaik',
  },
};
