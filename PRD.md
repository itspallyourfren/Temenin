# Product Requirements Document (PRD) — Temenin

**Versi**: 1.0 (MVP v0.1)  
**Repository**: `itspallyourfren/Temenin` (Open-Source, MIT)  
**Kontak Komunitas**: Instagram `@itspallyourfren`

---

## 1. Visi & Filosofi Produk
**Temenin** adalah kompilasi *social card & choices web game* yang dirancang khusus untuk menemani grup teman, pasangan, maupun keluarga yang sedang berkumpul secara tatap muka (*in-person hangout*).

Berbeda dari game digital yang menyedot perhatian ke layar masing-masing, Temenin memosisikan **satu perangkat sebagai dek kartu fisik di tengah meja** — tujuannya memicu obrolan, tawa, kejujuran, dan kedekatan antar manusia, bukan mengalihkan fokus menjadi bermain layar.

## 2. Target Pengguna & Persona
1. **Tongkrongan Sahabat (Remaja–Dewasa Muda)**: Mencari pemecah suasana (*icebreaker*) atau obrolan seru saat nongkrong di kafe, kos, atau perjalanan.
2. **Pasangan / Teman Dekat**: Menggali topik hubungan, preferensi, dan cerita masa lalu secara aman lewat tier `Baper / Sparks` atau `Talkative: Romance`.
3. **Keluarga Lintas Generasi**: Orang tua dan anak yang ingin membuka obrolan hangat lintas perspektif lewat `Talkative: Keluarga` atau `Default`.

## 3. Daftar Permainan & Struktur Menu

### A. Card Modes (4 Slot Utama)
1. **`Spill or Thrill`** *(Aktif MVP — Truth or Dare)* · `2–20 Pemain`
   - **Mode Pilih**: `Self-Choose` (pemain memilih sendiri Truth/Dare, otomatis memunculkan saran *House Rules*) vs `System Roll` (sistem mengacak via **3D Fate Die D20** atau **3D Horizontal Card Spin**).
   - **Topic / Context Tier**: `Default` (aman umum) → `Baper` / `Sparks` (hubungan, mantan, perasaan — tanpa kata "intim") → `Extreme` (lebih menantang).
   - **Universal Carryover Mixer**: Tier yang lebih tinggi tetap membawa **40%–60% carryover** (default **60% kartu tier baru + 40% carryover** dari tier sebelumnya).
   - **Durasi**: Default **7 putaran** (opsi `5 / 7 / 10`), semua pemain mendapat giliran.
   - **Alur Giliran**: `Info Giliran Pemain` → `Pilih / Roll 3D` → `Kartu Arahan` → `Konfirmasi Anti-Salah-Klik` → `Pemain Berikutnya`.

2. **`Gun to Your Head`** *(Aktif MVP — This or That / Would You Prefer)* · `2–20 Pemain` · *Rekomendasi: Landscape*
   - **Category Matrix + Moral Brake**: `Friends`, `Couples`, `Politics`, `Extreme`, `Gooey` *(terkunci hingga Extreme aktif)*, `Freaky` *(terkunci hingga Extreme aktif)*.
   - **Moral Brake Strict**: Kartu bertag ganda (mis. `['freaky', 'extreme']`) hanya muncul jika **semua** tag-nya aktif. Mencoba mencentang `Gooey`/`Freaky` saat `Extreme` mati memunculkan panel edukasi kesadaran konteks ekstrem.
   - **Gun Mode (`ON` / `OFF`)**:
     - `Gun ON`: Pemain bisa memilih kartu A/B (+ Hold Confirm) **atau** memilih **Tarik Pelatuk (*Pull the Trigger*)** (konfirmasi 2 lapis → animasi Revolver 3D → keluar dari permainan tanpa menjawab). Jika tersisa **1 pemain**, permainan langsung selesai (*Last Survivor*).
     - `Gun OFF`: Minimal setengah pemain (`ceil(N / 2)`) harus mengklik pilihannya satu per satu sesuai nama yang muncul di layar (anti-salah-klik) sebelum tombol Lanjut terbuka.
   - **Center Deck 2-Click Reveal**: Di tengah meja ada tumpukan kartu; klik ke-1 membuka Kartu A, klik ke-2 membuka Kartu B.
   - **Escalation Curve**: Default 7 putaran; intensitas dilema (`1..5`) menanjak makin membingungkan/ekstrem di putaran akhir.

