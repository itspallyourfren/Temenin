import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // === INTENSITY 1 (13 cards) ===
  [
    1,
    ['Temanmu selalu menyetel lagu dangdut koplo atau EDM keras-keras saat kalian belajar atau kerja bareng', 'Friend blasts loud EDM or techno music right next to you while you try to study or work'],
    ['Temanmu selalu mengetuk-ngetuk meja dan bersiul tepat di telingamu tiap 10 detik saat hening', 'Friend taps the table loudly and whistles two inches from your ear every 10 seconds in silence'],
  ],
  [
    1,
    ['Setiap kali memesan makan online bareng, temanmu selalu mencoret satu laukmu dan menggantinya dengan sayur pahit', 'Every time you order delivery together, your friend swaps your meat dish for bitter steamed veggies'],
    ['Setiap kali memesan makan online bareng, temanmu selalu memilih restoran yang baru buka 2 jam lagi', 'Every time you order delivery together, your friend picks a spot with a 2-hour delivery wait'],
  ],
  [
    1,
    ['Punya teman yang selalu menjawab setiap pertanyaanmu dengan "terserah" tapi langsung cemberut begitu kamu memilih tempat', 'Have a friend who answers every question with "up to you" then sulks the second you pick a spot'],
    ['Punya teman yang memaksakan 5 rencana sekaligus lalu membatalkan semuanya 10 menit sebelum jam ketemuan', 'Have a friend who plans 5 stops in one night then cancels everything 10 minutes before meeting'],
  ],
  [
    1,
    ['Nongkrong di rumah teman tapi kamu harus duduk di lantai dingin tanpa bantal karena sofanya penuh bulu kucing', 'Hang out at a friend’s place sitting on the bare cold floor because their couch is covered in cat hair'],
    ['Nongkrong di rumah teman tapi orang tuanya ikut duduk di sebelah kalian dan menginterogasi gajimu selama 2 jam', 'Hang out at a friend’s place while their parents sit beside you interrogating your salary for 2 hours'],
  ],
  [
    1,
    ['Temanmu selalu meminjam pulpen, payung, dan korek apimu lalu membawanya pulang tanpa pernah dikembalikan', 'Friend borrows your pens, umbrella, and lighter every hangout and takes them home for good'],
    ['Temanmu selalu menghabiskan tisu basah dan parfum di tasmu setiap kali kalian naik kendaraan umum', 'Friend uses up half your wet wipes and expensive cologne every time you commute together'],
  ],
  [
    1,
    ['Main board game 3 jam bareng teman yang selalu menuduhmu curang tiap kali dia kalah dadu', 'Play a 3-hour board game with a friend who accuses you of cheating every time they roll low'],
    ['Main board game 3 jam bareng teman yang selalu membaca buku aturan 15 menit sebelum mengambil giliran', 'Play a 3-hour board game with a friend who rereads the rulebook for 15 minutes before every turn'],
  ],
  [
    1,
    ['Setiap kali kamu bercerita seru, temanmu selalu memotong untuk menunjukkan video kucing atau meme di HP-nya', 'Whenever you tell a story, your friend interrupts to shove random cat memes in your face'],
    ['Setiap kali kamu bercerita seru, temanmu menatapmu kosong sambil bermain game di HP lalu bertanya "tadi ngomong apa?"', 'Whenever you tell a story, your friend stares at their phone game and asks "wait, what did you say?"'],
  ],
  [
    1,
    ['Pergi camping bareng teman yang lupa membawa tenda dan memaksa tidur berdesakan di dalam kantong tidurmu', 'Go camping with a friend who forgot their tent and squeezes inside your single sleeping bag'],
    ['Pergi camping bareng teman yang membawa 4 tas koper besar dan memaksamu memanggul setengahnya mendaki bukit', 'Go camping with a friend who packed 4 heavy suitcases and makes you haul half uphill'],
  ],
  [
    1,
    ['Temanmu selalu mengundang dirimu ke acara ulang tahunnya, tapi semua tamu lain ternyata anggota MLM yang menjual produk', 'Friend invites you to their birthday party, only for every guest to be an MLM seller pitching you'],
    ['Temanmu selalu mengajakmu ketemuan kangen, tapi baru 5 menit duduk dia langsung menawari asuransi jiwa', 'Friend invites you for a catch-up coffee, then spends the entire hour pitching life insurance'],
  ],
  [
    1,
    ['Di perjalanan jauh, temanmu memutar 1 lagu yang sama berulang-ulang selama 4 jam penuh tanpa boleh diganti', 'On a 4-hour road trip, your friend loops the exact same pop song nonstop with zero skips allowed'],
    ['Di perjalanan jauh, temanmu mematikan radio dan mengajakmu berdebat soal politik keluarga selama 4 jam penuh', 'On a 4-hour road trip, your friend turns off the radio to debate family politics the entire drive'],
  ],
  [
    1,
    ['Setiap kali nongkrong di kafe, temanmu selalu memesan es batu ekstra lalu mengunyahnya keras-keras sepanjang obrolan', 'At every cafe hangout, your friend orders extra ice and crunches it loudly right into the mic'],
    ['Setiap kali nongkrong di kafe, temanmu selalu menyedot habis sisa minumanmu saat kamu baru ke toilet sebentar', 'At every cafe hangout, your friend slurps down the rest of your drink while you hit the restroom'],
  ],
  [
    1,
    ['Temanmu selalu mengganti nama kontakmu dengan julukan memalukan dan mengirim screenshot-nya ke grup tiap ulang tahunmu', 'Friend saves your contact under an ugly nickname and posts screenshots of it in the group every birthday'],
    ['Temanmu selalu mengunggah video aibmu saat jatuh atau terpeleset 5 tahun lalu tepat di hari wisuda atau promosimu', 'Friend reposts an old video of you slipping flat on your face right on your graduation or promotion day'],
  ],
  [
    1,
    ['Harus menukar sepatumu yang bersih dengan sandal jepit basah milik teman selama 2 jam berjalan di mal', 'Swap your clean sneakers for a friend’s wet rubber flip-flops for a 2-hour walk through the mall'],
    ['Harus memakai topi badut atau kacamata mainan warna neon milik teman selama kalian makan malam di restoran ramai', 'Wear your friend’s giant neon toy sunglasses throughout dinner at a packed restaurant'],
  ],

  // === INTENSITY 2 (13 cards) ===
  [
    2,
    ['Kamu harus membayarkan cicilan motor temanmu bulan ini sebesar 1,5 juta agar tidak ditarik leasing, tapi dia sering menghilang', 'Pay your friend’s $100 scooter payment this month so it is not repossessed, even though they ghost you'],
    ['Kamu menolak membayar, dan motor itu ditarik tepat di depan rumahmu sehingga temanmu menumpang tidur di sofamu 2 bulan', 'Refuse to pay, so it gets repossessed outside your house and your friend crashes on your couch for 2 months'],
  ],
  [
    2,
    ['Saat liburan di Bali, temanmu mabuk berat di kolam renang umum dan melepas celananya di depan puluhan turis', 'On a Bali trip, your drunk friend strips naked in the public resort pool in front of dozens of tourists'],
    ['Saat liburan di Bali, temanmu muntah tepat di atas meja bar dan kamu dipaksa staf membersihkan serta membayar denda 1 juta', 'On a Bali trip, your friend pukes on the bar counter and staff force you to clean it and pay a $65 fine'],
  ],
  [
    2,
    ['Kamu harus memberi nilai jujur dari 1 sampai 10 terhadap penampilan fisik setiap teman di meja ini sekarang juga', 'Rate the physical attractiveness of every single friend at this table from 1 to 10 out loud right now'],
    ['Kamu harus menyebutkan siapa 1 orang di meja ini yang paling tidak kamu percaya untuk memegang uang 5 juta', 'Name out loud the one person at this table you trust the least to hold $300 in cash overnight'],
  ],
  [
    2,
    ['Temanmu diam-diam memakai fotomu di aplikasi kencan Tinder untuk menipu orang lain dan mengajak mereka bertemu', 'Friend secretly uses your photos on a dating app to catfish strangers and set up fake meetups'],
    ['Temanmu diam-diam mendaftarkan nomor HP-mu ke 20 situs pinjaman online dan agen properti sehingga kamu diteror tiap jam', 'Friend signs your phone number up for 20 spam loan and real estate sites so you get called every hour'],
  ],
  [
    2,
    ['Setiap kali kamu dapat pacar baru, sahabatmu selalu membandingkan pacarmu dengan mantanmu di depan grup', 'Whenever you get a new partner, your best friend compares them to your ex in front of the group'],
    ['Setiap kali kamu putus cinta, sahabatmu langsung mengajak mantanmu nongkrong bareng dengan alasan "menjaga silaturahmi"', 'Whenever you break up, your best friend immediately invites your ex out for coffee to "stay neutral"'],
  ],
  [
    2,
    ['Temanmu menumpahkan kopi panas ke laptop kerjamu sampai mati total, lalu bilang "namanya juga musibah, jangan marah dong"', 'Friend spills hot coffee onto your work laptop until it dies, then laughs and says "accidents happen, chill"'],
    ['Temanmu menjatuhkan HP barumu ke kloset umum sampai retak parah, lalu cuma mengganti dengan uang Rp100 ribu', 'Friend drops your new phone into a public toilet, cracks the screen, and hands you $6 to "cover it"'],
  ],
  [
    2,
    ['Kamu harus mengirim chat "Aku masih sering memikirkanmu" ke mantan terakhirmu dan membiarkan temanmu memegang HP-mu 1 jam', 'Text "I still think about you" to your last ex and hand your phone to a friend for 1 full hour'],
    ['Kamu harus menelepon orang tuamu sekarang dengan speaker aktif dan mengaku kamu baru saja dipecat dari pekerjaan', 'Call your parents on speakerphone right now and tell them you just got fired from your job'],
  ],
  [
    2,
    ['Temanmu selalu menjelek-jelekkan selera berpakaianmu di depan gebetanmu agar kamu terlihat bodoh dan tidak percaya diri', 'Friend mocks your outfit in front of your crush to make you look stupid and insecure'],
    ['Temanmu selalu menceritakan momen kamu ngompol atau menangis saat mabuk setiap kali kamu kenalan dengan orang baru', 'Friend tells the story of you wetting your pants or crying drunk every time you meet someone new'],
  ],
  [
    2,
    ['Jika kamu mau uang tunai 3 juta malam ini, kamu harus mencium bibir teman di sebelah kananmu selama 10 detik penuh', 'Take $200 cash tonight, but you must kiss the friend on your right on the lips for 10 full seconds'],
    ['Kamu menolak uang 3 juta itu, tapi kamu wajib mentraktir seluruh meja ini ronde minuman berikutnya dari uangmu sendiri', 'Turn down the $200 cash, and you must buy the entire table’s next round of drinks out of pocket'],
  ],
  [
    2,
    ['Teman sekamarmu selalu membawa pulang orang asing dari aplikasi kencan tiap malam Jumat dan mengunci pintu sampai jam 12 siang', 'Your roommate brings home random hookups every Friday night and locks you out of the room until noon'],
    ['Teman sekamarmu selalu menangis tersedu-sedu teleponan dengan mantannya dari jam 1 sampai jam 4 pagi setiap hari kerja', 'Your roommate sobs loudly on the phone with their ex from 1 AM to 4 AM every single work night'],
  ],
  [
    2,
    ['Kamu tidak sengaja mendengar dua sahabatmu sedang merencanakan liburan ke Jepang tanpa mengajakmu meski kalian selalu bertiga', 'Overhear your two best friends planning a Japan trip without inviting you even though you are always a trio'],
    ['Kamu tahu semua temanmu punya jadwal nongkrong rutin setiap Kamis malam di dekat rumahmu tapi tidak pernah mengundangmu', 'Find out all your friends hang out every Thursday night two blocks from your house without ever texting you'],
  ],
  [
    2,
    ['Harus memakan 1 potong roti yang sudah jatuh ke lantai kafe selama 5 detik lalu dijilat sepatu oleh temanmu sendiri', 'Eat a slice of bread dropped on the cafe floor for 5 seconds right after a friend’s shoe steps on it'],
    ['Harus minum 1 gelas kecil air keran toilet restoran yang dicampur perasan jeruk nipis di depan semua orang di meja', 'Drink a shot glass of restaurant bathroom tap water mixed with lime juice in front of everyone'],
  ],
  [
    2,
    ['Temanmu mengajakmu patungan bisnis kaus, tapi saat laku dia mengambil 90% untung dengan alasan "ide awalnya dari gue"', 'Friend splits a t-shirt side hustle with you, then keeps 90% of the profit claiming "it was my idea"'],
    ['Temanmu mengajakmu patungan bisnis makanan, tapi saat rugi dia menghilang dan meninggalkan utang bahan baku Rp5 juta padamu', 'Friend splits a food stall with you, then vanishes when it flops, leaving you with a $300 supplier bill'],
  ],

  // === INTENSITY 3 (13 cards) ===
  [
    3,
    ['Kamu diberi pilihan: hapus 1 teman yang paling toxic dari grup chat sekarang, tapi seluruh isi chat pribadimu dengannya terbongkar ke meja', 'Kick the most toxic friend out of the group chat right now, but your private DMs with them get read aloud'],
    ['Kamu membiarkannya tetap di grup chat, tapi kamu wajib mengajaknya berdua saja liburan akhir pekan ini dan menanggung semua biaya', 'Keep them in the chat, but you must take a solo weekend trip with them and pay 100% of the bill'],
  ],
  [
    3,
    ['Saat semua teman mabuk berat di kamar hotel, kamu tahu salah satu temanmu mencuri jam tangan mewah milik tamu sebelah', 'While drunk at a hotel, you catch your friend stealing a luxury watch from the neighboring room'],
    ['Saat semua teman mabuk berat di kamar hotel, kamu sadar salah satu temanmu sengaja merusak TV 65 inci dan menyalahkanmu ke resepsionis', 'While drunk at a hotel, your friend smashes the 65-inch TV and blames you directly to the front desk'],
  ],
  [
    3,
    ['Kamu harus memilih: tiduri mantan sahabatmu malam ini dengan jaminan tidak ada yang tahu, atau cium pacar sahabatmu di depan meja sekarang', 'Choose: sleep with your best friend’s ex tonight in total secrecy, or kiss their current partner at this table'],
    ['Kamu menolak keduanya, tapi kamu harus membacakan chat paling mesum di HP-mu keras-keras kepada semua orang di meja ini', 'Refuse both, and you must read your filthiest sext from your phone out loud to everyone at this table'],
  ],
  [
    3,
    ['Teman terdekatmu meminjam uang 15 juta untuk biaya operasi ibunya, tapi ternyata uang itu dipakai buat judi slot online sampai habis', 'Closest friend borrows $1,000 for their mom’s surgery, then blows every single cent on online slot gambling'],
    ['Teman terdekatmu meminjam uang 15 juta untuk modal nikah, lalu setelah pesta mewah dia memblokir nomormu dan pindah kota', 'Closest friend borrows $1,000 for their wedding, throws a lavish party, then blocks you and moves away'],
  ],
  [
    3,
    ['Jika ada teman di meja ini yang pernah kamu bicarakan kejelekannya minggu lalu, sebutkan namanya dan ulangi kalimatmu di depannya', 'If you talked trash about anyone at this table last week, name them and repeat your exact words to their face'],
    ['Jika kamu diam saja malam ini, kamu wajib menyerahkan HP-mu tidak terkunci kepada orang di sebelahmu selama 15 menit penuh', 'Refuse to confess, and you must hand your unlocked phone to the person beside you for 15 straight minutes'],
  ],
  [
    3,
    ['Kamu ketahuan oleh teman sekantormu yang juga sahabatmu sedang mencuri data klien untuk dijual ke kompetitor', 'Your best friend who works at your office catches you stealing client data to sell to a rival firm'],
    ['Kamu memergoki sahabat sekantormu sedang memanipulasi laporan keuangan dan dia menawarkan bagian 30 juta agar kamu diam', 'Catch your office best friend cooking the company books, and they offer you a $2,000 cut to stay silent'],
  ],
  [
    3,
    ['Saat road trip 6 jam, mobil kalian menabrak pagar rumah warga karena temanmu mengantuk, dan dia memintamu mengaku sebagai sopirnya', 'On a road trip, your sleepy friend crashes into a fence and begs you to tell police you were driving'],
    ['Kamu menolak mengaku sebagai sopir sehingga temanmu ditahan polisi semalaman, tapi besoknya dia menyebarkan rumor kamu kabur duluan', 'Refuse to take the blame so your friend gets arrested, and they tell everyone you abandoned them'],
  ],
  [
    3,
    ['Tunjukkan foto telanjang atau foto paling vulgar yang tersimpan di folder tersembunyi HP-mu ke satu teman pilihanmu sekarang', 'Show the most explicit nude or spicy photo in your phone’s hidden folder to one friend of your choice right now'],
    ['Biarkan seluruh meja ini mendengar rekaman suara paling memalukan atau panggilan telepon terakhirmu lewat speaker aktif', 'Play your most embarrassing voice note or your last recorded phone call on speaker for the entire table'],
  ],
  [
    3,
    ['Sahabatmu diam-diam berpacaran dengan bos yang baru saja memecatmu secara tidak adil minggu lalu', 'Your best friend secretly starts dating the exact boss who unfairly fired you last week'],
    ['Sahabatmu menerima tawaran posisi kerjamu tepat dua hari setelah kamu dipecat dengan gaji lebih tinggi dari gajimu dulu', 'Your best friend accepts your exact old job two days after you were fired, at a higher salary'],
  ],
  [
    3,
    ['Setiap kali kamu berbohong di meja ini mulai sekarang, kamu wajib membayar denda tunai Rp200 ribu ke tengah meja saat itu juga', 'Every time you tell a lie at this table from now on, you must slap $15 cash onto the table immediately'],
    ['Setiap kali kamu menolak menjawab pertanyaan temanmu malam ini, kamu wajib meminum 2 sloki alkohol murni berturut-turut', 'Every time you dodge a question tonight, you must take 2 straight shots of hard liquor back-to-back'],
  ],
  [
    3,
    ['Temanmu mengajakmu ikut menyelinap masuk ke pesta pernikahan orang kaya yang tidak dikenal, tapi kalian tertangkap petugas keamanan', 'Friend talks you into crashing a rich stranger’s wedding, and security locks both of you in a back room'],
    ['Temanmu mengajakmu makan di restoran bintang lima lalu lari tanpa membayar (dine and dash), tapi kamu tersandung dan tertangkap sendiri', 'Friend talks you into dining and dashing at a five-star steakhouse, and you trip and get caught alone'],
  ],
  [
    3,
    ['Kamu tahu pacar temanmu baru saja mengirim pesan menggoda dan mengajakmu bertemu di hotel malam ini tanpa sepengetahuan temanmu', 'Your friend’s partner just texted you a flirty invite to meet at a hotel tonight behind your friend’s back'],
    ['Kamu tidak sengaja melihat foto mesra pacar temanmu dengan orang lain di layar HP-nya saat kalian duduk bersebelahan di sofa', 'Spot a spicy photo of your friend’s partner with someone else on their screen while sitting side-by-side'],
  ],
  [
    3,
    ['Harus mengakui secara jujur di depan semua temanmu alasan sebenarnya kamu dulu putus dengan mantanmu, termasuk bagian aibmu sendiri', 'Confess to the whole table the real ugly reason your last relationship ended, including your own worst flaw'],
    ['Harus membacakan isi chat terakhir yang kamu kirim ke gebetan atau pasanganmu malam ini dengan nada dramatis di depan semua orang', 'Read the last 5 texts you sent to your crush or partner out loud with dramatic acting for everyone'],
  ],

  // === INTENSITY 4 (13 cards) ===
  [
    4,
    ['Kamu mendapat tawaran kerja impian gaji 40 juta sebulan, tapi syaratnya kamu harus menyerahkan bukti kesalahan fatal sahabatmu agar dia dipecat', 'Land a $2,500/month dream job, on the condition you hand over proof of your best friend’s fatal error to fire them'],
    ['Kamu melindungi sahabatmu agar tidak dipecat, tapi perusahaan memutus kontrak kalian berdua dan mem-blacklist nama kalian di industri', 'Protect your best friend from getting fired, so the company fires both of you and blacklists your names'],
  ],
  [
    4,
    ['Saat liburan mabuk di luar negeri, kamu berhubungan seks dengan teman di meja ini, dan keesokan paginya pasangan resmimu menelepon video call', 'While blackout drunk abroad, you sleep with someone at this table, and your partner video-calls you the next morning'],
    ['Saat liburan mabuk di luar negeri, kamu memergoki dua sahabatmu berhubungan seks padahal salah satunya baru bertunangan minggu lalu', 'While drunk abroad, you walk in on two best friends having sex even though one just got engaged last week'],
  ],
  [
    4,
    ['Teman dekatmu memohon agar kamu meminjamkan uang tabungan nikahmu 50 juta untuk membayar utang rentenir yang mengancam membunuhnya', 'Close friend begs for your $3,000 wedding savings to pay loan sharks threatening to break their legs tonight'],
    ['Kamu menolak meminjamkan uang tabunganmu karena takut tidak kembali, lalu besok pagi kamu dengar dia ditemukan babak belur di rumah sakit', 'Refuse to lend your savings, and the next morning you hear they are in the ICU after getting jumped'],
  ],
  [
    4,
    ['Jika kamu mau seluruh utang keluargamu lunas malam ini, kamu harus membocorkan video aib seksual salah satu teman di meja ini ke grup kantor', 'Have your family’s entire debt erased tonight, if you leak one friend’s sex tape to their workplace group chat'],
    ['Kamu menolak membocorkan video itu, tapi mulai besok seluruh tagihan cicilan temanmu ikut dibebankan ke rekening gajimu selama 3 tahun', 'Refuse to leak the tape, and starting tomorrow your friend’s loan payments get garnished from your paycheck for 3 years'],
  ],
  [
    4,
    ['Kamu tahu sahabatmu diam-diam adalah selingkuhan suami atau istri dari kakak kandungmu sendiri selama setahun terakhir', 'Discover your best friend has secretly been the affair partner of your own sibling’s spouse for the past year'],
    ['Kamu tahu kakak kandungmu sendiri diam-diam menghamili adik perempuan sahabat terbaikmu lalu meninggalkannya tanpa tanggung jawab', 'Discover your own sibling secretly got your best friend’s little sister pregnant and ghosted her completely'],
  ],
  [
    4,
    ['Di meja ini, kamu harus menunjuk satu teman yang menurutmu paling munafik dan membongkar satu kebohongan besarnya yang kamu ketahui', 'Point at the biggest hypocrite at this table right now and expose one massive lie they told everyone here'],
    ['Kamu menolak menunjuk siapa pun, tapi seluruh meja berhak membuka 1 aplikasi pilihan mereka di HP-mu dan membacanya keras-keras', 'Refuse to point at anyone, and the table gets to pick 1 app on your phone and read it out loud'],
  ],
  [
    4,
    ['Teman bisnismu menipumu 150 juta lalu menyalahkanmu di depan investor, dan satu-satunya cara membela diri adalah menyerahkan chat pribadinya ke polisi', 'Business partner defrauds you of $9,000 and blames you to investors; your only proof is handing their private texts to police'],
    ['Kamu menelan kerugian 150 juta itu sendirian agar tidak ada yang masuk penjara, tapi kamu harus menjual rumah atau mobilmu bulan ini', 'Swallow the $9,000 loss alone so nobody goes to jail, forcing you to sell your car or home this month'],
  ],
  [
    4,
    ['Saat pesta ulang tahun, temanmu menaruh obat perangsang atau obat tidur ke minuman seorang tamu, dan kamu melihatnya tepat sebelum tamu itu minum', 'At a house party, catch your friend spiking a guest’s drink right before the guest takes a sip'],
    ['Kamu langsung menumpahkan gelas itu dan meneriaki temanmu di depan semua tamu sampai dia kabur dan mengancam akan menghancurkan hidupmu', 'Slap the drink out of their hand and scream at your friend in front of everyone until they threaten your life'],
  ],
  [
    4,
    ['Setiap bulan kamu menerima gaji tambahan 10 juta dari temanmu, tapi setiap kali menerima kamu harus memukuli anjing liar atau mencuri barang toko', 'Get $600 extra every month from a friend, but each payday you must shoplift or beat a stray dog on camera'],
    ['Kamu menolak uang haram itu selamanya, tapi temanmu menyebarkan bukti lama keterlibatanmu dalam pencurian kecil ke HRD kantormu', 'Refuse the dirty money forever, and your friend emails old proof of your past petty theft to your HR department'],
  ],
  [
    4,
    ['Kamu mengetahui bahwa sahabatmu sengaja membuat pacarmu mabuk berat di pesta minggu lalu untuk mencoba mencium dan meraba tubuhnya', 'Find out your best friend intentionally got your partner wasted last week to kiss and grope them'],
    ['Kamu mengetahui bahwa pacarmu sendiri yang mengajak sahabatmu masuk ke kamar mandi pesta untuk berhubungan badan diam-diam', 'Find out your own partner dragged your best friend into the party bathroom to hook up behind your back'],
  ],
  [
    4,
    ['Harus mengakui di depan seluruh meja siapa teman di sini yang paling sering kamu doakan gagal atau bangkrut karena iri', 'Confess to this entire table which friend here you secretly prayed would fail or go broke out of envy'],
    ['Harus menunjukkan riwayat pencarian Google, YouTube, dan Pornhub atau situs dewasa di HP-mu selama 30 hari terakhir ke meja ini', 'Show your full Google, YouTube, and adult site search history from the last 30 days to this entire table'],
  ],
  [
    4,
    ['Sahabatmu memaksamu berbohong ke polisi bahwa kalian dirampok agar dia bisa mengklaim asuransi mobil 200 juta untuk melunasi utangnya', 'Best friend pressures you to file a false police robbery report so they can claim $12,000 car insurance'],
    ['Kamu menolak tanda tangan laporan palsu itu sehingga sahabatmu ditangkap karena penipuan asuransi dan harus masuk penjara 2 tahun', 'Refuse to sign the false report, getting your best friend arrested for insurance fraud and jailed for 2 years'],
  ],
  [
    4,
    ['Saat liburan di gunung, temanmu terpeleset ke jurang dangkal dan kakinya patah, tapi badai salju datang dan kamu hanya kuat menyelamatkan diri sendiri', 'During a mountain hike, your friend breaks their leg in a ravine as a blizzard hits and you barely have strength for yourself'],
    ['Kamu tetap turun ke jurang mencoba menggendongnya meski kemungkinan besar kalian berdua mati membeku bersama sebelum tim SAR tiba', 'Climb down to carry them despite knowing you will almost certainly both freeze to death before rescue arrives'],
  ],

  // === INTENSITY 5 (13 cards) ===
  [
    5,
    ['Kamu menemukan bukti sahabatmu diam-diam mendaftarkan merek dagang produkmu atas namanya sendiri, tapi dia memegang akses akun bank bisnismu', 'Find proof your best friend secretly trademarked your product under their own name, while they hold admin access to your business bank'],
    ['Kamu memutus seluruh aksesnya malam ini dan menggugatnya di pengadilan hak cipta, menghancurkan persahabatan 12 tahun dan membekukan dana usaha selama 2 tahun', 'Revoke their access tonight and sue in copyright court, destroying a 12-year friendship and freezing business funds for 2 years'],
  ],
  [
    5,
    ['Pilih satu teman di meja ini yang harus kehilangan seluruh tabungan pensiunnya besok pagi demi melunasi denda pajak bisnis patungan kalian yang macet', 'Pick one friend at this table to lose their entire retirement savings tomorrow to pay off your joint business’s overdue tax penalty'],
    ['Kamu menolak meminta uang siapa pun di meja ini dan menanggung penyitaan seluruh rumah serta rekeningmu sendiri demi melindungi mereka semua', 'Refuse to take anyone’s money at this table and let banks seize your own house and accounts alone to shield them all'],
  ],
  [
    5,
    ['Setiap kali kamu berkumpul dengan teman-temanmu, 1 orang acak di lingkaran kalian akan mengalami kecelakaan fatal dalam waktu 24 jam', 'Every time you hang out with your friends, 1 random person in your circle suffers a fatal crash within 24 hours'],
    ['Kamu memutus kontak dan menghilang dari hidup semua temanmu selamanya malam ini tanpa penjelasan agar mereka semua tetap hidup', 'Vanish from all your friends’ lives forever tonight with zero explanation just so every one of them stays alive'],
  ],
  [
    5,
    ['Sahabatmu mengancam akan mempublikasikan rekaman audio rahasia kamu menjelek-jelekkan klien utama jika kamu tidak memberinya komisi 40% dari proyek barumu', 'Your best friend threatens to leak audio of you trash-talking your biggest client unless you hand over 40% of your new deal’s commission'],
    ['Kamu menolak pemerasan itu dan mengaku duluan ke klien sambil meminta maaf terbuka, lalu mengakhiri kontak dengan sahabatmu di depan seluruh rekan kerja', 'Refuse the blackmail, confess to the client first with a public apology, and cut off your friend in front of all coworkers'],
  ],
  [
    5,
    ['Kamu dipaksa memilih: bongkar seluruh isi grup rahasia tempat teman-temanmu menyebarkan foto telanjang mantan-mantan mereka ke polisi, atau ikut dituduh sebagai adminnya', 'Choose: hand your friends’ secret revenge-porn group chat to the police, or take the fall as the group admin yourself'],
    ['Kamu membakar HP barang bukti itu sebelum polisi datang, tapi semua korban terus meneror keluargamu karena tahu kamu melindungi para pelaku', 'Destroy the phone evidence before police arrive, leaving the victims to harass your family for protecting the abusers'],
  ],
  [
    5,
    ['Kamu tahu satu-satunya teman yang membiayai kuliah adikmu ternyata mendapat uangnya dari menjual narkoba ke anak-anak SMA', 'Learn the only friend paying your little sibling’s tuition makes that money selling hard drugs to high school kids'],
    ['Kamu melaporkan sahabatmu ke BNN sehingga adikmu putus sekolah dan keluargamu kelaparan, sementara sahabatmu masuk penjara 15 tahun', 'Report your friend to narcotics agents, forcing your sibling to drop out while your friend gets 15 years in prison'],
  ],
  [
    5,
    ['Setiap aib perselingkuhan dan penipuan yang pernah diceritakan sahabatmu padamu bocor besok pagi dengan namamu tertera sebagai pengirimnya', 'Every affair and fraud confession your best friend told you leaks tomorrow morning with your name stamped as the sender'],
    ['Setiap aib perselingkuhan dan kebohonganmu sendiri dikirimkan otomatis malam ini ke orang tua, pasangan, dan seluruh kontak bosmu', 'Every affair and lie you ever committed gets emailed tonight to your parents, your partner, and your boss'],
  ],
  [
    5,
    ['Di sebuah penyanderaan perampokan bank, perampok memaksamu menunjuk satu teman di sebelahmu untuk ditembak di kaki agar sisanya dilepaskan', 'During a bank robbery hostage situation, the gunman forces you to pick one friend beside you to get shot in the leg so the rest walk free'],
    ['Kamu maju menawarkan kakimu sendiri untuk ditembak dengan peluru tajam, sementara seluruh temanmu langsung berlari keluar tanpa menoleh menolongmu', 'Step forward to take the bullet in your own leg while all your friends sprint out the door without looking back to help you'],
  ],
  [
    5,
    ['Kamu harus berhubungan seks dengan pasangan dari sahabat terbaikmu satu kali malam ini untuk melunasi utang judi 500 juta sahabatmu ke bos mafia', 'Sleep with your best friend’s partner once tonight to erase your best friend’s $30,000 gambling debt to a loan shark'],
    ['Kamu menolak keras, dan besok pagi sahabatmu ditemukan dengan dua jari tangannya dipotong oleh penagih utang di depan pintu kosmu', 'Refuse flat out, and tomorrow morning your best friend is dumped outside your door with two fingers chopped off'],
  ],
  [
    5,
    ['Kamu sadar rekan bisnismu mencuri daftar klien VIP kantor dan menjualnya ke agensi rival, tapi dia mengancam menuduhmu sebagai otak kebocoran data', 'Realize your business partner stole the agency’s VIP client list to sell to a rival, and they threaten to frame you as the leak mastermind'],
    ['Kamu menyerahkan seluruh bukti transfer suapnya ke CEO malam ini, meski sahabatmu bersumpah membeberkan seluruh kesalahan kerja lamamu ke industri', 'Hand their bribery wire receipts to the CEO tonight, knowing your friend swore to broadcast your past workplace mistakes across the industry'],
  ],
  [
    5,
    ['Seluruh teman di meja ini dipaksa memilih satu orang untuk menanggung seluruh dosa hukum dan utang finansial grup senilai 3 miliar atas namanya sendiri', 'Everyone at this table must vote on one person to legally absorb the group’s entire $200,000 debt and criminal charges'],
    ['Kamu sukarela mengambil seluruh utang dan tuntutan hukum itu atas namamu sendiri dengan syarat seluruh teman di meja ini membayarmu 10% gaji mereka seumur hidup', 'Volunteer to take the entire debt and charges yourself, on the condition everyone here pays you 10% of their salary for life'],
  ],
  [
    5,
    ['Kamu memergoki sahabat sejatimu memalsukan tanda tanganmu di akta pinjaman modal Rp1,2 miliar atas nama perusahaan kalian berdua', 'Catch your ride-or-die best friend forging your signature on an $80,000 loan deed under your joint company name'],
    ['Kamu melaporkan pemalsuan tanda tangan itu ke polisi dan bank esok pagi, mengakhiri persahabatan 15 tahun kalian di meja hijau pengadilan', 'Report the forged signature to police and the bank tomorrow morning, ending your 15-year friendship in a criminal courtroom'],
  ],
  [
    5,
    ['Jika ada satu teman di meja ini yang harus kamu lupakan total keberadaannya demi menyelamatkan nyawa anggota keluargamu, sebutkan namanya sekarang', 'If you had to erase one friend at this table from your memory forever to save a family member’s life, say their name right now'],
    ['Kamu menolak menyebut nama siapa pun di meja ini, dan malam ini juga kamu kehilangan kemampuan berbicara dan berjalan seumur hidup', 'Refuse to name anyone at this table, and tonight you permanently lose your ability to speak and walk for life'],
  ],
];

export const gunFriendsPart3 = packSimple('gtyh-frd', ['friends'], rows, 136);
