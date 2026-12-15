import type { BilingualText } from '../../../engine/spillOrThrill';

export type CharadesDeckCategory = 'daily' | 'roles' | 'objects' | 'pop';

export interface CharadesCard {
  id: string;
  category: CharadesDeckCategory;
  difficulty: 1 | 2 | 3;
  text: BilingualText;
}

export interface CharadesTwist {
  id: string;
  text: BilingualText;
}

export const CHARADES_TWISTS: readonly CharadesTwist[] = [
  {
    id: 'ch-twist-01',
    text: { id: 'Hanya pakai 1 tangan saja', en: 'Use only one hand' },
  },
  {
    id: 'ch-twist-02',
    text: { id: 'Peragakan sambil duduk', en: 'Act it out while seated' },
  },
  {
    id: 'ch-twist-03',
    text: { id: 'Wajah datar tanpa ekspresi', en: 'Deadpan poker face' },
  },
  {
    id: 'ch-twist-04',
    text: { id: 'Gerakan serba slow-motion', en: 'Slow-motion movements only' },
  },
  {
    id: 'ch-twist-05',
    text: { id: 'Tangan di belakang punggung', en: 'Keep hands behind your back' },
  },
  {
    id: 'ch-twist-06',
    text: { id: 'Gerakan serba dipercepat 2x', en: 'Double-speed movements only' },
  },
  {
    id: 'ch-twist-07',
    text: { id: 'Jangan boleh pindah dari tempat berdiri', en: 'Feet planted in one spot' },
  },
  {
    id: 'ch-twist-08',
    text: { id: 'Peragakan seperti robot kaku', en: 'Move like a stiff robot' },
  },
  {
    id: 'ch-twist-09',
    text: { id: 'Hanya pakai ekspresi wajah dan kepala', en: 'Face and head movements only' },
  },
  {
    id: 'ch-twist-10',
    text: { id: 'Gaya dramatis ala sinetron', en: 'Overly dramatic soap-opera style' },
  },
  {
    id: 'ch-twist-11',
    text: { id: 'Sambil berjinjit terus', en: 'Stay on your tiptoes' },
  },
  {
    id: 'ch-twist-12',
    text: { id: 'Gerakan mini serba kecil', en: 'Tiny miniature movements only' },
  },
];

