import { packSimple } from '../pack';

export const gunRandomPart1 = packSimple(
  'gtyh-rnd',
  ['random'],
  [
    // Intensity 1 (14 cards)
    [
      1,
      ['Bisa langsung tidur dalam 10 detik kapan saja, tapi wajib bangun tepat 7 jam kemudian', 'Fall asleep in 10 seconds anywhere, but you always wake up exactly 7 hours later'],
      ['Cuma butuh tidur 3 jam sehari dan segar, tapi tidak pernah bisa tidur siang lagi', 'Only need 3 hours of sleep a day and feel rested, but never able to nap again'],
    ],
    [
      1,
      ['Kopi dan teh gratis seumur hidup di kedai mana saja, tapi tidak boleh tambah gula atau susu', 'Free coffee and tea anywhere for life, but never allowed to add sugar or milk'],
      ['Ongkos transportasi umum dan parkir gratis seumur hidup, tapi wajib berangkat 20 menit lebih awal', 'Free public transit and parking for life, but you must leave 20 minutes early'],
    ],
    [
      1,
      ['Selalu tahu cuaca tepat 1 jam ke depan sampai ke menit hujan turun', 'Always know exact weather 1 hour ahead down to the minute rain starts'],
      ['Selalu dapat lampu hijau di setiap perempatan, tapi kecepatan maksimalmu 40 km/jam', 'Always hit green lights at every intersection, but your top speed is capped at 40 km/h'],
    ],
    [
      1,
      ['Makan makanan super pedas saja selama sebulan penuh di setiap waktu makan', 'Eat only intensely spicy food for an entire month at every meal'],
      ['Makan makanan hambar tanpa garam, gula, dan micin selama sebulan penuh', 'Eat completely plain food with zero salt, sugar, or seasoning for a whole month'],
    ],
    [
      1,
      ['Punya tombol undo untuk 5 menit terakhir, tapi cuma bisa dipakai sekali seminggu', 'Have an undo button for the last 5 minutes, usable only once per week'],
      ['Punya tombol pause waktu 10 menit sehari, tapi tubuhmu ikut membeku kecuali matamu', 'Have a 10-minute daily time-pause button, but your body freezes too except your eyes'],
    ],
    [
      1,
      ['Nonton film baru cuma boleh di bioskop sendirian tanpa boleh ajak siapa pun', 'Only watch new movies alone in theaters without inviting anyone'],
      ['Nonton film baru cuma boleh di rumah tepat 1 tahun setelah tanggal rilis resminya', 'Only watch new movies at home exactly 1 year after their official release'],
    ],
    [
      1,
      ['Baterai HP selalu penuh 100% selamanya, tapi kecepatan internetmu mentok di 3G lambat', 'Phone battery stays 100% forever, but your internet speed is capped at slow 3G'],
      ['Internet 5G super cepat tanpa batas, tapi baterai HP cuma tahan 2 jam setiap kali cas', 'Unlimited blazing 5G internet, but your phone battery lasts only 2 hours per charge'],
    ],
    [
      1,
      ['Langsung fasih bicara semua bahasa daerah di Nusantara dalam semalam', 'Speak every regional dialect across the archipelago fluently overnight'],
      ['Bisa mengerti arti gonggongan anjing dan meong kucing secara harfiah setiap hari', 'Understand every literal dog bark and cat meow you hear every day'],
    ],
    [
      1,
      ['Selalu lupa nama orang yang baru dikenalkan dalam 30 detik setelah berjabat tangan', 'Always forget names of people you just met within 30 seconds of shaking hands'],
      ['Selalu keceplosan memanggil orang baru dengan nama mantan pacar atau nama artis', 'Always blurt out your ex or a celebrity name when greeting someone new'],
    ],
    [
      1,
      ['Cuma boleh memutar satu album musik yang sama sepanjang tahun ini', 'Only allowed to play the exact same single music album all year long'],
      ['Dilarang mendengar musik jenis apa pun termasuk di mal dan kafe selama 4 bulan', 'Banned from hearing any music including in malls and cafes for 4 months'],
    ],
    [
      1,
      ['Tinggal di kota pegunungan berkabut 12 derajat Celsius tanpa pernah melihat matahari terik', 'Live in a 12-degree misty mountain town without ever seeing bright sunshine'],
      ['Tinggal di pulau tropis 36 derajat Celsius tanpa AC dan tanpa angin sepoi-sepoi', 'Live on a 36-degree tropical island with no air conditioning and no breeze'],
    ],
    [
      1,
      ['Setiap kali bersin keluar suara klakson bus antar-kota sekeras 95 desibel', 'Every sneeze blasts a 95-decibel intercity bus horn sound'],
      ['Setiap kali menguap keluar suara sirine alarm pagi selama 3 detik penuh', 'Every yawn blasts a loud morning alarm siren for 3 full seconds'],
    ],
    [
      1,
      ['Semua sepatu yang kamu pakai selalu berdecit keras di lantai keramik', 'Every pair of shoes you wear squeaks loudly on tiled floors'],
      ['Setiap kali duduk di kursi kantor atau sofa selalu keluar suara kentut palsu', 'Every office chair or sofa you sit on makes a loud fake fart noise'],
    ],
    [
      1,
      ['Kuku jari tangan dan kakimu tumbuh 3 kali lebih cepat sehingga harus dipotong tiap 2 hari', 'Your fingernails and toenails grow 3x faster so you must trim them every 2 days'],
      ['Rambut kepalamu rontok dan tumbuh baru lagi dari nol setiap 6 bulan sekali', 'Your scalp hair falls out and regrows from scratch once every 6 months'],
    ],

    // Intensity 2 (14 cards)
    [
      2,
      ['Bisa teleportasi ke mana saja, tapi selalu mendarat 500 meter meleset dan masuk semak atau gang', 'Teleport anywhere, but always land 500 meters off target in random bushes or alleys'],
      ['Bisa terbang bebas di udara, tapi kecepatan maksimalmu cuma secepat jalan santai 4 km/jam', 'Fly freely through the air, but your top speed is capped at a 4 km/h stroll'],
    ],
    [
      2,
      ['Tidak pernah bisa lagi makan mi instan, bakso, atau gorengan seumur hidup', 'Never eat instant noodles, meatballs, or fried snacks ever again'],
      ['Tidak pernah bisa lagi minum es teh, es kopi, atau minuman dingin ber-es seumur hidup', 'Never drink iced tea, iced coffee, or any chilled beverage ever again'],
    ],
    [
      2,
      ['Punya apartemen studio 24 meter persegi tepat di sebelah stasiun tengah kota', 'Own a 24-square-meter studio apartment right beside the downtown transit hub'],
      ['Punya rumah 200 meter persegi di pinggiran, tapi wajib macet 2 jam sekali jalan tiap hari', 'Own a 200-square-meter suburban house, but endure a 2-hour commute each way daily'],
    ],
    [
      2,
      ['Bisa membaca pikiran satu orang, tapi cuma berlaku 1 menit saat kalian makan siang bersama', 'Read one person mind, but only for 1 minute while eating lunch together'],
      ['Bisa melihat kejadian 24 jam ke depan, tapi langsung lupa total begitu kamu menceritakannya', 'See 24 hours into the future, but completely forget it the moment you tell anyone'],
    ],
    [
      2,
      ['Semua pakaian di lemarimu hanya boleh berwarna hitam polos dan putih polos selamanya', 'Every piece of clothing in your closet is strictly plain black or plain white forever'],
      ['Semua pakaian di lemarimu bermotif neon tabrak warna mencolok tanpa boleh pakai polos', 'Every piece of clothing in your closet is loud clashing patterns with zero solids'],
    ],
    [
      2,
      ['Wajib memakai sandal jepit karet murahan ke setiap pernikahan, rapat direksi, dan pemakaman', 'Must wear cheap rubber flip-flops to every wedding, board meeting, and funeral'],
      ['Wajib memakai setelan jas lengkap berdasi setiap kali beli galon atau ke minimarket', 'Must wear a full three-piece suit every time you buy water or visit a mini-mart'],
    ],
    [
      2,
      ['Kehilangan indra penciuman total selama setahun sehingga tidak bisa mendeteksi bau gas atau gosong', 'Lose your sense of smell completely for a year, unable to detect gas leaks or smoke'],
      ['Semua makanan dan minuman di mulutmu terasa manis seperti sirup kental selama setahun', 'Every food and drink tastes as sweet as thick syrup in your mouth for a year'],
    ],
    [
      2,
      ['Hanya boleh berbicara memakai kalimat tanya di setiap percakapan selama 48 jam', 'Only allowed to speak in questions during every conversation for 48 hours'],
      ['Dilarang memakai huruf A dan huruf E saat mengetik chat kerja atau pribadi selama seminggu', 'Banned from typing the letters A and E in work or personal chats for a week'],
    ],
    [
      2,
      ['Otomatis terbangun pukul 04.30 pagi setiap hari dan langsung muntah jika mencoba tidur lagi', 'Automatically wake up at 4:30 AM daily and feel nauseous if you try sleeping more'],
      ['Tidak pernah bisa memejamkan mata sebelum pukul 02.30 dini hari meski kelelahan berat', 'Never able to fall asleep before 2:30 AM even when completely exhausted'],
    ],
    [
      2,
      ['Masak seenak koki bintang Michelin, tapi setiap selesai masak wastafelmu penuh panci gosong', 'Cook like a Michelin chef, but every meal leaves a sink piled with burnt pots'],
      ['Punya robot pencuci piring instan, tapi semua masakanmu rasanya hambar dan sedikit gosong', 'Own an instant dishwashing robot, but everything you cook turns out bland and slightly burnt'],
    ],
    [
      2,
      ['Wajib membeli semua barang tanpa boleh melihat label harga sampai struk dicetak kasir', 'Must buy everything without seeing price tags until the cashier prints your receipt'],
      ['Wajib menawar harga setengahnya di kasir minimarket dan restoran di depan antrean panjang', 'Must haggle for 50% off at mini-marts and restaurants in front of long lines'],
    ],
    [
      2,
      ['Foto KTP-mu yang paling jelek jadi wallpaper layar kunci HP dan laptopmu selama 2 tahun', 'Your worst ID photo is locked as your phone and laptop wallpaper for 2 years'],
      ['Nada dering telepon dan alarm pagimu adalah rekaman suaramu fals saat bernyanyi di kamar mandi', 'Your ringtone and morning alarm are recordings of you singing off-key in the shower'],
    ],
    [
      2,
      ['Setiap kali kamu naik eskalator atau lift, lampu di dalamnya berkedip selama 5 detik', 'Every time you step onto an escalator or elevator, its lights flicker for 5 seconds'],
      ['Setiap kali kamu membuka pintu kaca toko, alarm sensor pintu selalu berbunyi nyaring', 'Every time you walk through a store glass door, the security sensor beeps loudly'],
    ],
    [
      2,
      ['Uang kembalian dari setiap transaksi tunaimu selalu berupa koin receh Rp100 dan Rp200', 'Every cash transaction gives your change strictly in tiny loose coins'],
      ['Kartu debitmu selalu butuh 3 kali gesek gagal dulu sebelum transaksi keempat berhasil', 'Your debit card always fails the first 3 swipes before succeeding on the fourth'],
    ],

    // Intensity 3 (14 cards)
    [
      3,
      ['Tahu tanggal pasti kamu meraih puncak karier, tapi tidak tahu bidangnya dan dilarang mengubah pekerjaan', 'Know the exact date you hit peak career success, without knowing the field or switching jobs'],
      ['Bisa membatalkan 3 keputusan fatal sebelum terjadi, tapi setiap pembatalan memotong 1 tahun usiamu', 'Prevent 3 fatal mistakes before they happen, but each prevention cuts 1 year off your life'],
    ],
    [
      3,
      ['Menang uang tunai Rp5 miliar, tapi hangus total jika tidak habis dibelanjakan dalam 7 hari tanpa beli aset', 'Win $300,000 cash, but any cent unspent in 7 days vanishes and you cannot buy assets'],
      ['Dapat pemasukan pasif Rp6 juta per bulan seumur hidup, tapi gajimu dipotong 50% jika kamu kerja lembur', 'Get $400 passive monthly income for life, but lose 50% of it whenever you work overtime'],
    ],
    [
      3,
      ['Hidup tanpa internet pribadi, Wi-Fi rumah, dan kuota HP selama 1 tahun penuh', 'Live without personal internet, home Wi-Fi, and mobile data for 1 full year'],
      ['Hidup tanpa mobil, motor, ojek online, dan pesawat terbang selama 2 tahun penuh', 'Live without cars, motorbikes, ride-hailing, and airplanes for 2 full years'],
    ],
    [
      3,
      ['Di atas kepalamu melayang angka jam tepat kapan terakhir kali kamu mandi dan keramas', 'A glowing counter floats above your head showing exact hours since your last shower'],
      ['Di atas kepalamu melayang angka saldo rekening bankmu secara real-time saat berada di tempat umum', 'Your exact bank balance floats above your head in real time whenever you are in public'],
    ],
    [
      3,
      ['Mengulang 1 tahun paling bahagia di masa lalu persis sama tanpa bisa mengubah satu kata pun', 'Relive your happiest past year identically without power to alter a single word'],
      ['Melompat langsung ke 5 tahun depan dengan tabungan Rp500 juta, tapi kehilangan seluruh ingatan 5 tahun itu', 'Skip 5 years ahead with $30k saved, but lose all memories of those skipped 5 years'],
    ],
    [
      3,
      ['Tidak pernah bisa mengucapkan kebohongan putih lagi sehingga selalu menjawab jujur ke bos dan pasangan', 'Never able to tell a white lie again, forced to answer bosses and partners bluntly'],
      ['Kehilangan kemampuan mendeteksi sarkasme dan candaan sehingga semua ucapan orang terdengar serius', 'Lose all ability to detect sarcasm or jokes, taking every remark literally'],
    ],
    [
      3,
      ['Langsung menguasai 1 keahlian level dunia, tapi lupa total cara berenang dan naik sepeda', 'Instantly master 1 world-class skill, but permanently forget how to swim and ride a bike'],
      ['Langsung fasih 5 bahasa asing, tapi selalu tersesat minimal 30 menit meski memegang Google Maps', 'Instantly speak 5 foreign languages, but get lost at least 30 minutes even with GPS'],
    ],
    [
      3,
      ['Semua mimpi tidurmu otomatis terunggah jadi video publik berdurasi 3 menit di akun media sosialmu tiap pagi', 'Every dream auto-uploads as a 3-minute public video on your social feed each morning'],
      ['Tidurmu selalu nyenyak tanpa mimpi selamanya, tapi kamu tidak bisa merasakan euforia atau haru saat bangun', 'Sleep deeply with zero dreams forever, but lose the ability to feel euphoria or awe awake'],
    ],
    [
      3,
      ['Pindah ke negara asing sendirian dengan visa kerja dan tabungan cukup untuk 6 bulan pertama', 'Move abroad solo on a work visa with savings covering only the first 6 months'],
      ['Menetap di kota asal seumur hidup dekat keluarga, tapi penghasilanmu mentok di UMR kota asalmu', 'Stay in your hometown forever near family, but your income is capped at local minimum wage'],
    ],
    [
      3,
      ['Wajib menepati setiap janji basa-basi yang pernah kamu ucapkan seperti "kapan-kapan kita ketemu"', 'Must fulfill every casual promise you ever made like "let us catch up soon"'],
      ['Wajib mengirim pesan jujur setiap kali kamu membatalkan rencana karena sebenarnya malas keluar rumah', 'Must text the blunt truth every time you cancel plans just because you feel lazy'],
    ],
    [
      3,
      ['Menghapus 1 penyesalan terbesar dari ingatanmu, tapi ikut menghapus seluruh pelajaran hidup setelahnya', 'Erase your single biggest regret, but lose every hard-earned lesson that followed it'],
      ['Menyimpan 1 momen terbaik dalam kaset memori yang bisa diputar ulang, tapi setiap putar membuatmu lupa 1 nama teman', 'Save 1 peak memory to replay vividly, but each replay erases 1 friend name'],
    ],
    [
      3,
      ['Viral nasional selama 2 minggu karena video dirimu terpeleset di genangan air sambil bawa mie ayam', 'Go nationwide viral for 2 weeks from a clip of you slipping into a puddle holding soup'],
      ['Karya terbaikmu dipuji jutaan orang, tapi nama penciptanya selamanya tertulis atas nama rekan kerjamu', 'Your greatest work is praised by millions, but permanently credited under your coworker name'],
    ],
    [
      3,
      ['Setiap kali kamu menunda pekerjaan lebih dari 1 jam, tagihan listrik bulan ini naik Rp100 ribu', 'Every time you procrastinate past 1 hour, your monthly electric bill jumps by $7'],
      ['Setiap kali kamu datang terlambat lebih dari 5 menit, 10% isi saldo dompet digitalmu hangus', 'Every time you arrive over 5 minutes late, 10% of your e-wallet balance vanishes'],
    ],
    [
      3,
      ['Bisa mencicipi rasa makanan hanya dengan melihat fotonya, tapi membuatmu cepat kenyang sebelum makan asli', 'Taste any food just by viewing its photo, but it ruins your appetite for real meals'],
      ['Bisa mencium bau parfum orang dari jarak 50 meter, tapi bau keringat dan sampah ikut terasa 10 kali lebih tajam', 'Smell people perfume from 50 meters away, but sweat and trash smell 10x sharper too'],
    ],

    // Intensity 4 (14 cards)
    [
      4,
      ['Mengetahui bukti mutlak satu rahasia besar negara, tapi siapa pun yang mendengarnya menganggapmu gila', 'Know absolute proof of a major state secret, but anyone who hears it thinks you are insane'],
      ['Semua orang langsung memercayai setiap ucapanmu tanpa bukti, termasuk saat kamu sendiri tidak yakin', 'Everyone blindly believes every claim you make without proof, even when you are guessing'],
    ],
    [
      4,
      ['Hidup sehat bugar sampai usia 120 tahun, tapi 20 tahun terakhir semua orang yang kamu kenal sudah tiada', 'Live healthy until age 120, but spend the final 20 years after everyone you love has died'],
      ['Hidup dikelilingi orang tersayang hingga akhir, tapi tubuhmu berhenti di usia 68 tahun akibat gagal jantung', 'Live surrounded by loved ones until the end, but die of heart failure at age 68'],
    ],
    [
      4,
      ['Seluruh riwayat pencarian Google dan browsermu 5 tahun terakhir dicetak jadi buku di ruang tamu keluarga', 'Your last 5 years of browser search history are printed into a hardcover book in your family living room'],
      ['Semua draf pesan marah, curhat, dan pengakuan yang batal kamu kirim mendadak terkirim ke penerimanya malam ini', 'Every unsent angry rant and confession draft you ever typed auto-sends to its recipients tonight'],
    ],
    [
      4,
      ['Menjadi orang paling jenius di setiap ruangan, tapi gaya bicaramu selalu membuat orang lain merasa terancam dan menjauh', 'Be the smartest person in every room, but your tone always alienates people and drives them away'],
      ['Menjadi orang paling disukai di setiap ruangan, tapi ide dan kontribusimu selalu dianggap remeh oleh atasan', 'Be universally liked in every room, but bosses constantly dismiss your ideas and work'],
    ],
    [
      4,
      ['Menghentikan satu kecelakaan fatal keluarga di masa depan, tapi kehilangan seluruh ingatan masa kecil hingga SMA', 'Stop one fatal family accident in the future, but lose all memories from childhood through high school'],
      ['Menjaga seluruh ingatan hidupmu utuh sempurna, tapi harus menyaksikan satu tragedi keluarga tanpa bisa mencegahnya', 'Keep every life memory intact, but watch one family tragedy unfold powerless to stop it'],
    ],
    [
      4,
      ['Menekuni pekerjaan impianmu seumur hidup, tapi gajimu selamanya hanya cukup bayar kos dan makan pas-pasan', 'Work your dream job for life, but your pay forever covers only bare rent and basic meals'],
      ['Bekerja di kantor membosankan bergaji Rp150 juta per bulan selama 10 tahun, tapi dilarang ambil cuti lebih dari 3 hari', 'Work a soul-crushing job paying $10k monthly for 10 years, capped at 3 days off per year'],
    ],
    [
      4,
      ['Mengetahui angka pasti berapa orang yang diam-diam mencintaimu, tapi tidak pernah tahu siapa mereka', 'Know the exact count of people secretly in love with you, without ever learning who they are'],
      ['Mengetahui daftar nama lengkap semua teman dan kerabat yang diam-diam membencimu di belakangmu', 'Receive the full list of names of every friend and relative who secretly despises you'],
    ],
    [
      4,
      ['Pindah ke negara baru dengan identitas legal baru dan uang Rp3 miliar, tapi dilarang menghubungi siapa pun dari masa lalu', 'Move to a new country with a new legal identity and $200k, banned from contacting anyone from your past'],
      ['Bertahan di hidupmu sekarang dan membereskan seluruh utang serta konflik lama sampai tuntas tanpa bantuan luar', 'Stay in your current life and grind through every old debt and conflict with zero outside help'],
    ],
    [
      4,
      ['Kehilangan seluruh foto, video, dan rekaman suara keluarga serta teman dari hari lahir sampai detik ini', 'Lose every photo, video, and voice recording of family and friends from birth until today'],
      ['Dilarang keras memotret, merekam video, atau menyimpan foto digital apa pun selama 10 tahun ke depan', 'Strictly banned from taking photos, recording videos, or saving any digital images for 10 years'],
    ],
    [
      4,
      ['Selalu tahu dengan akurasi 100% setiap kali pasangan, orang tua, atau teman sedang berbohong padamu', 'Always detect with 100% accuracy whenever your partner, parents, or friends lie to you'],
      ['Selalu merasakan sakit kepala tajam setiap kali ada orang di sekitarmu yang sedang sangat butuh bantuanmu', 'Feel a sharp migraine whenever someone near you urgently needs your help'],
    ],
    [
      4,
      ['Tinggal 1 tahun di stasiun luar angkasa tanpa kontak fisik manusia lain dan ototmu menyusut 20%', 'Spend 1 year aboard a space station with zero physical human contact and 20% muscle loss'],
      ['Berlayar 1 tahun keliling samudra di kapal kayu tanpa sinyal internet, GPS modern, dan berita dunia', 'Sail solo for 1 year across oceans on a wooden boat with zero internet, GPS, or world news'],
    ],
    [
      4,
      ['Semua keputusan besar seperti nikah, resign, dan beli rumah selama setahun ditentukan lemparan koin', 'Every major life choice like marriage, quitting, or buying a home for a year is decided by coin flip'],
      ['Semua keputusan kecil seperti menu makan, baju, dan jam tidur harus disetujui voting 5 temanmu tiap hari', 'Every daily choice like meals, outfits, and bedtime must pass a daily vote by 5 friends'],
    ],
    [
      4,
      ['Setiap kali kamu berbohong demi kebaikan, satu helai gigi gerahammu langsung retak dan harus dicabut', 'Every time you tell a white lie, one of your molars cracks and must be pulled'],
      ['Setiap kali kamu menyimpan rahasia orang lain lebih dari 24 jam, suara bicaramu serak sampai hilang total', 'Every time you keep someone secret past 24 hours, your voice turns hoarse until gone'],
    ],
    [
      4,
      ['Mendapat warisan rumah mewah Rp10 miliar, tapi wajib tinggal di dalamnya bersama mantan pacar paling toksik selama 3 tahun', 'Inherit a $650k mansion, but you must live inside it with your most toxic ex for 3 years'],
      ['Mendapat dana pensiun Rp10 miliar saat usia 60, tapi dilarang punya tabungan lebih dari Rp5 juta sebelum usia itu', 'Receive a $650k pension at age 60, but you are forbidden from saving over $350 before then'],
    ],

    // Intensity 5 (14 cards)
    [
      5,
      ['Namamu dikenang buku sejarah 500 tahun lagi sebagai penemu besar, tapi hidupmu habis dalam depresi dan kesepian', 'Your name is taught in history 500 years later, but your life ends in isolation and burnout'],
      ['Hidupmu penuh tawa dan cinta hangat setiap hari, tapi seluruh jejak karyamu hilang total satu generasi setelah wafat', 'Live every day full of warmth and joy, but every trace of your work vanishes one generation later'],
    ],
    [
      5,
      ['Mengirim satu pesan berisi 10 kata ke dirimu 10 tahun lalu, tapi menghapus seluruh pencapaianmu setelahnya', 'Send one 10-word message to yourself 10 years ago, erasing every milestone you built since'],
      ['Menerima satu pesan berisi 10 kata dari dirimu 10 tahun lagi yang berisi peringatan keras tanpa konteks', 'Receive one 10-word message from yourself 10 years ahead containing a grim warning with zero context'],
    ],
    [
      5,
      ['Memotong 5 tahun usia hidupmu sendiri agar satu orang terdekatmu sembuh total dari penyakit kronisnya', 'Cut 5 years off your own lifespan so one loved one fully recovers from chronic illness'],
      ['Menyerahkan seluruh harta dan tabunganmu hari ini agar semua utang keluarga besarmu lunas seketika', 'Surrender every cent and asset you own today so your extended family becomes debt-free instantly'],
    ],
    [
      5,
      ['Mengetahui kebenaran mutlak apa yang terjadi setelah kematian, tapi dilarang menceritakannya sampai akhir hayat', 'Know the absolute truth of what happens after death, but stay forbidden from speaking of it until you die'],
      ['Mengetahui jalur hidup paling bahagia untukmu, tapi syaratnya harus memutus hubungan dengan sahabat terbaikmu hari ini', 'Know your happiest possible life path, but it requires cutting off your best friend today'],
    ],
    [
      5,
      ['Hidup di dunia di mana seluruh manusia selalu jujur 100% tanpa filter sehingga tidak ada basa-basi atau privasi', 'Live in a world where every human speaks 100% brutally honest thoughts with zero tact or privacy'],
      ['Hidup di dunia di mana semua orang selalu bersikap manis dan ramah, tapi semuanya diam-diam saling mengkhianati', 'Live in a world where everyone acts warm and polite, while secretly betraying each other behind closed doors'],
    ],
    [
      5,
      ['Menghapus rasa takut dan cemas dari otakmu selamanya, tapi ikut mematikan rasa kagum, haru, dan jatuh cinta', 'Erase fear and anxiety from your brain forever, while also killing awe, wonder, and falling in love'],
      ['Mempertahankan seluruh emosi tetap tajam maksimal sehingga rasa sedih dan panikmu selalu terasa dua kali lipat', 'Keep every emotion dialed to maximum so grief and panic always hit you twice as hard'],
    ],
    [
      5,
      ['Menjadi manusia pertama yang mendarat di planet layak huni tanpa tiket pulang dan tanpa komunikasi ke Bumi', 'Be the first human to land on a habitable exoplanet with no return ticket and zero Earth contact'],
      ['Menjadi manusia terakhir yang menjaga perpustakaan dan arsip Bumi setelah seluruh umat manusia pergi ke koloni luar angkasa', 'Be the last human guarding Earth archive library after everyone else evacuates to space colonies'],
    ],
    [
      5,
      ['Seluruh umat manusia melupakan namamu dan wajahmu besok pagi, tapi rekeningmu langsung terisi Rp20 miliar', 'Every human forgets your name and face tomorrow morning, yet your bank account receives $1.3M'],
      ['Semua orang mengenangmu dengan hormat dan cinta, tapi seluruh hartamu disita dan kamu wajib mulai dari nol', 'Everyone remembers you with deep love and respect, yet all your assets are seized and you restart from zero'],
    ],
    [
      5,
      ['Mengulang hidup dari usia 12 tahun dengan ingatan penuh sekarang, tapi orang-orang baru yang kamu temui sejak kuliah tidak pernah ada', 'Restart life at age 12 with all current memories, but people you met after high school never exist'],
      ['Melanjutkan hidup sekarang dengan jaminan tidak akan menyesal di hari tua, tapi harus melewati satu pengkhianatan besar tahun ini', 'Continue forward guaranteed zero old-age regrets, but you must endure one major betrayal this year'],
    ],
    [
      5,
      ['Menyelamatkan 100 orang asing dari kebakaran gedung tanpa ada yang tahu jasamu, tapi wajahmu cacat permanen karena luka bakar', 'Save 100 strangers from a burning building anonymously, but suffer permanent facial burn scars'],
      ['Menyelamatkan 1 orang paling kamu cintai dari kebakaran gedung di depan kamera, sementara 99 orang lain tewas', 'Save the 1 person you love most from a burning building on live TV, while 99 others inside perish'],
    ],
    [
      5,
      ['Menonton film lengkap garis waktu alternatif hidupmu jika dulu memilih jalan berbeda, lalu terus dihantui bayangannya', 'Watch a full film of your alternate life timeline from another choice, haunted by it forever'],
      ['Menghapus seluruh ingatan tentang satu mantan atau sahabat yang pernah mengubah hidupmu demi ketenangan batin total', 'Erase every memory of one ex or close friend who shaped your life in exchange for total peace of mind'],
    ],
    [
      5,
      ['Selalu punya nyali mengambil risiko besar di bisnis dan cinta, tapi 80% percobaanmu berakhir bangkrut atau patah hati', 'Always have courage to take massive risks in business and love, but 80% end in ruin or heartbreak'],
      ['Selalu menyelesaikan setiap proyek dengan rapi sempurna, tapi tidak pernah berani memulai mimpi terbesar hidupmu', 'Always finish every project flawlessly, but never dare to start your life biggest dream'],
    ],
    [
      5,
      ['Setiap kali kamu menolong orang lain secara anonim, rasa sakit fisikmu hilang tapi tabunganmu berkurang Rp500 ribu', 'Every time you help someone anonymously, your physical pain vanishes but your savings drop by $35'],
      ['Setiap kali kamu menerima pujian tulus di depan umum, satu rahasia memalukanmu otomatis bocor ke grup keluarga', 'Every time you receive sincere public praise, one embarrassing secret of yours leaks to the family group chat'],
    ],
    [
      5,
      ['Menukar kemampuan melihat warna dunia menjadi hitam-putih selamanya demi menyembuhkan kebutaan satu orang asing', 'Trade your color vision for permanent black-and-white sight to cure one stranger blindness'],
      ['Menukar kemampuan mendengar musik dan suara manusia selamanya demi mengembalikan pendengaran orang tuamu', 'Trade your ability to hear music and voices forever to restore your parent hearing'],
    ],
  ],
  1,
);
