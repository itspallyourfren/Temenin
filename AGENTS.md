# AGENTS.md — Temenin Workspace Rules

Ikuti seluruh aturan keras di `GEMINI.md`:
1. **Git**: Selalu bekerja dan push di branch `development`. Dilarang keras membuat atau push ke `main` tanpa izin eksplisit user.
2. **UI/Perf**: No Pill (`rounded-full` dilarang), No Neon, No Scroll halaman utama (`100dvh`), Zero `<img>`/tekstur raster, Low Motion ready, 60fps.
3. **Bahasa**: Default Bahasa Indonesia (`id`), toggle `ID / EN`, judul 7 game (`Spill or Thrill`, `Would You Rather`, `Talkative`, `Quest Me`, `Undercover`, `Werewolf`, `Charades`) tetap tidak diterjemahkan. Dilarang menyebut atau memakai nama lama game `Would You Rather` (varian judul lama `G-t-Y-H`) di UI, copy, metadata, komentar, maupun dokumentasi.
4. **TDD**: Tulis unit test engine sebelum implementasi UI, dan selalu verifikasi dengan `pnpm run verify`.
