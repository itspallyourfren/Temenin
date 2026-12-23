import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // Intensity 1 (13 cards)
  [
    1,
    ['Pasangan selalu memilih tempat duduk paling pojok setiap makan di restoran, tapi kamu wajib memesankan makanannya', 'Partner always picks the corner booth at every restaurant, but you must order their food'],
    ['Pasangan selalu memilih meja tengah dekat kasir yang ramai, namun dia yang mentraktir seluruh tagihan', 'Partner always picks the loud center table near the register, but they pay the full bill'],
  ],
  [
    1,
    ['Pasangan punya kebiasaan memeluk guling lebih erat daripada memelukmu saat tidur malam', 'Partner hugs a body pillow tighter than you every single night in bed'],
    ['Pasangan selalu menaruh kaki dinginnya di betismu setiap kali naik ke kasur sebelum tidur', 'Partner presses their freezing feet onto your calves every night in bed'],
  ],
  [
    1,
    ['Setiap akhir pekan pasangan wajib mengajakmu olahraga lari jam 6 pagi meski kamu masih mengantuk', 'Every weekend your partner drags you out for a 6 AM run even when exhausted'],
    ['Setiap akhir pekan pasangan hanya mau rebahan menonton maraton film 8 jam tanpa keluar rumah', 'Every weekend your partner stays in bed binge-watching movies for 8 hours straight'],
  ],
  [
    1,
    ['Pasangan selalu mengkritik cara kamu melipat baju karena harus serapi lemari toko', 'Partner critiques how you fold laundry unless every shirt matches store displays'],
    ['Pasangan selalu menumpuk baju kotor di kursi kamar sampai menggunung selama seminggu penuh', 'Partner piles dirty clothes on the bedroom chair for a full week straight'],
  ],
  [
    1,
    ['Pasangan memaksa membawa dua anjing atau kucing tidur di kasur yang sama setiap malam', 'Partner insists two pets sleep on your shared bed every single night'],
    ['Pasangan melarang keras memelihara hewan apa pun di rumah kalian seumur hidup', 'Partner strictly bans having any pets in your home for your entire life'],
  ],
  [
    1,
    ['Setiap kali kalian jalan berdua, pasangan selalu berhenti tiap 10 menit untuk foto pemandangan', 'Whenever you walk together, your partner stops every 10 minutes to take photos'],
    ['Setiap kali jalan berdua, pasangan berjalan 5 langkah di depanmu seolah sedang lomba cepat', 'Whenever you walk together, your partner walks 5 steps ahead like it is a race'],
  ],
  [
    1,
    ['Pasangan selalu menyisakan sedikit air di botol minum lalu menaruhnya kembali di kulkas', 'Partner always leaves two sips of water in the bottle and puts it back in the fridge'],
    ['Pasangan selalu memencet pasta gigi dari bagian tengah sampai bentuknya berantakan', 'Partner always squeezes the toothpaste tube from the middle into a mangled mess'],
  ],
  [
    1,
    ['Kalian wajib menelepon orang tua masing-masing tiap malam minggu selama 30 menit bersama', 'You both must call each other’s parents together for 30 minutes every Saturday'],
    ['Kalian hanya bertemu keluarga besar saat hari raya saja tapi harus menginap 5 hari penuh', 'You only see extended family on holidays, but must stay over for 5 straight days'],
  ],
  [
    1,
    ['Pasangan tidak pernah memakai parfum tapi selalu wangi sabun mandi bayi setiap saat', 'Partner never wears cologne or perfume and only smells like baby soap'],
    ['Pasangan selalu menyemprotkan parfum mahal yang aromanya terlalu menyengat di ruangan kecil', 'Partner sprays heavy designer perfume that overpowers any small room'],
  ],
  [
    1,
    ['Setiap kali bertengkar kecil, pasangan langsung mengirim pesan suara berdurasi 12 menit penuh', 'Whenever you have a minor tiff, your partner sends a 12-minute voice note'],
    ['Setiap kali bertengkar kecil, pasangan langsung mengirim daftar poin masalah dalam format PDF', 'Whenever you have a minor tiff, your partner sends a bulleted PDF list'],
  ],
  [
    1,
    ['Pasangan selalu ingin merayakan hari jadian bulanan dengan tukar kado kecil seharga Rp100 ribu', 'Partner insists on celebrating every monthly anniversary with $7 gifts'],
    ['Pasangan hanya mau merayakan ulang tahun dan hari jadian tahunan tanpa kejutan di bulan lain', 'Partner only celebrates birthdays and yearly anniversaries with zero surprises in between'],
  ],
  [
    1,
    ['Pasangan memaksa memakai baju serasi warna dan motif setiap kali datang ke kondangan teman', 'Partner insists on matching outfits and colors at every friend’s wedding'],
    ['Pasangan selalu memakai kaus oblong dan sandal jepit ke acara formal kecuali kamu memarahinya', 'Partner wears a plain tee and flip-flops to formal events unless you scold them'],
  ],
  [
    1,
    ['Setiap kali menyetir, pasangan selalu mematikan AC dan membuka jendela lebar-lebar', 'Whenever driving, your partner turns off the AC and rolls all windows down'],
    ['Setiap kali menyetir, pasangan menyalakan AC paling dingin sampai kamu menggigil di jok sebelah', 'Whenever driving, your partner blasts freezing AC until you shiver beside them'],
  ],

  // Intensity 2 (13 cards)
  [
    2,
    ['Pasangan masih menyimpan hadiah boneka dan jaket dari mantannya di lemari utama kamar kalian', 'Partner keeps hoodies and plushies from their ex in your main bedroom closet'],
    ['Pasangan membuang semua barang mantan tapi masih hafal tanggal lahir dan nomor HP-nya', 'Partner threw away all ex gifts but still memorizes their birthday and phone number'],
  ],
  [
    2,
    ['Setiap kali kamu keluar bareng teman, pasangan menelepon 5 kali untuk memastikan kamu aman', 'Whenever you go out with friends, your partner calls 5 times to check up'],
    ['Setiap kali kamu keluar bareng teman, pasangan membalas chatmu baru keesokan paginya', 'Whenever you go out with friends, your partner ignores your texts until morning'],
  ],
  [
    2,
    ['Pasangan memotong habis jatah makan di luar dan liburan kalian selama 3 tahun demi menabung DP rumah, hingga akhir pekan terasa membosankan', 'Partner slashes all dining out and vacations for 3 years to save for a house down payment, making every weekend miserable'],
    ['Pasangan memaksamu ikut gaya hidup mahal demi gengsi pergaulan sehingga tabungan rumah kalian nol dan tagihan kartu kredit menumpuk', 'Partner pressures you into pricey outings for social status, leaving house savings at zero while credit card debt grows'],
  ],
  [
    2,
    ['Ibunya pasangan sering datang ke rumah kalian tanpa kabar dan langsung mengatur isi dapur', 'Your partner’s mother drops by unannounced and rearranges your kitchen cabinets'],
    ['Ayahnya pasangan selalu menanyakan besaran gajimu dan bonus tahunan setiap kali makan malam', 'Your partner’s father grills you about your exact salary at every dinner'],
  ],
  [
    2,
    ['Pasangan mengunci galeri foto dan aplikasi chat dengan sidik jari berbeda dari kunci layar utama', 'Partner locks their photo gallery and chat apps with a separate passcode'],
    ['Pasangan membiarkan HP-nya terbuka lebar tapi menolak mengangkat telepon saat ada kamu di sebelah', 'Partner leaves their phone unlocked but refuses to answer calls in front of you'],
  ],
  [
    2,
    ['Pasangan mendapat promosi ke luar pulau selama 18 bulan dengan syarat kamu tetap tinggal kerja di sini', 'Partner gets an 18-month promotion out of town while you must stay behind for work'],
    ['Pasangan menolak promosi besar demi tetap sekota tapi mengeluh soal gaji kecil tiap bulan', 'Partner turns down a huge promotion to stay local but complains about low pay monthly'],
  ],
  [
    2,
    ['Setiap kali pasangan sedih, dia menarik diri ke kamar tamu selama 24 jam tanpa mau disentuh', 'Whenever your partner feels down, they lock themselves in the guest room for 24 hours'],
    ['Setiap kali pasangan sedih, dia melampiaskan emosi lewat sindiran pedas ke semua ucapanmu', 'Whenever your partner feels down, they snap sarcastically at everything you say'],
  ],
  [
    2,
    ['Pasangan tidak pernah mau menghapus foto mantan di Instagram karena alasan bagian dari sejarah hidup', 'Partner refuses to delete ex photos on Instagram calling it part of their history'],
    ['Pasangan menghapus semua jejak mantan tapi diam-diam masih menyukai unggahan terbaru mereka', 'Partner deleted all ex photos but secretly likes every new post their ex uploads'],
  ],
  [
    2,
    ['Pasangan menagih uang patungan bensin dan tol setiap kali mengantarmu pulang dari kantor', 'Partner charges you half for gas and tolls every time they drive you home'],
    ['Pasangan selalu membayari semua tagihan kencan tapi menuntutmu menuruti semua jadwalnya', 'Partner pays for every date but expects you to obey their schedule completely'],
  ],
  [
    2,
    ['Keluarga pasangan menuntut pesta pernikahan adat 3 hari yang menghabiskan seluruh tabungan kalian', 'Partner’s family demands a 3-day traditional wedding wiping out your savings'],
    ['Keluarga pasangan tidak mau datang ke akad nikah jika acaranya hanya sederhana di KUA', 'Partner’s family threatens to boycott the wedding if you choose a simple civil ceremony'],
  ],
  [
    2,
    ['Pasangan selalu mematikan tanda centang biru dan status terakhir dilihat khusus saat sedang marah', 'Partner turns off read receipts and last-seen status whenever they are mad at you'],
    ['Pasangan selalu membalas chat dalam 3 detik dengan kalimat super pendek dan dingin saat kesal', 'Partner replies within 3 seconds using icy one-word texts whenever upset'],
  ],
  [
    2,
    ['Kamu harus ikut pindah ke kota kelahiran pasangan yang sepi peluang kerja di bidangmu', 'You must relocate to your partner’s hometown with zero job prospects in your field'],
    ['Pasangan ikut pindah ke kotamu tapi terus menyalahkanmu karena jauh dari teman-temannya', 'Partner moves to your city but blames you weekly for missing their friends'],
  ],
  [
    2,
    ['Pasangan terlalu sering meminta validasi apakah dia masih menarik di depan cermin setiap hari', 'Partner asks daily if you still find them attractive while staring in the mirror'],
    ['Pasangan tidak pernah memuji penampilanmu sekalipun bahkan saat kamu berdandan rapi untuknya', 'Partner never compliments your looks once even when you dress up for date night'],
  ],

  // Intensity 3 (13 cards)
  [
    3,
    ['Pasangan ketahuan makan malam berdua dengan mantan di kafe sepi tapi mengaku cuma bahas utang lama', 'Catch your partner dining alone with an ex claiming they only settled an old debt'],
    ['Pasangan ketahuan memuji tubuh rekan kerja di grup chat kantor meski bilang itu cuma bercanda', 'Catch your partner praising a coworker’s body in a work chat claiming it was a joke'],
  ],
  [
    3,
    ['Semua mantan pacar pasanganmu ternyata masih tinggal di kompleks atau satu lingkaran pertemanan', 'All of your partner’s exes still live in your neighborhood and share your friend circle'],
    ['Pasanganmu pernah berpacaran dengan kakak atau sepupumu sendiri sebelum bertemu denganmu', 'Your partner used to date your own cousin before ever meeting you'],
  ],
  [
    3,
    ['Penghasilanmu 4 kali lebih besar dari pasangan, tapi pasangan tetap memaksa jadi pengatur utama uang', 'You earn 4 times more than your partner, but they insist on controlling the budget'],
    ['Penghasilan pasangan jauh lebih besar, tapi dia selalu mengungkit siapa yang membeli isi rumah', 'Your partner earns far more and reminds you who bought everything during fights'],
  ],
  [
    3,
    ['Kakak pasangan sering meminjam uang tanpa pernah mengembalikan dan pasangan memintamu diam saja', 'Partner’s sibling borrows money without repaying and your partner begs you to stay quiet'],
    ['Pasangan rutin mengirim 30% gajinya untuk membiayai gaya hidup adiknya yang malas bekerja', 'Partner sends 30% of their salary monthly to fund their lazy sibling’s lifestyle'],
  ],
  [
    3,
    ['Kamu boleh melihat riwayat chat pasangan sebulan sekali, dengan syarat dia boleh membaca chatmu ke sahabat', 'You can read your partner’s chats monthly, provided they read all your texts to your best friend'],
    ['Kalian saling melarang menyentuh HP, tapi kamu harus menanggung rasa curiga tiap HP-nya bergetar late night', 'Phones stay strictly off-limits, while you endure suspicion whenever theirs buzzes at night'],
  ],
  [
    3,
    ['Pasangan diterima kerja di Eropa selama 4 tahun, tapi kamu kehilangan izin praktik kariermu di sana', 'Partner lands a 4-year job in Europe, while your professional license is invalid there'],
    ['Pasangan melepas kontrak Eropa demi kamu, namun menjadi murung dan dingin sepanjang tahun pertama', 'Partner rejects the Europe contract for you, then turns bitter and distant all year'],
  ],
  [
    3,
    ['Pasangan selalu membandingkan hubungan kalian dengan pasangan artis atau selebgram di media sosial', 'Partner constantly compares your relationship to curated influencer couples online'],
    ['Pasangan tidak pernah merasa cukup meski kamu sudah mengubah jadwal dan kebiasaan demi dia', 'Partner never feels satisfied even after you reshape your schedule and habits for them'],
  ],
  [
    3,
    ['Pasangan cemburu berat pada mantanmu yang sudah menikah hingga melarangmu hadir di reuni kampus', 'Partner is so jealous of your married ex that they ban you from college reunions'],
    ['Pasangan selalu menyapa ramah mantanmu di depan umum untuk membuktikan dia tidak cemburu sama sekali', 'Partner acts overly friendly with your ex in public just to prove they are unbothered'],
  ],
  [
    3,
    ['Pasangan diam-diam berlangganan konten kreator seksi berbayar Rp1 juta per bulan tanpa bilang padamu', 'Partner secretly spends $65 a month on explicit creator subscriptions behind your back'],
    ['Pasangan sering mengomentari foto terbuka kenalan lawan jenis di Instagram memakai akun utama kalian', 'Partner leaves flirty comments on acquaintances’ revealing photos using their main account'],
  ],
  [
    3,
    ['Kalian terpaksa mencicil rumah KPR 25 tahun di lokasi pinggiran yang butuh 2 jam perjalanan ke kantor', 'You sign a 25-year mortgage in a distant suburb requiring a 2-hour daily commute'],
    ['Kalian tinggal di apartemen kecil pusat kota tapi tidak punya tabungan darurat sama sekali', 'You rent a tiny downtown apartment with zero emergency savings left at month’s end'],
  ],
  [
    3,
    ['Pasangan memaksamu merayakan ulang tahunnya bersama keluarganya padahal hari itu jadwal wisuda adikmu', 'Partner demands you spend their birthday with their family on your sibling’s graduation day'],
    ['Pasangan memboikot acara keluarga besarmu hanya karena tersinggung candaan pamanmu 2 tahun lalu', 'Partner boycotts your family gatherings over one joke your uncle made 2 years ago'],
  ],
  [
    3,
    ['Menemukan akun media sosial kedua milik pasangan yang tidak mengikutimu dan penuh unggahan curhat', 'Find your partner’s secret second social account blocking you and full of venting posts'],
    ['Menemukan pasangan memakai aplikasi pencari teman baru meski statusnya hanya mencari teman ngobrol', 'Find your partner using a friend-finder app claiming they only want platonic chats'],
  ],
  [
    3,
    ['Pasangan menolak berhubungan intim selama berbulan-bulan setiap kali stres berat soal pekerjaan', 'Partner shuts down all sexual intimacy for months whenever work gets stressful'],
    ['Pasangan memaksa tetap berhubungan intim seperti rutinitas wajib tanpa sentuhan hangat atau foreplay', 'Partner treats sex like a mechanical weekly chore with zero affection or foreplay'],
  ],

  // Intensity 4 (13 cards)
  [
    4,
    ['Memergoki pasangan mengirim foto telanjang dada ke kenalan baru di aplikasi chat, tapi dia bersujud minta maaf', 'Catch your partner sending shirtless photos to a new contact, and they beg for forgiveness'],
    ['Memergoki pasangan menerima transfer uang bulanan dari mantan pacarnya agar mau diajak ketemuan makan', 'Catch your partner taking monthly cash transfers from an ex just to meet for dinner'],
  ],
  [
    4,
    ['Mengetahui pasangan pernah merekam video intim bersama mantannya dan file itu masih tersimpan di laptop lama', 'Learn your partner filmed a sex tape with an ex and still keeps it on an old laptop'],
    ['Mengetahui pasangan pernah menjadi selingkuhan orang beristri selama 2 tahun sebelum mengenalmu', 'Learn your partner was a married person’s secret affair for 2 years before meeting you'],
  ],
  [
    4,
    ['Pasangan diam-diam menjual perhiasan mahar atau tabungan nikah untuk menutup utang judi online miliknya', 'Partner secretly sells your joint gold savings to cover their online gambling debt'],
    ['Pasangan diam-diam meminjamkan seluruh dana darurat kalian ke temannya yang langsung menghilang kabur', 'Partner secretly lends your entire emergency fund to a friend who vanishes'],
  ],
  [
    4,
    ['Mertua mengancam mencabut hak warisan dan usaha keluarga jika pasangan tetap menikah denganmu', 'Your in-laws threaten to disown your partner and cut off the family business if you marry'],
    ['Orang tuamu menolak merestui pernikahan karena latar belakang keluarga pasangan yang pernah bermasalah hukum', 'Your parents refuse to bless your marriage over your partner’s family criminal record'],
  ],
  [
    4,
    ['Menemukan folder tersembunyi berisi tangkapan layar foto seksi teman-temanmu di galeri HP pasangan', 'Find a hidden folder of your friends’ swimsuit photos screenshotted on your partner’s phone'],
    ['Menemukan riwayat pencarian pasangan di aplikasi kencan berbayar saat dia dinas luar kota minggu lalu', 'Find paid dating app receipts on your partner’s phone from last week’s work trip'],
  ],
  [
    4,
    ['Pasangan mendapat tawaran beasiswa S3 4 tahun di negara lain tepat sebulan setelah kalian beli rumah bareng', 'Partner wins a 4-year PhD abroad one month after you both signed a joint mortgage'],
    ['Kamu mendapat kontrak kerja impian di luar negeri tapi pasangan menolak keras ikut karena menjaga ibunya', 'You land a dream job abroad but your partner refuses to move to care for their mother'],
  ],
  [
    4,
    ['Pasangan mengaku dia masih mencintaimu sebagai keluarga, tapi tidak pernah lagi merasa bergairah saat menyentuhmu', 'Partner admits they love you like family, but feel zero sexual desire when touching you'],
    ['Pasangan mengaku hanya bertahan bersamamu selama ini karena takut sendirian dan malu kalau putus lagi', 'Partner admits they mostly stayed with you out of fear of being alone and starting over'],
  ],
  [
    4,
    ['Harus memilih memaafkan pasangan yang mencium rekan kerjanya saat mabuk di pesta kantor tahun lalu', 'Choose to forgive your partner for drunkenly kissing a coworker at last year’s office party'],
    ['Langsung memutuskan pertunangan padahal undangan sudah dicetak dan DP gedung Rp80 juta hangus total', 'Call off the engagement now even though invites are printed and $5k in deposits vanish'],
  ],
  [
    4,
    ['Mantan pasangan tiba-tiba muncul mengklaim sedang hamil atau punya anak dari hubungan mereka sebelum mengenalmu', 'Your partner’s ex shows up claiming they are pregnant from before you two met'],
    ['Pasanganmu mengaku pernah memalsukan identitas dan riwayat pendidikannya agar diterima keluargamu', 'Your partner confesses they faked their degree and job history to impress your family'],
  ],
  [
    4,
    ['Pasangan mengalami depresi berat dan menolak minum obat atau terapi selama setahun penuh hingga rumah tangga lumpuh', 'Partner has severe depression and refuses therapy or meds for a full year, stalling life'],
    ['Pasangan kecanduan belanja kompulsif setiap stres hingga tagihan kartu kredit menembus Rp90 juta', 'Partner stress-shops compulsively until shared credit card debt hits $6,000'],
  ],
  [
    4,
    ['Keluarga pasangan menyalahkanmu secara terbuka karena kalian belum memiliki anak setelah 3 tahun menikah', 'Partner’s family publicly blames you for not having kids after 3 years of marriage'],
    ['Pasangan diam di depan keluarganya saat kamu dihina soal gaji dan penampilan di meja makan lebaran', 'Partner stays silent while their family insults your salary and looks at holiday dinner'],
  ],
  [
    4,
    ['Menemukan kontrak perjanjian pranikah sepihak yang disiapkan pengacara keluarga pasangan tanpa diskusi awal', 'Find a one-sided prenup drafted by your partner’s family lawyer with zero prior discussion'],
    ['Pasangan menolak keras menandatangani perjanjian pisah harta padahal kamu membawa aset keluarga besar', 'Partner fiercely refuses a prenup even though you are bringing major family assets'],
  ],
  [
    4,
    ['Pasangan selalu mengancam akan membongkar seluruh pesan curhat memalukanmu ke grup kantor setiap kali kamu minta putus', 'Partner threatens to forward your most embarrassing private texts to your office group chat every time you try to break up'],
    ['Pasangan selalu mengancam akan mencabut seluruh modal usaha yang dia tanam di bisnismu besok pagi jika kamu berani meninggalkannya', 'Partner threatens to pull all their invested capital out of your business tomorrow morning if you ever dare leave them'],
  ],

  // Intensity 5 (13 cards)
  [
    5,
    ['Memergoki pasangan sedang berhubungan seks dengan sahabatmu di kamar tidur kalian sendiri saat kamu pulang cepat', 'Walk in on your partner having sex with your best friend in your own bed after coming home early'],
    ['Memergoki pasangan ternyata sudah memiliki keluarga rahasia dengan anak balita di kota sebelah selama 4 tahun', 'Discover your partner has kept a secret second family with a toddler in another city for 4 years'],
  ],
  [
    5,
    ['Mengetahui mantanmu jauh lebih memuaskan secara emosional dan fisik, tapi kamu terlanjur menikah 5 tahun dengan pasanganmu', 'Realize your ex satisfied you far more emotionally and sexually, 5 years into your marriage'],
    ['Mengetahui pasanganmu sebenarnya hanya menikahimu demi melunasi utang keluarganya yang terancam disita', 'Discover your partner only married you to bail out their family’s foreclosed debt'],
  ],
  [
    5,
    ['Pasanganmu diam-diam menggadaikan sertifikat rumah atas nama orang tuamu untuk menutup kerugian bisnis bodongnya', 'Partner secretly mortgaged your parents’ house deed to cover their failed scam investment'],
    ['Pasanganmu diam-diam memakai KTP dan tanda tanganmu untuk pinjaman online ilegal Rp200 juta', 'Partner forged your ID and signature for $13k in illegal high-interest loans'],
  ],
  [
    5,
    ['Orang tua pasangan menuntut kalian pindah menetap di kota mereka untuk mengurus toko keluarga yang merugi jika ingin tetap mendapat warisan rumah', 'In-laws demand you quit your careers to move and run their failing family shop if you want to keep the house inheritance'],
    ['Menolak syarat pindah ke kota mertua dan merelakan warisan rumah dicoret, tapi pasangan terus menyalahkanmu setiap kali membayar cicilan KPR', 'Turn down your in-laws’ demand to relocate and forfeit a house inheritance, while your partner blames you every month the mortgage is due'],
  ],
  [
    5,
    ['Menemukan folder chat terenkripsi berisi bukti pasangan menjual foto intim kalian berdua ke situs berbayar tanpa izin', 'Find encrypted chats proving your partner sold intimate photos of you two online without consent'],
    ['Menemukan kamera tersembunyi di kamar mandi tamu yang dipasang pasanganmu untuk merekam teman-temanmu', 'Find a hidden camera in your guest bathroom planted by your partner to film your friends'],
  ],
  [
    5,
    ['Pasangan mengaku menunggak utang judi online Rp900 juta dan meminta kamu menjual rumah warisan orang tuamu minggu ini untuk melunasinya', 'Partner confesses $60,000 in secret online gambling debt and asks you to sell your parents’ inherited house this week to clear it'],
    ['Menolak menjual rumah warisan keluargamu untuk menutup utang judi pasangan dan membiarkan namanya masuk daftar hitam bank sehingga kredit kalian terkunci', 'Refuse to sell your inherited home for a partner’s gambling debt and let them get blacklisted by banks, blocking you both from future loans'],
  ],
  [
    5,
    ['Pasangan mengaku pernah berselingkuh selama 6 bulan dengan atasanmu sebelum kalian menikah, tepat saat kamu baru ditawari jabatan baru oleh atasan itu', 'Partner confesses a 6-month affair with your current boss before you married, right as that boss offers you a major promotion'],
    ['Pasangan mengaku diam-diam menyewa apartemen kedua di kota lain selama 2 tahun terakhir sebagai tempat pelarian tanpa pernah memberitahumu', 'Partner confesses they secretly rented a second apartment in another city for the past 2 years as a hidden getaway without telling you'],
  ],
  [
    5,
    ['Mengetahui pasanganmu rutin memalsukan slip gaji dan meminjam uang ke teman-temanmu tanpa sepengetahuanmu selama 3 tahun pernikahan', 'Discover your partner forged pay stubs and secretly borrowed cash from your own friends behind your back for 3 years of marriage'],
    ['Mengetahui pasanganmu diam-diam mendaftarkan seluruh rekening tabungan bersama kalian sebagai jaminan bisnis gagal milik kakaknya', 'Discover your partner secretly pledged your entire joint savings account as collateral for their sibling’s failing business'],
  ],
  [
    5,
    ['Mendapat tawaran kerja impian dengan gaji 4 kali lipat di luar negeri, tapi pasangan bersumpah menceraikanmu jika kamu berangkat karena menolak pindah', 'Land a dream job abroad paying 4x your salary, but your partner swears to divorce you if you take it because they refuse to relocate'],
    ['Melepas tawaran kerja bergaji besar di luar negeri demi menjaga pernikahan, lalu mendapati pasangan diam-diam melamar ke luar negeri tanpa mengajakmu', 'Give up a lucrative job offer abroad to save your marriage, then discover your partner secretly applied for jobs overseas without including you'],
  ],
  [
    5,
    ['Mengetahui bahwa pasanganmu selama ini berpacaran denganmu hanya karena kalah taruhan di grup teman kampusnya', 'Discover your partner initially dated you only to win a cruel bet in their college group chat'],
    ['Mengetahui bahwa pasanganmu diam-diam merekam seluruh pertengkaran kalian untuk bahan gugatan cerai sejak tahun pertama', 'Discover your partner has secretly recorded every fight since year one to weaponize in divorce'],
  ],
  [
    5,
    ['Pasanganmu meminta bercerai tepat di hari pemakaman ibumu karena mengaku sudah tidak kuat lagi bertahan', 'Partner asks for a divorce on the day of your mother’s funeral saying they cannot take it anymore'],
    ['Pasanganmu mengaku berselingkuh dengan adik kandungmu sendiri saat kalian sedang merayakan ulang tahun pernikahan', 'Partner confesses an affair with your own younger sibling during your wedding anniversary dinner'],
  ],
  [
    5,
    ['Harus membongkar kejahatan penggelapan dana pasanganmu di kantor tempat kalian berdua bekerja agar kamu tidak ikut dipenjara', 'Expose your partner’s embezzlement at your shared workplace so you avoid going to prison'],
    ['Menanggung hukuman penjara 3 tahun menggantikan pasanganmu karena dia sedang hamil tua atau mengurus anak kecil', 'Take a 3-year prison sentence for your partner’s crime so they can stay home with your toddler'],
  ],
  [
    5,
    ['Mengetahui pasanganmu diam-diam menggunakan identitas dan riwayat kreditmu untuk membuka tiga usaha fiktif yang kini dikejar penagih pajak', 'Discover your partner secretly used your ID and credit history to open three shell companies now chased by tax collectors'],
    ['Mengetahui pasanganmu menyembunyikan rekening rahasia berisi Rp2 miliar hasil penjualan aset bersama kalian tanpa pernah mencatatnya di harta gono-gini', 'Discover your partner hid a secret $130,000 bank account from selling your shared assets, keeping it off marital records'],
  ],
];

export const gunCouplesPart2 = packSimple('gtyh-cpl', ['couples'], rows, 71);
