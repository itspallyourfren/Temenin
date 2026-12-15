import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // === INTENSITY 1 (13 cards) ===
  [
    1,
    ['Tidur di kamar tamu rumah nenek yang di atas lemari kayunya berjajar tujuh boneka pengantin berdebu menatap kasur', 'Sleep in your grandma’s guest room where seven dusty bridal dolls sit atop the wardrobe staring at the bed'],
    ['Tidur di kamar loteng yang jendelanya menghadap langsung ke pohon beringin tua yang rantingnya menggesek kaca semalaman', 'Sleep in an attic room whose window faces an old banyan tree scraping its branches against the glass all night'],
  ],
  [
    1,
    ['Bermimpi berjalan di lorong sekolah kosong saat malam hari sementara semua lampu kelas menyala satu per satu di belakangmu', 'Dream you walk down an empty school hall at night while classroom lights flick on one by one behind you'],
    ['Bermimpi berdiri di ruang tamu rumahmu yang gelap dan melihat bayanganmu sendiri melambai dari balik jendela luar', 'Dream you stand in your dark living room and see your own shadow waving at you from outside the window'],
  ],
  [
    1,
    ['Mengambil foto bulan purnama dari balkon dan saat di-zoom terlihat sepasang mata menyala di atap rumah tetangga', 'Take a photo of the full moon from your balcony and zoom in to spot glowing eyes on the neighbor’s roof'],
    ['Mengambil foto jalanan sepi saat gerimis dan di layar HP terlihat tiga sosok berjubah hujan berdiri di bawah lampu jalan', 'Snap a photo of an empty rainy street and see three raincoat figures standing under the streetlight on screen'],
  ],
  [
    1,
    ['Menemukan koin perak tua bertuliskan huruf asing di saku jaketmu yang langsung terasa hangat saat digenggam di tempat gelap', 'Find an old silver coin with strange engravings in your jacket pocket that turns warm whenever you enter the dark'],
    ['Menemukan kunci kuningan tua di laci meja belajarmu yang bergetar pelan setiap kali jam dinding berdentang pukul 12 malam', 'Find an old brass key in your desk drawer that vibrates softly every time the clock strikes midnight'],
  ],
  [
    1,
    ['Menginap di penginapan pegunungan di mana suara angin di celah pintu terdengar persis seperti orang bersenandung pelan', 'Stay at a mountain inn where wind whistling through the door gap sounds exactly like someone humming'],
    ['Menginap di vila pantai terpencil di mana suara ombak di malam hari terdengar seperti orang berbisik memanggil namamu', 'Stay at an isolated beach villa where crashing waves at night sound like someone whispering your name'],
  ],
  [
    1,
    ['Merasakan bulu kuduk di seluruh lenganmu berdiri tegak selama 15 menit saat mandi meski suhu air sedang hangat', 'Feel goosebumps prickle across your entire body for 15 straight minutes in a hot shower'],
    ['Merasakan kedutan cepat di kelopak mata kirimu tepat setiap kali kamu melewati sudut ruangan tertentu di rumahmu', 'Feel your left eyelid twitch rapidly every single time you walk past one specific corner of your house'],
  ],
  [
    1,
    ['Melihat teman sekamarmu duduk tegak di tempat tidur jam 3 pagi dengan mata terbuka lebar sambil menatap langit-langit tanpa berkedip', 'See your roommate sit bolt upright at 3 AM with wide-open eyes staring unblinkingly at the ceiling'],
    ['Melihat saudaramu berjalan dalam tidur menuju pintu depan rumah lalu berdiri diam menempelkan telinganya ke kayu pintu', 'See your sibling sleepwalk to the front door and stand frozen pressing their ear flat against the wood'],
  ],
  [
    1,
    ['Membuka kulkas tengah malam dan mencium bau bunga sedap malam yang sangat kuat padahal isinya hanya air mineral', 'Open your fridge at midnight and smell overpowering tuberose flowers even though only bottled water is inside'],
    ['Membuka lemari pakaian dan mendapati seluruh bajumu terasa lembap dingin seperti baru terkena embun kuburan', 'Open your wardrobe and feel every shirt hanging inside ice-cold and damp like morning grave dew'],
  ],
  [
    1,
    ['Menyadari jam tangan analogmu selalu mundur 10 menit setiap kali kamu masuk ke kamar mandi restoran tua itu', 'Notice your analog wristwatch ticks backward 10 minutes every time you step inside that old diner restroom'],
    ['Menyadari baterai HP-mu selalu turun dari 80% menjadi 1% setiap kali kamu melewati jembatan tua di pinggir kota', 'Notice your phone battery drops from 80% to 1% every single time you cross the old bridge outside town'],
  ],
  [
    1,
    ['Menonton siaran berita tengah malam dan melihat satu orang di latar belakang kerumunan terus menatap lurus ke arahmu', 'Watch the midnight news and notice one person in the background crowd staring straight through the screen at you'],
    ['Mendengarkan podcast horor dengan earphone dan di menit ke-40 muncul suara napas dekat yang tidak ada di transkripnya', 'Listen to a horror podcast on earbuds and hear close heavy breathing at minute 40 that is not part of the show'],
  ],
  [
    1,
    ['Menemukan tiga coretan kuku baru di bagian dalam pintu kamar tidurmu yang semalam terkunci rapat', 'Find three fresh fingernail scratch marks on the inside of your bedroom door after locking it overnight'],
    ['Menemukan jejak telapak tangan kecil berdebu menempel di kaca luar jendela kamarmu di lantai tiga', 'Find a dusty child-sized handprint pressed onto the outside glass of your third-floor bedroom window'],
  ],
  [
    1,
    ['Duduk di gerbong kereta terakhir malam hari dengan satu penumpang di ujung yang terus menunduk dan tertawa pelan sendiri', 'Ride the last night train car with one passenger at the far end staring at the floor and giggling softly'],
    ['Menunggu bus di halte sepi jam 11 malam sambil ditemani satu orang berjas hujan yang tidak pernah mengangkat wajahnya', 'Wait at an empty bus stop at 11 PM beside a person in a hooded raincoat who never lifts their head'],
  ],
  [
    1,
    ['Menemukan foto polaroid asing terselip di bawah keset pintu rumahmu yang bergambar rumahmu sendiri difoto dari seberang jalan', 'Find a strange polaroid under your doormat showing the front of your house taken from across the street'],
    ['Menemukan catatan tulisan tangan rapi di dasbor mobilmu bertuliskan "Jangan lupa kunci pintu belakang malam ini"', 'Find a neat handwritten note on your car dashboard reading "Do not forget to lock your back door tonight"'],
  ],

  // === INTENSITY 2 (13 cards) ===
  [
    2,
    ['Tinggal di rumah kontrakan dengan syarat tidak boleh menyalakan lampu ruang tengah setelah jam 12 malam, jika dilanggar pintu kamar digedor', 'Rent a cheap house where the living room light must stay off after midnight, or your bedroom door gets pounded on'],
    ['Tinggal di apartemen dengan syarat jendela dapur harus terbuka sedikit tiap malam, jika ditutup terdengar suara tangisan di ventilasi', 'Rent an apartment where the kitchen window must stay cracked open nightly, or weeping echoes from the vent'],
  ],
  [
    2,
    ['Mengalami mimpi berulang selama 7 malam berturut-turut dikejar anjing hitam bermata merah di gang buntu tanpa jalan keluar', 'Have the exact same dream 7 nights in a row of a red-eyed black dog chasing you into a dead-end alley'],
    ['Mengalami mimpi berulang selama 7 malam berturut-turut terjebak di dasar sumur kering sambil melihat bayangan orang melongok dari atas', 'Have the exact same dream 7 nights in a row trapped in a dry well while a silhouette peers down from the rim'],
  ],
  [
    2,
    ['Membeli cermin antik murah yang memperlihatkan ruangan di belakangmu tampak jauh lebih gelap dan penuh perabotan tua', 'Buy a cheap antique mirror that shows the room behind you much darker and filled with rotting old furniture'],
    ['Membeli kamera film bekas yang setiap jepretannya selalu memunculkan satu bayangan hitam kabur berdiri di pojok bingkai', 'Buy a used film camera where every single developed photo includes a blurry black figure standing in the corner'],
  ],
  [
    2,
    ['Memungut cincin emas di persimpangan jalan sepi lalu setiap malam terdengar suara langkah kaki menyeret di depan pagar rumahmu', 'Pick up a gold ring at a quiet crossroads, and every night dragging footsteps pace outside your front gate'],
    ['Menerima pusaka keris kecil dari kakekmu tapi setiap malam Jumat gagangnya bergetar keras dan mengeluarkan bau besi berkarat', 'Inherit a small ceremonial dagger that vibrates violently every Thursday night smelling strongly of rusted iron'],
  ],
  [
    2,
    ['Menginap sendirian di pos jaga kebun teh tua saat kabut tebal turun hingga jarak pandang tinggal satu meter', 'Spend a night alone in an old tea-plantation guardhouse as thick fog drops visibility down to three feet'],
    ['Menyusuri gedung pabrik tekstil terbengkalai selama 30 menit di sore menjelang magrib untuk mengambil barang temanmu yang tertinggal', 'Walk through a condemned textile factory for 30 minutes at dusk to retrieve a friend’s dropped backpack'],
  ],
  [
    2,
    ['Merasakan sensasi ada serangga merayap di dalam saluran telingamu selama satu jam penuh setiap kali suasana ruangan sunyi total', 'Feel phantom insects crawling deep inside your ear canal for a full hour whenever a room goes dead silent'],
    ['Melihat bintik hitam bergerak cepat di sudut pandangan matamu setiap hari yang langsung menghilang saat kamu menolehkan kepala', 'See a fast dark shape dart across your peripheral vision daily that vanishes the instant you turn your head'],
  ],
  [
    2,
    ['Mendengar ibumu memanggil dari lantai bawah saat kamu baru saja melihatnya masuk ke kamar mandi di lantai atas', 'Hear your mother call your name from downstairs seconds after watching her walk into the upstairs bathroom'],
    ['Melihat teman dekatmu melambaikan tangan dari seberang jalan padahal lima menit lalu kamu baru mengantarnya naik taksi ke bandara', 'See your close friend wave from across the street five minutes after you put them in an airport cab'],
  ],
  [
    2,
    ['Mendapat notifikasi kamera keamanan rumahmu mendeteksi gerakan di ruang tamu saat kamu sedang di luar kota dan rumah terkunci', 'Get a home security alert for motion in your living room while you are out of town and all doors are locked'],
    ['Melihat lampu kamar tidurmu menyala terang dari luar pagar saat kamu baru pulang kerja padahal kamu tinggal seorang diri', 'See your bedroom light shining brightly from the street as you get home, even though you live alone'],
  ],
  [
    2,
    ['Terbangun di tengah malam dengan posisi kepala di ujung kaki kasur dan selimut terlipat rapi di atas kursi sudut kamar', 'Wake up at midnight lying reversed with your head at the foot of the bed and your blanket folded neatly on a chair'],
    ['Terbangun di pagi hari dengan telapak kaki penuh tanah hitam basah padahal pintu kamar dan pintu rumah masih terkunci dari dalam', 'Wake up in the morning with both soles caked in wet black soil while your bedroom and front door stay bolted'],
  ],
  [
    2,
    ['Menonton rekaman dashcam mobilmu semalam dan mendengar suara perempuan tertawa pelan tepat dari kursi penumpang kosong', 'Review last night’s car dashcam audio and hear a woman laughing softly from the empty passenger seat'],
    ['Melihat fitur deteksi wajah kamera HP-mu mengunci kotak kuning pada sudut tembok kosong di ruang tamu yang gelap', 'Watch your phone camera’s face-detection lock a yellow square onto an empty dark corner of your living room'],
  ],
  [
    2,
    ['Memperoleh keberuntungan bisnis dadakan setelah membuang sesajen tua di pohon besar, tapi setiap malam anjing kampung melolong di terasmu', 'Gain sudden business luck after tossing an old tree shrine, but stray dogs howl on your porch every night'],
    ['Memperoleh barang hilangmu kembali secara misterius setelah berdoa di makam tua, tapi jam 2 pagi selalu ada yang mengetuk kaca jendela', 'Recover a lost heirloom after praying at an old grave, but something taps your bedroom glass every night at 2 AM'],
  ],
  [
    2,
    ['Menginap di lantai paling atas hotel tua di mana pintu kamar ujung koridor terbuka setengah dan lampunya terus berkedip merah', 'Stay on the top floor of a historic hotel where the far-end room door hangs half open under a blinking red bulb'],
    ['Menginap di kabin kayu tengah hutan pinus yang kaca jendelanya tidak punya gorden menghadap langsung ke kegelapan pekat', 'Stay in a pine-forest wooden cabin whose giant windows have zero curtains facing pitch-black woods'],
  ],
  [
    2,
    ['Menyadari bayangan tangan di foto keluargamu yang baru dicetak ternyata memiliki enam jari panjang melingkari leher ayahmu', 'Notice a hand in your freshly printed family portrait actually has six long fingers wrapping your father’s neck'],
    ['Menyadari suara rekaman nyanyianmu di kamar mandi memiliki suara serak kedua yang ikut menyanyi setengah nada lebih rendah', 'Notice your recorded shower singing contains a second raspy voice harmonizing half an octave lower'],
  ],

  // === INTENSITY 3 (13 cards) ===
  [
    3,
    ['Dihantui sosok perempuan berambut panjang yang selalu berdiri di ambang pintu dapur tiap jam 02.00, kecuali kamu menyalakan lilin merah', 'Haunted by a long-haired woman standing in your kitchen doorway every 2 AM unless you burn a red candle all night'],
    ['Dihantui sosok kakek bungkuk yang selalu mengetuk kayu ranjangmu 3 kali tiap jam 03.00, kecuali kamu tidur menghadap pintu', 'Haunted by a hunched old man tapping your bedframe 3 times every 3 AM unless you sleep facing the door'],
  ],
  [
    3,
    ['Bermimpi seluruh gigi gerahammu pecah berdarah saat digigit dan saat bangun pagi mulutmu terasa penuh rasa karat darah asli', 'Dream your molars shatter in blood as you clench, then wake up with the real metallic taste of fresh blood in your mouth'],
    ['Bermimpi jatuh dari gedung tinggi ke aspal dan saat terbangun kedua tulang keringmu memar ungu gelap tanpa sebab jelas', 'Dream you plummet from a skyscraper onto asphalt, then wake up with deep purple bruises across both shins'],
  ],
  [
    3,
    ['Setiap kali mengambil foto selfie di kamar tidur, sosok hitam di belakangmu bergerak satu langkah lebih dekat dari foto sebelumnya', 'Every time you take a bedroom selfie, the dark figure behind you stands one step closer than in the last photo'],
    ['Setiap kali merekam video di rumah, terdengar suara bisikan menghitung mundur dari angka 10 yang kini sudah sampai di angka 3', 'Every time you record a home video, a whisper counts down from 10 and is already down to number 3'],
  ],
  [
    3,
    ['Mendapat uang Rp 500 juta secara instan, tapi selama setahun setiap cermin yang kamu lewati retak tipis dan mengeluarkan darah segar', 'Receive $50,000 instantly, but for one year every mirror you pass cracks slightly and leaks fresh drops of blood'],
    ['Mendapat promosi jabatan tertinggi di kantor, tapi setiap malam kamu wajib mengantar sekantong garam ke gudang kosong jam 00.00', 'Receive a top executive promotion, but you must deliver a bag of salt to an empty warehouse at midnight nightly'],
  ],
  [
    3,
    ['Terjebak di dalam terowongan kereta api tua yang gelap gulita selama 4 jam sementara air dingin merembes naik sampai ke betismu', 'Trapped inside a pitch-black abandoned train tunnel for 4 hours while freezing water rises steadily to your calves'],
    ['Terjebak di lantai terbawah mal terbengkalai saat malam hari tanpa sinyal dan semua tangga eskalator mati tertutup seng', 'Trapped in the basement of a condemned mall overnight with zero signal and every stairwell welded shut with tin'],
  ],
  [
    3,
    ['Menemukan benjolan keras sebesar kelereng di bawah kulit lehermu yang bergerak berpindah tempat setiap kali kamu menatapnya di cermin', 'Find a marble-sized lump under your neck skin that visibly slides to a new spot whenever you stare at it in a mirror'],
    ['Melihat pembuluh darah di pergelangan tanganmu membentuk pola huruf asing yang semakin jelas setiap kali malam bulan purnama tiba', 'Watch veins on your wrist twist into legible foreign letters that darken sharply every full moon night'],
  ],
  [
    3,
    ['Pasanganmu berbicara dengan suara berat orang asing selama 5 menit saat tidur, lalu saat bangun ia tidak ingat apa pun dan tersenyum kaku', 'Your partner speaks in a stranger’s deep voice for 5 minutes while asleep, then wakes up smiling stiffly with zero memory'],
    ['Sahabatmu tiba-tiba mengulang kalimatmu persis kata demi kata dengan jeda setengah detik selama satu jam penuh tanpa sadar', 'Your best friend repeats every sentence you say word-for-word half a second later for an entire hour unaware'],
  ],
  [
    3,
    ['Menemukan pintu besi kecil tersembunyi di balik wallpaper kamar tidurmu yang mengeluarkan bau daging busuk dari celah bawahnya', 'Discover a small iron door hidden behind your bedroom wallpaper leaking the stench of rotting meat from its crack'],
    ['Menemukan lubang bor kecil di plafon kamar mandimu dan saat kamu mengintip ke atas, ada bola mata merah menatap balik ke bawah', 'Spot a small drilled hole in your bathroom ceiling, peek up, and lock eyes with a bloodshot eyeball staring down'],
  ],
  [
    3,
    ['Mengalami lucid dream di mana seluruh penghuni mimpi berhenti bergerak dan serentak menatapmu sambil berbisik "Kamu tidak seharusnya di sini"', 'Have a lucid dream where every person freezes mid-step, turns toward you, and whispers "You do not belong here"'],
    ['Terbangun dari mimpi buruk tapi sadar kamu masih berada di dalam lapisan mimpi kedua dengan rumahmu yang semua pintunya hilang', 'Wake up from a nightmare only to realize you are in a second dream layer inside your house where every door is missing'],
  ],
  [
    3,
    ['Menonton siaran langsung CCTV toko tempatmu kerja dan melihat dirimu sendiri baru saja masuk ke gudang padahal kamu sedang di rumah', 'Watch your workplace’s live CCTV feed from home and see your exact twin calmly unlock the storage room right now'],
    ['Menerima kiriman video anonim berdurasi 2 menit yang merekam dirimu sedang tertidur lelap dari sudut atas lemari kamarmu sendiri', 'Receive an anonymous 2-minute video recording you fast asleep from the top shelf inside your own bedroom closet'],
  ],
  [
    3,
    ['Melanggar pantangan tidak boleh menyebut nama penunggu hutan, lalu sepanjang perjalanan turun gunung sesuatu mengetuk bagian luar tendamu tiap jam', 'Break the rule against speaking the forest spirit’s name, and something taps your tent wall outside every hour until dawn'],
    ['Mengambil satu batu cantik dari pantai angker untuk oleh-oleh, lalu setiap malam pasir pantai basah muncul menumpuk di bawah bantalmu', 'Take a pretty stone from a cursed beach, and wet sea sand piles up under your pillow every single night until returned'],
  ],
  [
    3,
    ['Tersesat di perkebunan karet gelap jam 11 malam saat motor mogok dan dari kejauhan terdengar suara kapak menebang pohon mendekat', 'Stranded with a dead motorbike in a dark rubber plantation at 11 PM as rhythmic axe chops echo closer through the trees'],
    ['Terjebak di dalam rumah sakit tua yang baru saja ditutup saat listrik padam dan suara roda brankar berderit mendekati ruang tunggumu', 'Trapped inside a newly condemned hospital during a blackout as squeaking gurney wheels roll closer down the hall'],
  ],
  [
    3,
    ['Setiap kali kamu menatap mata ibumu selama lebih dari 5 detik, pupil matanya membesar penuh hingga seluruh bola matanya hitam pekat', 'Whenever you look into your mother’s eyes past 5 seconds, her pupils dilate until her entire eyeballs turn pitch black'],
    ['Setiap kali ayahmu tertawa, kamu mendengar suara teriakan kesakitan yang sangat pelan bercampur di dalam tarikan napasnya', 'Whenever your father laughs, a faint agonized scream echoes underneath the sound of his inhale'],
  ],

  // === INTENSITY 4 (13 cards) ===
  [
    4,
    ['Tinggal di rumah yang mengharuskanmu menyisakan satu piring daging mentah di meja makan setiap jam 00.00, jika lupa kamarmu digedor sampai subuh', 'Live in a house requiring raw meat on the table every midnight, or heavy fists pound your bedroom walls until dawn'],
    ['Tinggal di rumah yang mengharuskanmu menjawab "Masuk" setiap ada ketukan pintu kamar mandi, jika diam pintunya didobrak paksa dari dalam', 'Live in a house requiring you to say "Come in" at every bathroom knock, or the door gets kicked open from inside'],
  ],
  [
    4,
    ['Terjebak dalam ketindihan selama 40 menit setiap malam sementara sosok berkulit abu-abu merangkak perlahan di atas dadamu sambil mendesis', 'Trapped in sleep paralysis for 40 minutes nightly while a gray-skinned figure crawls slowly onto your chest hissing'],
    ['Mengalami mimpi berjalan setiap tengah malam yang membawamu berdiri di tepi jembatan layang tinggi dan baru tersadar saat angin kencang menerpa', 'Sleepwalk every midnight straight to the edge of a highway overpass, waking up only when cold wind hits your face'],
  ],
  [
    4,
    ['Melihat seluruh foto masa kecilmu di album keluarga perlahan berubah memperlihatkan sosok berjubah hitam menggandeng tanganmu di setiap tempat', 'Watch every photo in your childhood album slowly morph to show a black-robed figure holding your hand in every shot'],
    ['Menemukan rekaman suara berdurasi 8 jam di HP-mu yang merekam setiap malammu saat tidur berisi suara cakaran dan bisikan tepat di sebelah bantal', 'Find an 8-hour audio file on your phone recorded while you slept, capturing loud scratching and whispers by your pillow'],
  ],
  [
    4,
    ['Membayar utang keluarga yang bangkrut dengan perjanjian setan, tapi setiap bulan salah satu jari tanganmu mati rasa dan menghitam satu hari penuh', 'Clear your family’s debt via a dark pact, but one finger turns black and completely numb for 24 hours every month'],
    ['Menyelamatkan adikmu dari sakit keras lewat ritual terlarang, tapi setiap tahun pada tanggal lahirnya kamu muntah cairan hitam pekat selama 1 jam', 'Save your sibling from a fatal illness via a forbidden ritual, but you vomit thick black bile for 1 hour every birthday'],
  ],
  [
    4,
    ['Terkunci semalaman di dalam ruang pendingin kamar mayat bersama dua jenazah yang suhu tubuhnya tiba-tiba menghangat menjadi 37 derajat', 'Locked overnight inside a morgue freezer room with two tagged corpses whose skin temperatures suddenly warm to 98.6°F'],
    ['Terkunci semalaman di menara suar pulau karang saat badai petir sementara tangga besi bawah digoyang keras oleh sesuatu dari luar', 'Locked overnight inside a storm-lashed island lighthouse while something shakes the iron hatch violently from below'],
  ],
  [
    4,
    ['Merasakan dua baris gigi kecil tumbuh pelan di bagian dalam pipimu dan terus berdarah jika kamu mencoba mengunyah makanan keras', 'Feel a second row of tiny sharp teeth slowly erupting inside your cheeks, bleeding heavily whenever you chew solid food'],
    ['Melihat kulit telapak tanganmu perlahan mengeras bersisik dingin seperti kulit ular dan mulai mengelupas per lembar tiap minggu', 'Watch the skin on your palms turn cold and scaly like snake hide, peeling off in dry bloody strips every week'],
  ],
  [
    4,
    ['Menyadari bayangan ibumu di tembok dapur memiliki leher yang memanjang dua meter dan terus mengendus ke arah tempat tidurmu', 'Notice your mother’s wall shadow stretches a six-foot-long neck that twists and sniffs toward your bedroom door'],
    ['Menyadari sahabatmu yang menginap di kamar sebelah tidak pernah berkedip selama 3 jam penuh dan terus menatapmu dari celah pintu', 'Realize your best friend staying in the guest room has not blinked for 3 hours while staring through the door crack'],
  ],
  [
    4,
    ['Mengikuti aturan bertahan hidup di gedung apartemen baru: dilarang menatap ke atas jika lift berhenti di lantai B3 yang gelap', 'Follow your apartment’s survival rule: never look up if the elevator stops at the dark B3 basement level'],
    ['Mengikuti aturan bertahan hidup di asrama tua: jika ada yang mengetuk jendela lantai 5, wajib tutup telinga sampai hitungan ke-60', 'Follow your dorm’s survival rule: if claws tap your 5th-floor window, plug your ears tightly until you count to 60'],
  ],
  [
    4,
    ['Terbangun di kamar rumah sakit yang bau formalin menyengat dan sadar semua perawat yang lewat di koridor tidak memiliki wajah', 'Wake up in a hospital room reeking of formaldehyde and see every nurse walking down the hall has smooth blank skin for a face'],
    ['Terbangun di dalam gerbong kereta bawah tanah yang melaju kencang tanpa masinis dan semua penumpangnya duduk kaku menghadap ke belakang', 'Wake up inside a speeding subway car with no driver while every passenger sits stiffly facing backward in silence'],
  ],
  [
    4,
    ['Harus membakar seluruh foto mendiang orang tuamu malam ini atau arwah mereka akan terus muncul dalam wujud busuk dan membusukkan isi kulkasmu', 'Burn every single photo of your late parents tonight, or their rotting apparitions will spoil all food in your house'],
    ['Harus mengubur cincin pernikahan kakekmu di tengah hutan jam 3 pagi atau setiap malam tubuhmu penuh lebam bekas cengkeraman tangan', 'Bury your grandfather’s wedding ring in the woods at 3 AM, or wake up daily covered in purple hand-shaped bruises'],
  ],
  [
    4,
    ['Mendengar suara gesekan gigi tajam dari balik lemari pakaianmu selama 2 jam setiap malam kecuali kamu membiarkan lampu kamar menyala terang benderang', 'Hear sharp teeth grinding inside your closet for 2 hours every night unless you keep every bedroom light blazing'],
    ['Merasakan kasur di sebelahmu mendadak melesak berat seperti ada tubuh manusia berbaring dingin tepat di sampingmu sampai matahari terbit', 'Feel the mattress beside you sink heavily as an ice-cold human weight lies pressed against your back until sunrise'],
  ],
  [
    4,
    ['Menghadapi sekte bertopeng yang mengepung rumah kabinmu dan memberi waktu 10 menit untuk menyerahkan satu nama di antara teman-temanmu', 'Face a masked cult surrounding your cabin giving you 10 minutes to hand over one friend’s name to spare the rest'],
    ['Menghadapi pembunuh yang menaruh bom waktu di ruang bawah tanah dan menyembunyikan kuncinya di dalam salah satu toples organ di rak', 'Face a killer who locked a countdown bomb in your cellar and hid the exit key inside a jar of organs on the shelf'],
  ],
  [
    4,
    ['Menemukan terowongan sempit di bawah lantai kamar mandimu dan mendengar suara teriakan minta tolong menggunakan suaramu sendiri dari dalam sana', 'Find a narrow crawlspace beneath your bathroom tiles and hear your own exact voice screaming for help from inside'],
    ['Melihat kembaranmu berdiri di teras rumah seberang jalan menatapmu tajam lalu perlahan membuka mulutnya selebar rahang patah', 'See your exact twin standing across the street staring at you before slowly unhinging their jaw wide open'],
  ],

  // === INTENSITY 5 (13 cards) ===
  [
    5,
    ['Memperoleh kekayaan Rp 50 miliar selamanya, tapi setiap jam 03.00 kamu wajib duduk di ruang gelap selama 30 menit sambil dipeluk mayat dingin', 'Receive $5 million tax-free forever, but at 3:00 AM nightly you must sit in the dark for 30 minutes hugged by a cold corpse'],
    ['Memperoleh kesehatan sempurna tanpa pernah sakit hingga usia 90 tahun, tapi setiap bulan kamu harus tidur semalam di kuburan baru digali', 'Enjoy perfect health until age 90, but once a month you must sleep overnight inside a freshly dug open grave'],
  ],
  [
    5,
    ['Terperangkap di dalam rumah sakit terbengkalai bersama 5 orang asing saat seorang dokter gila berburu satu per satu menggunakan bor bedah', 'Trapped inside a condemned hospital with 5 strangers while a lunatic surgeon hunts you room by room with a bone drill'],
    ['Terperangkap di dalam bunker bawah tanah bersama 5 teman saat persediaan udara menipis dan parasit gelap merasuki satu orang setiap jam', 'Trapped in an underground bunker with 5 friends as oxygen drops and a dark parasite hijacks one host every hour'],
  ],
  [
    5,
    ['Menerima mata baru dari donor misterius yang membuat penglihatanmu tajam sempurna, tapi kini kamu melihat serangga hitam merayap keluar dari mulut semua orang', 'Receive donor eyes granting 20/20 vision, but now you see black beetles crawling out of every living person’s mouth'],
    ['Menerima transplantasi jantung dari donor anonim yang menyelamatkan hidupmu, tapi setiap malam jantungmu berdetak keras menuntunmu ke rumah si pembunuh', 'Receive a life-saving heart transplant, but every midnight its pounding compels your feet to walk toward its killer’s house'],
  ],
  [
    5,
    ['Menyadari seluruh kota tempat tinggalmu telah kosong dan dipenuhi patung lilin warga yang matanya bergerak mengikuti setiap langkahmu', 'Realize your entire city is empty except for lifelike wax statues of your neighbors whose real eyes track your every step'],
    ['Menyadari matahari tidak terbit selama 14 hari berturut-turut dan di luar jendela terdengar jutaan bisikan membujukmu membuka pintu depan', 'Watch the sun fail to rise for 14 straight days while millions of whispers outside your door beg you to let them in'],
  ],
  [
    5,
    ['Memilih kehilangan satu jari tanganmu malam ini dengan pisau sendiri agar roh jahat melepaskan seluruh anggota keluargamu selamanya', 'Cut off one of your own fingers tonight with a kitchen knife so the demon releases your entire family forever'],
    ['Membiarkan roh jahat itu merasuki tubuhmu selama 24 jam penuh setiap tahun tanpa tahu luka atau kejahatan apa yang akan diperbuatnya', 'Let the demon possess your body for 24 full hours once a year with zero memory of who you hurt or killed'],
  ],
  [
    5,
    ['Terbangun di dalam kotak kaca kedap suara yang perlahan terisi air es hingga dagu sementara sosok bertopeng menontonmu dari balik lampu sorot', 'Wake up inside a soundproof glass tank slowly filling with freezing water while a masked figure watches under spotlights'],
    ['Terbangun di atas meja operasi logam dalam kondisi sadar penuh tapi tubuh terkunci kaku tak bisa bergerak saat dua orang berjas putih menyiapkan gergaji tulang', 'Wake up locked stiff unable to move a muscle on a cold steel operating table as two masked surgeons rev a bone saw'],
  ],
  [
    5,
    ['Mengetahui orang tuamu yang sekarang tinggal bersamamu adalah makhluk penyamar sejak 5 tahun lalu, dan mereka tahu kamu baru saja menyadarinya', 'Discover the parents living with you have been shapeshifters for 5 years, and they just saw the realization on your face'],
    ['Mengetahui pasangan yang tidur di sebelahmu malam ini sebenarnya adalah boneka lilin hidup yang kulitnya mulai retak dan berbisik meniru suaramu', 'Discover the partner sleeping beside you tonight is actually a living wax figure whose skin is cracking and whispering in your voice'],
  ],
  [
    5,
    ['Menghapus seluruh ingatan tentang nama aslimu dan rumah masa kecilmu agar terbebas dari entitas yang terus mengejarmu seumur hidup', 'Erase every memory of your real name and childhood home forever to break the entity hunting you down'],
    ['Mengorbankan kemampuanmu berbicara dan mendengar selamanya agar bisikan kasar yang mengancam nyawamu berhenti total', 'Sacrifice your speech and hearing forever to silence the relentless whispers threatening your life'],
  ],
  [
    5,
    ['Setiap kali kamu melihat foto wajahmu sendiri, satu bagian kecil wajahmu berubah membusuk di dunia nyata jika kamu tidak menghancurkan fotonya dalam 1 menit', 'Every time you view a photo of your own face, that spot rots on your real skin unless you burn the image within 60 seconds'],
    ['Setiap kali seseorang menyebut nama lengkapmu di malam hari, kulit punggungmu tergores luka berdarah sedalam setengah sentimeter secara otomatis', 'Every time someone speaks your full name at night, a half-centimeter bleeding slash rips open across your back'],
  ],
  [
    5,
    ['Menahan napas dan bersembunyi di dalam lemari sempit berisi mayat membusuk selama 2 jam agar pembunuh bersenjata kapak tidak menemukanmu', 'Hold your breath hiding inside a cramped closet pressed against a rotting corpse for 2 hours to evade an axe killer'],
    ['Merangkak keluar lewat saluran pembuangan sempit penuh lintah dan pecahan kaca selama 1 jam demi lolos dari ruang penyekapan bawah tanah', 'Crawl through a pitch-black sewer pipe choked with leeches and broken glass for 1 hour to escape a kidnapper’s cellar'],
  ],
  [
    5,
    ['Menandatangani kontrak abadi agar terbebas dari teror bayangan hitam, tapi jiwamu terikat menjadi penjaga makam gelap tanpa bisa keluar pagar', 'Sign an eternal pact to escape the shadow stalker, binding your soul forever as a silent warden trapped inside a dark cemetery'],
    ['Menolak kontrak itu dan tetap hidup bebas di kota, tapi setiap jam 00.00 bayanganmu sendiri terlepas dari lantai dan mencekikmu 5 menit', 'Refuse the pact and walk free in the city, but every midnight your own shadow peels off the floor and chokes you for 5 minutes'],
  ],
  [
    5,
    ['Menghancurkan cermin antik di kamarmu dan membuat 100 serpihannya memantulkan versi dirimu yang berlumuran darah dan siap melompat keluar', 'Shatter your cursed bedroom mirror and watch 100 jagged shards reflect blood-soaked versions of you ready to crawl out'],
    ['Membiarkan cermin itu tetap utuh di kamarmu, tapi setiap minggu sosok di dalamnya menukar satu organ tubuhmu dengan miliknya yang dingin', 'Keep the cursed mirror intact, knowing its reflection swaps one of your warm organs for its ice-cold one every week'],
  ],
  [
    5,
    ['Hidup di dunia di mana setiap orang yang tertidur lebih dari 4 jam langsung bangkit sebagai mayat hidup yang masih mengenali suaramu', 'Survive in a world where anyone who sleeps past 4 hours rises as a fast flesh-eating corpse that still recognizes your voice'],
    ['Hidup di dunia di mana cahaya matahari membakar kulit seperti asam keras sehingga manusia harus berebut ruang di terowongan bawah tanah gelap', 'Survive in a world where sunlight melts human skin like acid, forcing survivors to fight for space in pitch-black tunnels'],
  ],
];

export const gunScaryPart2: ReturnType<typeof packSimple> = packSimple('gtyh-scr', ['scary'], rows, 71);
