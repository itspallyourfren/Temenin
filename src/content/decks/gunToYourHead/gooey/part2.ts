import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // 71..135 Brand-new gooey cards (Part 2: 65 cards)
  [
    2,
    ['Menjilat tuts keyboard komputer warnet yang berminyak dan penuh remah selama 10 detik tapi tidak boleh meludah', 'Lick a greasy, crumb-crusted cafe keyboard for 10 seconds, but you cannot spit afterward'],
    ['Menjilat gagang keranjang belanja supermarket yang lengket bekas ratusan orang sekaligus menelan ludahmu', 'Lick a sticky supermarket basket handle while swallowing all the saliva in your mouth'],
  ],
  [
    2,
    ['Memakai kaus yang bagian lehernya basah oleh keringat dan tabir surya lengket selama 6 jam tapi harus tetap berkerah', 'Wear a shirt soaked in sticky sweat and sunscreen for 6 hours, but keep it buttoned tight'],
    ['Memakai celana pendek yang basah terkena cipratan air cucian motor berbusa sabun selama 6 jam tapi dilarang duduk', 'Wear shorts soaked in soapy motorbike runoff for 6 hours, but you cannot sit down'],
  ],
  [
    2,
    ['Mengunyah sebutir nasi dingin yang sudah mengeras dan berlendir tipis dari sela wastafel tapi harus dikunyah 10 kali', 'Chew a cold slimy rice grain from a sink strainer, but you must chew it ten times first'],
    ['Meminum seteguk teh manis basi yang ditumbuhi lapisan tipis seperti ubur-ubur tapi lapisannya ikut tertelan', 'Take a sip of spoiled sweet tea, but you must swallow the jellyfish-like slime film too'],
  ],
  [
    2,
    ['Membiarkan seekor siput tanpa cangkang merayap di telapak tanganmu selama 1 menit tapi tidak boleh mencuci lendirnya', 'Let a shell-less slug crawl across your palm for 1 minute, but leave the slime on for an hour'],
    ['Membiarkan tiga ekor kelabang rumah kecil merayap di pergelangan kakimu selama 1 menit jika ingin selesai cepat', 'Let three small house centipedes crawl around your ankle for 1 minute unless you flinch'],
  ],
  [
    2,
    ['Memakai sandal jepit basah milik orang asing di kamar mandi umum selama 30 menit tapi kakimu sedang lecet terbuka', 'Wear a stranger’s wet shower flip-flops for 30 minutes while your heel has a fresh blister'],
    ['Memakai topi baseball yang dahinya menghitam oleh daki orang asing selama 1 jam tapi harus berlari sampai berkeringat', 'Wear a stranger’s grime-blackened cap for 1 hour, but you must jog until you sweat'],
  ],
  [
    2,
    ['Menginjak cangkang keong mas yang hancur lembek di sawah dengan kaki telanjang', 'Step barefoot onto a soft, crushed apple-snail shell in a muddy paddy'],
    ['Menginjak buah pepaya busuk yang sudah berair dan dikerubungi lalat buah tanpa alas kaki', 'Step barefoot into a watery, rotting papaya swarming with fruit flies'],
  ],
  [
    2,
    ['Memegang spons cuci mobil yang penuh pasir, lumpur, dan daun busuk lalu mengelap lehermu', 'Wipe your neck with a car-wash sponge full of grit, mud, and rotting leaves'],
    ['Menggunakan lap meja warung makan yang bau amis untuk mengeringkan kedua tanganmu', 'Dry both your hands with a fishy-smelling diner table rag'],
  ],
  [
    3,
    ['Setiap kali kamu menguap lebar, cairan ludah tipis selalu menyembur keluar ke tangan atau mejamu', 'Whenever you yawn wide, a fine spray of saliva always shoots onto your hand or desk'],
    ['Setiap kali kamu menunduk lama, hidungmu selalu meneteskan cairan bening hangat tanpa terasa', 'Whenever you look down for long, your nose drips warm clear fluid without warning'],
  ],
  [
    3,
    ['Memakan sepotong tempe goreng yang bagian dalamnya sudah berjamur hitam berbulu tapi harus ditelan tanpa minum', 'Eat a fried tempeh slice with fuzzy black mold inside, but swallow it with zero water'],
    ['Memakan satu sendok sambal terasi berbintik jamur putih tapi harus dicampur langsung ke nasi hangatmu', 'Eat a spoonful of white-moldy shrimp chili paste, but mix it into your whole plate of rice'],
  ],
  [
    3,
    ['Mengeluarkan bangkai cicak lembek dari balik lemari dengan tangan kosong tapi harus memegangnya selama 30 detik', 'Pick up a soft dead gecko bare-handed, but you must hold it in your closed palm for 30 seconds'],
    ['Mengambil bangkai kecoak berjamur dari sudut kamar mandi tanpa tisu sekaligus mencuci tangan dengan air dingin saja', 'Pick up a moldy dead cockroach bare-handed while rinsing only with cold water afterward'],
  ],
  [
    3,
    ['Membersihkan saluran air balkon penuh lumut hitam licin dengan tangan telanjang tapi kuku jarimu sedang panjang', 'Clear a black-slime balcony drain bare-handed, but your fingernails are long and trap grime'],
    ['Mengangkat kantong sampah dapur yang bocor meneteskan air busuk ke kakimu tapi dilarang mandi sampai malam', 'Carry a leaking trash bag dripping rotten juice onto your feet, but no shower until night'],
  ],
  [
    3,
    ['Memakai kacamata milik orang asing yang bantalan hidungnya penuh minyak hijau berkerak tapi tidak boleh dilap dulu', 'Wear a stranger’s glasses with crusty green nose pads for 2 hours, but you cannot wipe them'],
    ['Memakai earphone in-ear orang asing yang lengket oleh kotoran telinga kuning tapi volumenya harus maksimal', 'Wear a stranger’s sticky earwax-coated earbuds for 1 hour, but at maximum volume'],
  ],
  [
    3,
    ['Setiap kali gugup, telapak tanganmu langsung basah kuyup oleh keringat dingin yang menetes ke kertas', 'Whenever you feel nervous, your palms drip cold sweat onto every paper you touch'],
    ['Setiap kali kepanasan, kulit kepalamu langsung mengeluarkan minyak berbau tengik seperti mentega basi', 'Whenever you get hot, your scalp oozes oil that smells like rancid butter'],
  ],
  [
    3,
    ['Meminum setengah gelas air rebusan sayur bayam yang menginap 2 hari tapi harus dihabiskan dalam satu tegukan', 'Drink half a glass of 2-day-old boiled spinach water, but finish it in one single gulp'],
    ['Memakan tiga sendok yoghurt tawar kadaluwarsa 3 minggu yang berbau ragi tajam jika tidak mau minum cuka', 'Eat three spoons of 3-week-expired yogurt smelling of yeast, but no chaser is allowed'],
  ],
  [
    3,
    ['Menyentuh bagian bawah wastafel umum berkerak hitam lengket dengan telapak tangan tapi tidak boleh dilap selama 1 jam', 'Press your bare palm against the slimy underside of a public sink, but no wiping for 1 hour'],
    ['Menyentuh tutup tempat sampah toilet umum yang penuh percikan kotoran kering sekaligus membuka bungkus rotimu setelahnya', 'Press a splattered public restroom trash lid bare-handed while unwrapping your sandwich next'],
  ],
  [
    3,
    ['Mengoleskan minyak kayu putih ke bawah lubang hidung tepat setelah mengupil sampai lecet', 'Rub eucalyptus oil under your nostrils right after picking your nose raw'],
    ['Mengoleskan balsem panas ke ketiak yang baru saja dicukur sampai perih dan lengket', 'Rub hot menthol balm onto freshly shaved armpits so it stings and sticks'],
  ],
  [
    3,
    ['Memakai masker kain bekas orang asing yang masih lembap oleh napasnya selama 20 menit tapi harus terus berbicara', 'Wear a stranger’s breath-dampened cloth mask for 20 minutes, but you must keep talking'],
    ['Mengelap keringat di leher dengan sapu tangan kain bekas ingus orang asing tapi tidak boleh mandi 3 jam', 'Wipe your sweaty neck with a stranger’s snot-used handkerchief, but no shower for 3 hours'],
  ],
  [
    3,
    ['Setiap kali kamu mencuci muka, airnya selalu terasa licin seperti masih ada sabun yang tidak mau hilang', 'Whenever you wash your face, the water feels slimy like soap that never rinses off'],
    ['Setiap kali kamu mengeringkan badan, handuk selalu meninggalkan serat lembap berbau apek di kulitmu', 'Whenever you towel off, the towel leaves damp, musty-smelling lint across your skin'],
  ],
  [
    3,
    ['Memakan sepotong keju cheddar yang pinggirannya berjamur biru tapi bagian berjamurnya harus dimakan paling awal', 'Eat a cheddar slice with blue-molded edges, but you must bite the moldy edge first'],
    ['Memakan dua butir anggur lembek berbau alkohol fermentasi tapi harus dikunyah pelan-pelan di depan teman', 'Eat two mushy fermented grapes, but chew them slowly with your mouth slightly open'],
  ],
  [
    3,
    ['Membiarkan seekor ulat bulu tidak beracun merayap di atas lengan bawahmu selama 45 detik', 'Let a non-venomous fuzzy caterpillar crawl along your bare forearm for 45 seconds'],
    ['Membiarkan lima ekor semut merah besar menggigit lembut punggung tanganmu selama 45 detik', 'Let five large red ants crawl and nip across the back of your hand for 45 seconds'],
  ],
  [
    3,
    ['Menginjak lantai kamar mandi kos yang licin berlendir merah muda di sekitar lubang air tanpa sandal', 'Stand barefoot on pink, slimy biofilm around a shared dorm shower drain for 2 minutes'],
    ['Menginjak keset kamar mandi yang selalu basah kuyup dan berbau kencing kucing selama 2 menit', 'Stand barefoot on a soggy bathroom mat that reeks of cat urine for 2 minutes'],
  ],
  [
    3,
    ['Menggunakan lip balm bekas orang asing yang ujungnya sudah kotor penuh debu dan remah roti', 'Apply a stranger’s lip balm whose tip is coated in pocket lint and crumbs'],
    ['Mengunyah tusuk gigi kayu yang baru saja dipakai orang asing untuk mencongkel sisa daging', 'Hold a wooden toothpick a stranger just used to pick meat from their teeth'],
  ],
  [
    3,
    ['Selama dua minggu, setiap kali kamu kentut baunya langsung menyerupai bau telur rebus busuk', 'For two weeks, every fart you pass smells exactly like rotten boiled eggs'],
    ['Selama dua minggu, setiap kali kamu sendawa baunya langsung seperti bau susu basi asam', 'For two weeks, every burp you let out smells sharply like curdled sour milk'],
  ],
  [
    3,
    ['Menelan sesendok makan kuah pempek yang sudah berubah kental seperti lem dan berbau asam', 'Swallow a tablespoon of vinegar-fish sauce that has thickened into sour glue'],
    ['Menghirup aroma sambal kacang yang sudah basi 4 hari selama 30 detik tepat di atas mangkuk', 'Inhale the sour fumes of 4-day-old spoiled peanut sauce right over the bowl for 30 seconds'],
  ],
  [
    3,
    ['Membersihkan sela-sela keramik kamar mandi yang berlumut hitam dengan kuku jari telanjang selama 5 menit', 'Scrape black grout slime between bathroom tiles with your bare fingernails for 5 minutes'],
    ['Mencabut gumpalan lemak sabun putih keras dari pipa pembuangan bak mandi tanpa sarung tangan', 'Pull chunks of slimy white soap scum out of a bathtub drainpipe without gloves'],
  ],
  [
    4,
    ['Menampung satu sendok makan dahak pagimu sendiri lalu menelannya kembali tapi tidak boleh menutup hidung', 'Spit a tablespoon of your own morning phlegm onto a spoon and swallow it, but nose unpinched'],
    ['Menjilat habis keringat asin di lengan temanmu setelah ia selesai lari tapi ia baru memakai tabir surya murahan', 'Lick salty sweat off your friend’s arm after their run, but they wore cheap sunscreen'],
  ],
  [
    4,
    ['Memakan tiga potong ikan tongkol yang dagingnya lembek hancur dan bau amonia tapi tanpa nasi putih', 'Eat three bites of mushy ammonia-smelling mackerel, but with zero rice to mask it'],
    ['Meminum setengah gelas santan kemasan yang sudah menggumpal pecah tapi harus dihabiskan sampai tetes terakhir', 'Drink half a glass of curdled rancid coconut milk, but finish every last drop'],
  ],
  [
    4,
    ['Mengunyah dua ekor belalang sawah mentah yang masih bergerak tapi harus ditahan di pipi 10 detik sebelum telan', 'Chew two live field grasshoppers, but hold the pulp in your cheek for 10 seconds first'],
    ['Menelan satu ekor cacing tanah ukuran sedang tanpa dikunyah tapi kamu bisa merasakannya menggeliat turun', 'Swallow one live earthworm whole without chewing while feeling it wriggle down your throat'],
  ],
  [
    4,
    ['Membersihkan saluran pembuangan WC mampet pakai tangan kosong sampai pergelangan tanpa sabun setelahnya', 'Plunge a clogged toilet bowl using your bare wrist and wait 30 minutes to use soap'],
    ['Mengangkat bangkai tikus basah yang sudah bengkak dan berulat dari selokan dengan tangan telanjang', 'Lift a bloated, maggot-covered wet dead rat out of a gutter with bare hands'],
  ],
  [
    4,
    ['Mengoleskan cairan nanah dan minyak dari jerawat besarmu sendiri ke punggung tangan lalu membiarkannya kering', 'Smear pus and oil from your own popped cyst onto the back of your hand and let it dry'],
    ['Mengoleskan lapisan tebal kotoran kulit daki yang baru digosok dari lehermu ke dahi selama 30 menit', 'Smear rolled-up gray dead skin grime scrubbed from your neck onto your forehead for 30 minutes'],
  ],
  [
    4,
    ['Memakai celana dalam basah bekas orang asing yang baru saja dipakai berenang di kolam umum', 'Put on a stranger’s wet swim briefs right after they climbed out of a public pool'],
    ['Tidur semalaman memakai sarung bantal milik orang asing yang penuh bercak iler dan minyak rambut', 'Sleep all night on a stranger’s pillowcase stained with drool and hair grease'],
  ],
  [
    4,
    ['Setiap kali kamu makan makanan panas, hidungmu langsung meler deras menetes masuk ke dalam piringmu', 'Whenever you eat hot food, your nose runs nonstop and drips straight into your plate'],
    ['Setiap kali kamu mengunyah makanan renyah, gusi belakangmu mengeluarkan darah segar yang bercampur di mulut', 'Whenever you chew crunchy food, your back gums bleed into every bite you swallow'],
  ],
  [
    4,
    ['Memakan satu porsi bakso urat yang kuahnya ternyata sudah dihinggapi puluhan telur lalat putih', 'Finish a bowl of meatball soup after spotting dozens of white fly eggs floating on top'],
    ['Meminum segelas es teh manis yang di dasarnya mengendap tiga kecoak kecil yang sudah hancur', 'Finish a glass of sweet iced tea after noticing three crushed baby roaches at the bottom'],
  ],
  [
    4,
    ['Membiarkan sepuluh ekor lintah sawah kecil menempel dan mengisap darah di betismu selama 3 menit', 'Let ten small paddy leeches latch onto your bare calf and suck blood for 3 minutes'],
    ['Memasukkan kedua tanganmu ke dalam ember penuh jeroan ikan mentah dan lendirnya selama 3 menit', 'Submerge both bare hands into a bucket of raw fish guts and slime for 3 minutes'],
  ],
  [
    4,
    ['Mengorek dasar tempat sampah toilet wanita yang penuh tisu basah bekas pakai tanpa sarung tangan', 'Dig through a restroom trash bin full of soggy used tissues bare-handed to find a ring'],
    ['Mengelap tumpahan air kencing anjing di lantai kayu memakai kaus yang sedang kamu pakai', 'Wipe up fresh dog urine on a hardwood floor using the hem of the shirt you are wearing'],
  ],
  [
    4,
    ['Membiarkan kaki atlet berjamur tumbuh di sela jari kakimu selama 2 bulan tanpa boleh diobati', 'Let itchy, peeling athlete’s foot fungus grow between your toes untreated for 2 months'],
    ['Membiarkan bisul bernanah sebesar kelereng tumbuh di ketiakmu selama 2 minggu sebelum pecah', 'Let a marble-sized pus boil grow in your armpit for 2 weeks before it drains'],
  ],
  [
    4,
    ['Memakai pengorek kuping besi bekas orang asing yang masih penuh kotoran cokelat ke dalam telingamu', 'Use a stranger’s metal ear pick still coated in brown earwax inside your own ear'],
    ['Mengunyah permen karet yang baru saja dilepehkan oleh temanmu ke telapak tanganmu', 'Chew a piece of gum your friend just spit straight out of their mouth into your palm'],
  ],
  [
    4,
    ['Menjilat permukaan kloset duduk bersih yang baru disemprot air oleh orang asing 5 menit lalu', 'Lick the seat of a public toilet that a stranger just flushed 5 minutes ago'],
    ['Menjilat pegangan pintu luar toilet umum SPBU dari atas ke bawah satu kali tarikan', 'Lick the exterior door handle of a highway gas-station restroom from top to bottom'],
  ],
  [
    4,
    ['Setiap kali kamu berkeringat setelah olahraga, bau badanmu langsung tercium seperti bau bangkai tikus', 'Whenever you sweat after exercise, your body odor smells like a rotting dead mouse'],
    ['Setiap kali kamu buang angin di ruangan ber-AC, bau kotoran basahnya bertahan selama 20 menit', 'Whenever you fart in an air-conditioned room, the wet-feces stench lingers for 20 minutes'],
  ],
  [
    4,
    ['Menelan satu sendok makan penuh minyak kelapa tengik yang sudah disimpan 3 tahun di botol kotor', 'Swallow a full tablespoon of rancid coconut oil stored for 3 years in a grime-coated bottle'],
    ['Memakan sepotong daging ayam mentah bagian dada yang sudah berlendir licin dan berbau asam', 'Chew and swallow a bite of raw chicken breast that has turned slimy and sour'],
  ],
  [
    4,
    ['Mengumpulkan sisa rambut dan ketombe dari sisir salon umum lalu menempelkannya ke wajahmu yang basah', 'Press collected hair and dandruff from a public salon brush onto your wet face'],
    ['Mengoleskan kotoran kuku jari kakimu sendiri ke atas roti tawar lalu menggigit bagian itu', 'Scrape grime from under your own toenails onto a slice of bread and take a bite'],
  ],
  [
    4,
    ['Selama sebulan, setiap kali bangun pagi mulutmu terasa penuh rasa pahit seperti empedu dan bau busuk', 'For a full month, you wake up every morning with bitter bile taste and rotting breath'],
    ['Selama sebulan, setiap kali kamu menelan ludah terasa ada gumpalan lendir kental yang tidak turun', 'For a full month, every swallow feels like a thick phlegm glob stuck halfway down'],
  ],
  [
    4,
    ['Memakai sepatu bot karet yang bagian dalamnya terisi genangan keringat dan lumpur sawah selama 4 jam', 'Wear rubber boots filled inside with muddy paddy water and sweat for 4 hours'],
    ['Memakai sarung tangan kulit tebal yang dalamnya lembap dan penuh jamur putih selama 3 jam', 'Wear thick leather gloves lined inside with damp white mildew for 3 hours'],
  ],
  [
    4,
    ['Menghirup bau mulut nenek-nenek yang giginya membusuk tepat dari jarak 5 sentimeter selama 30 detik', 'Inhale the breath of someone with rotting teeth from 2 inches away for 30 seconds'],
    ['Menghirup uap wadah kotoran kucing yang belum dibersihkan selama seminggu selama 30 detik', 'Inhale directly over a cat litter box uncleaned for a week for 30 seconds'],
  ],
  [
    4,
    ['Mengunyah tiga ekor lalat rumah utuh yang baru tertangkap bersama satu sendok madu kental', 'Chew three freshly caught whole houseflies mixed into a spoonful of thick honey'],
    ['Menelan satu ekor kecebong hidup bersama setengah gelas air kolam yang hijau keruh', 'Swallow one live tadpole along with half a glass of murky green pond water'],
  ],
  [
    5,
    ['Menelan satu sendok makan penuh campuran muntahan bayi yang masih hangat tapi harus dikumur dulu 3 detik', 'Swallow a tablespoon of warm sour baby vomit, but swish it for 3 seconds before swallowing'],
    ['Menelan satu sendok teh kotoran telinga kuning basah dari lima orang tapi harus dibersihkan langsung dari sendok dengan lidah', 'Swallow a teaspoon of wet yellow earwax from five people, but lick the spoon clean'],
  ],
  [
    5,
    ['Memakan satu potong telur seribu tahun campur pasta surströmming tapi harus dimakan di dalam mobil tertutup', 'Eat century egg with fermented herring paste, but inside a closed car with the AC off'],
    ['Meminum segelas penuh air rendaman ikan asin busuk campur cuka beras tapi tidak boleh muntah selama 10 menit', 'Drink rotten salted-fish brine with rice vinegar, but if you gag you must drink another sip'],
  ],
  [
    5,
    ['Memasukkan lidahmu ke dalam toples penuh kecoak madagaskar hidup dan membiarkannya merayap di mulut 10 detik', 'Hold live Madagascar hissing cockroaches inside your closed mouth for 10 seconds'],
    ['Mengunyah satu ekor tikus putih kecil rebus utuh termasuk tulang lunak dan isinya sampai habis', 'Chew and swallow an entire boiled baby mouse including soft bones and organs'],
  ],
  [
    5,
    ['Menggali septic tank rumah yang penuh tinja cair cokelat sampai sebatas betis selama 5 menit', 'Stand calf-deep inside an open septic tank full of liquid brown sewage for 5 minutes'],
    ['Mengoleskan kotoran sapi basah hangat ke seluruh dada dan punggungmu seperti lulur selama 15 menit', 'Smear warm, wet cow manure across your chest and back like body scrub for 15 minutes'],
  ],
  [
    5,
    ['Setiap kali kamu berkeringat, muncul cairan putih seperti nanah encer dari pori-pori dahi dan lehermu', 'Whenever you sweat, thin white pus-like fluid oozes from your forehead and neck pores'],
    ['Setiap kali kamu makan, keluar bau busuk dari tenggorokanmu yang membuat orang di sebelahmu langsung mual', 'Whenever you eat, rotting fumes rise from your throat making anyone beside you gag'],
  ],
  [
    5,
    ['Menggunakan benang gigi yang baru saja dipakai orang asing untuk membersihkan sela giginya yang berdarah', 'Floss your own teeth using dental floss a stranger just pulled from their bleeding gums'],
    ['Menghisap pembalut kain bersih yang ternyata baru dipakai orang asing untuk mengelap luka bernanah', 'Suck on a gauze pad a stranger just used to blot an oozing pus wound'],
  ],
  [
    5,
    ['Selama setahun penuh, kuku semua jari kakimu menghitam rapuh dan terus mengeluarkan cairan bau keju', 'For a full year, all your toenails turn black, crumbly, and ooze cheesy-smelling fluid'],
    ['Selama setahun penuh, kulit di belakang kedua telingamu terus pecah-pecah basah dan berkerak kuning', 'For a full year, the skin behind both ears stays cracked, weeping, and yellow-crusted'],
  ],
  [
    5,
    ['Meminum segelas penuh darah babi mentah kental yang sudah dicampur bawang putih parut', 'Drink a full glass of thick raw pig blood mixed with grated raw garlic'],
    ['Memakan satu piring kecil usus ayam mentah yang belum dibersihkan bagian dalamnya', 'Eat a small plate of raw chicken intestines that were never rinsed inside'],
  ],
  [
    5,
    ['Menjilat lidah anjing peliharaan tepat setelah ia selesai menjilat pantat dan kotorannya sendiri', 'Let a dog lick inside your mouth right after it licked its own rear and poop'],
    ['Menghirup dan menjilat cairan air liur kental yang menetes dari mulut anjing bulldog selama 10 detik', 'Lick a strand of thick drool hanging from a bulldog’s jowls for 10 seconds'],
  ],
  [
    5,
    ['Membenamkan seluruh wajahmu ke dalam ember penuh sampah basah dapur yang sudah berfermentasi 5 hari', 'Press your entire face into a bucket of 5-day-fermented wet kitchen garbage for 10 seconds'],
    ['Mandi menggunakan air bekas cucian jeroan sapi di rumah potong hewan tanpa dibilas air bersih', 'Wash your whole body with slaughterhouse tripe-rinse water without rinsing afterward'],
  ],
  [
    5,
    ['Memakan satu sendok makan penuh belatung putih gemuk yang baru diambil dari bangkai ayam', 'Eat a full tablespoon of fat white maggots scooped straight off a rotting chicken'],
    ['Menelan tiga ekor lintah hidup yang baru saja kenyang mengisap darah hewan ternak', 'Swallow three live leeches swollen with fresh livestock blood'],
  ],
  [
    5,
    ['Setiap hari seumur hidup, kamu harus mengoleskan ludahmu sendiri ke seluruh wajah sebagai pelembap pagi', 'Every day for life, you must smear your own saliva over your whole face as morning lotion'],
    ['Setiap hari seumur hidup, kamu harus berkumur memakai air seni pagimu sendiri selama 15 detik', 'Every day for life, you must gargle your own morning urine for 15 seconds'],
  ],
  [
    5,
    ['Mengeluarkan dan memakan gumpalan tonsil stone (batu amandel) berbau busuk dari tenggorokan orang asing', 'Pop a foul-smelling tonsil stone out of a stranger’s throat and swallow it'],
    ['Memecahkan bisul matang di pantat orang asing dengan gigimu sendiri lalu langsung meludahkannya', 'Bite open a ripe boil on a stranger’s buttock and immediately spit out the pus'],
  ],
  [
    5,
    ['Tidur semalaman di dalam kontainer sampah pasar tradisional yang penuh sisa sayur busuk dan air lindi', 'Sleep all night inside a wet-market dumpster full of rotting veggies and trash leachate'],
    ['Tidur semalaman dengan kedua kaki terendam dalam bak berisi lumpur got hitam sampai mata kaki', 'Sleep all night with both feet submerged to the ankles in a tub of black sewer mud'],
  ],
  [
    5,
    ['Setiap kali kamu buang air besar, sebagian kotoran encer selalu menempel di rambut kakimu tanpa tisu', 'Every time you poop, watery stool splashes onto your leg hair and you have no tissue'],
    ['Setiap kali kamu buang air kecil, sisa urin selalu menetes membasahi celana dalam dan celana luarmu', 'Every time you pee, warm urine dribbles out soaking your underwear and outer pants'],
  ],
  [
    5,
    ['Meminum satu gelas air liur yang dikumpulkan dari lima temanmu yang baru selesai makan durian', 'Drink a glass of saliva collected from five friends right after they ate durian'],
    ['Memakan satu mangkuk bubur yang diaduk memakai jari kaki temanmu yang baru pulang lari maraton', 'Eat a bowl of porridge stirred with your friend’s bare toes right after a marathon'],
  ],
  [
    5,
    ['Menjilat lantai keramik di sekitar urinoir toilet terminal bus yang basah dan berbau amonia keras', 'Lick the wet, ammonia-reeking tile floor right beneath a bus-terminal urinal'],
    ['Menghirup dan menelan satu tegukan air genangan kuning dari lubang pembuangan kamar mandi umum', 'Swallow one gulp of yellow puddle water from a public restroom floor drain'],
  ],
  [
    5,
    ['Selama 6 bulan, seluruh kukumu terlepas satu per satu meninggalkan daging merah basah yang lengket', 'For 6 months, all your fingernails fall off one by one leaving sticky, weeping red nail beds'],
    ['Selama 6 bulan, kulit telapak tanganmu terus mengelupas berair dan mengeluarkan bau amis menyengat', 'For 6 months, your palms peel weeping wet skin that gives off a sharp fishy stench'],
  ],
  [
    5,
    ['Memakai tampon atau pembalut bekas pakai yang ditemukan di tempat sampah umum sebagai kompres dahimu', 'Press a used pad pulled from a public restroom bin onto your forehead for 5 minutes'],
    ['Mengelap seluruh bibir dan pipimu dengan celana dalam kotor yang tergeletak di lantai kamar mandi hotel', 'Wipe your lips and cheeks with dirty underwear found on a hotel bathroom floor'],
  ],
  [
    5,
    ['Mengunyah tiga ekor kecoak rumah mentah yang sudah dipatahkan kakinya sampai menjadi bubur di mulut', 'Chew three raw house cockroaches with legs snapped off until they turn to paste in your mouth'],
    ['Menelan segelas jus blender berisi sepuluh cacing tanah hidup dan dua sendok makan minyak ikan', 'Drink a blended glass of ten live earthworms mixed with two spoons of cod liver oil'],
  ],
];

export const gunGooeyPart2 = packSimple('gtyh-goo', ['gooey', 'extreme'], rows, 71);
