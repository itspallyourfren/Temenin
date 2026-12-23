import { packSimple } from '../pack';

export const gunRandomPart2 = packSimple(
  'gtyh-rnd',
  ['random'],
  [
    // Intensity 1 (13 cards)
    [
      1,
      ['Setiap kali kamu minum air dingin, alismu langsung terangkat tinggi selama 15 detik', 'Every time you drink cold water, your eyebrows shoot up high for 15 seconds'],
      ['Setiap kali kamu makan buah asam, telingamu berubah merah menyala selama 10 menit', 'Every time you eat sour fruit, your ears turn bright red for 10 minutes'],
    ],
    [
      1,
      ['Semua kaus kaki milikmu selalu beda warna kiri dan kanan meski kamu baru membelinya sepasang', 'Every pair of socks you own mismatches left and right even straight out of the package'],
      ['Semua kancing bajumu selalu lepas satu secara acak tepat sebelum kamu masuk ruang rapat', 'One button on your shirt always pops off right before you walk into any meeting'],
    ],
    [
      1,
      ['Setiap kali kamu masuk minimarket, kasir selalu menawarimu promo pulsa selama 2 menit penuh', 'Every time you enter a mini-mart, the cashier pitches phone credit promos for 2 full minutes'],
      ['Setiap kali kamu pesan kopi di kafe, namamu di gelas selalu dieja salah dengan cara memalukan', 'Every time you order coffee, your name on the cup is misspelled in an embarrassing way'],
    ],
    [
      1,
      ['Bisa langsung ingat di mana kamu menaruh kunci dan dompet, tapi sering lupa di mana memarkir motor', 'Always remember where your keys and wallet are, but always forget where you parked'],
      ['Selalu ingat di mana memarkir kendaraan, tapi butuh 15 menit mencari kacamata atau HP tiap pagi', 'Always remember your parking spot, but spend 15 minutes hunting for your phone every morning'],
    ],
    [
      1,
      ['Setiap kali kamu tertawa terbahak-bahak, kamu otomatis menutupinya dengan tepuk tangan tiga kali', 'Every time you laugh out loud, you automatically clap your hands three times'],
      ['Setiap kali kamu kaget kecil, kamu otomatis melompat mundur dua langkah sambil berdeham keras', 'Every time you get mildly startled, you hop back two steps while clearing your throat loudly'],
    ],
    [
      1,
      ['Kasurmu selalu terasa hangat seperti baru dijemur meski AC kamar disetel 16 derajat', 'Your mattress always feels warm like fresh sunlight even with your AC set to 16 degrees'],
      ['Bantalmu selalu dingin membeku di kedua sisi, tapi selimutmu selalu terlalu pendek menutup kaki', 'Your pillow stays icy cold on both sides, but your blanket is always too short for your feet'],
    ],
    [
      1,
      ['Semua notifikasi HP-mu berbunyi seperti suara tetesan air keran yang tidak pernah mati', 'Every phone notification sounds like a dripping faucet that never shuts off'],
      ['Layar HP-mu otomatis meredup hingga 10% setiap kali kamu membukanya di luar ruangan siang hari', 'Your phone screen auto-dims to 10% brightness whenever you unlock it outdoors in daylight'],
    ],
    [
      1,
      ['Selalu mendapat kursi dekat jendela di kereta atau pesawat, tapi sandaran kursinya tidak bisa direbahkan', 'Always get a window seat on trains and flights, but the backrest never reclines'],
      ['Selalu mendapat kursi lorong dengan ruang kaki ekstra, tapi wajib berdiri tiap kali penumpang sebelah ke toilet', 'Always get an aisle seat with extra legroom, but must stand up every time neighbors use the restroom'],
    ],
    [
      1,
      ['Nasi goreng buatanmu selalu seenak restoran bintang lima, tapi kamu tidak bisa memasak telur mata sapi tanpa hancur', 'Your fried rice tastes five-star, but you ruin every sunny-side-up egg you try to fry'],
      ['Steak buatanmu selalu matang sempurna, tapi setiap kali memasak nasi hasilnya selalu lembek jadi bubur', 'Your steaks turn out medium-rare perfection, but every batch of rice you cook turns into mush'],
    ],
    [
      1,
      ['Setiap kali kamu mengetik pesan "Oke", koreksi otomatis mengubahnya menjadi "Siap Komandan!"', 'Every time you type "Okay", autocorrect changes it to "Copy that, Commander!"'],
      ['Setiap kali kamu mengirim emoji jempol, otomatis terkirim tiga kali berturut-turut sebagai stiker raksasa', 'Every time you send a thumbs-up emoji, it sends three giant stickers in a row'],
    ],
    [
      1,
      ['Kulit telapak tanganmu selalu berkeringat dingin saat bersalaman dengan orang baru', 'Your palms always break into cold sweat whenever shaking hands with someone new'],
      ['Suaramu selalu tiba-tiba serak seperti baru bangun tidur saat baru mulai presentasi', 'Your voice always cracks like waking up from a nap right as you start any presentation'],
    ],
    [
      1,
      ['Bisa meniup balon karet raksasa dalam satu tarikan napas tanpa pusing', 'Inflate giant party balloons in a single breath without ever getting dizzy'],
      ['Bisa membuka tutup botol selai dan toples kaca seketat apa pun hanya dengan dua jari', 'Twist open any jammed jar lid using only two fingers effortlessly'],
    ],
    [
      1,
      ['Setiap kali kamu melangkah di trotoar, tali sepatumu terlepas tepat setiap 500 meter', 'Every 500 meters you walk on a sidewalk, your shoelaces untie themselves'],
      ['Setiap kali kamu memakai payung saat hujan, angin selalu membalikkan rangka payungnya ke atas', 'Every time you open an umbrella in rain, a gust flips the canopy inside out'],
    ],

    // Intensity 2 (13 cards)
    [
      2,
      ['Mendapat diskon 50% di semua restoran, tapi pelayan selalu membawakan menu yang salah satu tingkat lebih pedas', 'Get 50% off at every restaurant, but servers always bring your dish one spice level hotter'],
      ['Mendapat gratis ongkir seumur hidup untuk belanja online, tapi paket selalu datang terlambat 5 hari', 'Get free shipping forever on all online orders, but every package arrives 5 days late'],
    ],
    [
      2,
      ['Bisa menahan napas di dalam air selama 4 menit penuh, tapi rambutmu bau kaporit selama 3 hari setelah berenang', 'Hold your breath underwater for 4 full minutes, but your hair smells like chlorine for 3 days'],
      ['Bisa lari 10 kilometer tanpa ngos-ngosan, tapi setiap selesai lari betismu kram selama 15 menit', 'Run 10 kilometers without getting winded, but your calves cramp for 15 minutes afterward'],
    ],
    [
      2,
      ['Setiap kali kamu menonton video lucu, kamu wajib ikut tertawa persis dengan nada video itu', 'Every time you watch a funny clip, you mimic the exact laugh in the video'],
      ['Setiap kali seseorang di dekatmu menguap, kamu ikut menguap 5 kali berturut-turut tanpa henti', 'Every time someone near you yawns, you yawn 5 times in a row uncontrollably'],
    ],
    [
      2,
      ['Semua foto selfie yang kamu ambil otomatis memakai filter wajah kucing yang tidak bisa dihapus', 'Every selfie you take permanently applies a cat-ears filter that cannot be removed'],
      ['Semua rekaman suaramu di pesan suara terdengar satu oktaf lebih tinggi seperti suara anak kecil', 'Every voice note you send pitches your voice one octave higher like a child'],
    ],
    [
      2,
      ['Bisa memahami isi hati tanaman hias yang kehausan, tapi mereka selalu mengeluh berisik tiap tengah malam', 'Hear houseplants when they are thirsty, but they complain loudly every midnight'],
      ['Bisa melihat jejak kaki orang yang lewat dalam 10 menit terakhir, tapi membuat matamu perih jika di mal ramai', 'See glowing footprints from the last 10 minutes, but crowded malls make your eyes sting'],
    ],
    [
      2,
      ['Tidak pernah terkena macet di jalan tol seumur hidup, tapi AC mobilmu selalu rusak saat cuaca di atas 32 derajat', 'Never hit highway traffic again, but your car AC fails whenever heat tops 32 degrees'],
      ['Selalu dapat tempat duduk di kereta komuter jam sibuk, tapi penumpang di sebelahmu selalu menyenderkan kepala ke bahumu', 'Always get a rush-hour commuter train seat, but the stranger beside you naps on your shoulder'],
    ],
    [
      2,
      ['Setiap kali kamu membeli kopi mahal, cangkirnya selalu tumpah sedikit membasahi celanamu', 'Every time you buy overpriced coffee, a splash always spills onto your pants'],
      ['Setiap kali kamu makan bakso atau soto, kuahnya selalu memercik tepat ke bagian depan bajumu', 'Every time you eat soup noodles, broth always splashes straight onto the front of your shirt'],
    ],
    [
      2,
      ['Punya daya ingat fotografis untuk nomor telepon dan pelat nomor, tapi selalu lupa tanggal ulang tahun keluarga', 'Have photographic memory for phone numbers and license plates, but forget family birthdays'],
      ['Selalu ingat wajah dan nama setiap guru SD hingga kuliah, tapi sering lupa sudah mandi atau belum hari ini', 'Remember every teacher name and face since grade school, but forget if you showered today'],
    ],
    [
      2,
      ['Dapat bonus uang tunai Rp500 ribu setiap kali kamu berhasil tidur sebelum pukul 21.00 selama sebulan', 'Get a $35 cash bonus every time you sleep before 9 PM for a full month'],
      ['Dapat bonus uang tunai Rp500 ribu setiap kali kamu jalan kaki 10.000 langkah tanpa memakai HP sama sekali', 'Get a $35 cash bonus every time you hit 10,000 steps without touching your phone'],
    ],
    [
      2,
      ['Setiap kali kamu berbohong kecil soal alasan telat, hidungmu berkedut cepat selama 10 detik', 'Every time you tell a small excuse for being late, your nose twitches rapidly for 10 seconds'],
      ['Setiap kali kamu memuji orang secara terpaksa, ujung bibirmu langsung bergetar terlihat jelas', 'Every time you give a forced compliment, the corner of your mouth visibly trembles'],
    ],
    [
      2,
      ['Kulkasmu otomatis terisi sayuran segar setiap Senin pagi, tapi semua cokelat dan es krim di dalamnya langsung cair', 'Your fridge auto-stocks fresh veggies every Monday, but any chocolate or ice cream melts inside'],
      ['Oven dan kompromu memasak 2 kali lebih cepat, tapi setiap masakan wajib dimakan habis dalam 30 menit atau basi', 'Your stove cooks twice as fast, but every dish spoils completely if not eaten within 30 minutes'],
    ],
    [
      2,
      ['Setiap kali kamu menginjak rem mendadak di jalan, klakson kendaraanmu berbunyi memainkan lagu anak-anak', 'Every time you brake hard in traffic, your horn plays a cheerful nursery rhyme'],
      ['Setiap kali kamu menyalakan lampu sein, layar dasbor langsung menampilkan iklan suara 15 detik', 'Every time you use your turn signal, your dashboard blasts a 15-second audio ad'],
    ],
    [
      2,
      ['Bisa mendeteksi makanan basi hanya dengan menciumnya dari jarak 2 meter', 'Detect spoiled food instantly just by smelling it from 2 meters away'],
      ['Bisa langsung tahu apakah buah semangka dan durian di pasar manis atau hambar tanpa membukanya', 'Know instantly if any watermelon or durian is sweet or bland without cutting it open'],
    ],

    // Intensity 3 (13 cards)
    [
      3,
      ['Dapat gaji tambahan Rp10 juta per bulan, tapi setiap hari wajib berteriak "SELAMAT PAGI!" di lobi kantor', 'Earn $650 extra monthly, but you must yell "GOOD MORNING!" in the office lobby daily'],
      ['Dapat potongan pajak penghasilan 0% seumur hidup, tapi semua slip gajimu wajib ditempel di papan pengumuman RT', 'Pay 0% income tax for life, but your monthly paystubs are posted on the neighborhood bulletin board'],
    ],
    [
      3,
      ['Bisa menghentikan waktu selama 5 menit saat ujian atau wawancara kerja, tapi setelahnya kamu mimisan deras', 'Freeze time for 5 minutes during exams or interviews, but suffer a heavy nosebleed afterward'],
      ['Bisa memutar balik waktu 1 menit setiap kali salah bicara, tapi setiap pemakaian mengurangi 1 jam tidurmu malam itu', 'Rewind 1 minute whenever you misspeak, but each rewind steals 1 hour of your sleep that night'],
    ],
    [
      3,
      ['Semua aplikasi pesan di HP-mu otomatis menampilkan status "Sedang mengetik..." meski kamu hanya membaca chat', 'Every messaging app shows "Typing..." whenever you merely read someone message'],
      ['Semua pesan yang kamu baca otomatis membalas "Sudah dibaca ya" secara terbuka tanpa bisa dimatikan', 'Every message you open auto-replies "Read!" publicly with zero way to disable read receipts'],
    ],
    [
      3,
      ['Tubuhmu tidak pernah mengeluarkan bau badan atau keringat lagi, tapi suhu kulitmu selalu dingin seperti mayat', 'Your body never sweats or smells again, but your skin stays as cold as a corpse to the touch'],
      ['Tubuhmu selalu hangat nyaman dipeluk saat hujan, tapi kamu mengeluarkan bau bawang putih setiap kali gugup', 'Your body stays cozy and warm to hug, but you smell strongly of raw garlic whenever nervous'],
    ],
    [
      3,
      ['Setiap kali kamu makan daging, rasa nikmatnya berlipat tiga kali, tapi kamu langsung mengantuk berat selama 2 jam', 'Meat tastes 3x more delicious to you, but every bite triggers a 2-hour food coma'],
      ['Kamu tidak pernah merasa lelah setelah makan berat, tapi semua protein hewani terasa seperti kardus basah', 'Never feel sluggish after heavy meals, but all meat and fish taste like wet cardboard'],
    ],
    [
      3,
      ['Bisa menembus kemacetan dengan berjalan menembus tembok tipis, tapi pakaianmu tertinggal di sisi sebelahnya', 'Phase through thin walls to beat traffic, but your clothes stay behind on the other side'],
      ['Bisa melompat setinggi gedung 3 lantai sekali sehari, tapi pendaratanmu selalu membuat sepatu dan kaus kakimu robek', 'Leap three stories high once a day, but every landing shreds your shoes and socks'],
    ],
    [
      3,
      ['Setiap kali kamu menerima transfer uang di atas Rp1 juta, mantan pacarmu mendapat notifikasi nominalnya', 'Every time you receive a transfer over $70, your ex gets a push alert with the exact amount'],
      ['Setiap kali kamu membeli barang hobi di atas Rp500 ribu, ibumu langsung mendapat pesan WhatsApp berisi struknya', 'Every time you buy a hobby item over $35, your mom receives a WhatsApp copy of the receipt'],
    ],
    [
      3,
      ['Bisa mengulang mimpi indah yang sama setiap malam, tapi butuh waktu 2 jam menatap langit-langit sebelum bisa tertidur', 'Replay the same wonderful dream nightly, but stare at the ceiling for 2 hours before falling asleep'],
      ['Tertdur pulas dalam 1 menit setiap malam, tapi semua mimpimu berupa simulasi rapat kerja yang membosankan', 'Fall asleep in 1 minute nightly, but every dream is a boring three-hour work meeting simulation'],
    ],
    [
      3,
      ['Naik bus kota atau kereta gratis seumur hidup di seluruh dunia, tapi wajib berdiri di dekat pintu yang berangin', 'Ride buses and trains free worldwide for life, but always stand right by the drafty doors'],
      ['Naik taksi dan ojek online gratis seumur hidup, tapi pengemudinya selalu mengajakmu curhat masalah rumah tangga', 'Get free ride-hailing worldwide for life, but every driver vents intensely about their marriage'],
    ],
    [
      3,
      ['Setiap kali kamu mengkritik orang di belakangnya, suaramu otomatis terdengar lewat speaker HP orang yang kamu kritik', 'Every time you gossip behind someone back, your voice plays live through their phone speaker'],
      ['Setiap kali kamu memuji orang di depan umum, detak jantungmu tampil besar di layar terdekat sehingga ketahuan tulus atau tidak', 'Every time you praise someone publicly, your lie-detector heart rate flashes on nearby screens'],
    ],
    [
      3,
      ['Mendapat Rp50 juta setiap kali kamu berpuasa bicara total selama 7 hari penuh tanpa menulis pesan apa pun', 'Receive $3,300 every time you go completely mute for 7 days without typing a single text'],
      ['Mendapat Rp50 juta setiap kali kamu menginap sendirian di kabin hutan tanpa listrik dan HP selama 10 hari', 'Receive $3,300 every time you stay alone in a forest cabin with zero power or phone for 10 days'],
    ],
    [
      3,
      ['Bisa melihat masa lalu sebuah benda bekas hanya dengan menyentuhnya, tapi langsung muntah jika benda itu pernah dipakai kejahatan', 'See any used object history by touching it, but vomit instantly if it was used in a crime'],
      ['Bisa mendengar pikiran hewan liar di jalanan, tapi 90% isinya teriakan panik dan makian kasar ke manusia', 'Hear stray animals thoughts clearly, but 90% of it is panicked screaming and curses at humans'],
    ],
    [
      3,
      ['Semua akun media sosialmu terhapus permanen hari ini dan kamu dilarang bikin akun baru selama 5 tahun', 'All your social media accounts delete permanently today and you are banned from rejoining for 5 years'],
      ['Semua akun media sosialmu tetap aktif, tapi setiap foto yang pernah kamu like otomatis tampil di beranda publik', 'Keep all social accounts, but every post you ever liked displays on a public profile feed'],
    ],

    // Intensity 4 (13 cards)
    [
      4,
      ['Mendapat Rp2 miliar tunai hari ini, tapi setiap kali kamu menghabiskan Rp10 juta, satu ingatan masa kecilmu hilang permanen', 'Receive $130k cash today, but every $650 you spend permanently erases one childhood memory'],
      ['Mendapat gaji Rp80 juta per bulan seumur hidup, tapi kamu wajib menyerahkan 40%-nya ke orang yang paling kamu benci', 'Earn $5,200 monthly for life, but 40% is automatically wired to the person you despise most'],
    ],
    [
      4,
      ['Kamera HP semua orang di sekitarmu otomatis merekam wajahmu saat kamu sendirian di kamar tanpa kamu tahu kapan aktif', 'Phones around you randomly record your face when you are alone in your room without warning'],
      ['Seluruh lokasi GPS-mu 24 jam sehari bisa diakses publik di situs web yang memakai nama lengkapmu', 'Your live 24/7 GPS location is published on a public website indexed under your full name'],
    ],
    [
      4,
      ['Tidak pernah bisa merasakan lapar atau kenyang lagi sehingga harus menjadwalkan makan pakai alarm seperti minum obat', 'Never feel hunger or fullness again, forced to schedule every meal by alarm like medication'],
      ['Tidak pernah bisa merasakan kantuk lagi sehingga tubuhmu tetap terjaga 24 jam penuh sampai tiba-tiba pingsan tiap 4 hari', 'Never feel sleepy again, staying wide awake until you randomly collapse unconscious every 4 days'],
    ],
    [
      4,
      ['Bisa menghentikan penuaan wajah dan kulitmu di usia sekarang, tapi organ dalammu tetap menua 2 kali lebih cepat', 'Freeze your face and skin aging at your current age, while your internal organs age twice as fast'],
      ['Organ dalammu sehat awet muda sampai usia 95, tapi wajah dan rambutmu langsung terlihat seperti usia 80 tahun besok pagi', 'Keep youthful internal organs until 95, while your face and hair age to 80 overnight tomorrow'],
    ],
    [
      4,
      ['Setiap kali kamu naik transportasi umum, semua penumpang satu gerbong mendadak berdebat keras memihakmu atau memusuhimu', 'Every time you board transit, everyone in the car erupts into heated debate for or against you'],
      ['Setiap kali kamu berjalan sendirian di malam hari, semua lampu jalan dalam radius 20 meter mati mendadak selama 10 detik', 'Every time you walk alone at night, every streetlight within 20 meters blacks out for 10 seconds'],
    ],
    [
      4,
      ['Bisa menghapus satu utang bank atau pinjaman terbesar keluargamu, tapi nama baikmu di tempat kerja hancur karena fitnah', 'Erase your family largest bank debt instantly, but your workplace reputation is ruined by false rumors'],
      ['Mendapat promosi jabatan tertinggi di kantormu, tapi kamu wajib memecat sahabat terdekatmu di minggu pertama', 'Get promoted to top executive, but you must fire your closest friend during your first week'],
    ],
    [
      4,
      ['Setiap kali kamu mengucapkan kata "maaf" ke siapa pun, kamu wajib langsung mentransfer Rp250 ribu ke rekening lawan bicaramu', 'Every time you say "sorry" to someone, you must immediately wire $17 to their bank account'],
      ['Setiap kali kamu mengucapkan kata "terima kasih", kamu wajib langsung menceritakan satu kelemahan terbesar dirimu', 'Every time you say "thank you", you must immediately confess one of your biggest flaws'],
    ],
    [
      4,
      ['Bisa membaca isi chat pribadi pasanganmu tanpa ketahuan, tapi otomatis melupakan semua kata sandimu sendiri tiap kali membukanya', 'Read your partner private chats undetected, but forget all your own passwords each time you peek'],
      ['Pasanganmu bisa membaca seluruh isi HP-mu secara real-time dari HP-nya, sebagai gantinya kamu mendapat kejujuran mutlaknya', 'Your partner mirrors your entire phone screen in real time, in exchange for their absolute honesty'],
    ],
    [
      4,
      ['Lidahmu kebal rasa sakit panas dan pedas ekstrem, tapi semua minuman manis dan buah segar terasa seperti darah besi', 'Your tongue is immune to scalding heat and spice, but sweet drinks and fruit taste like metallic blood'],
      ['Indra perabamu sangat sensitif sampai bisa merasakan detak jantung orang lewat jabat tangan, tapi angin sepoi terasa seperti jarum', 'Your touch detects heartbeats through handshakes, but a mild breeze feels like needles on your skin'],
    ],
    [
      4,
      ['Punya kekuatan menyembuhkan luka fisik orang lain dengan sentuhan, tapi setiap luka itu berpindah ke tubuhmu selama 24 jam', 'Heal anyone physical wound by touching them, but the exact injury transfers to your body for 24 hours'],
      ['Punya kekuatan menyerap kesedihan mendalam orang lain agar mereka tenang, tapi kamu menangis tak terkendali selama 3 hari', 'Absorb anyone deep grief to calm them, but you sob uncontrollably for the next 3 days'],
    ],
    [
      4,
      ['Semua rekaman CCTV di kota tempat tinggalmu menghapus wajahmu otomatis, tapi semua pintu otomatis dan lift tidak mau mendeteksimu', 'City CCTV cameras blur your face automatically, but automatic doors and elevators never detect you'],
      ['Semua sistem pengenal wajah langsung membuka kunci untukmu, tapi satpam di mana pun selalu mengikutimu karena curiga', 'Every facial-recognition lock opens for you, but security guards everywhere tail you suspiciously'],
    ],
    [
      4,
      ['Menghabiskan 6 bulan terkurung di ruang putih sunyi dengan fasilitas lengkap tapi nol suara manusia untuk hadiah Rp3 miliar', 'Spend 6 months alone in a silent white room with full amenities and zero voices for $200k'],
      ['Menghabiskan 6 bulan tinggal di pasar malam paling bising di kota tanpa penutup telinga untuk hadiah Rp3 miliar', 'Spend 6 months living inside a noisy night market without earplugs for $200k'],
    ],
    [
      4,
      ['Setiap kali kamu menatap mata seseorang lebih dari 5 detik, mereka langsung tahu rahasia paling memalukanmu', 'Every time you hold eye contact past 5 seconds, they instantly learn your most shameful secret'],
      ['Setiap kali kamu memutus kontak mata saat berbicara, lawan bicaramu yakin 100% bahwa kamu sedang menipunya', 'Every time you break eye contact while speaking, the other person becomes 100% sure you are scamming them'],
    ],

    // Intensity 5 (13 cards)
    [
      5,
      ['Menerima Rp50 miliar hari ini, tapi tepat 10 tahun lagi seluruh ingatan tentang siapa dirimu dan keluargamu terhapus total', 'Receive $3.3M today, but in exactly 10 years all memories of your identity and family wipe clean'],
      ['Menolak seluruh kekayaan mendadak, tapi hidupmu dipastikan berakhir dalam kemiskinan di usia tua meski bekerja keras', 'Stay without windfalls, but your life is guaranteed to end in old-age poverty despite hard work'],
    ],
    [
      5,
      ['Bisa memutar balik waktu ke pagi hari sebelum kecelakaan orang tersayang, tapi kamu harus menggantikan posisinya di kecelakaan itu', 'Rewind time to the morning before a loved one fatal crash, but you must take their place inside it'],
      ['Terus mendengar suara almarhum orang tersayang memanggil namamu di kepala setiap malam selama 5 tahun tanpa bisa berhenti', 'Hear the voice of a late loved one calling your name inside your head every night for 5 years'],
    ],
    [
      5,
      ['Seluruh data pribadi, chat, foto, dan catatan medis hidupmu bocor ke publik besok pagi, tapi semua penyakit kronis keluargamu sembuh', 'All your private chats, photos, and medical files leak publicly tomorrow, curing your family chronic illnesses'],
      ['Menjaga seluruh privasimu aman terkunci rapat seumur hidup, tapi orang terdekatmu harus menanggung penyakitnya sendirian', 'Keep all your secrets locked tight forever, while your closest loved one battles their illness alone'],
    ],
    [
      5,
      ['Tubuhmu tidak pernah bisa sakit atau terluka seumur hidup, tapi kamu tidak bisa merasakan sentuhan hangat pelukan siapa pun lagi', 'Your body never falls ill or bleeds again, but your skin goes numb to every human hug and touch'],
      ['Merasakan setiap sentuhan dan kasih sayang dua kali lebih dalam, tapi setiap patah hati memicu sesak napas medis sungguhan', 'Feel every touch and affection twice as deeply, but every heartbreak triggers real medical suffocation'],
    ],
    [
      5,
      ['Setiap jam di seluruh dunia muncul angka hitung mundur kematianmu di cermin setiap kali kamu bercermin', 'Every mirror you look into displays an exact countdown timer to your own death'],
      ['Setiap kali kamu bersalaman dengan siapa pun, kamu melihat tanggal kematian mereka terukir jelas di dahi mereka', 'Every time you shake someone hand, you see their exact death date stamped across their forehead'],
    ],
    [
      5,
      ['Mengorbankan seluruh indra penglihatanmu hari ini demi mengembalikan ingatan orang tuamu yang sudah pikun berat', 'Sacrifice your eyesight permanently today to restore your elderly parent dementia-wiped memories'],
      ['Mempertahankan penglihatanmu utuh, tapi orang tuamu melupakan wajah dan namamu sepenuhnya mulai besok pagi', 'Keep your eyesight intact, while your parents forget your face and name completely starting tomorrow'],
    ],
    [
      5,
      ['Semua kebohongan yang pernah kamu ucapkan seumur hidup menjadi kenyataan dalam semalam, termasuk sumpah serapah saat marah', 'Every lie you ever told becomes literal reality overnight, including cruel things said in anger'],
      ['Semua kebenaran pahit yang pernah kamu sembunyikan otomatis tercetak di baliho jalan utama kota tempat tinggalmu', 'Every bitter truth you ever hid prints onto giant billboards along your city main highway'],
    ],
    [
      5,
      ['Bisa menghidupkan kembali satu orang yang sudah meninggal selama 24 jam untuk berpamitan, tapi memotong 15 tahun usiamu', 'Bring back one deceased loved one for 24 hours to say goodbye, at the cost of 15 years of your life'],
      ['Menjaga seluruh sisa usiamu utuh, tapi dilarang mengunjungi makam atau melihat foto satu mendiang terdekatmu selamanya', 'Keep your full lifespan intact, but you are forbidden from visiting one late loved one grave or viewing their photos ever again'],
    ],
    [
      5,
      ['Menjadi orang paling jujur yang ucapannya selalu menyembuhkan batin orang lain, tapi membuatmu dibenci seluruh keluarga besarmu', 'Speak truths that heal strangers souls, but make your entire extended family despise and disown you'],
      ['Menjadi penenang konflik keluarga yang dicintai semua orang, tapi harus menelan kebohongan dan penghinaan setiap hari', 'Be the beloved family peacemaker, while swallowing daily lies and quiet humiliation'],
    ],
    [
      5,
      ['Diberi pilihan menghapus rasa sakit fisik seluruh umat manusia, tapi seluruh rasa sakit itu menumpuk di tubuhmu selama 1 jam per minggu', 'Erase all human physical pain worldwide, but endure the combined agony yourself for 1 hour weekly'],
      ['Menghapus seluruh kemiskinan ekstrem di kotamu, tapi kamu wajib hidup di jalanan tanpa rumah selama 3 tahun penuh', 'End all extreme poverty in your city, but live homeless on the streets for 3 full years'],
    ],
    [
      5,
      ['Setiap kali kamu tidur nyenyak, kamu bangun di tubuh orang asing di negara berbeda selama 24 jam tanpa tahu bahasanya', 'Every deep sleep wakes you inside a stranger body in a random country for 24 hours without knowing the language'],
      ['Tetap di tubuhmu sendiri selamanya, tapi setiap malam kamu mengalami mimpi buruk realistis menjadi korban bencana sejarah', 'Stay in your own body forever, but endure hyper-real nightmares as a victim of historical disasters nightly'],
    ],
    [
      5,
      ['Memiliki tombol untuk menghapus seluruh internet di Bumi secara permanen demi menghentikan kejahatan siber', 'Hold a button that permanently erases the global internet to stop all cybercrime forever'],
      ['Membiarkan internet tetap berjalan, tapi seluruh sistem keuangan dunia wajib memakai satu mata uang yang dikendalikan satu AI anonim', 'Keep the internet alive, but all global money runs on one currency controlled by a single anonymous AI'],
    ],
    [
      5,
      ['Mengetahui siapa sahabatmu yang diam-diam akan mengkhianatimu 5 tahun lagi, tapi dilarang mengonfrontasinya sampai hari itu tiba', 'Know which close friend will betray you 5 years from now, forbidden from confronting them until it happens'],
      ['Tidak tahu sahabat mana yang akan mengkhianatimu, tapi kehilangan kemampuan memercayai siapa pun di atas level kenalan biasa selamanya', 'Never learn which friend will betray you, but lose the ability to trust anyone beyond casual acquaintances forever'],
    ],
  ],
  71,
);
