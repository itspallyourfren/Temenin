import { packSimple } from '../pack';

export const gunPoliticsPart2 = packSimple(
  'gtyh-pol',
  ['politics'],
  [
    // Intensity 1 (13 cards)
    [
      1,
      ['Semua gedung perkantoran wajib mematikan AC di atas jam 6 sore, tapi pegawai lembur kepanasan', 'Force all office buildings to shut off AC after 6 PM, leaving overtime staff sweating'],
      ['AC boleh menyala 24 jam, tapi setiap kantor kena pajak emisi karbon bulanan yang mahal', 'Allow 24/7 AC in offices, but hit every firm with a steep monthly carbon tax'],
    ],
    [
      1,
      ['Aplikasi pemerintah wajib memakai bahasa daerah lokal tiap provinsi, tapi pendatang bingung', 'Require government apps to default to local regional languages, confusing newcomers'],
      ['Aplikasi memakai satu bahasa nasional saja, tapi kosakata daerah perlahan punah di ruang publik', 'Keep apps strictly in one national language, letting regional tongues fade from public'],
    ],
    [
      1,
      ['Setiap perumahan baru wajib punya 30% ruang terbuka hijau, sehingga harga rumah naik 15%', 'Mandate 30% green space in all new housing, pushing home prices up by 15%'],
      ['Pengembang bebas membangun padat agar rumah murah, tapi warga tidak punya taman bermain', 'Let builders maximize density for cheap homes, leaving kids with zero neighborhood parks'],
    ],
    [
      1,
      ['Perpustakaan umum buka 24 jam penuh dengan uang pajak, tapi anggaran perbaikan jalan dipotong', 'Keep public libraries open 24/7 with tax money, cutting street paving budgets'],
      ['Perpustakaan tutup jam 5 sore setiap hari, tapi semua jalan lingkungan mulus tanpa lubang', 'Close libraries at 5 PM daily, keeping every neighborhood road smoothly paved'],
    ],
    [
      1,
      ['Kantor pos dan bank wajib punya antrean khusus lansia yang mendahului semua anak muda', 'Mandate express priority lines for seniors at all banks and post offices ahead of youth'],
      ['Semua usia antre dalam satu baris yang sama, tapi lansia sering kelelahan berdiri lama', 'Keep one equal queue for every age, forcing frail seniors to stand for hours'],
    ],
    [
      1,
      ['Setiap kemasan makanan wajib menampilkan foto dampak obesitas seperti bungkus rokok', 'Print graphic obesity warnings on all junk food wrappers just like cigarette packs'],
      ['Kemasan tetap bebas desain menarik, tapi restoran cepat saji dilarang buka dekat sekolah', 'Keep food packaging unrestricted, but ban fast-food chains within a mile of schools'],
    ],
    [
      1,
      ['Museum sejarah negeri digratiskan seumur hidup, tapi pameran seni kontemporer berbayar mahal', 'Make all national history museums free forever, while contemporary art shows charge steep fees'],
      ['Semua museum bertarif murah merata, tapi tidak ada hari gratis untuk pelajar kurang mampu', 'Charge a modest flat ticket at every museum, ending free entry days for poor students'],
    ],
    [
      1,
      ['Lagu kebangsaan wajib diputar di setiap bioskop sebelum film dimulai tanpa bisa dilewati', 'Play the national anthem before every movie screening with no skipping allowed'],
      ['Bioskop bebas tanpa ritual lagu kebangsaan, tapi subsidi film lokal dipangkas setengahnya', 'Drop anthems from cinemas, but slash state subsidies for local filmmakers in half'],
    ],
    [
      1,
      ['Pemda melarang total konser musik di atas jam 10 malam demi ketenangan warga sekitar', 'Ban all outdoor music concerts past 10 PM to protect neighborhood sleep'],
      ['Konser boleh sampai jam 2 pagi di akhir pekan, tapi penyelenggara wajib bayar kompensasi warga', 'Allow weekend concerts until 2 AM if promoters pay cash compensation to nearby homes'],
    ],
    [
      1,
      ['Semua pegawai negeri wajib cuti media sosial selama jam kerja atau gajinya dipotong 10%', 'Dock civil servants 10% pay if caught opening social media during work hours'],
      ['Pegawai bebas buka ponsel di sela kerja, tapi target layanan publik dinaikkan dua kali lipat', 'Allow free phone use at desks, but double daily public service quotas for all staff'],
    ],
    [
      1,
      ['Pasar tradisional direnovasi jadi mal modern ber-AC, tapi biaya sewa kios naik tiga kali lipat', 'Rebuild traditional markets into air-conditioned malls, tripling vendor stall rents'],
      ['Pasar tetap terbuka tanpa AC dan beratap terpal agar sewa kios murah bagi pedagang kecil', 'Keep markets open-air with cheap tarps and no AC so small vendors keep low rents'],
    ],
    [
      1,
      ['Setiap warga yang melapor jalan rusak lewat aplikasi langsung mendapat hadiah pulsa Rp50 ribu', 'Pay citizens a $3 phone credit bounty for every verified pothole they report'],
      ['Tidak ada hadiah pelaporan, tapi pemda otomatis didenda jika jalan rusak dibiarkan lewat 7 hari', 'Offer zero bounties, but fine city agencies automatically if potholes last over 7 days'],
    ],
    [
      1,
      ['Surat tilang dikirim langsung ke alamat kantor tempat kerja pelanggar agar ada efek malu', 'Mail traffic tickets directly to the offender’s workplace HR to add social shame'],
      ['Tilang tetap dikirim ke alamat rumah pribadi, tapi dendanya naik 50% jika telat bayar sehari', 'Mail tickets privately to homes, but add a 50% penalty if paid a single day late'],
    ],

    // Intensity 2 (13 cards)
    [
      2,
      ['Pemerintah mewajibkan fitur filter konten dewasa aktif otomatis di semua Wi-Fi publik dan rumah', 'Mandate default adult-content filters on every home and public Wi-Fi router'],
      ['Internet rumah bebas tanpa filter negara, tapi penyedia layanan wajib mencatat riwayat akses setahun', 'Keep home internet unfiltered, while ISPs log every browsing history for one year'],
    ],
    [
      2,
      ['Pajak penghasilan pekerja remote untuk perusahaan luar negeri dinaikkan jadi 35% demi keadilan lokal', 'Tax remote workers earning from foreign firms at 35% to match local tax burdens'],
      ['Pajak pekerja remote tetap rendah 5%, tapi mereka dicoret dari daftar penerima subsidi negara', 'Keep remote-worker taxes at 5%, but bar them from all public subsidies and aid'],
    ],
    [
      2,
      ['Setiap berita AI di media wajib ditempeli label besar merah agar pembaca tidak tertipu', 'Force every AI-written news article to carry a giant red banner warning readers'],
      ['Media bebas memakai AI tanpa label, tapi pemimpin redaksi dipidana jika beritanya memuat hoaks', 'Allow unlabeled AI journalism, but prosecute editors personally for any factual errors'],
    ],
    [
      2,
      ['Pemilik hewan peliharaan wajib mendaftarkan DNA anjing dan kucingnya agar kotoran di jalan bisa didenda', 'Require DNA registration for all pets so owners get fined for street waste'],
      ['Tidak ada daftar DNA hewan, tapi pajak kepemilikan anjing dan kucing di kota naik Rp2 juta/tahun', 'Skip pet DNA databases, but charge an extra $130 annual tax per city pet'],
    ],
    [
      2,
      ['Karyawan pabrik yang digantikan robot berhak mendapat 40% gaji lamanya selama 5 tahun dari perusahaan', 'Force firms replacing workers with robots to pay 40% of old wages for 5 years'],
      ['Perusahaan bebas PHK saat otomasi, tapi setiap robot dikenai pajak mesin sebesar gaji 1 buruh', 'Allow instant layoffs for automation, while taxing each robot equal to one worker’s pay'],
    ],
    [
      2,
      ['Debat calon presiden wajib memakai pemeriksa fakta real-time yang memotong mikrofon jika berbohong', 'Equip presidential debate mics with live fact-checkers that mute candidates on lies'],
      ['Mikrofon calon dibiarkan menyala penuh tanpa sensor, tapi ringkasan kebohongan tayang usai debat', 'Keep debate mics open without cuts, airing a verified lie tally right after'],
    ],
    [
      2,
      ['Semua donasi darah dan organ diizinkan berbayar resmi agar stok rumah sakit tidak pernah kosong', 'Legalize cash payments for blood and non-vital organ donations to end shortages'],
      ['Donasi tetap wajib sukarela tanpa bayaran, meski ribuan pasien operasi harus menunggu berbulan-bulan', 'Keep donations strictly unpaid and voluntary, leaving surgery patients waiting months'],
    ],
    [
      2,
      ['Setiap warga wajib ikut asuransi bencana alam nasional dengan potongan gaji otomatis tiap bulan', 'Mandate national disaster insurance via automatic monthly paycheck deductions'],
      ['Asuransi bencana bersifat sukarela, tapi negara menolak memberi bantuan renovasi bagi yang tidak ikut', 'Keep disaster insurance optional, but deny state rebuilding aid to uninsured homes'],
    ],
    [
      2,
      ['Perusahaan teknologi wajib membayar royalti ke penerbit berita setiap kali merangkum artikel di hasil cari', 'Force tech platforms to pay newsrooms every time search AI summarizes their articles'],
      ['Platform bebas merangkum berita gratis, tapi wajib mengarahkan 50% trafik ke situs media kecil', 'Let platforms summarize news for free, if they route 50% of clicks to small outlets'],
    ],
    [
      2,
      ['Wisatawan mancanegara dikenai tarif masuk tempat wisata dan RS dua kali lipat harga warga lokal', 'Charge foreign tourists double the local price at all national parks and hospitals'],
      ['Tarif wisata dan layanan sama rata untuk semua, tapi pajak hotel dinaikkan 25% untuk warga asing', 'Keep ticket prices identical for everyone, while adding a 25% hotel tax on foreigners'],
    ],
    [
      2,
      ['Sekolah negeri menghapus sistem peringkat kelas selamanya agar murid tidak stres membandingkan nilai', 'Ban all academic class rankings in public schools to reduce student anxiety'],
      ['Peringkat kelas tetap diumumkan terbuka, tapi siswa peringkat terendah wajib ikut les tambahan sore', 'Keep public class rankings, while forcing bottom-ranked students into after-school tutoring'],
    ],
    [
      2,
      ['Semua kendaraan listrik wajib mengeluarkan suara mesin buatan keras agar pejalan kaki tunanetra aman', 'Mandate loud artificial engine noise on all EVs to protect blind pedestrians'],
      ['Mobil listrik dibiarkan senyap, tapi batas kecepatannya di area pemukiman dikunci di 15 km/jam', 'Keep EVs whisper-quiet, but software-lock their speed at 10 mph in neighborhoods'],
    ],
    [
      2,
      ['Petani yang membakar lahan saat kemarau langsung kehilangan seluruh subsidi pupuk selama 5 tahun', 'Strip farmers of all fertilizer subsidies for 5 years if caught burning dry fields'],
      ['Negara membayar biaya sewa alat pembajak gratis untuk petani, tapi harga beras eceran dinaikkan', 'Provide free tractor rentals to stop field burning, raising retail rice prices'],
    ],

    // Intensity 3 (13 cards)
    [
      3,
      ['Setiap ponsel baru di pasaran wajib punya pintu belakang enkripsi khusus untuk surat izin penyadapan polisi', 'Mandate a court-warrant encryption backdoor inside every smartphone sold nationwide'],
      ['Enkripsi ponsel dikunci mutlak tanpa pintu belakang, meski ponsel teroris tidak bisa dibuka aparat', 'Keep smartphone encryption unbreakable, even when police cannot unlock terror suspects’ phones'],
    ],
    [
      3,
      ['Gaji CEO perusahaan terbuka dibatasi maksimal 20 kali lipat gaji karyawan terendah di kantornya', 'Cap public-company CEO pay at 20x the lowest-paid worker at the same firm'],
      ['Gaji CEO bebas tanpa batas, tapi perusahaan kena pajak tambahan jika punya pekerja bergaji pas-pasan', 'Leave CEO pay uncapped, but tax firms extra if any full-time staff needs welfare'],
    ],
    [
      3,
      ['Akun media sosial politisi yang menyebarkan data palsu langsung dibekukan 6 bulan oleh komisi independen', 'Suspend any politician’s social account for 6 months when they post proven falsehoods'],
      ['Politisi bebas bicara tanpa pembekuan akun, tapi tiap unggahan palsu wajib ditempeli koreksi berbayar', 'Never suspend politicians’ accounts, but force paid fact-check banners on every false post'],
    ],
    [
      3,
      ['Hakim dilarang menjatuhkan hukuman penjara untuk kejahatan tanpa kekerasan, diganti kerja sosial 1.000 jam', 'Ban prison terms for all non-violent crimes, replacing them with 1,000 community hours'],
      ['Penjara tetap berlaku untuk pencurian dan penipuan, meski sel penuh sesak dan biaya pajak membengkak', 'Keep prison sentences for theft and fraud, even as overcrowded jails drain tax funds'],
    ],
    [
      3,
      ['Setiap karya seni, desain, dan musik buatan AI dilarang didaftarkan hak cipta komersial selamanya', 'Ban copyright protection forever on any art, design, or music generated by AI'],
      ['Karya AI boleh punya hak cipta komersial, asal penciptanya membayar royalti ke semua seniman sumber data', 'Allow commercial AI copyright only if firms pay royalties to every training-data artist'],
    ],
    [
      3,
      ['Pembangkit listrik tenaga nuklir dibangun di tiap provinsi demi listrik murah dan nol emisi karbon', 'Build nuclear power plants in every province for cheap electricity and zero carbon emissions'],
      ['Tolak nuklir sepenuhnya dan andalkan surya serta angin, meski listrik padam bergilir saat mendung', 'Reject nuclear power for solar and wind, accepting rolling blackouts on cloudy weeks'],
    ],
    [
      3,
      ['Sistem pemilu diubah ke undian acak warga dewasa seperti juri pengadilan untuk mengisi separuh kursi DPR', 'Fill half of parliament seats by random citizen lottery like jury duty instead of elections'],
      ['Semua kursi tetap lewat pemilu partai, meski hanya orang kaya dan artis yang sanggup berkampanye', 'Keep all seats elected through parties, even if only the rich and famous can afford runs'],
    ],
    [
      3,
      ['Warga yang menolak vaksinasi penyakit menular wajib menanggung 100% biaya rumah sakitnya sendiri jika tertular', 'Force citizens who refuse vaccines to pay 100% of their own hospital bills if infected'],
      ['RS tetap menanggung biaya semua pasien tanpa diskriminasi, tapi penolak vaksin dilarang naik pesawat', 'Cover all hospital bills equally, but ban unvaccinated citizens from commercial flights'],
    ],
    [
      3,
      ['Semua data skor kredit dan pinjaman warga dikelola tunggal oleh negara agar bebas bunga rentenir', 'Put all credit scoring under a single state agency to wipe out predatory lenders'],
      ['Skor kredit dikelola swasta secara kompetitif, tapi bank bebas menolak warga miskin tanpa alasan jelas', 'Keep private credit bureaus competitive, letting banks reject poor applicants without reason'],
    ],
    [
      3,
      ['Korporasi multinasional wajib menyetor pajak 15% dari omzet lokal meski melaporkan rugi di pembukuan', 'Tax multinationals 15% on local revenue even when they claim paper losses'],
      ['Pajak tetap dihitung dari laba bersih agar perusahaan tidak kabur, meski banyak yang memanipulasi rugi', 'Keep taxing net profits so firms stay, even when many use loopholes to pay zero'],
    ],
    [
      3,
      ['Media massa yang menerima iklan pemerintah dilarang menerbitkan artikel opini yang menyerang kebijakan pemerintah', 'Bar news outlets taking state ad money from publishing op-eds against state policy'],
      ['Pemerintah dilarang pasang iklan di media komersial sama sekali, membuat banyak media lokal bangkrut', 'Ban all government ad spending in private media, pushing small local papers into bankruptcy'],
    ],
    [
      3,
      ['Narapidana kasus korupsi wajib memakai gelang pelacak dan seragam khusus seumur hidup setelah bebas', 'Force convicted corrupt officials to wear GPS anklets and marked vests for life after release'],
      ['Setelah masa tahanan selesai catatan mereka bersih seperti warga biasa, tapi seluruh aset keluarga disita', 'Clear their public record after prison, but seize 100% of their extended family’s assets'],
    ],
    [
      3,
      ['Pengemudi ojek dan kurir online ditetapkan sebagai karyawan tetap dengan gaji bulanan, tapi tarif antar naik 60%', 'Reclassify gig drivers as full-time staff with salaries, hiking delivery fees by 60%'],
      ['Status mitra fleksibel dipertahankan agar biaya antar murah, tapi pengemudi menanggung sendiri risiko kecelakaan', 'Keep gig drivers as contractors for cheap rides, leaving them with zero injury coverage'],
    ],

    // Intensity 4 (13 cards)
    [
      4,
      ['Polisi boleh menerbangkan drone pengintai di atas permukiman warga selama 24 jam tanpa izin pengadilan', 'Let police fly 24/7 surveillance drones over private neighborhoods without a warrant'],
      ['Drone polisi dilarang di area permukiman, meski geng bersenjata dan bandar narkoba lebih sulit dilacak', 'Ban police drones over homes, making armed gangs and cartels much harder to track'],
    ],
    [
      4,
      ['Semua kekayaan di atas Rp1 triliun dikenai pajak tahunan 10% untuk membiayai penghasilan dasar warga', 'Tax net wealth above $60M at 10% every year to fund a universal basic income'],
      ['Tidak ada pajak kekayaan tahunan agar modal bertahan di dalam negeri, tapi ketimpangan terus melebar', 'Skip annual wealth taxes so capital stays onshore, while the rich-poor gap widens'],
    ],
    [
      4,
      ['Buku pelajaran sejarah yang dianggap memicu kebencian antargolongan dilarang dicetak dan ditarik dari perpus', 'Ban and pull history textbooks deemed to inflame ethnic or religious hatred from libraries'],
      ['Semua buku sejarah tetap dicetak utuh tanpa sensor, meski memicu konflik horizontal di sekolah', 'Keep every harsh history book uncensored in schools, risking real-world student clashes'],
    ],
    [
      4,
      ['Tersangka kejahatan seksual anak yang terbukti lewat DNA langsung dikebiri kimia tanpa hak banding', 'Enforce mandatory chemical castration without appeal for DNA-proven child sex offenders'],
      ['Tolak hukuman fisik permanen dan pertahankan penjara biasa, meski risiko kambuh saat bebas tetap tinggi', 'Reject permanent bodily punishment for standard prison, accepting high reoffense risks'],
    ],
    [
      4,
      ['Perusahaan dilarang mengganti pekerja manusia dengan AI selama 10 tahun ke depan demi stabilitas sosial', 'Ban firms from replacing human workers with AI for 10 years to protect social stability'],
      ['Adopsi AI dibebaskan total agar ekonomi melesat, meski 30% pekerja kerah putih menganggur dalam 3 tahun', 'Unleash AI adoption freely to boom productivity, leaving 30% of office workers jobless'],
    ],
    [
      4,
      ['Setiap warga hanya boleh makan daging merah maksimal 2 kali seminggu lewat kuota aplikasi demi menekan emisi', 'Cap red meat at 2 meals a week per citizen via a ration app to slash emissions'],
      ['Konsumsi daging bebas tanpa kuota, tapi pajak peternakan membuat harga daging naik empat kali lipat', 'Keep meat unrationed, but livestock carbon taxes quadruple beef prices for ordinary families'],
    ],
    [
      4,
      ['Daerah penghasil sumber daya alam berhak menahan 80% pajaknya sendiri, tapi provinsi miskin kolaps', 'Let resource-rich provinces keep 80% of their own taxes, starving poorer regions'],
      ['Pusat membagi rata pajak nasional ke semua daerah, tapi provinsi kaya mengancam memisahkan diri', 'Redistribute taxes evenly from the center, fueling secession threats in rich provinces'],
    ],
    [
      4,
      ['Pasien sakit kronis tanpa harapan sembuh berhak memilih eutanasia medis legal di rumah sakit negara', 'Legalize voluntary medical euthanasia in state hospitals for terminal patients in pain'],
      ['Eutanasia dilarang mutlak demi nilai hidup, memaksa pasien terminal bertahan dalam sakit bertahun-tahun', 'Ban euthanasia absolutely to protect life, forcing terminal patients to endure years of agony'],
    ],
    [
      4,
      ['Kamera pengenal wajah dipasang di setiap pintu masuk stasiun dan bandara untuk menangkap buronan instan', 'Install live facial recognition at every train station and airport gate to catch fugitives instantly'],
      ['Pengenal wajah dilarang di fasilitas publik, sehingga buronan berbahaya bebas bepergian lintas kota', 'Ban facial recognition in transit hubs, letting dangerous fugitives travel freely between cities'],
    ],
    [
      4,
      ['Warga yang tidak punya anak dan lajang di atas usia 30 tahun dikenai pajak tambahan untuk subsidi keluarga', 'Tax childfree singles over 30 extra to fund childcare subsidies for young families'],
      ['Pajak disamakan untuk semua status keluarga, tapi angka kelahiran anjlok dan negara kekurangan pekerja', 'Tax singles and parents equally, accelerating birth-rate collapse and labor shortages'],
    ],
    [
      4,
      ['Platform media sosial wajib menyerahkan algoritma rekomendasinya ke negara agar tidak memicu polarisasi', 'Force social platforms to hand over ranking algorithms to state regulators to curb outrage'],
      ['Algoritma tetap rahasia dagang swasta, meski kemarahan dan perpecahan warga terus dimonetisasi', 'Keep algorithms private trade secrets, letting platforms profit off citizen polarization'],
    ],
    [
      4,
      ['Hakim boleh menggunakan skor risiko AI untuk menentukan apakah terdakwa ditahan atau bebas bersyarat', 'Let judges use AI risk scores to decide who gets bail versus pretrial jail'],
      ['Skor AI dilarang di pengadilan, tapi hakim yang kelelahan sering memutus jauh lebih bias dan lambat', 'Ban AI risk tools in court, leaving overworked judges to make slower, biased bail calls'],
    ],
    [
      4,
      ['Setiap keluarga hanya boleh memesan maksimal 4 kali penerbangan pesawat per tahun lewat jatah karbon pribadi', 'Cap personal flights at 4 round-trips a year per household under a carbon budget'],
      ['Penerbangan bebas tanpa batas untuk siapa saja, tapi tiket ekonomi dikenai pajak iklim 100%', 'Allow unlimited flights for everyone, while slapping a 100% climate tax on every ticket'],
    ],

    // Intensity 5 (13 cards)
    [
      5,
      ['Saat wabah mematikan menyebar, negara menyegel total satu kota berpenduduk 500 ribu orang agar virus berhenti', 'Seal off a city of 500,000 people with military cordons to stop a lethal outbreak'],
      ['Biarkan warga kota yang terjangkit wabah keluar mengungsi mencari perawatan, meski virus menyebar ke seluruh negeri', 'Let residents of a plague-hit city flee for medical care, knowing the virus will spread nationwide'],
    ],
    [
      5,
      ['Pemerintah memutus akses internet nasional selama 30 hari penuh untuk meredam kerusuhan berdarah', 'Shut down the entire national internet for 30 days to halt deadly street riots'],
      ['Biarkan internet menyala demi kebebasan informasi, meski provokasi di media sosial membakar lebih banyak kota', 'Keep the internet open for free speech, while viral lies ignite riots in more cities'],
    ],
    [
      5,
      ['Jika kapal induk musuh mendekat, presiden menembak duluan untuk melindungi pelabuhan meski memicu perang total', 'Order a preemptive strike on an approaching fleet to save the harbor, sparking total war'],
      ['Tahan tembakan demi peluang damai, meski ribuan pelaut di pelabuhan berisiko gugur diserang duluan', 'Hold fire for a chance at peace, risking thousands of sailors dying in a first strike'],
    ],
    [
      5,
      ['Untuk menyelamatkan dana pensiun nasional, negara memotong 40% nilai tabungan pensiun semua lansia hari ini', 'Slash all current retirees’ pension payouts by 40% to save the fund from collapse'],
      ['Pertahankan pensiun lansia utuh hari ini dengan mencetak utang besar yang melumpuhkan masa depan anak muda', 'Keep retiree pensions intact today by piling crushing debt onto young workers’ futures'],
    ],
    [
      5,
      ['Izinkan penyuntingan gen embrio manusia untuk menghapus seluruh penyakit bawaan meski memicu kasta genetik', 'Legalize human embryo gene editing to erase genetic disease, risking a rich-vs-poor gene caste'],
      ['Larang total penyuntingan gen manusia, membiarkan jutaan bayi tetap lahir dengan kelainan genetik fatal', 'Ban human embryo gene editing outright, leaving millions of babies to suffer fatal disorders'],
    ],
    [
      5,
      ['Negara merelokasi paksa 200 ribu warga pesisir ke pedalaman sekarang sebelum kota mereka tenggelam 15 tahun lagi', 'Forcibly relocate 200,000 coastal residents inland now before rising seas drown their homes'],
      ['Biarkan warga memilih bertahan di rumah leluhurnya, meski negara kelak tidak sanggup menyelamatkan semuanya', 'Let residents stay in their ancestral homes, knowing the state cannot rescue everyone later'],
    ],
    [
      5,
      ['Demi membongkar jaringan teroris yang sudah menanam bom waktu, penyiksaan fisik terhadap tersangka utama diizinkan', 'Authorize physical torture on a captured suspect to locate a ticking bomb in a crowded mall'],
      ['Tolak penyiksaan secara mutlak demi hukum dan HAM, meski bom berisiko meledak menewaskan ratusan warga', 'Forbid torture absolutely under human rights law, risking hundreds dying in the blast'],
    ],
    [
      5,
      ['Partai ekstremis yang menang pemilu secara sah langsung dibubarkan pengadilan sebelum sempat berkuasa', 'Have the supreme court ban an extremist party that won a fair election before it takes power'],
      ['Lantik partai ekstremis pemenang pemilu sah sesuai suara rakyat, meski mereka berjanji menghapus pemilu berikutnya', 'Swear in an extremist party that fairly won the election, even as they vow to end future elections'],
    ],
    [
      5,
      ['Dalam krisis obat langka, rumah sakit wajib memprioritaskan pasien produktif usia kerja di atas lansia dan difabel', 'During a severe drug shortage, prioritize working-age patients over seniors and disabled citizens'],
      ['Bagi obat secara undian acak tanpa memandang usia, meski lebih banyak anak muda dan dokter ikut meninggal', 'Allocate scarce drugs by blind lottery regardless of age, losing more doctors and young parents'],
    ],
    [
      5,
      ['Buka seluruh dokumen intelijen rahasia negara ke publik demi keadilan korban, meski membongkar identitas agen aktif', 'Declassify all secret intelligence files for victims’ justice, exposing active field agents to murder'],
      ['Tutup rapat dokumen rahasia demi nyawa agen lapangan, membiarkan keluarga korban tak pernah tahu kebenaran', 'Keep secret files sealed to save agents’ lives, denying victims’ families the truth forever'],
    ],
    [
      5,
      ['Cabut hak pilih warga yang menunggak pajak tiga tahun berturut-turut demi disiplin anggaran negara', 'Strip voting rights from citizens who evade taxes for 3 straight years to enforce civic duty'],
      ['Pertahankan hak pilih penuh bagi penunggak pajak, tapi pemerintah menaikkan PPN sembako untuk menutup defisit', 'Keep voting rights for tax evaders, while hiking sales tax on staple foods to cover the gap'],
    ],
    [
      5,
      ['Untuk menghentikan kelaparan massal, negara menyita stok pangan milik swasta dengan ganti rugi di bawah harga pasar', 'Seize private food stockpiles below market value to stop mass starvation during a famine'],
      ['Bayar harga pasar penuh kepada penimbun agar perdagangan tak lumpuh, meski bantuan pangan tiba terlambat', 'Pay hoarders full market price so trade survives, delaying food aid while people starve'],
    ],
    [
      5,
      ['Izinkan kloning organ manusia dari embrio khusus agar tidak ada lagi pasien gagal ginjal dan jantung yang mati antre', 'Allow cloning human embryos for spare organs so no patient dies waiting on a transplant list'],
      ['Larang keras kloning embrio demi etika kehidupan, membiarkan ribuan pasien mati menunggu donor organ', 'Ban embryo cloning on moral grounds, leaving thousands to die waiting for organ donors'],
    ],
  ],
  71,
);
