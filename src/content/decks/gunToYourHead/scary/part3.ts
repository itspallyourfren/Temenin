import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // === INTENSITY 1 (13 cards) ===
  [
    1,
    ['Duduk sendirian di teras rumah saat hujan deras dan melihat payung hitam terbuka sendiri di ujung jalan tanpa pemegang', 'Sit alone on your porch during a heavy rainstorm and watch a black umbrella pop open by itself down the street'],
    ['Berjalan melewati toko barang antik malam hari dan melihat semua manekin di etalase serentak memiringkan kepala ke arahmu', 'Walk past an antique shop at night and see every mannequin in the display window tilt its head toward you'],
  ],
  [
    1,
    ['Membuka aplikasi peta di HP saat malam dan melihat satu titik pin bertuliskan "Rumahku" muncul di tengah danau gelap', 'Open your phone map at night and see a single saved pin labeled "My House" sitting in the middle of a dark lake'],
    ['Melihat daftar perangkat Bluetooth terdekat di kamarmu menampilkan nama perangkat "Di Bawah Kasurmu" dengan sinyal penuh', 'Check nearby Bluetooth devices in your bedroom and see a device named "Under Your Bed" at full signal strength'],
  ],
  [
    1,
    ['Menginap di kamar hotel yang nomor kamarnya tidak ada di daftar tombol lift sehingga kamu harus naik lewat tangga darurat gelap', 'Stay in a hotel room whose number is missing from the elevator panel, forcing you to take the dark stairwell'],
    ['Menginap di penginapan tua yang resepsionisnya berpesan keras agar tidak menjawab apa pun jika ada yang mengetuk setelah jam 11 malam', 'Stay at an old inn where the clerk warns you never to answer if anyone knocks on your door after 11 PM'],
  ],
  [
    1,
    ['Merasakan kasur di sebelah kirimu sedikit hangat seperti baru saja ditiduri orang padahal kamu baru pulang dari kantor', 'Feel the left side of your bed still warm like someone just climbed out of it the moment you get home from work'],
    ['Menemukan cangkir kopi di meja dapur masih mengepulkan asap tipis padahal kamu belum menyentuh kompor sejak kemarin pagi', 'Find a mug of coffee steaming faintly on your kitchen counter even though you have not touched the stove since yesterday'],
  ],
  [
    1,
    ['Bermimpi sedang menonton dirimu sendiri tertidur dari sudut langit-langit kamar sementara lampu kamar berkedip pelan', 'Dream you are floating in the ceiling corner watching yourself sleep below while the bedroom bulb flickers slowly'],
    ['Bermimpi berteriak sekuat tenaga meminta tolong di ruang tamu tapi suaramu keluar hanya berupa bisikan parau tanpa gema', 'Dream you scream for help at the top of your lungs in your living room, but only a dry raspy whisper comes out'],
  ],
  [
    1,
    ['Mendengar bunyi lonceng sepeda tua berdering pelan di depan rumah setiap jam 02.30 dini hari meski pagar gang sudah digembok', 'Hear an old bicycle bell ring softly outside your house every morning at 2:30 AM even though the alley gate is locked'],
    ['Melihat lampu sensor gerak di garasi menyala-mati berulang kali setiap lima menit padahal tidak ada angin maupun hewan lewat', 'Watch your garage motion floodlight switch on and off every five minutes all night with zero wind or stray animals'],
  ],
  [
    1,
    ['Menyadari bayangan wajahmu di layar laptop yang mati terlihat sedikit lebih sedih dan muram daripada ekspresi wajah aslimu', 'Notice your reflection in a powered-off laptop screen looks noticeably sadder and older than your real expression'],
    ['Melihat pantulan matamu di kaca jendela kereta bawah tanah berkedip bergantian kiri dan kanan tidak bersamaan', 'See your eyes in a dark subway window reflection blink one at a time out of sync with each other'],
  ],
  [
    1,
    ['Menemukan buku catatan kosong di rumah barumu yang di halaman terakhirnya tertulis namamu diikuti ucapan "Selamat datang"', 'Find an empty notebook in your new rental whose very last page has your full name written next to "Welcome home"'],
    ['Menemukan ukiran tanggal hari ini di bagian bawah meja makan kayu yang baru saja kamu beli dari pasar barang bekas', 'Find today’s exact date freshly carved under the wooden dining table you just bought from a flea market'],
  ],
  [
    1,
    ['Menerima kartu pos tanpa prangko di kotak suratmu yang hanya bergambar ruang tamu rumahmu difoto saat kamu belum tinggal di sana', 'Find an unstamped postcard in your mailbox showing your living room years before you ever moved in'],
    ['Menemukan kaset rekaman tua berlabel namamu di kotak sumbangan barang bekas padahal kamu lahir di era digital', 'Spot an old cassette tape labeled with your full name in a thrift-store bin even though you grew up digital'],
  ],
  [
    1,
    ['Berjalan sendirian di jembatan penyeberangan tengah malam dan mencium bau asap dupa bakar yang sangat pekat tepat di tengah jembatan', 'Cross an empty pedestrian overpass at midnight and walk straight through a thick cloud of burning incense in the center'],
    ['Menunggu di dalam mobil di parkiran mal lantai paling bawah saat lampu padam selama 5 menit sebelum mesin bisa dinyalakan', 'Sit inside your car on the lowest mall basement floor as every overhead light cuts out for 5 full minutes'],
  ],
  [
    1,
    ['Melihat adikmu menunjuk sudut ruangan kosong sambil berkata "Orang tinggi itu tidak suka kalau kamu duduk di kursinya"', 'Watch your little sibling point at an empty corner and say "The tall man does not like when you sit in his chair"'],
    ['Mendengar tetangga sebelah rumah memarahi seseorang dengan suara keras setiap malam padahal ia tinggal seorang diri sejak istrinya wafat', 'Hear your elderly neighbor loudly scolding someone in their kitchen nightly even though they have lived alone for years'],
  ],
  [
    1,
    ['Merasakan sentuhan jari sedingin es di punggung tanganmu saat mencari sakelar lampu di lorong sempit yang gelap', 'Feel an ice-cold fingertip brush the back of your hand while reaching for the light switch in a narrow dark hall'],
    ['Mendengar suara tarikan napas panjang tepat dari bawah kursi kerjamu saat kamu begadang menyelesaikan tugas jam 1 pagi', 'Hear a slow deep inhale coming directly from beneath your desk chair while working late at 1 AM'],
  ],
  [
    1,
    ['Membeli lukisan pemandangan hutan tua lalu setiap minggu kamu merasa sosok kecil di kejauhan lukisan itu berdiri makin dekat ke depan kanvas', 'Buy an old forest landscape painting and notice each week the tiny distant figure stands noticeably closer to the front'],
    ['Membeli jam dinding kayu tua yang selalu berdentang 13 kali tepat pada pukul 00.00 meski mekanismenya sudah kamu bongkar', 'Buy an antique wooden wall clock that chimes 13 times every midnight even after you remove its chimes'],
  ],

  // === INTENSITY 2 (13 cards) ===
  [
    2,
    ['Menginap di kamar kos yang atap sengnya selalu terdengar seperti diinjak kaki berat berlari bolak-balik tiap jam 01.00 sampai 02.00', 'Stay in a boarding room where heavy bare feet sprint back and forth across your thin tin roof every night from 1 to 2 AM'],
    ['Menginap di kamar apartemen yang saluran air wastafelnya mengeluarkan suara gumaman lirih seperti orang mengobrol setiap kali keran dimatikan', 'Stay in an apartment where muffled voices murmur from the bathroom sink drain every time you shut off the faucet'],
  ],
  [
    2,
    ['Mengalami mimpi sadar di mana setiap jam dinding berputar mundur cepat dan kamu mendengar suara langkah berat menaiki tangga rumahmu', 'Have a vivid dream where every clock spins backward while heavy boots stomp slowly up your real wooden stairs'],
    ['Terbangun dari mimpi buruk tenggelam di danau lumpur dengan seprai kasurmu basah kuyup bau air rawa meski jendela tertutup rapat', 'Wake from a nightmare of drowning in swamp mud to find your bedsheets soaked and reeking of pond algae with windows shut'],
  ],
  [
    2,
    ['Mengambil foto ruang tengah saat listrik padam menggunakan lampu kilat dan di layar terlihat sosok kurus meringkuk di atas kulkas', 'Snap a flash photo of your dark kitchen during a blackout and see a gaunt pale figure crouched atop your fridge'],
    ['Merekam video pendek kucingmu bermain di lorong gelap dan di rekaman terlihat sepasang tangan pucat menjulur dari balik gorden', 'Film your cat playing in a dark hall and catch a pair of pale hands reaching slowly out from behind the curtain'],
  ],
  [
    2,
    ['Mendapat kenaikan gaji mendadak setelah menemukan jimat kertas di bawah mejamu, tapi setiap malam lampu kamarmu pecah satu per satu jika tidak berdoa', 'Get a sudden raise after finding a paper talisman under your desk, but a lightbulb shatters nightly unless you chant a prayer'],
    ['Menang undian besar setelah menendang batu sesajen di jalan, tapi setiap Jumat malam ban mobilmu kempes dan penuh bekas cakaran kuku', 'Win a big raffle after kicking a street offering, but every Friday night your car tires are slashed with deep claw marks'],
  ],
  [
    2,
    ['Berjalan melewati terowongan hutan pinus berkabut selama 1 jam sendirian saat kompas HP-mu terus berputar tak tentu arah', 'Hike alone through a foggy pine tunnel for 1 hour while your phone compass spins wildly without locking north'],
    ['Menunggu mobil derek di gedung parkir bertingkat yang sudah tutup jam 11 malam sambil mendengar suara pintu mobil dibanting di lantai atas', 'Wait for a tow truck in a closed parking garage at 11 PM while car doors slam loudly on the empty floor above'],
  ],
  [
    2,
    ['Merasakan kulit di sekitar tulang belikatmu selalu terasa panas menyengat setiap kali kamu melangkah masuk ke rumah ibadah mana pun', 'Feel the skin between your shoulder blades burn fiercely every single time you step inside any church or temple'],
    ['Menyadari seluruh cermin di rumahmu selalu berembun membentuk lingkaran tepat di depan wajahmu meski ruangan sedang kering dan ber-AC', 'Notice every mirror in your house fogs up in a tight circle around your face even in dry air-conditioned rooms'],
  ],
  [
    2,
    ['Melihat teman sekamarmu tersenyum lebar di cermin kamar mandi padahal saat kamu menoleh ke belakang, wajahnya sedang menunduk muram', 'See your roommate smiling wide in the bathroom mirror while turning around shows their real face looking down glumly'],
    ['Mendengar suara pasanganmu memanggil dari dapur saat ia sedang berbaring tertidur pulas tepat di sampingmu di atas kasur', 'Hear your partner calling you from the kitchen while watching them lie fast asleep right beside you in bed'],
  ],
  [
    2,
    ['Tinggal di rumah yang mengharuskan semua sandal menghadap keluar saat malam, jika tidak maka sandal itu penuh lumpur basah di pagi hari', 'Live in a house where slippers must face outward overnight, or you wake up to find them caked in cold river mud'],
    ['Tinggal di rumah yang melarangmu menyapu lantai setelah matahari terbenam, jika dilanggar suara sapu terdengar menyapu sendiri di ruang tamu', 'Live in a house where sweeping after sunset is forbidden, or an unseen broom sweeps violently across your living room at 2 AM'],
  ],
  [
    2,
    ['Menonton video siaran langsung dirimu sendiri di internet dari akun anonim yang ternyata direkam dari celah jendela kamar tidurmu', 'Stumble upon a live stream of yourself online recorded right now from outside your own bedroom window crack'],
    ['Menemukan folder tersembunyi di laptop bekas yang baru kamu beli berisi ratusan foto penghuni sebelumnya sedang tidur di kamar yang persis kamarmu', 'Find a hidden folder on your secondhand laptop filled with photos of the prior owner sleeping in your exact room'],
  ],
  [
    2,
    ['Mengalami kelumpuhan tidur singkat di siang bolong dan mendengar suara orang membuka kulkas lalu memakan sesuatu dengan lahap di dapurmu', 'Suffer brief daytime sleep paralysis and hear someone open your fridge and chew raw food loudly in your kitchen'],
    ['Terbangun di tengah malam karena merasa ada rambut panjang basah menyeret melintasi wajah dan lehermu sebelum menghilang ke kolong ranjang', 'Wake up at midnight as thick wet hair drags slowly across your face and neck before slipping under the bed'],
  ],
  [
    2,
    ['Menginap di desa terpencil yang semua warganya menutup jendela dengan papan kayu setiap jam 5 sore tanpa mau menjelaskan alasannya', 'Stay in a remote village where every resident boards up their windows at 5 PM sharp and refuses to explain why'],
    ['Tersesat di perkebunan tebu yang tingginya melebihi kepalamu saat magrib dan mendengar suara gemerisik batang tebu patah mengikuti langkahmu', 'Get lost in a tall sugarcane field at dusk as snapping stalks rustle steadily right behind your heels'],
  ],
  [
    2,
    ['Menemukan lima gigi susu manusia tersusun rapi di atas keset pintu kamarmu setiap kali hujan turun deras di malam hari', 'Find five human baby teeth arranged in a neat line on your bedroom doormat every time it storms heavily at night'],
    ['Menemukan helaian rambut putih sepanjang satu meter melilit gagang pintu kamar mandi dari dalam padahal kamu tinggal sendiri', 'Find a three-foot strand of white hair knotted tightly around your inside bathroom doorknob when living alone'],
  ],
  [
    2,
    ['Menerima paket tanpa nama pengirim berisi cermin saku tua yang selalu memantulkan ruangan gelap berapi di belakang bahumu', 'Receive an anonymous parcel containing a pocket mirror that always reflects a dark burning room behind your shoulder'],
    ['Memutar piringan hitam tua yang kamu temukan di loteng dan di tengah lagu terdengar suara perempuan berteriak minta pintunya dibuka', 'Play an old vinyl record found in your attic and hear a woman screaming to open the door halfway through track three'],
  ],

  // === INTENSITY 3 (13 cards) ===
  [
    3,
    ['Menemukan lubang kecil di belakang lemari kamarmu yang mengarah ke lorong sempit penuh botol air minum kosong dan bungkus makanan bekas', 'Discover a hidden crawlspace behind your bedroom closet filled with fresh empty water bottles and food wrappers'],
    ['Menyadari lampu atap loteng rumahmu selalu menyala redup setiap jam 02.00 meski sekring listrik bagian atas sudah kamu matikan total', 'Notice your attic light glows faintly every night at 2 AM even after flipping the upstairs circuit breaker off'],
  ],
  [
    3,
    ['Mengalami mimpi buruk yang terus berlanjut tepat dari titik terakhir setiap kali kamu memejamkan mata lagi, selama 30 malam berturut-turut', 'Endure a serial nightmare that resumes from the exact second you left off every time you fall asleep for 30 nights straight'],
    ['Mengalami gangguan tidur di mana kamu selalu terbangun tepat 3 menit sebelum sesuatu mengetuk keras kaca jendelamu di lantai tiga', 'Suffer a sleep curse where you always jolt awake 3 minutes before heavy knuckles rap on your 3rd-floor window'],
  ],
  [
    3,
    ['Menghapus foto sosok hitam di galeri HP-mu, tapi keesokan paginya foto itu muncul lagi dengan posisi sosoknya berdiri tepat di sebelah kasurmu', 'Delete a photo of a dark figure from your phone, only for it to reappear next morning standing right beside your bed'],
    ['Memecahkan cermin tua yang retak di ruang tamu, tapi malamnya suara tangisan marah keluar dari setiap sudut tembok rumahmu hingga subuh', 'Smash a cracked antique mirror in your hall, and angry weeping echoes from inside every wall until sunrise'],
  ],
  [
    3,
    ['Mendapat keberuntungan bisnis luar biasa setelah menyiramkan tiga tetes darah jarimu ke tanah halaman, tapi setiap bulan tanaman di sekitarmu mati membusuk', 'Gain massive business luck after spilling three drops of finger blood on your lawn, but every nearby plant rots monthly'],
    ['Mendapat rumah mewah gratis dengan syarat kamu wajib membiarkan satu kursi makan kosong terisi piring penuh setiap malam tanpa boleh disentuh', 'Receive a free mansion on condition you set a full dinner plate at one empty chair nightly and never touch it'],
  ],
  [
    3,
    ['Terjebak di dalam rumah tua peninggalan kakekmu saat badai salju memutus semua jalan dan pintu loteng terus bergetar seperti didorong dari atas', 'Snowed in alone inside your late grandfather’s house as a blizzard blocks every road and the attic hatch rattles from above'],
    ['Terjebak di stasiun kereta bawah tanah terbengkalai setelah pintu gerbang besi otomatis terkunci jam 12 malam tanpa sinyal dan tanpa penjaga', 'Locked inside a condemned subway station after the iron gates slam shut at midnight with zero signal and no guard'],
  ],
  [
    3,
    ['Mengeluarkan gumpalan rambut hitam basah dari tenggorokanmu saat batuk hebat padahal kamu berambut pendek pirang dan selalu makan masakan sendiri', 'Cough up a wet tangle of long black hair from your throat even though you have short hair and cook every meal yourself'],
    ['Melihat kuku jari telunjukmu perlahan lepas tanpa rasa sakit dan tumbuh kembali berwarna hitam mengilap yang bergetar saat dekat orang sakit', 'Watch your index fingernail peel off painlessly and grow back glossy black, vibrating whenever you near sick people'],
  ],
  [
    3,
    ['Menyadari adikmu yang baru pulang dari kemah malam ini menjawab semua pertanyaanmu dengan nada datar tanpa tahu nama kucing peliharaan kalian', 'Notice your sibling returning from camp tonight answers every question in a flat monotone and forgets your pet’s name'],
    ['Melihat ayahmu berdiri kaku di ujung koridor gelap rumah selama 45 menit sambil menatap lurus ke pintumu tanpa suara sedikit pun', 'See your father stand motionless at the dark end of the hallway for 45 minutes staring straight at your door silently'],
  ],
  [
    3,
    ['Dihantui sosok perawat tua di ruang kamarmu setiap kali kamu demam tinggi yang memaksa menyuapkan cairan pahit berbau obat busuk ke mulutmu', 'Haunted by an old nurse whenever you run a high fever, forcing foul-smelling bitter medicine between your lips'],
    ['Dihantui suara anak kecil menangis dari dalam saluran pembuangan kamar mandi yang baru berhenti jika kamu menuangkan segelas susu ke dalamnya', 'Haunted by a child crying from your shower drain that only stops after you pour a full glass of milk down the pipe'],
  ],
  [
    3,
    ['Menerima kiriman file video di email kantormu yang memperlihatkan dirimu berdiri di belakang meja kerjamu pada jam 3 pagi sambil menatap kamera', 'Receive an email video showing you standing stiffly behind your own office desk at 3 AM staring dead into the camera'],
    ['Menonton rekaman bayi monitor keponakanmu dan mendengar suara bariton berat membacakan dongeng dari kolong boks bayi saat kamar kosong', 'Watch your niece’s baby monitor and hear a deep baritone voice reading a bedtime story from under the empty crib'],
  ],
  [
    3,
    ['Berjanji pada arwah penunggu jembatan tua untuk tidak pernah menoleh ke belakang saat lewat, tapi malam ini kamu mendengar suara sahabatmu jatuh ke sungai', 'Promise a bridge spirit never to look back while crossing, then tonight hear your best friend splash and scream behind you'],
    ['Mengambil kembali barang milikmu yang jatuh di kuburan tua dengan syarat harus berjalan mundur keluar gerbang tanpa menginjak satu pun nisan', 'Retrieve your dropped wallet from an old graveyard on condition you walk backward to the gate without touching any headstone'],
  ],
  [
    3,
    ['Menyalakan senter di tengah hutan gelap dan melihat puluhan pasang mata memantul terang di antara batang pohon mengelilingimu dari jarak lima meter', 'Sweep your flashlight across dark woods and see dozens of glowing eyes staring silently from five meters away in every direction'],
    ['Berlari masuk ke gudang gandum tua untuk berlindung dari hujan badai lalu mendengar puluhan suara langkah kaki kecil merangkak di atas balok kayu plafon', 'Duck into an abandoned grain barn during a storm and hear dozens of tiny clawed footsteps scuttling across the rafters above'],
  ],
  [
    3,
    ['Merasakan dua belas gigitan kecil berdarah muncul melingkar rapi di betismu setiap kali kamu bangun pagi tanpa ada tanda serangga di kamar', 'Wake up every morning with twelve tiny bleeding bite marks in a neat circle around your calf with zero bugs in the room'],
    ['Melihat garis memar hitam membentuk bekas tali tambang melingkari pergelangan tangan dan lehermu setiap kali kamu mimpi buruk tentang tenggelam', 'See dark purple rope-burn bruises ring your wrists and neck every time you wake from a drowning nightmare'],
  ],
  [
    3,
    ['Menyadari sahabatmu yang duduk di sebelahmu di bioskop gelap terus tersenyum lebar ke layar kosong padahal film belum diputar sama sekali', 'Notice your best friend sitting beside you in a dark theater grinning wide at a blank white screen before the movie starts'],
    ['Mendengar suara temanmu dari ruang tamu memintamu membawakan minum, padahal ia baru saja mengirim pesan baru sampai di rumah lima menit lalu', 'Hear your friend’s voice ask for water from your living room five minutes after they texted that they got home'],
  ],

  // === INTENSITY 4 (13 cards) ===
  [
    4,
    ['Terpaksa tinggal di rumah warisan dengan syarat tidak boleh menyentuh tembok ruang bawah tanah, tapi setiap malam tangan kurus menjulur keluar dari celah batanya', 'Live in an inherited house where touching the cellar wall is forbidden, yet thin gray hands reach out from the brick cracks nightly'],
    ['Terpaksa tinggal di apartemen tua dengan syarat lampu kamar mandi harus mati saat kamu di dalam, sementara suara napas berat menempel di belakang bahumu', 'Live in an old apartment where bathroom lights must stay off while inside, as wet heavy breathing presses against your neck'],
  ],
  [
    4,
    ['Mengalami sleep paralysis setiap malam di mana sosok berwajah robek duduk di atas dadamu dan memaksamu menelan abu rokok dingin hingga tersedak', 'Suffer nightly sleep paralysis where a split-faced figure sits on your chest forcing cold ash down your throat until you gag'],
    ['Mengalami mimpi nyata di mana setiap luka sayatan yang kamu dapatkan di dalam mimpi muncul berdarah segar di kulit aslimu saat bangun pagi', 'Endure vivid nightmares where every knife slash you take inside the dream bleeds fresh across your real skin at dawn'],
  ],
  [
    4,
    ['Melihat setiap foto keluarga di dinding rumahmu berubah perlahan menampilkan seluruh anggota keluargamu dengan leher terpelintir 180 derajat menghadapmu', 'Watch every framed family photo on your wall twist slowly until every relative’s neck snaps backward 180 degrees toward you'],
    ['Menonton rekaman kamera keamanan ruang tamu yang memperlihatkan seluruh keluargamu berdiri membentuk lingkaran menatapmu tidur selama 4 jam semalam', 'Watch living room CCTV showing your entire family standing silently in a tight circle staring at you sleep for 4 hours'],
  ],
  [
    4,
    ['Menandatangani perjanjian untuk lolos dari vonis penjara seumur hidup, tapi setiap bulan kamu wajib mengubur satu benda milik korbanmu di tengah hutan jam 3 pagi', 'Sign a dark pact to beat a life sentence, but you must bury one personal item in deep woods at 3 AM every single month'],
    ['Menandatangani perjanjian untuk menyelamatkan usaha bangkrut keluargamu, tapi setiap tahun salah satu kuku kakimu dicabut paksa oleh tangan tak terlihat', 'Sign a pact to save your family business, but an unseen hand rips out one of your toenails violently every single year'],
  ],
  [
    4,
    ['Terkunci di dalam ruangan penyembelihan daging tua bersuhu minus 5 derajat bersama sosok bertopeng babi yang membawa kait besi berkarat', 'Locked inside a freezing -5°C abandoned slaughterhouse with a pig-masked figure dragging a rusted steel meat hook'],
    ['Terjebak di dalam labirin gorong-gorong kota yang gelap total sementara air limbah naik perlahan dan sesuatu berenang cepat menyenggol kakimu', 'Trapped in pitch-black city sewer tunnels as rising filth hits your waist and something heavy swims fast past your legs'],
  ],
  [
    4,
    ['Menemukan benang jahit hitam menembus kulit kelopak matamu setiap pagi sehingga kamu harus menariknya keluar perlahan sambil menahan perih', 'Wake up with thick black surgical thread stitched through your eyelids every morning, forcing you to pull it out painfully'],
    ['Merasakan tulang jari tanganmu retak satu per satu secara spontan setiap kali kamu mencoba menulis nama sosok yang menghantuimu di kertas', 'Feel your finger bones snap cleanly one by one every time you try to write down the name of the entity haunting you'],
  ],
  [
    4,
    ['Menyadari pasangan yang baru kamu nikahi bulan lalu tidak memiliki detak jantung saat kamu menempelkan telingamu ke dadanya di tengah malam', 'Realize the spouse you married last month has zero heartbeat when you press your ear flat against their chest at midnight'],
    ['Melihat ibumu berdiri di dapur mengiris sayuran sambil mengiris jari tangannya sendiri tanpa ekspresi dan tetap tersenyum menawarimu makan malam', 'Watch your mother chop vegetables calmly slicing through her own fingers without flinching while smiling and serving dinner'],
  ],
  [
    4,
    ['Mengikuti aturan jaga malam di ruang jenazah: jika laci nomor 4 mengetuk tiga kali dari dalam, kamu wajib membukanya dan berbicara pada mayatnya 5 menit', 'Follow the morgue night-shift rule: if drawer #4 knocks three times from inside, open it and talk to the corpse for 5 minutes'],
    ['Mengikuti aturan penjaga hutan lindung: jika mendengar suara keluargamu berteriak minta tolong di luar pos, kamu wajib mengunci pintu dan menutup telinga', 'Follow the forest-ranger rule: if your family screams for help outside the cabin, bolt the steel door and plug your ears'],
  ],
  [
    4,
    ['Terbangun di ruang operasi gelap tanpa listrik dengan jahitan panjang baru di perutmu dan secarik kertas bertuliskan "Jangan dilepas dalam 7 hari"', 'Wake up in a dark abandoned operating room with fresh stitches down your belly and a note reading "Do not remove for 7 days"'],
    ['Terbangun di lantai basah ruang bawah tanah gedung asing dengan kalung rantai besi terkunci di lehermu dan suara langkah kaki menuruni tangga kayu', 'Wake up on a wet cellar floor with a heavy iron collar locked around your neck as slow boots stomp down the wooden stairs'],
  ],
  [
    4,
    ['Menemukan ratusan rekaman suara dirimu sendiri di HP yang berbisik memberi petunjuk jalan ke ruang bawah tanah tersembunyi di rumahmu', 'Discover hundreds of recordings on your phone of your own voice whispering directions to a hidden cellar beneath your house'],
    ['Melihat pantulanmu di kaca etalase toko tetap diam menatapmu sambil menempelkan telapak tangan berdarah ke kaca lalu tersenyum sebelum lenyap', 'Watch your reflection in a dark shop window stay behind, press bloody palms flat against the glass with a wide grin, and vanish'],
  ],
  [
    4,
    ['Menukar indra penciumanmu selamanya demi mengusir roh jahat yang sudah membakar habis separuh isi rumahmu malam ini', 'Give up your sense of smell forever to banish the poltergeist that just set half your bedroom walls ablaze tonight'],
    ['Menukar 10 tahun sisa usiamu demi menyelamatkan adikmu yang sudah diseret masuk ke dalam cermin tua oleh tangan-tangan abu-abu', 'Trade 10 years of your lifespan to pull your sibling back out of the antique mirror as gray hands drag them inside'],
  ],
  [
    4,
    ['Terjebak di dalam rumah sakit tua bersama tiga teman saat sistem karantina mengunci semua pintu baja dan gas beracun mulai keluar dari ventilasi', 'Trapped inside an old hospital with three friends as steel lockdown doors seal shut and toxic gas hisses from the vents'],
    ['Terjebak di atas kereta gantung yang berhenti macet di tengah jurang berkabut tebal sementara kabin sebelah bergoyang keras oleh sosok tak terlihat', 'Stranded inside a stalled cable car high over a foggy gorge while the neighboring cabin shakes violently from an unseen weight'],
  ],
  [
    4,
    ['Setiap kali kamu menatap wajah teman dekatmu lebih dari 3 detik, kulit wajahnya tampak meleleh memperlihatkan tengkorak penuh belatung di baliknya', 'Whenever you stare at a close friend past 3 seconds, their skin appears to melt away revealing a maggot-filled skull beneath'],
    ['Setiap kali kamu makan daging jenis apa pun, di lidahmu daging itu terasa mentah berlendir dan bergerak pelan seperti masih hidup di mulutmu', 'Whenever you eat any meat, it turns raw, slimy, and twitches slowly against your tongue like it is still alive'],
  ],

  // === INTENSITY 5 (13 cards) ===
  [
    5,
    ['Menerima uang tunai Rp 100 miliar sekarang, tetapi setiap jam 00.00 kamu harus masuk ke ruang bawah tanah gelap dan membiarkan sosok tanpa kulit memelukmu 10 menit', 'Receive $10 million cash today, but at midnight nightly you must enter a dark cellar and let a skinless figure hug you for 10 minutes'],
    ['Menerima umur panjang hingga 150 tahun dengan tubuh awet muda, tetapi setiap bulan kamu wajib meminum secangkir darah segar dari hewan yang kamu sembelih sendiri', 'Live to 150 in a youthful body, but every month you must drink a warm cup of fresh blood from an animal you slaughter yourself'],
  ],
  [
    5,
    ['Terbangun di dalam liang kubur sempit yang baru ditimbun tanah setengah meter dan harus menggali ke atas dengan tangan kosong sebelum napasmu habis', 'Wake up inside a freshly buried coffin under two feet of dirt and claw upward with bare bleeding hands before air runs out'],
    ['Terbangun di ruang pembakaran krematorium yang pintunya terkunci dari luar sementara mesin pemanas mulai menyala perlahan menaikkan suhu ruangan', 'Wake up inside a crematorium chamber locked from outside as the gas burners click on and begin heating the iron walls'],
  ],
  [
    5,
    ['Mengetahui bahwa satu-satunya cara keluar dari desa terkutuk ini adalah menyerahkan satu orang teman seperjalananmu untuk dimakan hidup-hidup oleh penghuni hutan', 'Learn the only exit out of this cursed village requires handing over one travel companion to be eaten alive by the forest'],
    ['Memilih bertahan bersama seluruh temanmu melawan kepungan ratusan makhluk pemakan daging di gedung tua terbengkalai hingga peluru dan obor terakhir padam', 'Stand together with all your friends fighting off hundreds of flesh-eating creatures inside an abandoned old hall until the last bullet runs out'],
  ],
  [
    5,
    ['Menerima kemampuan melihat seluruh kejahatan di dunia secara langsung lewat mata batin, tapi setiap malam kamu merasakan sendiri rasa sakit korban yang dibunuh', 'Gain the power to witness every murder live in your mind, but feel every stab wound and broken bone of the victims nightly'],
    ['Menerima kekuatan mengembalikan satu orang mati hidup kembali, tapi setiap hari tubuhmu sendiri perlahan membusuk dan berbau mayat menggantikannya', 'Bring one dead loved one back to life permanently, but your own living flesh slowly rots and smells like a corpse in exchange'],
  ],
  [
    5,
    ['Menyadari dokter yang merawatmu di rumah sakit terpencil diam-diam mengamputasi jari-jarimu satu per satu tiap malam sambil berkata itu demi kebaikanmu', 'Realize your remote clinic doctor is secretly amputating one finger each night under sedation while claiming it is for your health'],
    ['Menyadari seluruh tetanggamu adalah kanibal yang selama sebulan terakhir sengaja memberimu daging manis agar tubuhmu gemuk sebelum malam panen tiba', 'Realize your friendly neighbors are cannibals who spent the last month fattening you up on sweet stews before harvest night'],
  ],
  [
    5,
    ['Menghancurkan jiwa doppelganger jahat yang mengambil tempatmu dengan cara memotong lidahmu sendiri di depan cermin darah tepat jam 03.00', 'Destroy the evil doppelganger stealing your life by slicing off your own tongue in front of a blood-smeared mirror at 3 AM'],
    ['Membiarkan doppelganger itu mengambil seluruh hidupmu di dunia nyata sementara kesadaranmu terkurung selamanya di balik kaca cermin dingin tanpa suara', 'Let the doppelganger steal your entire real life while trapping your silent consciousness forever behind cold mirror glass'],
  ],
  [
    5,
    ['Berjalan di koridor gelap penuh ranjau kawat berduri dan pisau gantung selama 20 menit untuk menyelamatkan anakmu yang diikat di kursi ujung ruangan', 'Walk 20 minutes through a dark corridor strung with razor wire and swinging blades to untie your child strapped to a chair'],
    ['Menonton lewat layar monitor ruang sebelah sementara mesin penyiksa bergerak mendekati tanganmu sendiri jika kamu gagal memecahkan teka-teki berdarah dalam 5 menit', 'Watch on a monitor as a bone crusher inches toward your own hand unless you solve a bloody lock puzzle in 5 minutes'],
  ],
  [
    5,
    ['Mengidap parasit mengerikan yang hanya bisa ditenangkan jika kamu memakan daging mentah setiap hari, jika tidak parasit itu menggerogoti matamu dari dalam', 'Host a lethal parasite that only calms down when you eat raw meat daily, or it begins chewing through your eyeballs from inside'],
    ['Menjalani operasi pengangkatan parasit di ruang bawah tanah tanpa obat bius sama sekali dengan peluang selamat hanya 40 persen', 'Undergo emergency parasite extraction in a basement with zero anesthesia and only a 40 percent chance of surviving'],
  ],
  [
    5,
    ['Menekan kedua telapak tanganmu ke lempeng besi membara selama 10 detik agar pintu baja ruang penyekapan terbuka untuk seluruh penumpang lain', 'Press both bare palms onto a red-hot iron plate for 10 seconds to trigger the steel release lock so everyone else escapes'],
    ['Menolak menyentuh besi membara dan lolos sendirian lewat pipa ventilasi sempit, tapi setiap malam suara gedoran pintu besi itu terus mengikutimu', 'Refuse the hot iron and squeeze alone through a narrow air vent, but every night the frantic banging on that steel door follows you'],
  ],
  [
    5,
    ['Menyadari seluruh kota telah terinfeksi jamur pengendali otak yang membuat korbannya tersenyum sambil mematahkan tulang sendiri di jalanan', 'Watch your whole city fall to a brain-hijacking fungus that makes infected neighbors smile while snapping their own bones'],
    ['Terjebak di stasiun riset kutub selatan selama 6 bulan musim dingin gelap bersama 8 peneliti ketika salah satu dari mereka adalah pembunuh bermutasi', 'Trapped at a dark Antarctic station for 6 winter months with 8 scientists knowing one of them is a shape-shifting predator'],
  ],
  [
    5,
    ['Menutup mata dan telingamu permanen dengan lilin panas agar terbebas dari suara iblis yang setiap detik menyuruhmu melompat dari lantai 20', 'Seal your own eyes and ears permanently with hot wax to block the demon screaming every second for you to jump off the 20th floor'],
    ['Tetap mempertahankan penglihatan dan pendengaranmu, tapi setiap kali kamu sendirian lebih dari 5 menit sosok itu muncul mencekikmu hingga nyaris pingsan', 'Keep your sight and hearing, knowing the entity strangles you to the edge of blacking out whenever you are alone past 5 minutes'],
  ],
  [
    5,
    ['Memilih membunuh kembaran tiruanmu yang baru saja lahir dari cermin tapi ia menangis memohon dan tahu seluruh kenangan masa kecilmu yang paling intim', 'Kill your newborn mirror clone with a crowbar while it weeps and begs using your most intimate childhood memories'],
    ['Membiarkannya hidup tinggal serumah denganmu sebagai saudara rahasia, dengan risiko suatu malam ia membunuhmu untuk mengambil alih seluruh hidupmu', 'Let the clone live secretly in your house as a hidden twin, risking the night it murders you to steal your identity'],
  ],
  [
    5,
    ['Terikat di kursi bioskop tua dengan kelopak mata ditahan kawat tipis untuk menonton rekaman penyiksaan dirimu sendiri dari masa depan selama 3 jam', 'Strapped to a theater seat with wire hooks holding your eyelids open to watch 3 hours of footage of your own future torture'],
    ['Dikurung di ruangan putih terang tanpa suara sedikit pun selama 30 hari penuh hingga halusinasi membuatmu mencakar tembok dengan kuku sampai patah', 'Locked inside a silent, blinding white sensory-deprivation cell for 30 straight days until hallucinations drive you to claw concrete'],
  ],
];

export const gunScaryPart3: ReturnType<typeof packSimple> = packSimple('gtyh-scr', ['scary'], rows, 136);
