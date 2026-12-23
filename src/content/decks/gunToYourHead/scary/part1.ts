import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // === INTENSITY 1 (14 cards) ===
  [
    1,
    ['Menginap semalam di rumah tua kosong yang lantai kayunya selalu berderit seperti langkah kaki di jam 2 pagi', 'Spend one night alone in an empty old house whose wooden floorboards creak like footsteps at 2 AM'],
    ['Tidur di kamar hotel sempit yang lampu kamar mandinya berkedip nyala-mati sendiri setiap pukul 03.00', 'Sleep in a cramped hotel room whose bathroom light flickers on and off by itself every night at 3:00 AM'],
  ],
  [
    1,
    ['Mendengar tiga ketukan pelan dari dalam lemari bajumu saat sendirian di kamar yang terkunci dari dalam', 'Hear three slow knocks from inside your locked bedroom closet while completely alone at night'],
    ['Mendengar keran air kamar mandi terbuka penuh sendiri di tengah malam padahal tuasnya sudah diputar rapat', 'Hear the bathroom faucet blast open by itself at midnight even though you twisted the handle shut'],
  ],
  [
    1,
    ['Tidur dengan satu kaki menjuntai keluar dari tepi kasur tanpa selimut di ruangan yang gelap gulita', 'Sleep with one bare foot dangling off the edge of your bed in a pitch-dark bedroom'],
    ['Tidur menghadap tembok dengan pintu kamar terbuka lebar mengarah langsung ke lorong rumah yang gelap', 'Sleep facing the wall with your bedroom door wide open to a pitch-black hallway'],
  ],
  [
    1,
    ['Keramas dengan mata terpejam penuh selama 2 menit tepat saat listrik rumah padam total tanpa senter', 'Wash your hair with your eyes squeezed shut for 2 full minutes right when the house power cuts out'],
    ['Berjalan ke dapur mengambil air minum jam 2 pagi tanpa menyalakan satu pun lampu atau layar HP', 'Walk to the kitchen for water at 2 AM without turning on a single light or phone screen'],
  ],
  [
    1,
    ['Bangun tidur dan menemukan semua sepatu di rak terbalik menghadap pintu masuk rumahmu', 'Wake up to find every pair of shoes on your rack turned backward facing your front door'],
    ['Bangun tidur dan menemukan semua pintu lemari dapur terbuka lebar membentuk barisan rapi', 'Wake up to find every kitchen cabinet door swung wide open in a neat straight line'],
  ],
  [
    1,
    ['Menginap di kamar kos yang jendelanya selalu berembun membentuk bekas telapak tangan kecil setiap subuh', 'Stay in a boarding room whose window fogs up with a tiny handprint every morning before dawn'],
    ['Menginap di kamar kos yang gantungan bajunya berayun pelan terus-menerus meski AC dan kipas mati total', 'Stay in a boarding room whose clothes hangers sway gently all night with the AC and fan off'],
  ],
  [
    1,
    ['Membaca pesan teks lama di HP almarhum nenekmu yang statusnya tiba-tiba berubah menjadi "Sedang mengetik..."', 'Open your late grandmother’s old chat thread and see the status suddenly change to "Typing..."'],
    ['Menerima panggilan tak terjawab berdurasi 0 detik dari nomor telepon rumahmu sendiri saat kamu di luar kota', 'Get a 0-second missed call from your own home landline number while you are out of town'],
  ],
  [
    1,
    ['Melihat pantulanmu di kaca jendela kereta malam mengedipkan mata sepersekian detik lebih lambat darimu', 'See your reflection in a night train window blink a split second later than your real eyes'],
    ['Melihat bayanganmu di trotoar memanjang ke arah yang berlawanan dengan posisi lampu jalan di atasmu', 'See your sidewalk shadow stretch toward the streetlight instead of away from it'],
  ],
  [
    1,
    ['Tertidur di sofa ruang tamu dan terbangun karena suara televisi menyala sendiri di saluran semut statis', 'Fall asleep on the living room sofa and wake up to the TV blasting white static snow by itself'],
    ['Tertidur di ruang kerja dan terbangun karena printer menyala sendiri mencetak 5 lembar kertas hitam pekat', 'Fall asleep at your desk and wake up to the printer spitting out 5 solid black pages by itself'],
  ],
  [
    1,
    ['Masuk ke lift gedung tua sendirian lalu tombol lantai 13 menyala sendiri meski gedung itu hanya 10 lantai', 'Step into an old elevator alone and watch the 13th-floor button light up in a 10-story building'],
    ['Turun lewat tangga darurat apartemen yang lampunya hanya menyala saat mendengar suara langkah kakimu', 'Walk down an apartment stairwell where the motion lights only flick on two flights above you'],
  ],
  [
    1,
    ['Menemukan satu helai rambut panjang basah tersangkut di sikat gigimu padahal kamu tinggal sendirian', 'Find a single long wet hair tangled in your toothbrush even though you live completely alone'],
    ['Menemukan bekas gigitan rapi di apel yang baru kamu taruh di meja dapur 10 menit lalu', 'Find a clean bite mark in an apple you left on the kitchen counter 10 minutes ago'],
  ],
  [
    1,
    ['Duduk di taman malam yang sepi dan mencium bau parfum melati pekat tepat di sampingmu tanpa ada orang', 'Sit in an empty park at night and smell thick jasmine perfume right beside you with nobody there'],
    ['Berjalan melewati terowongan pejalan kaki dan mendengar gema langkah kaki kedua tepat satu detik di belakangmu', 'Walk through an empty underpass and hear a second pair of footsteps echo one second behind yours'],
  ],
  [
    1,
    ['Melihat foto selfie lamamu di galeri dan baru sadar ada siluet orang berdiri di ambang pintu belakang', 'Scroll through old selfies in your phone and spot a dark silhouette standing in the doorway behind you'],
    ['Memutar ulang rekaman suara rapat kerjamu dan mendengar suara berbisik menyebut namamu di sela keheningan', 'Replay a recorded work meeting and hear a quiet whisper say your name during a silent pause'],
  ],
  [
    1,
    ['Bermimpi sedang mencari kamar mandi di rumahmu sendiri tapi semua pintunya hanya mengarah ke lemari kosong', 'Dream you are looking for the bathroom in your own house, but every door opens to an empty closet'],
    ['Bermimpi gigimu goyang semua lalu copot satu per satu ke telapak tanganmu tanpa ada setetes darah pun', 'Dream all your teeth loosen and fall into your palm one by one without a single drop of blood'],
  ],

  // === INTENSITY 2 (14 cards) ===
  [
    2,
    ['Menonton film horor terseram sendirian di ruang tamu gelap gulita tanpa HP dan tanpa menyalakan lampu', 'Watch the scariest horror movie alone in a pitch-dark living room with no phone and no lights'],
    ['Berjalan kaki pulang melewati gang pemakaman sempit pukul 00.00 tanpa senter sambil menahan napas', 'Walk home alone through a narrow graveyard alley at midnight without a flashlight'],
  ],
  [
    2,
    ['Menoleh ke kaca spion tengah mobil malam hari dan melihat siluet hitam duduk tegak di kursi belakang', 'Glance in your car rearview mirror at night and see a dark silhouette sitting upright in the back seat'],
    ['Membuka kamera depan HP di kamar gelap dan melihat wajah pucat bermata lebar mengintip dari balik bahumu', 'Open your front phone camera in a dark room and see a pale wide-eyed face peeking over your shoulder'],
  ],
  [
    2,
    ['Tinggal di kosan murah yang penghuninya selalu kabur tengah malam tanpa membawa koper dan tanpa pamit', 'Live in a cheap boarding house where tenants flee overnight leaving their luggage behind'],
    ['Kerja shift malam sendirian di gedung kantor tua yang lift-nya selalu berhenti dan terbuka di lantai kosong', 'Work the night shift alone in an old office building whose elevator opens on empty floors'],
  ],
  [
    2,
    ['Menerima telepon dari nomor tidak dikenal yang hanya berisi suara napas berat dan basah selama 3 menit', 'Answer a call from an unknown number with only slow, wet heavy breathing on the line for 3 minutes'],
    ['Menerima pesan WhatsApp dari nomor mendiang temanmu bertuliskan "Aku sudah di depan pagar, buka pintunya"', 'Receive a text from your late friend’s number saying "I am outside your gate, open the door"'],
  ],
  [
    2,
    ['Memiliki boneka porselen warisan yang posisi kepala dan matanya bergeser menghadap kasurmu setiap pagi', 'Own an antique porcelain doll whose head and eyes turn slightly toward your bed every morning'],
    ['Memiliki cermin kayu tua yang pantulannya tetap diam menatapmu setengah detik setelah kamu membalikkan badan', 'Own an old wooden mirror whose reflection keeps staring at you half a second after you turn away'],
  ],
  [
    2,
    ['Pindah ke rumah besar berharga setengah pasaran karena bekas lokasi pembunuhan, tapi setiap malam lantai berdarah tipis', 'Buy a half-price mansion with a murder history, but faint blood droplets appear on the floor every night'],
    ['Menyewa apartemen mahal yang sempit, tapi guci abu penghuni lama disegel di dalam dinding dan berbisik jam 3 pagi', 'Rent a pricey cramped studio, but the former tenant’s urn is sealed in the wall and whispers at 3 AM'],
  ],
  [
    2,
    ['Foto bareng teman-teman di ruang tamu dan di hasilnya terlihat tangan pucat berjari panjang merangkul pundakmu', 'Take a group photo in your living room and spot a pale, long-fingered hand resting on your shoulder'],
    ['Merekam voice note untuk catatan kerja dan di belakang suaramu terdengar bisikan parau menyuruhmu diam', 'Record a voice memo for work and hear a raspy whisper right behind your voice telling you to shut up'],
  ],
  [
    2,
    ['Menyetir di jalan tol berkabut tengah malam saat GPS memaksa belok ke jalan tanah buntu tanpa lampu jalan', 'Drive a foggy midnight highway when your GPS forces a turn onto an unlit dead-end dirt road'],
    ['Berhenti di rest area kosong pukul 02.00 karena ban bocor sementara lampu toilet umum berkedip liar', 'Pull over at a deserted 2 AM rest stop with a flat tire while the restroom lights strobe wildly'],
  ],
  [
    2,
    ['Kucing peliharaanmu terus mendesis dan mencakar udara ke satu sudut plafon kosong setiap pukul 01.00 sampai 03.00', 'Your cat hisses and swipes at the same empty ceiling corner every night from 1:00 AM to 3:00 AM'],
    ['Anjing tetangga selalu melolong menghadap jendela kamarmu setiap tengah malam sampai tenggorokannya serak', 'The neighbor’s dog howls straight at your bedroom window every midnight until its throat goes hoarse'],
  ],
  [
    2,
    ['Bertemu kembaran identikmu di peron stasiun kereta yang menyeringai lebar lalu menghilang di balik tiang', 'Spot your exact doppelganger on a train platform grinning wide before vanishing behind a pillar'],
    ['Bertemu orang asing di kafe yang tahu semua nama panggilan masa kecilmu dan warna sprei kamarmu hari ini', 'Meet a stranger at a cafe who knows all your childhood nicknames and today’s bedsheet color'],
  ],
  [
    2,
    ['Ikut uji nyali di gedung sekolah terbengkalai tapi teman-temanmu mengunci pintu dari luar dan lari pulang', 'Join a ghost hunt at an abandoned school, only for your friends to lock the door outside and bolt'],
    ['Duduk sendirian di ruang kelas paling angker selama 15 menit dengan mata tertutup sambil merekam audio', 'Sit alone in the most haunted classroom for 15 minutes blindfolded while recording audio'],
  ],
  [
    2,
    ['Mendengar ketukan kuku tajam dari sisi luar kaca jendela kamar apartemenmu yang berada di lantai 4', 'Hear sharp fingernail tapping from the outside glass of your 4th-floor apartment window'],
    ['Mendengar bisikan lirih menyebut namamu keluar dari kisi-kisi AC kamar tidur saat rumah sedang mati lampu', 'Hear a faint whisper calling your name through your bedroom AC vent during a blackout'],
  ],
  [
    2,
    ['Menonton ulang rekaman video ulang tahunmu 10 tahun lalu dan melihat sosok pucat mengintip dari balik jendela taman', 'Rewatch your 10-year-old birthday video and notice a pale figure peering through the garden window'],
    ['Membaca kliping koran lama di loteng dan sadar rumahmu dulu adalah tempat tiga penghuni menghilang tanpa jejak', 'Read an old newspaper clipping in your attic and realize three past owners vanished in your house'],
  ],
  [
    2,
    ['Bangun dari tidur siang di kamar yang panas karena merasa ada napas sedingin es menyentuh daun telingamu', 'Wake up from an afternoon nap feeling an ice-cold breath brush directly against your earlobe'],
    ['Terbangun di tengah malam dan sadar selimutmu ditarik perlahan ke bawah kasur oleh tangan tak terlihat', 'Wake up at midnight as your blanket is slowly tugged down toward the space under your bed'],
  ],

  // === INTENSITY 3 (14 cards) ===
  [
    3,
    ['Membuka pintu depan saat ada ketukan keras jam 2 pagi meski layar CCTV teras tidak memperlihatkan siapa pun', 'Open the front door to loud 2 AM knocking even though the porch camera shows an empty doorstep'],
    ['Mengunci pintu depan saat ada ketukan keras jam 2 pagi, tapi suara ketukannya langsung berpindah ke kaca jendela lantai dua', 'Keep your front door locked at 2 AM knocking, only for the tapping to shift instantly to your upstairs window'],
  ],
  [
    3,
    ['Bermain papan pemanggil arwah bersama teman lalu lilinnya padam mendadak sebelum sesi ditutup dengan pamitan', 'Play a spirit board with friends and the candle blows out before you close the session properly'],
    ['Terbangun dalam kondisi ketindihan total saat sesosok bayangan setinggi plafon berdiri persis di ujung kasurmu', 'Wake up in total sleep paralysis with a ceiling-tall shadow figure standing right at the foot of your bed'],
  ],
  [
    3,
    ['Mencium bau anyir darah dan melati menyengat setiap pukul 01.00 di ruang tamu dan bau itu menempel di bajumu', 'Smell raw blood and thick jasmine every night at 1:00 AM in your living room, clinging to your clothes'],
    ['Mendengar suara kelereng jatuh dan menggelinding tepat di atas plafon kamarmu setiap kali kamu memejamkan mata', 'Hear marbles drop and roll across your bedroom ceiling every single time you close your eyes to sleep'],
  ],
  [
    3,
    ['Menginap semalam di vila pegunungan yang dibangun di atas kuburan massal tanpa sinyal HP dan tanpa listrik', 'Spend a night at a mountain villa built over a mass grave with zero phone signal and no electricity'],
    ['Berkemah sendirian di lereng gunung berkabut pada malam Jumat dengan jarak tenda 500 meter dari rombongan', 'Camp alone on a foggy mountain slope on a Friday night, pitched 500 meters away from your group'],
  ],
  [
    3,
    ['Mendengar suara tawa anak kecil berlari di teras rumahmu saat hujan deras jam 3 pagi padahal pagar digembok', 'Hear a child giggling and running on your porch during a 3 AM storm while the front gate is padlocked'],
    ['Mendengar suara persis ibumu memanggilmu turun ke ruang bawah tanah padahal ibumu sedang di luar negeri', 'Hear your mother’s exact voice calling you down to the basement while she is overseas'],
  ],
  [
    3,
    ['Menjadi orang pertama yang wajib turun ke ruang bawah tanah gelap tanpa senter saat listrik gedung padam', 'Be the first person forced to walk down into a pitch-black basement with no light during a blackout'],
    ['Berlari masuk ke hutan pinus gelap saat dikejar sosok bertopeng meski kunci mobil masih ada di sakumu', 'Sprint blindly into dark pine woods from a masked figure even though your car keys are in your pocket'],
  ],
  [
    3,
    ['Menemukan ruang rahasia tersembunyi di balik lemari rumah kontrakamu yang pintunya dirantai dan digembok berkarat', 'Find a hidden room behind your rental’s wardrobe sealed with heavy rusted chains and a padlock'],
    ['Menemukan buku harian berbercak darah kering di laci meja kerjamu yang berisi jadwal kegiatanmu seminggu terakhir', 'Find a dried-blood-stained diary in your desk drawer detailing your exact schedule from last week'],
  ],
  [
    3,
    ['Bisa melihat wujud hantu berwajah hancur secara jelas di jalanan setiap hari dan mereka sadar kamu melihatnya', 'See mangled ghosts clearly on every street daily, and every single one knows you can see them'],
    ['Tidak bisa melihat hantu di sekitarmu selamanya, tapi jari-jari sedingin es selalu meraba tengkuk dan bahumu tiap malam', 'Never see the ghosts around you, while ice-cold fingers slowly trace the back of your neck and shoulders nightly'],
  ],
  [
    3,
    ['Menjawab bisikan lirih dari balik pintu kamar mandi yang terkunci dengan bertanya "Siapa di dalam?"', 'Answer a raspy whisper behind the locked bathroom door by asking "Who is inside?"'],
    ['Membeku diam tanpa suara di depan pintu kamar mandi selama 20 menit sampai suara napasnya berhenti sendiri', 'Freeze in dead silence outside the bathroom door for 20 minutes until the breathing stops on its own'],
  ],
  [
    3,
    ['Terbangun pukul 03.33 dengan semua jam dinding dan jam HP membeku di angka yang sama sampai matahari terbit', 'Wake up at 03:33 with every wall clock and phone frozen at that exact minute until sunrise'],
    ['Terbangun karena bau tanah kuburan basah dan kelopak bunga kamboja menumpuk di atas dadamu di kamar lantai dua', 'Wake up to the smell of wet grave soil and frangipani petals piled on your chest in your upstairs bed'],
  ],
  [
    3,
    ['Menemukan foto keluargamu tergantung rapi di dinding rumah kosong terbengkalai yang belum pernah kamu datangi', 'Find your family portrait hanging neatly on the wall of an abandoned house you have never visited'],
    ['Menemukan nama lengkap serta tanggal lahirmu terpahat jelas di batu nisan berlumut bertahun 1890', 'Find your exact full name and birth date carved cleanly into a mossy 1890 tombstone'],
  ],
  [
    3,
    ['Melihat bayanganmu sendiri di dinding kamar tetap berdiri tegak saat kamu sudah melangkah menjauh ke pintu', 'Watch your own shadow stay frozen upright on the bedroom wall after you walk away toward the door'],
    ['Melihat pantulan dirimu di kacamata hitam temanmu menyeringai lebar padahal wajahmu sedang datar dan tegang', 'See your reflection in a friend’s sunglasses grinning ear to ear while your real face is stone-cold'],
  ],
  [
    3,
    ['Menemukan boneka jerami kecil tertusuk jarum dan terikat benang merah tepat di depan pintu kosanmu pagi hari', 'Find a small straw doll pierced with needles and bound in red thread outside your door at dawn'],
    ['Menemukan jejak telapak kaki telanjang berlumpur basah mengarah dari pintu depan lurus ke bawah ranjangmu', 'Find wet, muddy bare footprints leading straight from your front door under your bed'],
  ],
  [
    3,
    ['Mendengar alunan musik gamelan pelan dari kebun belakang yang kosong setiap malam Jumat pukul 00.00', 'Hear faint gamelan music drifting from your empty backyard every Friday at midnight'],
    ['Melihat kursi goyang kayu di teras rumah kosong sebelah berayun kencang sendiri meski udara malam sunyi total', 'Watch a wooden rocking chair on the empty house’s porch rock violently with zero wind'],
  ],

  // === INTENSITY 4 (14 cards) ===
  [
    4,
    ['Terjebak di lift mati selama 2 jam bersama satu orang asing yang terus menempelkan wajahnya ke sudut tembok sambil tersenyum', 'Trapped in a dead elevator for 2 hours with a stranger pressing their smiling face into the wall corner'],
    ['Tersesat di hutan berkabut tebal saat senja dengan baterai HP 3% sambil mendengar langkah kaki mengitari semak', 'Lost in a thick foggy forest at dusk with 3% battery while heavy footsteps circle your bushes'],
  ],
  [
    4,
    ['Bermalam sendirian selama 8 jam di ruang penyimpanan jenazah rumah sakit yang seluruh lampunya dipadamkan', 'Spend 8 hours alone overnight inside a pitch-black hospital morgue with all power shut off'],
    ['Menggali kuburan tua seorang diri di tengah malam untuk mengambil kembali cincin pusaka yang terjatuh ke dalamnya', 'Dig up an old grave alone at midnight to retrieve a family heirloom ring that fell inside'],
  ],
  [
    4,
    ['Mengetahui jadwal tepat jam berapa sosok penghuni rumahmu muncul setiap hari, tapi ia selalu duduk di dadamu 10 menit', 'Know the exact minute your house entity appears daily, as it sits silently on your chest for 10 minutes'],
    ['Tidak pernah tahu kapan sosok penghuni rumahmu muncul, tapi ia selalu melompat dua inci di depan wajahmu saat gelap', 'Never know when your house entity appears, only that it lunges two inches from your face whenever lights go out'],
  ],
  [
    4,
    ['Dikunci di ruangan kedap suara yang gelap gulita selama 1 jam sementara cakar panjang menggaruk pintu kayu dari luar', 'Locked in a pitch-black soundproof room for 1 hour while long claws slowly gouge the wooden door'],
    ['Berlari di koridor rumah sakit tanpa ujung selama 1 jam dikejar langkah kaki berlari cepat tepat di belakang punggungmu', 'Sprint down an endless dark hospital corridor for 1 hour with heavy footsteps charging right behind you'],
  ],
  [
    4,
    ['Menghadapi pembunuh berpisau daging di kabin kayu terpencil tanpa sinyal HP hingga fajar tiba', 'Survive a cleaver-wielding masked killer in an isolated cabin with no signal until sunrise'],
    ['Menghadapi iblis yang merasuki sahabat-sahabatmu satu per satu dan memaksa kalian saling membunuh', 'Survive a demon possessing your closest friends one by one and forcing them to hunt each other'],
  ],
  [
    4,
    ['Menonton rekaman CCTV ruang tamu semalam dan melihat dirimu sendiri berdiri kaku menatap lensa kamera selama 3 jam', 'Watch last night’s living room CCTV and see yourself standing stiffly staring into the lens for 3 hours'],
    ['Menonton rekaman CCTV kamarmu semalam dan melihat sosok kurus merangkak keluar dari kolong kasur saat kamu tidur', 'Watch last night’s bedroom CCTV and see a gaunt figure crawl out from under your bed while you sleep'],
  ],
  [
    4,
    ['Bertahan hidup 3 hari di pulau terpencil tanpa listrik setelah radio menyiarkan seorang pembunuh berantai kabur ke sana', 'Survive 3 days on a blacked-out island after the radio warns a serial killer swam ashore there'],
    ['Bertahan hidup di kapal pesiar mati lampu selama 3 hari sementara penumpang menghilang satu per satu meninggalkan bercak darah', 'Survive 3 days on a dead cruise ship as passengers vanish one by one leaving wet blood trails'],
  ],
  [
    4,
    ['Berjalan menyusuri lorong rumah sakit jiwa terbengkalai seorang diri menggunakan senter yang nyalanya terus meredup', 'Walk alone down a condemned asylum corridor with a dying flashlight that keeps flickering out'],
    ['Tidur telentang semalaman di dalam peti mati kayu tertutup paku yang hanya disisakan dua lubang napas kecil', 'Spend an entire night sealed inside a nailed wooden coffin with only two tiny breathing holes'],
  ],
  [
    4,
    ['Menerima pesan teks "Jangan menoleh ke belakang, ia tepat di belakangmu" saat menuruni tangga darurat yang gelap', 'Receive a text saying "Do not turn around, it is right behind you" while walking down dark stairs'],
    ['Menerima pesan suara dari HP temanmu berisi jeritan panik dan suara tulang patah sebelum sambungan terputus', 'Receive a voicemail from a friend’s phone filled with frantic screaming and snapping bones before cutting off'],
  ],
  [
    4,
    ['Memilih satu nama temanmu untuk dijadikan umpan agar kalian berempat bisa kabur keluar dari rumah berhantu', 'Pick one friend by name to act as bait so the rest of you can escape a haunted house alive'],
    ['Tinggal paling belakang menahan gagang pintu kayu yang digedor keras agar seluruh temanmu sempat kabur menyelamatkan diri', 'Stay behind holding a violently shaking door shut so all your friends can escape safely'],
  ],
  [
    4,
    ['Terjebak dalam pengulangan waktu tengah malam di mana pembunuhan brutal di kamar sebelah terus terjadi setiap 30 menit', 'Trapped in a midnight time loop where the same brutal murder next door repeats every 30 minutes'],
    ['Masuk ke dunia balik cermin di mana seluruh keluargamu bersikap normal tetapi kedua rongga matanya kosong hitam pekat', 'Step into a mirror world where your entire family acts normal except both eye sockets are pitch-black voids'],
  ],
  [
    4,
    ['Harus mencabut satu kuku jarimu sendiri dengan tang setiap bulan agar suara jeritan di bawah lantai rumahmu berhenti', 'Pull out one of your own fingernails with pliers each month to silence the screaming beneath your floorboards'],
    ['Harus menelan segelas air rendaman bunga kuburan setiap bulan purnama agar bayangan hitam tidak mencekikmu saat tidur', 'Drink a glass of murky graveyard flower water every full moon so the shadow figure does not choke you asleep'],
  ],
  [
    4,
    ['Menjadi saksi mata satu-satunya kejadian pembunuhan di apartemenmu, lalu pelakunya mengetuk pintumu tiap malam sambil tersenyum', 'Survive witnessing a murder in your hall, only for the killer to knock on your door nightly just smiling'],
    ['Menyadari dokter bedah yang akan membiusmu di ruang operasi membisikkan "Kali ini kamu tidak akan bangun lagi"', 'Hear your surgeon whisper "You are not waking up from this one" just as the anesthesia hits your veins'],
  ],
  [
    4,
    ['Tinggal di rumah yang semua cerminnya harus ditutup kain hitam karena jika terbuka, pantulanmu akan keluar mencekikmu', 'Live in a house where every mirror must stay draped in black cloth, or your reflection steps out to strangle you'],
    ['Tinggal di rumah yang lampu luarnya tidak boleh padam sedetik pun, karena saat gelap total ratusan tangan mengetuk jendela', 'Live in a house where porch lights must never go out, or hundreds of pale hands slap every window at once'],
  ],

  // === INTENSITY 5 (14 cards) ===
  [
    5,
    ['Menerima warisan rumah mewah senilai Rp 20 miliar dengan syarat kamu tidak boleh membuka satu pintu besi terkunci seumur hidup', 'Inherit a $2 million mansion on the strict condition you never open one rusted iron door for life'],
    ['Menerima uang tunai Rp 15 miliar hari ini, tetapi setiap malam sosok berjubah basah berdiri menatapmu 5 sentimeter dari kasur', 'Receive $1.5 million in cash today, but a soaking wet figure stands staring 2 inches from your bed every night'],
  ],
  [
    5,
    ['Menjual seluruh ingatan bahagiamu selama 3 tahun terakhir agar makhluk tanpa wajah berhenti memburu nyawamu', 'Trade away your last 3 years of happy memories so a faceless entity stops hunting you down'],
    ['Menghadapi teror fisik berupa cakaran dan cekikan setiap malam selama setahun penuh tanpa boleh bercerita ke siapa pun', 'Endure nightly clawing and choking from an unseen entity for a full year without telling a single soul'],
  ],
  [
    5,
    ['Menyegel kutukan keluargamu selamanya dengan syarat kamu harus tinggal sendirian di rumah keramat hingga mati', 'Seal away your family curse forever, but you must live completely alone in a cursed house until death'],
    ['Lolos dari rumah keramat keluarga dan hidup kaya raya, tapi setiap malam entitas menempel di punggungmu mencuri 1 jam ingatan', 'Walk away rich from a cursed family house, but an entity clings to your back every midnight stealing 1 hour of memory'],
  ],
  [
    5,
    ['Menerima kemampuan menyembuhkan penyakit siapa pun dengan sentuhan, tapi setiap sembuh satu gigi atau kukumu copot permanen', 'Gain the power to cure any fatal illness by touch, but one of your teeth or nails falls out permanently each time'],
    ['Menerima kemampuan mengetahui hari kematian semua orang di sekitarmu, tapi kamu mendengar suara teriakan sekarat mereka tiap malam', 'Know the exact death date of everyone you meet, but hear their dying screams echoing in your head every night'],
  ],
  [
    5,
    ['Dibayar Rp 10 miliar untuk menjaga mayat di ruang pendingin bawah tanah selama 7 hari tanpa listrik, padahal mayat itu bernapas pelan', 'Get paid $1 million to guard a corpse in a dark basement for 7 days, knowing it breathes slowly every hour'],
    ['Dibayar Rp 10 miliar untuk tinggal di dalam rumah sakit tua terkunci selama 7 hari bersama lima manekin yang berpindah ruangan sendiri', 'Get paid $1 million to stay locked inside a dead hospital for 7 days with five mannequins that stalk you'],
  ],
  [
    5,
    ['Terbangun di dalam peti mati 2 meter di bawah tanah dengan ponsel berisi baterai 5% dan oksigen hanya cukup untuk 45 menit', 'Wake up buried 6 feet underground inside a coffin with 5% phone battery and only 45 minutes of air left'],
    ['Terbangun terikat di kursi gudang gelap sementara seseorang mengasah gergaji besi di sudut ruangan sambil memanggil namamu', 'Wake up tied to a chair in a dark warehouse while someone sharpens a hacksaw in the corner calling your name'],
  ],
  [
    5,
    ['Menyadari pasangan hidupmu telah digantikan doppelganger yang kulitnya mulai mengelupas dan memohon agar kamu tidak melaporkannya', 'Realize your spouse was replaced by a doppelganger whose skin is peeling off while begging you to stay silent'],
    ['Menyadari anak atau adik kandungmu sendiri terus merangkak di plafon rumah saat malam dan memanggilmu turun ke sumur tua', 'Discover your own younger sibling crawling across the ceiling at night beckoning you down into an old well'],
  ],
  [
    5,
    ['Menandatangani perjanjian darah agar selamat dari kecelakaan maut, tapi setiap tengah malam kamu harus memberi makan bayanganmu daging mentah', 'Sign a blood pact to survive a fatal crash, but you must feed your shadow raw meat every midnight or lose a limb'],
    ['Menandatangani perjanjian agar orang tuamu sembuh total, tapi ingatan tentang wajahmu perlahan terhapus dari pikiran semua orang', 'Sign a pact to heal your dying parents, but everyone on Earth gradually forgets your face and existence'],
  ],
  [
    5,
    ['Hidup abadi dengan tubuh yang selalu bugar dan muda, tapi setiap 10 tahun kamu harus mengubur hidup-hidup satu orang yang kamu cintai', 'Live forever in a healthy young body, but you must bury one loved one alive every 10 years to stay alive'],
    ['Mati dengan tenang malam ini di usia muda demi menyelamatkan seluruh kota dari wabah parasit yang memakan otak manusia', 'Die peacefully tonight in your sleep to stop a brain-eating parasite outbreak from wiping out your entire city'],
  ],
  [
    5,
    ['Setiap kali kamu tidur lebih dari 3 jam, kamu terbangun di tubuh seorang korban pembunuhan beberapa menit sebelum ia dibunuh', 'Every time you sleep past 3 hours, you wake up inside a murder victim’s body minutes before they are killed'],
    ['Setiap kali kamu berkaca lebih dari 10 detik, sosok di cermin keluar menggantikanmu selama 1 jam untuk melukai orang di sekitarmu', 'Every time you look in a mirror past 10 seconds, your reflection swaps places with you for 1 hour to hurt people'],
  ],
  [
    5,
    ['Mendengar suara detak jantung keras dari balik tembok kamarmu yang semakin cepat tiap kali kamu bertengkar dengan siapa pun', 'Hear a loud human heartbeat behind your bedroom wall that speeds up violently every time you argue with someone'],
    ['Merasakan cacing halus bergerak di bawah kulit lenganmu setiap kali kamu berbohong, dan semakin besar jika kamu tidak mengaku', 'Feel thin worms squirming under your forearm skin every time you lie, growing larger until you confess'],
  ],
  [
    5,
    ['Diselamatkan dari penyekapan oleh orang asing, tapi saat masuk mobilnya kamu melihat foto dirimu tertempel penuh di dashboard-nya', 'Get rescued from a kidnapper by a stranger, then spot dozens of candid photos of yourself taped to his dashboard'],
    ['Berhasil kabur dari rumah pembunuh ke kantor polisi terdekat, tapi petugas piketnya memakai jam tangan milik pembunuh itu', 'Escape a killer’s house to the nearest police station, only to see the desk officer wearing the killer’s exact watch'],
  ],
  [
    5,
    ['Menukar kedua bola matamu agar bisa melihat masa depan secara akurat, tapi kamu hanya melihat kematian mengerikan orang yang kamu tatap', 'Trade your eyes for psychic sight, but every person you touch flashes a vivid vision of their gruesome death'],
    ['Menukar pita suaramu agar bisa mendengar pikiran orang lain, tapi 80% suara di kepalamu adalah bisikan orang mati yang minta dikubur ulang', 'Trade your vocal cords to read minds, but 80% of the voices are dead people begging to be dug up and reburied'],
  ],
  [
    5,
    ['Terbangun di rumah sakit jiwa dengan ingatan utuh siapa dirimu, tapi semua dokter dan keluargamu bersikeras kamu pasien psikopat selama 10 tahun', 'Wake up in a psych ward with all your real memories, while doctors and family insist you were a killer for 10 years'],
    ['Terbangun di rumahmu sendiri dengan seluruh dunia tampak normal, tapi setiap orang yang kamu sentuh tubuhnya dingin membeku seperti mayat', 'Wake up at home in a seemingly normal world, except everyone you touch feels ice-cold and stiff like a fresh corpse'],
  ],
];

export const gunScaryPart1: ReturnType<typeof packSimple> = packSimple('gtyh-scr', ['scary'], rows, 1);
