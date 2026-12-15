import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // Intensity 1 (13 cards)
  [
    1,
    ['Pasangan selalu menyetel 6 alarm berjarak 5 menit tiap subuh tapi tidak pernah langsung bangun', 'Partner sets 6 alarms 5 minutes apart every dawn and snoozes through every single one'],
    ['Pasangan langsung melompat bangun jam 5 pagi tapi selalu menarik selimutmu sampai kamu kedinginan', 'Partner jumps out of bed at 5 AM sharp and yanks your blanket off by accident'],
  ],
  [
    1,
    ['Setiap makan mie kuah, pasangan selalu menyeruput kuahnya keras-keras sampai terdengar ke ruang sebelah', 'Whenever eating soup, your partner slurps loudly enough to echo into the next room'],
    ['Setiap makan bersama, pasangan selalu mengunyah es batu keras-keras setelah gelasnya kosong', 'Whenever finishing a drink, your partner crunches ice cubes loudly for ten minutes'],
  ],
  [
    1,
    ['Pasangan selalu ingin berpegangan tangan terus meski cuaca 35 derajat dan telapak tangan berkeringat', 'Partner insists on holding hands even in 95-degree heat with sweaty palms'],
    ['Pasangan selalu berjalan cepat tanpa menoleh dan baru sadar kamu tertinggal 20 meter di belakang', 'Partner walks fast without looking back until realizing you are 20 meters behind'],
  ],
  [
    1,
    ['Pasangan selalu membeli 3 jenis saus berbeda tapi tidak pernah menghabiskan satu botol pun sebelum kedaluwarsa', 'Partner buys 3 new hot sauces monthly and never finishes a bottle before it expires'],
    ['Pasangan selalu memesan menu makanan yang sama persis di setiap restoran selama 3 tahun berturut-turut', 'Partner orders the exact same dish at every restaurant for 3 years straight'],
  ],
  [
    1,
    ['Setiap akhir bulan, pasangan mengajakmu berburu diskon tengah malam di supermarket selama 2 jam', 'Every month-end, your partner drags you on a 2-hour midnight grocery bargain hunt'],
    ['Setiap akhir bulan, pasangan selalu memesan makanan mahal lewat aplikasi karena malas keluar kamar', 'Every month-end, your partner orders overpriced delivery food out of sheer laziness'],
  ],
  [
    1,
    ['Pasangan selalu tertawa paling keras di bioskop 3 detik setelah semua penonton lain sudah berhenti tertawa', 'Partner laughs loudest in the movie theater 3 seconds after everyone else stops'],
    ['Pasangan selalu menanyakan alur cerita film setiap 10 menit karena sibuk membalas chat kerjaan', 'Partner asks you to explain the movie plot every 10 minutes while texting'],
  ],
  [
    1,
    ['Pasangan selalu mengganti seprai kasur setiap 3 hari sekali dan memaksamu membantu memasangnya rapi', 'Partner changes bedsheets every 3 days and forces you to help tuck every corner'],
    ['Pasangan baru mencuci handuk mandinya sebulan sekali kecuali kamu yang diam-diam memasukkannya ke mesin cuci', 'Partner only washes bath towels monthly unless you secretly toss them in the laundry'],
  ],
  [
    1,
    ['Setiap kali kalian bertengkar soal arah jalan, pasangan ngotot tidak mau pakai Google Maps sampai nyasar jauh', 'Whenever lost driving, your partner refuses GPS until you end up miles off route'],
    ['Setiap kali naik kendaraan umum atau ojek, pasangan selalu menyuruhmu yang bertanya arah ke orang asing', 'Whenever taking transit, your partner makes you ask strangers for directions every time'],
  ],
  [
    1,
    ['Pasangan selalu menceritakan mimpi anehnya tiap pagi selama 15 menit penuh dengan detail tidak masuk akal', 'Partner recounts bizarre dreams for 15 straight minutes every morning over coffee'],
    ['Pasangan selalu mengecek berita kriminal pagi hari lalu menceritakannya lengkap saat kamu sedang sarapan', 'Partner reads grim crime news aloud while you are trying to eat breakfast'],
  ],
  [
    1,
    ['Pasangan punya 12 bantal hias di kasur yang harus ditata ulang setiap pagi sebelum berangkat kerja', 'Partner keeps 12 decorative pillows on the bed that must be arranged every morning'],
    ['Pasangan tidur hanya pakai 1 bantal tipis lepek dan selalu mencuri bantalmu di tengah malam', 'Partner sleeps with one flat pillow and steals yours every night around 3 AM'],
  ],
  [
    1,
    ['Pasangan selalu mengirim 15 stiker lucu berturut-turut setiap kali kalian selesai bertengkar kecil', 'Partner sends 15 goofy stickers in a row right after every small disagreement'],
    ['Pasangan selalu mengajak tos tangan atau pelukan kaku selama 3 detik untuk menandai masalah selesai', 'Partner offers a formal high-five or 3-second hug to declare arguments officially over'],
  ],
  [
    1,
    ['Setiap kali berkunjung ke rumah orang tuamu, pasangan selalu membawa oleh-oleh buah tangan berlebihan', 'Whenever visiting your parents, your partner overbuys absurd amounts of fancy gifts'],
    ['Setiap kali berkunjung ke rumah orang tuamu, pasangan hanya duduk diam kaku di pojok sofa selama 3 jam', 'Whenever visiting your parents, your partner sits stiffly silent on the sofa for 3 hours'],
  ],
  [
    1,
    ['Pasangan tidak pernah ingat nama teman-teman kantormu meski kalian sudah sering makan malam bareng', 'Partner never remembers your coworkers’ names despite having dinner with them monthly'],
    ['Pasangan selalu mengingat semua gosip temanmu lalu keceplosan membahasnya saat kalian nongkrong bareng', 'Partner memorizes all your friends’ gossip and accidentally brings it up in person'],
  ],

  // Intensity 2 (13 cards)
  [
    2,
    ['Pasangan menuntut kamu ikut semua grup WhatsApp keluarga besarnya dan wajib membalas ucapan selamat pagi', 'Partner insists you join their family group chat and reply to daily morning greetings'],
    ['Pasangan tidak pernah mau mengenalkanmu ke teman dekatnya meski kalian sudah berpacaran 2 tahun penuh', 'Partner refuses to introduce you to their close friends even after 2 years together'],
  ],
  [
    2,
    ['Pasangan diam-diam masih memakai akun Netflix dan Spotify berbayar milik mantannya demi menghemat uang', 'Partner still uses their ex’s Netflix and Spotify accounts just to save a few bucks'],
    ['Pasangan memaksamu mengganti semua kata sandi layanan streaming karena takut mantanmu masih login', 'Partner forces you to reset every streaming password out of fear your ex still logs in'],
  ],
  [
    2,
    ['Pasangan selalu mengecek isi tas belanja dan struk minimarketmu setiap kali kamu pulang ke rumah', 'Partner inspects your grocery bags and paper receipts every time you come home'],
    ['Pasangan tidak pernah mau patungan beli kebutuhan rumah tangga habis pakai seperti sabun, tisu, dan galon air', 'Partner never chips in for household staples like soap, tissue, or drinking water'],
  ],
  [
    2,
    ['Pasangan selalu menempelkan lokasi GPS keluarga di HP-mu dengan alasan keamanan saat pulang malam', 'Partner keeps live family GPS tracking pinned on your phone claiming it is for safety'],
    ['Pasangan selalu mematikan mode lokasi dan fitur berbagi posisi setiap kali pergi ke luar kota sendirian', 'Partner turns off location sharing every single time they travel out of town alone'],
  ],
  [
    2,
    ['Kamu harus bekerja lembur tiap akhir pekan selama 2 tahun demi naik jabatan, tapi waktu kencan hilang total', 'You work every weekend for 2 years to get promoted, wiping out all date nights'],
    ['Kamu menolak lembur demi menjaga waktu berdua, tapi pasangan mengeluh gajimu tidak pernah naik signifikan', 'You skip overtime for quality time, while your partner complains your pay stays flat'],
  ],
  [
    2,
    ['Pasangan selalu menunda membahas masalah serius dengan alasan lagi capek sampai masalah menumpuk berbulan-bulan', 'Partner postpones every serious talk saying they are tired until issues pile up for months'],
    ['Pasangan selalu memaksa menyelesaikan debat jam 2 pagi dan melarangmu tidur sebelum semua beres', 'Partner forces 2 AM conflict talks and refuses to let you sleep until resolved'],
  ],
  [
    2,
    ['Pasangan memintamu menghapus seluruh foto mantan di album kenangan lama termasuk foto wisuda kampus', 'Partner demands you delete all ex photos including group college graduation shots'],
    ['Pasangan menyimpan rapi kotak surat dan foto mantan di kolong tempat tidur kalian dengan alasan kenangan', 'Partner keeps a shoebox of ex letters and photos under your shared bed as keepsakes'],
  ],
  [
    2,
    ['Pasangan sering memuji keahlian memasak dan kerapian mantan pacarnya secara tidak sengaja di depanmu', 'Partner accidentally praises their ex’s cooking and neatness right in front of you'],
    ['Pasangan selalu menanyakan detail hubunganmu dengan mantan tiap kali kalian melewati tempat kencan lama', 'Partner grills you about your ex every time you drive past an old date spot'],
  ],
  [
    2,
    ['Pasangan lebih memilih membayar cicilan mobil mewah daripada menabung dana darurat kesehatan berdua', 'Partner prioritizes flashy car payments over building a joint medical emergency fund'],
    ['Pasangan memaksamu tinggal di kos tanpa AC selama 3 tahun demi mengejar target investasi saham', 'Partner insists on living without AC for 3 years just to hit stock investment goals'],
  ],
  [
    2,
    ['Setiap hari libur nasional, rumah kalian selalu penuh kedatangan kerabat pasangan yang menginap tanpa pamit awal', 'Every holiday, your partner’s relatives show up unannounced to sleep over at your place'],
    ['Setiap kali keluargamu datang berkunjung, pasangan langsung mengurung diri di kamar kerja seharian penuh', 'Whenever your family visits, your partner locks themselves in the study all day'],
  ],
  [
    2,
    ['Pasangan selalu memeriksa daftar orang yang menyukai unggahan fotomu di Instagram tiap malam sebelum tidur', 'Partner audits everyone who liked your Instagram posts every night before bed'],
    ['Pasangan tidak pernah mau mengunggah satu pun fotomu di media sosial bahkan saat merayakan ulang tahunmu', 'Partner refuses to post even one photo of you on your birthday anywhere online'],
  ],
  [
    2,
    ['Pasangan memaksa kalian tidur di ranjang terpisah 4 malam seminggu karena jadwal kerja shift berbeda jauh', 'Partner insists on sleeping in separate beds 4 nights a week due to opposite work shifts'],
    ['Pasangan memaksamu ikut begadang menemaninya bekerja sampai jam 2 pagi meski kamu harus bangun jam 6', 'Partner begs you to stay awake beside them working until 2 AM even on work nights'],
  ],
  [
    2,
    ['Pasangan selalu mencari pembenaran dari zodiak atau tes kepribadian setiap kali berbuat salah padamu', 'Partner blames their zodiac sign or personality type every time they hurt your feelings'],
    ['Pasangan selalu meminta maaf terlalu cepat tanpa pernah benar-benar mengubah kebiasaan buruk yang sama', 'Partner apologizes instantly every time without ever changing the exact same bad habit'],
  ],

  // Intensity 3 (13 cards)
  [
    3,
    ['Pasangan kedapatan sering curhat masalah ranjang dan kekuranganmu ke rekan kerja lawan jenis di kantornya', 'Partner vents about your sex life and flaws to an opposite-sex coworker daily'],
    ['Pasangan kedapatan membelikan hadiah ulang tahun mahal untuk sahabat lawan jenisnya tanpa memberitahumu', 'Partner secretly buys an expensive birthday gift for their opposite-sex best friend'],
  ],
  [
    3,
    ['Mantan pasanganmu ternyata atasan langsung di kantor barumu dan pasangan memintamu segera mengundurkan diri', 'Your ex turns out to be your new boss, and your partner demands you quit immediately'],
    ['Pasanganmu bekerja satu tim proyek luar kota selama 6 bulan bersama mantan pacar yang dulu paling dia cintai', 'Your partner travels on a 6-month work project with the ex they once loved most'],
  ],
  [
    3,
    ['Pasangan diam-diam menyembunyikan bonus tahunan Rp40 juta di rekening pribadi sementara kamu menanggung tagihan listrik', 'Partner hides a $2,500 bonus in a secret account while you cover all utility bills'],
    ['Pasangan memaksamu menggabungkan seluruh gaji ke rekening bersama tapi kamu hanya dijatah uang jajan mingguan', 'Partner forces full salary pooling into one account and gives you a strict weekly allowance'],
  ],
  [
    3,
    ['Orang tua pasangan ikut memegang kunci duplikat rumah kalian dan sering masuk saat kalian berdua sedang bekerja', 'Your in-laws hold a spare key to your house and walk in freely while you are at work'],
    ['Orang tua pasangan menuntut kalian pindah rumah ke sebelah rumah mereka tepat setelah anak pertama lahir', 'Your in-laws demand you move right next door to them the moment your first baby arrives'],
  ],
  [
    3,
    ['Kamu menemukan riwayat pencarian pasangan yang mencari tahu profil mantan pacarnya setiap malam selama sebulan', 'You find your partner’s search history checking their ex’s profile nightly for a month'],
    ['Kamu menemukan pasangan memakai aplikasi catatan terkunci untuk menulis daftar sifatmu yang membuatnya kesal', 'You find a locked notes file on your partner’s phone listing everything they dislike about you'],
  ],
  [
    3,
    ['Pasangan mendapat tawaran kerja gaji dua kali lipat tapi harus pindah ke daerah tambang terpencil 3 tahun', 'Partner gets a double-salary offer requiring 3 years in a remote mining town'],
    ['Kamu harus melepas promosi direktur di Jakarta karena pasangan menolak meninggalkan bisnis kecilnya di Bandung', 'You must turn down a director promotion in the capital because your partner refuses to move'],
  ],
  [
    3,
    ['Setiap kali kalian bertengkar besar, pasangan selalu mengancam akan berkemas dan pulang ke rumah orang tuanya', 'During every major fight, your partner packs a bag and threatens to move back to their parents'],
    ['Setiap kali kalian bertengkar besar, pasangan langsung memblokir nomormu selama 2 hari penuh agar kamu mencarinya', 'During every major fight, your partner blocks your number for 48 hours to make you chase them'],
  ],
  [
    3,
    ['Pasangan mengaku masih menyimpan perasaan sayang sebagai teman pada mantan yang baru saja bercerai bulan lalu', 'Partner admits they still care deeply for an ex who just got divorced last month'],
    ['Pasangan menolak memblokir nomor mantannya yang terus mengirim pesan rindu di tengah malam tiap akhir pekan', 'Partner refuses to block an ex who sends late-night "I miss you" texts every weekend'],
  ],
  [
    3,
    ['Pasangan memaksamu ikut menanggung cicilan utang kartu kredit miliknya yang menumpuk sebelum kalian menikah', 'Partner expects you to help pay off their pre-marriage credit card debt after the wedding'],
    ['Pasangan menolak keras membantu biaya pengobatan orang tuamu meski tabungan bersamanya lebih dari cukup', 'Partner refuses to help pay your parent’s medical bills despite having plenty in joint savings'],
  ],
  [
    3,
    ['Kakak iparmu pindah menumpang di rumah kalian selama 1 tahun tanpa bayar sewa dan sering menyuruhmu beberes', 'Your sibling-in-law moves in rent-free for a year and bosses you around about chores'],
    ['Pasanganmu selalu lebih memercayai cerita adiknya daripada pembelaanmu setiap kali terjadi konflik di rumah', 'Partner always believes their sibling’s version over yours whenever household conflicts erupt'],
  ],
  [
    3,
    ['Pasangan memintamu menonaktifkan seluruh akun media sosial pribadimu demi membuktikan kesetiaan padanya', 'Partner demands you delete all personal social media accounts to prove your loyalty'],
    ['Pasangan memasang aplikasi pelacak aktivitas layar di laptopmu karena pernah memergokimu menonton konten dewasa', 'Partner installs screen-monitoring software on your laptop after catching you watching porn'],
  ],
  [
    3,
    ['Kalian harus menjalani hubungan jarak jauh antar benua dengan perbedaan waktu 12 jam selama 3 tahun penuh', 'You endure a 3-year intercontinental LDR with a 12-hour time difference and rare visits'],
    ['Kalian tinggal satu atap tapi sama-sama bekerja 14 jam sehari hingga hanya bertemu 20 menit sebelum tidur', 'You live together but both work 14-hour days, seeing each other only 20 minutes nightly'],
  ],
  [
    3,
    ['Pasangan selalu menolak diajak konseling pernikahan meski hubungan kalian sudah terasa dingin selama setahun terakhir', 'Partner refuses couples therapy even though your relationship has felt cold for a full year'],
    ['Pasangan mau ikut konseling tapi hanya menyalahkanmu di depan terapis dan menolak mengakui kesalahannya sendiri', 'Partner attends therapy only to blame you in front of the counselor and deny any fault'],
  ],

  // Intensity 4 (13 cards)
  [
    4,
    ['Pasangan mengaku pernah mencium dan bermalam di hotel bersama mantan saat kalian sedang jeda bertengkar seminggu', 'Partner confesses they kissed and stayed in a hotel with an ex during your one-week fight'],
    ['Pasangan mengaku diam-diam bertemu dan makan malam mingguan dengan mantan selama setahun terakhir di belakangmu', 'Partner confesses they met their ex weekly for secret dinners behind your back for a year'],
  ],
  [
    4,
    ['Kamu menemukan bukti pasangan masih membayar sewa apartemen untuk mantannya dengan alasan mantannya sedang bangkrut', 'You find bank transfers showing your partner pays their ex’s rent claiming they are broke'],
    ['Kamu menemukan pasangan masih menyimpan nomor telepon dan foto vulgar mantan pacarnya di brankas cloud', 'You find explicit photos and the phone number of an ex saved in your partner’s cloud vault'],
  ],
  [
    4,
    ['Pasangan diam-diam menarik seluruh dana pendidikan anak untuk modal investasi kripto yang akhirnya rugi 90%', 'Partner secretly withdrew your child’s college fund for crypto that crashed by 90%'],
    ['Pasangan diam-diam menggadaikan BPKB mobil keluarga tanpa izinmu untuk menalangi bisnis temannya yang macet', 'Partner secretly pawned your family car title without asking to bail out a friend’s business'],
  ],
  [
    4,
    ['Ibu mertuamu mengancam tidak akan mengakui cucunya jika kalian tidak menamai dan membesarkan anak sesuai aturannya', 'Your mother-in-law threatens to disown your baby unless raised strictly under her rules'],
    ['Ayah mertuamu memaksa pasangan memilih antara menerima warisan perusahaan keluarga atau menceraikanmu tahun ini', 'Your father-in-law forces your partner to pick between the family business or divorcing you'],
  ],
  [
    4,
    ['Membuka HP pasangan saat dia mandi lalu menemukan grup Telegram berisi video porno dan komentar melecehkan rekan kerjanya', 'Check your partner’s phone and find a Telegram group trading porn and degrading coworker photos'],
    ['Membuka laptop pasangan lalu menemukan profil aktifnya di situs kencan pencari selingkuhan dengan foto wajah asli', 'Open your partner’s laptop and find an active affair-dating profile using their real face'],
  ],
  [
    4,
    ['Pasangan mendapat tugas permanen ke luar negeri dan memintamu berhenti total dari kariermu untuk jadi ibu atau bapak rumah tangga', 'Partner takes a permanent overseas post and expects you to quit your career to stay home'],
    ['Kamu memilih bertahan mengejar karier di tanah air tapi harus menerima pernikahan jarak jauh tanpa batas waktu pulang', 'You stay home for your career and accept an open-ended long-distance marriage with no return date'],
  ],
  [
    4,
    ['Pasangan mengaku tidak pernah benar-benar mencintaimu sejak awal tapi menikahimu karena usiamu sama-sama matang', 'Partner admits they never felt deep romantic love and married you mostly out of timing'],
    ['Pasangan mengaku hanya merasa nyaman dengan kestabilan finansialmu sementara hatinya masih tertinggal pada orang lain', 'Partner admits they stay for your financial stability while still loving someone else'],
  ],
  [
    4,
    ['Memergoki pasangan mengirim pesan mesra berbalut candaan ke sahabat dekatmu sendiri setiap kali kamu sedang dinas luar kota', 'Catch your partner sending flirty late-night texts to your own best friend whenever you travel'],
    ['Memergoki pasangan diam-diam mengintip dan merekam saat adik iparmu atau temanmu menginap di rumah kalian', 'Catch your partner secretly spying on your houseguest when they stay over'],
  ],
  [
    4,
    ['Mengetahui pasangan pernah melakukan aborsi atau punya anak yang diserahkan ke panti tanpa pernah jujur sebelum menikah', 'Learn your partner hid a past abortion or adoption from an ex before your wedding'],
    ['Mengetahui pasangan sebenarnya mandul sejak lama tapi sengaja menyembunyikan hasil tes medisnya darimu sebelum nikah', 'Learn your partner knew they were infertile for years and hid the medical report before marriage'],
  ],
  [
    4,
    ['Pasangan menolak bekerja setelah dipecat dan hanya main gim seharian selama 2 tahun sementara kamu kerja dua shift', 'Partner refuses to job-hunt for 2 years after getting fired while you work two jobs'],
    ['Pasangan memaksamu menyerahkan seluruh aset warisan orang tuamu agar diatasnamakan berdua sebelum kalian punya anak', 'Partner demands you put your inherited family assets in both names before having kids'],
  ],
  [
    4,
    ['Setiap kali kamu sakit keras, pasangan lebih memilih pergi liburan bersama teman-temannya daripada menjagamu di rumah sakit', 'Whenever you fall seriously ill, your partner still goes on friend trips instead of staying'],
    ['Setiap kali keluargamu mengalami musibah finansial, pasangan langsung menuduh keluargamu sengaja memeras uang kalian', 'Whenever your family hits hardship, your partner accuses them of trying to drain your money'],
  ],
  [
    4,
    ['Menemukan riwayat percakapan pasangan dengan mantan yang masih memanggil sayang dan merencanakan pertemuan diam-diam minggu depan', 'Find texts with an ex using pet names and planning a secret hotel meet next week'],
    ['Menemukan pasangan memasang alat penyadap suara kecil di tas atau mobilmu karena menuduhmu berselingkuh di kantor', 'Find a hidden voice recorder your partner planted in your car suspecting an office affair'],
  ],
  [
    4,
    ['Pasangan memintamu menandatangani surat perjanjian bahwa kamu tidak berhak menuntut harta gono-gini jika bercerai nanti', 'Partner asks you to sign a post-nup waiving all rights to marital assets in any divorce'],
    ['Pasangan diam-diam memindahkan seluruh saldo tabungan bersama ke rekening atas nama ibunya sendiri tanpa sepengetahuanmu', 'Partner secretly transfers your entire joint savings into their mother’s bank account'],
  ],

  // Intensity 5 (13 cards)
  [
    5,
    ['Mengetahui pasanganmu rutin membayar pekerja seks komersial di setiap perjalanan dinas luar kota selama 4 tahun pernikahan', 'Discover your partner has hired sex workers on every business trip for 4 years of marriage'],
    ['Mengetahui pasanganmu menjalin hubungan cinta dan seksual diam-diam dengan atasannya sendiri demi mendapatkan promosi jabatan', 'Discover your partner had a secret sexual affair with their boss solely to earn a promotion'],
  ],
  [
    5,
    ['Pasanganmu mengaku bahwa anak pertama kalian bukan anak biologismu setelah tes DNA dilakukan diam-diam untuk keperluan medis', 'Partner confesses your firstborn is not biologically yours after a medical DNA test exposes it'],
    ['Kamu mengetahui pasanganmu diam-diam masih berhubungan seks dengan mantannya sampai dua minggu sebelum hari pernikahan kalian', 'Learn your partner kept sleeping with their ex right up until two weeks before your wedding'],
  ],
  [
    5,
    ['Pasanganmu diam-diam menjual rumah tinggal kalian berdua ke rentenir untuk melunasi utang bisnis gelap dan kalian diusir hari ini', 'Partner secretly sold your home to loan sharks over a shady debt and you get evicted today'],
    ['Pasanganmu diam-diam menguras rekening pensiun orang tuamu menggunakan akses bank yang pernah kamu pinjamkan dulu', 'Partner secretly drained your elderly parents’ retirement account using login info you shared'],
  ],
  [
    5,
    ['Orang tua pasanganmu terbukti memalsukan dokumen harta sehingga kamu yang terancam masuk penjara jika tidak menceraikan pasanganmu', 'Your in-laws forged asset deeds in your name, leaving you facing prison unless you divorce'],
    ['Pasanganmu memaksa kamu menggugurkan atau membatalkan adopsi anak yang sudah kalian nantikan karena tekanan ancaman warisan keluarganya', 'Partner pressures you to give up your expected child because their family threatened disinheritance'],
  ],
  [
    5,
    ['Menemukan folder tersembunyi di HP pasangan berisi ribuan foto dan video intim mantan-mantannya yang dikumpulkan tanpa izin mereka', 'Find a hidden folder on your partner’s phone full of non-consensual intimate videos of exes'],
    ['Mengetahui pasanganmu diam-diam merekam hubungan seks kalian berdua lalu menyimpannya di cloud bersama grup teman prianya', 'Learn your partner secretly filmed you two having sex and uploaded it to a friends’ cloud group'],
  ],
  [
    5,
    ['Pasanganmu menuntut kamu melepas jabatan manajer puncak dan menjadi pengurus rumah tangga penuh selama 10 tahun jika ingin pernikahan bertahan', 'Partner demands you quit your senior manager role to stay home full-time for 10 years if you want to save the marriage'],
    ['Kamu menolak melepas kariermu dan tetap bekerja penuh waktu, tapi pasangan langsung menuntut cerai serta menuntut pembagian 60% penghasilanmu', 'Refuse to quit your career and keep working full-time, triggering an immediate divorce filing demanding 60% of your income'],
  ],
  [
    5,
    ['Pasanganmu mengaku selama 7 tahun menikah dia memalsukan setiap orgasme dan perasaan cintanya karena sebenarnya memiliki orientasi berbeda', 'Partner confesses they faked every orgasm and "I love you" for 7 years while hiding their true orientation'],
    ['Pasanganmu mengaku menikahimu hanya untuk menutupi skandal besar keluarganya dari publik dan tidak pernah menyentuhmu dengan tulus', 'Partner confesses they only married you to cover up a family scandal and never loved you'],
  ],
  [
    5,
    ['Memergoki pasanganmu diam-diam menggelapkan uang gaji asisten rumah tangga dan memalsukan kwitansi belanja bulanan kalian selama 3 tahun', 'Catch your partner secretly skimming your housekeeper’s wages and faking monthly grocery receipts for 3 years'],
    ['Mengetahui pasanganmu diam-diam menjual perhiasan warisan ibumu dan menggantinya dengan barang imitasi persis sama di kotak brankas', 'Discover your partner secretly sold your mother’s heirloom jewelry and replaced every piece in the safe with cheap fakes'],
  ],
  [
    5,
    ['Harus memilih memaafkan pasangan yang melakukan kekerasan fisik saat mabuk hingga tulang rusukmu retak, atau melaporkannya ke polisi', 'Choose between forgiving a drunk partner who broke your ribs or pressing criminal charges'],
    ['Mengetahui pasanganmu diam-diam mencampurkan obat tidur ke minumanmu setiap malam agar dia bisa keluar menemui selingkuhannya', 'Discover your partner slips sleeping pills into your drink nightly to sneak out to an affair'],
  ],
  [
    5,
    ['Pasanganmu terkena vonis penjara 10 tahun karena penipuan investasi dan memintamu menunggu sambil menanggung malu sosial sendirian', 'Partner gets sentenced to 10 years for fraud and begs you to wait while facing public shame alone'],
    ['Pasanganmu bersedia bebas dari penjara dengan syarat bersaksi palsu menuduhmu sebagai otak utama kejahatan keuangannya', 'Partner accepts a plea deal framing you as the mastermind of their financial crime'],
  ],
  [
    5,
    ['Dokter menyatakan hanya satu nyawa yang bisa diselamatkan saat persalinan darurat: nyawa pasanganmu atau nyawa bayi kalian berdua', 'Doctors say only one life can be saved during emergency labor: your partner or your newborn'],
    ['Pasanganmu menolak menandatangani izin operasi penyelamatan nyawamu karena bertentangan dengan keyakinan sekte keluarganya', 'Partner refuses to sign consent for your life-saving surgery due to their family sect’s rules'],
  ],
  [
    5,
    ['Menemukan surat perjanjian rahasia bahwa pasanganmu dibayar Rp500 juta oleh keluargamu sendiri untuk pura-pura mencintaimu', 'Find a secret contract showing your own family paid your partner $30k to pretend to love you'],
    ['Mengetahui pasanganmu sebenarnya adalah saudara tiri biologismu yang baru terungkap dari tes genetik setelah 5 tahun menikah', 'Discover after 5 years of marriage that a genetic test proves your partner is your biological half-sibling'],
  ],
  [
    5,
    ['Pasanganmu mengalami kecanduan alkohol dan narkoba berat hingga menjual cincin nikah dan mengancam melukai anak kalian jika dilarang', 'Partner’s severe drug addiction drives them to pawn wedding rings and threaten your child if stopped'],
    ['Pasanganmu sengaja membiarkan rumah kalian terbakar demi klaim asuransi padahal hewan peliharaan dan barang orang tuamu di dalam', 'Partner intentionally sets your house on fire for insurance money with pets and heirlooms inside'],
  ],
];

export const gunCouplesPart3 = packSimple('gtyh-cpl', ['couples'], rows, 136);
