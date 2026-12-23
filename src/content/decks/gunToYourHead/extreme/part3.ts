import { packTagged, type TaggedGunRow } from '../pack';

const rows: TaggedGunRow[] = [
  // Sub-domain 1: Pengorbanan Fisik Permanen
  [
    ['extreme'],
    3,
    ['Menato seluruh wajahmu dengan pola jaring laba-laba hitam permanen tanpa laser hapus', 'Get your entire face tattooed with thick black spiderwebs permanently with no removal'],
    ['Membiarkan kedua cuping telingamu dibolongi dengan diameter 4 cm secara permanen', 'Have both earlobes permanently stretched to massive 4 cm open holes'],
  ],
  [
    ['extreme'],
    4,
    ['Mengorbankan lutut kananmu sehingga kamu berjalan pincang seumur hidup demi 8 miliar rupiah', 'Destroy your right knee so you limp permanently for life in exchange for $550,000'],
    ['Mengorbankan tulang punggungmu membungkuk 45 derajat permanen demi 15 miliar rupiah', 'Bend your spine at a permanent 45-degree hunchback angle in exchange for $1 million'],
  ],
  [
    ['extreme'],
    5,
    ['Menahan tanganmu di atas bara api terbuka selama 20 detik penuh demi menyelamatkan anakmu', 'Hold your bare hand directly over burning coals for 20 seconds to save your child'],
    ['Menahan kaki kirimu dicelupkan ke air mendidih selama 10 detik penuh demi menyelamatkan satu nyawa orang terdekatmu', 'Plunge your left foot into boiling water for 10 full seconds to save the life of someone close to you'],
  ],
  [
    ['extreme'],
    2,
    ['Setiap kali kamu menelan makanan padat, tenggorokanmu terasa perih tergores selama 30 detik', 'Every time you swallow solid food, your throat feels raw and scratched for 30 seconds'],
    ['Setiap kali kamu buang air kecil, muncul rasa panas menyengat selama 1 menit setiap hari', 'Every time you urinate, you feel a sharp burning sting for 1 full minute every day'],
  ],
  [
    ['extreme'],
    3,
    ['Kehilangan seluruh sidik jari akibat luka bakar asam sehingga selalu dicurigai di imigrasi', 'Burn off all 10 fingerprints with acid so airport immigration detains you every trip'],
    ['Suaramu berubah menjadi serak berat nyaris tak terdengar setiap kali suhu di bawah 22°C', 'Your voice drops into a raspy barely audible whisper whenever temperature falls below 22°C'],
  ],
  [
    ['extreme'],
    4,
    ['Menjalani pencabutan 4 gigi geraham sehat sekaligus dengan bius lokal yang hanya bekerja 20%', 'Have 4 healthy molars pulled at once with local numbing that only works 20%'],
    ['Menjalani penjahitan luka robek sepanjang 12 cm di paha tanpa obat bius sama sekali', 'Have a 12 cm deep thigh laceration stitched shut with zero anesthesia at all'],
  ],
  [
    ['extreme'],
    2,
    ['Kulit kedua telapak tanganmu terus mengelupas perih sepanjang tahun dan menodai baju apa pun', 'The skin on both palms peels raw year-round and leaves flakes on everything you touch'],
    ['Kedua kakimu selalu bau busuk menyengat meski sudah dicuci sabun antibakteri 5 kali sehari', 'Both feet emit a rotting stench even after scrubbing with antibacterial soap 5 times a day'],
  ],
  [
    ['extreme'],
    5,
    ['Kehilangan kemampuan menggerakkan kelima jari tangan kiri secara permanen demi kekebalan total dari semua penyakit dan Rp50 miliar tunai', 'Lose all movement in your five left fingers permanently in exchange for total immunity to all diseases and $3 million'],
    ['Kehilangan kemampuan merasakan sentuhan di seluruh tubuh dari pinggang ke bawah demi kekebalan total penyakit dan Rp50 miliar', 'Lose all physical sensation from the waist down permanently for total disease immunity and $3 million'],
  ],
  [
    ['extreme'],
    3,
    ['Setiap bulan selama 3 hari berturut-turut, migrain hebat membuatmu muntah dan tak bisa lihat cahaya', 'For 3 consecutive days every month, violent migraines make you vomit and blind to light'],
    ['Setiap minggu selama 2 hari, sendi lutut dan pergelangan tanganmu bengkak kaku tak bisa ditekuk', 'For 2 days every week, your knees and wrists swell stiff so you cannot bend them'],
  ],

  // Sub-domain 2: Dilema Nyawa & Utilitarian Brutal
  [
    ['extreme'],
    5,
    ['Mengalihkan generator listrik cadangan rumah sakit ke ruang ICU berisi 4 pasien kritis dan membiarkan ruang inkubasi riset medis padam total', 'Route the hospital backup generator to the ICU saving 4 critical strangers while shutting down a rare vaccine lab'],
    ['Menjaga listrik ruang riset vaksin untuk ribuan nyawa bulan depan meski 4 pasien kritis di ruang ICU meninggal malam ini', 'Keep backup power on a vaccine lab saving thousands next month while letting 4 critical ICU patients die tonight'],
  ],
  [
    ['extreme'],
    5,
    ['Menukar nyawa 100 warga kota asing yang tak kamu kenal agar 5 anggota keluarga inti selamat dari wabah', 'Trade the lives of 100 unknown strangers so your 5 immediate family members survive a plague'],
    ['Menyelamatkan 100 warga kota asing dari wabah mematikan dan memakamkan 5 anggota keluargamu minggu depan', 'Save 100 unknown strangers from a lethal plague and bury all 5 of your immediate family members next week'],
  ],
  [
    ['extreme'],
    4,
    ['Memilih menyelamatkan 1 dokter bedah saraf jenius dari gedung terbakar dan meninggalkan 2 lansia', 'Rescue 1 brilliant neurosurgeon from a burning building and leave 2 elderly residents behind'],
    ['Menyelamatkan 2 lansia dari gedung terbakar dan membiarkan 1 dokter bedah saraf jenius mati di dalamnya', 'Rescue 2 elderly residents from a burning building and let 1 world-saving neurosurgeon perish inside'],
  ],
  [
    ['extreme'],
    5,
    ['Menjadi relawan tameng hidup dengan peluang selamat 30% demi mengevakuasi 200 warga desa', 'Act as a human decoy with a 30% survival chance to evacuate 200 trapped villagers'],
    ['Kabur duluan lewat jalur aman saat serangan dan mendengar 200 warga desa terperangkap dibantai lewat radio', 'Escape first through a safe tunnel during an attack and hear 200 trapped villagers slaughtered over the radio'],
  ],
  [
    ['extreme'],
    3,
    ['Setiap kali kamu menyelamatkan nyawa 1 hewan liar, umurmu berkurang 6 bulan secara otomatis', 'Every time you save a stray animal’s life, 6 months are automatically shaved off your lifespan'],
    ['Setiap kali kamu melihat hewan sekarat di jalan, kamu wajib melindasnya atau umurmu berkurang 1 tahun', 'Whenever you pass an injured animal, you must leave it or lose 1 year of your life'],
  ],
  [
    ['extreme'],
    5,
    ['Menyuntikkan racun mematikan ke terpidana mati secara langsung demi menggantikan algojo yang sakit', 'Personally inject lethal poison into a death-row inmate to replace the sick executioner'],
    ['Menolak jadi algojo suntik mati, tapi seluruh tahanan satu blok penjara dibiarkan kelaparan 3 hari sebagai hukuman', 'Decline to act as executioner, causing an entire prison block to be starved for 3 days as collective punishment'],
  ],
  [
    ['extreme'],
    4,
    ['Menyalakan alarm kebakaran palsu di pesawat penuh agar lolos dari ancaman bom yang belum tentu nyata', 'Pull an emergency hatch on a packed plane over an unverified bomb threat, risking fatal chaos'],
    ['Diam di kursimu dengan risiko 15% bom benar-benar meledak di udara dalam 10 menit', 'Stay silent in your seat with a 15% chance a real bomb detonates mid-air in 10 minutes'],
  ],
  [
    ['extreme'],
    5,
    ['Mengorbankan seluruh populasi badak dan harimau liar di Bumi agar 10 juta manusia bebas dari kelaparan', 'Wipe out every wild rhino and tiger on Earth to permanently end famine for 10 million humans'],
    ['Menjaga kelestarian badak dan harimau liar di Bumi sementara 10 juta manusia mati kelaparan tahun ini', 'Save every wild rhino and tiger from extinction while 10 million humans starve to death this year'],
  ],
  [
    ['extreme'],
    3,
    ['Menandatangani izin uji coba obat eksperimental pada 50 narapidana sukarelawan berisiko tinggi demi menghentikan wabah paru-paru mematikan', 'Approve high-risk experimental drug trials on 50 prison volunteers to stop a deadly lung outbreak'],
    ['Menolak uji coba obat eksperimental pada narapidana demi etika medis meski wabah paru menewaskan ribuan pasien', 'Block risky prison drug trials on ethical grounds and let a deadly lung outbreak kill thousands in 3 months'],
  ],

  // Sub-domain 3: Hancurnya Reputasi Total
  [
    ['extreme'],
    3,
    ['Seluruh pesan suara kamu bergosip kejam tentang bosmu diputar lewat pengeras suara kantor saat rapat', 'Voice notes of you brutally trashing your boss play over the office intercom during a meeting'],
    ['Seluruh foto kencan rahasiamu dengan atasan yang sudah menikah dikirim ke pasangan resminya', 'Photos of your secret affair with a married executive are emailed straight to their spouse'],
  ],
  [
    ['extreme'],
    2,
    ['Nama kamu viral di X sebagai pelanggan yang kabur tak bayar tagihan warung makan Rp45.000', 'Your face goes viral on X as the deadbeat who ran out on a $3 street food bill'],
    ['Nama kamu viral di TikTok karena ketahuan mencuri tisu toilet dan sabun di restoran mewah', 'Your face goes viral on TikTok for stuffing restaurant toilet paper and soap into your bag'],
  ],
  [
    ['extreme'],
    4,
    ['Ijazah sarjanamu dicabut publik karena ketahuan plagiat skripsi dan disiarkan di portal berita', 'Your college degree is publicly revoked for thesis plagiarism on major national news sites'],
    ['Kamu dipecat tidak hormat dari perusahaan karena dituduh membocorkan data gaji seluruh karyawan', 'You are fired in disgrace for leaking every employee’s private salary spreadsheet'],
  ],
  [
    ['extreme'],
    3,
    ['Setiap kali kamu masuk ruang publik, layar ponselmu memutar video porno dengan volume maksimal', 'Every time you step into a public room, your phone blasts porn audio at max volume'],
    ['Setiap kali kamu bicara di mikrofon, kalimatmu selalu terdengar seperti menghina ibu orang lain', 'Every time you speak into a mic, your words distort into insults against people’s mothers'],
  ],
  [
    ['extreme'],
    2,
    ['Akun Instagram pribadimu diretas dan memposting puisi cinta norak ke seluruh mantanmu selama seminggu', 'Your Instagram is hacked to post cringe desperate love poems to every ex for a full week'],
    ['Status WhatsApp-mu otomatis mengunggah foto celana dalammu setiap pagi pukul 07.00 selama seminggu', 'Your WhatsApp Status auto-posts a photo of your underwear every morning at 7 AM for a week'],
  ],
  [
    ['extreme'],
    4,
    ['Kamu ketahuan buang air kecil di galon air minum kantor dan videonya ditonton 2 juta orang', 'You are caught peeing into the office water cooler on camera with 2 million views online'],
    ['Kamu ketahuan mencuri kas dana darurat kantor dan wajahmu dicetak di spanduk pengumuman lobi gedung', 'You are caught stealing from the office emergency fund and your mugshot is printed on lobby banners'],
  ],
  [
    ['extreme'],
    3,
    ['Seluruh utang kartu kredit dan pinjaman onlinemu diumumkan lewat toa komplek setiap hari Minggu', 'Your exact credit card and loan debts are announced over the neighborhood loudspeaker every Sunday'],
    ['Setiap kali kamu makan di restoran, pelayan wajib meneriakkan sisa saldo ATM-mu sebelum mengantar menu', 'Every time you dine out, the waiter shouts your exact checking balance before handing you a menu'],
  ],
  [
    ['extreme'],
    5,
    ['Dituduh melakukan fitnah penggelapan dana publik yang membuatmu dijauhi seluruh teman dan dipecat tanpa pesangon', 'Falsely framed for embezzling public relief funds, getting you fired without pay and shunned by every friend'],
    ['Terbukti melakukan penggelapan uang pensiun warga hingga kamu dipenjara 4 tahun dan dicap penjahat', 'Convicted of embezzling retiree pensions, serving 4 years in prison as a hated criminal'],
  ],
  [
    ['extreme'],
    2,
    ['Selama 3 bulan penuh, kamu wajib memakai kaus bertuliskan "Aku Pernah Selingkuh" ke mana pun pergi', 'For 3 full months, you must wear a bright shirt reading "I Cheated" everywhere in public'],
    ['Selama 3 bulan penuh, kamu wajib mengenakan topi bertuliskan "Aku Punya Utang 500 Juta" di tempat kerja', 'For 3 full months, you must wear a cap reading "I Owe $35,000" at your workplace'],
  ],

  // Sub-domain 4: Kebebasan vs Kekayaan Ekstrem
  [
    ['extreme'],
    3,
    ['Menerima gaji 100 juta per bulan tapi dilarang punya pasangan, menikah, atau berhubungan seks selamanya', 'Earn $7,000 a month for life, but legally banned from dating, marriage, or sex forever'],
    ['Menerima gaji pas UMR seumur hidup tapi bebas mencintai dan menikahi siapa pun yang kamu mau', 'Earn minimum wage forever while staying completely free to love and marry anyone you want'],
  ],
  [
    ['extreme'],
    4,
    ['Dapat warisan gedung perkantoran senilai 200 miliar, tapi kamu wajib tinggal di ruang basement tanpa jendela', 'Inherit a $14M office tower, but you must live permanently in its windowless basement room'],
    ['Tinggal bebas di rumah kontrakan sederhana di pinggir pantai dengan pendapatan pas-pasan seumur hidup', 'Live freely in a modest beachfront rental scraping by paycheck to paycheck for life'],
  ],
  [
    ['extreme'],
    5,
    ['Menjadi orang terkaya nomor 1 di Indonesia, tapi kamu harus dirawat di kamar isolasi steril seumur hidup karena sistem imunmu hancur total', 'Become the richest person in the country, but live trapped inside a sterile isolation bubble forever with zero immune system'],
    ['Tetap sehat bugar secara fisik tapi seluruh asetmu disita negara sehingga kamu memulai dari nol lagi', 'Stay physically healthy, but all your assets are seized so you start over homeless at zero'],
  ],
  [
    ['extreme'],
    3,
    ['Dapat 10 miliar tunai dengan syarat kamu harus pindah ke kota kecil bersalju dan tak boleh pulang 20 tahun', 'Get $700,000 cash on condition you move to a freezing town and never return home for 20 years'],
    ['Dapat 500 juta tunai tapi kamu wajib menyerahkan paspormu dan tak pernah boleh keluar negeri seumur hidup', 'Get $35,000 cash, but surrender your passport and never leave your home country for life'],
  ],
  [
    ['extreme'],
    2,
    ['Dapat mobil mewah gratis setiap 2 tahun, tapi wajib dipasang stiker iklan obat wasir raksasa di seluruh bodi', 'Get a free luxury car every 2 years, covered in giant hemorrhoid-cream ads on every panel'],
    ['Dapat rumah KPR gratis, tapi ruang tamumu wajib dipakai syuting iklan setiap akhir pekan tanpa kompensasi', 'Get a free mortgaged house, but your living room is used for commercial shoots every weekend'],
  ],
  [
    ['extreme'],
    4,
    ['Rekeningmu terisi 50 miliar besok pagi, tapi setiap bulan kamu harus menyumbang 1 orang asing ke penjara', 'Wake up with $3.5M in your account, but each month you must frame 1 innocent stranger for jail'],
    ['Rekeningmu terisi 50 miliar besok pagi, tapi setiap bulan salah satu kenalanmu bangkrut mendadak', 'Wake up with $3.5M in your account, but each month one random acquaintance goes bankrupt'],
  ],
  [
    ['extreme'],
    5,
    ['Menikmati kekayaan tak terbatas selama 10 tahun ke depan lalu seluruh hartamu lenyap dan kamu dipenjara 10 tahun', 'Enjoy unlimited billionaire wealth for 10 years, then lose everything and serve 10 years in jail'],
    ['Menjalani 10 tahun penjara mulai malam ini lalu keluar sebagai miliarder dengan aset 500 miliar bersih', 'Serve 10 years in prison starting tonight, then walk out with $35 million clean in the bank'],
  ],
  [
    ['extreme'],
    3,
    ['Semua kebutuhan hidupmu ditanggung negara seumur hidup tapi kamu dilarang memilih pekerjaan dan tempat tinggal', 'All living costs paid by the state for life, but the government assigns your job and city forever'],
    ['Bebas memilih karier dan tempat tinggal sendiri tapi tidak pernah bisa memiliki rumah atau tabungan pensiun', 'Choose your own career and city freely, but never own property or retire with savings'],
  ],
  [
    ['extreme'],
    2,
    ['Dapat uang tunai 100 juta hari ini tapi wajib menghapus seluruh akun media sosial dan game online selamanya', 'Get $7,000 cash today, but delete every social media and gaming account permanently'],
    ['Dapat uang tunai 100 juta hari ini tapi wajib mengganti seluruh lemari bajumu dengan setelan warna neon', 'Get $7,000 cash today, but replace your entire wardrobe with bright neon-green outfits'],
  ],

  // Sub-domain 5: Isolasi & Tekanan Mental
  [
    ['extreme'],
    3,
    ['Hidup selama 1 tahun di desa terpencil tanpa listrik, air hangat, dan sinyal internet sama sekali', 'Live for 1 full year in a remote village with zero electricity, hot water, or internet'],
    ['Hidup selama 1 tahun di kapal pesiar mewah tapi kamu dilarang berbicara dengan siapa pun sepatah kata pun', 'Live for 1 year on a luxury cruise ship while forbidden from speaking a single word to anyone'],
  ],
  [
    ['extreme'],
    5,
    ['Setiap kali kamu tertidur, kamu mengalami 1 tahun penuh kehidupan palsu dan terbangun menangis saat pagi', 'Every time you fall asleep, you live 1 full fake year and wake up sobbing at the loss'],
    ['Kamu tidak pernah bisa merasa mengantuk dan terus terjaga sadar tanpa jeda selama 14 hari setiap bulan', 'You never feel sleepy and stay wide awake nonstop for 14 straight days every single month'],
  ],
  [
    ['extreme'],
    4,
    ['Ditempatkan di sel isolasi gelap total selama 30 hari penuh dengan jatah makan 2 kali sehari lewat celah pintu', 'Locked in pitch-black solitary confinement for 30 days with food pushed through a slot twice daily'],
    ['Ditempatkan di ruangan terang benderang dengan lampu 1.000 watt menyala 24 jam selama 30 hari penuh', 'Locked in a blindingly bright 1,000-watt room with loud white noise 24/7 for 30 days'],
  ],
  [
    ['extreme'],
    3,
    ['Setiap malam kamu mendengar suara langkah kaki berat berlari di atap kamarmu pukul 03.00 hingga subuh', 'Every night from 3 AM to dawn you hear heavy footsteps sprinting across your bedroom ceiling'],
    ['Setiap malam pintu lemari pakaianmu terbuka perlahan dengan sendirinya tepat pukul 03.00 dini hari', 'Every night your closet door slowly creaks wide open by itself at exactly 3:00 AM'],
  ],
  [
    ['extreme'],
    5,
    ['Kehilangan seluruh ingatan tentang siapa dirimu setiap ulang tahun sehingga harus belajar ulang dari nol', 'Lose all memory of who you are every birthday and relearn your entire life from scratch'],
    ['Mengingat setiap detik memalukan dan menyakitkan dalam hidupmu dengan detail sempurna tanpa bisa lupa', 'Remember every painful and humiliating second of your life in crystal-clear 4K detail forever'],
  ],
  [
    ['extreme'],
    2,
    ['Selama 6 bulan, jam dinding dan jam HP-mu selalu berputar mundur dengan kecepatan acak', 'For 6 months, every clock and phone timer you look at runs backward at random speeds'],
    ['Selama 6 bulan, kamu selalu lupa meletakkan kunci, dompet, dan HP setiap 15 menit sekali', 'For 6 months, you forget where you put your keys, wallet, and phone every 15 minutes'],
  ],
  [
    ['extreme'],
    4,
    ['Terjebak di dalam lift kaca lantai 40 gedung pencakar langit yang bergoyang keras diterpa badai selama 8 jam', 'Trapped for 8 hours in a 40th-floor glass elevator swaying violently in a severe storm'],
    ['Terjebak di dalam terowongan kereta bawah tanah yang tergenang air setinggi pinggang selama 8 jam', 'Trapped for 8 hours inside a pitch-black subway tunnel flooded up to your waist'],
  ],
  [
    ['extreme'],
    3,
    ['Tidak bisa merasakan emosi sedih atau bahagia lagi sehingga semua kejadian terasa datar dan hampa selamanya', 'Lose all ability to feel joy or grief so every life event feels numb and flat forever'],
    ['Merasakan setiap emosi 5 kali lebih ekstrem sehingga hal sepele membuatmu histeris di tempat umum', 'Feel every emotion 5x stronger so minor setbacks trigger public hysterics'],
  ],
  [
    ['extreme'],
    5,
    ['Menyadari bahwa setiap malam saat kamu tidur, kesadaranmu berpindah ke tubuh orang asing secara acak', 'Discover that each night you sleep, your consciousness wakes up inside a random stranger’s body'],
    ['Menyadari bahwa tubuhmu dikendalikan oleh orang asing selama 4 jam setiap hari sementara kamu hanya menonton', 'Watch helplessly while a stranger controls your body for 4 hours every day'],
  ],

  // Sub-domain 6: Eksperimen Sosial Brutal
  [
    ['extreme'],
    3,
    ['Menghabiskan 7 hari di pusat kota hanya dengan memakai celana dalam dan membawa kardus bertuliskan "Gagal"', 'Spend 7 days downtown wearing only underwear and holding a cardboard sign reading "Failure"'],
    ['Menghabiskan 7 hari menginap di kolong jembatan bersama tunawisma tanpa membawa uang sepeser pun', 'Spend 7 days sleeping under a highway bridge with homeless strangers carrying zero money'],
  ],
  [
    ['extreme'],
    4,
    ['Ikut eksperimen dikurung berdua dengan orang asing selama 60 hari di ruangan 3x3 meter tanpa sekat toilet', 'Spend 60 days locked in a 3x3 meter room with a stranger and an open toilet with zero privacy'],
    ['Ikut eksperimen dikurung sendirian di kamar putih tanpa warna dan tanpa suara selama 45 hari penuh', 'Spend 45 days locked alone in a featureless white soundproof room with zero stimulation'],
  ],
  [
    ['extreme'],
    5,
    ['Berpartisipasi dalam eksperimen di mana setiap peserta boleh mencuri tabungan peserta lain tanpa hukum', 'Join an experiment where players can legally drain each other’s bank accounts for 30 days'],
    ['Berpartisipasi dalam eksperimen di mana 1 dari 10 peserta diam-diam bertugas meracuni makanan peserta lain', 'Join an experiment where 1 of 10 players secretly spikes everyone else’s food daily'],
  ],
  [
    ['extreme'],
    3,
    ['Membayar 50 juta untuk menghapus 1 penyesalan terbesarmu tapi mengulanginya di kehidupan teman dekatmu', 'Pay $3,500 to erase your biggest regret, transferring that exact mistake onto your best friend'],
    ['Menanggung penyesalanmu sendiri seumur hidup sambil melihat temanmu hidup sukses tanpa beban apa pun', 'Carry your crushing regret for life while watching your friend thrive completely carefree'],
  ],
  [
    ['extreme'],
    2,
    ['Selama 30 hari, setiap kamu berbelanja kamu wajib menawar harga barang di minimarket hingga 50% di depan kasir', 'For 30 days, you must loudly haggle for 50% off every item at convenience store checkouts'],
    ['Selama 30 hari, kamu wajib meminta izin ke orang asing di sebelahmu sebelum duduk di kursi umum mana pun', 'For 30 days, you must ask permission from the nearest stranger before sitting on any public seat'],
  ],
  [
    ['extreme'],
    4,
    ['Menerima uang 2 miliar dengan syarat kamu harus memutus komunikasi total dengan keluargamu selama 5 tahun', 'Receive $140,000 cash on condition you cut 100% contact with your entire family for 5 years'],
    ['Menerima uang 2 miliar dengan syarat seluruh pengeluaranmu diaudit dan dipublikasikan ke media sosial setiap bulan', 'Receive $140,000 cash, but every receipt you spend is posted publicly on social media monthly'],
  ],
  [
    ['extreme'],
    5,
    ['Mengikuti permainan di mana kamu harus memilih 1 teman di meja ini untuk kehilangan pekerjaannya besok', 'Play a forced game where you pick 1 friend at this table to get fired from their job tomorrow'],
    ['Kamu yang langsung kehilangan pekerjaanmu besok dan harus memberi tahu seluruh meja bahwa itu pilihanmu', 'Lose your own job tomorrow and explain to the whole table why you took the fall'],
  ],
  [
    ['extreme'],
    3,
    ['Membiarkan 100 orang asing di internet memberi suara untuk menentukan potongan rambut, baju, dan menu makanmu 1 tahun', 'Let 100 internet strangers vote daily on your haircut, outfits, and meals for 1 full year'],
    ['Membiarkan mantan terburukmu mengatur jadwal tidur, jam kerja, dan siapa saja teman yang boleh kamu temui 6 bulan', 'Let your worst ex control your sleep schedule, work hours, and approved friends for 6 months'],
  ],
  [
    ['extreme'],
    4,
    ['Masuk ke ruang gelap berisi 50 kecoa terbang hidup selama 30 menit tanpa pelindung demi hadiah 100 juta', 'Sit inside a pitch-black box with 50 live flying cockroaches for 30 minutes for $7,000'],
    ['Masuk ke kolam berisi 30 belut listrik jinak dan lintah hidup selama 15 menit demi hadiah 100 juta', 'Sit inside a tank of 30 live eels and hungry leeches for 15 minutes for $7,000'],
  ],

  // Sub-domain 7: Kombo Relasi / Teman / Politik Ekstrem & Filler Intensitas
  [
    ['extreme', 'friends'],
    3,
    ['Salah satu teman di meja ini diam-diam mengadukan pelanggaran kerjamu ke HRD agar dia yang promosi', 'One friend at this table secretly reports your work mistake to HR so they steal your promotion'],
    ['Kamu tanpa sengaja membocorkan rahasia medis memalukan temanmu ke grup besar saat salah kirim pesan', 'You accidentally blast your friend’s embarrassing medical secret to a huge group chat'],
  ],
  [
    ['extreme', 'couples'],
    5,
    ['Mengetahui pasanganmu sebenarnya pembunuh berantai buronan yang selalu lembut dan setia padamu', 'Discover your gentle, loyal partner is actually a wanted serial killer hiding from the FBI'],
    ['Mengetahui pasanganmu sebenarnya agen rahasia yang menikahimu hanya untuk memata-matai keluargamu', 'Discover your partner is an undercover spy who only married you to investigate your family'],
  ],
  [
    ['extreme', 'politics'],
    5,
    ['Menjabat wali kota dengan kuasa penuh menaikkan pajak 40% atau menutup seluruh rumah sakit gratis', 'As mayor, raise local taxes by 40% overnight or shut down every free public clinic'],
    ['Menutup seluruh rumah sakit gratis milik kota demi mempertahankan anggaran sekolah dan jalan raya tetap utuh', 'Shut down every free public clinic in your city while keeping school budgets and roads intact'],
  ],
  [
    ['extreme'],
    3,
    ['Setiap kali kamu naik pesawat terbang, bagasimu selalu hilang permanen dan tak pernah diganti maskapai', 'Every time you fly on a plane, your checked luggage vanishes forever with zero reimbursement'],
    ['Setiap kali kamu menginap di hotel, selalu ada kutu kasur yang menggigit seluruh punggungmu semalaman', 'Every time you stay in a hotel, bedbugs swarm and bite your entire back overnight'],
  ],
  [
    ['extreme'],
    3,
    ['Semua barang elektronik yang kamu beli selalu rusak mati total tepat 1 hari setelah masa garansi habis', 'Every electronic gadget you buy dies completely exactly 1 day after its warranty expires'],
    ['Semua sepatu yang kamu pakai selalu jebol solnya saat kamu sedang berada di tengah acara penting', 'Every pair of shoes you wear splits its sole wide open right in the middle of big events'],
  ],
  [
    ['extreme'],
    5,
    ['Menjadi saksi satu-satunya kecelakaan maut yang dilakukan anak tunggalmu lalu memilih melindunginya', 'Witness your only child commit a fatal hit-and-run and burn the dashcam footage to protect them'],
    ['Menyerahkan anak kandungmu ke polisi malam itu juga dan melihat masa mudanya habis di penjara 12 tahun', 'Turn your own child in to police tonight and watch their youth vanish in a 12-year sentence'],
  ],
  [
    ['extreme'],
    5,
    ['Membayar 500 juta ke mafia organ agar ibumu naik ke urutan pertama daftar tunggu transplantasi jantung', 'Pay $35,000 to black-market brokers so your mother jumps to #1 on the heart transplant list'],
    ['Menolak menyuap mafia organ dan membiarkan ibumu di urutan ke-40 daftar tunggu jantung dengan peluang hidup di bawah 10%', 'Turn down black-market organ brokers and leave your mother at #40 on the transplant list with under 10% survival'],
  ],
  [
    ['extreme'],
    3,
    ['Setiap kali kamu minum kopi atau teh hangat, gigimu langsung ngilu menusuk hingga ke pelipis selama 5 menit', 'Every sip of hot coffee or tea shoots piercing nerve pain up to your temples for 5 minutes'],
    ['Setiap kali kamu makan es krim atau air dingin, lidahmu mati rasa dan kaku selama 20 menit', 'Every bite of ice cream or cold water leaves your tongue numb and stiff for 20 minutes'],
  ],
  [
    ['extreme'],
    3,
    ['Harus berjalan kaki pulang pergi ke kantor sejauh 10 km setiap hari tanpa boleh memakai transportasi apa pun', 'Walk 10 km round-trip to work every single day with zero access to cars, bikes, or transit'],
    ['Harus berdiri penuh selama 8 jam jam kerja setiap hari tanpa boleh duduk atau bersandar sama sekali', 'Stand upright for your entire 8-hour workday every day without sitting or leaning once'],
  ],
  [
    ['extreme'],
    5,
    ['Mengaktifkan sistem AI yang mencegah 99% kejahatan berat, tapi 5% orang tak bersalah ikut dipenjara otomatis', 'Activate an AI policing grid cutting violent crime 99%, but jailing 5% innocent people by error'],
    ['Menolak sistem AI pengawas kejahatan kota dan membiarkan angka pembunuhan serta perampokan melonjak 3 kali lipat', 'Block an AI policing grid for civil liberty and watch city murders and violent robberies triple within a year'],
  ],
  [
    ['extreme'],
    5,
    ['Memiliki kesempatan terakhir menelepon 1 orang sebelum kiamat dalam 5 menit tapi sambungan hanya 30 detik', 'Make one final 30-second phone call 5 minutes before an asteroid wipes out Earth'],
    ['Menghabiskan 5 menit terakhir sebelum kiamat menulis surat perpisahan fisik yang tak akan pernah dibaca siapa pun', 'Spend your final 5 minutes before Earth ends writing a goodbye letter nobody will ever read'],
  ],
];

export const gunExtremePart3 = packTagged('gtyh-ext', rows, 136);
