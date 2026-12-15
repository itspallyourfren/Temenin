import { packSimple, type SimpleGunRow } from '../pack';

const rows: SimpleGunRow[] = [
  // 1..45 Audited & reworked existing cards
  [
    2,
    ['Minum satu gelas penuh air bekas cucian piring berminyak yang masih hangat tapi tidak boleh berkumur 1 jam', 'Drink a full glass of lukewarm greasy dishwater, but you cannot rinse your mouth for 1 hour'],
    ['Minum satu gelas kuah bakso basi 3 hari yang berlendir tipis sekaligus menelan ampasnya', 'Drink a glass of 3-day-old slimy noodle broth while swallowing all the bottom sediment'],
  ],
  [
    2,
    ['Menginjak kecoak hidup dengan telapak kaki telanjang tapi tidak boleh mencucinya selama 30 menit', 'Step on a live cockroach barefoot, but you cannot wash your foot for 30 minutes'],
    ['Menggenggam segenggam cacing tanah licin yang menggeliat selama 2 menit penuh tanpa mengelap tangan setelahnya', 'Hold a handful of slimy earthworms for 2 minutes, but you cannot wipe your hands afterward'],
  ],
  [
    3,
    ['Mengunyah satu sendok pasta gigi mint campur bawang putih mentah tapi harus ditelan habis', 'Chew a spoonful of mint toothpaste with raw garlic, but you must swallow every bit'],
    ['Mengunyah kulit pisang busuk yang sudah menghitam dan berair selama 20 detik tapi tidak boleh meludah', 'Chew a blackened rotting banana peel for 20 seconds, but you cannot spit it out'],
  ],
  [
    3,
    ['Memakai kaus kaki basah bekas orang asing seharian penuh tapi sepatumu juga tidak boleh dilepas', 'Wear a stranger’s wet socks all day, but you cannot take your shoes off until midnight'],
    ['Memakai kaus bau keringat basi dari kemarin ke acara resepsi pernikahan tapi harus sering berpelukan', 'Wear yesterday’s sweat-soaked shirt to a wedding, but you must hug at least ten guests'],
  ],
  [
    3,
    ['Menjilat pegangan tiang KRL yang lengket di jam sibuk tapi tidak boleh minum air selama 1 jam', 'Lick a sticky rush-hour subway handrail, but you cannot drink water for 1 full hour'],
    ['Menjilat sol sepatumu sendiri setelah berjalan melewati becekan pasar ikan sekaligus mengunyah sisa lumpurnya', 'Lick your own shoe sole after walking a wet fish market while chewing any grit stuck on it'],
  ],
  [
    3,
    ['Mengorek saluran wastafel dapur yang tersumbat rambut dan lemak dengan tangan kosong tapi dilarang pakai sabun 1 jam', 'Unclog a sink drain full of hair and grease bare-handed, but no soap is allowed for 1 hour'],
    ['Membersihkan dasar tempat sampah berulat dan berair tanpa sarung tangan sekaligus mencuci wadahnya dengan sponsmu', 'Scrub a maggot-filled wet trash bin bare-handed while using your own kitchen sponge'],
  ],
  [
    4,
    ['Mengunyah dan menelan satu kecoak got goreng yang masih hangat tapi harus dikunyah 15 kali dulu', 'Chew a warm fried sewer cockroach 15 times before swallowing, but with zero water'],
    ['Menelan tiga ulat sagu hidup yang masih bergerak sekaligus tapi harus ditahan di mulut 5 detik', 'Swallow three live sago grubs, but you must hold them wriggling in your mouth for 5 seconds'],
  ],
  [
    4,
    ['Mandi menggunakan air comberan keruh tapi tidak boleh bilas selama 3 jam penuh', 'Shower in murky gutter water and wait 3 full hours before rinsing'],
    ['Tidur di kasur lembap penuh remah basi dan bercak jamur selama 7 malam berturut-turut', 'Sleep on a damp mattress full of stale crumbs and mildew for 7 nights straight'],
  ],
  [
    4,
    ['Meminum segelas penuh susu sapi yang sudah menggumpal asam tapi harus dikunyah gumpalannya dulu', 'Drink a full glass of chunky sour milk, but you must chew every curd before swallowing'],
    ['Memakan sebutir telur busuk berwarna kehijauan yang berbau belerang tapi harus dihabiskan dalam 2 gigitan', 'Eat a sulfur-reeking greenish rotten egg, but you must finish it in two huge bites'],
  ],
  [
    4,
    ['Menyikat gigi dan lidahmu memakai sikat gigi orang asing yang baru selesai dipakai tapi tanpa pasta gigi', 'Brush your teeth and tongue with a stranger’s just-used toothbrush, but with zero toothpaste'],
    ['Mengelap seluruh wajahmu memakai handuk basah yang sudah dipakai 10 orang di gym tapi tidak boleh cuci muka 2 jam', 'Wipe your face with a damp towel used by 10 gym strangers, but you cannot wash for 2 hours'],
  ],
  [
    5,
    ['Berendam di bak penuh lendir bekicot kental setinggi pinggang selama 5 menit tapi wajahmu juga harus dicelup sekali', 'Sit waist-deep in thick snail slime for 5 minutes, but you must dunk your face once'],
    ['Berendam di bak penuh mayones hangat campur cuka apel selama 5 menit tapi tidak boleh keramas setelahnya', 'Sit in warm mayonnaise and vinegar for 5 minutes, but you cannot wash your hair afterward'],
  ],
  [
    3,
    ['Menghirup dalam-dalam kaus kaki olahraga yang belum dicuci sebulan selama 30 detik tapi mulutmu harus terbuka', 'Inhale 1-month-old unwashed gym socks for 30 seconds, but keep your mouth open the whole time'],
    ['Menghirup uap tempat sampah sisa ikan pasar yang dijemur matahari selama 30 detik jika ingin keluar dari ruang itu', 'Inhale over a sun-baked fish-market dumpster for 30 seconds, but gagging resets the timer'],
  ],
  [
    3,
    ['Makan sepiring nasi putih hangat yang disiram 4 sendok minyak jelantah hitam tapi tanpa lauk apa pun', 'Eat warm rice soaked in 4 spoons of black burnt frying oil, but with zero side dishes'],
    ['Makan dua lembar roti tawar dari bungkus yang separuhnya berjamur hijau tapi harus dimakan di tempat gelap', 'Eat two bread slices from a half-moldy loaf, but you must eat them in pitch darkness'],
  ],
  [
    4,
    ['Menelan dua sendok makan minyak ikan cod kental yang dicampur kecap asin tapi harus dikumur 10 detik dulu', 'Swallow two spoons of cod liver oil with soy sauce, but swish it in your mouth for 10 seconds'],
    ['Menelan dua sendok makan air perasan pare mentah yang pahit tapi dilarang makan manis seharian', 'Swallow two spoons of raw bitter-melon juice, but no sweet food or drink is allowed all day'],
  ],
  [
    4,
    ['Menginjak kotoran anjing lembek dengan kaki telanjang lalu harus duduk di jok kain mobil teman', 'Step barefoot in soft dog poop and immediately sit in a friend’s cloth car seat'],
    ['Kejatuhan kotoran burung hangat tepat mengenai bibir bawahmu saat sedang menguap lebar', 'Get hit by warm bird poop right on your lower lip while yawning wide'],
  ],
  [
    3,
    ['Membenamkan tangan sampai pergelangan ke toples penuh belatung hidup selama 15 detik tapi tidak boleh menutup mata', 'Submerge your hand in a jar of live maggots for 15 seconds, but you must watch the whole time'],
    ['Membenamkan kaki sampai mata kaki ke baskom penuh lintah lapar selama 15 detik jika ingin hadiahnya cair', 'Submerge your foot in a basin of hungry leeches for 15 seconds, unless you let two bite first'],
  ],
  [
    4,
    ['Meminum air es batu yang sudah mencair dari gelas bekas orang asing tapi kamu melihat ia baru saja batuk berdahak', 'Drink melted ice from a stranger’s glass, but only after watching them cough phlegm into it'],
    ['Memakan sisa mi kuah dingin dari mangkuk meja sebelah tapi harus memakai sendok bekas mereka', 'Eat cold leftover noodle soup from the next table, but you must use their used spoon'],
  ],
  [
    5,
    ['Mengunyah dan menelan satu sendok makan penuh makanan kucing kalengan rasa ikan basah', 'Chew and swallow a full tablespoon of wet canned fish cat food'],
    ['Meminum segelas air keruh bekas rendaman kaus kaki kotor yang sudah berbusa sabun', 'Drink a glass of murky soapy water used to soak dirty socks'],
  ],
  [
    3,
    ['Menggenggam erat gumpalan tisu basah bekas ingus orang asing selama 30 detik tapi setelahnya harus mengetik di ponselmu', 'Squeeze a stranger’s snot-soaked tissue for 30 seconds, but then type on your phone unwashed'],
    ['Mengorek permen karet basah bekas orang lain dari bawah meja restoran dengan kuku lalu menciumnya', 'Scrape wet chewed gum from under a restaurant table bare-handed, but you must sniff it after'],
  ],
  [
    4,
    ['Berjalan tanpa alas kaki di lumpur rawa hitam bau gas busuk setinggi lutut selama 5 menit tapi harus naik taksi pulang', 'Wade barefoot knee-deep in foul black swamp mud for 5 minutes, but then ride a taxi home'],
    ['Mengeruk lumut licin dan sampah basah dari selokan jalan mampet dengan tangan kosong sekaligus mencuci mukamu setelahnya', 'Scoop slimy moss from a clogged gutter bare-handed while splashing your face before washing'],
  ],
  [
    4,
    ['Mengoleskan pasta terasi ikan busuk ke seluruh wajahmu seperti masker selama 10 menit tapi harus tetap rapat di bibir', 'Spread rotting shrimp paste over your face for 10 minutes, but it must touch your lips too'],
    ['Melumuri seluruh rambutmu dengan putih telur mentah dan tepung selama 1 jam jika ingin bisa masuk rumah', 'Coat your hair in raw egg whites and flour for 1 hour, but it dries hard in the sun'],
  ],
  [
    3,
    ['Menghirup napas jarak dekat dari orang yang baru makan jengkol dan bawang mentah tapi harus menahan napas tiap jeda', 'Inhale raw garlic and stinky-bean breath up close for 20 seconds, but keep your eyes open'],
    ['Terjebak di dalam bilik toilet umum mampet penuh tinja mengambang selama 15 menit jika pintu baru terbuka', 'Be trapped in a clogged public toilet stall with floating waste for 15 minutes unless you unclog it'],
  ],
  [
    4,
    ['Menempelkan ujung lidah ke kutub baterai 9V selama 5 detik sampai lidah terasa kesemutan logam', 'Hold your tongue on a 9V battery for 5 seconds until it stings with metallic shock'],
    ['Menggigit dan mengunyah sepotong jahe mentah berserat sebesar ibu jari sampai habis', 'Bite and chew through a thumb-sized piece of fibrous raw ginger completely'],
  ],
  [
    5,
    ['Menelan satu sendok makan selai kacang yang dipenuhi puluhan semut hitam masih hidup', 'Swallow a tablespoon of peanut butter crawling with dozens of live black ants'],
    ['Menghabiskan secangkir kopi hitam hangat setelah tahu ada dua lalat gemuk mati di dasarnya', 'Finish a cup of warm black coffee after seeing two fat dead flies at the bottom'],
  ],
  [
    3,
    ['Tidak mandi dan tidak ganti baju sama sekali selama 5 hari penuh tapi setiap hari harus naik KRL padat', 'Go 5 days without showering or changing clothes, but you must ride packed commuter trains daily'],
    ['Tidak menyikat gigi dan tidak berkumur selama 5 hari berturut-turut tapi harus rapat tatap muka setiap pagi', 'Go 5 days without brushing your teeth, but you must attend face-to-face meetings every morning'],
  ],
  [
    4,
    ['Mengunyah tiga siung bawang putih mentah sampai halus lalu menelannya tanpa air minum', 'Chew three raw garlic cloves to a paste and swallow them with zero water'],
    ['Meminum tiga sendok makan cuka apel murni sekaligus tanpa dicampur air', 'Drink three tablespoons of pure apple cider vinegar straight without water'],
  ],
  [
    4,
    ['Memakai celana dalam basah yang berbau apek dan lembap selama 12 jam di luar rumah', 'Wear damp, musty-smelling wet underwear for 12 hours outside'],
    ['Memakai sepatu kets basah kehujanan yang bau kaki menyengat selama 12 jam nonstop', 'Wear soaked, foul-smelling rain-drenched sneakers for 12 hours nonstop'],
  ],
  [
    5,
    ['Mengumpulkan muntahan anjing yang masih hangat dari karpet berbulu dengan kedua tangan kosong', 'Scoop warm dog vomit out of a shag rug using both bare hands'],
    ['Membersihkan isi kulkas mati listrik selama 2 minggu yang penuh daging membusuk dan belatung', 'Clean out a fridge dead for 2 weeks packed with rotting meat and maggots'],
  ],
  [
    3,
    ['Memakan keripik kentang yang jatuh dan menempel debu rambut di karpet ruang tamu', 'Eat a potato chip coated in dust and stray hair from a living-room rug'],
    ['Meminum air dari botol plastik lama yang dinding dalamnya sudah berlumut hijau licin', 'Drink water from an old bottle coated inside with slimy green algae'],
  ],
  [
    4,
    ['Membiarkan seekor katak bangkong berlendir kental duduk di lengan telanjangmu selama 2 menit', 'Let a large slimy toad sit on your bare forearm for 2 full minutes'],
    ['Membiarkan sepuluh siput kebun berlendir merayap di atas punggung tanganmu selama 2 menit', 'Let ten slimy garden snails crawl across the back of your hand for 2 minutes'],
  ],
  [
    4,
    ['Mencuci muka dengan air kolam ikan lele yang keruh dan bau amis lalu dibiarkan mengering', 'Wash your face with murky, fishy catfish-pond water and let it air-dry'],
    ['Berkumur selama 45 detik dengan air bekas rebusan ceker ayam yang sudah dingin dan berminyak', 'Gargle for 45 seconds with cold, greasy leftover chicken-foot broth'],
  ],
  [
    5,
    ['Menelan satu sendok teh penuh pasta wasabi murni sekaligus sambil menahan napas', 'Swallow a full teaspoon of pure wasabi paste in one gulp while holding your breath'],
    ['Mengunyah dua cabai rawit merah utuh sampai hancur dan tidak boleh minum selama 4 menit', 'Chew two whole fiery red chilies to pulp and drink nothing for 4 minutes'],
  ],
  [
    3,
    ['Menginjak genangan air pesing di lantai toilet umum hanya memakai kaus kaki katun', 'Step into a puddle of urine on a public restroom floor wearing only cotton socks'],
    ['Duduk selama 30 menit di kursi bus yang basah kuyup oleh cairan misterius berbau asam', 'Sit for 30 minutes on a bus seat soaked in a sour-smelling mystery liquid'],
  ],
  [
    4,
    ['Menghirup uap keju fermentasi berulat (Casu Marzu) tepat di depan hidungmu selama 1 menit', 'Inhale the fumes of maggot-fermented cheese right under your nose for 1 minute'],
    ['Memakan satu sendok makan penuh campuran durian lembek dan terasi udang mentah', 'Eat a full tablespoon of mushy durian mixed with raw fermented shrimp paste'],
  ],
  [
    4,
    ['Menghabiskan semangkuk soto panas setelah menarik keluar gumpalan rambut basah dari dasarnya', 'Finish a bowl of hot soup after pulling a wet clump of mystery hair from the bottom'],
    ['Menelan suapan apel yang baru kamu gigit setelah melihat setengah badan ulat terpotong di sana', 'Swallow the bite of apple you just took after spotting half a severed worm inside'],
  ],
  [
    5,
    ['Memakan semangkuk campuran natto berlendir, okra mentah cincang, dan dua putih telur mentah', 'Eat a bowl of slimy natto, chopped raw okra, and two raw egg whites'],
    ['Meminum segelas penuh jus blender berisi bayam mentah, tuna kaleng berminyak, dan susu basi', 'Drink a blended glass of raw spinach, oily canned tuna, and sour milk'],
  ],
  [
    3,
    ['Mengeluarkan ingus hijau kental menggantung di depan gebetan saat bersin keras tanpa tisu', 'Sneeze thick green snot hanging onto your lip right in front of your crush with no tissue'],
    ['Kotoran telinga kuning besar jatuh ke meja rapat tepat saat semua orang menatap ke arahmu', 'Have a large clump of yellow earwax fall onto the meeting table while everyone watches'],
  ],
  [
    4,
    ['Mengelap wajahmu yang berkeringat dengan keset kain lembap kamar mandi umum', 'Wipe your sweaty face with the damp fabric floor mat of a public bathroom'],
    ['Meneguk air dari gelas yang ternyata baru dipakai orang asing untuk berkumur dahak', 'Take a big gulp from a cup a stranger just used to spit out phlegm'],
  ],
  [
    4,
    ['Merogoh lubang kloset umum penuh kotoran dengan tangan telanjang demi mengambil kunci mobilmu', 'Reach bare-handed into a poop-filled public toilet bowl to grab your car keys'],
    ['Merogoh bak perangkap lemak restoran yang bau tengik sampai siku demi mengambil cincinmu', 'Reach elbow-deep into a rancid restaurant grease trap to grab your ring'],
  ],
  [
    5,
    ['Memakan satu mangkuk penuh jangkrik goreng berminyak tanpa minum sampai butir terakhir', 'Eat an entire bowl of oily fried crickets down to the last leg with no water'],
    ['Meminum segelas jus pare mentah yang dicampur dua kuning telur bebek mentah', 'Drink a glass of raw bitter-melon juice mixed with two raw duck egg yolks'],
  ],
  [
    3,
    ['Kuku jempol kakimu terkelupas separuh hingga mengeluarkan cairan bening dan darah di tengah jalan', 'Have your big toenail peel halfway off, oozing clear fluid and blood mid-walk'],
    ['Sariawan besar di lidahmu pecah berdarah tepat saat mengunyah makanan super pedas dan asam', 'Have a large tongue ulcer burst and bleed while chewing super spicy, sour food'],
  ],
  [
    4,
    ['Menempelkan hidungmu ke ketiak basah kaus futsal teman dan menghirupnya selama 10 detik', 'Press your nose into a friend’s sweat-soaked soccer jersey armpit and inhale for 10 seconds'],
    ['Menjilat telapak tanganmu sendiri setelah mengupas bawang putih, cabai rawit, dan ikan teri', 'Lick your own palm clean after peeling raw garlic, chilies, and anchovies'],
  ],
  [
    4,
    ['Menghabiskan satu cone besar es krim rasa bawang putih panggang dan pasta ikan teri', 'Finish a large waffle cone of roasted garlic and anchovy-paste ice cream'],
    ['Meminum habis satu botol soda dingin rasa saus tomat kental dan mustard kuning', 'Drink an entire cold bottle of thick ketchup-and-yellow-mustard soda'],
  ],
  [
    5,
    ['Mengikis kotoran hidung kering yang menempel di sandaran tangan kursi bioskop dengan kuku lalu menciumnya', 'Scrape dried snot crust off a movie theater armrest with your nail and sniff it'],
    ['Menginjak permen karet panas yang lembek di aspal dengan telapak kaki telanjang sampai menempel erat', 'Step barefoot onto hot melted gum on asphalt so it stretches between your toes'],
  ],
  [
    4,
    ['Mengoleskan lumpur kali hitam bau belerang ke seluruh wajah selama 15 menit tanpa boleh mencuci', 'Coat your face in sulfur-smelling black river mud for 15 minutes before rinsing'],
    ['Berkumur air kolam ikan hias yang berlumut hijau selama 45 detik penuh tanpa menelan', 'Gargle green, algae-filled aquarium water for 45 full seconds without swallowing'],
  ],

  // 46..70 New cards in Part 1
  [
    2,
    ['Minum air kelapa yang ternyata sudah asam dan berbusa putih selama dua tegukan penuh', 'Take two full gulps of coconut water that has turned sour and foamy'],
    ['Menggigit buah mangga yang bagian dalamnya lembek berair dan penuh bintik cokelat busuk', 'Bite into a mango whose inside is mushy, watery, and full of brown rot'],
  ],
  [
    2,
    ['Memakai handuk wajah yang berbau apek karena tidak dijemur selama seminggu penuh', 'Dry your face with a towel that smells musty from staying damp for a full week'],
    ['Menggunakan bantal tidur tanpa sarung yang sudah menguning penuh bekas iler kering', 'Sleep on a bare, yellowed pillow covered in dried drool stains'],
  ],
  [
    2,
    ['Menyentuh sisa nasi lengket dan berair di saringan wastafel dapur dengan jari telanjang', 'Scoop wet, slimy leftover rice out of a kitchen sink strainer with bare fingers'],
    ['Memeras spons cuci piring yang sudah bau busuk dan berlendir dengan kedua tangan', 'Wring out a foul-smelling, slimy kitchen sponge with both bare hands'],
  ],
  [
    2,
    ['Mengeluarkan gumpalan rambut basah dari lubang pembuangan kamar mandi kosan pakai tangan kosong', 'Pull a wet hairball clog out of a shared dorm shower drain bare-handed'],
    ['Mengelap tumpahan susu basi di lantai kulkas menggunakan kain lap yang bau asam', 'Wipe spilled sour milk from the fridge floor using a sour-smelling rag'],
  ],
  [
    2,
    ['Memegang gagang pintu toilet umum yang basah dan lengket tanpa bisa cuci tangan selama 1 jam', 'Grab a wet, sticky public toilet handle and wait 1 hour before washing your hands'],
    ['Menekan tombol lift berkerak lengket dengan jari lalu harus menggaruk pelipismu setelahnya', 'Press a crusty, sticky elevator button and immediately scratch your temple with that finger'],
  ],
  [
    3,
    ['Setiap kali berkeringat di ketiak, baunya langsung menyerupai bau bawang goreng gosong menyengat', 'Whenever your armpits sweat, they immediately reek of burnt fried onions'],
    ['Setiap kali kakimu berkeringat, sepatumu langsung mengeluarkan bau keju busuk yang tercium 2 meter', 'Whenever your feet sweat, your shoes emit rotten-cheese odor detectable 2 meters away'],
  ],
  [
    3,
    ['Menelan satu sendok makan air liurmu sendiri yang dikumpulkan di gelas selama 10 menit', 'Swallow a tablespoon of your own saliva collected in a shot glass over 10 minutes'],
    ['Mengunyah kembali sebutir permen karet yang baru saja jatuh di lantai keramik toilet kantor', 'Chew a piece of gum you just dropped on the office bathroom tile floor'],
  ],
  [
    3,
    ['Meminum kuah ikan pindang dingin yang mengental seperti agar-agar berminyak sebanyak setengah gelas', 'Drink half a glass of cold fish broth that has congealed into oily jelly'],
    ['Memakan satu sendok makan lemak ayam dingin yang menggumpal putih dari dasar wajan', 'Eat a tablespoon of cold, white congealed chicken fat scraped from a pan'],
  ],
  [
    3,
    ['Membiarkan seekor lipan kecil merayap di leher belakangmu selama 30 detik tanpa boleh menyentuhnya', 'Let a small centipede crawl across the back of your neck for 30 seconds untouched'],
    ['Membiarkan tiga kecoak kecil merayap di atas punggung telapak tanganmu selama 30 detik', 'Let three small cockroaches crawl across the back of your bare hand for 30 seconds'],
  ],
  [
    3,
    ['Menggunakan sisir rambut milik orang asing yang penuh ketombe berminyak untuk menyisir rambutmu', 'Comb your hair with a stranger’s brush packed with greasy dandruff flakes'],
    ['Memakai helm ojek online yang busanya basah oleh keringat pengendara sebelumnya selama 45 menit', 'Wear a rideshare helmet whose padding is soaked in the previous rider’s sweat for 45 minutes'],
  ],
  [
    4,
    ['Setiap pagi saat bangun tidur, di sudut matamu selalu menumpuk belek kental kekuningan yang lengket', 'Every morning you wake up with thick, sticky yellow eye crust sealing your eyelashes'],
    ['Setiap malam sebelum tidur, hidungmu selalu meneteskan ingus encer bening selama 30 menit nonstop', 'Every night before sleep, your nose drips thin clear snot nonstop for 30 minutes'],
  ],
  [
    4,
    ['Meminum satu gelas air cucian beras kedua yang dicampur satu sendok teh terasi bakar hancur', 'Drink a glass of cloudy rice-wash water mixed with a teaspoon of crushed shrimp paste'],
    ['Memakan tiga potong tahu putih yang sudah berlendir licin dan berbau asam menyengat', 'Eat three cubes of white tofu that have turned slimy and sharply sour'],
  ],
  [
    4,
    ['Mengoleskan kotoran telingamu sendiri di bawah lubang hidung dan membiarkannya selama 1 jam', 'Smear your own earwax right under your nostrils and leave it there for 1 hour'],
    ['Mengoleskan keringat dari sela jari kakimu ke bagian atas bibir selama 1 jam tanpa dilap', 'Rub sweat from between your toes onto your upper lip for 1 hour without wiping'],
  ],
  [
    4,
    ['Setiap kali kamu bersin, ada gumpalan dahak hijau yang ikut terlempar menempel di dagumu', 'Every time you sneeze, a green phlegm glob lands and sticks right on your chin'],
    ['Setiap kali kamu tertawa keras, air liur kentalmu selalu menetes membasahi kerah bajumu', 'Every time you laugh hard, thick drool drips straight down onto your shirt collar'],
  ],
  [
    4,
    ['Menjilat permukaan layar ponsel milik orang asing yang berminyak dan penuh noda sidik jari', 'Lick the greasy, fingerprint-smudged screen of a stranger’s phone from top to bottom'],
    ['Menggigit dan menahan ujung pulpen plastik bekas gigitan orang asing di mulutmu selama 1 menit', 'Hold the chewed plastic cap of a stranger’s pen between your teeth for 1 minute'],
  ],
  [
    5,
    ['Meminum segelas campuran air keran hangat, dua sendok saus tiram, dan satu kuning telur mentah', 'Drink a glass of warm tap water, two spoons of oyster sauce, and one raw egg yolk'],
    ['Memakan satu mangkuk bubur nasi dingin yang dicampur tiga sendok makan minyak ikan berbau amis', 'Eat a bowl of cold rice porridge stirred with three tablespoons of fishy cod oil'],
  ],
  [
    5,
    ['Setiap kali kamu menyentuh makanan berkuah, kuku jarimu langsung menghitam oleh daki basah yang rontok', 'Whenever you touch soupy food, wet grime under your nails immediately flakes into it'],
    ['Setiap kali kamu mengunyah daging, selalu terasa seperti ada sehelai rambut basah yang tersangkut di tenggorokan', 'Whenever you chew meat, it always feels like a wet hair is caught in your throat'],
  ],
  [
    5,
    ['Memasukkan jari telunjuk ke dalam lubang hidung orang asing yang sedang flu lalu menjilat ujung jarimu', 'Stick your index finger into a sick stranger’s nostril and then lick your fingertip'],
    ['Menampung satu sendok teh keringat dari dahi orang asing setelah lari lalu langsung menelannya', 'Collect a teaspoon of sweat from a stranger’s forehead after a run and swallow it'],
  ],
  [
    5,
    ['Membersihkan kloset jongkok umum yang penuh kerak kuning dengan sabut kawat kecil tanpa sarung tangan', 'Scrub a yellow-crusted public squat toilet with a tiny wire pad and bare hands'],
    ['Menggali saluran air got yang penuh lumpur tinja dan plastik basah setinggi siku tanpa sarung tangan', 'Dig through a sewage-mud and wet-plastic street drain elbow-deep without gloves'],
  ],
  [
    5,
    ['Selama sebulan penuh, setiap keringatmu terasa lengket seperti lem dan menarik debu menempel di kulit', 'For a full month, your sweat feels sticky like glue and traps dust all over your skin'],
    ['Selama sebulan penuh, kulit telapak kakimu terus mengelupas basah dan berbau asam setiap lepas sepatu', 'For a full month, your soles peel wet skin and reek of vinegar whenever you remove shoes'],
  ],
  [
    4,
    ['Mengunyah tiga butir petai mentah sampai lumat lalu menahan napas di dalam masker kain selama 10 menit', 'Chew three raw stink beans to paste and breathe inside a tight cloth mask for 10 minutes'],
    ['Memakan satu potong ikan asin mentah yang bau amisnya menempel di jarimu selama 24 jam penuh', 'Eat a piece of raw salted fish whose stench clings to your fingers for 24 hours'],
  ],
  [
    4,
    ['Menyentuh perut buncit kecoak mati yang pecah mengeluarkan cairan putih kental dengan jari telanjang', 'Press your bare finger into a squashed cockroach belly oozing thick white guts'],
    ['Memencet jerawat besar matang di punggung orang asing dengan tangan kosong sampai nanahnya menyemprot', 'Pop a huge ripe pimple on a stranger’s back bare-handed until pus squirts out'],
  ],
  [
    3,
    ['Memakai kaus kaki yang baru saja basah terkena cipratan air genangan jalanan selama 4 jam', 'Wear socks soaked by dirty street puddle splash for 4 hours before changing'],
    ['Memakai celana jeans yang bagian lututnya basah oleh air bekas pel lantai kantor selama 4 jam', 'Wear jeans whose knees are soaked in dirty office mop water for 4 hours'],
  ],
  [
    5,
    ['Menelan segelas jus jambu yang di dalamnya sudah dicampur sepuluh ekor semut rangrang hancur', 'Drink a glass of guava juice blended with ten crushed weaver ants'],
    ['Menghabiskan semangkuk es campur yang sirupnya diganti air rebusan ikan teri dingin', 'Finish a bowl of shaved ice topped with cold boiled-anchovy water instead of syrup'],
  ],
  [
    5,
    ['Setiap kali kamu mencium bau makanan enak, mulutmu langsung penuh oleh air liur berbusa yang harus diludahkan', 'Whenever you smell good food, your mouth floods with foamy saliva you must spit out'],
    ['Setiap kali kamu buang air besar, tinjamu selalu berbau belerang busuk yang menempel di baju selama 1 jam', 'Whenever you poop, the rotten-sulfur stench clings to your clothes for a full hour'],
  ],
];

export const gunGooeyPart1 = packSimple('gtyh-goo', ['gooey', 'extreme'], rows, 1);
