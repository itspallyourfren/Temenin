import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // === INTENSITY 1 (14 cards) ===
  [
    1,
    ['Temanmu selalu telat 1 jam setiap janjian, tapi selalu mentraktir makanmu penuh', 'Your friend is 1 hour late to every hangout, but pays for your entire meal'],
    ['Temanmu selalu tepat waktu, tapi pura-pura lupa dompet dan selalu minta ditalangi', 'Your friend is always on time, but pretends to forget their wallet and owes you'],
  ],
  [
    1,
    ['Nongkrong di kafe bising berbau knalpot, tapi kopi dan makanannya juara', 'Hang out at a loud cafe smelling of exhaust, but the coffee and food are amazing'],
    ['Nongkrong di kafe tenang ber-AC dingin, tapi semua menunya hambar dan kemahalan', 'Hang out at a quiet cold cafe, but every overpriced drink tastes like tap water'],
  ],
  [
    1,
    ['Punya sahabat yang selalu mengkritik penampilanmu di depan umum tanpa filter', 'Have a best friend who critiques your outfit and face out loud with zero filter'],
    ['Punya sahabat yang selalu memuji berlebihan di depanmu, tapi menggunjingmu di belakang', 'Have a best friend who flatters you to your face, but roasts you behind your back'],
  ],
  [
    1,
    ['Liburan grup 4 hari tanpa jadwal sama sekali sehingga kalian nyasar dan kelaparan tiap sore', '4-day group trip with zero itinerary so you get lost and starve every evening'],
    ['Liburan grup 4 hari dengan jadwal ketat per 15 menit yang wajib dipatuhi atau kena denda 100 ribu', '4-day group trip scheduled in 15-minute blocks with a $7 fine for every delay'],
  ],
  [
    1,
    ['Semua pesanmu di grup chat teman wajib pakai voice note minimal 30 detik', 'Every message you send in the group chat must be a 30-second voice note'],
    ['Semua pesanmu di grup chat teman cuma boleh pakai stiker dan dilarang mengetik huruf', 'Every message you send in the group chat can only be stickers with zero text'],
  ],
  [
    1,
    ['Makan bareng 6 teman tapi semua wajib pesan 1 menu yang sama pilihan orang paling pelit', 'Group dinner for 6 where everyone must order the cheapest dish picked by the stingiest friend'],
    ['Makan bareng 6 teman tapi kamu dilarang pesan makanan favorit dan cuma boleh pesan sisaan', 'Group dinner for 6 where you are banned from your favorite dish and only eat leftovers'],
  ],
  [
    1,
    ['Karaoke lagu galau jam 2 siang di ruang kaca transparan yang dilihat orang lewat', 'Sing heartbreak karaoke at 2 PM inside a glass booth facing a crowded mall'],
    ['Main monopoli maraton sampai jam 4 pagi tanpa boleh tidur sebelum ada yang bangkrut', 'Play marathon Monopoly until 4 AM with zero sleep allowed until someone goes bankrupt'],
  ],
  [
    1,
    ['Punya teman yang selalu membocorkan ending film 5 menit sebelum kalian masuk bioskop', 'Have a friend who spoils the movie ending 5 minutes before you walk into the theater'],
    ['Punya teman yang wajib foto 40 kali dari berbagai sudut sebelum siapa pun boleh menyentuh makanan', 'Have a friend who demands 40 food photos before anyone is allowed to take a bite'],
  ],
  [
    1,
    ['Selalu kebagian duduk di kursi tengah paling sempit setiap kali road trip 5 jam', 'Always stuck in the cramped middle back seat on every 5-hour road trip'],
    ['Selalu kebagian mencuci tumpukan piring berminyak setiap kali nongkrong di rumah teman', 'Always stuck scrubbing the greasy dish pile after every house hangout'],
  ],
  [
    1,
    ['Nongkrong di warung tenda pinggir selokan jam 11 malam ditemani nyamuk dan tikus lewat', 'Hang out at an 11 PM street stall next to an open gutter with mosquitoes and rats'],
    ['Nongkrong di rooftop kafe mewah, tapi harga segelas air mineralnya setara gaji harianmu', 'Hang out at a luxury rooftop bar where one glass of water costs a full day of wages'],
  ],
  [
    1,
    ['Punya teman yang selalu nyanyi fals dengan suara cempreng tepat di telingamu tiap naik mobil', 'Have a friend who belts off-key high notes two inches from your ear on every drive'],
    ['Punya teman yang selalu memotong kalimatmu di depan orang lain untuk mengoreksi tata bahasamu', 'Have a friend who interrupts you mid-sentence in public to correct your grammar'],
  ],
  [
    1,
    ['Main game co-op tapi temanmu sengaja menembakmu terus sampai kalah di level terakhir', 'Play co-op games where your friend keeps friendly-firing you right at the final boss'],
    ['Main game adu cepat lawan teman sombong yang selalu merekam kekalahanmu untuk status WA', 'Play competitive games against a cocky friend who posts every loss on their story'],
  ],
  [
    1,
    ['Berbagi 1 porsi kecil kentang goreng dengan 6 teman yang kelaparan dan rebutan saus', 'Share one small basket of fries among 6 starving friends fighting over ketchup'],
    ['Pesan makananmu sendiri yang mahal, tapi langsung dicomot habis setengahnya oleh 5 teman sebelum kamu makan', 'Order your own pricey meal, then 5 friends grab half of it before your first bite'],
  ],
  [
    1,
    ['Nongkrong 4 jam cuma boleh minum air hangat tawar di ruangan ber-AC 16 derajat', 'Hang out for 4 hours drinking only lukewarm plain water in a freezing 16°C room'],
    ['Nongkrong 4 jam tanpa minuman sama sekali setelah makan keripik super asin dan pedas', 'Hang out for 4 hours with zero drinks allowed right after eating extra-salty spicy chips'],
  ],

  // === INTENSITY 2 (14 cards) ===
  [
    2,
    ['Sahabatmu pacaran diam-diam dengan mantanmu 2 minggu setelah kalian putus', 'Your best friend secretly dates your ex 2 weeks after your breakup'],
    ['Sahabatmu memusuhi pasanganmu sampai menolak datang ke semua acaramu selama dia ada', 'Your best friend hates your partner and boycotts every event if they attend'],
  ],
  [
    2,
    ['Dapat transferan 10 juta dari teman, tapi dilarang bertemu atau membalas chat siapa pun 3 bulan', 'Get $600 from a friend, but you are banned from meeting or texting anyone for 3 months'],
    ['Boleh nongkrong tiap hari, tapi setiap tagihan makan grup selalu kamu yang bayar 2 kali lipat', 'Hang out freely every day, but you must pay double your share on every group bill'],
  ],
  [
    2,
    ['Salah kirim foto aib telanjang dada dan mabuk ke grup WhatsApp keluarga besarmu', 'Accidentally send a shirtless drunk photo of yourself to your extended family WhatsApp group'],
    ['Salah kirim rekaman suara menggunjing bos atau dosen ke grup WhatsApp kantor atau kampus', 'Accidentally send a voice note mocking your boss or professor to the work or class group'],
  ],
  [
    2,
    ['Temanmu pinjam uang 2 juta dan pura-pura lupa setiap ditagih sambil pamer beli barang baru', 'Friend borrows $150 and dodges repayment while posting new luxury hauls online'],
    ['Temanmu tidak pernah pinjam uang, tapi selalu menghitung patungan sampai selisih seribu rupiah dan menagihnya tiap hari', 'Friend never borrows money, but tracks every single cent of a split bill and bills you daily'],
  ],
  [
    2,
    ['Kehilangan seluruh foto dan video kenangan 5 tahun terakhir di HP-mu tanpa cadangan', 'Lose every photo and video from the last 5 years on your phone with zero backup'],
    ['Kehilangan seluruh riwayat chat WhatsApp dengan semua teman dan keluarga selamanya', 'Lose your entire WhatsApp chat history with every friend and relative forever'],
  ],
  [
    2,
    ['Ketahuan screenshot chat rahasia teman lalu salah kirim gambarnya langsung ke orang yang digosipkan', 'Caught screenshotting a friend’s secret chat and accidentally sending it straight to them'],
    ['Ketahuan mengejek suara dan gaya pacar teman saat mic Discord atau teleponmu masih menyala', 'Caught mocking a friend’s partner on a call while your mic was unmuted the whole time'],
  ],
  [
    2,
    ['Selalu jadi orang terakhir yang dikasih tahu gosip penting setelah seluruh tongkrongan bahas seminggu', 'Always be the last person to hear major group news a full week after everyone else'],
    ['Selalu dituduh sebagai penyebar gosip setiap kali ada rahasia tongkrongan yang bocor keluar', 'Always get blamed as the snitch every single time a group secret leaks out'],
  ],
  [
    2,
    ['Temanmu datang ke pesta ulang tahunmu membawa 5 orang asing mabuk yang langsung mengacak-acak kulkas', 'Friend crashes your birthday party with 5 drunk strangers who raid your fridge'],
    ['Temanmu datang sendirian, tapi langsung muntah di karpet kamarmu lalu tidur sampai besok siang', 'Friend shows up alone, pukes on your bedroom rug, and sleeps until noon'],
  ],
  [
    2,
    ['Setiap kali foto grup diunggah ke Instagram, matamu selalu merem atau wajahmu buram seperti hantu', 'In every group photo posted online, your eyes are half-shut or your face looks blurry'],
    ['Kamu selalu dipaksa jadi tukang foto dan tidak pernah ada di satu pun foto kenangan liburan', 'You are forced to be the cameraman and never appear in a single vacation photo'],
  ],
  [
    2,
    ['Punya teman yang selalu pamer gaji dan barang mewah secara halus setiap 10 menit nongkrong', 'Have a friend who humblebrags about their salary and luxury gear every 10 minutes'],
    ['Punya teman yang selalu mengeluh soal hidup, utang, dan mantan tanpa henti selama 4 jam penuh', 'Have a friend who complains nonstop about life, debt, and their ex for 4 straight hours'],
  ],
  [
    2,
    ['Tersesat di kota asing jam 1 pagi bersama 3 teman dengan baterai HP semua 0% tanpa uang tunai', 'Lost in an unfamiliar city at 1 AM with 3 friends, 0% battery, and zero cash'],
    ['Tersesat sendirian di hutan jam 1 pagi dengan baterai HP 100%, tapi sinyal mati total sampai pagi', 'Lost alone in the woods at 1 AM with 100% battery, but zero signal until sunrise'],
  ],
  [
    2,
    ['Temanmu menamai anjingnya dengan nama lengkapmu dan memakinya tiap anjing itu buang air sembarangan', 'Your friend names their dog your full name and yells at it every time it poops indoors'],
    ['Temanmu menjadikan foto wajah jelekmu saat tidur ngiler sebagai stiker wajib di 5 grup besar', 'Your friend turns a photo of you drooling asleep into a sticker used across 5 big chats'],
  ],
  [
    2,
    ['Berangkat liburan bareng ke luar kota, tapi kopermu tertinggal sehingga 4 hari cuma pakai baju yang menempel', 'Arrive on an out-of-town trip without your suitcase, wearing the same clothes for 4 days'],
    ['Berangkat liburan bareng jauh-jauh, tapi ternyata temanmu lupa memesan hotel dan semua penginapan penuh', 'Arrive at a packed destination only to learn your friend forgot to book any hotel rooms'],
  ],
  [
    2,
    ['Temanmu memesan steak dan koktail termahal lalu memaksa patungan dibagi rata dengan air putihmu', 'Friend orders the priciest steak and cocktails, then demands an even split with your water'],
    ['Temanmu selalu memeriksa struk makanmu baris demi baris lalu menagih selisih Rp500 di depan kasir', 'Friend audits your receipt line by line and demands 5 cents back in front of the cashier'],
  ],

  // === INTENSITY 3 (14 cards) ===
  [
    3,
    ['Kamu tahu rahasia memalukan sahabatmu soal kebiasaan joroknya, tapi harus pura-pura tidak tahu seumur hidup', 'You know your best friend’s gross secret habit, but must pretend you know nothing for life'],
    ['Semua teman di meja ini tahu satu kebiasaan jorokmu di kamar mandi dan menertawakannya tiap nongkrong', 'Everyone at this table knows your grossest bathroom habit and jokes about it weekly'],
  ],
  [
    3,
    ['Harus tinggal sekamar 1 tahun dengan teman yang tidak pernah mencuci piring dan bau kakinya menyengat', 'Share a bedroom for 1 year with a friend who never washes dishes and has awful foot odor'],
    ['Harus tinggal sekamar 1 tahun dengan teman yang memarahi dan mendendamu tiap ada setetes air di wastafel', 'Share a bedroom for 1 year with a neat-freak who fines you for a single water drop'],
  ],
  [
    3,
    ['Selalu jadi sopir sadar yang mengantar 5 teman mabuk pulang sampai jam 4 pagi setiap akhir pekan', 'Always be the sober driver hauling 5 puking drunk friends home at 4 AM every weekend'],
    ['Selalu jadi bendahara yang harus menagih utang patungan 5 teman yang selalu mengabaikan chatmu', 'Always be the treasurer chasing 5 broke friends who leave your payment texts on read'],
  ],
  [
    3,
    ['Sahabat terbaikmu pindah permanen ke benua lain dan kalian hanya bisa video call setahun sekali', 'Your best friend moves permanently to another continent and you only video-call once a year'],
    ['Kamu yang pindah ke kota asing sendirian dan harus mencari teman dari nol di usia sekarang', 'You move alone to a foreign city and must build a brand-new friend circle from zero'],
  ],
  [
    3,
    ['Pinjamkan mobilmu ke teman yang baru bisa nyetir, lalu mobil itu lecet parah dan dia tidak punya uang ganti', 'Lend your car to a rookie driver friend who dents the door and has zero money to fix it'],
    ['Pinjamkan HP-mu dalam keadaan tidak terkunci selama 1 jam penuh untuk digeledah semua teman di meja ini', 'Hand your unlocked phone to the whole table for 1 full hour to browse everything'],
  ],
  [
    3,
    ['Membela temanmu yang jelas-jelas menghina pelayan restoran di depan umum sampai kamu ikut dicap sombong', 'Defend your friend in public after they insult a waiter, making everyone hate you too'],
    ['Menegur temanmu keras-keras di depan pelayan dan pengunjung lain sampai dia menangis dan pulang duluan', 'Call out your friend loudly in front of the whole restaurant until they cry and walk out'],
  ],
  [
    3,
    ['Mengaku jujur ke temanmu bahwa masakan buatannya terasa seperti karet dan bikin sakit perut', 'Tell a friend straight to their face that their homemade cooking tastes awful and upsets your stomach'],
    ['Menghabiskan masakan tidak enak buatan temanmu dan memujinya tiap Minggu malam selama 2 tahun', 'Force down your friend’s terrible cooking and praise it every Sunday night for 2 years'],
  ],
  [
    3,
    ['Berikan HP-mu ke teman sebelah kanan untuk membalas 1 chat penting dari bos atau gebetanmu sesukanya', 'Hand your phone to the friend on your right to reply however they want to your boss or crush'],
    ['Bacakan 5 chat terakhir dan 5 riwayat pencarian Google terakhirmu keras-keras di depan meja ini', 'Read your last 5 sent texts and last 5 Google searches out loud to this entire table'],
  ],
  [
    3,
    ['Tunjuk dan sebutkan nama teman paling tidak berguna di meja ini beserta 1 alasannya sekarang juga', 'Point at and name the most unreliable friend at this table and give one blunt reason right now'],
    ['Akui kebiasaan paling menyebalkanmu sendiri yang bikin semua temanmu sebenarnya malas mengajakmu pergi', 'Confess your own worst habit that secretly makes your friends dread inviting you out'],
  ],
  [
    3,
    ['Biarkan 1 teman di meja ini membuka seluruh riwayat browser incognito dan DM Instagram-mu selama 10 menit', 'Let 1 friend at this table inspect your full browser history and Instagram DMs for 10 minutes'],
    ['Biarkan seluruh meja ini menggulir folder screenshot dan foto tersembunyi di galerimu selama 5 menit', 'Let the whole table scroll through your screenshots and hidden album for 5 minutes'],
  ],
  [
    3,
    ['Mengetahui temanmu selingkuh dari pasangannya yang juga sahabatmu, lalu kamu diancam kalau buka mulut', 'Find out your friend is cheating on their partner who is also your friend, and they threaten you'],
    ['Dituduh bersekongkol menutupi perselingkuhan sahabatmu padahal tidak tahu apa-apa, lalu diblokir oleh kedua belah pihak', 'Get accused of covering up a friend’s affair you knew nothing about, then get blocked by both sides'],
  ],
  [
    3,
    ['Bilang jujur ke sahabatmu bahwa ide bisnis kopinya pasti bangkrut dan membuang tabungan orang tuanya', 'Tell your best friend honestly that their cafe idea will fail and burn their parents’ savings'],
    ['Ikut bekerja gratis 20 jam seminggu selama 3 bulan untuk bisnis temanmu meski kamu yakin bakal rugi total', 'Work 20 unpaid hours a week for 3 months on your friend’s doomed business'],
  ],
  [
    3,
    ['Pinjamkan jaket kesayanganmu ke teman yang ceroboh sampai robek dan terkena noda oli permanen', 'Lend your favorite jacket to a clumsy friend who rips the sleeve and stains it with motor oil'],
    ['Titipkan kucing atau tanaman kesayanganmu ke teman pelupa sampai hampir mati kelaparan saat kamu pulang', 'Leave your cat or prized plant with a forgetful friend who nearly starves it while you are away'],
  ],
  [
    3,
    ['Menginap seminggu di kamar teman yang AC-nya mati total saat cuaca 36 derajat dan nyamuk masuk lewat jendela', 'Sleep 1 week in a friend’s 36°C room with broken AC and mosquitoes swarming the window'],
    ['Menginap seminggu di rumah teman yang 5 anjingnya menjilati wajahmu dan kencing di sepatumu tiap pagi', 'Sleep 1 week at a friend’s house where 5 dogs lick your face and pee in your shoes every morning'],
  ],

  // === INTENSITY 4 (14 cards) ===
  [
    4,
    ['Lindungi rahasia perselingkuhan sahabatmu dengan berbohong di depan pasanganmu sendiri sampai hubunganmu retak', 'Protect your best friend’s cheating secret by lying to your own partner until your relationship cracks'],
    ['Bongkar rahasia sahabatmu demi jujur ke pasanganmu, tapi sahabatmu langsung memutus hubungan selamanya', 'Expose your best friend’s secret to stay honest with your partner, losing your best friend forever'],
  ],
  [
    4,
    ['Sahabatmu berbohong besar soal kondisi kesehatan atau keuangan keluargamu demi melindungi perasaanmu', 'Your best friend tells a huge lie about a crisis to spare your feelings, delaying your help'],
    ['Sahabatmu menghajar mentalmu dengan kebenaran paling kejam soal dirimu tepat saat kamu sedang depresi berat', 'Your best friend drops the cruelest truth about your flaws right while you are severely depressed'],
  ],
  [
    4,
    ['Pertemanan 10 tahunmu mati pelan-pelan dalam keheningan sampai kalian canggung berpapasan di jalan', 'Your 10-year friendship dies silently until you avoid eye contact when crossing paths in public'],
    ['Pertemanan 10 tahunmu meledak dalam satu pertengkaran brutal di kafe yang bikin kalian saling blokir selamanya', 'Your 10-year friendship explodes in a screaming match at a cafe ending in permanent blocks'],
  ],
  [
    4,
    ['Menjadi saksi pernikahan sahabatmu padahal kamu tahu semalam dia baru tidur dengan orang lain di hotel', 'Stand as best man or bridesmaid knowing your friend slept with someone else at a hotel last night'],
    ['Mengirim bukti foto perselingkuhan ke mempelai satu lagi 2 jam sebelum akad atau pemberkatan dimulai', 'Send photo proof of the cheating to their fiancé 2 hours before the wedding ceremony starts'],
  ],
  [
    4,
    ['Bekerja satu tim proyek bernilai 200 juta dengan teman pemalas yang menumpahkan seluruh beban kerja padamu', 'Work a high-stakes $12,000 project with a lazy friend who dumps 100% of the workload on you'],
    ['Bersaing langsung memperebutkan 1 kursi promosi atau beasiswa melawan sahabat terdekatmu yang sama-sama butuh uang', 'Compete head-to-head for one job spot or scholarship against your equally broke best friend'],
  ],
  [
    4,
    ['Memaksakan diri bertahan di lingkaran pertemanan sepihak yang hanya menghubungimu saat butuh pinjaman uang', 'Stay in a one-sided friend group that only texts you when they need money or a favor'],
    ['Memutus kontak seluruh lingkaran pertemanan lamamu hari ini dan menghabiskan akhir pekan sendirian selama setahun', 'Cut off your entire old friend circle today and spend every weekend alone for a full year'],
  ],
  [
    4,
    ['Sahabatmu mencuri ide proyek besarmu, mempresentasikannya ke klien, lalu mendapat bonus 50 juta sendirian', 'Your friend steals your big pitch, presents it to the client, and pockets the entire $3,000 bonus'],
    ['Gagal dapat proyek klien besar bareng sahabatmu karena saling menjegal di rapat, lalu kalian berdua dipecat', 'Both you and your friend lose a huge client and get fired after sabotaging each other during the pitch'],
  ],
  [
    4,
    ['Menghadapi langsung teman yang menjelekkan tubuh dan keluargamu di grup lain meski dia menangis minta maaf', 'Confront a friend who mocked your body and family in another chat even though they beg for mercy'],
    ['Menelan diam-diam hinaan teman yang menjelekkan fisikmu di grup lain dan tetap pura-pura tersenyum saat ia memelukmu', 'Swallow a friend’s behind-your-back insults silently and fake a smile every time they hug you at hangouts'],
  ],
  [
    4,
    ['Menghapus seluruh kontak di HP-mu malam ini dan memulai semua relasi sosial dari angka nol', 'Wipe every single contact from your phone tonight and start every social connection from zero'],
    ['Setiap kontak di HP-mu otomatis mendapat notifikasi suara keras tiap kali kamu membuka chat mereka lalu mengabaikannya', 'Every contact gets a loud alert whenever you open their message and choose not to reply'],
  ],
  [
    4,
    ['Mengorbankan seluruh akhir pekan dan tabunganmu selama 6 bulan demi membantu teman bangkit dari kecanduan judi', 'Drain your weekends and savings for 6 months helping a friend recover from gambling addiction'],
    ['Menolak membantu teman pecandu judi demi kesehatan mentalmu, lalu melihatnya tidur di jalanan bulan depan', 'Turn down a gambling-addict friend for your own sanity, then watch them end up homeless next month'],
  ],
  [
    4,
    ['Temanmu meminjam nama KTP-mu untuk pinjol lalu kabur ganti nomor sampai penagih utang datang ke rumah orang tuamu', 'Friend uses your ID for an illegal loan and ghosts, sending debt collectors to your parents’ house'],
    ['Kamu melaporkan sahabatmu ke polisi atas pemalsuan identitas sampai dia dipenjara dan keluarganya membencimu', 'Report your best friend to the police for identity fraud, sending them to jail while their family hates you'],
  ],
  [
    4,
    ['Ketahuan oleh seluruh tongkrongan pernah tidur dengan mantan pacar salah satu teman di meja ini tanpa bilang-bilang', 'Get exposed to the whole group for secretly hooking up with a friend’s ex at this table'],
    ['Harus jujur mengaku di meja ini kalau kamu pernah diam-diam mengincar pasangan salah satu sahabatmu sendiri', 'Confess to this table right now that you secretly crushed on one of your best friend’s partners'],
  ],
  [
    4,
    ['Menjaga rahasia bahwa temanmu menabrak lari motor orang saat mabuk, tapi kamu ikut dihantui rasa bersalah tiap hari', 'Hide the fact that your drunk friend did a hit-and-run, living with crushing guilt every day'],
    ['Menyerahkan rekaman dashcam mobilmu ke polisi sehingga temanmu masuk penjara 3 tahun dan menuduhmu pengkhianat', 'Hand your dashcam footage to the police, putting your friend in jail for 3 years as they call you a rat'],
  ],
  [
    4,
    ['Teman bisnismu menggelapkan kas perusahaan patungan kalian sebesar 100 juta dan kamu yang harus menanggung utang ke vendor', 'Your friend embezzles $6,000 from your joint business, leaving you to pay angry vendors alone'],
    ['Membongkar penggelapan kas teman bisnismu ke investor sampai perusahaan patungan kalian tutup dan namamu hancur', 'Report your business partner’s embezzlement to investors, shutting down your joint firm and ruining your name'],
  ],

  // === INTENSITY 5 (14 cards) ===
  [
    5,
    ['Menjadi orang paling kaya raya di lingkaranmu, tapi tidak punya satu pun teman yang bisa dihubungi jam 2 pagi saat menangis', 'Become the richest person in your circle, with zero friends you can call at 2 AM when breaking down'],
    ['Hidup pas-pasan dengan utang menumpuk setiap akhir bulan, tapi punya 3 sahabat yang rela mendonorkan ginjalnya untukmu', 'Live paycheck to paycheck in debt, yet have 3 ride-or-die friends who would give you a kidney'],
  ],
  [
    5,
    ['Membongkar aib kriminal satu teman dekat ke publik demi menyelamatkan 4 teman lain dari jebakan hukumnya', 'Expose one close friend’s criminal scheme to save 4 other friends from getting indicted'],
    ['Memilih diam atas kasus kriminal sahabat lama sehingga 4 teman lain ikut terseret penjara demi menjaga kesetiaan', 'Stay silent over a childhood friend’s crime and let 4 other friends get dragged to prison out of loyalty'],
  ],
  [
    5,
    ['Memutus seluruh temanmu sekarang karena beracun, dengan janji baru bertemu sahabat sejati 5 tahun lagi', 'Cut off every toxic friend today, enduring 5 years of total loneliness before meeting real ones'],
    ['Tetap bersama lingkaranmu sekarang seumur hidup meski tahu mereka semua membicarakan kejelekanmu tiap kamu pulang duluan', 'Keep your current circle for life knowing they trash-talk you the second you leave early'],
  ],
  [
    5,
    ['Selalu jadi tempat sampah emosi semua temanmu sampai kamu depresi, tapi tak satu pun mau dengar saat kamu sekarat butuh bantuan', 'Be everyone’s unpaid therapist until you break, with nobody answering when you are drowning'],
    ['Punya teman yang selalu mendengarkan curhatmu, tapi mereka selalu merekam dan menyebarkan ceritamu sebagai bahan gosip', 'Have a friend who always listens to your trauma, then spreads it as gossip behind your back'],
  ],
  [
    5,
    ['Mengetahui tanggal pasti kapan seluruh grup pertemananmu bubar dan saling membenci karena perebutan uang warisan atau bisnis', 'Know the exact date your friend group will shatter and hate each other over money'],
    ['Tidak tahu kapan grup pertemananmu bubar, sampai suatu malam sadar grup chat kalian sudah sepi 3 tahun tanpa satu pesan', 'Never know when your circle fades, until one night you see the group chat has been dead for 3 straight years'],
  ],
  [
    5,
    ['Membayar biaya rumah sakit orang tuamu dengan uang hasil memeras rahasia perselingkuhan sahabat terdekatmu sendiri', 'Pay your parent’s hospital bill by blackmailing your closest friend over their secret affair'],
    ['Membiarkan orang tuamu ditolak rumah sakit karena menolak menyentuh uang haram dari rahasia sahabatmu', 'Let your parent get turned away by the hospital rather than blackmail your best friend'],
  ],
  [
    5,
    ['Membongkar bukti bahwa sahabatmu mencuri kode sumber startup kalian dan menjualnya ke kompetitor seharga Rp3 miliar sebelum peluncuran', 'Expose proof that your best friend stole your startup’s source code and sold it to a rival for $200,000 before launch'],
    ['Menutup mulut saat sahabatmu mencuri kode startup kalian demi saham 25% di perusahaan barunya, meski 2 co-founder bangkrut', 'Keep quiet about a friend stealing your startup code for a 25% stake in their new firm while 2 co-founders go broke'],
  ],
  [
    5,
    ['Menyerahkan rekaman CCTV kantor yang membuktikan sahabatmu menggelapkan dana kas Rp800 juta, membuatnya dipecat tidak hormat dan disita asetnya', 'Hand over office CCTV proving your best friend embezzled $50,000, getting them fired in disgrace with all assets seized'],
    ['Menghapus rekaman CCTV penggelapan sahabatmu dan menandatangani audit palsu sebagai atasan sehingga kamu menanggung ganti rugi', 'Wipe CCTV of your friend’s embezzlement and sign a fake audit as manager, leaving you personally liable for every cent'],
  ],
  [
    5,
    ['Menghancurkan karier dan pernikahan sahabatmu dengan menyerahkan bukti pelecehan yang dilakukannya di tempat kerja', 'Destroy your best friend’s career and marriage by handing over proof of their workplace harassment'],
    ['Membakar bukti pelecehan kerja sahabatmu demi menjaga keluarganya utuh, meski korbannya terus diteror dan keluar kerja', 'Destroy proof of a friend’s workplace harassment to keep their family intact while the victim is pushed out of their job'],
  ],
  [
    5,
    ['Dipaksa memilih satu teman di meja ini untuk dihapus dari ingatanmu dan ingatan semua orang selamanya demi menyelamatkan sisanya', 'Erase one friend at this table from everyone’s memory forever so the rest of you survive'],
    ['Membiarkan seluruh meja ini lupa pernah mengenal satu sama lain besok pagi dan kembali menjadi orang asing total', 'Let this entire table forget knowing each other tomorrow morning and become total strangers'],
  ],
  [
    5,
    ['Menjadi saksi kunci yang menjebloskan sahabat sejak SMP ke penjara 10 tahun karena kasus penipuan investasi bodong', 'Testify against your childhood friend, putting them in prison for 10 years for investment fraud'],
    ['Menjadi terdakwa pengganti dan masuk penjara 2 tahun menggantikan sahabatmu karena uang suap keluarganya', 'Take the fall and serve 2 years in prison for your friend in exchange for their family’s hush money'],
  ],
  [
    5,
    ['Membiarkan seluruh rahasia aib seksualmu terbaca keras-keras di pemakamanmu sendiri di depan keluarga besar dan teman', 'Have every explicit sexual secret of yours read out loud at your own funeral to family and friends'],
    ['Memaksa sahabat terdekatmu menanggung malu dan membacakan seluruh dosa besarmu di depan umum saat kamu masih hidup', 'Force your best friend to read all your worst sins out loud in public while you are still alive'],
  ],
  [
    5,
    ['Menghadiri rapat direksi dan mempresentasikan ide proyek bernilai Rp2 miliar milik sahabatmu sebagai hasil kerjamu sendiri karena dia sedang di luar kota', 'Present your best friend’s $130,000 project pitch to the board as your own work while they are stuck out of town'],
    ['Membela hak cipta sahabatmu di depan direksi dan melepas peluang promosi, lalu bulan depan dia tetap memecatmu', 'Defend your friend’s project credit to the board and give up a promotion, only for them to fire you next month'],
  ],
  [
    5,
    ['Membayar utang pinjol ilegal Rp350 juta milik sahabatmu dengan seluruh dana DP rumahmu agar dia tidak diteror penagih utang di kantornya', 'Pay off your friend’s $23,000 illegal loan-shark debt using your entire house down payment so collectors stop harassing them'],
    ['Menolak menalangi utang pinjol sahabat dengan DP rumahmu, lalu namamu dan fotomu dipasang penagih di grup kantor sebagai penjamin', 'Refuse to cover a friend’s loan-shark debt with your down payment, so collectors blast your name as guarantor at work'],
  ],
];

export const gunFriendsPart1 = packSimple('gtyh-frd', ['friends'], rows, 1);
