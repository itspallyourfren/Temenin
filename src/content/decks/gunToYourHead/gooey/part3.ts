import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // 136..200 Brand-new gooey cards (Part 3: 65 cards)
  [
    2,
    ['Menyentuh lantai keramik bawah meja kantin yang penuh saus tumpah dan nasi lengket tapi tidak boleh cuci tangan 1 jam', 'Press your bare hand onto a sticky cafeteria floor with wet rice, but no washing for 1 hour'],
    ['Menyentuh bagian dalam tutup magic jar penuh air basi dan kerak kuning sekaligus menjilat jarimu sekali', 'Wipe the stale yellow-crusted rice-cooker lid bare-handed while licking one finger afterward'],
  ],
  [
    2,
    ['Memakai kaus kaki yang terkena tetesan air AC berlumut selama 3 jam tapi harus tetap memakai sepatu tertutup', 'Wear socks soaked in slimy AC drip water for 3 hours, but keep closed sneakers on the whole time'],
    ['Memakai jam tangan tali karet milik orang asing penuh daki putih basah selama 3 jam jika ingin hadiahmu aman', 'Wear a stranger’s wet grime-lined rubber watchband for 3 hours unless you lick it clean first'],
  ],
  [
    2,
    ['Mengunyah kentang goreng dingin lembek dari dasar tempat sampah kertas tapi harus menelan minyaknya juga', 'Chew a soggy cold fry from a paper trash bin, but swallow every drop of grease in it'],
    ['Meminum seteguk kopi susu sisa kemarin yang sudah menggumpal putih tapi tidak boleh berkumur setelahnya', 'Take a gulp of yesterday’s curdled iced latte, but you cannot rinse your mouth afterward'],
  ],
  [
    2,
    ['Membiarkan seekor bekicot kecil merayap di pipimu tapi jejak lendirnya harus dibiarkan kering selama 2 jam', 'Let a garden snail crawl across your cheek, but leave its dried slime trail on for 2 hours'],
    ['Membiarkan dua ekor ulat daun hijau merayap di lehermu selama 1 menit tapi kedua tanganmu harus diikat ke belakang', 'Let two green caterpillars crawl on your neck for 1 minute while your hands stay behind your back'],
  ],
  [
    2,
    ['Mengeringkan kedua tanganmu dengan celana jins teman yang basah air got tapi setelah itu harus makan roti pakai tangan', 'Dry your hands on your friend’s gutter-wet jeans, but then eat a sandwich with bare hands'],
    ['Mengelap kacamata bacamu dengan ujung baju orang asing yang bau keringat sekaligus menghirup baunya dalam-dalam', 'Wipe your glasses with a stranger’s sweaty shirt hem while inhaling deeply right beside them'],
  ],
  [
    2,
    ['Menginjak buah tomat busuk yang pecah menyemprotkan air asam ke pergelangan kakimu tanpa alas', 'Step barefoot onto a rotting tomato that squirts sour juice up your ankle'],
    ['Menginjak ampas kopi basah berjamur putih di dapur dengan telapak kaki telanjang', 'Step barefoot onto wet, white-molded coffee grounds spilled on the kitchen floor'],
  ],
  [
    3,
    ['Setiap kali kamu minum air dingin, lidahmu selalu terasa seperti dilapisi minyak goreng tebal yang licin', 'Whenever you drink cold water, your tongue feels coated in thick, slippery cooking oil'],
    ['Setiap kali kamu mengunyah roti, gigimu selalu berderit seperti mengunyah pasir halus yang basah', 'Whenever you chew bread, your teeth grit as if chewing wet, fine sand'],
  ],
  [
    3,
    ['Memakan satu sendok acar timun yang airnya berlendir dan berbuih putih tapi tidak boleh minum selama 20 menit', 'Eat a spoon of slimy, foamy pickled cucumber, but you cannot drink water for 20 minutes'],
    ['Memakan tiga potong semangka lembek yang sudah terfermentasi asam tapi harus dihabiskan termasuk bijinya', 'Eat three cubes of sour fermented watermelon, but you must chew and swallow the seeds too'],
  ],
  [
    3,
    ['Membersihkan saringan mesin cuci yang penuh lendir hitam dan rambut basah pakai jari tapi harus tanpa sabun setelahnya', 'Scoop black slime and wet hair from a washer trap bare-handed, but rinse with plain water only'],
    ['Membersihkan bawah rak piring penuh air bau apek dan kecoak kecil sekaligus menaruh piring bersihmu di atasnya', 'Wipe a stagnant, roach-filled dish-rack tray bare-handed while stacking your clean plates there'],
  ],
  [
    3,
    ['Memakai helm proyek yang busanya hitam berminyak keringat pekerja lain selama 2 jam tapi rambutmu baru dikeramas', 'Wear a grease-stained worker’s hard hat for 2 hours, but right after freshly washing your hair'],
    ['Memakai sarung tangan tinju umum di gym yang lembap bau asam selama 1 jam jika ingin sesi latihanmu dihitung', 'Wear damp, sour-smelling shared gym boxing gloves for 1 hour, but you cannot wrap your hands'],
  ],
  [
    3,
    ['Membiarkan seekor nyamuk besar mengisap darah di kelopak matamu sampai kenyang sebelum ditepuk', 'Let a mosquito suck blood from your upper eyelid until full before swatting it'],
    ['Membiarkan lalat hijau hinggap dan berjalan di atas bibir bawahmu selama 20 detik tanpa digerakkan', 'Let a green blowfly land and walk across your lower lip for 20 seconds untouched'],
  ],
  [
    3,
    ['Setiap kali kamu masuk ke ruangan ber-AC, hidungmu langsung mengeluarkan bau anyir darah segar', 'Whenever you enter an air-conditioned room, your nose gives off a sharp metallic blood smell'],
    ['Setiap kali kamu melepas jaket, uap keringat berbau cuka basi langsung menyebar ke seluruh meja', 'Whenever you take off your jacket, sour vinegar sweat fumes spread across the whole table'],
  ],
  [
    3,
    ['Meminum setengah gelas air rebusan mi instan yang mengental berlendir semalaman tapi harus dihabiskan tanpa berhenti', 'Drink half a glass of overnight slimy noodle water, but finish it without pausing to breathe'],
    ['Memakan dua sendok makan mentega putih tengik tapi tidak boleh minum air hangat selama 1 jam', 'Eat two tablespoons of rancid shortening, but no warm drink is allowed to melt it for 1 hour'],
  ],
  [
    3,
    ['Mengorek kotoran hitam di sela kuku jempol kakimu lalu menciumnya selama 10 detik tapi hidungmu harus menempel', 'Dig black grime from under your big toenail and sniff it for 10 seconds, but touch your nose'],
    ['Menggosok daki basah di belakang telinga sampai menggumpal lalu menjepitnya dengan bibir selama 15 detik', 'Rub gray dead-skin grime from behind your ear, but hold the clump between your lips for 15 seconds'],
  ],
  [
    3,
    ['Memegang tali pegangan bus kota yang lengket basah oleh keringat penumpang lain selama 45 menit', 'Grip a sticky, sweat-dampened city bus strap for 45 minutes without letting go'],
    ['Menempelkan pipimu ke kaca jendela bus antar kota yang berminyak oleh bekas kepala banyak orang', 'Rest your cheek against a greasy bus window smeared with dozens of strangers’ hair oil for 45 minutes'],
  ],
  [
    3,
    ['Setiap kali kamu mencuci tangan, bau sabunnya bercampur dengan bau amis ikan mentah di kulitmu', 'Whenever you wash your hands, the soap scent mixes with raw fishy odor on your skin'],
    ['Setiap kali kamu menyisir rambut, puluhan serpihan ketombe berminyak jatuh ke bahu dan piring makanmu', 'Whenever you comb your hair, greasy dandruff flakes rain onto your shoulders and food plate'],
  ],
  [
    3,
    ['Memakan kerupuk udang yang sudah melempem lembap karena terkena uap kamar mandi selama seminggu', 'Eat a soggy shrimp cracker left damp in a steamy bathroom for a full week'],
    ['Meminum susu kedelai hangat yang sudah pecah menggumpal seperti tahu hancur berbau asam', 'Drink warm soy milk that has curdled into sour, watery white clumps'],
  ],
  [
    3,
    ['Memungut puntung rokok basah dari asbak penuh air hujan dengan jari telanjang selama 1 menit', 'Hold a soggy cigarette butt pulled from a rainwater-filled ashtray in your bare hand for 1 minute'],
    ['Mengelap meja taman yang penuh kotoran merpati kering dengan telapak tangan lalu menepuk celanamu', 'Brush dried pigeon droppings off a park bench with your bare palm and wipe it on your pants'],
  ],
  [
    3,
    ['Memakai handuk tangan toilet kantor yang sudah basah dingin dan abu-abu oleh ratusan pengguna', 'Dry your face with a cold, gray, soaking-wet shared cloth hand towel in an office bathroom'],
    ['Menggunakan sisir saku plastik milik kakek asing yang giginya penuh minyak rambut dan ketombe', 'Comb your eyebrows and bangs with an old stranger’s greasy, dandruff-packed pocket comb'],
  ],
  [
    3,
    ['Selama satu bulan, setiap kali kamu tertawa terbahak, air matamu keluar kental seperti minyak goreng', 'For one month, whenever you laugh hard, your tears come out thick like cooking oil'],
    ['Selama satu bulan, setiap kali kamu menguap, telingamu berbunyi basah seperti penuh cairan kental', 'For one month, whenever you yawn, your ears squelch loudly as if packed with thick fluid'],
  ],
  [
    3,
    ['Memasukkan jari ke dalam botol saus restoran yang keraknya menghitam dan menjilat saus di jarimu', 'Dip your finger into a crusted, blackened restaurant ketchup bottle cap and lick it clean'],
    ['Memakan satu sendok acar bawang merah yang permukaannya sudah ditumbuhi lapisan ragi putih', 'Eat a spoonful of pickled shallots topped with a fuzzy white yeast film'],
  ],
  [
    3,
    ['Membiarkan lima ekor rayap putih lembek merayap di atas pergelangan tanganmu selama 30 detik', 'Let five soft, pale termites crawl across your bare wrist for 30 seconds'],
    ['Membiarkan seekor kumbang kotoran kecil merayap di punggung jarimu selama 30 detik penuh', 'Let a small dung beetle crawl across the back of your fingers for 30 full seconds'],
  ],
  [
    3,
    ['Menginjak genangan air cucian ikan di lantai pasar basah dengan sandal jepit putus satu langkah penuh', 'Step ankle-deep into fishy market runoff water after your flip-flop snaps mid-stride'],
    ['Duduk di bangku plastik warung tenda yang basah oleh kuah soto tumpah bercampur debu jalanan', 'Sit on a plastic street-stall stool wet with spilled soup broth and street grime for 20 minutes'],
  ],
  [
    4,
    ['Mengumpulkan air liur temanmu di sendok makan setelah ia makan pedas tapi kamu harus meminumnya hangat-hangat', 'Collect a spoon of your friend’s saliva after spicy food, but swallow it while it is still warm'],
    ['Menjilat keringat asin di punggung baju temanmu setelah ia bersepeda 2 jam tapi tidak boleh meludah setelahnya', 'Lick salty sweat off your friend’s bike jersey after a 2-hour ride, but no spitting afterward'],
  ],
  [
    4,
    ['Memakan sepotong hati ayam mentah dingin yang licin dan bau amis darah tapi harus dikunyah 15 detik dulu', 'Chew a cold, slippery raw chicken liver for 15 seconds, but swallow every drop of blood too'],
    ['Meminum segelas penuh air rendaman ceker ayam mentah yang keruh tapi harus diminum pakai sedotan pelan-pelan', 'Drink a glass of cloudy raw chicken-foot water, but sip it slowly through a thin straw'],
  ],
  [
    4,
    ['Mengunyah satu ekor jangkrik hidup dari kebun sampai mati di mulutmu tapi tidak boleh minum air 15 menit', 'Chew one live garden cricket until it stops moving, but drink zero water for 15 minutes'],
    ['Menelan dua ekor keong kecil mentah tanpa dikunyah tapi cangkang pecahnya masih menempel sedikit', 'Swallow two small raw snails without chewing while feeling tiny shell grit slide down'],
  ],
  [
    4,
    ['Membersihkan saringan got dapur restoran yang penuh gumpalan lemak busuk dan tulang ikan dengan tangan', 'Scoop rotting grease clumps and fish bones out of a restaurant floor drain bare-handed'],
    ['Mengeluarkan popok bayi penuh tinja cair yang tersangkut di saluran kloset dengan tangan kosong', 'Pull a soggy, poop-filled diaper clogging a toilet drain out with your bare hands'],
  ],
  [
    4,
    ['Mengoleskan kotoran kuku jari tanganmu ke sepotong keju lalu memakannya sambil ditonton teman', 'Scrape grime from under your fingernails onto a cheese cube and eat it while friends watch'],
    ['Menjilat bersih telapak kakimu sendiri dari tumit sampai sela jari setelah berjalan tanpa sandal di rumah', 'Lick your own bare sole from heel to between the toes after walking barefoot indoors all day'],
  ],
  [
    4,
    ['Memakai gigi palsu milik orang asing yang masih basah air liurnya selama 10 menit tapi harus mengunyah roti juga', 'Wear a stranger’s wet, saliva-coated dentures for 10 minutes while chewing a slice of bread'],
    ['Menggunakan pelindung mulut tinju bekas orang asing yang bau asam selama 10 menit tapi harus bernapas lewat mulut', 'Wear a stranger’s sour-smelling sports mouthguard for 10 minutes while breathing through your mouth'],
  ],
  [
    4,
    ['Setiap kali kamu minum kopi hangat, langsung muncul lendir kental di tenggorokan yang harus diludahkan', 'Whenever you drink hot coffee, thick phlegm coats your throat that you must spit out'],
    ['Setiap kali kamu makan gorengan, jerawat bernanah baru langsung muncul di dagumu keesokan paginya', 'Whenever you eat fried food, a new pus-filled pimple erupts on your chin the next morning'],
  ],
  [
    4,
    ['Memakan satu mangkuk bubur ayam yang di dasarnya ternyata ada seekor cicak kecil mati terendam', 'Finish a bowl of chicken porridge after spotting a small dead gecko soaked at the bottom'],
    ['Meminum habis segelas jus alpukat setelah merasakan potongan kecoak renyah di sedotanmu', 'Finish an avocado shake after sucking a crunchy piece of cockroach up through your straw'],
  ],
  [
    4,
    ['Memasukkan kedua kaki telanjangmu ke dalam baskom penuh lendir lidah buaya campur tepung basi selama 5 menit', 'Soak both bare feet in a basin of slimy aloe gel mixed with sour flour paste for 5 minutes'],
    ['Membenamkan kedua tanganmu ke dalam ember penuh cacing sutra hidup berbau lumpur selama 3 menit', 'Submerge both bare hands in a bucket of live, mud-smelling tubifex worms for 3 minutes'],
  ],
  [
    4,
    ['Mengorek lubang pembuangan urinoir pria yang tersumbat puntung rokok dan lendir kuning pakai jari telanjang', 'Clear cigarette butts and yellow slime out of a clogged urinal drain with bare fingers'],
    ['Mengelap lantai toilet umum yang basah oleh tumpahan air kencing dengan kaus kakimu lalu memakainya pulang', 'Wipe up urine on a public restroom floor with your sock and wear it home'],
  ],
  [
    4,
    ['Selama tiga bulan, ketiak kirimu terus mengeluarkan keringat lengket berwarna kekuningan yang menodai baju', 'For three months, your left armpit oozes sticky yellow sweat that stains every shirt'],
    ['Selama tiga bulan, sela-sela jarimu terus gatal berair dan berbau asam seperti adonan roti basi', 'For three months, the skin between your fingers stays weeping wet and smells like sour dough'],
  ],
  [
    4,
    ['Memakai handuk mandi yang baru dipakai orang asing untuk mengeringkan selangkangan dan kakinya', 'Dry your face with a bath towel a stranger just used on their groin and feet'],
    ['Mengisap ujung sedotan plastik yang baru saja dipakai orang asing untuk minum jus kental', 'Drink a thick smoothie through a plastic straw a stranger just finished using'],
  ],
  [
    4,
    ['Menghirup aroma ketiak basah penumpang bus yang berdiri tepat di atasmu selama 20 menit perjalanan', 'Breathe directly into the wet armpit of a standing bus passenger for a 20-minute ride'],
    ['Menghirup bau kaki tanpa kaus dari sepatu pantofel lembap yang dilepas tepat di samping wajahmu', 'Inhale the bare-foot stench from a damp dress shoe placed right beside your face for 2 minutes'],
  ],
  [
    4,
    ['Menelan satu sendok makan minyak goreng hitam bekas menggoreng ikan asin selama sebulan', 'Swallow a tablespoon of black oil used to fry salted fish for an entire month'],
    ['Memakan dua potong daging kornet kaleng yang kalengnya sudah penyok berkarat dan berbau asam', 'Eat two bites of canned corned beef from a rusted, bloated can that smells sour'],
  ],
  [
    4,
    ['Membiarkan luka lecet di lututmu berair lengket menempel pada celana kain selama 3 hari tanpa plester', 'Let a weeping knee scrape stick to your pants fabric for 3 days with no bandage'],
    ['Membiarkan lecet di tumitmu pecah mengeluarkan cairan bening yang membasahi sepatumu seharian', 'Walk all day with a burst heel blister oozing clear fluid into your soaked shoe'],
  ],
  [
    4,
    ['Setiap kali kamu berkeringat di wajah, rasanya perih asin dan meninggalkan kerak garam putih di pipi', 'Whenever your face sweats, it stings sharply and dries into crusty white salt streaks'],
    ['Setiap kali kamu buang air besar, tinjamu selalu mengambang berminyak dan bau busuknya bertahan 30 menit', 'Whenever you poop, oily stool floats and the rotten stench lingers for 30 minutes'],
  ],
  [
    4,
    ['Mengunyah tiga butir kacang tanah yang ternyata di dalamnya penuh bubuk hitam kotoran kutu beras', 'Chew three peanuts whose insides are packed with black weevil-poop powder'],
    ['Meminum seteguk besar air galon yang di dalamnya sudah tumbuh gumpalan lumut cokelat melayang', 'Take a big gulp from a water jug with brown algae clumps floating inside'],
  ],
  [
    5,
    ['Menelan satu sendok makan penuh ingus hijau kental orang flu berat tapi harus ditahan di lidah 5 detik dulu', 'Swallow a tablespoon of thick green snot from someone with flu, but hold it on your tongue 5 seconds'],
    ['Meminum satu seloki penuh keringat perasan baju olahraga tapi harus dihabiskan sekaligus tanpa menutup hidung', 'Drink a shot glass of wrung-out workout sweat, but swallow it all without pinching your nose'],
  ],
  [
    5,
    ['Memakan satu potong daging kambing mentah yang sudah dihinggapi belatung kecil selama 24 jam', 'Chew and swallow a bite of raw goat meat that has had small maggots on it for 24 hours'],
    ['Meminum setengah gelas darah ayam mentah hangat yang baru saja ditampung dari rumah potong', 'Drink half a glass of warm raw chicken blood fresh from a slaughterhouse'],
  ],
  [
    5,
    ['Menahan lima ekor kecoak got hidup di mulut tertutupmu selama 15 detik tapi jika ada yang tergigit harus ditelan', 'Hold five live sewer cockroaches in your closed mouth for 15 seconds; if you bite one, swallow it'],
    ['Mengunyah satu ekor lipan tanah rebus sepanjang kelingking tapi harus tanpa bumbu atau saus apa pun', 'Chew and swallow one boiled pinky-sized soil centipede, but with zero seasoning or water'],
  ],
  [
    5,
    ['Membersihkan saluran WC umum yang penuh tinja menyumbat sampai siku dengan tangan kosong tanpa sarung', 'Reach elbow-deep into a poop-clogged public toilet drain bare-handed to clear it'],
    ['Mandi dengan air keruh dari bak penampungan sampah basah yang penuh ulat dan sisa sayur busuk', 'Pour a bucket of maggot-filled, rotting vegetable trash water over your head like a shower'],
  ],
  [
    5,
    ['Setiap kali kamu membuka mulut untuk berbicara, bau daging membusuk selalu tercium oleh lawan bicaramu', 'Every time you open your mouth to speak, rotting-meat breath hits whoever you talk to'],
    ['Setiap kali kamu duduk lama, kulit punggungmu mengeluarkan keringat berbau amonia tajam yang menembus baju', 'Every time you sit for long, your back sweats sharp ammonia fumes straight through your shirt'],
  ],
  [
    5,
    ['Mengunyah sikat gigi berbulu hitam berjamur dari terminal bus selama 30 detik tapi dilarang berkumur setelahnya', 'Brush with a black-molded bus-terminal toothbrush for 30 seconds, but no rinsing afterward'],
    ['Menggunakan handuk basah penuh bercak darah kering orang asing untuk mengelap wajahmu tapi harus dipakai ke mata juga', 'Wipe your sweaty face with a stranger’s blood-stained damp towel, but wipe your eyelids too'],
  ],
  [
    5,
    ['Selama setahun penuh, setiap minggu tumbuh satu bisul bernanah sebesar ibu jari di area leher atau punggung', 'For a full year, a thumb-sized pus boil erupts on your neck or back every single week'],
    ['Selama setahun penuh, lubang hidungmu selalu berkerak darah dan lendir kuning bau setiap bangun pagi', 'For a full year, your nostrils wake up crusted with dried blood and smelly yellow mucus daily'],
  ],
  [
    5,
    ['Menjilat bersih piring bekas makanan anjing yang sudah dijilati oleh tiga anjing jalanan berbeda', 'Lick a dog food bowl clean right after three stray dogs finished licking it'],
    ['Memakan satu sendok makan penuh makanan kaleng kucing yang sudah dijemur matahari selama 4 jam', 'Eat a full tablespoon of canned cat food left baking in the sun for 4 hours'],
  ],
  [
    5,
    ['Memasukkan tangan telanjang ke dalam bangkai ikan paus busuk yang perutnya penuh gas dan lemak cair', 'Plunge your bare arm into a rotting whale carcass full of gas and liquefied blubber'],
    ['Berendam sampai leher di kolam penampungan limbah tahu yang berbau muntahan asam selama 3 menit', 'Submerge up to your neck in a sour, vomit-smelling tofu-waste vat for 3 minutes'],
  ],
  [
    5,
    ['Mengumpulkan nanah dari sepuluh jerawat pecah ke atas sendok lalu menjilatnya habis sekali tarikan', 'Collect pus from ten popped pimples onto a spoon and lick it all off in one swipe'],
    ['Memakan gumpalan kerak kulit kepala berdarah yang dikorek dari luka garukan kepala temanmu', 'Eat a bloody scalp scab picked straight off your friend’s scratched head wound'],
  ],
  [
    5,
    ['Setiap kali kamu menelan makanan, separuhnya terasa kembali naik ke kerongkongan dengan rasa asam muntah', 'Every time you swallow food, half of it surges back up your throat tasting like sour vomit'],
    ['Setiap kali kamu tidur nyenyak, air liur berbau busuk selalu mengalir membasahi bantal dan pipimu', 'Every time you sleep deeply, foul-smelling drool pools across your pillow and cheek'],
  ],
  [
    5,
    ['Meminum segelas air bekas cucian daging sapi mentah yang sudah menginap semalaman di suhu ruangan', 'Drink a glass of raw beef-rinse water left sitting at room temperature overnight'],
    ['Memakan satu potong otak sapi mentah dingin yang teksturnya lembek seperti tahu berlendir', 'Eat a bite of cold raw cow brain with the soft texture of slimy tofu'],
  ],
  [
    5,
    ['Membiarkan dua puluh ekor belatung merayap di dalam lubang telingamu yang tertutup kapas selama 1 menit', 'Let twenty maggots squirm inside your outer ear canal plugged with cotton for 1 minute'],
    ['Membiarkan seekor lintah besar menempel di langit-langit mulutmu selama 20 detik sebelum dilepas', 'Let a large leech latch onto the roof of your mouth for 20 seconds before pulling it off'],
  ],
  [
    5,
    ['Menggunakan kloset duduk umum yang dudukan plastiknya masih hangat dan basah oleh cipratan tinja encer', 'Sit bare-skinned on a public toilet seat still warm and wet with diarrhea splatters'],
    ['Mengorek lubang got pasar daging yang penuh darah beku dan bulu ayam busuk dengan tangan telanjang', 'Scoop clotted blood and rotting chicken feathers out of a meat-market drain bare-handed'],
  ],
  [
    5,
    ['Selama 6 bulan, sela-sela jari kakimu membusuk basah mengeluarkan cairan bening bau setiap hari', 'For 6 months, the skin between your toes stays raw, wet, and oozing smelly fluid daily'],
    ['Selama 6 bulan, ketiakmu terus mengeluarkan keringat berlendir putih yang menggumpal seperti keju basah', 'For 6 months, your armpits ooze sticky white sweat that clumps like wet cottage cheese'],
  ],
  [
    5,
    ['Menukar sikat gigimu dengan sikat gigi teman sekamarmu secara diam-diam dan memakainya selama sebulan penuh', 'Swap toothbrushes with your roommate and brush with their wet bristles for a full month'],
    ['Memakai celana dalam yang sama tanpa dicuci selama 3 minggu berturut-turut di iklim tropis lembap', 'Wear the exact same unwashed underwear for 3 straight weeks in humid tropical heat'],
  ],
  [
    5,
    ['Menghirup uap dari botol berisi campuran urin basi, terasi busuk, dan susu kadaluwarsa selama 1 menit', 'Inhale directly from a bottle of stale urine, rotting shrimp paste, and curdled milk for 1 minute'],
    ['Menjilat permukaan tutup tempat sampah restoran cepat saji yang penuh saus basi lengket selama 10 detik', 'Lick the sticky, spoiled-sauce-coated flap of a fast-food trash bin for 10 seconds'],
  ],
  [
    5,
    ['Memakan satu butir telur bebek mentah yang ternyata sudah berisi embrio setengah jadi berbulu halus', 'Eat a raw duck egg after cracking it open to find a half-formed feathered embryo'],
    ['Meminum segelas penuh air rebusan kepala ikan busuk yang sudah didinginkan dan berlendir', 'Drink a full glass of chilled, slimy water boiled with rotting fish heads'],
  ],
  [
    5,
    ['Setiap kali kamu berkeringat dingin, muncul bercak hitam lengket berbau tanah di lipatan siku dan lututmu', 'Whenever you break a cold sweat, sticky black dirt-smelling slime forms in your elbow creases'],
    ['Setiap kali kamu batuk keras, keluar gumpalan dahak berdarah yang terasa hangat dan asin di lidah', 'Whenever you cough hard, warm salty clumps of bloody phlegm land right on your tongue'],
  ],
  [
    5,
    ['Menjilat bekas ludah kental seseorang di trotoar panas jalanan tapi harus satu jilatan panjang penuh', 'Lick a fresh glob of thick spit off a hot city sidewalk, but in one full slow swipe'],
    ['Menelan satu sendok teh kotoran hidung kering dari kolong meja sekolah tapi harus dikunyah dulu sampai lembut', 'Swallow a teaspoon of dried boogers from under a school desk, but chew them soft first'],
  ],
  [
    5,
    ['Berjalan tanpa alas kaki selama 10 menit di lantai kamar potong ayam yang penuh darah licin dan kotoran', 'Walk barefoot for 10 minutes across a chicken slaughterhouse floor slick with blood and droppings'],
    ['Merendam kedua tanganmu sampai siku di dalam drum penuh sisa kuah soto basi berulat selama 3 menit', 'Plunge both arms elbow-deep into a drum of maggot-filled spoiled soup scraps for 3 minutes'],
  ],
  [
    5,
    ['Selama sisa hidupmu, setiap kali mencium bau masakan digoreng, mulutmu langsung mengeluarkan air liur hijau', 'For the rest of your life, smelling fried food makes your mouth flood with green saliva'],
    ['Selama sisa hidupmu, setiap kali kamu kepanasan, telingamu selalu meneteskan cairan lilin kuning encer', 'For the rest of your life, getting hot makes warm liquid yellow earwax drip from your ears'],
  ],
  [
    5,
    ['Mengunyah tiga ekor ulat bambu mentah yang masih hidup sampai pecah cairan putihnya di lidahmu', 'Chew three live raw bamboo worms until their white guts burst across your tongue'],
    ['Menelan segelas jus blender berisi kulit udang mentah, terasi busuk, dan susu asam menggumpal', 'Drink a blended glass of raw shrimp shells, rotting shrimp paste, and chunky sour milk'],
  ],
  [
    5,
    ['Mengelap luka terbuka di tanganmu dengan kain pel basah dari toilet umum yang penuh bakteri', 'Press a wet public-restroom mop head directly onto an open bleeding cut on your hand'],
    ['Menempelkan plester bekas luka bernanah milik orang asing ke atas luka gores segar di jarimu', 'Stick a stranger’s used, pus-stained bandage onto a fresh bleeding cut on your finger'],
  ],
  [
    5,
    ['Meminum segelas air keruh dari genangan air di bawah tempat sampah pasar ikan tanpa disaring', 'Drink a full glass of murky runoff puddle water scooped from beneath a fish-market dumpster'],
    ['Memakan satu sendok makan penuh lemak dingin dan sisa daging busuk dari saringan bak cuci piring restoran', 'Eat a full tablespoon of cold grease and rotting food scraps from a restaurant sink strainer'],
  ],
];

export const gunGooeyPart3 = packSimple('gtyh-goo', ['gooey', 'extreme'], rows, 136);