3. **`Talkative`** *(Aktif MVP — Question List)* · `1+ Grup` atau `2–20 Giliran`
   - **Urutan Setup**: Pilih **Mode/Topik terlebih dahulu**, lalu pilih **Mode Grup** (tanpa input nama) atau **Mode Giliran** (input pemain 2–20).
   - **6 Mode**: `Default` (semua umur), `Romance` (dengan slot status per pemain: `Taken`, `Single w/ Ex`, `Single No Ex`), `Friendship`, `Deep-Self` (refleksi diri, *self-acceptance*, *self-efficacy*, *self-actualization*, eksistensial/filosofis), `Keluarga` (dengan slot peran: `Anak`, `Ayah`, `Ibu`, `Lainnya`), `Random` (absurd/kocak remaja+).
   - **Variasi Bentuk Pertanyaan**: Pilihan, Urutkan (*Ranking*), Preferensi, Refleksi, Tunjuk Grup, Lengkapi Kalimat.

4. **`Quest Me`** *(Coming Soon — Card Mode Slot #4)*
   - Disiapkan di Game Registry dan Main Menu; mekanisme detail akan ditambahkan pada iterasi berikutnya.

### B. Bonus Party Modes (3 Slot — Coming Soon)
5. **`Undercover`** (`3–12 Pemain`)
6. **`Werewolf`** (`5–15 Pemain`)
7. **`Charades`** (`2+ Pemain / Tim`)

## 4. Fitur Global Wajib
- **Shared Player Roster (`2–20 Pemain`)**: Input nama dengan shadow placeholder `Player 1`..`Player N`, pagination zero-scroll di mobile/tablet, penuh 20 slot di desktop.
- **Global Insanity Mode (`Default: OFF`)**: Di Settings, dilengkapi **18+ Consent Gate**. Jika ON, membuka pertanyaan/tantangan tanpa batas ekstrem di seluruh game.
- **Konfirmasi Anti-Salah-Klik**: Default **Hold-to-Confirm (`600ms`)**, dengan opsi **2-Tap Confirm** di Settings.
- **Multi-Bahasa (`ID` default / `EN`)**: Toggle cepat di Main Menu & Settings. Judul ke-7 game tidak diterjemahkan.
- **Aksesibilitas**: Tema **Senja Hangat** (default soft warm light), **Senja Malam** (soft dark), **Color-Blind Mode** (Okabe-Ito muted + ikon + pola), **Readability Mode** (`Standard`, `Large`, `Extra Large`), **Low Motion Mode**, dan navigasi keyboard penuh.
- **Credits & Open Source**: Info open repo GitHub `itspallyourfren/Temenin` & ajakan saran konten ke Instagram `@itspallyourfren`.

## 5. Persyaratan Non-Fungsional (SLA)
- **Offline-First PWA**: 100% client-side, tanpa backend, installable, precache Workbox lengkap untuk GitHub Pages.
- **Performa 60fps & Zero Image Loading**: Tanpa file gambar raster di UI/3D, model `.glb` low-poly `< 250 KB` total, animasi GPU-only, audio taktil **Web Audio API murni** (tanpa file audio), dan 3 tier grafis (`3D Full` / `3D Lite` / `2D Tactile`).
- **No Pill & No Neon**: Zero `rounded-full`, zero neon color.
- **Zero Scroll Halaman Utama**: Semua layar utama muat di `100dvw × 100dvh` di Mobile Portrait/Landscape, Tablet, dan Desktop/Ultrawide.
- **Volume Konten**: Minimal **1.000 pertanyaan/kartu unik bilingual (ID & EN)** pada rilis MVP v0.1.
