# Contributing to Temenin

Terima kasih sudah tertarik ikut mengembangkan **Temenin**!

Temenin adalah web game open-source untuk menemani kumpul bareng tatap muka (*in-person hangouts*). Kamu bisa berkontribusi lewat kode, desain 3D, maupun ide pertanyaan/kartu baru.

## Cara Mengusulkan Ide Kartu / Pertanyaan / Mode Baru
1. **Langsung lewat Instagram**: DM atau mention **[@itspallyourfren](https://instagram.com/itspallyourfren)**.
2. **Lewat GitHub Issue / Pull Request**:
   - Semua PR **WAJIB** ditujukan ke branch **`development`** (jangan ke `main`).
   - Setiap kartu baru wajib memiliki **dua bahasa (`id` dan `en`)** yang natural (bukan terjemahan kaku).
   - Untuk *Would You Rather*, pastikan tag kategori (`friends`, `couples`, `politics`, `scary`, `extreme`, `gooey`, `freaky`) sesuai aturan Moral Brake (`gooey` dan `freaky` wajib menyertakan tag `extreme`).

## Aturan Teknis Kontributor
- Jalankan `pnpm run verify` (`typecheck`, `lint`, `vitest run`, `vite build`) sebelum membuka PR.
- Patuhi aturan desain: **No Pill (`rounded-full` dilarang)**, **No Neon**, **No Scroll pada halaman utama (`100dvh`)**, **Zero Raster Images di UI/3D**.
