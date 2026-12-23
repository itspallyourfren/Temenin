import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // === INTENSITY 1 (13 cards) ===
  [
    1,
    ['Duduk di sebelah teman yang bau ketiaknya menyengat selama perjalanan kereta 4 jam, tapi dia membelikan tiketmu', 'Sit next to a friend with terrible body odor for a 4-hour train ride, but they paid your ticket'],
    ['Duduk sendirian di gerbong paling ujung yang berbau pesing toilet, tapi bebas tidur sepanjang jalan', 'Sit alone at the end of the train car smelling like stale pee, but sleep uninterrupted'],
  ],
  [
    1,
    ['Setiap kali nongkrong kamu wajib jadi orang yang memesan dan menanyakan Wi-Fi ke kasir', 'Every hangout you must be the one ordering at the counter and asking for the Wi-Fi password'],
    ['Setiap kali nongkrong kamu wajib membawakan jaket dan tas teman-temanmu saat mereka ke toilet', 'Every hangout you must hold all your friends’ jackets and bags whenever they hit the restroom'],
  ],
  [
    1,
    ['Temanmu selalu mengajak nongkrong di kafe yang kursinya keras dan bikin pinggang sakit setelah 30 menit', 'Friend always picks cafes with rock-hard wooden stools that make your back ache in 30 minutes'],
    ['Temanmu selalu mengajak nongkrong di angkringan penuh asap rokok yang bikin bajumu bau asbak seminggu', 'Friend always picks smoky roadside stalls that make your clothes smell like an ashtray for a week'],
  ],
  [
    1,
    ['Main kartu truth or dare tapi temanmu selalu memilih dare yang bikin kalian diusir satpam mal', 'Play truth or dare where your friend always picks dares that get the whole group kicked out by security'],
    ['Main kartu truth or dare tapi temanmu selalu berbohong tiap ditanya soal gebetan dan gaji', 'Play truth or dare where your friend blatantly lies on every single question about crushes and pay'],
  ],
  [
    1,
    ['Setiap kali karaoke, temanmu selalu memencet tombol "skip" di tengah lagu favoritmu', 'Every karaoke night, your friend hits skip right in the middle of your favorite chorus'],
    ['Setiap kali karaoke, temanmu selalu menyanyikan 6 lagu balada berturut-turut tanpa memberi mic ke orang lain', 'Every karaoke night, your friend hogs the mic for 6 slow ballads in a row without passing it'],
  ],
  [
    1,
    ['Punya teman yang selalu datang ke rumahmu tanpa mengetuk dan langsung membuka kulkas mencari makanan sisa', 'Have a friend who walks into your house unannounced and immediately raids your fridge for leftovers'],
    ['Punya teman yang selalu mengajakmu bertemu di depan rumah, tapi cuma ngobrol di dalam mobil 2 jam tanpa AC', 'Have a friend who insists on hanging out inside their parked car for 2 hours with the AC off'],
  ],
  [
    1,
    ['Setiap kali patungan bensin, temanmu selalu membayar pakai uang receh Rp500 dalam kantong plastik', 'Every time you split gas money, your friend pays you in a plastic bag full of tiny coins'],
    ['Setiap kali patungan makan, temanmu selalu transfer kurang Rp10.000 dengan alasan biaya admin bank', 'Every time you split dinner, your friend transfers $1 short blaming bank transfer fees'],
  ],
  [
    1,
    ['Nonton konser bareng teman yang tingginya 190 cm dan selalu berdiri tepat di depanmu sambil merekam', 'Go to a concert with a 6’3" friend who stands right in front of you filming the whole show'],
    ['Nonton konser bareng teman yang terlalu pendek sehingga kamu harus menggendongnya di bahumu selama 3 lagu', 'Go to a concert with a short friend who begs you to carry them on your shoulders for 3 songs'],
  ],
  [
    1,
    ['Temanmu selalu meminjam pengisi daya HP-mu dan mengembalikannya dalam kondisi kabel tertekuk dan rusak', 'Friend keeps borrowing your phone charger and returning it with a frayed, bent cable'],
    ['Temanmu selalu meminjam earphone-mu dan mengembalikannya dengan kotoran telinga menempel di karetnya', 'Friend keeps borrowing your earbuds and returning them coated in yellow earwax'],
  ],
  [
    1,
    ['Liburan bareng grup yang bangun jam 5 pagi tiap hari sehingga kamu kurang tidur dan pusing sepanjang trip', 'Group trip where everyone wakes up at 5 AM daily, leaving you exhausted with a headache all week'],
    ['Liburan bareng grup yang baru siap keluar kamar jam 2 siang sehingga semua tempat wisata sudah tutup', 'Group trip where nobody leaves the hotel until 2 PM, missing every single attraction before closing'],
  ],
  [
    1,
    ['Di setiap foto liburan, temanmu memaksa seluruh grup melakukan pose lompat 20 kali di tempat umum yang ramai', 'On every trip, your friend forces the group to redo a jumping photo 20 times in a crowded plaza'],
    ['Di setiap foto liburan, temanmu selalu memotong kepalamu dari bingkai karena fokus memotret minumannya sendiri', 'On every trip, your friend crops your head out of photos because they only frame their own drink'],
  ],
  [
    1,
    ['Punya teman yang selalu mengirim 45 chat terpisah per satu kalimat sampai HP-mu bergetar 2 menit nonstop', 'Have a friend who sends 45 separate texts for one sentence so your phone buzzes nonstop for 2 minutes'],
    ['Punya teman yang baru membalas chat pentingmu 9 hari kemudian hanya dengan satu jempol biru', 'Have a friend who replies to your urgent text 9 days later with just a single thumbs-up emoji'],
  ],
  [
    1,
    ['Makan siang bareng teman yang mengunyah dengan mulut terbuka dan terus berbicara saat nasi masih penuh', 'Eat lunch with a friend who chews with their mouth wide open while talking through a mouthful of rice'],
    ['Makan siang bareng teman yang selalu menyentuh dan mencicipi lauk di piringmu pakai sendok bekas mulutnya', 'Eat lunch with a friend who dips their licked spoon straight into your plate to taste your food'],
  ],

  // === INTENSITY 2 (13 cards) ===
  [
    2,
    ['Temanmu mengajakmu makan di restoran mahal katanya traktiran, tapi di kasir dia bilang kartunya ditolak dan kamu yang bayar', 'Friend invites you to a pricey steakhouse claiming it is their treat, then their card declines and you pay'],
    ['Temanmu meminjam uang 500 ribu untuk bayar kosan, tapi malamnya kamu lihat dia posting beli botol minuman di klub', 'Friend borrows $35 claiming they are short on rent, then posts bottle service at a club that night'],
  ],
  [
    2,
    ['Setiap kali kamu punya gebetan baru, temanmu selalu ikut mendekati dan menggodanya di depan matamu', 'Whenever you like someone new, your friend immediately flirts with them right in front of you'],
    ['Setiap kali kamu punya pasangan, temanmu selalu menceritakan aib masa lalumu ke pasanganmu saat kamu ke toilet', 'Whenever you date someone, your friend spills your embarrassing past to them while you hit the bathroom'],
  ],
  [
    2,
    ['Kamu ketahuan di CCTV kafe mencuri gelas suvenir karena disuruh temanmu, tapi temanmu lari duluan saat satpam datang', 'Caught on cafe CCTV pocketing a glass on a dare while your friend sprints away before security arrives'],
    ['Kamu dipaksa menanggung denda parkir dan tilang Rp500 ribu karena temanmu kabur duluan saat mobilmu diderek', 'Stuck paying a $35 towing ticket alone because your friend bailed the second the tow truck showed up'],
  ],
  [
    2,
    ['Grup WhatsApp kalian punya grup rahasia kedua tanpa dirimu khusus untuk membicarakan betapa menyebalkannya dirimu', 'Your friend group has a secret second WhatsApp chat without you solely to roast how annoying you are'],
    ['Kamu ada di semua grup chat, tapi setiap kali kamu mengirim ide nongkrong, chat langsung sepi 3 hari berturut-turut', 'You are in every chat, yet every time you suggest hanging out, the chat goes dead silent for 3 days'],
  ],
  [
    2,
    ['Temanmu memposting foto aibmu saat baru bangun tidur dengan belekan di story Instagram-nya yang dilihat 2.000 orang', 'Friend posts an unflattering photo of you waking up with eye crust on their story for 2,000 followers'],
    ['Temanmu menandai akun kantormu di kolom komentar video lama saat kamu mabuk dan bernyanyi di atas meja', 'Friend tags your workplace account in the comments of an old video of you drunk-singing on a table'],
  ],
  [
    2,
    ['Harus jujur bilang ke seluruh meja ini siapa 1 teman yang paling bau badan atau bau mulut kalau duduk dekat', 'Name out loud to this table which friend here has the worst body odor or bad breath up close'],
    ['Harus mencium ketiak teman di sebelah kirimu selama 5 detik penuh tanpa menahan napas sekarang juga', 'Press your nose to the armpit of the friend on your left and inhale for 5 full seconds right now'],
  ],
  [
    2,
    ['Saat liburan di vila, temanmu memakai sikat gigimu tanpa izin karena sikat giginya jatuh ke kloset', 'On a villa trip, your friend uses your toothbrush without asking after dropping theirs in the toilet'],
    ['Saat liburan di vila, temanmu mengelap tumpahan muntahnya di lantai memakai handuk wajah pribadimu', 'On a villa trip, your friend wipes their puke off the floor using your personal face towel'],
  ],
  [
    2,
    ['Setiap kali kamu bercerita sedih, temanmu selalu memotongnya dengan cerita bahwa hidupnya 10 kali lebih menderita', 'Whenever you vent about a bad day, your friend cuts you off to brag that their life is 10 times harder'],
    ['Setiap kali kamu bercerita bahagia, temanmu selalu mencari celah negatif untuk merusak suasana hatimu', 'Whenever you share good news, your friend immediately points out a flaw to kill your mood'],
  ],
  [
    2,
    ['Temanmu mengajak patungan beli hadiah mahal untuk nikahan teman lain, tapi dia mencoret namamu dari kartu ucapannya', 'Friend splits a pricey wedding gift with you, then leaves your name off the card and takes full credit'],
    ['Temanmu menagih uang patungan kado lebih mahal 2x lipat dari harga asli lalu mengantongi selisihnya diam-diam', 'Friend overcharges you double for a group gift and quietly pockets the extra cash for themselves'],
  ],
  [
    2,
    ['Menginap di rumah teman tapi kamu tidak sengaja menyumbat klosetnya sampai air kotor meluap ke lantai kamar mandi', 'Stay at a friend’s house and clog their toilet until dirty water overflows onto the bathroom floor'],
    ['Menginap di rumah teman tapi kamu ketahuan menumpahkan kuah mi instan ke atas kasur putih mahal miliknya', 'Stay at a friend’s house and spill greasy noodle soup all over their brand-new white mattress'],
  ],
  [
    2,
    ['Temanmu selalu membocorkan rahasia gajimu ke orang-orang baru di pesta untuk pamer seolah dia yang paling tahu', 'Friend blurs out your exact salary to strangers at parties just to act like they know everything'],
    ['Temanmu selalu melebih-lebihkan utang dan masalah keluargamu di depan teman-teman kampus atau kantornya', 'Friend exaggerates your debt and family drama to all their coworkers and classmates'],
  ],
  [
    2,
    ['Harus minum sisa campuran 5 minuman berbeda di meja ini dalam satu tegukan tanpa boleh muntah', 'Chug a mystery mix of 5 leftover drinks from this table in one gulp without gagging'],
    ['Harus mengunyah dan menelan 1 sendok penuh sambal mentah atau wasabi murni sambil direkam untuk status WA', 'Chew and swallow one full spoon of raw chili paste or pure wasabi while someone records for their story'],
  ],
  [
    2,
    ['Temanmu meminjam motormu lalu mengembalikannya dengan bensin kosong dan spion pecah tanpa berkata sepatah kata pun', 'Friend borrows your scooter and returns it on an empty tank with a shattered mirror and zero apology'],
    ['Temanmu meminjam laptopmu lalu kamu menemukan riwayat situs porno dan virus iklan menumpuk di browser-mu', 'Friend borrows your laptop and returns it packed with porn tabs and pop-up adware in your browser'],
  ],

  // === INTENSITY 3 (13 cards) ===
  [
    3,
    ['Kamu dapat komisi 5 juta dari proyek temanmu, tapi dengan syarat kamu harus memotong jatah bayaran teman magang lainnya', 'Get a $300 bonus on your friend’s project, but only if you cut the unpaid intern friend’s promised share'],
    ['Kamu menolak memotong jatah siapa pun, tapi seluruh proyek dibatalkan sehingga kalian semua tidak dibayar sepeser pun', 'Refuse to cut anyone’s share, so the client cancels the project and nobody gets paid a single cent'],
  ],
  [
    3,
    ['Kamu melihat pacar sahabatmu berciuman di parkiran kelab malam, tapi sahabatmu sedang berjuang menghadapi ujian skripsi besok pagi', 'Catch your best friend’s partner making out in a club parking lot the night before their final thesis defense'],
    ['Menahan bukti foto perselingkuhan pacar sahabat sampai ujian skripsinya selesai 3 hari lagi, lalu dituduh berbohong', 'Wait 3 days until a friend’s thesis ends before showing cheating photos, only for their partner to claim you faked them'],
  ],
  [
    3,
    ['Setiap kali kamu minum alkohol dengan teman-temanmu, kamu wajib mentraktir 1 ronde penuh jika kamu orang pertama yang mabuk', 'Every drinking night, if you get drunk first you must buy an entire round of shots for the table'],
    ['Setiap kali kamu menolak minum bersama teman-temanmu, kamu wajib membayarkan ongkos taksi pulang semua orang di meja', 'Every drinking night, if you stay sober you must pay for everyone else’s ride home'],
  ],
  [
    3,
    ['Tunjukkan isi catatan pribadi atau Notes di HP-mu yang paling memalukan selama 60 detik kepada teman di depanmu', 'Show the most embarrassing personal note in your phone’s Notes app for 60 seconds to the person across from you'],
    ['Tunjukkan 3 pesan DM paling agresif atau paling menyedihkan yang pernah kamu kirim ke gebetan yang menolakmu', 'Show the 3 thirstiest or most desperate DMs you ever sent to a crush who rejected you'],
  ],
  [
    3,
    ['Teman bisnismu meminta memalsukan kuitansi pengeluaran demi menggelembungkan tagihan ke klien sebesar 15 juta', 'Your business partner friend asks you to fake receipts to overcharge a client by $1,000'],
    ['Menolak permintaan teman bisnis untuk memalsukan kuitansi, tapi dia mengancam membatalkan kerja sama dan menarik modalnya', 'Refuse a business friend’s request to fake receipts, so they threaten to cancel the partnership and pull all capital'],
  ],
  [
    3,
    ['Kamu harus memilih satu mantan dari teman di meja ini untuk kamu ajak kencan malam ini dengan restu palsu dari temanmu', 'Pick one ex of someone at this table to take on a date tonight with their forced fake blessing'],
    ['Kamu harus menelepon mantanmu sendiri pakai speaker aktif dan bilang kamu masih menyimpan foto mesranya', 'Call your own ex on speakerphone right now and tell them you still keep their spicy photos'],
  ],
  [
    3,
    ['Saat liburan di pantai, temanmu yang mabuk mengencingi tas ransel dan baju bersihmu di kamar hotel saat semua orang tertidur', 'On a beach trip, your drunk friend pees all over your backpack and clean clothes in the hotel room'],
    ['Saat liburan di pantai, temanmu mencuri uang tunai 1 juta dari dompetmu lalu menyalahkan petugas kebersihan hotel', 'On a beach trip, your friend steals $65 cash from your wallet and blames the hotel housekeeper'],
  ],
  [
    3,
    ['Jika ada teman yang menggosipkanmu di belakang, semua teman lain diwajibkan merekam dan mengirimkannya langsung ke HP-mu', 'Whenever any friend talks trash behind your back, everyone else must record it and send it straight to you'],
    ['Jika ada teman yang memujimu di depan, kamu langsung tahu isi pikiran jujur mereka yang sebenarnya membencimu', 'Whenever any friend compliments your face, you instantly hear their real hateful thoughts about you'],
  ],
  [
    3,
    ['Buka aplikasi perbankanmu sekarang dan tunjukkan saldo rekeningmu yang sebenarnya ke seluruh meja tanpa menutupi angka', 'Open your banking app right now and show your exact checking balance to the entire table'],
    ['Buka aplikasi ojek atau belanja online dan bacakan total pengeluaranmu bulan ini keras-keras di depan semua orang', 'Open your shopping or delivery app and read your total spending this month out loud to everyone'],
  ],
  [
    3,
    ['Temanmu meminta tolong kamu berpura-pura jadi pacarnya di depan orang tuanya selama 3 hari liburan keluarga', 'Friend begs you to pose as their partner in front of their strict parents for a 3-day family trip'],
    ['Temanmu meminta tolong kamu jadi alibi palsu ke istrinya agar dia bisa menginap di hotel dengan selingkuhannya', 'Friend begs you to be their fake alibi to their spouse so they can spend the weekend in a hotel with an affair'],
  ],
  [
    3,
    ['Kamu wajib mengakui di meja ini pernah mencuri barang atau uang milik salah satu teman, meski nilainya kecil', 'Confess to this table something you once stole from a friend, even if it was small cash or an item'],
    ['Kamu wajib mengakui di meja ini pernah sengaja menyebarkan rumor palsu tentang salah satu teman karena iri', 'Confess to this table a fake rumor you once intentionally spread about a friend out of pure envy'],
  ],
  [
    3,
    ['Setiap kali kamu kalah main game malam ini, semua teman di meja boleh mengirim 1 foto acak dari galerimu ke Story Instagram-mu', 'Every round you lose tonight, the table picks 1 random photo from your gallery to post on your Instagram Story'],
    ['Setiap kali kamu kalah main game malam ini, kamu harus melepas 1 potong pakaian sampai tersisa pakaian dalam', 'Every round you lose tonight, you must strip off 1 piece of clothing until only underwear remains'],
  ],
  [
    3,
    ['Teman sekamarmu membawa pasangan barunya berhubungan seks di kasurmu saat kamu sedang kuliah atau bekerja', 'Your roommate has loud sex with their new partner on your bed while you are out at class or work'],
    ['Teman sekamarmu merekam suara desahanmu dari balik dinding tipis lalu memutarnya di grup tongkrongan sebagai bahan lelucon', 'Your roommate records you moaning through the thin wall and plays the audio in the group chat'],
  ],

  // === INTENSITY 4 (13 cards) ===
  [
    4,
    ['Kamu dapat modal usaha 500 juta dari investor, tapi dengan syarat kamu harus menendang sahabatmu yang merintis dari nol', 'Get $30,000 in startup funding, on the strict condition that you fire your co-founder best friend'],
    ['Kamu mempertahankan sahabatmu di perusahaan, tapi investor mundur dan kalian berdua terlilit utang vendor 200 juta', 'Keep your best friend as co-founder, but the investor walks and you both owe vendors $12,000'],
  ],
  [
    4,
    ['Saat liburan ke luar negeri, temanmu menyembunyikan narkoba di dalam kopermu tanpa sepengetahuanmu agar lolos pemeriksaan', 'On an overseas trip, your friend hides illegal drugs inside your suitcase without telling you to pass customs'],
    ['Saat liburan ke luar negeri, temanmu memakai paspor dan kartu kreditmu di kasino sampai limit jebol 80 juta lalu kabur', 'On an overseas trip, your friend maxes out $5,000 on your credit card at a casino and flies home early'],
  ],
  [
    4,
    ['Kamu tidur dengan mantan terindah sahabatmu semalam setelah kalian berdua mabuk berat di pesta ulang tahun teman lain', 'Sleep with your best friend’s unforgettable ex after getting blackout drunk at another friend’s birthday'],
    ['Sahabatmu tidur dengan pasangan resmimu di ruang tamu rumahmu sendiri saat kamu tertidur di kamar sebelah', 'Your best friend sleeps with your current partner in your own living room while you sleep next door'],
  ],
  [
    4,
    ['Jika kamu berani jujur sekarang tentang aib terbesar salah satu teman di meja ini, seluruh utangmu ke grup dianggap lunas', 'Expose the darkest secret of one person at this table right now, and every cent you owe the group is erased'],
    ['Menjaga rapat rahasia memalukan satu teman di meja ini, tapi kamu wajib menanggung semua tagihan nongkrong selama 6 bulan', 'Keep one table friend’s darkest secret safe, but you must pay the group’s entire hangout tab for 6 months'],
  ],
  [
    4,
    ['Teman terdekatmu ketahuan merekam video telanjangmu diam-diam lewat kamera tersembunyi di kamar mandi saat kamu menginap', 'Catch your closest friend secretly filming you naked with a hidden bathroom camera during a sleepover'],
    ['Teman terdekatmu ketahuan menjual foto dan video pribadimu dari HP yang pernah dipinjamnya ke grup Telegram berbayar', 'Catch your closest friend selling private nudes stolen from your phone to a paid Telegram channel'],
  ],
  [
    4,
    ['Pilih satu teman di meja ini dan bacakan chat paling kasar di mana kamu pernah menghina fisik atau keluarganya di grup lain', 'Pick one friend at this table and read out loud the cruelest text where you mocked their body or family'],
    ['Biarkan semua teman di meja ini membaca semua chat di mana kamu membicarakan keburukan mereka satu per satu selama setahun terakhir', 'Let everyone at this table read every text where you trashed each of them over the past year'],
  ],
  [
    4,
    ['Kamu menemukan fakta bahwa teman dekatmu adalah pelaku penipuan yang membuat ayahmu sendiri kehilangan uang pensiun', 'Discover your close friend ran the scam that wiped out your own father’s entire retirement savings'],
    ['Kamu menemukan fakta bahwa ayahmu sendiri yang menipu orang tua sahabatmu sampai keluarga sahabatmu bangkrut dan terusir', 'Discover your own father scammed your best friend’s parents into bankruptcy and eviction'],
  ],
  [
    4,
    ['Temanmu meminta tolong membuang tes kehamilan positif ke tempat sampah umum agar pacarnya yang juga temanmu tidak tahu', 'Friend begs you to hide her positive pregnancy test so her boyfriend, who is also your friend, never finds out'],
    ['Temanmu memaksamu menemaninya aborsi ilegal di klinik gelap tanpa memberi tahu suaminya yang sebenarnya sahabat baikmu', 'Friend forces you to drive her to an illegal back-alley abortion without telling her husband, your best friend'],
  ],
  [
    4,
    ['Setiap kali salah satu temanmu berbuat curang dalam bisnis, kamu mendapat 20% uang hasil curangnya tapi namamu terikat di akta hukum', 'Every time your friend commits business fraud, you get a 20% cut, but your name is forged on the legal deed'],
    ['Menolak uang hasil curang teman bisnis dan melaporkannya, tapi dia membocorkan seluruh aib pribadimu ke kantor dan keluarga', 'Turn down a business friend’s illegal cash and report them, so they leak your explicit secrets to your boss and family'],
  ],
  [
    4,
    ['Saat semua teman mabuk di vila terpencil, kamu sadar satu temanmu membawa orang di bawah umur ke kamarnya dan mengunci pintu', 'At a remote villa party, realize your friend locked an underage person inside their bedroom while drunk'],
    ['Saat semua teman mabuk di vila terpencil, kamu melihat dua temanmu memaksa seorang tamu yang pingsan untuk difoto telanjang', 'At a remote villa party, catch two friends stripping an unconscious guest to take humiliating photos'],
  ],
  [
    4,
    ['Kamu harus memutuskan sekarang di meja ini: blokir 1 teman yang paling sering meminjam uang dan tak pernah bayar selama 5 tahun', 'Decide at this table right now to block the one friend who owes everyone money and never pays for 5 years'],
    ['Dilarang memblokir siapa pun di grup, tapi wajib menalangi seluruh utang seorang teman penunggak malam ini juga di meja', 'Never block anyone in the circle, and pay off one deadbeat friend’s entire unpaid tab at this table tonight'],
  ],
  [
    4,
    ['Sahabatmu menyebarkan rumor bahwa kamu mengidap penyakit menular seksual agar gebetan yang kalian incar berdua menjauhimu', 'Best friend spreads a lie that you have an STI so the crush you both want stays away from you'],
    ['Sahabatmu menyebarkan tangkapan layar chat mesramu ke orang tua gebetanmu sehingga kamu dicap murahan dan diblokir', 'Best friend leaks your explicit sexts to your crush’s parents, getting you shamed and blocked'],
  ],
  [
    4,
    ['Setiap kali kamu menolong temanmu keluar dari penjara atau utang, kamu kehilangan 1 tahun dari sisa usia hidupmu sendiri', 'Every time you bail your friend out of jail or debt, 1 full year is permanently shaved off your own lifespan'],
    ['Kamu membiarkan temanmu dipenjara 5 tahun sendirian meski kamu punya uang tunai yang cukup untuk membebaskannya hari ini', 'Let your friend rot in prison for 5 years even though you have the exact cash to bail them out today'],
  ],

  // === INTENSITY 5 (13 cards) ===
  [
    5,
    ['Kamu harus memberi tahu seluruh meja malam ini siapa satu teman yang diam-diam pernah mencoba merayu pasanganmu di kamar hotel', 'Name out loud at this table tonight which friend secretly tried to seduce your partner in a hotel room'],
    ['Kamu harus mengakui malam ini bahwa kamu sendiri pernah mengirim foto telanjangmu ke pasangan salah satu teman di meja ini', 'Confess to this table tonight that you once sent your own nudes to the partner of someone sitting here'],
  ],
  [
    5,
    ['Sahabatmu membocorkan tangkapan layar grup chat kalian yang berisi ejekan kasar terhadap bos kalian demi menyelamatkan dirinya dari PHK', 'Your best friend leaks screenshots of your group chat mocking your boss just to save themselves from a layoff'],
    ['Kamu lebih dulu mengirim rekaman suara sahabatmu yang menghina klien besar ke HRD agar kontrak kerjamu sendiri diperpanjang', 'You preemptively send HR a voice note of your friend insulting a top client so your own contract gets renewed'],
  ],
  [
    5,
    ['Pilih satu teman di meja ini untuk menerima warisan 5 miliar dari orang asing, tapi seluruh sisa meja harus jatuh miskin dan bangkrut besok', 'Pick one friend at this table to inherit $300,000, while everyone else at this table goes bankrupt tomorrow'],
    ['Semua orang di meja ini tetap aman secara finansial, tapi kamu sendiri kehilangan seluruh aset dan rumahmu malam ini juga', 'Keep everyone else’s finances safe, while your own bank account and home are wiped out tonight'],
  ],
  [
    5,
    ['Kamu tahu sahabat dekatmu diam-diam menjual data pribadi pelanggan perusahaan kalian ke broker gelap, tapi dia memegang bukti plagiarisme skripsimu', 'Know your close friend secretly sells company customer data to dark brokers, while they hold proof of your thesis plagiarism'],
    ['Melaporkan teman yang menjual data kantor sampai izinnya dicabut, lalu dia mengirim bukti plagiarismemu ke rektor kampus', 'Report a friend selling customer data so their license is revoked, and they email your thesis plagiarism proof to the dean'],
  ],
  [
    5,
    ['Jika ada satu teman di meja ini yang harus mengorbankan satu ginjalnya malam ini agar kamu hidup, tunjuk wajahnya sekarang', 'If one friend at this table had to donate a kidney tonight so you survive, point at them right now'],
    ['Kamu menolak menerima organ siapa pun dan memilih mati dalam 48 jam sambil menatap semua temanmu menangis di samping ranjang', 'Refuse everyone’s organ and die in 48 hours while watching all your friends cry around your hospital bed'],
  ],
  [
    5,
    ['Teman bisnismu tertangkap korupsi dana bantuan bencana 2 miliar dan memalsukan tanda tanganmu sebagai penanggung jawab utama', 'Your business partner steals $120,000 in disaster relief funds and forges your signature as the sole owner'],
    ['Membocorkan rekening rahasia teman bisnismu yang korupsi agar namamu bersih, tapi keluarganya kehilangan tempat tinggal', 'Hand a corrupt business partner’s secret accounts to prosecutors to clear your name, leaving their toddlers homeless'],
  ],
  [
    5,
    ['Di sebuah kecelakaan kapal, kamu hanya bisa menarik satu orang ke sekoci: sahabat sejatimu sejak kecil atau pasangan yang sedang hamil', 'In a sinking boat, you can only pull one person into the raft: your childhood best friend or your pregnant partner'],
    ['Menyerahkan kursimu sendiri di sekoci darurat agar sahabat dan pasanganmu selamat, sementara kamu tenggelam di laut gelap', 'Give up your own spot in a sinking ship’s lifeboat so your friend and partner live while you drown in freezing water'],
  ],
  [
    5,
    ['Kamu menemukan folder berisi ribuan foto anak-anak di bawah umur di laptop sahabat terbaikmu saat memperbaiki Wi-Fi-nya', 'Find a folder of thousands of underage abuse images on your best friend’s laptop while fixing their Wi-Fi'],
    ['Menghancurkan laptop sahabat berisi bukti kejahatan berat dan tidak melapor karena takut balas dendam keluarganya', 'Destroy a friend’s laptop holding proof of a severe crime and stay silent fearing their family’s retaliation'],
  ],
  [
    5,
    ['Seluruh teman di meja ini dipaksa menuliskan 1 nama teman yang paling pantas dikeluarkan dari lingkaran kalian dan langsung diumumkan sekarang', 'Everyone at this table must write down 1 friend to kick out of the group permanently and read the votes aloud'],
    ['Sukarela mundur dari grup dan memblokir semua teman di meja ini malam ini demi membatalkan voting pengusiran', 'Voluntarily quit the group and block everyone at this table tonight just to stop an expulsion vote'],
  ],
  [
    5,
    ['Sahabatmu memohon kamu menghapus seluruh catatan transaksi kripto ilegal senilai Rp1,5 miliar di server kantor sebelum tim audit pajak datang besok', 'Your friend begs you to wipe $100,000 in illegal crypto ledger logs from the office server before tax auditors arrive tomorrow'],
    ['Menyerahkan log transaksi kripto ilegal sahabatmu ke auditor pajak hingga dia bangkrut total dan didenda tiga kali lipat', 'Hand server access exposing a friend’s illegal crypto logs to tax auditors, bankrupting them with triple penalties'],
  ],
  [
    5,
    ['Setiap aib perselingkuhan, utang, dan pengkhianatan yang pernah kamu ceritakan ke sahabatmu terbit di koran nasional besok pagi dengan nama lengkapmu', 'Every confession of cheating, fraud, and betrayal you told your best friend prints in tomorrow’s national paper with your full name'],
    ['Setiap aib perselingkuhan dan pengkhianatan yang pernah sahabatmu ceritakan padamu bocor besok pagi dan seluruh kota tahu kamulah pembocornya', 'Every confession of cheating and betrayal your best friend told you leaks tomorrow morning and the whole city knows you snitched'],
  ],
  [
    5,
    ['Kamu dipaksa memilih: bongkar ke seluruh tamu resepsi bahwa sahabatmu menipu ratusan juta dari bisnis patungan kalian, atau relakan uangmu hangus selamanya', 'Choose at their wedding reception: expose that your friend scammed $40,000 from your joint business, or write off the loss forever'],
    ['Tetap tersenyum jadi pengiring pengantin sahabat yang menipu uangmu, lalu besoknya menyita aset usahanya lewat pengadilan', 'Smile as best man for a friend who scammed your cash, then seize all their business assets through court next morning'],
  ],
  [
    5,
    ['Kamu berbohong di pengadilan bahwa temanmu berada bersamamu saat pembunuhan terjadi demi menyelamatkannya dari hukuman mati', 'Lie under oath in court that your friend was with you during a murder to save them from the death penalty'],
    ['Bersaksi jujur di sidang pembunuhan bahwa temanmu tidak bersamamu malam kejadian, lalu menyaksikan eksekusi matinya setahun kemudian', 'Testify truthfully in a murder trial that your friend lacks an alibi and watch their execution one year later'],
  ],
];

export const gunFriendsPart2 = packSimple('gtyh-frd', ['friends'], rows, 71);
