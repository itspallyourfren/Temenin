import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // Intensity 1 (14 cards)
  [
    1,
    ['Pasangan selalu sibuk kerja 12 jam sehari tapi 100% setia padamu', 'Partner works 12-hour days nonstop but stays 100% loyal to you'],
    ['Pasangan punya banyak waktu luang tapi gampang cemburu tiap kamu keluar', 'Partner has tons of free time but gets jealous whenever you go out'],
  ],
  [
    1,
    ['Kencan makan malam di restoran mahal tapi suasana kaku dan canggung', 'Fancy restaurant dinner date where the conversation feels stiff'],
    ['Kencan makan mi ayam pinggir jalan tapi ngakak bareng sampai malam', 'Street-noodle date laughing together nonstop until late at night'],
  ],
  [
    1,
    ['Pasangan jago masak enak setiap hari tapi malas mencuci piring kotor', 'Partner cooks amazing meals daily but never washes dirty dishes'],
    ['Pasangan super rapi soal rumah tapi cuma bisa masak mi instan dan telur', 'Partner keeps the house spotless but can only cook instant noodles'],
  ],
  [
    1,
    ['Selalu dapat kado barang bermerek mahal tanpa pernah ada ucapan manis', 'Always receive expensive branded gifts with zero sweet notes'],
    ['Selalu dapat surat cinta tulisan tangan tiap bulan tanpa kado mewah', 'Always receive handwritten love letters monthly with no fancy gifts'],
  ],
  [
    1,
    ['Kencan nonton konser musik penuh sesak dan berkeringat bareng ribuan orang', 'Date at a packed, sweaty music concert surrounded by thousands'],
    ['Kencan piknik tenang di taman sore hari sambil bawa bekal sendiri', 'Date having a quiet sunset picnic at the park with homemade snacks'],
  ],
  [
    1,
    ['Pasangan unggah foto kalian berdua di media sosial setiap akhir pekan', 'Partner posts couple photos of you two online every single weekend'],
    ['Pasangan menjaga hubungan 100% privat tanpa satu pun foto kalian di medsos', 'Partner keeps the relationship 100% private with zero couple posts'],
  ],
  [
    1,
    ['Kencan masak makan malam bareng di dapur kos yang sempit dan panas', 'Cook dinner together in a cramped, hot tiny kitchen'],
    ['Kencan keliling kota naik motor di malam hari tanpa tujuan jelas', 'Ride a motorbike around the city at night with no destination'],
  ],
  [
    1,
    ['Dapat pesan selamat pagi tiap jam 6 tepat setiap hari tanpa pernah bolong', 'Get a good-morning text at 6 AM sharp every day without fail'],
    ['Dapat kiriman camilan favorit ke kantor atau rumah tanpa diminta dulu', 'Get surprise favorite snacks delivered to your place without asking'],
  ],
  [
    1,
    ['Pasangan selalu minta disuapin setiap kali kalian makan berdua di rumah', 'Partner always asks to be hand-fed whenever you eat together at home'],
    ['Pasangan bilang nggak lapar tapi selalu comot setengah isi piringmu', 'Partner says they are not hungry then eats half of your plate'],
  ],
  [
    1,
    ['Saling tukar jaket atau hoodie saat kehujanan dan kedinginan di jalan', 'Swap hoodies whenever you get caught in cold rain together'],
    ['Berbagi satu payung lipat kecil saat hujan deras dan bahu basah sebelah', 'Share one tiny folding umbrella in heavy rain with soaked shoulders'],
  ],
  [
    1,
    ['Kencan main gim berdua di ruang tamu seharian penuh sambil pesan makanan', 'Stay-in gaming marathon date on the couch all day with delivery food'],
    ['Kencan jalan kaki keliling museum dan toko buku dari siang sampai sore', 'Walk around museums and bookstores together all afternoon'],
  ],
  [
    1,
    ['Selalu foto berdua dengan pose konyol setiap kali pergi ke tempat baru', 'Always take goofy couple selfies at every new spot you visit'],
    ['Selalu lupa foto berdua saking asyiknya mengobrol berjam-jam', 'Always forget to take photos because you get lost talking for hours'],
  ],
  [
    1,
    ['Pasangan selalu pilih film horor tiap malam minggu meski kamu penakut', 'Partner picks horror movies every Saturday even if you scare easily'],
    ['Pasangan selalu pilih komedi romantis yang alurnya sudah ketebak di menit awal', 'Partner picks predictable rom-coms every weekend without fail'],
  ],
  [
    1,
    ['Pasangan suka menyanyi kencang di kamar mandi setiap pagi selama 20 menit', 'Partner belts out songs loudly in the shower for 20 minutes every morning'],
    ['Pasangan suka bicara sendiri sambil menonton bola atau serial tiap malam', 'Partner yells at the TV during sports or shows every single night'],
  ],

  // Intensity 2 (14 cards)
  [
    2,
    ['Pasangan berteman akrab dengan mantannya dan masih sering ngopi bareng', 'Partner stays close with their ex and still grabs coffee together'],
    ['Pasangan musuhan keras dengan semua mantan dan selalu menjelekkan mereka', 'Partner hates every single ex and rants bitterly whenever mentioned'],
  ],
  [
    2,
    ['Jalani LDR 2 tahun penuh tapi sudah pasti menikah begitu kontrak kerja selesai', 'Do long-distance for 2 years with guaranteed marriage afterward'],
    ['Tinggal sekota terus tapi hubungan penuh drama putus-nyambung tiap 3 bulan', 'Live in the same city with constant breakups every 3 months'],
  ],
  [
    2,
    ['Pasangan hafal semua tanggal penting tapi sikapnya datar di hari biasa', 'Partner remembers every anniversary date but acts distant daily'],
    ['Pasangan sering lupa tanggal jadian tapi perhatian penuh setiap hari biasa', 'Partner forgets anniversary dates but spoils you with care daily'],
  ],
  [
    2,
    ['Pasangan selalu minta restu orang tuanya sebelum mengambil keputusan berdua', 'Partner consults their parents before making any couple decision'],
    ['Pasangan memutus hubungan dengan keluarganya dan menolak semua acara keluarga', 'Partner cut off their family completely and skips all family events'],
  ],
  [
    2,
    ['Pacaran dengan orang yang sifat dan keras kepalanya persis dirimu sendiri', 'Date someone whose stubbornness and habits mirror your own'],
    ['Pacaran dengan orang yang sifat dan kebiasaannya 180 derajat berlawanan', 'Date someone whose personality and habits are your total opposite'],
  ],
  [
    2,
    ['Pasangan mendengkur keras setiap malam sampai kamu harus pakai penyumbat telinga', 'Partner snores loudly every night unless you wear earplugs'],
    ['Pasangan bangun jam 5 pagi dan langsung menyalakan lampu kamar terang benderang', 'Partner wakes at 5 AM and flips on the bright ceiling light'],
  ],
  [
    2,
    ['Bertengkar hebat dengan suara tinggi tapi selalu baikan sebelum tidur malam', 'Have a loud shouting match but always make up before bedtime'],
    ['Saling diam dingin selama 3 hari penuh setiap kali ada masalah kecil', 'Give each other the silent treatment for 3 days over small issues'],
  ],
  [
    2,
    ['Pasangan boros beli barang lucu tidak penting tiap minggu sampai tabungan tipis', 'Partner impulse-buys cute junk weekly until savings run thin'],
    ['Pasangan super irit sampai setiap kencan harus patungan dihitung ke rupiah terakhir', 'Partner is so frugal every date gets split down to the last cent'],
  ],
  [
    2,
    ['Pasangan terlalu protektif dan minta kirim lokasi langsung tiap kamu keluar malam', 'Partner demands live location tracking whenever you go out at night'],
    ['Pasangan terlalu santai sampai tidak pernah tanya kamu sudah pulang atau belum', 'Partner is so detached they never check if you got home safely'],
  ],
  [
    2,
    ['Harus ikut hobi pasangan yang kamu benci setiap akhir pekan selama 4 jam', 'Join your partner’s hobby you hate for 4 hours every weekend'],
    ['Pasangan menolak mencoba satu pun hobimu sepanjang hubungan kalian berjalan', 'Partner refuses to ever try a single hobby of yours'],
  ],
  [
    2,
    ['Pasangan punya sahabat lawan jenis yang chat setiap hari dari pagi sampai malam', 'Partner has an opposite-sex best friend they text from morning till night'],
    ['Pasangan melarangmu berteman dengan siapa pun dari lawan jenis di kantor atau kampus', 'Partner forbids you from having opposite-sex friends at work or school'],
  ],
  [
    2,
    ['Sering salah paham karena nada chat pasangan datar tanpa emoji sama sekali', 'Constantly misread your partner’s dry texts with zero tone'],
    ['Harus teleponan 2 jam setiap malam padahal matamu sudah mengantuk berat', 'Stay on 2-hour nightly phone calls even when barely awake'],
  ],
  [
    2,
    ['Pasangan mengungkit kesalahan masa lalu setiap kali kalian bertengkar soal hal baru', 'Partner drags up old mistakes during every single new argument'],
    ['Pasangan langsung menyalahkan diri sendiri berlebihan agar debat cepat selesai', 'Partner over-blames themselves dramatically just to end fights fast'],
  ],
  [
    2,
    ['Pasangan butuh kalimat kepastian cinta setiap minggu kalau tidak dia cemas seharian', 'Partner needs weekly verbal reassurance or spirals into anxiety all day'],
    ['Pasangan hampir tidak pernah mengucapkan sayang lewat kata-kata seumur hidup', 'Partner almost never says "I love you" out loud in words'],
  ],

  // Intensity 3 (14 cards)
  [
    3,
    ['Pasangan tahu seluruh kata sandi akunmu dan bebas membukanya kapan saja', 'Partner knows all your passwords and checks your accounts anytime'],
    ['Kalian sepakat dilarang menyentuh HP masing-masing tapi kecurigaan tetap ada', 'You agree to never touch each other’s phones while suspicion lingers'],
  ],
  [
    3,
    ['Orang tuamu tidak menyukai pasanganmu dan selalu menyindir saat dia datang', 'Your parents dislike your partner and make snide remarks when they visit'],
    ['Semua sahabat terdekatmu membenci pasanganmu dan menolak nongkrong bareng dia', 'All your closest friends hate your partner and refuse to hang out together'],
  ],
  [
    3,
    ['Pasangan minta jeda putus 1 bulan tanpa kontak untuk berpikir soal masa depan', 'Partner asks for a 1-month no-contact break to rethink the relationship'],
    ['Pasangan langsung mengakhiri hubungan hari ini tanpa diskusi panjang lebar', 'Partner ends the relationship cleanly today without dragging it out'],
  ],
  [
    3,
    ['Memergoki pasangan masih menyimpan ratusan foto mesra mantan di folder tersembunyi', 'Catch your partner keeping hundreds of ex photos in a hidden folder'],
    ['Memergoki pasangan masih memantau profil media sosial mantannya setiap minggu', 'Catch your partner stalking their ex’s social media every single week'],
  ],
  [
    3,
    ['Pasangan punya hobi koleksi barang mahal yang menguras 40% gaji bulanannya', 'Partner has an expensive collecting hobby eating 40% of their paycheck'],
    ['Pasangan tidak punya hobi sama sekali selain kerja, gulir HP, dan tidur', 'Partner has zero hobbies besides working, scrolling, and sleeping'],
  ],
  [
    3,
    ['Tinggal serumah dengan mertua selama 2 tahun pertama demi menghemat cicilan', 'Live with your in-laws for the first 2 years to save on rent'],
    ['Ngontrak kamar studio sempit berdua tapi bebas dari campur tangan keluarga', 'Rent a cramped tiny studio just the two of you free from family meddling'],
  ],
  [
    3,
    ['Pasangan sering membandingkan pencapaianmu dengan mantan pacarnya secara halus', 'Partner subtly compares your achievements to their ex’s'],
    ['Pasangan sering membandingkan gaya hidupmu dengan pasangan teman-temannya', 'Partner constantly compares your lifestyle to their friends’ partners'],
  ],
  [
    3,
    ['Pasangan memaksa pindah ke kota kecil sepi demi hidup lambat dan murah', 'Partner insists on moving to a quiet small town for a cheaper life'],
    ['Pasangan memaksa tetap tinggal di pusat kota yang macet dan biaya hidup tinggi', 'Partner insists on staying in an expensive, chaotic downtown core'],
  ],
  [
    3,
    ['Pasangan selalu curhat detail pertengkaran kalian ke grup keluarga besarnya', 'Partner vents details of your fights to their entire family group chat'],
    ['Pasangan memendam semua kekesalan sendirian sampai meledak hebat sebulan sekali', 'Partner bottles up every frustration until exploding once a month'],
  ],
  [
    3,
    ['Pilih pasangan yang super humoris dan hangat tapi malas mengejar karier mapan', 'Pick a hilarious, warm partner with zero drive for career growth'],
    ['Pilih pasangan yang ambisius dan mapan tapi kaku, serius, dan jarang bercanda', 'Pick a driven, wealthy partner who is rigid and rarely jokes around'],
  ],
  [
    3,
    ['Pasangan menangis tersedu setiap kali kalian berdebat soal masalah serius', 'Partner breaks down crying during every serious disagreement'],
    ['Pasangan marah dingin dan langsung keluar rumah meninggalkanmu setiap berdebat', 'Partner goes ice-cold and walks out the door during every fight'],
  ],
  [
    3,
    ['Menjawab jujur siapa mantan terbaik di ranjang atau hati saat pasangan mendesak', 'Answer honestly who your best ex was when your partner presses you'],
    ['Menolak menjawab pertanyaan soal mantan tapi pasangan curiga sepanjang minggu', 'Refuse to answer about your ex while your partner stays suspicious all week'],
  ],
  [
    3,
    ['Wajib minta izin pasangan sebelum beli barang pribadi di atas Rp500 ribu', 'Must get partner approval for any personal purchase over $30'],
    ['Rekening terpisah total dan kalian dilarang tahu saldo tabungan masing-masing', 'Keep 100% separate bank accounts with zero visibility into savings'],
  ],
  [
    3,
    ['Merayakan semua hari besar keagamaan dan tahun baru di rumah keluarganya saja', 'Spend every major holiday strictly at your partner’s family home'],
    ['Bergantian adil tiap tahun walau tiket pesawat pulang pergi menguras tabungan', 'Alternate families fairly every year even if flights drain your savings'],
  ],

  // Intensity 4 (14 cards)
  [
    4,
    ['Memaafkan pasangan yang ketahuan selingkuh chat mesra diam-diam selama 6 bulan, tapi kamu pegang akses HP-nya', 'Forgive a partner caught sexting secretly for 6 months, but you get full phone access'],
    ['Memaafkan pasangan yang berbohong soal utang Rp150 juta atas nama kalian, namun rekeningnya kamu kontrol', 'Forgive a partner hiding $10k in debt in your name, while you control their bank account'],
  ],
  [
    4,
    ['Tahu setiap detail masa lalu seksual dan kelam pasangan tanpa ada yang ditutup', 'Know every explicit sexual and dark detail of your partner’s past'],
    ['Tidak tahu apa pun soal masa lalu pasangan sebelum bertemu dan dilarang bertanya', 'Know nothing of their past before meeting and be forbidden to ask'],
  ],
  [
    4,
    ['Menikah dengan orang yang sangat mencintaimu tapi kamu hanya merasa biasa saja', 'Marry someone who adores you deeply while you feel lukewarm inside'],
    ['Menikah dengan orang yang sangat kamu cintai tapi dia bersikap dingin dan cuek', 'Marry someone you adore deeply while they stay emotionally cold'],
  ],
  [
    4,
    ['Putus baik-baik saat masih saling cinta karena beda agama dan prinsip hidup', 'Break up amicably while still in love over religion and core values'],
    ['Bertahan 5 tahun dalam hubungan penuh kompromi menyakitkan demi tetap bersama', 'Stay 5 years forcing painful compromises just to keep the relationship'],
  ],
  [
    4,
    ['Menemukan chat pasangan ke sahabatnya yang mengaku ragu ingin menikahimu', 'Find texts where your partner tells their best friend they doubt marrying you'],
    ['Memergoki pasangan selalu menghapus seluruh riwayat chat sebelum masuk rumah', 'Catch your partner wiping their entire chat history before walking inside'],
  ],
  [
    4,
    ['Menunda pernikahan 5 tahun demi kejar karier masing-masing di kota berbeda', 'Delay marriage 5 years to chase separate careers in different cities'],
    ['Menikah tahun ini tapi kamu harus melepas tawaran kerja impian di luar negeri', 'Marry this year while giving up your dream job offer overseas'],
  ],
  [
    4,
    ['Bertahan dengan cinta besar meski hidup pas-pasan dan sering telat bayar sewa', 'Stay for deep love while living paycheck to paycheck and missing rent'],
    ['Hidup mapan dengan rumah mewah tapi rumah tangga terasa hampa tanpa gairah', 'Live comfortably in luxury while your marriage feels emotionally dead'],
  ],
  [
    4,
    ['Berpisah baik-baik karena kamu ingin punya anak sedangkan pasangan menolak keras', 'Split amicably because you want kids while your partner firmly refuses'],
    ['Mengalah mengikuti keinginan pasangan soal anak dan menanggung sesal seumur hidup', 'Give in on having kids to keep them and risk lifelong resentment'],
  ],
  [
    4,
    ['Menemani pasangan yang bangkrut total dan terlilit utang selama 5 tahun ke depan', 'Stand by a partner who went completely broke and indebted for 5 years'],
    ['Meninggalkan pasangan yang bangkrut untuk memulai hidup dengan orang yang mapan', 'Leave a bankrupt partner to start fresh with someone financially stable'],
  ],
  [
    4,
    ['Menemukan surat cinta lama dari mantan yang disimpan pasangan di kotak perhiasan', 'Find an old love letter from an ex hidden in your partner’s jewelry box'],
    ['Menyadari pasangan masih memakai jam tangan pemberian mantannya setiap hari', 'Realize your partner still wears a watch gifted by their ex every day'],
  ],
  [
    4,
    ['Mengakui jujur bahwa kamu pernah ragu membatalkan lamaran seminggu sebelum acara', 'Confess you almost called off the engagement one week before the party'],
    ['Menyimpan keraguan berat untuk menikah sendirian sampai hari akad tiba', 'Carry severe secret doubts about marrying your partner all the way to the wedding day'],
  ],
  [
    4,
    ['Pasangan mengaku tidak lagi tertarik secara fisik padamu tapi masih sayang sebagai teman hidup', 'Partner admits zero physical attraction left for you but still loves you as family'],
    ['Pasangan masih bergairah secara seksual tapi mengaku perasaannya sudah mulai hambar', 'Partner still desires you sexually but admits their emotional love is fading'],
  ],
  [
    4,
    ['Tinggal serumah dengan keluarga besar pasangan demi bebas cicilan, tapi privasi kalian nol dan setiap konflik ikut dicampuri', 'Live with your partner’s extended family rent-free, but lose all privacy and have every argument meddled in'],
    ['Mengontrak rumah terpisah jauh dari keluarga, tapi seluruh tabungan dan jatah liburan kalian habis 5 tahun ke depan buat cicilan', 'Rent a place far from family for privacy, but drain all your savings and vacation budget for the next 5 years'],
  ],
  [
    4,
    ['Pasangan memintamu memutus kontak dengan sahabat terbaikmu karena dia cemburu berat', 'Partner demands you cut off your best friend out of severe jealousy'],
    ['Kamu menolak memutus persahabatan tapi pasangan mengancam mengakhiri hubungan kalian', 'You refuse to drop your best friend and your partner threatens to leave'],
  ],

  // Intensity 5 (14 cards)
  [
    5,
    ['Menemukan bukti pasanganmu sebenarnya tidak bahagia bersamamu selama 3 tahun terakhir', 'Discover hard proof your partner has been miserable with you for 3 years'],
    ['Hidup dalam kebohongan manis di mana pasangan pura-pura bahagia demi anak dan keluarga', 'Live in a sweet lie where your partner fakes happiness for family appearances'],
  ],
  [
    5,
    ['Pasanganmu hilang ingatan total tentang 4 tahun hubungan kalian setelah kecelakaan', 'Your partner loses all memory of your 4 years together after an accident'],
    ['Kamu yang melupakan seluruh kenangan cinta kalian sementara pasangan masih ingat semua', 'You forget every shared memory while your partner remembers everything vividly'],
  ],
  [
    5,
    ['Melihat rekaman masa depan tepat kapan dan bagaimana hubungan kalian berakhir hancur', 'See an exact vision of when and how your relationship ends in ruins'],
    ['Menjalani hubungan tanpa tahu akhir ceritanya meski berisiko dikhianati di tahun ke-10', 'Walk in blind knowing you still risk a brutal betrayal in year ten'],
  ],
  [
    5,
    ['Meninggalkan pasangan yang masih sangat kamu cintai agar dia bisa mengejar kebahagiaannya', 'Leave the partner you still love deeply so they can chase real happiness'],
    ['Memaksa bertahan berdua dalam hubungan beracun sampai kalian berdua kehabisan tenaga', 'Force yourselves to stay in a toxic bond until both of you burn out'],
  ],
  [
    5,
    ['Pasanganmu pernah tidur dengan sahabatmu sebelum kalian jadian dan baru ketahuan sekarang', 'Learn your partner slept with your best friend before you dated and hid it'],
    ['Pasanganmu pernah berselingkuh satu malam di tahun pertama kalian tapi tidak pernah diulangi', 'Learn your partner had a one-night stand in year one and never repeated it'],
  ],
  [
    5,
    ['Harus memilih menyelamatkan karier dan nama baikmu atau menutupi skandal hukum pasanganmu', 'Choose between saving your career reputation or covering up your partner’s legal scandal'],
    ['Mengakui keterlibatan pasangan ke polisi dan melihat pernikahan kalian hancur di pengadilan', 'Report your partner’s crime to police and watch your marriage end in court'],
  ],
  [
    5,
    ['Pasanganmu hanya bisa hidup 1 tahun lagi kecuali kamu mengorbankan seluruh tabungan pensiunmu', 'Partner has 1 year to live unless you drain your entire retirement fund'],
    ['Menjaga tabungan masa depan keluargamu tapi melihat kondisi pasangan memburuk tanpa obat mahal', 'Protect your family’s savings while watching your partner decline without costly care'],
  ],
  [
    5,
    ['Mengetahui anak yang kalian besarkan 5 tahun ini ternyata bukan anak biologismu secara diam-diam', 'Discover the 5-year-old child you are raising is secretly not biologically yours'],
    ['Pasanganmu mengetahui kamu punya anak rahasia dari hubungan lama sebelum menikahinya', 'Your partner discovers you have a secret child from before your marriage'],
  ],
  [
    5,
    ['Pasanganmu meminta hubungan terbuka dengan orang ketiga kalau kamu masih ingin bersamanya', 'Partner demands an open relationship with a third person if you want to stay'],
    ['Pasanganmu memilih menceraikanmu baik-baik karena dia jatuh cinta dengan rekan kerjanya', 'Partner files for an amicable divorce because they fell for a coworker'],
  ],
  [
    5,
    ['Membaca buku harian rahasia pasangan yang berisi semua keluh kesah dan penyesalannya menikahimu', 'Read your partner’s secret diary listing every regret about marrying you'],
    ['Menghadapi pasangan secara langsung setelah tahu dia pernah berniat meninggalkanmu tahun lalu', 'Confront your partner after learning they planned to leave you last year'],
  ],
  [
    5,
    ['Menandatangani perjanjian pranikah yang membuatmu pulang tanpa harta sepeser pun jika bercerai, meski kamu ikut membesarkan bisnis keluarga pasangan selama 10 tahun', 'Sign a prenup leaving you with zero marital assets in a divorce, even after spending 10 years helping build your partner’s family business'],
    ['Menolak menandatangani perjanjian pranikah sepihak dari keluarga pasangan dan membatalkan pernikahan 3 hari sebelum resepsi di depan 500 tamu', 'Walk away from an unfair prenup and call off your wedding three days before the ceremony in front of 500 invited guests'],
  ],
  [
    5,
    ['Memaafkan pasangan yang menyebarkan rahasia kelam keluargamu saat kalian bertengkar hebat', 'Forgive a partner who leaked your family’s darkest secret during a fight'],
    ['Memutuskan hubungan seketika dan menanggung cibiran keluarga besar karena gagal menjaga pernikahan', 'End the relationship immediately and face family shame over a failed marriage'],
  ],
  [
    5,
    ['Pasanganmu memilih tetap membela ibunya yang menghinamu habis-habisan di depan tamu pernikahan', 'Partner defends their mother who humiliated you in front of wedding guests'],
    ['Pasanganmu memutus hubungan dengan ibunya demi kamu tapi menyalahkanmu setiap tahun', 'Partner cuts off their mother for you but resents and blames you yearly'],
  ],
  [
    5,
    ['Menjalani sisa hidup bersama pasangan yang selalu mencurigaimu selingkuh tanpa bukti nyata', 'Spend your life with a partner who accuses you of cheating with zero proof'],
    ['Menjalani sisa hidup bersama pasangan yang terlalu dingin hingga tidak peduli ke mana kamu pergi', 'Spend your life with a partner so cold they never care where you go'],
  ],
];

export const gunCouplesPart1 = packSimple('gtyh-cpl', ['couples'], rows, 1);