export const ALL_CHARADES_CARDS: readonly CharadesCard[] = [
  // Daily Activities (30)
  { id: 'ch-daily-01', category: 'daily', difficulty: 1, text: { id: 'Menahan bersin di dalam lift', en: 'Holding in a sneeze inside an elevator' } },
  { id: 'ch-daily-02', category: 'daily', difficulty: 1, text: { id: 'Lupa nama orang yang baru menyapa', en: 'Forgetting the name of someone who just greeted you' } },
  { id: 'ch-daily-03', category: 'daily', difficulty: 1, text: { id: 'Membuka tutup botol selai yang macet', en: 'Struggling to open a stuck jam jar' } },
  { id: 'ch-daily-04', category: 'daily', difficulty: 1, text: { id: 'Berjalan di atas lantai yang baru dipel', en: 'Tiptoeing across a freshly mopped floor' } },
  { id: 'ch-daily-05', category: 'daily', difficulty: 1, text: { id: 'Mengucek mata karena kelilipan debu', en: 'Rubbing your eye with dust in it' } },
  { id: 'ch-daily-06', category: 'daily', difficulty: 1, text: { id: 'Menggoreng ikan sambil takut cipratan minyak', en: 'Frying fish while dodging oil splatters' } },
  { id: 'ch-daily-07', category: 'daily', difficulty: 1, text: { id: 'Mencari sinyal HP di pojok ruangan', en: 'Hunting for phone signal in a corner' } },
  { id: 'ch-daily-08', category: 'daily', difficulty: 1, text: { id: 'Memasang benang ke lubang jarum', en: 'Threading a tiny sewing needle' } },
  { id: 'ch-daily-09', category: 'daily', difficulty: 1, text: { id: 'Menahan kantuk saat rapat pagi', en: 'Fighting sleep during a morning meeting' } },
  { id: 'ch-daily-10', category: 'daily', difficulty: 1, text: { id: 'Mengangkat galon air ke dispenser', en: 'Lifting a heavy water jug onto a dispenser' } },
  { id: 'ch-daily-11', category: 'daily', difficulty: 2, text: { id: 'Salah melambaikan tangan ke orang asing', en: 'Waving back at a stranger by mistake' } },
  { id: 'ch-daily-12', category: 'daily', difficulty: 2, text: { id: 'Makan mi kuah panas sambil meniupnya', en: 'Eating piping hot noodle soup' } },
  { id: 'ch-daily-13', category: 'daily', difficulty: 2, text: { id: 'Kaki kesemutan setelah duduk bersila lama', en: 'Walking with pins and needles in your foot' } },
  { id: 'ch-daily-14', category: 'daily', difficulty: 2, text: { id: 'Mengusir nyamuk di kamar gelap', en: 'Swatting a mosquito in a dark room' } },
  { id: 'ch-daily-15', category: 'daily', difficulty: 2, text: { id: 'Ketinggalan kereta dan lari di peron', en: 'Sprinting on the platform after missing a train' } },
  { id: 'ch-daily-16', category: 'daily', difficulty: 2, text: { id: 'Memakai celana jeans yang kekecilan', en: 'Squeezing into tight jeans' } },
  { id: 'ch-daily-17', category: 'daily', difficulty: 2, text: { id: 'Meniup lilin ulang tahun yang susah mati', en: 'Blowing out trick birthday candles' } },
  { id: 'ch-daily-18', category: 'daily', difficulty: 2, text: { id: 'Mengambil pesanan ojol saat hujan deras', en: 'Grabbing a food delivery in pouring rain' } },
  { id: 'ch-daily-19', category: 'daily', difficulty: 2, text: { id: 'Mengupas bawang sambil menahan tangis', en: 'Chopping onions while holding back tears' } },
  { id: 'ch-daily-20', category: 'daily', difficulty: 2, text: { id: 'Menyepir motor saat jas hujan berkibar', en: 'Riding a scooter with a flapping raincoat' } },
  { id: 'ch-daily-21', category: 'daily', difficulty: 3, text: { id: 'Pura-pura sibuk main HP biar tidak diajak ngobrol', en: 'Pretending to text so nobody talks to you' } },
  { id: 'ch-daily-22', category: 'daily', difficulty: 3, text: { id: 'Mengecek dompet setelah makan mahal', en: 'Checking your wallet after an expensive meal' } },
  { id: 'ch-daily-23', category: 'daily', difficulty: 3, text: { id: 'Mengendap-endap pulang tengah malam', en: 'Sneaking back home past midnight' } },
  { id: 'ch-daily-24', category: 'daily', difficulty: 3, text: { id: 'Mencoba selfie dengan sudut paling tirus', en: 'Finding the best selfie angle' } },
  { id: 'ch-daily-25', category: 'daily', difficulty: 3, text: { id: 'Menahan tawa di suasana sangat serius', en: 'Holding back laughter in a serious room' } },
  { id: 'ch-daily-26', category: 'daily', difficulty: 1, text: { id: 'Menggosok gigi sambil setengah tidur', en: 'Brushing teeth while half asleep' } },
  { id: 'ch-daily-27', category: 'daily', difficulty: 1, text: { id: 'Membuka payung yang macet saat gerimis', en: 'Wrestling a jammed umbrella in the rain' } },
  { id: 'ch-daily-28', category: 'daily', difficulty: 2, text: { id: 'Menyusun koper yang terlalu penuh', en: 'Sitting on an overpacked suitcase to zip it' } },
  { id: 'ch-daily-29', category: 'daily', difficulty: 2, text: { id: 'Menggaruk punggung yang susah dijangkau', en: 'Scratching an unreachable itch on your back' } },
  { id: 'ch-daily-30', category: 'daily', difficulty: 3, text: { id: 'Terpeleset kulit pisang lalu pura-pura keren', en: 'Slipping on a banana peel and playing it cool' } },

  // Roles & Characters (30)
  { id: 'ch-roles-01', category: 'roles', difficulty: 1, text: { id: 'Koki yang melempar adonan pizza', en: 'Chef tossing pizza dough' } },
  { id: 'ch-roles-02', category: 'roles', difficulty: 1, text: { id: 'Dokter gigi memeriksa pasien takut', en: 'Dentist examining a nervous patient' } },
  { id: 'ch-roles-03', category: 'roles', difficulty: 1, text: { id: 'Tukang parkir meniup peluit', en: 'Parking attendant blowing a whistle' } },
  { id: 'ch-roles-04', category: 'roles', difficulty: 1, text: { id: 'Barista menuang latte art', en: 'Barista pouring latte art' } },
  { id: 'ch-roles-05', category: 'roles', difficulty: 1, text: { id: 'Fotografer pernikahan mengatur pose', en: 'Wedding photographer directing poses' } },
  { id: 'ch-roles-06', category: 'roles', difficulty: 1, text: { id: 'Pesulap menarik kelinci dari topi', en: 'Magician pulling a rabbit from a hat' } },
  { id: 'ch-roles-07', category: 'roles', difficulty: 1, text: { id: 'Pramugari memperagakan sabuk pengaman', en: 'Flight attendant demonstrating a seatbelt' } },
  { id: 'ch-roles-08', category: 'roles', difficulty: 1, text: { id: 'Pemadam kebakaran memegang selang air', en: 'Firefighter aiming a heavy hose' } },
  { id: 'ch-roles-09', category: 'roles', difficulty: 1, text: { id: 'Wasit sepak bola memberi kartu merah', en: 'Soccer referee showing a red card' } },
  { id: 'ch-roles-10', category: 'roles', difficulty: 1, text: { id: 'Tukang cukur merapikan jenggot', en: 'Barber trimming a beard' } },
  { id: 'ch-roles-11', category: 'roles', difficulty: 2, text: { id: 'Konduktor orkestra yang sangat bersemangat', en: 'Passionate orchestra conductor' } },
  { id: 'ch-roles-12', category: 'roles', difficulty: 2, text: { id: 'Astronot berjalan tanpa gravitasi', en: 'Astronaut walking in zero gravity' } },
  { id: 'ch-roles-13', category: 'roles', difficulty: 2, text: { id: 'Detektif memeriksa jejak pakai kaca pembesar', en: 'Detective inspecting clues with a magnifying glass' } },
  { id: 'ch-roles-14', category: 'roles', difficulty: 2, text: { id: 'Penjual martabak memotong adonan', en: 'Street vendor flipping thick pancakes' } },
  { id: 'ch-roles-15', category: 'roles', difficulty: 2, text: { id: 'Petinju menghindari pukulan di ring', en: 'Boxer dodging punches in the ring' } },
  { id: 'ch-roles-16', category: 'roles', difficulty: 2, text: { id: 'DJ memutar piringan hitam di klub', en: 'Club DJ spinning vinyl turntables' } },
  { id: 'ch-roles-17', category: 'roles', difficulty: 2, text: { id: 'Penyelam berenang di antara terumbu karang', en: 'Scuba diver swimming past coral reefs' } },
  { id: 'ch-roles-18', category: 'roles', difficulty: 2, text: { id: 'Tukang sate mengipas bara api', en: 'Satay griller fanning hot charcoal' } },
  { id: 'ch-roles-19', category: 'roles', difficulty: 2, text: { id: 'Guru menulis di papan tulis yang tinggi', en: 'Teacher reaching high on a chalkboard' } },
  { id: 'ch-roles-20', category: 'roles', difficulty: 2, text: { id: 'Pembalap F1 mengganti gigi cepat', en: 'Formula One driver shifting gears fast' } },
  { id: 'ch-roles-21', category: 'roles', difficulty: 3, text: { id: 'Pencuri museum melewati laser pengaman', en: 'Museum thief dodging security lasers' } },
  { id: 'ch-roles-22', category: 'roles', difficulty: 3, text: { id: 'Pawang hujan mengarahkan awan', en: 'Rain charmer waving clouds away' } },
  { id: 'ch-roles-23', category: 'roles', difficulty: 3, text: { id: 'Binaragawan pamer otot di panggung', en: 'Bodybuilder flexing poses on stage' } },
  { id: 'ch-roles-24', category: 'roles', difficulty: 3, text: { id: 'Kurir paket mencari alamat yang membingungkan', en: 'Delivery courier hunting a hidden house number' } },
  { id: 'ch-roles-25', category: 'roles', difficulty: 3, text: { id: 'Penjinak bom memotong kabel dengan gemetar', en: 'Bomb technician snipping a wire nervously' } },
  { id: 'ch-roles-26', category: 'roles', difficulty: 1, text: { id: 'Nelayan menarik jala ikan berat', en: 'Fisherman hauling a heavy net' } },
  { id: 'ch-roles-27', category: 'roles', difficulty: 2, text: { id: 'Penari balet berputar dengan ujung kaki', en: 'Ballet dancer spinning en pointe' } },
  { id: 'ch-roles-28', category: 'roles', difficulty: 2, text: { id: 'Pematung memahat patung batu', en: 'Sculptor chiseling a stone statue' } },
  { id: 'ch-roles-29', category: 'roles', difficulty: 3, text: { id: 'Pembawa acara berita membaca teleprompter', en: 'News anchor reading a teleprompter' } },
  { id: 'ch-roles-30', category: 'roles', difficulty: 3, text: { id: 'Montir masuk ke kolong mobil', en: 'Mechanic sliding under a car' } },

  // Objects & Animals (30)
  { id: 'ch-objects-01', category: 'objects', difficulty: 1, text: { id: 'Kipas angin yang berputar ke kiri kanan', en: 'Oscillating electric fan' } },
  { id: 'ch-objects-02', category: 'objects', difficulty: 1, text: { id: 'Kucing mengejar titik laser', en: 'Cat chasing a laser dot' } },
  { id: 'ch-objects-03', category: 'objects', difficulty: 1, text: { id: 'Mesin cuci saat mode pengeringan', en: 'Washing machine on spin cycle' } },
  { id: 'ch-objects-04', category: 'objects', difficulty: 1, text: { id: 'Penguin berjalan di atas es licin', en: 'Penguin waddling on slippery ice' } },
  { id: 'ch-objects-05', category: 'objects', difficulty: 1, text: { id: 'Kamera polaroid mencetak foto', en: 'Polaroid camera printing a photo' } },
  { id: 'ch-objects-06', category: 'objects', difficulty: 1, text: { id: 'Kangguru melompat dengan kantongnya', en: 'Kangaroo hopping with a pouch' } },
  { id: 'ch-objects-07', category: 'objects', difficulty: 1, text: { id: 'Pemanggang roti yang melontarkan roti', en: 'Toaster popping up bread slices' } },
  { id: 'ch-objects-08', category: 'objects', difficulty: 1, text: { id: 'Gajah menyemprotkan air pakai belalai', en: 'Elephant spraying water with its trunk' } },
  { id: 'ch-objects-09', category: 'objects', difficulty: 1, text: { id: 'Gitar listrik dimainkan saat konser', en: 'Electric guitar played at a concert' } },
  { id: 'ch-objects-10', category: 'objects', difficulty: 1, text: { id: 'Monyet mengupas pisang', en: 'Monkey peeling a banana' } },
  { id: 'ch-objects-11', category: 'objects', difficulty: 2, text: { id: 'Mesin capit boneka yang hampir dapat', en: 'Claw machine dropping a plushie' } },
  { id: 'ch-objects-12', category: 'objects', difficulty: 2, text: { id: 'Kukang memanjat pohon sangat lambat', en: 'Sloth climbing a tree in slow motion' } },
  { id: 'ch-objects-13', category: 'objects', difficulty: 2, text: { id: 'Pintu otomatis minimarket yang macet', en: 'Glitching automatic convenience store door' } },
  { id: 'ch-objects-14', category: 'objects', difficulty: 2, text: { id: 'Bunglon menangkap lalat dengan lidah', en: 'Chameleon snapping a fly with its tongue' } },
  { id: 'ch-objects-15', category: 'objects', difficulty: 2, text: { id: 'Kursi pijat yang bergetar kencang', en: 'Vibrating massage chair' } },
  { id: 'ch-objects-16', category: 'objects', difficulty: 2, text: { id: 'Gurita membuka tutup toples', en: 'Octopus unscrewing a jar lid' } },
  { id: 'ch-objects-17', category: 'objects', difficulty: 2, text: { id: 'Blender menghancurkan es batu', en: 'Blender crushing ice cubes' } },
  { id: 'ch-objects-18', category: 'objects', difficulty: 2, text: { id: 'Ayam berkokok di pagi hari', en: 'Rooster crowing at sunrise' } },
  { id: 'ch-objects-19', category: 'objects', difficulty: 2, text: { id: 'Jam weker jadul yang berdering keras', en: 'Vintage alarm clock ringing loudly' } },
  { id: 'ch-objects-20', category: 'objects', difficulty: 2, text: { id: 'Anjing menggali lubang di taman', en: 'Dog digging a hole in the yard' } },
  { id: 'ch-objects-21', category: 'objects', difficulty: 3, text: { id: 'T-Rex kesusahan menggaruk hidung', en: 'T-Rex struggling to scratch its nose' } },
  { id: 'ch-objects-22', category: 'objects', difficulty: 3, text: { id: 'Robot penyedot debu menabrak kaki kursi', en: 'Robot vacuum bumping into chair legs' } },
  { id: 'ch-objects-23', category: 'objects', difficulty: 3, text: { id: 'Flamingo berdiri satu kaki tertiup angin', en: 'Flamingo balancing on one leg in the wind' } },
  { id: 'ch-objects-24', category: 'objects', difficulty: 3, text: { id: 'Printer macet saat mau ngeprint tugas', en: 'Paper jam in an office printer' } },
  { id: 'ch-objects-25', category: 'objects', difficulty: 3, text: { id: 'Ular kobra keluar dari keranjang bambu', en: 'Cobra rising from a woven basket' } },
  { id: 'ch-objects-26', category: 'objects', difficulty: 1, text: { id: 'Katak melompat di atas daun teratai', en: 'Frog hopping across lily pads' } },
  { id: 'ch-objects-27', category: 'objects', difficulty: 2, text: { id: 'Ketel air mendidih bersiul nyaring', en: 'Whistling tea kettle boiling over' } },
  { id: 'ch-objects-28', category: 'objects', difficulty: 2, text: { id: 'Kepiting berjalan menyamping di pantai', en: 'Crab scuttling sideways on the beach' } },
  { id: 'ch-objects-29', category: 'objects', difficulty: 3, text: { id: 'Balon tiup promosi bengkel tertiup angin', en: 'Wacky waving inflatable tube man' } },
  { id: 'ch-objects-30', category: 'objects', difficulty: 3, text: { id: 'Mesin fotokopi memindai dokumen', en: 'Photocopier scanning a document' } },

  // Pop Culture & Hangout Situations (30)
  { id: 'ch-pop-01', category: 'pop', difficulty: 1, text: { id: 'Lagi karaoke lagu galau penuh penghayatan', en: 'Singing a heartbreak ballad at karaoke' } },
  { id: 'ch-pop-02', category: 'pop', difficulty: 1, text: { id: 'Spider-Man menembakkan jaring laba-laba', en: 'Spider-Man shooting web-slingers' } },
  { id: 'ch-pop-03', category: 'pop', difficulty: 1, text: { id: 'Main game balap sambil memiringkan badan', en: 'Leaning sideways while playing a racing game' } },
  { id: 'ch-pop-04', category: 'pop', difficulty: 1, text: { id: 'Zombie berjalan mengejar korban', en: 'Zombie shuffling after survivors' } },
  { id: 'ch-pop-05', category: 'pop', difficulty: 1, text: { id: 'Foto bareng teman tapi timer terlalu cepat', en: 'Group photo with a too-fast timer' } },
  { id: 'ch-pop-06', category: 'pop', difficulty: 1, text: { id: 'Naik roller coaster di barisan paling depan', en: 'Riding front row on a roller coaster' } },
  { id: 'ch-pop-07', category: 'pop', difficulty: 1, text: { id: 'Nonton film horor sambil menutup mata', en: 'Watching a horror movie through your fingers' } },
  { id: 'ch-pop-08', category: 'pop', difficulty: 1, text: { id: 'Moonwalk ala Michael Jackson', en: 'Doing the Michael Jackson moonwalk' } },
  { id: 'ch-pop-09', category: 'pop', difficulty: 1, text: { id: 'Naruto berlari dengan tangan di belakang', en: 'Running like Naruto with arms back' } },
  { id: 'ch-pop-10', category: 'pop', difficulty: 1, text: { id: 'Main VR sampai hampir menabrak tembok', en: 'Playing VR and nearly hitting a wall' } },
  { id: 'ch-pop-11', category: 'pop', difficulty: 2, text: { id: 'Membayar tagihan nongkrong pakai QRIS yang lemot', en: 'Waiting for slow QR payment at checkout' } },
  { id: 'ch-pop-12', category: 'pop', difficulty: 2, text: { id: 'Harry Potter mengayunkan tongkat sihir', en: 'Wizard casting a spell with a wand' } },
  { id: 'ch-pop-13', category: 'pop', difficulty: 2, text: { id: 'Berebut potongan gorengan terakhir', en: 'Fighting over the last fried snack on the plate' } },
  { id: 'ch-pop-14', category: 'pop', difficulty: 2, text: { id: 'Menari tarian viral TikTok', en: 'Performing a viral TikTok dance' } },
  { id: 'ch-pop-15', category: 'pop', difficulty: 2, text: { id: 'Menunggu pesanan kopi dipanggil barista', en: 'Waiting for your coffee name to be called' } },
  { id: 'ch-pop-16', category: 'pop', difficulty: 2, text: { id: 'Main UNO dan terkena kartu tambah empat', en: 'Getting hit with a Draw Four card in UNO' } },
  { id: 'ch-pop-17', category: 'pop', difficulty: 2, text: { id: 'Iron Man mendarat dengan satu lutut', en: 'Superhero landing on one knee' } },
  { id: 'ch-pop-18', category: 'pop', difficulty: 2, text: { id: 'Menghindari spoiler film di media sosial', en: 'Dodging movie spoilers on your feed' } },
  { id: 'ch-pop-19', category: 'pop', difficulty: 2, text: { id: 'Mengikuti konser dengan lightstick menyala', en: 'Waving a lightstick at a concert' } },
  { id: 'ch-pop-20', category: 'pop', difficulty: 2, text: { id: 'Membuat konten unboxing paket misteri', en: 'Filming an excited mystery unboxing video' } },
  { id: 'ch-pop-21', category: 'pop', difficulty: 3, text: { id: 'Adegan The Matrix menghindari peluru', en: 'Slow-motion Matrix bullet dodge' } },
  { id: 'ch-pop-22', category: 'pop', difficulty: 3, text: { id: 'Lari dari kejaran penjaga di Subway Surfers', en: 'Sprinting and jumping like Subway Surfers' } },
  { id: 'ch-pop-23', category: 'pop', difficulty: 3, text: { id: 'Jedi bertarung dengan lightsaber', en: 'Jedi dueling with a lightsaber' } },
  { id: 'ch-pop-24', category: 'pop', difficulty: 3, text: { id: 'Teman yang bilang sudah di jalan padahal baru mandi', en: 'Saying on the way while still in the shower' } },
  { id: 'ch-pop-25', category: 'pop', difficulty: 3, text: { id: 'Mencoba menang main basket arcade', en: 'Shooting rapid hoops at an arcade machine' } },
  { id: 'ch-pop-26', category: 'pop', difficulty: 1, text: { id: 'Bermain gitar udara di kamar mandi', en: 'Playing air guitar in the shower' } },
  { id: 'ch-pop-27', category: 'pop', difficulty: 2, text: { id: 'Pura-pura jadi patung saat main lampu merah', en: 'Freezing like a statue in Red Light Green Light' } },
  { id: 'ch-pop-28', category: 'pop', difficulty: 2, text: { id: 'Menangkap bola bowling yang meleset ke selokan', en: 'Bowling a gutter ball with dramatic regret' } },
  { id: 'ch-pop-29', category: 'pop', difficulty: 3, text: { id: 'Karakter game RPG berjalan menabrak tembok tak terlihat', en: 'Video game character walking into an invisible wall' } },
  { id: 'ch-pop-30', category: 'pop', difficulty: 3, text: { id: 'Momen awkward saat nyanyi lagu salah lirik', en: 'Singing the wrong lyrics confidently' } },
];
