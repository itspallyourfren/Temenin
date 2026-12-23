import { packTagged, type TaggedGunRow } from '../pack';

const rows: TaggedGunRow[] = [
  // Sub-domain 1: Pengorbanan Fisik Permanen
  [
    ['extreme'],
    4,
    ['Mengganti kedua bola matamu dengan kamera bionik hitam-putih beresolusi 480p selamanya', 'Replace both eyes with 480p black-and-white bionic cameras permanently'],
    ['Mengganti kedua kakimu dari lutut ke bawah dengan prostetik baja seberat 15 kg selamanya', 'Replace both legs below the knee with 15 kg steel prosthetics permanently'],
  ],
  [
    ['extreme'],
    3,
    ['Mencabut seluruh kuku jari tangan kananmu tanpa bius tapi kuku tumbuh normal dalam 6 bulan', 'Have all fingernails on your right hand pulled without anesthesia, regrowing in 6 months'],
    ['Menindik lidah dan kedua daun telinga dengan jarum tebal berkarat tanpa disinfektan', 'Get your tongue and both earlobes pierced with thick unsterilized needles'],
  ],
  [
    ['extreme'],
    5,
    ['Mendonorkan 60% jaringan hatimu ke orang asing demi uang 15 miliar, tapi dilarang alkohol seumur hidup', 'Donate 60% of your liver to a stranger for $1M, but face a lifetime ban on alcohol and meds'],
    ['Menjalani transplantasi sumsum tulang belakang menyakitkan setiap 2 tahun demi gaji 300 juta per bulan', 'Undergo painful bone marrow harvesting every 2 years for a $20,000 monthly paycheck'],
  ],
  [
    ['extreme'],
    4,
    ['Mengorbankan daun telinga kirimu dipotong rata demi menghapus seluruh utang KPR rumahmu', 'Have your left outer ear sliced off flush to wipe out your entire home mortgage'],
    ['Membiarkan pipi kananmu dicap besi panas berinisial huruf X selebar 5 cm demi melunasi seluruh utangmu hari ini', 'Have your right cheek branded with a 5 cm hot iron X to wipe out all your debts today'],
  ],
  [
    ['extreme'],
    2,
    ['Mengalami mimisan deras selama 5 menit setiap kali suhu ruangan di atas 30°C selama 1 tahun', 'Suffer a heavy 5-minute nosebleed whenever room temperature exceeds 30°C for 1 full year'],
    ['Mengalami kram betis hebat selama 3 menit setiap kali bangun tidur pagi selama 1 tahun', 'Suffer excruciating 3-minute calf cramps every single morning you wake up for 1 full year'],
  ],
  [
    ['extreme'],
    3,
    ['Kehilangan seluruh rambut tubuh termasuk alis secara permanen tapi bebas dari penyakit kulit', 'Lose all body hair and eyebrows permanently, while becoming immune to skin diseases'],
    ['Tumbuh rambut tebal di seluruh wajah dan leher yang harus dicukur dua kali sehari selamanya', 'Grow thick coarse hair across your entire face and neck needing twice-daily shaving forever'],
  ],
  [
    ['extreme'],
    4,
    ['Lidahmu terbelah dua seperti ular dan suaramu menjadi cadel berat secara permanen', 'Have your tongue split down the middle permanently, leaving you with a heavy lisp'],
    ['Seluruh gigi aslimu dicabut dan diganti gigi palsu logam berwarna perak mengilap permanen', 'Have all natural teeth extracted and replaced with shiny silver metal dentures forever'],
  ],
  [
    ['extreme'],
    5,
    ['Mematahkan kedua tulang lenganmu sendiri dengan palu demi menyelamatkan nyawa adik kandungmu', 'Break both of your own forearms with a hammer to save your younger sibling’s life'],
    ['Memotong satu ibu jari kakimu sendiri dengan gunting besi demi menyelamatkan nyawa ibumu', 'Sever one of your own big toes with bolt cutters to save your mother’s life'],
  ],
  [
    ['extreme'],
    2,
    ['Telinga kirimu berdenging kencang frekuensi tinggi setiap malam pukul 23.00 hingga 05.00', 'Your left ear rings with a piercing high-pitched whine every night from 11 PM to 5 AM'],
    ['Kelopak mata kananmu berkedut keras tak berhenti setiap kali kamu berbicara di depan kamera', 'Your right eyelid twitches violently nonstop whenever you speak in front of any camera'],
  ],

  // Sub-domain 2: Dilema Nyawa & Utilitarian Brutal
  [
    ['extreme'],
    5,
    ['Menekan tuas untuk menyelamatkan 5 pekerja rel, tapi kereta menghancurkan satu-satunya truk pasokan obat darurat untuk 200 pasien', 'Pull the lever to save 5 rail workers, diverting the train to crush the only emergency medicine truck for 200 patients'],
    ['Membiarkan truk obat darurat untuk 200 pasien lolos, tapi kamu menyaksikan 5 pekerja rel tewas tertabrak di depanmu', 'Let an emergency medicine truck for 200 patients clear the crossing while watching 5 rail workers get killed'],
  ],
  [
    ['extreme'],
    5,
    ['Membunuh 1 pendonor organ sehat di ruang operasi demi menyelamatkan 6 pasien kritis yang sekarat', 'Kill 1 healthy organ donor in surgery to harvest organs saving 6 dying patients'],
    ['Membiarkan 6 pasien kritis mati hari ini sementara 1 pendonor sehat berjalan pulang dengan aman', 'Let the 6 critical patients die today while the 1 healthy person walks home unharmed'],
  ],
  [
    ['extreme'],
    5,
    ['Menutup pintu bunker nuklir agar 10 orang di dalam bertahan hidup dan membiarkan 40 orang di luar tewas', 'Seal the nuclear bunker door so 10 inside survive while 40 screaming outside perish'],
    ['Membuka pintu bunker untuk 40 orang di luar tapi oksigen habis dalam 3 hari dan semua 50 tewas', 'Open the bunker door to all 40 outside, exhausting oxygen in 3 days so all 50 die'],
  ],
  [
    ['extreme'],
    4,
    ['Memberikan dosis terakhir serum anti-racun ke ilmuwan penemu vaksin atau ke wali kota yang memegang kode evakuasi kota', 'Give the last antidote dose to the sole vaccine scientist while the city mayor with the evacuation codes dies'],
    ['Memberikan dosis terakhir serum anti-racun ke wali kota demi evakuasi, dan membiarkan ilmuwan penemu vaksin wafat malam ini', 'Give the last antidote dose to the mayor to save evacuation plans while letting the sole vaccine scientist die tonight'],
  ],
  [
    ['extreme'],
    5,
    ['Menembak mati anjing peliharaanmu yang setia demi mendapatkan pasokan makanan untuk bertahan 30 hari', 'Shoot your loyal pet dog to survive on its meat during a 30-day winter famine'],
    ['Menahan lapar bersama anjingmu hingga peluang kalian berdua mati kelaparan mencapai 80%', 'Starve alongside your dog with an 80% chance both of you freeze and die before rescue'],
  ],
  [
    ['extreme'],
    4,
    ['Mengorbankan 1 tanganmu di mesin giling demi menyelamatkan 3 rekan kerja yang tidak kamu sukai', 'Sacrifice your right hand in an industrial crusher to save 3 coworkers you despise'],
    ['Menarik diri selamat tanpa luka tapi melihat ketiganya tergencet mati di depan matamu', 'Pull yourself out unharmed and watch all 3 coworkers get crushed to death before your eyes'],
  ],
  [
    ['extreme'],
    5,
    ['Menjatuhkan bom di kota berpenduduk 10.000 jiwa untuk menghentikan perang yang akan membunuh 1 juta orang', 'Bomb a city of 10,000 civilians to immediately end a war set to kill 1 million people'],
    ['Menolak mengebom kota berpenduduk 10.000 jiwa dan membiarkan perang berlarut menelan 1 juta nyawa setahun', 'Refuse to bomb a city of 10,000 civilians and watch war drag on to claim 1 million lives within a year'],
  ],
  [
    ['extreme'],
    3,
    ['Menyumbangkan 1 liter darah setiap 2 minggu selama 3 tahun demi menopang nyawa 1 pasien langka', 'Donate 1 liter of blood every 2 weeks for 3 years to keep 1 rare-blood patient alive'],
    ['Berhenti mendonorkan darah untuk pasien penyakit langka hari ini dan langsung menandatangani surat kematiannya', 'Stop donating blood to a rare-disease patient today and personally sign the notice ending their life'],
  ],
  [
    ['extreme'],
    4,
    ['Mendorong satu penumpang gemuk dari sekoci bocor agar 8 penumpang lain selamat sampai daratan', 'Push one heavy passenger off a sinking lifeboat so 8 others reach shore alive'],
    ['Membiarkan semua 9 penumpang termasuk dirimu tenggelam bersama sekoci dalam 20 menit', 'Refuse to push anyone and let all 9 passengers including you drown in 20 minutes'],
  ],

  // Sub-domain 3: Hancurnya Reputasi Total
  [
    ['extreme'],
    4,
    ['Video rekaman CCTV kamu buang air besar di lorong mal viral dengan nama lengkap dan tempat kerjamu', 'CCTV footage of you defecating in a mall hallway goes viral with your full name and employer'],
    ['Rekaman suara kamu menghina agama, ras, dan fisik seluruh rekan kerjamu tersebar ke publik', 'Audio of you mocking every coworker’s religion, race, and body leaks to the public'],
  ],
  [
    ['extreme'],
    3,
    ['Semua mantan pacarmu menggelar konferensi pers live TikTok membongkar seluruh aib ranjangmu', 'All your exes host a live TikTok press conference exposing every embarrassing bedroom detail'],
    ['Seluruh history browser dan folder tersembunyi laptopmu dicetak dan ditempel di mading kantor', 'Your entire browser history and hidden laptop folders are printed and pinned on the office board'],
  ],
  [
    ['extreme'],
    4,
    ['Dituduh melakukan penipuan donasi yatim piatu di berita TV nasional meski kamu tidak bersalah', 'Framed on national TV news for stealing charity funds from orphans even though you are innocent'],
    ['Benar-benar mencuri 2 miliar uang kantor dan lolos dari penjara tapi seluruh keluarga memutus hubungan', 'Actually embezzle $140,000 from work and escape jail, but your entire family disowns you'],
  ],
  [
    ['extreme'],
    2,
    ['Setiap email kerja yang kamu kirim selama 6 bulan otomatis tertutup dengan kalimat "Aku mencintaimu"', 'Every work email you send for 6 months automatically ends with "I am secretly in love with you"'],
    ['Foto profil LinkedIn dan WhatsApp-mu terkunci memakai foto kamu menangis ingusan selama 6 bulan', 'Your LinkedIn and WhatsApp profile pics lock to a photo of you snot-crying for 6 months'],
  ],
  [
    ['extreme'],
    3,
    ['Kamu ketahuan buang angin keras dan celana basah diare saat presentasi di depan CEO dan 100 staf', 'You loudly shit your pants during a live presentation in front of your CEO and 100 staff'],
    ['Kamu ketahuan masturbasi di toilet kantor saat pintu lupa dikunci dan dibuka oleh atasanmu', 'Your boss walks in on you masturbating in an unlocked office bathroom stall'],
  ],
  [
    ['extreme'],
    4,
    ['Namamu masuk daftar hitam nasional pelaku kekerasan sehingga tidak ada perusahaan mau merekrutmu', 'Your name hits a national blacklist so no legitimate company will ever hire you again'],
    ['Wajahmu dijadikan meme penipu ulung paling dibenci se-Indonesia dengan 50 juta tayangan', 'Your face becomes the country’s most hated scammer meme with 50 million views'],
  ],
  [
    ['extreme'],
    3,
    ['Semua pesan suara manjamu ke mantan dikirim ke seluruh kontak WhatsApp termasuk dosen dan bosmu', 'All your cringe baby-talk voice notes to your ex are blasted to every contact including your boss'],
    ['Saldo rekening, total utang, dan slip gajimu dipajang di bio Instagram publikmu selama 1 tahun', 'Your bank balance, total debts, and pay slips are pinned to your public Instagram bio for 1 year'],
  ],
  [
    ['extreme'],
    2,
    ['Harus mengaku di grup alumni sekolah bahwa kamu pernah mencuri uang kas kelas saat SMA', 'Confess in your high school alumni group that you stole the class treasury money back in school'],
    ['Harus mengaku di makan malam keluarga besar bahwa kamu pernah menabrak mobil tetangga dan kabur', 'Confess at a big family dinner that you hit your neighbor’s car and fled the scene'],
  ],
  [
    ['extreme'],
    5,
    ['Menjadi saksi kunci yang menjebloskan ayah kandungmu ke penjara seumur hidup atas kasus korupsi', 'Testify as the star witness putting your own father in prison for life for corruption'],
    ['Menghancurkan bukti korupsi ayahmu sehingga kamu ikut dihukum 8 tahun penjara bersamanya', 'Destroy the evidence of your father’s corruption and serve 8 years in prison alongside him'],
  ],

  // Sub-domain 4: Kebebasan vs Kekayaan Ekstrem
  [
    ['extreme'],
    4,
    ['Dapat 100 miliar tunai hari ini, tapi kamu wajib memakai gelang GPS dan jam malam jam 20.00 seumur hidup', 'Get $7 million cash today, but wear a court ankle monitor with an 8 PM curfew for life'],
    ['Dapat 5 miliar tunai hari ini, tapi setiap bulan kamu wajib menginap 5 hari di sel tahanan', 'Get $350,000 cash today, but spend 5 consecutive days inside a jail cell every month'],
  ],
  [
    ['extreme'],
    5,
    ['Memiliki kekayaan 1 triliun rupiah, tapi dilarang berbicara dengan manusia lain secara langsung selamanya', 'Own $70 million in assets, but you are forbidden from ever speaking face-to-face with humans'],
    ['Memiliki kekayaan 1 triliun rupiah, tapi kamu hanya boleh tinggal di pulau terpencil seluas 2 km persegi', 'Own $70 million in assets, but you are confined to a 2-square-km remote island forever'],
  ],
  [
    ['extreme'],
    3,
    ['Gaji 200 juta per bulan tapi atasanmu berhak menelepon dan menyuruhmu kerja kapan saja 24 jam penuh', 'Earn $14,000 a month, but your boss can summon and work you at any hour 24/7 with zero notice'],
    ['Gaji 15 juta per bulan dengan jam kerja santai 4 jam sehari, tapi dilarang punya usaha sampingan', 'Earn $1,000 a month working 4 relaxed hours a day, but legally banned from any side income'],
  ],
  [
    ['extreme'],
    4,
    ['Dapat rumah mewah dan mobil sport gratis, tapi setiap tahun 1 orang asing tinggal di kamarmu 3 bulan', 'Get a free mansion and sports car, but a random stranger lives in your bedroom 3 months a year'],
    ['Dapat uang pensiun 50 juta per bulan seumur hidup, tapi semua pengeluaranmu harus disetujui mertua', 'Get a $3,500 monthly pension for life, but your in-laws must approve every single purchase'],
  ],
  [
    ['extreme'],
    3,
    ['Menikahi miliarder yang sangat kamu benci selama 10 tahun demi bagian harta gono-gini 300 miliar', 'Marry a billionaire you despise for 10 years to walk away with a $20 million divorce settlement'],
    ['Bekerja sebagai petugas kebersihan selokan selama 10 tahun dengan gaji cukup makan demi kebebasan penuh', 'Work 10 years cleaning city sewers for bare-minimum pay while keeping full personal freedom'],
  ],
  [
    ['extreme'],
    5,
    ['Semua utang keluargamu lunas dan anakmu terjamin kuliah, tapi kamu menandatangani kontrak kerja paksa 15 tahun', 'All family debts are wiped and kids’ college is funded, but you sign a 15-year forced labor contract'],
    ['Kamu bebas merdeka tanpa ikatan kontrak, tapi seluruh keluargamu hidup menanggung utang seumur hidup', 'Walk away completely free, while your entire family stays crushed under lifelong debt'],
  ],
  [
    ['extreme'],
    2,
    ['Dapat 500 juta tunai tapi kamu dilarang menggunakan internet dan media sosial selama 2 tahun penuh', 'Get $35,000 cash, but you are banned from all internet and social media for 2 full years'],
    ['Dapat 500 juta tunai tapi kamu wajib menjual HP pintar dan hanya pakai HP jadul SMS-telepon 2 tahun', 'Get $35,000 cash, but you must ditch smartphones and use a basic flip phone for 2 years'],
  ],
  [
    ['extreme'],
    4,
    ['Mewarisi perusahaan tambang raksasa senilai 500 miliar tapi aktivitasnya merusak sungai desa sekitar', 'Inherit a $35M mining empire whose toxic runoff slowly poisons nearby village rivers'],
    ['Menutup tambang warisan raksasa dan menjadi buruh harian miskin demi menyelamatkan air bersih 5.000 warga', 'Shut down an inherited mining empire and live as a poor day laborer to protect clean water for 5,000 villagers'],
  ],
  [
    ['extreme'],
    3,
    ['Setiap kali saldo bankmu menyentuh 100 juta, uang lebihnya otomatis terbakar hangus jika tak dibelanjakan', 'Whenever your bank balance hits $7,000, any excess burns to zero unless spent within 24 hours'],
    ['Saldo bankmu bisa tak terbatas, tapi setiap transaksi lebih dari 500 ribu butuh verifikasi sidik jari polisi', 'Have unlimited bank balance, but every purchase over $35 requires live police fingerprint approval'],
  ],

  // Sub-domain 5: Isolasi & Tekanan Mental
  [
    ['extreme'],
    4,
    ['Tinggal di mercusuar tengah laut sendirian selama 2 tahun hanya ditemani radio rusak tanpa sinyal internet', 'Live alone in a mid-ocean lighthouse for 2 years with only a broken radio and zero internet'],
    ['Tinggal di apartemen sempit bersama 6 orang asing yang berisik dan jorok selama 2 tahun penuh', 'Live in a cramped studio apartment with 6 loud, filthy strangers for 2 full years'],
  ],
  [
    ['extreme'],
    5,
    ['Mendengar suara detak jantungmu sendiri sekeras suara drum di dalam kepala tanpa henti seumur hidup', 'Hear your own heartbeat pounding as loud as a bass drum inside your skull 24/7 for life'],
    ['Melihat bayangan hitam tinggi berdiri di sudut ruangan setiap kali lampu dimatikan seumur hidup', 'See a tall pitch-black shadow figure standing in the corner every time lights go off for life'],
  ],
  [
    ['extreme'],
    3,
    ['Tidak ada satu pun manusia yang membalas sapaan atau menatap matamu selama 6 bulan penuh', 'Every single human on Earth ignores your voice and avoids eye contact for 6 full months'],
    ['Setiap orang yang kamu temui selama 6 bulan selalu tertawa mengejek tepat di depan wajahmu', 'Every single person you meet for 6 months laughs mockingly right in your face'],
  ],
  [
    ['extreme'],
    4,
    ['Terjebak di dalam rumah sakit jiwa karena salah diagnosis selama 18 bulan sebelum terbukti waras', 'Locked inside a psychiatric ward due to misdiagnosis for 18 months before proving you are sane'],
    ['Dibebaskan hari ini tapi seluruh masyarakat memperlakukanmu seolah kamu penderita skizofrenia berbahaya', 'Walk free today, but everyone treats you as a dangerous unmedicated psychotic for 5 years'],
  ],
  [
    ['extreme'],
    5,
    ['Setiap malam pukul 02.00 kamu terbangun lumpuh selama 15 menit sambil merasa ada yang menarik kakimu', 'Wake up paralyzed at 2 AM for 15 minutes every night feeling cold hands dragging your ankles'],
    ['Setiap kali bercermin kamu melihat pantulan wajahmu tersenyum mengerikan padahal ekspresimu datar', 'Every time you look in a mirror your reflection grins wildly while your real face stays blank'],
  ],
  [
    ['extreme'],
    2,
    ['Dilarang mendengar suara manusia asli kecuali rekaman robot AI selama 90 hari berturut-turut', 'Hear zero natural human voices, only robotic AI speech, for 90 consecutive days'],
    ['Dilarang melihat wajah manusia asli termasuk di layar atau cermin selama 90 hari berturut-turut', 'See zero human faces, including on screens or in mirrors, for 90 consecutive days'],
  ],
  [
    ['extreme'],
    3,
    ['Setiap keputusan besar dalam hidupmu wajib ditentukan lewat lemparan koin di depan umum', 'Every major life decision you make must be decided publicly by a single coin flip'],
    ['Setiap kali kamu ragu lebih dari 5 detik, tanganmu otomatis memilih opsi yang paling berisiko', 'Whenever you hesitate over 5 seconds, your body automatically picks the highest-risk option'],
  ],
  [
    ['extreme'],
    4,
    ['Menghabiskan 30 hari di dalam peti mati kayu terkubur dangkal dengan pipa udara dan pasokan air', 'Spend 30 days inside a shallow-buried wooden coffin with an air pipe and water tube'],
    ['Menghabiskan 30 hari tergantung di tenda tebing vertikal setinggi 400 meter di atas jurang', 'Spend 30 days suspended in a portaledge tent on a 400-meter vertical cliff face'],
  ],
  [
    ['extreme'],
    5,
    ['Mengetahui dengan pasti bahwa seluruh realitas ini adalah simulasi dan kamu satu-satunya manusia nyata', 'Learn with 100% proof that this reality is a simulation and you are the only real human'],
    ['Mengetahui dengan pasti bahwa kamu adalah karakter NPC buatan dan semua temanmu adalah pemain asli', 'Learn with 100% proof that you are an AI NPC and every friend you know is a real player'],
  ],

  // Sub-domain 6: Eksperimen Sosial Brutal
  [
    ['extreme'],
    3,
    ['Ikut eksperimen dikurung di kamar kaca pusat perbelanjaan selama 14 hari sambil ditonton ribuan orang', 'Live inside a glass cube in a busy shopping mall for 14 days watched by thousands of strangers'],
    ['Ikut eksperimen bertahan hidup telanjang tanpa alat di hutan tropis selama 14 hari demi 500 juta', 'Survive naked with zero tools in a tropical jungle for 14 days for a $35,000 prize'],
  ],
  [
    ['extreme'],
    4,
    ['Duduk di ruang interogasi dan memberi kejutan listrik 50 volt ke orang asing setiap kali dia salah jawab', 'Deliver real 50-volt shocks to a screaming stranger each time they miss a trivia question'],
    ['Menjadi pihak yang disetrum 50 volt di kursi eksperimen sementara orang asing menertawakanmu', 'Sit strapped in the chair taking 50-volt shocks while strangers laugh behind two-way glass'],
  ],
  [
    ['extreme'],
    5,
    ['Berpartisipasi di permainan bertahan hidup dengan peluang menang 10 miliar tapi risiko mati 10%', 'Enter a live survival game with a $700,000 prize and a real 10% chance of death'],
    ['Berpartisipasi di permainan bertahan hidup tanpa risiko mati tapi yang kalah langsung dipenjara 5 tahun', 'Enter a non-lethal survival game where the loser immediately serves 5 years in prison'],
  ],
  [
    ['extreme'],
    3,
    ['Menghapus seluruh jejak digital dan pindah identitas baru ke kota asing tanpa berpamitan ke siapa pun', 'Erase your entire digital identity and relocate to a strange city without saying goodbye to anyone'],
    ['Membiarkan 10 orang asing mengendalikan seluruh akun media sosial dan rekening belanjamu selama 1 bulan', 'Let 10 random strangers control all your social media and shopping accounts for 1 full month'],
  ],
  [
    ['extreme'],
    4,
    ['Mengikuti eksperimen tidak tidur selama 120 jam penuh di bawah pengawasan dokter demi hadiah 300 juta', 'Stay awake for 120 straight hours under medical watch for a $20,000 payout'],
    ['Mengikuti eksperimen diborgol berdua dengan musuh bebuyutanmu selama 30 hari demi hadiah 300 juta', 'Stay handcuffed to your worst enemy 24/7 for 30 days for a $20,000 payout'],
  ],
  [
    ['extreme'],
    2,
    ['Wajib memberi penilaian jujur skala 1-10 tentang penampilan fisik setiap orang yang kamu temui hari ini', 'Loudly rate the physical attractiveness 1–10 of every single person you meet today'],
    ['Wajib menyebutkan gaji bersih dan sisa saldo rekeningmu ke setiap orang yang bertanya namamu hari ini', 'State your exact net salary and bank balance to everyone who asks your name today'],
  ],
  [
    ['extreme'],
    4,
    ['Menjadi sukarelawan uji coba chip otak generasi pertama yang merekam seluruh mimpimu ke server publik', 'Volunteer for a first-gen brain chip that uploads every dream you have to a public server'],
    ['Menjadi sukarelawan uji coba implan mata yang menyiarkan sudut pandangmu live 24 jam ke internet', 'Volunteer for an eye implant that livestreams your exact POV 24/7 on the public internet'],
  ],
  [
    ['extreme'],
    5,
    ['Mendapat 20 miliar jika kamu berhasil membuat sahabatmu menangis hebat dalam 10 menit tanpa alasan jelas', 'Win $1.4M if you make your best friend break down sobbing within 10 minutes with cruel lies'],
    ['Mendapat 20 miliar jika kamu berhasil membuat orang tuamu membencimu dan mengusirmu malam ini', 'Win $1.4M if you make your parents genuinely hate you and kick you out tonight'],
  ],
  [
    ['extreme'],
    3,
    ['Bertukar tubuh dan seluruh rekening bank dengan seorang pengemis jalanan selama 30 hari penuh', 'Swap bodies and bank accounts completely with a homeless street beggar for 30 full days'],
    ['Bertukar tubuh dengan narapidana penjara kelas berat selama 14 hari penuh tanpa pembelaan', 'Swap bodies with a maximum-security prison inmate for 14 full days with no parole'],
  ],

  // Sub-domain 7: Kombo Relasi / Teman / Politik Ekstrem
  [
    ['extreme', 'friends'],
    4,
    ['Satu orang di tongkrongan ini membocorkan rahasia tergelapmu ke polisi jika kamu tak bayar 100 juta', 'Someone in this friend group tips off police to your darkest secret unless you pay $7,000'],
    ['Kamu harus membocorkan rahasia tergelap salah satu temanmu agar keluargamu selamat dari ancaman', 'You must snitch on a friend’s darkest secret so your own family escapes a violent threat'],
  ],
  [
    ['extreme', 'couples'],
    5,
    ['Pasanganmu tertangkap kamera menggelapkan dana perusahaan Rp5 miliar untuk melunasi utang kalian, dan memintamu menghapus bukti CCTV malam ini', 'Your partner is caught on camera embezzling $350,000 to pay off your joint debt and begs you to wipe the CCTV server tonight'],
    ['Kamu menyerahkan rekaman CCTV pasanganmu ke polisi malam ini dan melihatnya divonis 10 tahun penjara di depan matamu', 'You hand the CCTV footage of your partner to police tonight and watch them get sentenced to 10 years in prison'],
  ],
  [
    ['extreme', 'politics'],
    5,
    ['Menekan tombol hukum darurat yang memenjarakan 500 aktivis tak bersalah demi mencegah kerusuhan berdarah', 'Sign an emergency decree jailing 500 innocent activists to prevent a bloody civil riot'],
    ['Membebaskan 500 aktivis tak bersalah dari tahanan darurat dan membiarkan kerusuhan berdarah menewaskan ratusan sipil', 'Free 500 innocent jailed activists and let a bloody civil riot kill hundreds of unarmed civilians'],
  ],
  [
    ['extreme', 'friends'],
    3,
    ['Mengetahui sahabatmu diam-diam berselingkuh dengan pasangan kakak kandungmu selama 2 tahun terakhir', 'Discover your best friend has been sleeping with your sibling’s spouse for the past 2 years'],
    ['Mengetahui seluruh teman gengmu punya grup rahasia tanpa kamu yang isinya menghina keluargamu', 'Discover your entire friend group has a secret chat without you mocking your family'],
  ],
  [
    ['extreme', 'couples'],
    4,
    ['Pasanganmu meminta izin berhubungan intim 1 malam dengan bosnya demi menyelamatkan kariernya', 'Your partner asks permission to sleep once with their boss to save their career from ruin'],
    ['Pasanganmu menolak bosnya lalu dipecat total sehingga kalian berdua jatuh bangkrut bulan ini', 'Your partner refuses the boss, gets fired immediately, and both of you go bankrupt this month'],
  ],
  [
    ['extreme', 'politics'],
    4,
    ['Membocorkan skandal suap menteri tapi kamu harus hidup dalam perlindungan saksi tanpa nama selamanya', 'Leak a minister’s bribery scandal, forcing you into anonymous witness protection forever'],
    ['Menerima uang tutup mulut 10 miliar dan membiarkan dana bantuan bencana rakyat terus dikorupsi', 'Take a $700,000 hush bribe while disaster relief funds keep getting looted from victims'],
  ],
  [
    ['extreme', 'friends'],
    5,
    ['Dalam kecelakaan kapal, kamu hanya sempat menarik tangan 1 orang: sahabatmu atau orang asing yang bawa bayi', 'In a boat wreck you can only grab 1 hand: your best friend or a stranger holding a baby'],
    ['Kamu menarik tangan sahabatmu tapi melihat orang asing beserta bayinya tenggelam di depan matamu', 'You pull your best friend up and watch the stranger and their baby drown right beside you'],
  ],
  [
    ['extreme', 'couples'],
    3,
    ['Setiap kali kamu dan pasanganmu bertengkar, rekening bersama kalian otomatis terpotong 5 juta', 'Every time you and your partner argue, $350 is automatically drained from your joint account'],
    ['Setiap kali kalian bertengkar, isi rekaman pertengkaran otomatis terkirim ke grup keluarga kedua pihak', 'Every time you argue, the full audio recording auto-sends to both families’ group chats'],
  ],
  [
    ['extreme', 'politics'],
    3,
    ['Wajib membayar pajak penghasilan 75% tapi seluruh layanan kesehatan, sekolah, dan transportasi gratis total', 'Pay a mandatory 75% income tax while healthcare, education, and transit become 100% free'],
    ['Pajak penghasilan 0% tapi setiap layanan jalan tol, rumah sakit, dan sekolah berharga sangat mahal', 'Pay 0% income tax, but every hospital visit, toll road, and school costs crippling fees'],
  ],
  [
    ['extreme', 'friends'],
    2,
    ['Setiap kali nongkrong dengan teman-temanmu, kamu wajib membayar seluruh tagihan makan malam sendirian', 'Every time you hang out with friends, you are forced to pay the entire dinner bill alone'],
    ['Setiap kali nongkrong, teman-temanmu berhak membaca 5 chat terakhir di HP-mu secara acak', 'Every time you hang out, your friends get to read 5 random recent chats on your phone'],
  ],
  [
    ['extreme', 'couples'],
    5,
    ['Melanjutkan hidup bersama pasangan yang kehilangan seluruh ingatannya setiap 24 jam akibat cedera otak sehingga kamu harus memperkenalkannya tiap pagi', 'Stay and care for your partner who loses all memory every 24 hours from brain trauma, forcing you to reintroduce yourself daily'],
    ['Memilih berpisah hari ini agar pasanganmu dirawat tim medis penuh waktu, tapi kamu harus menanggung rasa bersalah seumur hidup', 'Walk away today so your partner enters full-time medical care, carrying crushing guilt for the rest of your life'],
  ],
];

export const gunExtremePart2 = packTagged('gtyh-ext', rows, 71);
