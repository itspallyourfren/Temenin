import { packSimple } from '../pack';

export const gunPoliticsPart1 = packSimple(
  'gtyh-pol',
  ['politics'],
  [
    // Intensity 1 (14 cards)
    [
      1,
      ['Transportasi umum gratis di seluruh kota, tapi pajak penghasilan naik 5%', 'Free public transit everywhere, but income tax rises by 5%'],
      ['Pajak tetap rendah, tapi tarif tol dan parkir naik tiga kali lipat', 'Keep taxes low, but road tolls and parking fees triple'],
    ],
    [
      1,
      ['Pusat kota bebas kendaraan bermotor setiap akhir pekan tanpa pengecualian', 'Car-free city centers every weekend with zero exceptions'],
      ['Semua jalan tetap dibuka, tapi batas kecepatan maksimal diturunkan jadi 20 km/jam', 'Keep all roads open, but cap the speed limit at 12 mph'],
    ],
    [
      1,
      ['Anggaran negara fokus ke olahraga dan budaya, tapi perbaikan jalan desa ditunda', 'State budget funds arts and sports, while rural road repairs wait'],
      ['Anggaran fokus ke riset sains dan jalan, tapi seluruh museum dan stadion negeri ditutup', 'Budget funds science and roads, while public museums and stadiums close'],
    ],
    [
      1,
      ['Wajib daur ulang sampah rumah tangga dengan denda Rp500 ribu tiap salah pilah', 'Mandatory household recycling with a $35 fine per sorting mistake'],
      ['Daur ulang sukarela, tapi warga yang malas memilah kena tarif listrik dua kali lipat', 'Voluntary recycling, but non-sorters pay double on their power bill'],
    ],
    [
      1,
      ['Lahan parkir pusat kota digusur jadi taman, tapi pengunjung toko harus jalan kaki 1 km', 'Replace downtown parking lots with parks, forcing shoppers to walk a kilometer'],
      ['Lahan parkir diperluas demi toko lokal, tapi 40% pepohonan kota ditebang', 'Expand parking for local shops, but cut down 40% of city trees'],
    ],
    [
      1,
      ['Plastik sekali pakai dilarang total di semua toko, tapi pembeli wajib bawa wadah sendiri', 'Ban all single-use plastics in stores, forcing shoppers to bring their own containers'],
      ['Plastik tetap tersedia, tapi setiap lembar kantong kena biaya Rp15 ribu', 'Keep single-use bags legal, but charge $1 per bag at checkout'],
    ],
    [
      1,
      ['Hari libur nasional ditambah 5 hari, tapi jam kerja harian ditambah 30 menit', 'Add 5 national holidays, but extend every workday by 30 minutes'],
      ['Jam kerja harian tetap, tapi seluruh tanggal merah kejepit dihapus permanen', 'Keep daily hours flat, but abolish all bridge-day public holidays'],
    ],
    [
      1,
      ['Semua sekolah negeri wajib seragam serba putih agar setara, tapi biaya cuci naik', 'All public schools mandate plain white uniforms for equality, raising laundry costs'],
      ['Siswa bebas berpakaian kasual ke sekolah, tapi kesenjangan merek terlihat mencolok', 'Allow casual clothes in school, making wealth gaps visibly obvious'],
    ],
    [
      1,
      ['Pemerintah memblokir akses game online di jam belajar malam anak sekolah', 'Government blocks online gaming servers during student study hours'],
      ['Akses internet bebas 24 jam, tapi orang tua didenda jika nilai anaknya turun drastis', 'Keep internet open 24/7, but fine parents if their child’s grades crash'],
    ],
    [
      1,
      ['Seluruh trotoar kota diperlebar dua kali lipat, tapi satu lajur mobil dihapus', 'Double the width of all city sidewalks, removing one full car lane'],
      ['Lajur mobil dipertahankan penuh, tapi pesepeda dan pejalan kaki berbagi jalur sempit', 'Keep all car lanes intact, forcing cyclists and walkers onto narrow paths'],
    ],
    [
      1,
      ['Makanan cepat saji di kantin sekolah diganti menu rebusan tanpa gula dan garam', 'School cafeterias replace fast food with bland boiled meals low in salt and sugar'],
      ['Kantin bebas jual jajanan populer, tapi tiap porsi gorengan kena pajak gula 40%', 'Cafeterias sell popular snacks freely, but tax fried and sugary items 40%'],
    ],
    [
      1,
      ['Lampu jalan kota diredupkan 50% tengah malam demi hemat anggaran energi', 'Dim city streetlights by 50% after midnight to save public energy'],
      ['Lampu jalan menyala terang semalaman, tapi pajak penerangan warga naik 8%', 'Keep streetlights at full blast all night, raising utility taxes by 8%'],
    ],
    [
      1,
      ['Kantor pemerintahan buka hari Sabtu tapi tutup setiap hari Rabu untuk pemeliharaan', 'Government offices open on Saturdays, but close every Wednesday for maintenance'],
      ['Kantor buka Senin–Jumat saja, tapi seluruh layanan malam dan akhir pekan dihapus', 'Stay open Monday–Friday only, eliminating all evening and weekend service'],
    ],
    [
      1,
      ['Warga wajib menanam satu pohon per tahun atau bayar iuran hijau Rp300 ribu', 'Citizens must plant one tree yearly or pay a $20 green fee'],
      ['Tidak ada kewajiban tanam pohon, tapi seluruh taman kota dipasangi tiket masuk berbayar', 'No planting mandate, but every public park starts charging an entry fee'],
    ],

    // Intensity 2 (14 cards)
    [
      2,
      ['Harta pejabat wajib tayang real-time ke publik, tapi privasi keluarganya ikut terekspos', 'Officials’ assets stream live to the public, exposing their families’ privacy'],
      ['Pejabat diberi gaji setara CEO swasta agar tidak korupsi, tapi pajak rakyat naik', 'Pay officials CEO-level salaries to deter bribes, raising citizen taxes'],
    ],
    [
      2,
      ['Semua sekolah swasta dilarang agar fasilitas sekolah negeri merata untuk semua anak', 'Ban all private schools so public school quality equalizes for every child'],
      ['Sekolah swasta bebas beroperasi, tapi jurang kualitas dengan sekolah negeri makin lebar', 'Allow elite private schools freely, while public schools fall further behind'],
    ],
    [
      2,
      ['Kerja 4 hari seminggu dengan shift 10 jam tanpa istirahat siang panjang', '4-day workweek with grueling 10-hour shifts and short lunch breaks'],
      ['Kerja 5 hari seminggu dengan shift 7 jam, tapi lembur tidak lagi dibayar ekstra', '5-day workweek with 7-hour shifts, but overtime pay is abolished'],
    ],
    [
      2,
      ['Media sosial wajib verifikasi KTP agar akun anonim musnah, tapi kritik jadi mudah dilacak', 'Require national ID on social media to kill bots, making critics easy to track'],
      ['Anonimitas online dijaga penuh, tapi akun buzzer dan penipuan merajalela', 'Protect online anonymity completely, letting bot farms and scams run wild'],
    ],
    [
      2,
      ['Transisi energi hijau total dalam 3 tahun, tapi tagihan listrik rumah naik 45%', 'Switch 100% to green energy in 3 years, hiking household power bills by 45%'],
      ['Harga listrik tetap murah dengan batu bara, tapi kabut asap kota makin pekat', 'Keep electricity cheap with coal, while urban smog worsens every year'],
    ],
    [
      2,
      ['Iklan rokok dan makanan ultra-proses dilarang total, tapi sponsor olahraga runtuh', 'Ban all tobacco and junk food ads, collapsing funding for local sports leagues'],
      ['Iklan tetap bebas tayang, tapi pajak cukainya membiayai BPJS meski pasien obesitas naik', 'Allow ads freely with steep taxes to fund healthcare as obesity rates climb'],
    ],
    [
      2,
      ['Seluruh rekaman CCTV jalanan bisa ditonton siapa saja lewat aplikasi publik', 'Stream every street CCTV camera live on a public app for anyone to watch'],
      ['Hanya polisi yang boleh akses CCTV dengan surat hakim, tapi penanganan kejahatan lambat', 'Restrict CCTV to police with warrants, slowing down street crime response'],
    ],
    [
      2,
      ['Tempat hiburan malam wajib tutup jam 12 malam demi ketenangan warga sekitar', 'Force all nightclubs and bars to close at midnight to keep neighborhoods quiet'],
      ['Hiburan malam boleh buka 24 jam di zona khusus, tapi angkutan malam dihentikan', 'Allow 24/7 nightlife in isolated zones, but cut off late-night public transit'],
    ],
    [
      2,
      ['Semua layanan publik 100% digital tanpa loket fisik, tapi lansia kesulitan mengurus berkas', 'Move 100% of government services online, leaving elderly citizens struggling'],
      ['Loket fisik tetap dibuka di tiap kecamatan, tapi antrean rata-rata memakan waktu 4 jam', 'Keep physical counters everywhere, with average wait times hitting 4 hours'],
    ],
    [
      2,
      ['Rapat parlemen disiarkan langsung tanpa edit, tapi politisi lebih sibuk akting cari panggung', 'Livestream all legislative talks unedited, turning debates into political theater'],
      ['Rapat berlangsung tertutup demi kompromi nyata, tapi publik tidak tahu kesepakatannya', 'Hold closed-door talks for real compromise, keeping the public in the dark'],
    ],
    [
      2,
      ['Pajak barang mewah naik 60% untuk membiayai kesehatan gratis, tapi investasi ritel kabur', 'Tax luxury goods 60% to fund free healthcare, driving retail investors away'],
      ['Asuransi kesehatan berjenjang sesuai kemampuan bayar, tapi warga miskin antre kelas tiga', 'Use tiered healthcare by income, leaving poorer citizens in overcrowded wards'],
    ],
    [
      2,
      ['Buku dan riset yang didanai negara wajib gratis, tapi royalti penulis dan peneliti dipangkas', 'Make all state-funded books and research free, slashing author and researcher royalties'],
      ['Hak cipta berbayar dipertahankan, tapi mahasiswa miskin tidak mampu beli jurnal ilmiah', 'Keep paid copyright intact, pricing low-income students out of academic journals'],
    ],
    [
      2,
      ['Pejabat wajib naik angkutan umum 3 hari seminggu, tapi pengawalan tetap pakai APBN', 'Officials must ride public transit 3 days a week, still funded by state security'],
      ['Pejabat bebas pakai mobil pribadi, tapi seluruh tunjangan transport dan BBM dihapus', 'Officials drive their own cars, but lose every cent of state transport stipends'],
    ],
    [
      2,
      ['Pemerintah membatasi kepemilikan maksimal 2 mobil per keluarga di kota besar', 'Cap car ownership at 2 vehicles per household in major metropolitan areas'],
      ['Kepemilikan mobil bebas, tapi pajak kendaraan kedua dinaikkan 300% per tahun', 'Allow unlimited cars, but hike the annual tax on every extra car by 300%'],
    ],

    // Intensity 3 (14 cards)
    [
      3,
      ['Denda lalu lintas dan hukum dihitung dari persentase kekayaan pelanggar secara ketat', 'Calculate every legal and traffic fine as a strict percentage of net worth'],
      ['Nominal denda sama rata untuk semua warga, meski orang miskin bangkrut dan orang kaya kebal', 'Keep flat identical fines for everyone, crushing the poor while the rich shrug'],
    ],
    [
      3,
      ['Wajib militer atau pengabdian sipil 1 tahun usai SMA, tapi karier anak muda tertunda', 'Mandatory 1-year military or civic service after high school, delaying careers'],
      ['Bebas dari wajib pengabdian, tapi seluruh beasiswa dan subsidi kuliah negeri dihapus', 'Zero mandatory service, but all public university scholarships and subsidies end'],
    ],
    [
      3,
      ['AI menggantikan hakim di pengadilan kasus ringan agar bebas suap, tapi tanpa empati', 'AI judges handle minor trials to eliminate bribes, showing zero human mercy'],
      ['Hakim manusia tetap memimpin sidang, meski lobi pengacara kaya sering membengkokkan vonis', 'Keep human judges on the bench, even as wealthy lawyers skew verdicts'],
    ],
    [
      3,
      ['Satu orang maksimal boleh punya 2 rumah tinggal agar harga properti turun drastis', 'Cap residential ownership at 2 homes per person to crash housing prices'],
      ['Pasar properti bebas tanpa batas, tapi generasi muda selamanya hanya mampu menyewa', 'Leave property ownership uncapped, locking younger generations into lifelong renting'],
    ],
    [
      3,
      ['Voting pemilu wajib bagi semua warga dewasa, dan yang golput didenda Rp1 juta', 'Make election voting mandatory for all adults with a $70 fine for abstaining'],
      ['Voting tetap sukarela, tapi partisipasi rendah membuat kelompok ekstrem mudah menang', 'Keep voting voluntary, letting tiny extremist blocs win on low turnout'],
    ],
    [
      3,
      ['Politisi dilarang menjabat lebih dari 2 periode seumur hidup di level jabatan mana pun', 'Ban politicians from holding any public office more than twice in a lifetime'],
      ['Tidak ada batas masa jabatan asal dipilih rakyat, meski dinasti politik makin mengakar', 'Allow unlimited terms if voters approve, cementing entrenched political dynasties'],
    ],
    [
      3,
      ['Perusahaan besar wajib menyerahkan 20% sahamnya ke karyawan, tapi ekspansi bisnis melambat', 'Force major firms to give 20% equity to workers, slowing business expansion'],
      ['Pemilik perusahaan pegang 100% saham, tapi upah minimum wajib naik 50% tiap 3 tahun', 'Owners keep 100% equity, but minimum wage must jump 50% every three years'],
    ],
    [
      3,
      ['Pajak warisan 50% untuk harta di atas Rp50 miliar agar ketimpangan antar-generasi turun', 'Tax estates over $3M at 50% on inheritance to shrink generational wealth gaps'],
      ['Nol pajak warisan agar harta keluarga utuh, tapi monopoli keluarga kaya abadi', 'Zero inheritance tax to protect family estates, locking in dynastic wealth forever'],
    ],
    [
      3,
      ['Kepemilikan senjata api sipil dilarang 100% termasuk untuk berburu dan bela diri', '100% ban on civilian firearms, including for hunting and home self-defense'],
      ['Warga boleh punya senjata dengan tes psikologi tiap tahun, tapi risiko penembakan tetap ada', 'Allow guns with strict annual psych evals, accepting ongoing shooting risks'],
    ],
    [
      3,
      ['Anggaran infrastruktur fokus ke kereta cepat antarkota, tapi internet desa tetap lelet', 'Pour infrastructure funds into high-speed rail, leaving rural internet painfully slow'],
      ['Subsidi penuh untuk internet cepat gratis di semua desa, tapi jalan antarprovinsi dibiarkan rusak', 'Fund free high-speed rural internet everywhere, while intercity highways crumble'],
    ],
    [
      3,
      ['Iklan politik berbayar di media sosial dilarang total, tapi petahana makin diuntungkan media massa', 'Ban all paid political ads on social media, handing incumbents a media edge'],
      ['Iklan politik bebas tayang asal donaturnya dipajang, tapi miliarder bisa membanjiri linimasa', 'Allow political ads if donors are named, letting billionaires flood every feed'],
    ],
    [
      3,
      ['Upah minimum diseragamkan secara nasional, tapi pabrik di daerah biaya rendah banyak tutup', 'Set a uniform national minimum wage, forcing factories in low-cost regions to close'],
      ['Upah minimum beda per daerah sesuai biaya hidup, tapi pekerja desa tetap tertinggal jauh', 'Vary minimum wage by local living costs, trapping rural workers in lower pay'],
    ],
    [
      3,
      ['Usia pensiun naik ke 68 tahun agar dana pensiun tidak bangkrut, tapi tubuh pekerja tua terkuras', 'Raise retirement age to 68 to save pensions, exhausting aging workers'],
      ['Pensiun tetap di usia 58 tahun, tapi potongan iuran gaji bulanan pekerja naik dua kali lipat', 'Keep retirement at 58, but double monthly pension deductions from paychecks'],
    ],
    [
      3,
      ['Hak pilih diturunkan ke usia 16 tahun agar suara anak muda didengar, meski rawan ikut-ikutan tren', 'Lower voting age to 16 to empower youth, risking trend-driven ballot choices'],
      ['Hak pilih dinaikkan ke usia 21 tahun demi kedewasaan, tapi mahasiswa tidak bisa memilih pemimpinnya', 'Raise voting age to 21 for maturity, disenfranchising college-age adults'],
    ],

    // Intensity 4 (14 cards)
    [
      4,
      ['Semua uang tunai dihapus agar jejak suap dan pencucian uang terlacak, tapi privasi transaksi mati', 'Abolish physical cash so bribery is traceable, ending all financial privacy'],
      ['Uang tunai dipertahankan demi privasi warga, tapi miliaran uang korupsi mengalir bebas', 'Keep physical cash for citizen privacy, letting billions in dirty money flow freely'],
    ],
    [
      4,
      ['Dipimpin presiden yang jujur luar biasa tapi lamban dan gagap mengelola krisis ekonomi', 'Elect a deeply honest president who is slow and inept during economic crises'],
      ['Dipimpin presiden yang jenius mengelola krisis tapi diam-diam menerima komisi proyek negara', 'Elect a crisis-genius president who secretly takes kickbacks on state contracts'],
    ],
    [
      4,
      ['Kebut pertumbuhan ekonomi dengan membuka tambang di hutan lindung demi lapangan kerja', 'Sprint for economic growth by mining protected forests to create urgent jobs'],
      ['Lindungi hutan secara mutlak, tapi pengangguran naik dan ekonomi stagnan selama 10 tahun', 'Protect forests absolutely, accepting rising unemployment and a decade of stagnation'],
    ],
    [
      4,
      ['Kebebasan bicara mutlak termasuk ujaran kebencian paling kasar asal tanpa kekerasan fisik', 'Absolute free speech protecting vile hate speech unless it incites direct violence'],
      ['Ujaran kebencian dipenjara ketat, tapi penguasa bisa memakai pasal itu membungkam oposisi', 'Jail hate speakers strictly, giving rulers a tool to silence political rivals'],
    ],
    [
      4,
      ['Pasang pengawasan biometrik di tiap sudut kota demi menekan angka kejahatan jalanan nyaris nol', 'Blanket every street with biometric surveillance to drop street crime near zero'],
      ['Tolak pengawasan biometrik demi privasi penuh, tapi pelaku kejahatan lebih mudah kabur', 'Reject biometric tracking for full privacy, making street criminals harder to catch'],
    ],
    [
      4,
      ['Bantuan sosial hanya berupa paket sembako agar tidak dipakai judi, tapi penerima kehilangan martabat memilih', 'Deliver welfare strictly as food boxes to stop gambling, stripping recipients of choice'],
      ['Bantuan diberikan tunai langsung agar fleksibel, meski 20% berisiko habis untuk rokok dan judi', 'Give direct cash welfare for flexibility, even if 20% leaks to tobacco and gambling'],
    ],
    [
      4,
      ['Negara membatasi penggunaan media sosial anak di bawah 18 tahun maksimal 1 jam per hari lewat ID', 'State locks under-18 social media to 1 hour daily via mandatory ID checks'],
      ['Negara lepas tangan soal layar anak, tapi ribuan remaja mengalami adiksi dan depresi berat', 'Zero state screen rules for minors, leaving teens exposed to severe addiction'],
    ],
    [
      4,
      ['Hapus hukuman mati dan ganti penjara seumur hidup, meski pembunuh berantai tetap dibiayai pajak', 'Abolish the death penalty for life sentences, funding serial killers with tax money'],
      ['Pertahankan hukuman mati untuk korupsi besar dan pembunuhan, dengan risiko eksekusi salah orang', 'Keep capital punishment for grand corruption and murder, risking innocent executions'],
    ],
    [
      4,
      ['Buka perbatasan seluas-luasnya bagi tenaga kerja asing agar ekonomi melesat, tapi upah lokal tertekan', 'Open borders to global labor to boom growth, pushing local wages downward'],
      ['Kunci 90% lowongan kerja khusus warga lokal, tapi biaya jasa dan harga barang melonjak tajam', 'Reserve 90% of jobs for locals, causing service costs and prices to spike'],
    ],
    [
      4,
      ['Tutup seketika pabrik pencemar sungai, meski 8.000 buruhnya langsung di-PHK tanpa pesangon penuh', 'Shut down a river-polluting factory overnight, laying off 8,000 workers instantly'],
      ['Beri denda dan waktu 3 tahun bagi pabrik berbenah demi buruh, sambil warga hilir keracunan air', 'Give the factory 3 years to clean up to save jobs, while downstream towns drink toxins'],
    ],
    [
      4,
      ['Cabut seluruh subsidi BBM dan alihkan ke bantuan tunai, tapi harga pangan langsung melonjak 35%', 'End all fuel subsidies for cash aid, causing food prices to jump 35% overnight'],
      ['Pertahankan subsidi BBM agar harga pangan stabil, tapi anggaran pendidikan dan RS tercekik', 'Keep fuel subsidies to steady food prices, starving schools and hospitals of funds'],
    ],
    [
      4,
      ['Demonstrasi bebas kapan saja tanpa izin polisi, meski jalan utama kota bisa lumpuh berhari-hari', 'Allow protests anytime without police permits, paralyzing city traffic for days'],
      ['Demo wajib izin dan dibatasi di zona khusus, tapi suara warga mudah diabaikan penguasa', 'Force protests into permit-only zones, making public anger easy for rulers to ignore'],
    ],
    [
      4,
      ['Pilih ekonomi kapitalis dengan jaring pengaman kuat, tapi segelintir taipan tetap menguasai media', 'Choose regulated capitalism with safety nets, while billionaires still own the media'],
      ['Pilih ekonomi koperasi dan BUMN penuh, tapi inovasi melambat dan pilihan barang terbatas', 'Choose state-owned and co-op industries, slowing innovation and limiting consumer choice'],
    ],
    [
      4,
      ['Semua data medis warga dibuka anonim untuk riset obat, tapi perusahaan asuransi bisa menebak risikomu', 'Open all anonymized medical records for drug R&D, letting insurers infer your risks'],
      ['Kunci rapat seluruh data medis demi privasi, tapi penemuan obat kanker tertunda 10 tahun', 'Lock all medical data tightly for privacy, delaying cancer cures by a decade'],
    ],

    // Intensity 5 (14 cards)
    [
      5,
      ['Bekukan seluruh rekening tabungan warga di atas Rp1 miliar untuk melunasi utang negara dalam 30 hari, meski memicu pelarian modal besar-besaran', 'Freeze all citizen bank balances above $65,000 to pay off national debt in 30 days, triggering massive capital flight'],
      ['Cetak uang besar-besaran untuk menjaga seluruh subsidi dan gaji pegawai tetap cair, tapi inflasi tahunan langsung melonjak 80% dan tabungan rakyat menguap', 'Print massive currency to keep all subsidies and public salaries flowing, while 80% annual inflation wipes out citizen savings'],
    ],
    [
      5,
      ['Hak suara pemilu dihitung berdasarkan skor tes pengetahuan kebijakan, menyingkirkan warga berpendidikan rendah', 'Weight every citizen’s vote by policy test scores, sidelining less-educated voters'],
      ['Satu orang satu suara setara mutlak, meski kampanye kebohongan selalu memenangkan pemilu', 'Keep one person one equal vote, even as blatant disinformation wins elections'],
    ],
    [
      5,
      ['Jadi whistleblower kasus korupsi negara dan hidup dalam pelarian seumur hidup tanpa bertemu keluarga', 'Leak state corruption files and live on the run forever, never seeing family again'],
      ['Diam demi hidup aman dan kaya, tapi tanda tanganmu tetap sah di dokumen proyek yang menewaskan warga', 'Stay silent for safety and comfort, leaving your signature on a deadly state project'],
    ],
    [
      5,
      ['Ciptakan masyarakat 100% setara kekayaannya, tapi negara menentukan profesi hidupmu sejak umur 15', 'Build a 100% wealth-equal society where the state assigns your job at age 15'],
      ['Terima ketimpangan ekstrem antara miliarder dan tunawisma demi kebebasan penuh memilih jalan hidup', 'Accept extreme billionaire-to-homeless gaps for total freedom over your career'],
    ],
    [
      5,
      ['Hapus 1 undang-undang paling menindas secara diam-diam tanpa pernah ada yang tahu itu jasamu', 'Erase one brutally unjust law in secret with zero credit ever reaching your name'],
      ['Jadi aktivis paling dicintai jutaan orang, tapi hukum paling menindas di negaramu tetap berlaku sampai kamu mati', 'Become a beloved activist inspiring millions while your nation’s harshest oppressive law stands until you die'],
    ],
    [
      5,
      ['Pimpin negara makmur yang bebas kemiskinan dan kejahatan, tapi semua oposisi dipenjara tanpa sidang', 'Rule a wealthy nation with zero poverty, where every political rival is jailed without trial'],
      ['Pimpin demokrasi penuh kebebasan, tapi korupsi parlemen membuat negara terus miskin dan kacau', 'Lead a free democracy where legislative gridlock and graft keep the nation poor'],
    ],
    [
      5,
      ['Korbankan kebebasan dan kesejahteraan generasimu sekarang demi kemakmuran 3 generasi anak cucu', 'Sacrifice your entire generation’s comfort so the next three generations thrive'],
      ['Prioritaskan kesejahteraan generasi hidup sekarang, meski cucumu mewarisi krisis utang dan iklim', 'Prioritize the living generation now, handing your grandchildren debt and climate ruin'],
    ],
    [
      5,
      ['Uji vaksin pandemi darurat pada 100 relawan berisiko tinggi agar jutaan nyawa bisa selamat cepat', 'Fast-track a pandemic vaccine on 100 high-risk volunteers to save millions sooner'],
      ['Tunggu uji klinis aman selama 3 tahun sesuai prosedur, sambil ribuan orang meninggal tiap minggu', 'Wait 3 years for standard safety trials while thousands die every single week'],
    ],
    [
      5,
      ['Negara menyita 90% aset miliarder secara paksa untuk menghapus kemiskinan ekstrem dalam setahun', 'Seize 90% of billionaire assets by force to erase extreme poverty within one year'],
      ['Lindungi hak milik pribadi secara mutlak, meski jutaan warga tetap tidur di jalanan dan kelaparan', 'Protect private property rights absolutely while millions sleep on streets and starve'],
    ],
    [
      5,
      ['Untuk mencegah serangan teroris besar, polisi diizinkan menyadap seluruh pesan pribadi tanpa surat izin', 'To stop a major terror plot, police wiretap every citizen’s private chats without warrants'],
      ['Pertahankan larangan sadap tanpa izin hakim, meski risiko bom meledak di stasiun kota naik tajam', 'Forbid warrantless wiretaps strictly, raising the risk of an undetected station bombing'],
    ],
    [
      5,
      ['Kurung permanen narapidana psikopat di ruang isolasi tanpa kontak manusia seumur hidup demi keamanan', 'Lock violent psychopaths in lifelong solitary confinement with zero human contact'],
      ['Berikan program rehabilitasi dan pembebasan bersyarat, meski ada peluang 10% mereka mengulang kejahatan', 'Offer rehab and eventual parole, accepting a 10% chance they reoffend violently'],
    ],
    [
      5,
      ['Izinkan AI militer mengambil keputusan tembak otomatis di medan perang demi nol korban tentara sendiri', 'Let military AI make autonomous kill decisions to keep human soldier casualties at zero'],
      ['Wajibkan manusia menarik pelatuk tiap serangan, meski ribuan tentara muda gugur lebih banyak', 'Require human sign-off on every strike, costing thousands more young soldiers’ lives'],
    ],
    [
      5,
      ['Terapkan kuota maksimal 1 anak per keluarga secara hukum selama 30 tahun untuk cegah kehabisan pangan', 'Enforce a strict one-child law for 30 years to prevent national famine'],
      ['Bebaskan jumlah anak tiap keluarga, tapi negara menjatah kalori pangan ketat untuk semua warga', 'Allow unlimited children per family, but impose strict state food rationing on all'],
    ],
    [
      5,
      ['Ampuni seluruh kejahatan perang diktator lama agar ia mau turun takhta damai tanpa perang saudara', 'Grant full immunity to a ruthless dictator so he steps down without a civil war'],
      ['Tolak memberi amnesti dan seret mantan diktator kejam ke pengadilan, meski pendukungnya memicu perang saudara berdarah', 'Refuse immunity and prosecute a ruthless former dictator, knowing loyalists will spark a bloody civil war'],
    ],
  ],
  1,
);
